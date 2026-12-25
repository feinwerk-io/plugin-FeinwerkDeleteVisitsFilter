<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs;

use Piwik\Log\LoggerInterface;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\ArchiveInvalidation;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\Cursor;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DatabaseConnection;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\SiteDirectory;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\TransientDatabaseException;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitFinder;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitPurger;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitSource;

/**
 * Works off the job queue under the global runner lock and within a time budget. Used by the admin UI (short
 * budget per request), the hourly task and the console. Each batch is noted in the progress before it is deleted
 * and finished by id when a run stops half way; the cursor then stands at the last deleted visit.
 */
final class JobRunner
{
    /** Days between a visit's first and last action that are invalidated as well, at most. */
    private const MAX_VISIT_DAYS = 31;

    public const EVENT_FINISHED = 'FeinwerkDeleteVisitsFilter.jobFinished';
    public const EVENT_FAILED = 'FeinwerkDeleteVisitsFilter.jobFailed';
    public const EVENT_HELD = 'FeinwerkDeleteVisitsFilter.jobHeld';

    /** Budgets up to this many seconds (admin page: 15) do not start a new job in the second half. */
    private const SHORT_BUDGET_SECONDS = 60;

    private const MAX_TRANSIENT_RETRIES = 3;

    private const FINISHED = 'finished';   // the job left the running state: continue with the next job
    private const PAUSED = 'paused';       // time budget used up
    private const LOCK_LOST = 'lock_lost'; // someone else may run now: stop immediately

    private MatchCounter $counter;

    public function __construct(
        private JobRepository $jobs,
        private VisitSource $source,
        private VisitPurger $purger,
        private ArchiveInvalidation $invalidation,
        private SiteDirectory $sites,
        private RunnerLock $lock,
        private Clock $clock,
        private EventDispatcher $events,
        private LoggerInterface $logger,
        private DatabaseConnection $connection,
        private int $windowSize = VisitFinder::WINDOW_SIZE
    ) {
        $this->counter = new MatchCounter($source, $clock, $windowSize);
    }

    /**
     * @param int|null      $budgetSeconds null = no time limit
     * @param int|null      $onlyJob       process only this job (console, deleteVisit)
     * @param callable|null $onProgress    called with the Job after every deleted batch
     */
    public function run(?int $budgetSeconds, ?int $onlyJob = null, ?callable $onProgress = null): RunResult
    {
        if (!$this->lock->acquire()) {
            return new RunResult(true, []);
        }

        $deadline = $budgetSeconds === null ? null : $this->clock->now() + $budgetSeconds;
        $processed = [];
        try {
            do {
                $job = $onlyJob === null
                    ? $this->jobs->claimNext($this->nowUtc())
                    : $this->jobs->claim($onlyJob, $this->nowUtc());
                if ($job === null) {
                    break;
                }
                $processed[] = $job->idJob;
                $outcome = $this->process($job, $deadline, $onProgress);
            } while (
                $outcome === self::FINISHED
                && $onlyJob === null
                && !$this->deadlineReached($deadline)
                && $this->enoughBudgetForAnotherJob($deadline, $budgetSeconds)
            );
        } finally {
            $this->releaseLock();
        }

        return new RunResult(false, array_values(array_unique($processed)));
    }

