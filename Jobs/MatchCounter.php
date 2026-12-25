<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\Cursor;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitFinder;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitSource;

/**
 * Counts matching visits in steps, website by website and in the order of time: a page or event condition over a year of
 * a large website takes longer than a web server lets one request run. The steps grow and shrink with the time they take.
 *
 * A visit that is still running can move on while it is counted and be counted twice, on days that are not over yet. The
 * deletion takes every visit once.
 */
final class MatchCounter
{
    /** Seconds a step should take. */
    private const STEP_SECONDS = 5;

    /** Longer than a step that arrived, its answer and the next request take together. */
    private const LOST_AFTER_SECONDS = 20;

    /** @param int $firstSize visits of the first step */
    public function __construct(
        private VisitSource $source,
        private Clock $clock,
        private int $firstSize = VisitFinder::WINDOW_SIZE
    ) {
    }

    /**
     * Counts the next visits. $progress changes only at the end of the step: after an error it can be run again.
     *
     * @param array<int, DateWindow> $windows the days per website ID, the same in every step
     * @param int $sampleSize visits of all websites together whose ids are wanted
     * @return bool whether everything is counted
     */
    public function step(CountProgress $progress, array $windows, string $segment, int $sampleSize = 0): bool
    {
        foreach (array_keys(array_diff_key($progress->counts, $windows)) as $idSite) {
            $progress->remove($idSite);
        }
        $idSite = $progress->currentSite() ?? self::nextSite($progress, $windows);
        if ($idSite === null) {
            return true;
        }
        $start = $this->clock->now();
        $window = $windows[$idSite];
        $size = $this->allowed($progress->size ?: $this->firstSize);
        $after = $progress->cursor;
        $from = $after === null ? $this->source->windowEnd($idSite, $window, null, 1)?->time : $progress->from;
        if ($from === null) {
            $progress->add($idSite, 0, 0, [], null);

            return self::nextSite($progress, $windows) === null;
        }
        $until = $this->source->windowEnd($idSite, $window, $after, $size);
        $total = $until !== null ? $size : $this->source->countAll($idSite, $window, $after);
        $count = $total > 0 ? $this->source->count($idSite, $segment, $window, $after, $until) : 0;
        $wanted = min($count, self::missingIds($progress, $idSite, $sampleSize));
        $ids = $wanted > 0 ? $this->firstIds($idSite, $segment, $window, $after, $until, $count, $wanted) : [];

        $progress->add($idSite, $count, $total, $ids, $until);
        $progress->from = $until === null ? null : $from;
        $progress->size = $this->nextSize($size, $this->clock->now() - $start, $until === null);

        return $until === null && self::nextSite($progress, $windows) === null;
    }

    /**
     * To be called before a step that comes $seconds after the one before. After a long time it was probably asked for
     * already and lost at a time limit of the web server: smaller then, as after a step that took all that time.
     */
    public function askedAfter(CountProgress $progress, int $seconds): void
    {
        if ($seconds >= self::LOST_AFTER_SECONDS) {
            $progress->size = $this->allowed((int) (($progress->size ?: $this->firstSize) * self::STEP_SECONDS / $seconds));
        }
    }

    /**
     * How much of the time with visits is counted, 0 to 99: every website has the same share, however many visits it has.
     *
     * @param array<int, DateWindow> $windows
     */
    public static function percent(CountProgress $progress, array $windows): int
    {
        $done = (float) count($progress->counts);
        $idSite = $progress->currentSite();
        if ($idSite !== null && isset($windows[$idSite])) {
            $from = self::seconds((string) $progress->from);
            $to = self::seconds(min($windows[$idSite]->toUtcExclusive, $windows[$idSite]->startedUpTo ?? $windows[$idSite]->toUtcExclusive));
            $done += -1 + ($to > $from ? max(0, min(1, (self::seconds($progress->cursor->time) - $from) / ($to - $from))) : 0);
        }

        return $windows === [] ? 0 : max(0, min(99, (int) floor(100 * $done / count($windows))));
    }

    private static function seconds(string $utc): int
    {
        return (int) strtotime($utc . ' UTC');
    }

    /** @param array<int, DateWindow> $windows */
    private static function nextSite(CountProgress $progress, array $windows): ?int
    {
        return array_key_first(array_diff_key($windows, $progress->counts));
    }

    /** The rest of a website is too small to say that steps may grow. */
    private function nextSize(int $size, int $seconds, bool $rest): int
    {
        $factor = max(0.5, min($rest ? 1 : 2, self::STEP_SECONDS / max(1, $seconds)));

        return $this->allowed((int) ($size * $factor));
    }

    /** From a tenth to twenty times the first size. */
    private function allowed(int $size): int
    {
        return max(1, intdiv($this->firstSize, 10), min(20 * $this->firstSize, $size));
    }

    /** How many more visits of this website the sample can show: the websites counted before are final, this one may have many more. */
    private static function missingIds(CountProgress $progress, int $idSite, int $sampleSize): int
    {
        $quotas = DeletionPreview::sampleQuotas(array_replace($progress->counts, [$idSite => $sampleSize]), $sampleSize);

        return ($quotas[$idSite] ?? 0) - count($progress->ids[$idSite] ?? []);
    }

    /** @return list<int> the oldest $wanted of the $count matches of the step */
    private function firstIds(int $idSite, string $segment, DateWindow $window, ?Cursor $after, ?Cursor $until, int $count, int $wanted): array
    {
        $ids = [];
        do {
            // very many matches are not read all at once
            $end = $count > $this->firstSize ? $this->source->windowEnd($idSite, $window, $after, $this->firstSize) : null;
            if ($end === null || ($until !== null && [$end->time, $end->idVisit] >= [$until->time, $until->idVisit])) {
                $end = $until;
            }
            $ids = array_merge($ids, array_column($this->source->matches($idSite, $segment, $window, $after, $end), 'idvisit'));
            $after = $end;
        } while (count($ids) < $wanted && $end !== $until);

        return array_slice($ids, 0, $wanted);
    }
}
