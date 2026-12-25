<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine;

use Matomo\Cache\Transient;
use Piwik\Cache;
use Piwik\Container\StaticContainer;
use Piwik\Context;
use Piwik\Segment\SegmentsList;

/**
 * What Matomo needs around it to build the segments of certain websites, and only theirs:
 *
 * - Their request. Matomo takes the custom dimensions from the website the request names, in the browser that of the page's
 *   address, even when it is asked for the segments of another one; other segments take the time zone from it. The same
 *   number can be a dimension of visits there and one of pages here: the segment then matches other visits.
 * - A cache of their own: Matomo keeps the segments of every website it is asked for until the request ends, about 0.4 MB each.
 *   Hundreds of websites do not fit into the memory many servers allow, so only the last ones stay here. It starts empty:
 *   the shared one can hold segments that were looked up with the request of another website.
 */
final class SegmentContext
{
    private ?string $idSites = null;
    private ?Transient $cache = null;

    /**
     * @template T
     * @param int[] $idSites
     * @param callable(): T $ask only builds segments of these websites: what it saves in the cache does not stay, and it does
     *                           not find what the request has saved there (Matomo 5: whether it is an API request)
     * @return T
     */
    public function forSites(array $idSites, callable $ask)
    {
        $list = implode(',', $idSites);
        if ($this->cache === null || $this->idSites !== $list) {
            $this->cache = new Transient();
            $this->idSites = $list;
        }
        $shared = Cache::getTransientCache();
        $container = StaticContainer::getContainer();
        $container->set(Transient::class, $this->cache);
        try {
            // The list of all segments, with the websites named: some take what they need only from there. Known already except
            // in the first step.
            Context::changeIdSite($list, static fn() => SegmentsList::get());

            // Everything else finds that list when the request names none. With the websites named here too, Matomo would
            // look them up twice, for the request and for the segment.
            return Context::changeIdSite(0, $ask);
        } finally {
            $container->set(Transient::class, $shared);
        }
    }
}