    private function process(Job $job, ?int $deadline, ?callable $onProgress): string
    {
        // Only real work (a deleted batch or a scanned window) counts against the deadline check, so every call
        // makes progress.
        $didWork = false;
        try {
            if ($job->estimatedVisits === null) {
                $outcome = $this->estimate($job, $deadline);
                if ($outcome !== null) {
                    return $outcome;
                }
            }
            // Checked on every call, not only after counting: a crash between saving the estimate and holding the
            // job must not let a retry bypass the limit.
            if ($job->maxVisits !== null && $job->estimatedVisits > $job->maxVisits) {
                if ($this->jobs->transition($job->idJob, [Job::STATUS_RUNNING], Job::STATUS_HELD)) {
                    $this->postWithJob(self::EVENT_HELD, $job->idJob);
                }

                return self::FINISHED;
            }

            $pending = $job->progress->pendingBatch();
            if ($pending !== null) {
                $outcome = $this->finishPendingBatch($job, $pending);
                if ($outcome !== null) {
                    return $outcome;
                }
                $didWork = true;
            }

            $siteCount = count($job->idSites);
            while ($job->progress->siteIndex < $siteCount) {
                $idSite = $job->idSites[$job->progress->siteIndex];
                if (!$this->sites->exists($idSite)) {
                    $job->addMessage('FeinwerkDeleteVisitsFilter_MessageSiteSkipped', [$idSite]);
                    $job->progress->finishSite($idSite);
                    if (!$this->saveProgress($job)) {
                        return self::FINISHED;
                    }
                    continue;
                }

                $timezone = $this->sites->timezone($idSite);
                $window = self::window($job, $timezone);
                $after = $job->progress->cursorFor($idSite);
                $until = $this->retrying(fn() => $this->source->windowEnd($idSite, $window, $after, $this->windowSize));
                $matches = $this->retrying(fn() => $this->source->matches($idSite, $job->segment, $window, $after, $until));

                foreach (array_chunk($matches, $job->batchSize) as $chunk) {
                    if ($didWork && $this->deadlineReached($deadline)) {
                        return self::PAUSED; // the next call goes on after the last deleted visit
                    }
                    if (!$this->retrying(fn() => $this->isRunning($job->idJob))) {
                        return self::FINISHED;
                    }
                    if (!$this->extendLock()) {
                        return self::LOCK_LOST; // confirm we still own the queue before deleting anything
                    }
                    if (!$this->deleteChunk($job, $idSite, $timezone, $chunk)) {
                        return self::FINISHED;
                    }
                    $didWork = true;
                    if (!$this->saveProgress($job)) {
                        return self::FINISHED;
                    }
                    if ($onProgress !== null) {
                        $onProgress($job);
                    }
                }

                if (!$this->extendLock()) {
                    return self::LOCK_LOST; // do not advance the cursor without the lock
                }
                if ($until === null) {
                    $job->progress->finishSite($idSite);
                } else {
                    $job->progress->setCursor($idSite, $until);
                }
                $didWork = true;
                if (!$this->saveProgress($job)) {
                    return self::FINISHED;
                }
                if ($job->progress->siteIndex < $siteCount && $this->deadlineReached($deadline)) {
                    return self::PAUSED;
                }
            }

            if ($this->retrying(fn() => $this->jobs->transition($job->idJob, [Job::STATUS_RUNNING], Job::STATUS_DONE, ['finished_at' => $this->nowUtc()]))) {
                $this->postWithJob(self::EVENT_FINISHED, $job->idJob);
            }

            return self::FINISHED;
        } catch (\Throwable $e) {
            if (TransientDatabaseException::isConnectionLost($e)) {
                // The connection stayed away through the retries (or broke outside them): open a new one, so the job
                // can be marked failed (retryJob continues it) and run() frees the lock now instead of after its TTL.
                // Not left running: a "gone away" that repeats on every try (max_allowed_packet) would never end.
                $this->reconnect();
            }
            $this->logger->error('FeinwerkDeleteVisitsFilter: job {job} failed: {error}', [
                'job' => $job->idJob,
                'error' => $e->getMessage(),
                'exception' => $e,
            ]);
            if (!$this->lock->extend()) {
                return self::LOCK_LOST; // the new lock holder decides about this job
            }
            $failed = $this->jobs->transition($job->idJob, [Job::STATUS_RUNNING], Job::STATUS_FAILED, [
                'error' => mb_strcut($e->getMessage(), 0, 60000, 'UTF-8'),
                'finished_at' => $this->nowUtc(),
            ]);
            if ($failed) {
                $this->postWithJob(self::EVENT_FAILED, $job->idJob);
            }

            return self::FINISHED;
        }
    }

