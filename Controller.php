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
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo\PromoLine;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo\PromoPlacements;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo\RecentDeletion;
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
        // "try again" after an installation that stopped halfway: install, do not activate the files it left. Every other
        // click decides by the files, so it activates a connector that was put there by hand in the meantime
        $install = Common::getRequestVar('install', 0, 'int') === 1;
        if ($install) {
            $env = ConnectorInstaller::withoutUsableFiles($env);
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
            'install' => $install ? 1 : 0,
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
                ? $this->renderConnectorInstaller($env, ['ok' => false, 'message' => $nonceError, 'html' => true], false, $install)
                : $this->renderConnectorInstaller($env, null, true, $install);
        }
        $turn = ConnectorInstaller::claimTurn();
        if ($turn === ConnectorInstaller::BUSY) {
            // the other installation takes longer than a click may wait: nothing is done, the button stays
            $anew = ConnectorInstaller::withoutUsableFiles($env);

            return $this->renderConnectorInstaller(ConnectorInstaller::decide($anew) === ConnectorInstaller::INSTALL ? $anew : $env, null, false, $install, true);
        }
        try {
            Nonce::discardNonce(ConnectorInstaller::NONCE);
            if ($turn === ConnectorInstaller::DONE) {
                ConnectorInstaller::endTurn();
                Url::redirectToUrl(ConnectorInstaller::CONNECTOR_URL);

                return '';
            }

            return $this->installConnector($install);
        } finally {
            ConnectorInstaller::endTurn();
        }
    }

    /**
     * Kit: the click's work, while no other click installs.
     *
     * @param bool $install install, also when files are there
     */
    private function installConnector(bool $install): string
    {
        // another click may have installed the connector, or removed half of one, while this one waited for its turn
        ConnectorInstaller::forgetEnvironment();
        $env = ConnectorInstaller::environment();
        $step = ConnectorInstaller::step($env, $install);
        if ($step !== ConnectorInstaller::INSTALL && $step !== ConnectorInstaller::ACTIVATE) {
            return $this->renderConnectorInstaller($env, null, false, false, $step === ConnectorInstaller::BUSY);
        }
        $result = ConnectorInstaller::run(
            $step === ConnectorInstaller::ACTIVATE,
            static function (): void {
                ConnectorInstaller::pluginInstaller()->installOrUpdatePluginFromMarketplace(ConnectorInstaller::CONNECTOR);
            },
            static function (): void {
                PluginManager::getInstance()->activatePlugin(ConnectorInstaller::CONNECTOR);
            }
        );
        if ($result['ok']) {
            // the redirect ends the request
            ConnectorInstaller::endTurn();
            Url::redirectToUrl(ConnectorInstaller::CONNECTOR_URL);
        }

        ConnectorInstaller::removeLeftovers($result);
        // the snapshot is from before the click: read the situation the attempt left (downloaded but not activated)
        ConnectorInstaller::forgetEnvironment();
        $env = ConnectorInstaller::environment();
        $install = ConnectorInstaller::leftHalfInstalled($result, $env);

        return $this->renderConnectorInstaller($install ? ConnectorInstaller::withoutUsableFiles($env) : $env, $result, false, $install);
    }

    /**
     * @param array<string, bool> $env
     * @param array{ok: bool, message: string, html: bool, failed?: string}|null $result
     * @param bool $clickAgain the nonce no longer matched: a fresh button and a short note
     * @param bool $install the next click installs, also when files are there
     * @param bool $busy another click's installation still runs
     */
    private function renderConnectorInstaller(array $env, ?array $result, bool $clickAgain = false, bool $install = false, bool $busy = false): string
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
        $view->installerBusy = $busy;
        $view->installerInstallAnyway = $install;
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
            $promo = PromoLine::current($idSite, StaticContainer::get(RecentDeletion::class)->bySegment());

            return $promo === null ? '' : PromoLine::render($promo);
        } catch (\Throwable $e) {
            return '';
        }
    }
}
