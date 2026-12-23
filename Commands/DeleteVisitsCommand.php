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
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\BatchSize;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Input\InvalidInputException;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\DeletionPreview;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\Job;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobFactory;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRepository;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\Jobs\JobRunner;
use Piwik\Plugins\FeinwerkDeleteVisitsFilter\SystemSettings;

class DeleteVisitsCommand extends ConsoleCommand
{
    protected function configure(): void
    {
        $this->setName('feinwerkdeletevisitsfilter:delete');
        $this->setAliases(['deletevisitsfilter:delete']);
        $this->setDescription('Delete visits matching a segment filter in bulk');
        $this->addRequiredArgument('idsite', 'Website ID, comma-separated website IDs, or "all"');
        $this->addRequiredArgument('segment', 'Segment filter (e.g. visitIp==192.168.1.1)');
        $this->addRequiredArgument('date-from', 'First day (YYYY-MM-DD, in the website\'s timezone)');
        $this->addRequiredArgument('date-to', 'Last day (YYYY-MM-DD, inclusive)');
        // no default here (Matomo types it null): an omitted batch size is null and takes the setting's default
        $this->addOptionalArgument('batch-size', 'Visits per batch (100-10000)');
        $this->addNoValueOption('dry-run', null, 'Only show the matching visits, delete nothing');
        $this->addNoValueOption('yes', 'y', 'Do not ask for confirmation');
    }

    protected function doExecute(): int
    {
        Piwik::checkUserHasSuperUserAccess();
        $input = $this->getInput();
        $output = $this->getOutput();
        $args = [$input->getArgument('idsite'), $input->getArgument('segment'), $input->getArgument('date-from'), $input->getArgument('date-to')];
        $batchSize = $input->getArgument('batch-size');
        if ($batchSize !== null && !preg_match('/^\d{1,9}$/', trim((string) $batchSize))) {
            $output->writeln(sprintf(
                '<error>batch-size expects a whole number of visits per batch (%d to %d), got "%s".</error>',
                BatchSize::MIN,
                BatchSize::MAX,
                trim((string) $batchSize)
            ));

            return self::FAILURE;
        }

        try {
            $summary = StaticContainer::get(DeletionPreview::class)->build(...[...$args, 0]);
        } catch (InvalidInputException $e) {
            $output->writeln('<error>' . Piwik::translate($e->translationKey, $e->params) . '</error>');

            return self::FAILURE;
        }

        $this->renderTable(['Website', 'Matching visits', 'All visits', 'Share'], array_map(
            fn(array $site) => [
                sprintf('%s (%d)', $site['name'], $site['idsite']),
                number_format($site['count']),
                number_format($site['visits_total']),
                self::share($site['count'], $site['visits_total']),
            ],
            $summary['sites']
        ));
        $output->writeln(sprintf('<info>Total: %s matching visits.</info>', number_format($summary['total'])));
        if ($summary['action_level']) {
            $output->writeln('<comment>The segment uses page or conversion conditions: the WHOLE matching visits will be deleted.</comment>');
        }
        if ($summary['ip_mask_bytes'] > 0) {
            $output->writeln(sprintf(
                '<comment>This Matomo cuts %d byte(s) off the IP addresses it stores: a stored address stands for many visitors, and a whole address usually matches nothing.</comment>',
                $summary['ip_mask_bytes']
            ));
        }
        $limit = $summary['raw_data_limit'];
        // without matches only the days whose visits are already gone matter
        if ($limit !== null && ($summary['total'] > 0 || $args[2] < $limit['first_day'])) {
            $output->writeln('<comment>' . self::rawDataNote($limit, $args[2], $summary['total'] > 0 ? $args[3] : '') . '</comment>');
        }
        if ($input->getOption('dry-run')) {
            return self::SUCCESS;
        }
        if ($summary['total'] === 0) {
            $output->writeln('<comment>Nothing to delete.</comment>');

            return self::SUCCESS;
        }
        $question = sprintf(
            'Delete %s visits? This cannot be undone. Visits that started after this check are kept. [y/N] ',
            number_format($summary['total'])
        );
        if (!$input->getOption('yes') && !$input->isInteractive()) {
            $output->writeln('<error>Add --yes to delete without confirmation (non-interactive run).</error>');

            return self::FAILURE;
        }
        if (!$input->getOption('yes') && !$this->askForConfirmation($question, false)) {
            $output->writeln('<comment>Aborted.</comment>');

            return self::SUCCESS;
        }

        $job = StaticContainer::get(JobFactory::class)->create(
            ...[...$args, $batchSize, (int) (new SystemSettings())->defaultBatchSize->getValue(), Job::SOURCE_CONSOLE, null, $summary['total'], $summary['checked_at']]
        );
        $output->writeln(sprintf('<info>Job #%d created, deleting…</info>', $job->idJob));
        $output->writeln(sprintf(
            'Interrupting this command does not cancel the deletion; it continues in the background. To cancel: ./console feinwerkdeletevisitsfilter:jobs --cancel=%d',
            $job->idJob
        ));

        $result = StaticContainer::get(JobRunner::class)->run(null, $job->idJob, function (Job $progress) use ($output) {
            $output->writeln(sprintf('  %s / ~%s visits deleted', number_format($progress->deletedVisits), number_format((int) $progress->estimatedVisits)));
        });
        if ($result->busy) {
            $output->writeln(sprintf(
                '<comment>Another deletion is running. Job #%d is queued and will be processed by the hourly background task or by ./console feinwerkdeletevisitsfilter:work.</comment>',
                $job->idJob
            ));

            return self::SUCCESS;
        }

        $job = StaticContainer::get(JobRepository::class)->get($job->idJob);
        JobsCommand::printJob($output, $job);
        $firstDay = StaticContainer::get(MatomoEnvironment::class)->rawDataFirstDay();
        if ($job->deletedVisits > 0 && ($firstDay === null || $job->dateTo >= $firstDay)) {
            $output->writeln(StaticContainer::get(MatomoEnvironment::class)->reportsByCronOnly()
                ? 'The reports show the deletion after the next archiving run (core:archive).'
                : 'The reports show the deletion when they are next opened.');
            JobsCommand::printOpenInTime($output);
        }

        return $job->status === Job::STATUS_DONE ? self::SUCCESS : self::FAILURE;
    }

    /**
     * @param array{days: int, first_day: string, month: string} $limit see DeletionPreview::build()
     * @param string $to last day of the deletion, '' when there is nothing to delete
     */
    private static function rawDataNote(array $limit, string $from, string $to): string
    {
        $note = sprintf('Matomo deletes raw data after %d days.', $limit['days']);
        if ($to >= $limit['first_day']) {
            $note .= sprintf(' The unique visitors of %s and of the week in which the raw data begins can come out much too low once you delete these visits; if you need these figures, export them first.', $limit['month']);
        }
        if ($from < $limit['first_day']) {
            $note .= sprintf(' Reports of days before %s keep their numbers.', $limit['first_day']);
        }

        return $note;
    }

    /** Whole percent, never 0 for a match and never 100 while a visit does not match. */
    private static function share(int $count, int $all): string
    {
        if ($count === 0 || $all === 0) {
            return '0%';
        }
        $percent = (int) round(100 * $count / $all);

        return $percent < 1 ? '< 1%' : ($count < $all ? min(99, $percent) : 100) . '%';
    }
}
