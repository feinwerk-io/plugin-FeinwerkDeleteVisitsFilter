<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkDeleteVisitsFilter\Commands;

use Piwik\Container\StaticContainer;
use Piwik\Piwik;
use Piwik\Plugin\ConsoleCommand;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Engine\MatomoEnvironment;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\InvalidInputException;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\Job;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobControl;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRepository;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\ReportRecalculation;
use Symfony\Component\Console\Output\OutputInterface;

class JobsCommand extends ConsoleCommand
{
    protected function configure(): void
    {
        $this->setName('feinwerkdeletevisitsfilter:jobs');
        $this->setDescription('List visit deletion jobs, cancel one or have its reports calculated again');
        $this->addRequiredValueOption('limit', null, 'Number of jobs to show', 20);
        $this->addRequiredValueOption('cancel', null, 'Cancel the job with this ID');
        $this->addRequiredValueOption('recalculate', null, 'Mark the reports of the finished job with this ID for recalculation, every segment included');
    }

    protected function doExecute(): int
    {
        $output = $this->getOutput();
        $cancel = trim((string) $this->getInput()->getOption('cancel'));
        $limit = trim((string) $this->getInput()->getOption('limit'));
        $recalculate = trim((string) $this->getInput()->getOption('recalculate'));
        foreach (['cancel' => $cancel, 'recalculate' => $recalculate, 'limit' => $limit] as $option => $value) {
            if ($value !== '' && !preg_match('/^[1-9]\d{0,8}$/', $value)) {
                $output->writeln(sprintf('<error>--%s expects a whole number, 1 or more (got "%s").</error>', $option, $value));

                return self::FAILURE;
            }
        }
        if ($cancel !== '') {
            try {
                self::printJob($output, StaticContainer::get(JobControl::class)->cancel((int) $cancel));
            } catch (InvalidInputException $e) {
                $output->writeln('<error>' . Piwik::translate($e->translationKey, $e->params) . '</error>');

                return self::FAILURE;
            }

            return self::SUCCESS;
        }

        if ($recalculate !== '') {
            return $this->recalculate((int) $recalculate, $output);
        }

        $jobs = StaticContainer::get(JobRepository::class)->find(0, $limit === '' ? 20 : (int) $limit);
        $this->renderTable(
            ['ID', 'Status', 'Source', 'Websites', 'Segment', 'Days', 'Deleted', 'Created (UTC)', 'Finished (UTC)'],
            array_map(fn(Job $job) => [
                $job->idJob,
                $job->status,
                $job->source,
                implode(',', $job->idSites),
                $job->segment,
                Piwik::translate('FeinwerkDeleteVisitsFilter_DateRangeValue', [$job->dateFrom, $job->dateTo]),
                number_format($job->deletedVisits),
                $job->createdAt,
                (string) $job->finishedAt,
            ], $jobs)
        );

        return self::SUCCESS;
    }

    public static function printJob(OutputInterface $output, Job $job): void
    {
        $output->writeln(sprintf('<info>Job #%d %s: %s visits deleted.</info>', $job->idJob, $job->status, number_format($job->deletedVisits)));
        foreach ($job->deletedRows as $table => $rows) {
            $output->writeln(sprintf('  %-40s %s', $table, number_format($rows)));
        }
        $output->writeln(sprintf('  Days marked for re-processing: %d', $job->progress->invalidatedCount()));
        if ($job->error !== null) {
            $output->writeln('<error>' . $job->error . '</error>');
        }
    }

    /** After reports changed: where they have to be opened before Matomo deletes their raw data. */
    public static function printOpenInTime(OutputInterface $output): void
    {
        $open = StaticContainer::get(MatomoEnvironment::class)->openReports();
        if ($open === null) {
            return;
        }
        $output->writeln(sprintf($open['cron']
            ? 'Matomo deletes raw data older than %d days, and the cron job does not calculate reports with segments that are processed in real time: open these while their raw data is still there, the oldest days first, otherwise they can be empty or incomplete.'
            : 'Matomo deletes raw data older than %d days: open the changed reports while their raw data is still there, the oldest days first, otherwise they can be empty or incomplete. ./console core:archive calculates all of them except those with segments that are processed in real time.', $open['days']));
    }

    private function recalculate(int $idJob, OutputInterface $output): int
    {
        $job = StaticContainer::get(JobRepository::class)->get($idJob);
        if ($job === null || in_array($job->status, Job::ACTIVE_STATUSES, true)) {
            $output->writeln(sprintf('<error>Job #%d does not exist or is not finished yet.</error>', $idJob));

            return self::FAILURE;
        }
        $result = StaticContainer::get(ReportRecalculation::class)->run($job, 0, null);
        $output->writeln(sprintf('<info>%d day(s) marked for recalculation.</info>', $result['days']));
        if ($result['skipped_months'] !== []) {
            $output->writeln('Months that keep their reports for at least one website, because Matomo no longer has all of their raw data: ' . implode(', ', $result['skipped_months']));
        }
        if ($result['days'] > 0) {
            $matomo = StaticContainer::get(MatomoEnvironment::class);
            $output->writeln($matomo->reportsByCronOnly()
                ? 'The next archiving run (core:archive) calculates them again.'
                : 'Matomo calculates them again when they are next opened.');
            self::printOpenInTime($output);
        }

        return self::SUCCESS;
    }
}
