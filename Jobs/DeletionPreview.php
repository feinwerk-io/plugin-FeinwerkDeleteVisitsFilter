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
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\InvalidInputException;

class DeletionPreview
{
    public function __construct(
        private JobFactory $factory,
        private VisitFinder $finder,
        private VisitSampler $sampler,
        private SiteDirectory $sites,
        private MatomoEnvironment $matomo,
        private Clock $clock
    ) {
    }

    /**
     * Counts the visits a deletion would take: those that match and started up to checked_at. Passed on to the job
     * (JobFactory::create), that time keeps every visit that started since.
     *
     * @param string|null $startedUpTo UTC time of an earlier check; null: now
     * @return array{checked_at: string, total: int, visits_total: int, action_level: bool, ip_mask_bytes: int, raw_data_limit: array{days: int, first_day: string, month: string}|null, sites: list<array{idsite: int, name: string, count: int, visits_total: int}>, sample: list<array>}
     * @throws InvalidInputException
     */
    public function build($idSites, $segment, $dateFrom, $dateTo, int $sampleSize, ?string $startedUpTo = null): array
    {
        // a second back: a visit that starts in this very second could be missing from the count
        $checkedAt = $startedUpTo ?? gmdate('Y-m-d H:i:s', $this->clock->now() - 1);
        $input = $this->factory->validate($idSites, $segment, $dateFrom, $dateTo);
        // decoded as well: a segment may arrive URL-encoded as a whole
        $hasIpCondition = preg_match('/(?:^|[;,])\s*visitIp\s*[=!<>]/', $input['segment'] . ';' . urldecode($input['segment'])) === 1;
        $maskBytes = 0;
        $total = 0;
        $visitsTotal = 0;
        $actionLevel = false;
        $sites = [];
        $windows = [];
        $counts = [];
        foreach ($input['idSites'] as $idSite) {
            $timezone = $this->sites->timezone($idSite);
            $window = DateWindow::forLocalDays($input['range']->from, $input['range']->to, $timezone)->startedUpTo($checkedAt);
            $windows[$idSite] = [$window, $timezone];
            $count = $this->finder->count($idSite, $input['segment'], $window);
            $counts[$idSite] = $count;
            $total += $count;
            $all = $this->finder->countAll($idSite, $window);
            $visitsTotal += $all;
            $sites[] = ['idsite' => $idSite, 'name' => $this->sites->name($idSite), 'count' => $count, 'visits_total' => $all];
            $maskBytes = $hasIpCondition ? max($maskBytes, $this->matomo->ipMaskBytes($idSite)) : 0;
            $actionLevel = $actionLevel || $this->finder->isActionLevel($idSite, $input['segment'], $window);
        }
        $sample = [];
        foreach (self::sampleQuotas($counts, $sampleSize) as $idSite => $quota) {
            [$window, $timezone] = $windows[$idSite];
            $sample = array_merge($sample, $this->sampler->sample($idSite, $input['segment'], $window, $timezone, $quota));
        }

        return [
            'checked_at' => $checkedAt,
            'total' => $total,
            'visits_total' => $visitsTotal,
            'action_level' => $actionLevel,
            'ip_mask_bytes' => $maskBytes,
            'raw_data_limit' => $total > 0 ? $this->matomo->rawDataLimit($input['range']->from) : null,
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
