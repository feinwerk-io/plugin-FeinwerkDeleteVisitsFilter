<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast;

use Piwik\Log\LoggerInterface;
use Piwik\Plugin\Manager;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\DateWindow;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\VisitFinder;

/** The copy that the plugin Feinwerk Data Engine keeps. Known by its name only: this plugin runs without it. */
final class EngineCopy implements FastCopy
{
    /** every website costs a few questions, one after the other: with more of them Matomo's tables are not slower */
    private const MAX_WEBSITES = 50;
    /** seconds for the whole check: web servers often give up after 60 */
    private const SECONDS = 50;
    /** after so many of them no further website is looked for: the copy may first fetch what is new or was recorded late */
    private const SECONDS_TO_FIND = 15;
    /** for days still running: seconds the copy may be behind */
    private const OLDEST = 600;
    private const TABLES = ['log_visit', 'log_link_visit_action', 'log_conversion', 'log_action'];

    public function __construct(
        private VisitFinder $finder,
        private LoggerInterface $logger,
        private Clock $clock,
        private string $plugin = 'FeinwerkDataEngine',
        private string $door = 'Piwik\\Plugins\\FeinwerkDataEngine\\DataEngine',
        private string $manner = 'Piwik\\Plugins\\FeinwerkDataEngine\\Asking\\Manner'
    ) {
    }

    public function present(): bool
    {
        try {
            return $this->canBeAsked();
        } catch (\Throwable $e) {
            return false; // matches() logs it
        }
    }

    private function canBeAsked(): bool
    {
        return Manager::getInstance()->isPluginActivated($this->plugin) && method_exists($this->door, 'source');
    }

    public function matches(array $windows): ?FastMatches
    {
        try {
            if ($windows === [] || count($windows) > self::MAX_WEBSITES || !$this->canBeAsked()) {
                return null;
            }
            // looks only, fetches nothing: one website without a copy decides for all
            foreach (array_keys($windows) as $idSite) {
                if (($this->door)::reach($idSite) === null) {
                    return null;
                }
            }
            $start = $this->clock->now();
            // newer versions fetch what was recorded late before they answer; the null of an older one is the usual manner
            $findsLate = method_exists($this->manner, 'forPagesWithLateVisits');
            $manner = $findsLate ? ($this->manner)::forPagesWithLateVisits() : null;
            $sources = [];
            $asOf = PHP_INT_MAX;
            foreach ($windows as $idSite => $window) {
                if ($this->clock->now() - $start > self::SECONDS_TO_FIND) {
                    return null;
                }
                $source = ($this->door)::source($idSite, $window->fromUtc, self::lastSecond($window), self::TABLES, $manner);
                if ($source === null) {
                    $this->stopWhenBusy();

                    return null;
                }
                $sources[$idSite] = $source;
                // the second itself may have had more visits
                $asOf = min($asOf, $source->asOf()->getTimestamp() - 1);
            }
            if ($asOf < $this->clock->now() - self::OLDEST && self::lastEnd($windows) > gmdate('Y-m-d H:i:s', $asOf)) {
                return null;
            }

            return new EngineMatches($sources, $asOf, $start + self::SECONDS, $findsLate, $this->finder, $this->clock, $this->logger);
        } catch (FastCopyBusy $e) {
            throw $e;
        } catch (\Throwable $e) {
            self::log($this->logger, $e);

            return null;
        }
    }

    /**
     * The search for late visits needs a free place, like a question.
     *
     * @throws FastCopyBusy when Matomo's tables should not answer instead
     */
    private function stopWhenBusy(): void
    {
        $refusal = ($this->door)::refusal();
        if ($refusal !== null && !$refusal->reason->leavesTodaysPath()) {
            throw new FastCopyBusy((string) $refusal->text());
        }
    }

    /** A defect that costs only time: the log says why the check was slow. */
    public static function log(LoggerInterface $logger, \Throwable $e): void
    {
        $logger->warning('Feinwerk Delete Visits Filter: the fast copy did not answer, Matomo\'s tables do: {message}', ['message' => $e->getMessage()]);
    }

    private static function lastSecond(DateWindow $window): string
    {
        return gmdate('Y-m-d H:i:s', strtotime($window->toUtcExclusive . ' UTC') - 1);
    }

    /** @param array<int, DateWindow> $windows */
    private static function lastEnd(array $windows): string
    {
        return max(array_map(self::lastSecond(...), $windows));
    }
}
