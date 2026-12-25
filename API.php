<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Option;
use Piwik\Piwik;
use Piwik\Plugin\API as PluginAPI;
use Piwik\Plugin\Manager as PluginManager;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\SiteDirectory;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitFinder;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Feedback\PluginFeedback;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\BadRequestException;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\DateRange;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\HttpErrorStatus;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\InvalidInputException;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\RequestValue;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\DeletionPreview;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\Job;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobControl;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobFactory;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobNotFoundException;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRepository;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRunner;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\MatomoRunnerLock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\ReportRecalculation;
use Piwik\Translation\Translator;
use Piwik\Version;

/**
 * Delete visits by segment, date range and website(s). All methods require super user access.
 * Parameters are untyped on purpose: Matomo passes HTTP parameters as strings.
 */
class API extends PluginAPI
{
    /** Seconds one processJobs() call may work – the admin page calls it in a loop. */
    private const PROCESS_BUDGET_SECONDS = 15;
    /** The same for one recalculateReports() call. */
    private const RECALCULATE_BUDGET_SECONDS = 10;
    /** The same for one previewDeletionInSteps() call, short because the page shows its progress. */
    private const PREVIEW_BUDGET_SECONDS = 5;
    /** Time for the step that is running when the budget is used up. */
    private const PREVIEW_RESERVE_SECONDS = 300;

    /** Allowed values of getJobs()' filters (empty: no filter). */
    private const STATUSES = [Job::STATUS_QUEUED, Job::STATUS_RUNNING, Job::STATUS_HELD, Job::STATUS_DONE, Job::STATUS_CANCELLED, Job::STATUS_FAILED];
    private const SOURCES = [Job::SOURCE_UI, Job::SOURCE_API, Job::SOURCE_CONSOLE, Job::SOURCE_RULE, Job::SOURCE_VISITORLOG];

    public function __construct(
        private JobFactory $factory,
        private JobControl $control,
        private JobRepository $jobs,
        private JobRunner $runner,
        private VisitFinder $finder,
        private DeletionPreview $preview,
        private ReportRecalculation $recalculation,
        private SiteDirectory $sites,
        private PhpRuntime $runtime
    ) {
    }

    /**
     * Counts the visits that match a segment in a date range, without deleting anything; use previewDeletion() for
     * the count per website and a sample, and previewDeletionInSteps() where one call takes too long.
     *
     * @param int|string $idSite One website ID, a comma-separated list of IDs or "all".
     * @param string $segment Matomo segment definition, for example "visitIp>=192.0.2.0;visitIp<=192.0.2.255"; required,
     *                        a segment without a valid condition is refused.
     * @param string $dateFrom First day, YYYY-MM-DD, counted in each website's time zone.
     * @param string $dateTo Last day, YYYY-MM-DD (inclusive), not in the future.
     * @return int Number of matching visits over all given websites.
     */
    public function countVisits($idSite, $segment, $dateFrom, $dateTo)
    {
        Piwik::checkUserHasSuperUserAccess();
        $input = $this->validate($idSite, $segment, $dateFrom, $dateTo);

        $total = 0;
        foreach ($input['idSites'] as $id) {
            $total += $this->finder->count($id, $input['segment'], $this->window($id, $input['range']));
        }

        return $total;
    }

    /**
     * Deprecated since 2.1.0: returns the IDs of matching visits; use previewDeletion() instead.
     *
     * @deprecated since 2.1.0, use previewDeletion()
     * @param int|string $idSite One website ID, a comma-separated list of IDs or "all".
     * @param string $segment Matomo segment definition (required).
     * @param string $dateFrom First day, YYYY-MM-DD.
     * @param string $dateTo Last day, YYYY-MM-DD (inclusive).
     * @param int|string $limit Maximum number of IDs, 1 to 100000 (default 100). Over HTTP, Matomo itself cuts the list
     *                          to 100 unless the request has filter_limit (-1: all; filter_offset: rows to skip).
     * @return int[] Visit IDs (idvisit).
     */
    public function findVisits($idSite, $segment, $dateFrom, $dateTo, $limit = 100)
    {
        Piwik::checkUserHasSuperUserAccess();
        $limit = max(1, min(self::wholeNumber('limit', $limit, 100), 100000));
        $input = $this->validate($idSite, $segment, $dateFrom, $dateTo);

        $ids = [];
        foreach ($input['idSites'] as $id) {
            $ids = array_merge($ids, $this->finder->findIds($id, $input['segment'], $this->window($id, $input['range']), $limit - count($ids)));
            if (count($ids) >= $limit) {
                break;
            }
        }

        return $ids;
    }

