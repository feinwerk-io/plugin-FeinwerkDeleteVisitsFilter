<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\Cursor;

/** How far a count in steps is (see MatchCounter): small enough to be handed to the browser or saved with a job. */
final class CountProgress
{
    /** @var array<int, int> matching visits per website ID, in the order in which the websites are counted */
    public array $counts = [];

    /** @var array<int, int> all visits per website ID */
    public array $totals = [];

    /** @var array<int, list<int>> the oldest matching visits per website ID, as many as a sample can show */
    public array $ids = [];

    /** The visit up to which the last website of $counts is counted; null: it is finished. */
    public ?Cursor $cursor = null;

    /** Time (UTC) of the first visit of the website being counted. */
    public ?string $from = null;

    /** Visits of the next step; 0: not started yet. */
    public int $size = 0;

    public function total(): int
    {
        return array_sum($this->counts);
    }

    /** The website being counted; null between two websites. */
    public function currentSite(): ?int
    {
        return $this->cursor === null ? null : array_key_last($this->counts);
    }

    /** @param list<int> $ids */
    public function add(int $idSite, int $count, int $total, array $ids, ?Cursor $cursor): void
    {
        $this->counts[$idSite] = ($this->counts[$idSite] ?? 0) + $count;
        $this->totals[$idSite] = ($this->totals[$idSite] ?? 0) + $total;
        if ($ids !== []) {
            $this->ids[$idSite] = array_merge($this->ids[$idSite] ?? [], $ids);
        }
        $this->cursor = $cursor;
    }

    /** Forgets a website that no longer exists. */
    public function remove(int $idSite): void
    {
        if ($this->currentSite() === $idSite) {
            $this->cursor = null;
        }
        unset($this->counts[$idSite], $this->totals[$idSite], $this->ids[$idSite]);
    }

    /** @return array<string, mixed> */
    public function toArray(): array
    {
        $sites = [];
        foreach ($this->counts as $idSite => $count) {
            // a list: as the keys of a JSON object the websites could change their order
            $sites[] = [$idSite, $count, $this->totals[$idSite], $this->ids[$idSite] ?? []];
        }

        return ['sites' => $sites, 'cursor' => $this->cursor?->toArray(), 'from' => $this->from, 'size' => $this->size];
    }

    /** @throws \InvalidArgumentException for anything toArray() did not make */
    public static function fromArray(array $data): self
    {
        $progress = new self();
        if (!is_array($data['sites'] ?? null) || !is_int($data['size'] ?? null) || $data['size'] < 0) {
            throw new \InvalidArgumentException('no count in steps');
        }
        foreach ($data['sites'] as $site) {
            if (!is_array($site) || !self::areCounts([$site[0] ?? null, $site[1] ?? null, $site[2] ?? null]) || !is_array($site[3] ?? null) || !self::areCounts($site[3])) {
                throw new \InvalidArgumentException('no count in steps');
            }
            $progress->add($site[0], $site[1], $site[2], array_values($site[3]), null);
        }
        $cursor = $data['cursor'] ?? null;
        if ($cursor !== null) {
            if ($progress->counts === [] || !is_array($cursor) || !self::isTime($cursor[0] ?? null) || !self::areCounts([$cursor[1] ?? null])
                || !self::isTime($data['from'] ?? null)) {
                throw new \InvalidArgumentException('no count in steps');
            }
            $progress->cursor = Cursor::fromArray($cursor);
            $progress->from = $data['from'];
        }
        $progress->size = $data['size'];

        return $progress;
    }

    /** @param mixed $value whether it is a time as the database writes it, and one that exists */
    public static function isTime($value): bool
    {
        if (!is_string($value) || preg_match('/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/D', $value) !== 1) {
            return false;
        }
        $time = \DateTimeImmutable::createFromFormat('!Y-m-d H:i:s', $value, new \DateTimeZone('UTC'));

        return $time !== false && $time->format('Y-m-d H:i:s') === $value;
    }

    private static function areCounts(array $values): bool
    {
        return array_filter($values, static fn($value): bool => !is_int($value) || $value < 0) === [];
    }
}