    /**
     * Counts what the deletion will take, for its progress: in steps, at least one per call, so that a call stays within
     * its time and the next one goes on from there.
     *
     * @return string|null an outcome of process() to return, null to go on with the job
     */
    private function estimate(Job $job, ?int $deadline): ?string
    {
        $windows = [];
        foreach ($job->idSites as $idSite) {
            if ($this->sites->exists($idSite)) {
                $windows[$idSite] = self::window($job, $this->sites->timezone($idSite));
            }
        }
        $counting = $job->progress->counting ??= new CountProgress();
        if ($job->heartbeatAt !== null) {
            $this->counter->askedAfter($counting, $this->clock->now() - (int) strtotime($job->heartbeatAt . ' UTC'));
        }
        do {
            $done = $this->retrying(fn() => $this->counter->step($counting, $windows, $job->segment));
            if (!$this->extendLock()) {
                return self::LOCK_LOST; // this step is not saved: the new lock holder repeats it
            }
            if ($done) {
                $job->estimatedVisits = $counting->total();
                $job->progress->counting = null;
            }
            if (!$this->saveProgress($job)) {
                return self::FINISHED;
            }
            if ($this->deadlineReached($deadline)) {
                return self::PAUSED;
            }
        } while (!$done);

        return null;
    }

    /**
     * Invalidates the days of a batch, notes the batch in the progress, deletes it and invalidates the days again. The
     * caller saves the progress afterwards; the cursor then stands at the batch's last visit, so a pause goes on from
     * there instead of scanning the window again (everything matching up to it is deleted).
     *
     * @param list<array{idvisit: int, time: string, first?: string}> $chunk in time order
     * @return bool false when the job is no longer running (nothing deleted)
     */
    private function deleteChunk(Job $job, int $idSite, string $timezone, array $chunk): bool
    {
        $days = $this->reportDays($idSite, $timezone, $chunk);
        // Distinct days are only counted for display; every batch invalidates its days again (before and after the
        // purge), because archiving may have run in between and would otherwise keep reports from partly deleted logs.
        $job->progress->addInvalidatedDays($idSite, $days);
        // Before deleting: after a crash between both steps the visits would be gone and the days forgotten.
        $this->retrying(fn() => $this->invalidation->invalidate($idSite, $days));
        $last = end($chunk);
        $job->progress->startBatch(
            $idSite,
            array_map(fn(array $visit) => (int) $visit['idvisit'], $chunk),
            $days,
            (string) $last['time']
        );
        if (!$this->saveProgress($job)) {
            // cancelled in the meantime: nothing of this batch is deleted, so it must not look interrupted
            $job->progress->endBatch();
            $this->saveProgress($job);

            return false;
        }

        $result = $this->retrying(fn() => $this->purger->purge($idSite, $chunk));
        // After deleting: archiving may have run between the first call and the purge and rebuilt reports from rows
        // that were still there. Matomo skips days that are already pending.
        $this->settleDays($idSite, $timezone, $days);
        $job->deletedVisits += $result->deletedVisits;
        $job->addDeletedRows($result->rowsPerTable);
        $job->progress->batches++;
        $job->progress->endBatch();
        $job->progress->setCursor($idSite, new Cursor($last['time'], (int) $last['idvisit']));

        $this->logger->info('FeinwerkDeleteVisitsFilter: job {job}, site {site}: deleted {count} visits ({total} in total)', [
            'job' => $job->idJob,
            'site' => $idSite,
            'count' => $result->deletedVisits,
            'total' => $job->deletedVisits,
        ]);

        return true;
    }

    /**
     * Marks the reports of a deleted batch's days for recalculation and removes the outdated segment reports of days on
     * which the website has no visit left (see ArchiveInvalidation::removeOutdatedSegments).
     *
     * @param list<string> $days
     */
    private function settleDays(int $idSite, string $timezone, array $days): void
    {
        $marked = $this->retrying(fn() => $this->invalidation->invalidate($idSite, $days));
        $emptied = array_values(array_filter($marked, fn(string $day) => !$this->hasVisits($idSite, $timezone, $day)));
        if ($emptied !== []) {
            $this->retrying(fn() => $this->invalidation->removeOutdatedSegments($idSite, $emptied));
        }
    }

