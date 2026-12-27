<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;

/** A fast copy of Matomo's raw data, where this Matomo has one. */
interface FastCopy
{
    /** Whether this Matomo keeps a fast copy at all: without one every check counts in Matomo's tables. */
    public function present(): bool;

    /**
     * Null when the copy does not have all of these websites and days: Matomo's tables answer then.
     *
     * @param array<int, DateWindow> $windows the days per website ID
     * @throws FastCopyBusy
     */
    public function matches(array $windows): ?FastMatches;
}
