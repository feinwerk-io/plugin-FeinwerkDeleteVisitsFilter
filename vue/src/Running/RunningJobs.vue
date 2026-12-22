<template>
  <div class="fwdvf-running">
    <!-- A finished deletion stays where it ran, one line each, until the user hides it. The -->
    <!-- region is always there, so screen readers announce a line when it is added. -->
    <div class="fwdvf-results" aria-live="polite">
      <Alert v-for="job in results" :key="job.idjob" :severity="resultSeverity(job)">
        <div class="fwdvf-result">
          <span class="fwdvf-result-text">
            {{ resultText(job) }}
            <OpenInTime v-if="changesReports(job) && openReports" :open-reports="openReports" />
          </span>
          <span class="fwdvf-result-actions">
            <button
              type="button"
              class="btn btn-outline fwdvf-result-history"
              @click="$emit('show-history', job.idjob)"
            >
              {{ translate('FeinwerkDeleteVisitsFilter_ResultShowInHistory') }}
            </button>
            <button
              type="button"
              class="fwdvf-result-dismiss"
              :aria-label="translate('FeinwerkDeleteVisitsFilter_ResultDismiss')"
              :title="translate('FeinwerkDeleteVisitsFilter_ResultDismiss')"
              @click="dismiss(job.idjob)"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </span>
        </div>
      </Alert>
    </div>
    <ContentBlock
      v-if="jobs.length"
      :content-title="translate('FeinwerkDeleteVisitsFilter_RunningTitle')"
    >
      <div v-for="job in jobs" :key="job.idjob" class="fwdvf-running-job">
        <div class="fwdvf-running-head">
          <h3 class="fwdvf-running-heading">
            {{ translate('FeinwerkDeleteVisitsFilter_RunningJob', job.idjob) }}
            <span :class="`fwdvf-status fwdvf-status-${job.status}`">
              {{ statusLabel(job.status) }}
            </span>
          </h3>
          <button
            type="button"
            class="btn btn-outline fwdvf-cancel"
            :disabled="cancelling.indexOf(job.idjob) !== -1"
            @click="askCancel(job.idjob)"
          >
            {{ translate('FeinwerkDeleteVisitsFilter_CancelJob') }}
          </button>
        </div>
        <p class="fwdvf-muted">
          {{ sitesText(job.idsites, siteNames, allIds) }} ·
          {{ dateRangeText(job.date_from, job.date_to) }}
        </p>
        <p v-if="job.segment" class="fwdvf-muted">
          <code class="fwdvf-code fwdvf-segment-cell" :title="job.segment">{{ job.segment }}</code>
        </p>
        <Progressbar :progress="progressOf(job)" :label="labelOf(job)" />
        <p v-if="detailsOf(job)" class="fwdvf-muted">{{ detailsOf(job) }}</p>
        <Alert v-if="job.status === 'held'" severity="warning">
          {{ translate('FeinwerkDeleteVisitsFilter_HeldHint') }}
        </Alert>
        <Alert v-if="stalledText(job)" severity="warning">{{ stalledText(job) }}</Alert>
      </div>
      <Alert v-if="state.error" severity="danger">{{ connectionErrorText }}</Alert>
      <p v-if="state.busy && !anyStalled" class="fwdvf-hint">
        {{ translate('FeinwerkDeleteVisitsFilter_BusyHint') }}
      </p>
      <p class="fwdvf-hint">{{ backgroundHint }}</p>
    </ContentBlock>
    <MatomoDialog
      v-model="confirmOpen"
      :options="{ focusSelector: '.modal.open .modal-footer a:last-child' }"
      @yes="cancel()"
    >
      <div class="ui-confirm fwdvf-dialog">
        <h2>{{ translate('FeinwerkDeleteVisitsFilter_CancelJobConfirm') }}</h2>
        <!-- As in the delete and retry dialogs: the action first, the safe choice last -->
        <!-- and focused (Matomo 5.1 focuses the last footer link, later versions the -->
        <!-- focusSelector). -->
        <!-- role names the MatomoDialog button (yes/no), not an ARIA role. -->
        <!-- eslint-disable vuejs-accessibility/aria-role -->
        <input
          type="button"
          role="yes"
          :value="translate('FeinwerkDeleteVisitsFilter_ConfirmCancelYes')"
        />
        <input
          type="button"
          role="no"
          :value="translate('FeinwerkDeleteVisitsFilter_ConfirmCancelNo')"
        />
        <!-- eslint-enable vuejs-accessibility/aria-role -->
      </div>
    </MatomoDialog>
  </div>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { defineComponent, nextTick, PropType } from 'vue';
