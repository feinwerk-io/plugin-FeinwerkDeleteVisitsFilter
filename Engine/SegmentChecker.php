<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

interface SegmentChecker
{
    /**
     * @param int[] $idSites
     * @return array<int, string> an error message per website ID on which the segment cannot be used; empty: usable on all
     */
    public function check(string $segment, array $idSites): array;
}
