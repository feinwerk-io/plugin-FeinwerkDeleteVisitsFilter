<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast;

use Piwik\Common;
use Piwik\Log\LoggerInterface;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitFinder;

/** Asks the sources of Feinwerk Data Engine (its Asking\Source, one per website) with the segment SQL of VisitFinder. */
final class EngineMatches implements FastMatches
{
    /** a visit without a new action for so many seconds has ended, its times change no more */
    private const SETTLED = 3600;
    /** the oldest matches are looked for in so many days first */
    private const FIRST_DAYS = 30;

    /**
     * @param array<int, object> $sources per website ID
     * @param int $asOf Unix time up to which all of them have everything
     * @param int $until Unix time at which the check has to be over
     * @param bool $findsLate the copy has fetched what was recorded late, except for the hour before $asOf
     */
    public function __construct(
        private array $sources,
        private int $asOf,
        private int $until,
        private bool $findsLate,
        private VisitFinder $finder,
        private Clock $clock,
        private LoggerInterface $logger
    ) {
    }

    public function asOf(): int
    {
        return $this->asOf;
    }

    public function count(int $idSite, string $segment, DateWindow $window): int
    {
        if (!$this->findsLate) {
            $this->requireSameVisits($idSite, $window);
        }
        [$sql, $bind] = $this->finder->matchingIdsQuery($idSite, $segment, $window);

        return (int) ($this->ask($idSite, 'SELECT COUNT(DISTINCT q.idvisit) AS cnt FROM (' . $sql . ') q', $bind)[0]['cnt'] ?? 0);
    }

    public function countAll(int $idSite, DateWindow $window): int
    {
        [$sql, $bind] = $this->finder->allVisitsQuery($idSite, $window);

        return (int) ($this->ask($idSite, $sql, $bind)[0]['cnt'] ?? 0);
    }

    public function findIds(int $idSite, string $segment, DateWindow $window, int $limit): array
    {
        // the first days mostly have enough of them and cost far less than a year
        $first = $window->firstDays(self::FIRST_DAYS);
        $ids = $first === null ? [] : $this->oldestIds($idSite, $segment, $first, $limit);

        return count($ids) >= $limit ? $ids : $this->oldestIds($idSite, $segment, $window, $limit);
    }

    /** @return list<int> */
    private function oldestIds(int $idSite, string $segment, DateWindow $window, int $limit): array
    {
        [$ids, $bind] = $this->finder->matchingIdsQuery($idSite, $segment, $window);
        // the times once more: the copy reads only the days they name
        $sql = 'SELECT log_visit.idvisit FROM ' . Common::prefixTable('log_visit') . ' AS log_visit'
            . ' JOIN (SELECT DISTINCT q.idvisit FROM (' . $ids . ') q) found ON found.idvisit = log_visit.idvisit'
            . ' WHERE log_visit.idsite = ? AND log_visit.visit_last_action_time >= ? AND log_visit.visit_last_action_time < ?'
            . ' ORDER BY log_visit.visit_last_action_time ASC, log_visit.idvisit ASC LIMIT ' . max(1, $limit);
        array_push($bind, $idSite, $window->fromUtc, $window->toUtcExclusive);

        return array_map(static fn(array $row): int => (int) $row['idvisit'], $this->ask($idSite, $sql, $bind));
    }

    /**
     * Visits recorded late, by a log import for example, may be missing for hours in the copy of an older version: then
     * Matomo's tables have to answer. Pages added late to an old visit are not noticed here; a deletion is confirmed with an
     * exact count anyway.
     */
    private function requireSameVisits(int $idSite, DateWindow $window): void
    {
        $settled = $window->endingBy(gmdate('Y-m-d H:i:s', $this->asOf - self::SETTLED));
        if ($settled !== null && $this->countAll($idSite, $settled) !== $this->finder->countAll($idSite, $settled)) {
            throw new NotFast('the copy has other visits than Matomo');
        }
    }

    /**
     * @param list<int|float|string> $bind
     * @return list<array<string, mixed>>
     */
    private function ask(int $idSite, string $sql, array $bind, bool $again = true): array
    {
        $seconds = $this->until - $this->clock->now();
        if ($seconds < 1) {
            throw self::tooLong();
        }
        try {
            $source = $this->sources[$idSite];

            return $source->fetchAll($source->sql($sql), $bind, $seconds);
        } catch (\Throwable $e) {
            $stop = $this->reasonToStop($e);
            if ($stop === null) {
                throw new NotFast($e->getMessage(), 0, $e);
            }
            [$reason, $text] = $stop;
            if ($reason === 'busy' && $again) {
                $this->clock->sleep(1);

                return $this->ask($idSite, $sql, $bind, false);
            }
            throw $reason === 'time_limit' ? self::tooLong($e) : new FastCopyBusy($text, 0, $e);
        }
    }

    /**
     * Why nobody should answer this question now; null when Matomo's tables can.
     *
     * @return array{string, string}|null the reason and its text for the user
     */
    private function reasonToStop(\Throwable $e): ?array
    {
        try {
            $refusal = get_object_vars($e)['refusal'] ?? null;
            if ($refusal !== null) {
                return $refusal->reason->leavesTodaysPath() ? null : [(string) $refusal->reason->value, (string) $refusal->text()];
            }
        } catch (\Throwable $unreadable) {
            // logged below like any other defect
        }
        EngineCopy::log($this->logger, $e);

        return null;
    }

    private static function tooLong(?\Throwable $e = null): FastCopyBusy
    {
        return new FastCopyBusy(Piwik::translate('FeinwerkDeleteVisitsFilter_ErrorCheckTooLong'), 0, $e);
    }
}
