<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Promo;

use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Clock;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\Job;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRepository;

/**
 * Whether a deletion by a segment ended lately. The tip line then names the plugin that keeps new bot visits out;
 * afterwards the other tips take their turns again.
 */
final class RecentDeletion
{
    public const DAYS = 30;

    /** how many of the newest finished deletions are looked at */
    private const JOBS = 20;

    public function __construct(private JobRepository $jobs, private Clock $clock)
    {
    }

    /** A single visit deleted from the Visits Log does not count, nor a deletion that found nothing. */
    public function bySegment(): bool
    {
        $since = gmdate('Y-m-d H:i:s', $this->clock->now() - self::DAYS * 86400);
        foreach ($this->jobs->find(0, self::JOBS, Job::STATUS_DONE) as $job) {
            if ($job->source !== Job::SOURCE_VISITORLOG && $job->deletedVisits > 0 && (string) $job->finishedAt >= $since) {
                return true;
            }
        }

        return false;
    }
}
