<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Date;
use Piwik\Nonce;
use Piwik\Piwik;
use Piwik\Plugin\Manager as PluginManager;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\ConnectorInstaller\ConnectorInstaller;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\Job;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRepository;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo\PromoLine;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo\PromoPlacements;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Ui\AdminPageProps;
use Piwik\Site;
use Piwik\Url;
use Piwik\View;

class Controller extends \Piwik\Plugin\ControllerAdmin
{
    public function index(): string
    {
        Piwik::checkUserHasSuperUserAccess();

        $view = new View('@FeinwerkDeleteVisitsFilter/index');
        // An admin page that needs no website: Matomo's menu leads here from pages without idSite too, which
        // setGeneralVariablesView() refuses. AdminPageProps then starts with the first website.
        $this->setBasicVariablesView($view);
        $view->language = ConnectorInstaller::pageLanguage();
        $idSite = Common::getRequestVar('idSite', 0, 'int');
        $view->props = StaticContainer::get(AdminPageProps::class)->build($idSite);
        $this->setCalendarBounds($view, (int) $view->props['initialSiteId']);
        $view->promoLine = self::promoLine($idSite);

        return $view->render();
    }

    /**
     * The custom date range's calendar offers the days from the website's creation to today in its timezone, as on
     * Matomo's own pages (setGeneralVariablesView() sets them there). Without them the calendar has no limits; the
     * server checks every range anyway.
     */
    private function setCalendarBounds(View $view, int $idSite): void
    {
        if ($idSite <= 0) {
            return;
        }
        try {
            $site = new Site($idSite);
            $timezone = $site->getTimezone();
            $today = Date::factory('now', $timezone);
            $this->setMinDateView(Date::factory($site->getCreationDate()->getDatetime(), $timezone), $view);
            $this->setMaxDateView($today, $view);
            // Matomo prints the bounds only together with the shown range (piwik.startDateString, endDateString)
            $view->startDate = $today->toString();
            $view->endDate = $today->toString();
        } catch (\Throwable $e) {
            // no limits in the calendar; the page still works
        }
    }

    /**
     * The context box of the Feinwerk promotion kit on a matching Matomo report page (a widget, added by
     * PromoPlacements::addBoxes). Renders nothing in an embed, for users who do not see promotions and on any error.
     */
    public function promoBox(): string
    {
        return PromoPlacements::box(Common::getRequestVar(PromoPlacements::BOX_PARAMETER, '', 'string'));
    }

    /**
     * Kit: the Feinwerk Connector installer page (ConnectorInstaller/ConnectorInstaller.php). Super users only.
     */
    public function connectorInstaller()
    {
        Piwik::checkUserHasSuperUserAccess();
        $env = ConnectorInstaller::environment();
        $redirect = ConnectorInstaller::redirectFor($env);
        if ($redirect !== null) {
            Url::redirectToUrl($redirect);

            return '';
        }

        return $this->renderConnectorInstaller($env, null);
    }