    /**
     * The days whose reports a batch changes: the days of its visits' last actions and, where Matomo still has raw
     * data, the days before on which they were active. A day without any visit in the raw data (Matomo may have deleted
     * it by itself) stays as it is: marked for recalculation, its reports would come out empty.
     *
     * @param list<array{idvisit: int, time: string, first?: string}> $chunk
     * @return list<string>
     */
    private function reportDays(int $idSite, string $timezone, array $chunk): array
    {
        $ends = array_fill_keys(array_map(
            static fn(array $visit) => DateWindow::localDayOf($visit['time'], $timezone),
            $chunk
        ), true);

        return array_values(array_filter(
            self::localDays($chunk, $timezone),
            fn(string $day) => isset($ends[$day]) || $this->hasVisits($idSite, $timezone, $day)
        ));
    }

    private function hasVisits(int $idSite, string $timezone, string $day): bool
    {
        return $this->retrying(
            fn() => $this->source->windowEnd($idSite, DateWindow::forLocalDays($day, $day, $timezone), null, 1)
        ) !== null;
    }

    /**
     * Deletes the batch an earlier run had started (see JobProgress::startBatch) by id, without the segment, and
     * invalidates its days again. Only visits that still exist on that website and started before the batch's latest
     * last action are deleted (an id the database gave out again belongs to a newer visit); the others were deleted
     * by the earlier run and count as deleted.
     *
     * @param array{site: int, ids: list<int>, days: list<string>, until: string} $pending
     * @return string|null an outcome of process() to return, null to go on with the job
     */
    private function finishPendingBatch(Job $job, array $pending): ?string
    {
        if (!$this->retrying(fn() => $this->isRunning($job->idJob))) {
            return self::FINISHED;
        }
        if (!$this->extendLock()) {
            return self::LOCK_LOST;
        }
        if ($pending['ids'] !== [] && $pending['until'] !== '' && $this->sites->exists($pending['site'])) {
            $present = $this->retrying(
                fn() => $this->source->present($pending['site'], $pending['ids'], $pending['until'])
            );
            if ($present !== []) {
                $visits = array_map(fn(int $id) => ['idvisit' => $id, 'time' => $pending['until']], $present);
                $result = $this->retrying(fn() => $this->purger->purge($pending['site'], $visits));
                $job->deletedVisits += $result->deletedVisits;
                $job->addDeletedRows($result->rowsPerTable);
            }
            $this->settleDays($pending['site'], $this->sites->timezone($pending['site']), $pending['days']);
            $job->deletedVisits += count($pending['ids']) - count($present);
            $job->progress->batches++;
        }
        $job->progress->endBatch();

        return $this->saveProgress($job) ? null : self::FINISHED;
    }

    /**
     * The job's days in the website's timezone, limited to visits that started up to the job's start limit: a deletion
     * takes the visits that existed when its matches were checked, not those that started since.
     */
    private static function window(Job $job, string $timezone): DateWindow
    {
        return DateWindow::forLocalDays($job->dateFrom, $job->dateTo, $timezone)->startedUpTo($job->startLimit());
    }

    /**
     * The local days of a batch: the day of each visit's last action (the day of its visit reports) and of its first
     * action (a visit that crosses midnight has actions and conversions in the day before as well).
     *
     * @param list<array{idvisit: int, time: string, first?: string}> $visits
     * @return list<string> distinct, sorted
     */
    private static function localDays(array $visits, string $timezone): array
    {
        $days = [];
        foreach ($visits as $visit) {
            $last = DateWindow::localDayOf($visit['time'], $timezone);
            $days[$last] = true;
            if (($visit['first'] ?? '') === '') {
                continue;
            }
            $first = DateWindow::localDayOf($visit['first'], $timezone);
            $days[$first] = true;
            // a visit over several days (Matomo's create_new_visit_after_midnight = 0) has actions on the days between
            // too; a span longer than MAX_VISIT_DAYS is no real visit (broken data), its first and last day suffice
            $day = new \DateTimeImmutable($first);
            $end = new \DateTimeImmutable($last);
            for ($i = 0; $i < self::MAX_VISIT_DAYS && ($day = $day->modify('+1 day')) < $end; $i++) {
                $days[$day->format('Y-m-d')] = true;
            }
        }
        $days = array_keys($days);
        sort($days);

        return $days;
    }