    /**
     * Deprecated since 2.1.0: deletes all matching visits that started up to the call within this one request, without
     * preview or confirmation; use previewDeletion() and createJob() with expectedVisits instead. On a host that does not allow a longer run
     * time, it works for half of the PHP time limit and then answers with an error naming the job, which continues in
     * the background.
     *
     * @deprecated since 2.1.0, use createJob() + processJobs()
     * @param int|string $idSite One website ID, a comma-separated list of IDs or "all".
     * @param string $segment Matomo segment definition (required).
     * @param string $dateFrom First day, YYYY-MM-DD.
     * @param string $dateTo Last day, YYYY-MM-DD (inclusive).
     * @param int|string $batchSize Visits per step, 100 to 10000 (default 1000); values outside are raised or lowered
     *                             to these limits.
     * @return array{totalDeleted: int, deletedRows: array<string, int>, batches: int, invalidatedDates: int, idjob: int, status: string}
     *         The finished job: deleted visits, deleted rows per log table, steps, days marked for processing again.
     */
    public function deleteVisits($idSite, $segment, $dateFrom, $dateTo, $batchSize = 1000)
    {
        Piwik::checkUserHasSuperUserAccess();
        $batchSize = self::countParameter('batchSize', $batchSize) ?? '';
        // All in this one request where the host allows it; else within the time limit it keeps, then in the background.
        $budget = $this->runtime->removeTimeLimit()
            ? null
            : PhpRuntime::withinLimit(PHP_INT_MAX, $this->runtime->timeLimit() ?? PhpRuntime::ASSUMED_LIMIT);
        $this->runtime->ignoreUserAbort();

        $job = $this->translated(fn() => $this->factory->create(
            $idSite,
            $segment,
            $dateFrom,
            $dateTo,
            $batchSize,
            $this->defaultBatchSize(),
            Job::SOURCE_API,
            Piwik::getCurrentUserLogin()
        ));
        $this->runner->run($budget, $job->idJob);
        $job = $this->requireJob($job->idJob);
        if ($job->status === Job::STATUS_CANCELLED) {
            throw new \Exception(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorJobCancelled', [$job->idJob]));
        }
        if ($job->status === Job::STATUS_FAILED) {
            throw new \Exception(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorJobFailed', [$job->idJob, (string) $job->error]));
        }
        if ($job->status === Job::STATUS_RUNNING && $budget !== null) {
            throw new \Exception(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorJobContinuesInBackground', [$job->idJob]));
        }
        if ($job->status !== Job::STATUS_DONE) {
            // queued, running or held: another runner owns the job now
            throw new \Exception(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorQueuedBehindRunningJob', [$job->idJob]));
        }

        return [
            'totalDeleted' => $job->deletedVisits,
            'deletedRows' => $job->deletedRows,
            'batches' => $job->progress->batches,
            'invalidatedDates' => $job->progress->invalidatedCount(),
            'idjob' => $job->idJob,
            'status' => $job->status,
        ];
    }

    /**
     * Shows what a deletion would remove, without deleting: the matching visits per website, the total and a sample.
     * Use it before createJob() and pass its checked_at as startedUpTo: the deletion then takes no visit that started
     * since. Matching visits that started earlier but arrive later (a log import, for example) are deleted too.
     *
     * @param int|string $idSites One website ID, a comma-separated list of IDs or "all".
     * @param string $segment Matomo segment definition (required).
     * @param string $dateFrom First day, YYYY-MM-DD, counted in each website's time zone.
     * @param string $dateTo Last day, YYYY-MM-DD (inclusive), not in the future.
     * @param int|string $sampleSize Number of sample visits, 0 to 100 (default 20).
     * @return array{checked_at: string, total: int, visits_total: int, action_level: bool, ip_mask_bytes: int, raw_data_limit: array{days: int, first_day: string, month: string}|null, sites: list<array{idsite: int, name: string, count: int, visits_total: int}>, sample: list<array>}
     *         checked_at: time of the check (UTC, "Y-m-d H:i:s"), only visits that started up to it are counted;
     *         total: matching visits; visits_total: all visits of these days, matching or not (a total close to it means
     *         a wide segment); action_level: true when the segment uses page or conversion data (whole visits
     *         are deleted anyway); ip_mask_bytes: when the segment has a condition on visitIp, how many bytes Matomo
     *         cuts off stored IP addresses (0 to 4; with 2 the address 198.51.0.0 stands for 65,536 addresses and a whole
     *         address matches nothing), else 0; raw_data_limit: where Matomo deletes raw data after a number of days:
     *         days, first_day (YYYY-MM-DD, the first day with raw data; reports of earlier days are not calculated
     *         again, and their visits are usually gone) and month (YYYY-MM, its month: the unique visitors can come
     *         out too low after the deletion); null when Matomo deletes no raw data or the range starts after that
     *         month; sites: count and all visits per website; sample: visits spread over the websites with matches,
     *         each with idsite, idvisit, visitor_id, time (website time zone, "Y-m-d H:i:s"), ip, browser and os
     *         (Matomo's codes), browser_name and os_name (readable names), device_type, actions, entry_url,
     *         referrer_type and referrer_name.
     */
    public function previewDeletion($idSites, $segment, $dateFrom, $dateTo, $sampleSize = 20)
    {
        Piwik::checkUserHasSuperUserAccess();
        $sampleSize = min(self::wholeNumber('sampleSize', $sampleSize, 20), 100);

        return $this->translated(fn() => $this->preview->build($idSites, $segment, $dateFrom, $dateTo, $sampleSize));
    }

    /**
     * The same check in short calls, for large websites: a page or event condition over a year can take longer than the
     * web server lets one request run. Each call counts for about 5 seconds; call it again with the returned next, and
     * otherwise the same parameters, until done is true. Send the parameters by POST: next can be long. A call that got
     * no answer can be repeated with the same next. To delete what was counted, pass checked_at as startedUpTo and total
     * as countedVisits to createJob().
     *
     * @param int|string $idSites One website ID, a comma-separated list of IDs or "all".
     * @param string $segment Matomo segment definition (required).
     * @param string $dateFrom First day, YYYY-MM-DD, counted in each website's time zone.
     * @param string $dateTo Last day, YYYY-MM-DD (inclusive), not in the future.
     * @param int|string $sampleSize Number of sample visits, 0 to 100 (default 20).
     * @param int|string $fast 1: let a fast copy of the raw data answer the first call where this Matomo has one, for
     *                         trying out segments: it can miss late changes, so count with 0 before createJob(). 0
     *                         (default): count in Matomo's own tables, as a deletion does.
     * @param string $next Empty for the first call (default), then the next of the answer before, unchanged. One that
     *                     belongs to other parameters: HTTP 400.
     * @return array{done: bool, next: string, percent: int, refused: string|null, fast: bool, checked_at: string, total: int|null}
     *         done: false while there is more to count: call again with next (empty once done); percent: 0 to 100, how
     *         much of the days is counted; checked_at: time of the check (UTC, "Y-m-d H:i:s"), the same in every call;
     *         total: matching visits counted so far. Once done, the answer also has all other keys of
     *         previewDeletion(). fast: true when a fast copy of the raw data answered (only with fast=1), checked_at is
     *         then the time of that copy (for days still running at most ten minutes back, for past days it can be
     *         older). refused: null, or why that copy could not answer (a text for the user): then done is true, total
     *         is null and checked_at is missing, because nothing was counted; fast=0 counts in Matomo's own tables,
     *         which can take many calls.
     */
    public function previewDeletionInSteps($idSites, $segment, $dateFrom, $dateTo, $sampleSize = 20, $fast = '0', $next = '')
    {
        Piwik::checkUserHasSuperUserAccess();
        $sampleSize = min(self::wholeNumber('sampleSize', $sampleSize, 20), 100);
        $fast = self::flagParameter('fast', $fast);
        // Matomo escapes the quotes of request values
        $next = Common::unsanitizeInputValue(RequestValue::text($next));
        $budget = $this->runtime->budgetFor(self::PREVIEW_BUDGET_SECONDS, self::PREVIEW_RESERVE_SECONDS);

        return $this->translated(fn() => $this->preview->buildInSteps($idSites, $segment, $dateFrom, $dateTo, $sampleSize, $fast, $next, $budget));
    }

    /**
     * Queues a deletion of every visit that matches the segment in the date range on the given websites and started
     * up to startedUpTo (default: the job's creation): visits that start later are kept. The queue is worked off by
     * processJobs(), the hourly task or the console. Deleted visits cannot be restored: check them with
     * previewDeletion() first and pass its checked_at as startedUpTo and its total as expectedVisits, or call with
     * dryRun=1. Both count everything in this one call: after previewDeletionInSteps() on a large website pass its total
     * as countedVisits instead.
     *
     * @param int|string $idSites One website ID, a comma-separated list of IDs or "all".
     * @param string $segment Matomo segment definition (required).
     * @param string $dateFrom First day, YYYY-MM-DD, counted in each website's time zone.
     * @param string $dateTo Last day, YYYY-MM-DD (inclusive), not in the future.
     * @param int|string $batchSize Visits per step, 100 to 10000; values outside are raised or lowered to these
     *                             limits; empty: the plugin's default (setting, 1000).
     * @param string $source "api" (default) or "ui"; only shown in the history and its filter. Other values: HTTP 400.
     * @param int|string $expectedVisits Optional: the number of visits you expect to delete (the total of
     *                                   previewDeletion()). When it differs from the visits that match now, nothing is
     *                                   queued and the call answers HTTP 400 with both numbers (also when visits that
     *                                   were still running at the time of the check match only now). Empty: not checked.
     * @param int|string $dryRun 1: only count, queue nothing (returns dry_run, checked_at, total, action_level,
     *                           sites); 0 (default).
     * @param string $startedUpTo Optional: UTC time "YYYY-MM-DD HH:MM:SS", the checked_at of previewDeletion(). Visits
     *                            that started later are kept. Empty or in the future: the time of this call.
     * @param int|string $countedVisits Optional: the total of a check just made with the same parameters, taken over
     *                                  unchecked as estimated_visits: the deletion then starts without counting again,
     *                                  which can take minutes on a large website. It deletes every match whatever this
     *                                  number is. Without effect with expectedVisits, which counts itself.
     * @return array With dryRun=1: {dry_run: true, checked_at: string, total: int, action_level: bool, sites: list<{idsite, name, count, visits_total}>}.
     *         Otherwise the created job:
     *         The job (`getJob` shape): idjob (int), status (queued, running, held, done, cancelled, failed),
     *         source (ui, api, console, rule, visitorlog), idrule (always null, reserved), idsites (int[]), segment (string),
     *         date_from and date_to (YYYY-MM-DD, days in each website's time zone), batch_size (visits per step),
     *         max_visits (always null, reserved), estimated_visits (int|null, the expectedVisits count or countedVisits, else counted when the job starts),
     *         deleted_visits (int), deleted_rows (rows per log table), batches (int), invalidated_dates (int, days
     *         marked for processing again), site_index and sites_total (int, the website being worked on),
     *         messages (list of {key, params}: translation keys, not text), error (string|null), created_by (login),
     *         created_at, started_at, finished_at and heartbeat_at (UTC, "Y-m-d H:i:s", null until set), started_up_to
     *         (UTC, visits that started later are kept), may_need_recalculation (bool, true when
     *         reports may still show the deleted visits: finished deletions of earlier versions, and those that were
     *         interrupted and then cancelled; see recalculateReports()).
     */
    public function createJob($idSites, $segment, $dateFrom, $dateTo, $batchSize = '', $source = 'api', $expectedVisits = '', $dryRun = '0', $startedUpTo = '', $countedVisits = '')
    {
        Piwik::checkUserHasSuperUserAccess();
        $source = self::choiceParameter('source', $source, [Job::SOURCE_API, Job::SOURCE_UI]) ?: Job::SOURCE_API;
        $batchSize = self::countParameter('batchSize', $batchSize) ?? '';
        $dry = self::flagParameter('dryRun', $dryRun);
        $expected = self::countParameter('expectedVisits', $expectedVisits);
        $startLimit = self::utcTimeParameter('startedUpTo', $startedUpTo);
        $counted = self::countParameter('countedVisits', $countedVisits);
        if ($dry || $expected !== null) {
            $preview = $this->translated(fn() => $this->preview->build($idSites, $segment, $dateFrom, $dateTo, 0, $startLimit));
            $startLimit = $preview['checked_at']; // visits that started since were not counted
            if ($expected !== null && $preview['total'] !== $expected) {
                throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorExpectedVisits', [$expected, $preview['total']]));
            }
            if ($dry) {
                return [
                    'dry_run' => true,
                    'checked_at' => $preview['checked_at'],
                    'total' => $preview['total'],
                    'action_level' => $preview['action_level'],
                    'sites' => $preview['sites'],
                ];
            }
        }
        $job = $this->translated(fn() => $this->factory->create(
            $idSites,
            $segment,
            $dateFrom,
            $dateTo,
            $batchSize,
            $this->defaultBatchSize(),
            $source,
            Piwik::getCurrentUserLogin(),
            // just counted: the job starts deleting without counting again
            $expected !== null ? $preview['total'] : $counted,
            $startLimit
        ));

        return $job->toApiArray();
    }

    /**
     * Works on the queue for up to 15 seconds and returns the jobs still active; call it again while any job is
     * queued or running (the admin page does so every few seconds).
     *
     * @return array{busy: bool, jobs: list<array>} busy: another process (console, hourly task, another page) holds the
     *         runner lock, so this call only reports; jobs: the queued, running and held jobs in the getJob shape.
     */
    public function processJobs()
    {
        Piwik::checkUserHasSuperUserAccess();
        // up to 15 seconds; on a host that keeps a shorter time limit, half of it
        $result = $this->runner->run($this->runtime->budgetFor(self::PROCESS_BUDGET_SECONDS, MatomoRunnerLock::TTL));

        return [
            'busy' => $result->busy,
            'jobs' => array_map(fn(Job $job) => $job->toApiArray(), $this->jobs->findActive()),
        ];
    }

    /**
     * Marks the reports of a finished deletion's days for recalculation once more, for all visits and every segment.
     * Only needed for deletions made with a version before 6.2.1 or 5.2.1, when a report with a segment still shows the
     * deleted visits, and for deletions that were cancelled after an interruption (may_need_recalculation of the job,
     * which stays true afterwards: once per deletion is enough); deletes nothing. Works for up to 10 seconds: call it again with the returned next as step until
     * done is true. Days whose raw data Matomo has deleted keep their reports, and so do the weeks and the month they
     * belong to. The reports are then calculated when they are next opened or, where only a cron job archives, by
     * the next archiving run.
     *
     * @param int|string $idJob The deletion's ID. It must be finished (status done, cancelled or failed), else HTTP 400;
     *                          unknown: HTTP 404.
     * @param int|string $step 0 for the first call (default), then the next of the answer before.
     * @return array{idjob: int, done: bool, next: int, steps: int, days: int, skipped_months: list<string>} next and
     *         steps: progress (one step is a website and a calendar month); days: days marked in this call;
     *         skipped_months: months (YYYY-MM) that keep their reports for at least one website, because Matomo no
     *         longer has all of their raw data (in this call).
     */
    public function recalculateReports($idJob, $step = 0)
    {
        Piwik::checkUserHasSuperUserAccess();
        $step = self::wholeNumber('step', $step, 0);
        $job = $this->requireJob($idJob);
        if (in_array($job->status, Job::ACTIVE_STATUSES, true)) {
            throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorJobStateChange', [$job->idJob, $job->status]));
        }

        $budget = $this->runtime->budgetFor(self::RECALCULATE_BUDGET_SECONDS, MatomoRunnerLock::TTL);

        return ['idjob' => (int) $job->idJob] + $this->recalculation->run($job, $step, $budget);
    }

    /**
     * Deletes one visit, as the button in Matomo's visitor log does: the visit must belong to the website. The deletion
     * runs as a job of its own (source visitorlog) for up to 15 seconds in this request; while another deletion holds
     * the queue, it stays queued and is deleted once the deletions ahead of it are done (by the admin page, the hourly
     * task or the console). The reports of the visit's days are processed again. Cannot be undone.
     *
     * @param int|string $idSite The website ID of the visit.
     * @param int|string $idVisit The visit ID (idVisit in Live.getLastVisitsDetails).
     * @return array The job (getJob shape): status done with deleted_visits 1 when the visit is deleted, done with
     *         deleted_visits 0 when it was gone by then (deleted elsewhere, or moved to the next day by a later action),
     *         queued or running while another deletion holds the queue, failed with its error otherwise. Unknown visit or
     *         a visit of another website: HTTP 404; not a whole number: HTTP 400.
     */
    public function deleteVisit($idSite, $idVisit)
    {
        Piwik::checkUserHasSuperUserAccess();
        $idSite = self::wholeNumber('idSite', $idSite, 0);
        $idVisit = self::wholeNumber('idVisit', $idVisit, 0);
        $visit = $idVisit > 0 ? $this->finder->visit($idVisit) : null;
        if ($visit === null || $visit['idsite'] !== $idSite) {
            throw self::notFound(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorVisitNotFound', [$idVisit, $idSite]));
        }
        // the job's day: the local day of the visit's last action, as the deletion windows count it
        $day = DateWindow::localDayOf($visit['time'], $this->sites->timezone($idSite));
        $job = $this->translated(fn() => $this->factory->create(
            $idSite,
            'visitId==' . $idVisit,
            $day,
            $day,
            '',
            $this->defaultBatchSize(),
            Job::SOURCE_VISITORLOG,
            Piwik::getCurrentUserLogin(),
            1
        ));
        $this->runner->run($this->runtime->budgetFor(self::PROCESS_BUDGET_SECONDS, MatomoRunnerLock::TTL), $job->idJob);

        return $this->requireJob($job->idJob)->toApiArray();
    }

    /**
     * Returns one deletion job with its progress and result.
     *
     * @param int|string $idJob The job ID (idjob of createJob() or getJobs()).
     * @return array The job:
     *         The job (`getJob` shape): idjob (int), status (queued, running, held, done, cancelled, failed),
     *         source (ui, api, console, rule, visitorlog), idrule (always null, reserved), idsites (int[]), segment (string),
     *         date_from and date_to (YYYY-MM-DD, days in each website's time zone), batch_size (visits per step),
     *         max_visits (always null, reserved), estimated_visits (int|null, the expectedVisits count or countedVisits, else counted when the job starts),
     *         deleted_visits (int), deleted_rows (rows per log table), batches (int), invalidated_dates (int, days
     *         marked for processing again), site_index and sites_total (int, the website being worked on),
     *         messages (list of {key, params}: translation keys, not text), error (string|null), created_by (login),
     *         created_at, started_at, finished_at and heartbeat_at (UTC, "Y-m-d H:i:s", null until set), started_up_to
     *         (UTC, visits that started later are kept), may_need_recalculation (bool, true when
     *         reports may still show the deleted visits: finished deletions of earlier versions, and those that were
     *         interrupted and then cancelled; see recalculateReports()).
     */
    public function getJob($idJob)
    {
        Piwik::checkUserHasSuperUserAccess();

        return $this->requireJob($idJob)->toApiArray();
    }

    /**
     * Lists deletion jobs, newest first: the history of the admin page.
     *
     * @param int|string $offset Number of jobs to skip, 0 or more (default 0).
     * @param int|string $limit Number of jobs, 1 to 500 (default 50). Over HTTP, Matomo itself cuts the list to 100
     *                          unless the request has filter_limit (-1: all; filter_offset: rows to skip).
     * @param string $status Only jobs in this status: queued, running, held, done, cancelled or failed; empty: all.
     * @param string $source Only jobs started this way: ui, api, console, rule or visitorlog; empty: all.
     * @return list<array> Jobs in the getJob shape.
     */
    public function getJobs($offset = 0, $limit = 50, $status = '', $source = '')
    {
        Piwik::checkUserHasSuperUserAccess();
        $status = self::choiceParameter('status', $status, self::STATUSES);
        $source = self::choiceParameter('source', $source, self::SOURCES);
        $jobs = $this->jobs->find(
            self::wholeNumber('offset', $offset, 0),
            max(1, min(self::wholeNumber('limit', $limit, 50), 500)),
            $status,
            $source
        );

        return array_map(fn(Job $job) => $job->toApiArray(), $jobs);
    }

    /**
     * Stops a queued, running or held deletion; visits deleted so far stay deleted.
     *
     * @param int|string $idJob The job ID.
     * @return array The stopped job in the getJob shape (status cancelled).
     */
    public function cancelJob($idJob)
    {
        Piwik::checkUserHasSuperUserAccess();

        $idJob = self::wholeNumber('idJob', $idJob, 0);

        return $this->translated(fn() => $this->control->cancel($idJob))->toApiArray();
    }

    /**
     * Queues a failed deletion again; it continues where it stopped.
     *
     * @param int|string $idJob The job ID of a failed job.
     * @return array The job in the getJob shape (status queued).
     */
    public function retryJob($idJob)
    {
        Piwik::checkUserHasSuperUserAccess();

        $idJob = self::wholeNumber('idJob', $idJob, 0);

        return $this->translated(fn() => $this->control->retry($idJob))->toApiArray();
    }

    /**
     * One answer to the feedback question under the admin page (thumbs up or down). The Matomo server sends it to
     * Feinwerk (Feedback\PluginFeedback), never the browser; store errors are only logged. One vote per user and question
     * every 10 seconds and at most PluginFeedback::SERVER_CAP votes a minute per server.
     *
     * @param string $topic one of PluginFeedback::TOPICS
     * @param string $vote up or down
     * @return array{sent: bool}
     */
    public function sendFeedback($topic, $vote)
    {
        Piwik::checkUserHasSuperUserAccess();
        if (!PluginFeedback::enabled()) {
            return ['sent' => false];
        }
        try {
            $payload = PluginFeedback::payload(
                trim((string) $topic),
                trim((string) $vote),
                (string) PluginManager::getInstance()->getLoadedPlugin(PluginFeedback::PLUGIN)->getVersion(),
                Version::VERSION,
                (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
                (string) StaticContainer::get(Translator::class)->getCurrentLanguage()
            );
        } catch (\InvalidArgumentException $e) {
            throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_FeedbackInvalid'), $e);
        }
        $key = PluginFeedback::throttleOption(Piwik::getCurrentUserLogin(), $payload['topic']);
        if (time() - (int) Option::get($key) < 10) {
            return ['sent' => false];
        }
        $server = PluginFeedback::countVote((string) Option::get(PluginFeedback::SERVER_OPTION), time());
        if ($server === null) {
            return ['sent' => false];
        }
        Option::set($key, (string) time());
        Option::set(PluginFeedback::SERVER_OPTION, $server);

        return ['sent' => (new PluginFeedback())->send($payload)];
    }

    /**
     * @return array{idSites: int[], segment: string, range: DateRange}
     */
    private function validate($idSites, $segment, $dateFrom, $dateTo): array
    {
        return $this->translated(fn() => $this->factory->validate($idSites, $segment, $dateFrom, $dateTo));
    }

    /**
     * Runs the operation; invalid input becomes HTTP 400 and an unknown job HTTP 404 (see Input\HttpErrorStatus), each
     * with the translated message.
     *
     * @return mixed
     */
    private function translated(callable $operation)
    {
        try {
            return $operation();
        } catch (InvalidInputException $e) {
            $message = Piwik::translate($e->translationKey, $e->params);
            if ($e->translationKey === 'FeinwerkDeleteVisitsFilter_ErrorJobNotFound') {
                throw self::notFound($message, $e);
            }
            throw self::badRequest($message, $e);
        }
    }

    private static function badRequest(string $message, ?\Throwable $previous = null): \Exception
    {
        return HttpErrorStatus::wanted() ? new BadRequestException($message, $previous) : new \Exception($message, 0, $previous);
    }

    private static function notFound(string $message, ?\Throwable $previous = null): \Exception
    {
        return HttpErrorStatus::wanted() ? new JobNotFoundException($message, $previous) : new \Exception($message, 0, $previous);
    }

    /** An optional enum parameter: '' or one of $allowed, else HTTP 400 naming the parameter and the allowed values. */
    private static function choiceParameter(string $name, $value, array $allowed): string
    {
        $value = RequestValue::text($value);
        if ($value !== '' && !in_array($value, $allowed, true)) {
            throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorInvalidChoice', [$value, $name, implode(', ', $allowed)]));
        }

        return $value;
    }

    /** A 0/1 parameter (also true/false); anything else is HTTP 400. */
    private static function flagParameter(string $name, $value): bool
    {
        $text = strtolower(RequestValue::text($value));
        if (in_array($text, ['1', 'true'], true) || $value === true) {
            return true;
        }
        if (in_array($text, ['', '0', 'false'], true) || $value === false) {
            return false;
        }
        throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorInvalidChoice', [$text, $name, '0, 1']));
    }

    /** An optional count: '' means none, otherwise a whole number of 0 or more, else HTTP 400. */
    private static function countParameter(string $name, $value): ?int
    {
        $text = RequestValue::text($value);
        if ($text === '') {
            return null;
        }
        if (!preg_match('/^\d{1,12}$/', $text)) {
            throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorInvalidNumber', [$text, $name]));
        }

        return (int) $text;
    }

    /** A whole number of 0 or more, $default when empty; anything else is refused with HTTP 400 naming the parameter. */
    private static function wholeNumber(string $name, $value, int $default): int
    {
        return self::countParameter($name, $value) ?? $default;
    }

    /** An optional UTC time (YYYY-MM-DD HH:MM:SS), at most now; anything else is refused with HTTP 400. */
    private static function utcTimeParameter(string $name, $value): ?string
    {
        $text = RequestValue::text($value);
        if ($text === '') {
            return null;
        }
        $time = \DateTimeImmutable::createFromFormat('!Y-m-d H:i:s', $text, new \DateTimeZone('UTC'));
        if ($time === false || $time->format('Y-m-d H:i:s') !== $text) {
            throw self::badRequest(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorInvalidUtcTime', [$text, $name]));
        }

        return min($text, gmdate('Y-m-d H:i:s'));
    }

    private function window(int $idSite, DateRange $range): DateWindow
    {
        return DateWindow::forLocalDays($range->from, $range->to, $this->sites->timezone($idSite));
    }

    private function requireJob($idJob): Job
    {
        $idJob = self::wholeNumber('idJob', $idJob, 0);
        $job = $this->jobs->get($idJob);
        if ($job === null) {
            throw self::notFound(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorJobNotFound', [$idJob]));
        }

        return $job;
    }

    private function defaultBatchSize(): int
    {
        return (int) (new SystemSettings())->defaultBatchSize->getValue();
    }
}
