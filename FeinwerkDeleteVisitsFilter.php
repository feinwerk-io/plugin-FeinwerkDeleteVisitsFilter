<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter;

use Piwik\Container\StaticContainer;
use Piwik\Option;
use Piwik\Piwik;
use Piwik\Plugin;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Feedback\PluginFeedback;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobStore;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo\PromoPlacements;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\VisitorLog\DeleteButton;

class FeinwerkDeleteVisitsFilter extends Plugin
{
    public function registerEvents(): array
    {
        return [
            'AssetManager.getStylesheetFiles'        => 'getCssFiles',
            'AssetManager.getJavaScriptFiles'        => 'getJsFiles',
            'Translate.getClientSideTranslationKeys' => 'getClientSideTranslationKeys',
            'Db.getTablesInstalled'                  => 'getTablesInstalled',
            'UsersManager.deleteUser'                => 'onUserDeleted',
            // Feinwerk promotion kit: banner on the admin home, context boxes at the end of matching report pages
            'Template.beforeContent'                 => 'addPromoBanner',
            'Widget.filterWidgets'                   => 'addPromoBoxes',
            // the delete button at every visit of Matomo's Visits Log, below its actions (super users, when switched on)
            'Live.visitorLogViewAfterActionsInfo'    => 'addVisitorLogButton',
        ];
    }

    public function install()
    {
        StaticContainer::get(JobStore::class)->install();
    }

    public function uninstall()
    {
        StaticContainer::get(JobStore::class)->uninstall();
        Option::deleteLike(PluginFeedback::THROTTLE_OPTION_PREFIX . '%');
    }

    public function getTablesInstalled(&$allTablesInstalled): void
    {
        $allTablesInstalled[] = JobStore::tableName();
    }

    public function onUserDeleted($userLogin): void
    {
        StaticContainer::get(JobStore::class)->anonymizeCreator((string) $userLogin);
        Option::deleteLike(PluginFeedback::userOptionPattern((string) $userLogin));
    }

    public function getCssFiles(array &$cssFiles): void
    {
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/Manage.less';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/vue/src/Running/RunningJobs.less';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/vue/src/Delete/Delete.less';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/vue/src/History/HistoryTab.less';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/vue/src/Manage/FeedbackBar.less';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/stylesheets/promo.css';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/stylesheets/feinwerklogo.css';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/stylesheets/connectorinstaller.css';
        $cssFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/stylesheets/visitorlog.css';
    }

    public function getJsFiles(array &$jsFiles): void
    {
        $jsFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/javascripts/promo.js';
        $jsFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/javascripts/connectorinstaller.js';
        $jsFiles[] = 'plugins/FeinwerkDeleteVisitsFilter/javascripts/visitorlog.js';
    }

    /**
     * Template.beforeContent: the banner of the Feinwerk promotion kit at the top of Matomo's admin home, once per page
     * across all Feinwerk plugins (Template.adminHome renders far below the Marketplace blocks).
     */
    public function addPromoBanner(&$out, $type = null, $module = null, $action = null): void
    {
        PromoPlacements::beforeContent($out, $type, $module, $action);
    }

    /**
     * Live.visitorLogViewAfterActionsInfo, once per visit of Matomo's Visits Log: the delete button for super users
     * when the setting is on, at the end of the visit's actions (the top right corner belongs to Matomo's profile link).
     *
     * @param string $out the row's HTML before its actions, appended to
     * @param mixed  $visitor the visit (a DataTable row)
     */
    public function addVisitorLogButton(&$out, $visitor = null): void
    {
        $html = (string) $out;
        DeleteButton::append($html, $visitor);
        $out = $html;
    }

    /** Widget.filterWidgets: the context boxes of the Feinwerk promotion kit at the end of matching report pages. */
    public function addPromoBoxes($list): void
    {
        PromoPlacements::addBoxes($list);
    }

    public function getClientSideTranslationKeys(array &$translationKeys): void
    {
        array_push($translationKeys, ...self::clientSideTranslationKeys(Piwik::getModule()));
    }

    /**
     * Matomo writes the client-side texts into every page it renders, the dashboard and every report included. Only
     * this plugin's own pages (the admin page's Vue app) use them, so other pages get none of them.
     *
     * @return string[] all keys of lang/en.json on this plugin's pages, none elsewhere
     */
    public static function clientSideTranslationKeys(string $module): array
    {
        if ($module !== 'FeinwerkDeleteVisitsFilter') {
            return [];
        }
        $translations = json_decode((string) file_get_contents(__DIR__ . '/lang/en.json'), true);

        return array_map(
            fn(string $key) => 'FeinwerkDeleteVisitsFilter_' . $key,
            array_keys($translations['FeinwerkDeleteVisitsFilter'] ?? [])
        );
    }
}
