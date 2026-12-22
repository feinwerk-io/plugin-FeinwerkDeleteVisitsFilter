<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

interface ArchiveInvalidation
{
    /**
     * Marks reports of the given local days (YYYY-MM-DD, site timezone) for re-processing.
     *
     * @param string[] $localDays
     * @return string[] the days marked: Matomo leaves out days whose raw data it deletes by itself
     */
    public function invalidate(int $idSite, array $localDays): array;

    /**
     * Removes the outdated (invalidated) segment archives of days on which a deletion left no visit. Matomo calculates
     * nothing for a segment on a day without visits; where only a cron job archives, reports with a segment would go on
     * showing the old archive, in the day itself and in its week, month and year.
     *
     * @param string[] $localDays days (YYYY-MM-DD, site timezone) returned by invalidate() without any visit left
     */
    public function removeOutdatedSegments(int $idSite, array $localDays): void;
}
