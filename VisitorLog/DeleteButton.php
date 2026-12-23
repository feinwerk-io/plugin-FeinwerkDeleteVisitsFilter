<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\VisitorLog;

use Piwik\Common;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\SystemSettings;

/**
 * The delete button at a visit in Matomo's Visits Log (event Live.visitorLogViewAfterActionsInfo, once per row). Shown
 * only to super users and only when the plugin's setting is on; never in a Widgetize embed. The texts every button
 * shares are written once per Visits Log response, so a page of 100 visits does not carry them 100 times.
 * javascripts/visitorlog.js handles the click; the API checks super user access again.
 */
final class DeleteButton
{
    /** @var bool|null whether this request shows the buttons, decided once */
    private static ?bool $shown = null;

    private static bool $textsWritten = false;

    /** For tests and long-running processes: decide again on the next call. */
    public static function reset(): void
    {
        self::$shown = null;
        self::$textsWritten = false;
    }

    /**
     * The event's listener: appends the button of this visit to the row's HTML. Never breaks the Visits Log.
     *
     * @param mixed $visit the row of the Visits Log (a DataTable row)
     */
    public static function append(string &$out, $visit): void
    {
        try {
            if (!self::shown()) {
                return;
            }
            $fields = [];
            // the time of the first action, as Matomo's entry of the visit names it
            foreach (['idSite', 'idVisit', 'siteName', 'serverDatePrettyFirstAction', 'serverTimePrettyFirstAction', 'visitIp'] as $name) {
                $fields[$name] = is_object($visit) && method_exists($visit, 'getColumn')
                    ? $visit->getColumn($name)
                    : null;
            }
            // Matomo keeps website names HTML-encoded, as entered; the button escapes them itself
            $fields['siteName'] = Common::unsanitizeInputValue((string) $fields['siteName']);
            $html = self::html($fields, [Piwik::class, 'translate']);
            if ($html !== '' && !self::$textsWritten) {
                $html = self::texts([Piwik::class, 'translate']) . $html;
                self::$textsWritten = true;
            }
            $out .= $html;
        } catch (\Throwable $e) {
            // the Visits Log stays as it is
        }
    }

    /**
     * The button of one visit, '' without a visit and website id. Every value is escaped.
     *
     * @param array<string, mixed> $visit idSite, idVisit, siteName, serverDatePrettyFirstAction,
     *                                    serverTimePrettyFirstAction, visitIp
     * @param callable(string, array=): string $translate
     */
    public static function html(array $visit, callable $translate): string
    {
        $idSite = (int) ($visit['idSite'] ?? 0);
        $idVisit = (int) ($visit['idVisit'] ?? 0);
        if ($idSite <= 0 || $idVisit <= 0) {
            return '';
        }
        $label = $translate('FeinwerkDeleteVisitsFilter_VisitorLogDelete');
        $description = $translate('FeinwerkDeleteVisitsFilter_VisitorLogConfirmVisit', [
            (string) ($visit['siteName'] ?? ''),
            (string) ($visit['serverDatePrettyFirstAction'] ?? ''),
            (string) ($visit['serverTimePrettyFirstAction'] ?? ''),
            (string) ($visit['visitIp'] ?? ''),
        ]);

        return sprintf(
            '<div class="fwdvf-vl"><button type="button" class="fwdvf-vl-delete" data-idsite="%d" data-idvisit="%d"'
            . ' data-visit="%s"><span class="icon-delete" aria-hidden="true"></span><span>%s</span></button></div>',
            $idSite,
            $idVisit,
            self::escape($description),
            self::escape($label)
        );
    }

    /**
     * The texts of the confirmation and the results, as data attributes of one hidden element.
     *
     * @param callable(string, array=): string $translate
     */
    public static function texts(callable $translate): string
    {
        $keys = [
            'confirm-title' => 'VisitorLogConfirmTitle',
            'irreversible' => 'ConfirmIrreversible',
            'delete-now' => 'DeleteNow',
            'cancel' => 'Cancel',
            'deleted-line' => 'VisitorLogDeletedLine',
            'queued' => 'VisitorLogQueued',
            'queued-short' => 'StatusQueued',
            'failed' => 'VisitorLogFailed',
            'not-found' => 'ErrorVisitNotFound',
            'cancelled' => 'ErrorJobCancelled',
            'request-failed' => 'RequestFailed',
            'without-answer' => 'VisitorLogWithoutAnswer',
        ];
        $attributes = '';
        foreach ($keys as $attribute => $key) {
            $text = $translate('FeinwerkDeleteVisitsFilter_' . $key);
            $attributes .= sprintf(' data-%s="%s"', $attribute, self::escape($text));
        }

        return '<div class="fwdvf-vl-texts" hidden' . $attributes . '></div>';
    }

    private static function shown(): bool
    {
        if (self::$shown === null) {
            self::$shown = Piwik::hasUserSuperUserAccess()
                && Piwik::getModule() !== 'Widgetize'
                && (bool) (new SystemSettings())->visitorLogButton->getValue();
        }

        return self::$shown;
    }

    private static function escape(string $text): string
    {
        return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
