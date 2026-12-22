<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\ArchiveInvalidation;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DayReports;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\MatomoEnvironment;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\SiteDirectory;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitSource;

/**
 * Marks the reports of a finished deletion's days for recalculation once more, for all visits and every segment. For
 * deletions made with versions that left reports with a segment as they were.
 *
 * Works in steps of one website and calendar month, so a deletion over many websites and years fits into several short
 * requests: the caller passes the next step on.
 *
 * Only what Matomo can calculate again is touched. A day with reports whose raw data is gone (deleted by Matomo, now or
 * under an earlier setting, or imported reports) stays as it is, and with it its whole week and month: their unique
 * visitors would be counted from the days that are left. A day that is really empty loses the outdated segment reports:
 * its report of all visits says 0, or it is to be recalculated and Matomo cannot have deleted the raw data itself.
 */
class ReportRecalculation
{
    public function __construct(
        private DayReports $reports,
        private VisitSource $visits,
        private ArchiveInvalidation $invalidation,
        private SiteDirectory $sites,
        private MatomoEnvironment $matomo,
        private Clock $clock
    ) {
    }

    /**
     * @param int      $step          the step to start with (0 first, then the returned next)
     * @param int|null $budgetSeconds stop after this time (at least one step is done); null: until the end
     * @return array{done: bool, next: int, steps: int, days: int, skipped_months: list<string>} days: marked in this
     *         call; skipped_months: months (YYYY-MM) left alone in this call, see above
     */
    public function run(Job $job, int $step, ?int $budgetSeconds): array
    {
        if (!$job->hasDeletedVisits()) {
            return ['done' => true, 'next' => 0, 'steps' => 0, 'days' => 0, 'skipped_months' => []];
        }
        $months = self::months($job->dateFrom, min($job->dateTo, gmdate('Y-m-d', $this->clock->now())));
        $steps = count($job->idSites) * count($months);
        $partly = $months === [] ? null : $this->matomo->rawDataLimit($months[0][0]);
        $completeSince = $this->matomo->rawDataCompleteSince();
        $noted = $this->reports->notedDays();
        $started = $this->clock->now();
        $days = 0;
        $skipped = [];
        for ($next = max(0, $step); $next < $steps; $next++) {
            if ($next > $step && $budgetSeconds !== null && $this->clock->now() - $started >= $budgetSeconds) {
                break;
            }
            $idSite = $job->idSites[intdiv($next, count($months))];
            [$from, $to] = $months[$next % count($months)];
            if (!$this->sites->exists($idSite)) {
                continue;
            }
            $month = substr($from, 0, 7);
            // Matomo marks no day before its raw data limit, and the month of that limit has lost its first days
            $marked = $partly !== null && $month <= $partly['month'] ? null : $this->markMonth($idSite, $from, $to, $completeSince, $noted);
            // the first step can be the day before the range, which may lie in a month the deletion did not touch
            if ($marked === null && $month >= substr($job->dateFrom, 0, 7)) {
                $skipped[$month] = $month;
            }
            $days += (int) $marked;
        }
        sort($skipped);

        return [
            'done' => $next >= $steps,
            'next' => min($next, $steps),
            'steps' => $steps,
            'days' => $days,
            'skipped_months' => $skipped,
        ];
    }

    /**
     * @param array<string, list<int>> $noted see DayReports::notedDays()
     * @return int|null number of days marked, null: the month stays as it is
     */
    private function markMonth(int $idSite, string $from, string $to, ?string $completeSince, array $noted): ?int
    {
        $timezone = $this->sites->timezone($idSite);
        $first = new \DateTimeImmutable(substr($from, 0, 8) . '01');
        // the whole month, and the days before it in its first week
        $reports = $this->reports->days(
            $idSite,
            self::monday($first->format('Y-m-d')),
            min($first->modify('last day of this month')->format('Y-m-d'), gmdate('Y-m-d', $this->clock->now()))
        );
        $withVisits = [];
        $empty = [];
        $kept = ''; // the last day with a report but without its raw data
        foreach ($reports as $day => ['visits' => $visits, 'valid' => $valid]) {
            $window = DateWindow::forLocalDays($day, $day, $timezone);
            $outdated = !$valid || in_array($idSite, $noted[$day] ?? [], true);
            if ($this->visits->windowEnd($idSite, $window, null, 1) !== null) {
                if (self::startsBeforeRawData($window, $completeSince)) {
                    $kept = $day;
                } else {
                    $withVisits[] = $day;
                }
            } elseif ($visits === 0 || ($outdated && $completeSince !== null && $window->fromUtc > $completeSince)) {
                // the second: Matomo calculates nothing for a day without visits, so the report of a day that a deletion
                // emptied stays outdated and keeps its old number
                $empty[] = $day;
            } else {
                // visits in a report of all visits or of a segment, but nothing to calculate them from
                $kept = $day;
            }
        }
        if ($kept >= $first->format('Y-m-d')) {
            return null;
        }
        $wanted = static fn(string $day) => $day >= $from && $day <= $to && ($kept === '' || self::monday($day) > $kept);
        $empty = array_values(array_filter($empty, $wanted));
        $marked = $this->invalidation->invalidate($idSite, array_merge(array_values(array_filter($withVisits, $wanted)), $empty));
        $this->invalidation->removeOutdatedSegments($idSite, array_values(array_intersect($empty, $marked)));

        return count($marked);
    }

    /**
     * Whether the first raw data Matomo still has lies in this day of the website, and the day starts before midnight
     * UTC: Matomo deletes raw data up to that hour, so the first hours of the day can be gone.
     */
    private static function startsBeforeRawData(DateWindow $window, ?string $completeSince): bool
    {
        return $completeSince !== null && $completeSince !== ''
            && $completeSince < $window->toUtcExclusive
            && $window->fromUtc < substr($completeSince, 0, 10) . ' 00:00:00';
    }

    private static function monday(string $day): string
    {
        return (new \DateTimeImmutable($day))->modify('monday this week')->format('Y-m-d');
    }

    /**
     * The calendar months of a date range, cut to the range. It starts a day earlier: visits that crossed midnight had
     * actions in the day before.
     *
     * @return list<array{string, string}> first and last day (YYYY-MM-DD)
     */
    public static function months(string $from, string $to): array
    {
        $day = (new \DateTimeImmutable($from))->modify('-1 day');
        $end = new \DateTimeImmutable($to);
        $months = [];
        while ($day <= $end) {
            $last = min($day->modify('last day of this month'), $end);
            $months[] = [$day->format('Y-m-d'), $last->format('Y-m-d')];
            $day = $day->modify('first day of next month');
        }

        return $months;
    }
}
