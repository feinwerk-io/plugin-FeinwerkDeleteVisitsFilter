<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\Cursor;

final class JobProgress
{
    /**
     * Only visits that started up to this time (UTC) are deleted: when the matches were checked. Null for deletions
     * without a check before (then the time they were created, see Job::startLimit).
     */
    public ?string $startedUpTo = null;

    /**
     * Whether every report of the deleted visits' days is calculated again, also those with a segment. False for
     * deletions created with a version that did not say so; some of these versions left reports with a segment as they were.
     */
    public bool $allReports = false;

    /** How far the count before the deletion is; null when it is done or was not needed. */
    public ?CountProgress $counting = null;

    /** Index into Job::$idSites of the website being processed. */
    public int $siteIndex = 0;

    /** Number of deletion batches executed so far. */
    public int $batches = 0;

    /**
     * idsite => the last visit up to which everything matching is deleted (the end of a scanned window or the last
     * visit of a deleted batch). Dropped when the website is finished, so the progress stays small for many websites.
     *
     * @var array<int, Cursor>
     */
    private array $cursors = [];

    /** distinct days counted for websites already finished */
    private int $invalidatedDone = 0;

    /**
     * The batch being deleted, saved before the purge and cleared after it. Matomo deletes a visit's actions and
     * conversions before the visit itself, each in its own statement: after a crash in between, the visit may no
     * longer match a segment on actions or conversions, so the next run deletes these visits by id first.
     *
     * @var array{site: int, ids: list<int>, days: list<string>, until: string}|null
     */
    private ?array $pending = null;

    /**
     * Per website the last counted local day and the number of distinct days counted, so this stays small however long
     * the date range is. Days of one website arrive nearly in order (windows are ordered by time); a day before the
     * last counted one (the first-action day of a visit that crossed midnight) is not counted again. The count is shown
     * to the user only; archive invalidation always uses every day of a batch.
     *
     * @var array<int, array{last: string, count: int}>
     */
    private array $invalidated = [];

    public function cursorFor(int $idSite): ?Cursor
    {
        return $this->cursors[$idSite] ?? null;
    }

    public function setCursor(int $idSite, Cursor $cursor): void
    {
        $this->cursors[$idSite] = $cursor;
    }

    /** The website at siteIndex is done: on to the next one, keeping only its count of days. */
    public function finishSite(int $idSite): void
    {
        unset($this->cursors[$idSite]);
        $this->invalidatedDone += $this->invalidated[$idSite]['count'] ?? 0;
        unset($this->invalidated[$idSite]);
        $this->siteIndex++;
    }

    /**
     * @param list<int>    $ids
     * @param list<string> $days  local days already invalidated for these visits
     * @param string       $until the latest last action time (UTC) of these visits
     */
    public function startBatch(int $idSite, array $ids, array $days, string $until): void
    {
        $this->pending = [
            'site' => $idSite,
            'ids' => array_values($ids),
            'days' => array_values($days),
            'until' => $until,
        ];
    }

    /** @return array{site: int, ids: list<int>, days: list<string>, until: string}|null */
    public function pendingBatch(): ?array
    {
        return $this->pending;
    }

    public function endBatch(): void
    {
        $this->pending = null;
    }

    /**
     * Counts local days (for display) and returns those not counted before, sorted.
     *
     * @param string[] $days
     * @return string[]
     */
    public function addInvalidatedDays(int $idSite, array $days): array
    {
        $days = array_values(array_unique($days));
        sort($days);
        $last = $this->invalidated[$idSite]['last'] ?? null;
        $new = array_values(array_filter($days, fn(string $day) => $last === null || $day > $last));
        if ($new !== []) {
            $this->invalidated[$idSite] = [
                'last' => end($new),
                'count' => ($this->invalidated[$idSite]['count'] ?? 0) + count($new),
            ];
        }

        return $new;
    }

    public function invalidatedCount(): int
    {
        return $this->invalidatedDone + array_sum(array_column($this->invalidated, 'count'));
    }

    public function toArray(): array
    {
        return [
            'started_up_to' => $this->startedUpTo,
            'all_reports' => $this->allReports,
            'site_index' => $this->siteIndex,
            'batches' => $this->batches,
            'cursors' => (object) array_map(fn(Cursor $cursor) => $cursor->toArray(), $this->cursors),
            'invalidated' => (object) $this->invalidated,
            'invalidated_done' => $this->invalidatedDone,
            'pending' => $this->pending,
        ] + ($this->counting === null ? [] : ['counting' => $this->counting->toArray()]);
    }

    public static function fromArray(array $data): self
    {
        $progress = new self();
        $progress->startedUpTo = isset($data['started_up_to']) ? (string) $data['started_up_to'] : null;
        $progress->allReports = !empty($data['all_reports']);
        $progress->siteIndex = (int) ($data['site_index'] ?? 0);
        $progress->batches = (int) ($data['batches'] ?? 0);
        $progress->invalidatedDone = (int) ($data['invalidated_done'] ?? 0);
        $pending = $data['pending'] ?? null;
        if (is_array($pending) && isset($pending['site'], $pending['ids']) && is_array($pending['ids'])) {
            $progress->pending = [
                'site' => (int) $pending['site'],
                'ids' => array_values(array_map('intval', $pending['ids'])),
                'days' => array_values(array_map('strval', (array) ($pending['days'] ?? []))),
                'until' => (string) ($pending['until'] ?? ''),
            ];
        }
        if (is_array($data['counting'] ?? null)) {
            try {
                $progress->counting = CountProgress::fromArray($data['counting']);
            } catch (\InvalidArgumentException $e) {
                // counted from the start again
            }
        }
        foreach (($data['cursors'] ?? []) as $idSite => $cursor) {
            $progress->cursors[(int) $idSite] = Cursor::fromArray($cursor);
        }
        foreach (($data['invalidated'] ?? []) as $idSite => $entry) {
            if (isset($entry['last'], $entry['count'])) {
                $progress->invalidated[(int) $idSite] = ['last' => (string) $entry['last'], 'count' => (int) $entry['count']];
            } elseif (is_array($entry) && $entry !== []) {
                // Format of earlier development builds: list of day strings.
                $days = array_values(array_unique(array_map('strval', $entry)));
                $progress->invalidated[(int) $idSite] = ['last' => max($days), 'count' => count($days)];
            }
        }

        return $progress;
    }
}
