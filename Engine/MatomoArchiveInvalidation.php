<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

use Piwik\Archive\ArchiveInvalidator;
use Piwik\Common;
use Piwik\DataAccess\ArchiveTableCreator;
use Piwik\DataAccess\ArchiveWriter;
use Piwik\DataAccess\Model;
use Piwik\Date;
use Piwik\Db;
use Piwik\Piwik;

class MatomoArchiveInvalidation implements ArchiveInvalidation
{
    public function __construct(private ArchiveInvalidator $invalidator, private Model $archives)
    {
    }

    public function invalidate(int $idSite, array $localDays): array
    {
        if ($localDays === []) {
            return [];
        }
        $idSites = [$idSite];
        // Same event as the GDPR tool: lets RollUpReporting add the roll-ups containing this website.
        Piwik::postEvent('Archiving.getIdSitesToMarkArchivesAsInvalidated', [&$idSites, $localDays, null, null, null, true]);

        // Marks the days with their weeks, months and years, for all visits and for every segment. Only
        // remembering the days for later is not enough where reports are calculated when somebody opens them: Matomo
        // then marks just the archives of the first request (usually the one without a segment) and forgets the day,
        // so reports with a segment would keep showing the deleted visits.
        $result = $this->invalidator->markArchivesAsInvalidated(
            array_values(array_unique(array_map('intval', $idSites))),
            array_map(static fn(string $day) => Date::factory($day), array_values($localDays)),
            false
        );

        return array_map(static fn($day) => Date::factory($day)->toString('Y-m-d'), $result->processedDates);
    }

    public function removeOutdatedSegments(int $idSite, array $localDays): void
    {
        if ($localDays === []) {
            return;
        }
        $daysByMonth = [];
        foreach ($localDays as $day) {
            $daysByMonth[str_replace('-', '_', substr($day, 0, 7))][] = $day;
        }
        $tables = ArchiveTableCreator::getTablesArchivesInstalled(ArchiveTableCreator::NUMERIC_TABLE);
        foreach ($daysByMonth as $month => $days) {
            $table = Common::prefixTable('archive_numeric_' . $month);
            if (!in_array($table, $tables, true)) {
                continue; // no report of this month was ever calculated
            }
            // Only days: a week or month may hold days whose raw data Matomo has deleted by itself. Only segments ("done"
            // and a hash): an invalidated archive of all visits can be an imported one that nothing can calculate again.
            $ids = array_column(Db::fetchAll(
                "SELECT DISTINCT idarchive FROM `$table` WHERE idsite = ? AND period = ? AND date1 = date2 AND date1 IN ("
                . Common::getSqlStringFieldsArray($days) . ") AND name REGEXP '^done[0-9a-f]{32}' AND value = ?",
                array_merge([$idSite, Piwik::$idPeriods['day']], $days, [ArchiveWriter::DONE_INVALIDATED])
            ), 'idarchive');
            if ($ids !== []) {
                $this->archives->deleteArchiveIds($table, Common::prefixTable('archive_blob_' . $month), $ids);
            }
        }
    }
}
