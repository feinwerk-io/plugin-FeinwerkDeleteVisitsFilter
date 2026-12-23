<template>
  <div class="fwdvf-delete">
    <ContentBlock :content-title="translate('FeinwerkDeleteVisitsFilter_DeleteTitle')">
      <SitePicker v-model="sites" :site-names="siteNames" />
      <DateRangeSelect v-model="dates" />
      <SegmentInput v-model="segment" :id-site="segmentSiteId" :all-sites="sites.mode === 'all'" />
      <details class="fwdvf-advanced">
        <summary>{{ translate('FeinwerkDeleteVisitsFilter_Advanced') }}</summary>
        <Field
          v-model="batchSize"
          uicontrol="text"
          name="fwdvf-batch-size"
          :title="translate('FeinwerkDeleteVisitsFilter_BatchSize')"
          :inline-help="batchSizeHelp"
        />
      </details>
      <!-- always there, so screen readers announce the answer when it is added -->
      <div aria-live="polite">
        <NoMatches
          v-if="currentPreview && !hasMatches"
          :preview="currentPreview"
          :date-from="dates.from"
          :date-to="dates.to"
          :segment="segment.trim()"
          :checking="previewing"
          @check-with="checkWith($event)"
        />
      </div>
      <PreviewResult
        v-if="currentPreview && hasMatches"
        :preview="currentPreview"
        :date-from="dates.from"
        :date-to="dates.to"
        :segment="segment.trim()"
        :reports-by-cron-only="reportsByCronOnly"
      />
      <!-- The action of the moment stays at the bottom of the screen while the form is in -->
      <!-- view, with what it acts on, or with what went wrong: a message above it would be out -->
      <!-- of view. One filled button: once matches are shown, the delete -->
      <!-- button is the primary one and checking again becomes an outlined one (any change -->
      <!-- of the input removes the matches). -->
      <div class="fwdvf-actionbar">
        <!-- no p: Matomo gives every p of a card its own text colour -->
        <div v-if="problem" class="fwdvf-error fwdvf-actionbar-problem" role="alert">
          {{ problem }}
        </div>
        <p v-else class="fwdvf-actionbar-summary" :title="actionSummary">{{ actionSummary }}</p>
        <div class="fwdvf-actionbar-buttons">
          <!-- one button in both states, so it keeps the focus -->
          <div class="fwdvf-check">
            <button
              ref="check"
              type="button"
              :class="hasMatches ? 'btn btn-outline' : 'btn fwci-primary'"
              :disabled="previewing"
              @click="checkMatches()"
            >
              {{ translate('FeinwerkDeleteVisitsFilter_CheckMatches') }}
            </button>
            <ActivityIndicator :loading="previewing" />
          </div>
          <SaveButton
            v-if="hasMatches"
            class="fwdvf-delete-button"
            :value="translate(
              'FeinwerkDeleteVisitsFilter_DeleteMatches',
              formatCount(currentPreview ? currentPreview.total : 0),
            )"
            :saving="creating"
            :disabled="previewing"
            @confirm="confirmOpen = true"
          />
        </div>
      </div>
    </ContentBlock>
    <ConfirmDeleteDialog
      v-model="confirmOpen"
      :total="currentPreview ? currentPreview.total : 0"
      :visits-total="currentPreview ? currentPreview.visits_total : 0"
      :warnings="confirmWarnings"
      :threshold="confirmThreshold"
      :sites-text="selectedSitesText"
      :date-range-text="dateRangeText(dates.from, dates.to)"
      :segment="segment.trim()"
      @confirm="startDeletion()"
    />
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
  ActivityIndicator, ContentBlock, translate,
} from 'CoreHome';
import { Field, SaveButton } from 'CorePluginsAdmin';
import {
  createJob, errorMessage, getJob, previewDeletion, startErrorMessage,
} from '../api';
import {
  dateRangeText, formatCount, maskedIpText, matchesText, sitesText, wideText,
} from '../labels';
import { DateSelection, rangeForPreset, rangeProblem } from '../lib/dateRange';
import { isApiAnswer } from '../lib/errors';
import { isValidBatchSize } from '../lib/jobs';
import { scrollToMatches, scrollToRunning } from '../lib/scroll';
import { isPreviewFresh, previewInputKey } from '../lib/previewGate';
import { hasEmptyCondition, isSegmentTooLong, SEGMENT_MAX_LENGTH } from '../lib/segment';
import {
  allSiteIds, choiceFromIds, selectedSiteIds, SiteChoice, SiteNames, siteParam,
} from '../lib/sites';
import JobsStore from '../stores/Jobs.store';
import { JobTemplate, Preview } from '../types';
import ConfirmDeleteDialog from './ConfirmDeleteDialog.vue';
import DateRangeSelect from './DateRangeSelect.vue';
import NoMatches from './NoMatches.vue';
import PreviewResult from './PreviewResult.vue';
import SegmentInput from './SegmentInput.vue';
import SitePicker from './SitePicker.vue';

