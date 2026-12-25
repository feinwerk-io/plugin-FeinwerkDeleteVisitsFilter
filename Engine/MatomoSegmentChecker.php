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
    public function __construct(private SegmentContext $context)
    {
    }

    /**
     * All websites at once first, a matter of milliseconds: Matomo then knows only the segments that every one of them
     * has. The others (custom dimensions, which can differ from website to website) and the errors take a look at each.
     */
    public function check(string $segment, array $idSites): array
    {
        if (count($idSites) > 1 && $this->error($segment, $idSites) === null) {
            return [];
        }
        $errors = [];
        foreach ($idSites as $idSite) {
            $errors[$idSite] = $this->error($segment, [$idSite]);
        }

        return array_filter($errors, static fn(?string $error): bool => $error !== null);
    }

    /** @param int[] $idSites */
    private function error(string $segment, array $idSites): ?string
    {
        try {
            $parsed = $this->context->forSites($idSites, static fn(): Segment => MatomoSegment::create($segment, $idSites));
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
