<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\MatomoEnvironment;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\SiteDirectory;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitFinder;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitSampler;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast\FastCopy;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast\FastCopyBusy;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast\NotFast;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\InvalidInputException;

class DeletionPreview
{
    public function __construct(
        private JobFactory $factory,
        private VisitFinder $finder,
        private MatchCounter $counter,
        private VisitSampler $sampler,
        private SiteDirectory $sites,
        private MatomoEnvironment $matomo,
        private Clock $clock,
        private FastCopy $copy
    ) {
    }

    /**
     * Counts the visits a deletion would take: those that match and started up to checked_at. Passed on to the job
     * (JobFactory::create), that time keeps every visit that started since. Counts in Matomo's own tables, which the
     * deletion reads too.
     *
     * @param string|null $startedUpTo UTC time of an earlier check; null: now
     * @return array{checked_at: string, total: int, visits_total: int, action_level: bool, ip_mask_bytes: int, raw_data_limit: array{days: int, first_day: string, month: string}|null, sites: list<array{idsite: int, name: string, count: int, visits_total: int}>, sample: list<array>}
     * @throws InvalidInputException
     */
    public function build($idSites, $segment, $dateFrom, $dateTo, int $sampleSize, ?string $startedUpTo = null): array
    {
        $checkedAt = $startedUpTo ?? $this->now();
        $input = $this->factory->validate($idSites, $segment, $dateFrom, $dateTo);
        $windows = $this->windows($input, $checkedAt);
        $counted = new CountProgress();
        do {
            $done = $this->counter->step($counted, $windows, $input['segment'], $sampleSize);
        } while (!$done);

        return $this->result($input, $windows, $checkedAt, $counted, $sampleSize);
    }

    /**
     * The same in calls of about $budgetSeconds: the first one without $next, then with the next of the answer before
     * until done is true.
     *
     * With $fast, for trying out segments, a fast copy of the raw data answers at once where there is one that has all
     * websites and days; fast is then true and checked_at the time of the copy. Not for confirming a deletion: visits that
     * were changed since (their location, their conversions) can have their old values in the copy. When the copy has no
     * time or memory for it, refused says so and nothing is counted: Matomo's tables would take far longer still, so that
     * is the user's choice.
     *
     * @return array{done: bool, next: string, percent: int, refused: string|null, fast: bool, total: int|null} and the
     *         keys of build(), once done
     * @throws InvalidInputException
     */
    public function buildInSteps($idSites, $segment, $dateFrom, $dateTo, int $sampleSize, bool $fast, string $next, int $budgetSeconds): array
    {
        // what a count was begun for: its next steps count the same
        $question = md5(serialize([$idSites, $segment, $dateFrom, $dateTo, $sampleSize]));
        $start = $this->clock->now();
        if ($next === '') {
            $input = $this->factory->validate($idSites, $segment, $dateFrom, $dateTo);
            $checkedAt = $this->now();
            $counted = new CountProgress();
        } else {
            // the first call has checked the segment on every website
            $input = $this->factory->read($idSites, $segment, $dateFrom, $dateTo);
            [$checkedAt, $counted] = $this->continued($next, $question);
        }
        $windows = $this->windows($input, $checkedAt);
        // with hundreds of websites the first call may have no time left after its checks: it counts one, the next calls the
        // others, each with all of its time for counting
        $deadline = ($next === '' ? $start : $this->clock->now()) + $budgetSeconds;
        if ($next === '' && $fast) {
            try {
                $answer = $this->buildFast($input, $checkedAt, $sampleSize);
            } catch (FastCopyBusy $e) {
                return ['done' => true, 'next' => '', 'percent' => 0, 'refused' => $e->getMessage(), 'fast' => false, 'total' => null];
            }
            if ($answer !== null) {
                return ['done' => true, 'next' => '', 'percent' => 100, 'refused' => null, 'fast' => true] + $answer;
            }
        }
        do {
            $done = $this->counter->step($counted, $windows, $input['segment'], $sampleSize);
        } while (!$done && $this->clock->now() < $deadline);
        if ($done) {
            return ['done' => true, 'next' => '', 'percent' => 100, 'refused' => null, 'fast' => false]
                + $this->result($input, $windows, $checkedAt, $counted, $sampleSize);
        }

        return [
            'done' => false,
            'next' => (string) json_encode([
                'of' => $question,
                'checked_at' => $checkedAt,
                'issued' => $this->clock->now(),
                'counted' => $counted->toArray(),
            ]),
            'percent' => MatchCounter::percent($counted, $windows),
            'refused' => null,
            'fast' => false,
            'checked_at' => $checkedAt,
            'total' => $counted->total(),
        ];
    }

    /**
     * @return array{0: string, 1: CountProgress} the time of the check and what is counted
     * @throws InvalidInputException when $next is not from an answer to the same question
     */
    private function continued(string $next, string $question): array
    {
        $data = json_decode($next, true);
        try {
            if (!is_array($data) || ($data['of'] ?? null) !== $question || !is_array($data['counted'] ?? null)
                || !CountProgress::isTime($data['checked_at'] ?? null) || !is_int($data['issued'] ?? null) || $data['issued'] < 0) {
                throw new \InvalidArgumentException('not from this check');
            }
            $counted = CountProgress::fromArray($data['counted']);
            $this->counter->askedAfter($counted, $this->clock->now() - $data['issued']);

            return [min($data['checked_at'], $this->now()), $counted];
        } catch (\InvalidArgumentException $e) {
            throw new InvalidInputException('FeinwerkDeleteVisitsFilter_ErrorInvalidNext', ['next']);
        }
    }

