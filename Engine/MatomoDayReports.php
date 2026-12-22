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
use Piwik\Db;
use Piwik\Piwik;

class MatomoDayReports implements DayReports
{
    /** @var string[]|null */
    private ?array $tables = null;

    public function __construct(private ArchiveInvalidator $invalidator)
    {
    }

    public function notedDays(): array
    {
        return $this->invalidator->getRememberedArchivedReportsThatShouldBeInvalidated();
    }

    public function days(int $idSite, string $from, string $to): array
    {
        $days = [];
        for ($month = substr($from, 0, 7); $month <= substr($to, 0, 7); $month = date('Y-m', (int) strtotime($month . '-01 +1 month'))) {
            $days += $this->daysOfMonth($idSite, $month, $from, $to);
        }
        ksort($days);

        return $days;
    }

    /** @return array<string, array{visits: int|null, valid: bool}> */
    private function daysOfMonth(int $idSite, string $month, string $from, string $to): array
    {
        $this->tables ??= ArchiveTableCreator::getTablesArchivesInstalled(ArchiveTableCreator::NUMERIC_TABLE);
        $table = Common::prefixTable('archive_numeric_' . str_replace('-', '_', $month));
        if (!in_array($table, $this->tables, true)) {
            return [];
        }
        // archives read straight from the table: asking Matomo for the report would calculate it
        $rows = Db::fetchAll(
            "SELECT idarchive, date1, name, value FROM `$table` WHERE idsite = ? AND period = ? AND date1 = date2"
            . " AND date1 >= ? AND date1 <= ? AND (name LIKE 'done%' OR name = 'nb_visits') ORDER BY ts_archived, idarchive",
            [$idSite, Piwik::$idPeriods['day'], $from, $to]
        );
        $newest = [];
        $segments = [];
        $visits = [];
        $finished = [ArchiveWriter::DONE_OK, ArchiveWriter::DONE_OK_TEMPORARY, ArchiveWriter::DONE_INVALIDATED];
        foreach ($rows as $row) {
            $day = substr((string) $row['date1'], 0, 10);
            if ($row['name'] === 'nb_visits') {
                $visits[(int) $row['idarchive']] = (int) $row['value'];
            } elseif (in_array((int) $row['value'], $finished, true)) {
                if ($row['name'] === 'done' || $row['name'] === 'done.VisitsSummary') {
                    $newest[$day] = ['id' => (int) $row['idarchive'], 'valid' => (int) $row['value'] !== ArchiveWriter::DONE_INVALIDATED];
                } else {
                    $segments[$day][] = (int) $row['idarchive'];
                }
            }
        }
        $days = array_map(static fn(array $archive) => ['visits' => $visits[$archive['id']] ?? 0, 'valid' => $archive['valid']], $newest);
        foreach (array_diff_key($segments, $newest) as $day => $ids) {
            if (array_sum(array_intersect_key($visits, array_flip($ids))) > 0) {
                $days[$day] = ['visits' => null, 'valid' => true];
            }
        }

        return $days;
    }
}
