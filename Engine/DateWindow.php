<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

use Piwik\Date;

/**
 * Half-open UTC interval [fromUtc, toUtcExclusive) covering whole local calendar days of a website.
 */
final class DateWindow
{
    /**
     * @param string|null $startedUpTo UTC datetime: only visits whose first action is no later (null: all visits)
     */
    public function __construct(
        public readonly string $fromUtc,
        public readonly string $toUtcExclusive,
        public readonly ?string $startedUpTo = null
    ) {
    }

    /**
     * The same days, limited to visits that started up to $utcDatetime: a deletion takes only the visits that existed
     * when its matches were checked, not those that started since.
     */
    public function startedUpTo(string $utcDatetime): self
    {
        return new self($this->fromUtc, $this->toUtcExclusive, $utcDatetime);
    }

    /** The part of these days before $utcDatetime, with all visits; null when they begin later. */
    public function endingBy(string $utcDatetime): ?self
    {
        return $utcDatetime > $this->fromUtc ? new self($this->fromUtc, min($this->toUtcExclusive, $utcDatetime)) : null;
    }

    /** The first $days times 24 hours of these days, with the same visits; null when there are no more than that. */
    public function firstDays(int $days): ?self
    {
        $end = gmdate('Y-m-d H:i:s', strtotime($this->fromUtc . ' UTC') + $days * 86400);

        return $end < $this->toUtcExclusive ? new self($this->fromUtc, $end, $this->startedUpTo) : null;
    }

    /**
     * @param string $fromDay  first local day, YYYY-MM-DD (inclusive)
     * @param string $toDay    last local day, YYYY-MM-DD (inclusive)
     * @param string $timezone site timezone as stored by Matomo, e.g. "Europe/Berlin" or "UTC+5.5"
     */
    public static function forLocalDays(string $fromDay, string $toDay, string $timezone): self
    {
        // Matomo's Date treats the timestamp as local time of $timezone; getTimestamp() converts it to UTC.
        $start = Date::factory($fromDay)->setTimezone($timezone)->getTimestamp();
        $end = Date::factory($toDay)->addDay(1)->setTimezone($timezone)->getTimestamp();

        return new self(gmdate('Y-m-d H:i:s', $start), gmdate('Y-m-d H:i:s', $end));
    }

    /**
     * Local calendar day (YYYY-MM-DD) of a UTC datetime in the given timezone.
     */
    public static function localDayOf(string $utcDatetime, string $timezone): string
    {
        return Date::factory($utcDatetime, $timezone)->toString('Y-m-d');
    }
}
