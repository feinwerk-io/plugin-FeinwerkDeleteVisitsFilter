<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

use Piwik\ArchiveProcessor\Rules;
use Piwik\Common;
use Piwik\CronArchive;
use Piwik\Date;
use Piwik\Db;
use Piwik\Option;
use Piwik\Plugin\Manager;
use Piwik\Plugins\PrivacyManager\Config as PrivacyConfig;
use Piwik\Plugins\PrivacyManager\PrivacyManager;
use Piwik\Plugins\SegmentEditor\Model as SegmentModel;

/** Settings of this Matomo that decide what a deletion matches and when the reports show it. */
class MatomoEnvironment
{
    /** A finished core:archive run in this time means that a cron job calculates the reports. */
    private const CRON_RUN_SECONDS = 7 * 86400;

    /**
     * How many bytes Matomo cuts off the IP addresses it stores for a website: 0 (whole addresses) to 4 (none kept).
     */
    public function ipMaskBytes(int $idSite): int
    {
        $config = new PrivacyConfig();
        if (method_exists($config, 'setIdSite')) {
            $config->setIdSite($idSite); // newer versions can keep this per website
        }

        return $config->ipAnonymizerEnabled ? max(0, min(4, (int) $config->ipAddressMaskLength)) : 0;
    }

    /** After how many days Matomo deletes raw data; 0: never. */
    public function rawDataDays(): int
    {
        $settings = PrivacyManager::getPurgeDataSettings();

        return empty($settings['delete_logs_enable']) ? 0 : max(0, (int) ($settings['delete_logs_older_than'] ?? 0));
    }

    /**
     * What Matomo's deletion of old raw data means for the reports of a date range. Days before first_day are not
     * calculated again, also while a few of their visits are still waiting for that deletion. The month of first_day has
     * raw data for its last days only: calculated again, its unique visitors are counted from what is left. That holds
     * for a first_day on the 1st as well: the next night takes it.
     *
     * @param string $dateFrom first day of a date range (YYYY-MM-DD)
     * @return array{days: int, first_day: string, month: string}|null days: raw data is kept this long, first_day: the
     *                                 first day with raw data, month: its month (YYYY-MM); null when the range starts
     *                                 after that month or Matomo deletes no raw data
     */
    public function rawDataLimit(string $dateFrom): ?array
    {
        $firstDay = $this->rawDataFirstDay();

        return $firstDay === null ? null : self::rawDataLimitBy($firstDay, $this->rawDataDays(), $dateFrom);
    }

    /** The first day (YYYY-MM-DD) whose raw data Matomo keeps, null when it deletes none. Reports before it never change. */
    public function rawDataFirstDay(): ?string
    {
        $days = $this->rawDataDays();

        return $days < 1 ? null : Date::factory('today')->subDay($days)->toString('Y-m-d');
    }

    /**
     * The time (UTC) after which Matomo has not deleted raw data by itself: it deletes everything before a day, on all
     * websites, so what comes after a visit that is still there is complete, apart from what somebody deleted on purpose.
     * Only a deletion that stopped half way can have left older visits on some websites. '' when Matomo never deleted
     * any, null when no visit is left to tell.
     */
    public function rawDataCompleteSince(): ?string
    {
        if ($this->rawDataDays() === 0 && !Option::get(PrivacyManager::OPTION_LAST_DELETE_PIWIK_LOGS)) {
            return '';
        }
        // by primary key: the visit that was tracked first of those still there
        $time = Db::fetchOne('SELECT visit_last_action_time FROM ' . Common::prefixTable('log_visit') . ' ORDER BY idvisit ASC LIMIT 1');

        return $time ? (string) $time : null;
    }

    /** @return array{days: int, first_day: string, month: string}|null see rawDataLimit() */
    public static function rawDataLimitBy(string $firstDay, int $days, string $dateFrom): ?array
    {
        $month = substr($firstDay, 0, 7);

        return substr($dateFrom, 0, 7) > $month ? null : ['days' => $days, 'first_day' => $firstDay, 'month' => $month];
    }

    /**
     * Where changed reports have to be opened in time: Matomo calculates them when they are opened, from raw data it
     * deletes after a number of days; a report that is opened later is empty or incomplete. A cron job (core:archive)
     * does that for all reports but those with saved segments that are processed in real time: these are calculated when
     * they are opened, also where only a cron job calculates all others.
     *
     * @return array{days: int, cron: bool}|null days: Matomo keeps raw data this long; cron: a cron job runs, so only
     *                                           reports with real-time segments have to be opened; null: none has to
     */
    public function openReports(): ?array
    {
        $days = $this->rawDataDays();
        if ($days < 1) {
            return null;
        }
        if ($this->reportsByCronOnly()) {
            return Rules::isBrowserArchivingAvailableForSegments() && $this->hasRealTimeSegments() ? ['days' => $days, 'cron' => true] : null;
        }
        $cron = (int) Option::get(CronArchive::OPTION_ARCHIVING_FINISHED_TS) > Date::now()->getTimestamp() - self::CRON_RUN_SECONDS;

        return $cron && !$this->hasRealTimeSegments() ? null : ['days' => $days, 'cron' => $cron];
    }

    private function hasRealTimeSegments(): bool
    {
        if (!Manager::getInstance()->isPluginActivated('SegmentEditor')) {
            return false;
        }
        foreach ((new SegmentModel())->getAllSegmentsAndIgnoreVisibility() as $segment) {
            if (empty($segment['auto_archive'])) {
                return true;
            }
        }

        return false;
    }

    /** Whether only a cron job (core:archive) calculates reports; otherwise a report is right when it is next opened. */
    public function reportsByCronOnly(): bool
    {
        return !Rules::isBrowserTriggerEnabled();
    }
}
