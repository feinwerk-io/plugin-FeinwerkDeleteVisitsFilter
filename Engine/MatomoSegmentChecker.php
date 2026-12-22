<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

use Piwik\Piwik;
use Piwik\Segment;

class MatomoSegmentChecker implements SegmentChecker
{
    public function check(string $segment, int $idSite): ?string
    {
        try {
            $parsed = MatomoSegment::create($segment, [$idSite]);
        } catch (\LengthException $e) {
            return Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorSegmentTooLong', [Segment::SEGMENT_TRUNCATE_LIMIT]);
        } catch (\Exception $e) {
            return $e->getMessage();
        }

        // E.g. "0" is falsy and becomes NO segment, which matches every visit.
        if ($parsed->isEmpty()) {
            return Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorSegmentMatchesEverything');
        }

        return null;
    }
}