export interface DeleteTabData {
  sites: SiteChoice;
  dates: DateSelection;
  segment: string;
  batchSize: string;
  attempted: boolean;
  previewing: boolean;
  creating: boolean;
  confirmOpen: boolean;
  preview: Preview | null;
  /** Inputs the preview was made for; a preview for other inputs is not shown. */
  previewKey: string;
  error: string | null;
}

export default defineComponent({
  props: {
    initialSiteId: { type: Number, required: true },
    siteNames: { type: Object as PropType<SiteNames>, required: true },
    confirmThreshold: { type: Number, required: true },
    defaultBatchSize: { type: Number, required: true },
    reportsByCronOnly: { type: Boolean, required: true },
    template: { type: Object as PropType<JobTemplate | null>, default: null },
  },
  components: {
    ActivityIndicator,
    ConfirmDeleteDialog,
    ContentBlock,
    DateRangeSelect,
    Field,
    NoMatches,
    PreviewResult,
    SaveButton,
    SegmentInput,
    SitePicker,
  },
  data(): DeleteTabData {
    return {
      sites: { mode: 'single', single: this.initialSiteId || null, multiple: [] },
      dates: { preset: 'last7', ...rangeForPreset('last7', new Date())! },
      segment: '',
      batchSize: '',
      attempted: false,
      previewing: false,
      creating: false,
      confirmOpen: false,
      preview: null,
      previewKey: '',
      error: null,
    };
  },
  computed: {
    allIds(): number[] {
      return allSiteIds(this.siteNames);
    },
    selectedIds(): number[] {
      return selectedSiteIds(this.sites, this.allIds);
    },
    idSitesParam(): string {
      return siteParam(this.sites, this.allIds);
    },
    segmentSiteId(): number | null {
      if (this.selectedIds.length) {
        return this.selectedIds[0];
      }
      return this.allIds.length ? this.allIds[0] : null;
    },
    selectedSitesText(): string {
      return sitesText(this.selectedIds, this.siteNames, this.allIds);
    },
    inputKey(): string {
      return previewInputKey(this.idSitesParam, this.dates.from, this.dates.to, this.segment);
    },
    currentPreview(): Preview | null {
      return this.preview && isPreviewFresh(this.previewKey, this.inputKey) ? this.preview : null;
    },
    hasMatches(): boolean {
      return !!this.currentPreview && this.currentPreview.total > 0;
    },
    /**
     * What the action row's button acts on: the matches once counted, else the chosen websites
     * and days.
     */
    actionSummary(): string {
      if (this.currentPreview && this.currentPreview.total > 0) {
        return matchesText(this.currentPreview.total, this.currentPreview.visits_total);
      }
      return [this.selectedSitesText, dateRangeText(this.dates.from, this.dates.to)]
        .filter((part) => part !== '')
        .join(' · ');
    },
    batchSizeHelp(): string {
      return `${translate('FeinwerkDeleteVisitsFilter_BatchSizeHelp')} ${
        translate(
          'FeinwerkDeleteVisitsFilter_BatchSizeDefault',
          formatCount(this.defaultBatchSize),
        )}`;
    },
    /** Why the last click did nothing: incomplete input, or a request that failed. */
    problem(): string | null {
      return this.attempted && this.inputError ? this.inputError : this.error;
    },
    /** What the segment may match beside the intended visits, once more in the confirmation. */
    confirmWarnings(): string[] {
      const preview = this.currentPreview;
      return preview ? [
        wideText(preview.sites),
        maskedIpText(preview.ip_mask_bytes, this.segment),
      ].filter((text) => text !== '') : [];
    },
    inputError(): string | null {
      if (!this.selectedIds.length) {
        return translate('FeinwerkDeleteVisitsFilter_ErrorNoSite');
      }
      const problem = rangeProblem(this.dates);
      if (problem) {
        return translate(problem.key, problem.value);
      }
      if (!this.segment.trim()) {
        return translate('FeinwerkDeleteVisitsFilter_ErrorNoSegment');
      }
      if (isSegmentTooLong(this.segment)) {
        return translate(
          'FeinwerkDeleteVisitsFilter_ErrorSegmentTooLong',
          formatCount(SEGMENT_MAX_LENGTH),
        );
      }
      if (hasEmptyCondition(this.segment.trim())) {
        return translate('FeinwerkDeleteVisitsFilter_ErrorSegmentEmptyValue');
      }
      if (!isValidBatchSize(this.batchSize)) {
        return translate('FeinwerkDeleteVisitsFilter_SettingDefaultBatchSizeInvalid');
      }
      return null;
    },
  },
  watch: {
    template(template: JobTemplate | null): void {
      if (template) {
        this.applyTemplate(template);
      }
    },
  },
  methods: {
    formatCount,
    dateRangeText,
    applyTemplate(template: JobTemplate): void {
      this.sites = choiceFromIds(template.idSites, this.allIds);
      this.dates = { preset: 'custom', from: template.dateFrom, to: template.dateTo };
      this.segment = template.segment;
      this.preview = null;
      this.error = null;
      this.attempted = false;
    },
    async checkMatches(): Promise<void> {
      this.attempted = true;
      if (this.inputError) {
        nextTick(() => this.keepFocus());
        return;
      }
      const key = this.inputKey;
      this.error = null;
      this.previewing = true;
      try {
        this.preview = await previewDeletion(
          this.idSitesParam,
          this.segment.trim(),
          this.dates.from,
          this.dates.to,
        );
        this.previewKey = key;
        nextTick(() => scrollToMatches());
      } catch (e) {
        // A failure for inputs that were changed in the meantime is stale.
        if (key === this.inputKey) {
          this.error = errorMessage(e);
        }
      } finally {
        this.previewing = false;
        nextTick(() => this.keepFocus());
      }
    },
    /** Checks again with a segment the page offers; the editor or text field takes it first. */
    async checkWith(segment: string): Promise<void> {
      this.segment = segment;
      await nextTick();
      await this.checkMatches();
    },
    /** A button that was disabled or went away has lost the focus. */
    keepFocus(): void {
      const check = this.$refs.check as HTMLElement | undefined;
      if (check && document.activeElement === document.body) {
        check.focus({ preventScroll: true });
      }
    },
    async startDeletion(): Promise<void> {
      if (this.creating || !this.currentPreview) {
        return;
      }
      // The batch size is not part of the preview key and may have changed since.
      if (this.inputError) {
        this.attempted = true;
        return;
      }
      this.creating = true;
      this.error = null;
      try {
        const { idjob } = await createJob(
          this.idSitesParam,
          this.segment.trim(),
          this.dates.from,
          this.dates.to,
          this.batchSize.trim(),
          this.currentPreview.checked_at,
        );
        JobsStore.watch(idjob);
        JobsStore.run();
        // Show the job right away and bring it into view: its progress and its result appear
        // there. Errors are ignored: the loop's next response shows it anyway.
        getJob(idjob)
          .then((job) => {
            JobsStore.show(job);
            return nextTick();
          })
          .then(() => scrollToRunning())
          .catch(() => undefined);
        this.preview = null;
      } catch (e) {
        this.error = startErrorMessage(e);
        if (!isApiAnswer(e)) {
          // if the server did make the job, it shows up as running
          JobsStore.run();
        }
      } finally {
        this.creating = false;
      }
    },
  },
});
</script>