    /**
     * @return array|null see build(); null when Matomo's tables have to answer
     * @throws FastCopyBusy
     */
    private function buildFast(array $input, string $checkedAt, int $sampleSize): ?array
    {
        // no copy has the IP addresses
        $copy = self::hasIpCondition($input['segment']) ? null : $this->copy->matches($this->windows($input));
        if ($copy === null) {
            return null;
        }
        try {
            $copiedAt = min($checkedAt, gmdate('Y-m-d H:i:s', $copy->asOf()));
            $windows = $this->windows($input, $copiedAt);
            $counted = new CountProgress();
            foreach ($windows as $idSite => $window) {
                $counted->add($idSite, $copy->count($idSite, $input['segment'], $window), $copy->countAll($idSite, $window), [], null);
            }
            foreach (self::sampleQuotas($counted->counts, $sampleSize) as $idSite => $quota) {
                $counted->ids[$idSite] = $copy->findIds($idSite, $input['segment'], $windows[$idSite], $quota);
            }

            return $this->result($input, $windows, $copiedAt, $counted, $sampleSize);
        } catch (NotFast $e) {
            return null; // Matomo's tables answer the whole check: one check, one source
        }
    }

    /** A second back: a visit that starts in this very second could be missing from the count. */
    private function now(): string
    {
        return gmdate('Y-m-d H:i:s', $this->clock->now() - 1);
    }

    /**
     * @param string|null $startedUpTo only visits that started up to this time (UTC)
     * @return array<int, DateWindow> the days in the time zone of each website
     */
    private function windows(array $input, ?string $startedUpTo = null): array
    {
        $windows = [];
        foreach ($input['idSites'] as $idSite) {
            $window = DateWindow::forLocalDays($input['range']->from, $input['range']->to, $this->sites->timezone($idSite));
            $windows[$idSite] = $startedUpTo === null ? $window : $window->startedUpTo($startedUpTo);
        }

        return $windows;
    }

    private static function hasIpCondition(string $segment): bool
    {
        // decoded as well: a segment may arrive URL-encoded as a whole
        return preg_match('/(?:^|[;,])\s*visitIp\s*[=!<>]/', $segment . ';' . urldecode($segment)) === 1;
    }

    /** @param array<int, DateWindow> $windows */
    private function result(array $input, array $windows, string $checkedAt, CountProgress $counted, int $sampleSize): array
    {
        $segment = $input['segment'];
        $hasIpCondition = self::hasIpCondition($segment);
        $maskBytes = 0;
        $sites = [];
        foreach (array_keys($windows) as $idSite) {
            $sites[] = [
                'idsite' => $idSite,
                'name' => $this->sites->name($idSite),
                'count' => $counted->counts[$idSite] ?? 0,
                'visits_total' => $counted->totals[$idSite] ?? 0,
            ];
            $maskBytes = $hasIpCondition ? max($maskBytes, $this->matomo->ipMaskBytes($idSite)) : 0;
        }
        // where there are matches; any website when there are none
        $matched = array_intersect_key($windows, array_filter($counted->counts)) ?: array_slice($windows, 0, 1, true);
        $sample = [];
        foreach (self::sampleQuotas(array_column($sites, 'count', 'idsite'), $sampleSize) as $idSite => $quota) {
            $ids = array_slice($counted->ids[$idSite] ?? [], 0, $quota);
            $sample = array_merge($sample, $this->sampler->details($idSite, $ids, $this->sites->timezone($idSite)));
        }

        return [
            'checked_at' => $checkedAt,
            'total' => array_sum(array_column($sites, 'count')),
            'visits_total' => array_sum(array_column($sites, 'visits_total')),
            'action_level' => $this->finder->isActionLevel($matched, $segment),
            'ip_mask_bytes' => $maskBytes,
            'raw_data_limit' => $this->matomo->rawDataLimit($input['range']->from),
            'sites' => $sites,
            'sample' => $sample,
        ];
    }

    /**
     * Spreads the sample over the websites with matches, one row at a time in turn, so a website with few matches is
     * not hidden behind the first one.
     *
     * @param array<int, int> $counts matches per website ID, in the order of the request
     * @return array<int, int> rows per website ID (only websites with at least one row), same order
     */
    public static function sampleQuotas(array $counts, int $size): array
    {
        $quotas = array_fill_keys(array_keys($counts), 0);
        $left = max(0, $size);
        while ($left > 0) {
            $added = false;
            foreach ($counts as $idSite => $count) {
                if ($left > 0 && $quotas[$idSite] < $count) {
                    $quotas[$idSite]++;
                    $left--;
                    $added = true;
                }
            }
            if (!$added) {
                break;
            }
        }

        return array_filter($quotas, fn(int $quota) => $quota > 0);
    }
}