    /**
     * Kit: the click. Matomo's password check first (it comes back here by GET with these parameters), then the nonce
     * (verified and discarded, as Matomo's own install action does), then install when the files are missing, and
     * activate. Success: on to the connector; any failure: back on the page with Matomo's reason.
     */
    public function connectorInstallerRun()
    {
        Piwik::checkUserHasSuperUserAccess();
        $env = ConnectorInstaller::environment();
        $redirect = ConnectorInstaller::redirectFor($env);
        if ($redirect !== null) {
            // active: the connector; switched off: admin home (never the page's "open the connector" fallback)
            Url::redirectToUrl($redirect);

            return '';
        }
        $state = ConnectorInstaller::decide($env);
        if ($state !== ConnectorInstaller::INSTALL && $state !== ConnectorInstaller::ACTIVATE) {
            return $this->renderConnectorInstaller($env, null);
        }

        $nonce = Common::getRequestVar('nonce', '', 'string');
        $retry = Common::getRequestVar('retry', 0, 'int') === 1;
        $verified = StaticContainer::get(\Piwik\Plugins\Login\PasswordVerifier::class)->requirePasswordVerifiedRecently([
            'module' => ConnectorInstaller::PLUGIN,
            'action' => 'connectorInstallerRun',
            'nonce' => $nonce,
            'retry' => $retry ? 1 : 0,
        ]);
        if (!$verified) {
            // Matomo is sending the user to its password page (it returns only when its redirect is off)
            return '';
        }

        $nonceError = Nonce::verifyNonceWithErrorMessage(ConnectorInstaller::NONCE, $nonce);
        if ($nonceError !== '') {
            // An expired nonce or Matomo's referrer check (seen right after its password step, e.g. after an SSO login):
            // nothing is installed, the page comes back with a fresh button and a short note. A second failure in a row
            // has a lasting cause (proxy, trusted host, origin): then Matomo's own reason, which may hold its FAQ link.
            return $retry
                ? $this->renderConnectorInstaller($env, ['ok' => false, 'message' => $nonceError, 'html' => true])
                : $this->renderConnectorInstaller($env, null, true);
        }
        Nonce::discardNonce(ConnectorInstaller::NONCE);

        $result = ConnectorInstaller::run(
            ConnectorInstaller::usableFiles($env),
            static function (): void {
                (new \Piwik\Plugins\CorePluginsAdmin\PluginInstaller())->installOrUpdatePluginFromMarketplace(ConnectorInstaller::CONNECTOR);
            },
            static function (): void {
                PluginManager::getInstance()->activatePlugin(ConnectorInstaller::CONNECTOR);
            }
        );
        if ($result['ok']) {
            Url::redirectToUrl(ConnectorInstaller::CONNECTOR_URL);
        }

        // the snapshot is from before the click: read the situation the attempt left (downloaded but not activated)
        ConnectorInstaller::forgetEnvironment();

        return $this->renderConnectorInstaller(ConnectorInstaller::environment(), $result);
    }

    /**
     * @param array<string, bool> $env
     * @param array{ok: bool, message: string, html: bool}|null $result
     * @param bool $clickAgain the nonce no longer matched: a fresh button and a short note
     */
    private function renderConnectorInstaller(array $env, ?array $result, bool $clickAgain = false): string
    {
        $view = new View('@FeinwerkDeleteVisitsFilter/connectorInstaller');
        // An admin page: no website needed (the menu entry is reached from pages without idSite too). In this
        // ControllerAdmin, setBasicVariablesView() sets the admin variables as well, with Matomo's frame rule for
        // settings pages (enable_framed_settings); a second setBasicVariablesAdminView() would only repeat them.
        $this->setBasicVariablesView($view);
        $state = ConnectorInstaller::decide($env);
        $view->installerState = $state;
        $view->installerError = $result !== null && !$result['ok'] ? $result : null;
        $view->installerNonce = $state === ConnectorInstaller::INSTALL || $state === ConnectorInstaller::ACTIVATE
            ? Nonce::getNonce(ConnectorInstaller::NONCE)
            : '';
        $view->installerLinks = ConnectorInstaller::manualLinks();
        $view->installerWordPressUrl = ConnectorInstaller::wordpressUrl();
        $view->installerConnectorUrl = ConnectorInstaller::CONNECTOR_URL;
        $view->installerPhpFloor = ConnectorInstaller::PHP_FLOOR;
        $view->installerPluginsAdmin = $env['pluginsAdmin'];
        $view->installerConsoleCommand = ConnectorInstaller::CONSOLE_COMMAND;
        $view->installerClickAgain = $clickAgain;
        // <html lang> and piwik.language: setBasicVariablesView() does not set them on this page
        $view->language = ConnectorInstaller::pageLanguage();

        return $view->render();
    }

    /**
     * The tip line of the Feinwerk promotion kit under the admin page (this plugin has no reports of its own), after
     * the feedback question; '' where it is not shown and on any error, so it never breaks the page.
     */
    private static function promoLine(int $idSite): string
    {
        try {
            $promo = PromoLine::current($idSite, self::hasDeletedBySegment());

            return $promo === null ? '' : PromoLine::render($promo);
        } catch (\Throwable $e) {
            return '';
        }
    }

    /** Whether visits were deleted by a segment lately; a single visit deleted from the Visits Log does not count. */
    private static function hasDeletedBySegment(): bool
    {
        foreach (StaticContainer::get(JobRepository::class)->find(0, 20, Job::STATUS_DONE) as $job) {
            if ($job->source !== Job::SOURCE_VISITORLOG && $job->deletedVisits > 0) {
                return true;
            }
        }

        return false;
    }
}