import {
  Alert, ContentBlock, Matomo, MatomoDialog, NotificationsStore, Progressbar, translate,
} from 'CoreHome';
import { errorMessage } from '../api';
import {
  dateRangeText, formatCount, formatRate, reportsText, sitesText, statusLabel,
} from '../labels';
import { formatLocalDateTime } from '../lib/datetime';
import { JobsLoopState, stalledSince } from '../lib/jobsLoop';
import {
  etaSeconds, formatDuration, percent, rate,
} from '../lib/progress';
import { reachesRawData } from '../lib/rawData';
import { resultSeverity } from '../lib/results';
import { allSiteIds, SiteNames } from '../lib/sites';
import OpenInTime from '../Manage/OpenInTime.vue';
import JobsStore, { JobResults } from '../stores/Jobs.store';
import { Job, OpenReports } from '../types';

export interface RunningJobsData {
  confirmOpen: boolean;
  cancelTarget: number | null;
  cancelling: number[];
}

export default defineComponent({
  props: {
    siteNames: { type: Object as PropType<SiteNames>, required: true },
    backgroundBudget: { type: Number, required: true },
    reportsByCronOnly: { type: Boolean, required: true },
    openReports: { type: Object as PropType<OpenReports | null>, default: null },
    rawDataFirstDay: { type: String as PropType<string | null>, default: null },
  },
  emits: ['show-history'],
  components: {
    Alert, ContentBlock, MatomoDialog, OpenInTime, Progressbar,
  },
  data(): RunningJobsData {
    return { confirmOpen: false, cancelTarget: null, cancelling: [] };
  },
  computed: {
    state(): JobsLoopState {
      return JobsStore.state;
    },
    jobs(): Job[] {
      return JobsStore.state.active;
    },
    results(): Job[] {
      return JobResults.state.list;
    },
    allIds(): number[] {
      return allSiteIds(this.siteNames);
    },
    /** The generic transport text needs no "(...)" inside the retry sentence. */
    connectionErrorText(): string {
      const error = JobsStore.state.error || '';
      return error === translate('FeinwerkDeleteVisitsFilter_RequestFailed')
        ? translate('FeinwerkDeleteVisitsFilter_ConnectionErrorGeneric')
        : translate('FeinwerkDeleteVisitsFilter_ConnectionError', error);
    },
    /**
     * A stalled job replaces the "another process is working" hint, which would not be true then.
     */
    anyStalled(): boolean {
      return this.jobs.some((job) => this.stalledText(job) !== '');
    },
    backgroundHint(): string {
      return this.backgroundBudget > 0
        ? translate('FeinwerkDeleteVisitsFilter_BackgroundHint')
        : translate('FeinwerkDeleteVisitsFilter_BackgroundOffHint', './console feinwerkdeletevisitsfilter:work');
    },
  },
  methods: {
    statusLabel,
    sitesText,
    dateRangeText,
    resultSeverity,
    changesReports(job: Job): boolean {
      return job.deleted_visits > 0
        && job.status !== 'failed'
        && reachesRawData(this.rawDataFirstDay, job.date_to);
    },
    /** The result, and when the reports show it once visits were deleted. */
    resultText(job: Job): string {
      const result = this.outcomeText(job);
      return this.changesReports(job)
        ? `${result} ${reportsText(this.reportsByCronOnly)}`
        : result;
    },
    outcomeText(job: Job): string {
      if (job.status === 'done') {
        return translate(
          'FeinwerkDeleteVisitsFilter_JobFinished',
          job.idjob,
          formatCount(job.deleted_visits),
        );
      }
      if (job.status === 'failed') {
        return translate('FeinwerkDeleteVisitsFilter_ErrorJobFailed', job.idjob, job.error || '');
      }
      return job.deleted_visits > 0
        ? translate(
          'FeinwerkDeleteVisitsFilter_JobCancelled',
          job.idjob,
          formatCount(job.deleted_visits),
        )
        : translate('FeinwerkDeleteVisitsFilter_ErrorJobCancelled', job.idjob);
    },
    /** Hides a result line; the focus moves to the next line's button, else to the current tab. */
    dismiss(idJob: number): void {
      const index = this.results.findIndex((job) => job.idjob === idJob);
      JobResults.dismiss(idJob);
      nextTick(() => {
        const buttons = (this.$el as HTMLElement).querySelectorAll<HTMLElement>('.fwdvf-result-history');
        const next = buttons[Math.min(index, buttons.length - 1)]
          || document.querySelector<HTMLElement>('.fwdvf-tab-active');
        if (next) {
          next.focus();
        }
      });
    },
    /**
     * No progress for a while: a step died while it held the runner lock, which frees itself after
     * 10 minutes. Says since when, that the deletion goes on by itself and what the user can do.
     * The state's samples change with every processJobs response, so this is evaluated again on
     * each poll.
     */
    stalledText(job: Job): string {
      if (job.status !== 'running') {
        return '';
      }
      const since = stalledSince(JobsStore.state.progressAt[job.idjob], Date.now());
      return since === null
        ? ''
        : translate('FeinwerkDeleteVisitsFilter_StalledHint', formatLocalDateTime(since));
    },
    progressOf(job: Job): number {
      return percent(job.deleted_visits, job.estimated_visits);
    },
    labelOf(job: Job): string {
      if (job.status === 'queued') {
        return translate('FeinwerkDeleteVisitsFilter_StatusQueued');
      }
      if (job.estimated_visits === null) {
        return job.deleted_visits > 0
          ? translate('FeinwerkDeleteVisitsFilter_ProgressLabelNoEstimate', formatCount(job.deleted_visits))
          : translate('FeinwerkDeleteVisitsFilter_CountingVisits');
      }
      return translate(
        'FeinwerkDeleteVisitsFilter_ProgressLabel',
        formatCount(job.deleted_visits),
        formatCount(job.estimated_visits),
      );
    },
    detailsOf(job: Job): string {
      const parts: string[] = [];
      if (job.sites_total > 1) {
        const index = Math.min(job.site_index, job.sites_total - 1);
        const idSite = job.idsites[index];
        parts.push(translate(
          'FeinwerkDeleteVisitsFilter_ProgressSiteName',
          index + 1,
          job.sites_total,
          this.siteNames[idSite] ?? `#${idSite}`,
        ));
      }
      const perSecond = rate(JobsStore.state.samples[job.idjob] || []);
      if (perSecond !== null) {
        parts.push(translate('FeinwerkDeleteVisitsFilter_ProgressRate', formatRate(perSecond)));
        const eta = etaSeconds(job.deleted_visits, job.estimated_visits, perSecond);
        if (eta !== null) {
          parts.push(translate('FeinwerkDeleteVisitsFilter_ProgressRemaining', formatDuration(eta)));
        }
      }
      return parts.join(' · ');
    },
    askCancel(idJob: number): void {
      this.cancelTarget = idJob;
      this.confirmOpen = true;
    },
    async cancel(): Promise<void> {
      const idJob = this.cancelTarget;
      if (idJob === null) {
        return;
      }
      this.cancelling.push(idJob);
      try {
        await JobsStore.cancel(idJob);
      } catch (e) {
        NotificationsStore.show({
          message: Matomo.helper.htmlEntities(errorMessage(e)),
          context: 'error',
          id: 'fwdvf-cancel',
          type: 'transient',
        });
      } finally {
        this.cancelling = this.cancelling.filter((id) => id !== idJob);
      }
    },
  },
});
</script>