    /**
     * Runs one database step again after a deadlock, a lock wait timeout or a lost connection (reconnecting first),
     * at most MAX_TRANSIENT_RETRIES times with a growing pause. Every step it wraps can run twice: it reads, or it writes
     * absolute values (progress, status from running, invalidation of days, deletion of given visits).
     *
     * @return mixed
     */
    private function retrying(callable $operation)
    {
        for ($attempt = 0; ; $attempt++) {
            try {
                return $operation();
            } catch (\Exception $e) {
                // also raw driver exceptions: not every call goes through TransientDatabaseException::wrap()
                if (!TransientDatabaseException::isTransient($e) || $attempt >= self::MAX_TRANSIENT_RETRIES) {
                    throw $e;
                }
                $this->logger->warning('FeinwerkDeleteVisitsFilter: retrying after transient database error: {error}', [
                    'error' => $e->getMessage(),
                ]);
                if (TransientDatabaseException::isConnectionLost($e)) {
                    $this->reconnect();
                }
                $this->clock->sleep(2 ** $attempt);
            }
        }
    }

    private function saveProgress(Job $job): bool
    {
        return (bool) $this->retrying(fn() => $this->jobs->saveProgress($job, $this->nowUtc()));
    }

    private function extendLock(): bool
    {
        return (bool) $this->retrying(fn() => $this->lock->extend());
    }

    /** Drops a dead database connection so the next query opens a new one. */
    private function reconnect(): void
    {
        $this->connection->reconnect();
    }

    /**
     * Frees the runner lock. Its release needs the database too: after a lost connection reconnect once and try
     * again, so the next call does not wait for the lock's TTL (10 minutes). Never throws: the TTL stays the fallback.
     */
    private function releaseLock(): void
    {
        try {
            $this->lock->release();
        } catch (\Throwable $e) {
            if (TransientDatabaseException::isConnectionLost($e)) {
                $this->reconnect();
                try {
                    $this->lock->release();

                    return;
                } catch (\Throwable $again) {
                    $e = $again;
                }
            }
            $this->logger->error('FeinwerkDeleteVisitsFilter: could not free the runner lock, it frees itself after its TTL: {error}', [
                'error' => $e->getMessage(),
                'exception' => $e,
            ]);
        }
    }

    private function isRunning(int $idJob): bool
    {
        $job = $this->jobs->get($idJob);

        return $job !== null && $job->status === Job::STATUS_RUNNING;
    }

    private function postWithJob(string $eventName, int $idJob): void
    {
        $job = $this->jobs->get($idJob);
        if ($job !== null) {
            $this->events->post($eventName, [$job->toApiArray()]);
        }
    }

    /**
     * A new job starts with counting plus at least one batch. With a short budget (the admin page calls with 15 s)
     * and less than half of it left that would overshoot noticeably, so the next call starts it. Longer budgets
     * (hourly task, console) let another job start until the deadline.
     */
    private function enoughBudgetForAnotherJob(?int $deadline, ?int $budgetSeconds): bool
    {
        if ($deadline === null || $budgetSeconds === null || $budgetSeconds > self::SHORT_BUDGET_SECONDS) {
            return true;
        }

        return ($deadline - $this->clock->now()) * 2 >= $budgetSeconds;
    }

    private function deadlineReached(?int $deadline): bool
    {
        return $deadline !== null && $this->clock->now() >= $deadline;
    }

    private function nowUtc(): string
    {
        return gmdate('Y-m-d H:i:s', $this->clock->now());
    }
}
