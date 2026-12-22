<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

interface DayReports
{
    /**
     * The days for which Matomo has calculated reports. Days with nothing but empty reports with a segment are left out:
     * nobody opened their report of all visits, and nothing says they ever had visits.
     *
     * @param string $from first day (YYYY-MM-DD)
     * @return array<string, array{visits: int|null, valid: bool}> day => visits: in its report of all visits, null when
     *                                 only reports with a segment have visits; valid: not marked for recalculation; ascending
     */
    public function days(int $idSite, string $from, string $to): array;

    /**
     * The days Matomo has only noted for recalculation: it marks their reports once somebody opens a report of all visits
     * that contains them, and until then days() calls them valid.
     *
     * @return array<string, list<int>> day (YYYY-MM-DD) => website IDs
     */
    public function notedDays(): array;
}
