<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Fast;

/**
 * The copy had no free place, too little time or memory. Matomo's tables would take far longer still, so the message (in
 * the user's language) says what happened instead.
 */
final class FastCopyBusy extends \RuntimeException
{
}
