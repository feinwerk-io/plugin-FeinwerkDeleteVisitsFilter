<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;

/**
 * The copy for the websites and days of one check. Every question throws NotFast when Matomo's tables have to answer the
 * whole check, and FastCopyBusy when the user should try again.
 */
interface FastMatches
{
    /** Unix time up to which the copy has everything of all these websites. */
    public function asOf(): int;

    /** Matching visits of the days. */
    public function count(int $idSite, string $segment, DateWindow $window): int;

    /** All visits of the days, whatever the segment. */
    public function countAll(int $idSite, DateWindow $window): int;

    /**
     * The first $limit matching visits in the order of their last action.
     *
     * @return int[]
     */
    public function findIds(int $idSite, string $segment, DateWindow $window, int $limit): array;
}
