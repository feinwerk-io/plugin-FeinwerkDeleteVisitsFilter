<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

interface VisitSource
{
    /** Matching visits in ($after, $until]; null: from the start or up to the end of the days. */
    public function count(int $idSite, string $segment, DateWindow $window, ?Cursor $after = null, ?Cursor $until = null): int;

    /** All visits after $after, whatever the segment. */
    public function countAll(int $idSite, DateWindow $window, ?Cursor $after = null): int;

    /**
     * The given visits that still exist on this website and started no later than $until (UTC): the visits of a batch
     * that an earlier run started to delete, also those still active since. A visit id the database gave out again
     * (older MySQL and MariaDB versions reset the counter to the highest id after a restart) belongs to a visit that
     * started later and is left out.
     *
     * @param list<int> $ids
     * @return list<int>
     */
    public function present(int $idSite, array $ids, string $until): array;

    /**
     * Cursor of the $size-th visit after $after (from the window start when null) in
     * (visit_last_action_time, idvisit) order – ignoring the segment. Null when fewer than $size visits remain.
     */
    public function windowEnd(int $idSite, DateWindow $window, ?Cursor $after, int $size): ?Cursor;

    /**
     * All segment matches in ($after, $until] (up to the window end when $until is null), ordered by time and idvisit:
     * time = visit_last_action_time, first = visit_first_action_time (UTC).
     *
     * @return list<array{idvisit: int, time: string, first: string}>
     */
    public function matches(int $idSite, string $segment, DateWindow $window, ?Cursor $after, ?Cursor $until): array;
}
