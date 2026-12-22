<template>
  <div class="fwdvf-recalculate">
    <p v-if="days === null" class="fwdvf-hint">
      {{ translate('FeinwerkDeleteVisitsFilter_RecalculateHint') }}
    </p>
    <Alert v-if="openReports && days !== 0" severity="warning">
      <OpenInTime :open-reports="openReports" />
    </Alert>
    <div v-if="days === null" class="fwdvf-recalculate-row">
      <button
        type="button"
        class="btn btn-outline"
        :disabled="running"
        @click="recalculate()"
      >
        {{ translate('FeinwerkDeleteVisitsFilter_RecalculateReports') }}
      </button>
      <ActivityIndicator v-if="running" :loading="true" :loading-message="progressText" />
    </div>
    <div aria-live="polite">
      <Alert v-if="days !== null" :severity="days > 0 ? 'success' : 'info'">{{ doneText }}</Alert>
      <Alert v-if="error" severity="danger">{{ error }}</Alert>
    </div>
  </div>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { defineComponent, PropType } from 'vue';
import {
  ActivityIndicator, Alert, translate,
} from 'CoreHome';
import { errorMessage, recalculateReports } from '../api';
import {
  formatCount, formatPercent, monthsText, reportsText,
} from '../labels';
import OpenInTime from '../Manage/OpenInTime.vue';
import { OpenReports } from '../types';

export interface RecalculateData {
  running: boolean;
  next: number;
  steps: number;
  /** Days marked in all, null until finished. */
  days: number | null;
  /** Months left as they are. */
  skipped: string[];
  error: string | null;
}

export default defineComponent({
  props: {
    idJob: { type: Number, required: true },
    severalSites: { type: Boolean, required: true },
    reportsByCronOnly: { type: Boolean, required: true },
    openReports: { type: Object as PropType<OpenReports | null>, default: null },
  },
  components: { ActivityIndicator, Alert, OpenInTime },
  data(): RecalculateData {
    return {
      running: false, next: 0, steps: 0, days: null, skipped: [], error: null,
    };
  },
  computed: {
    progressText(): string {
      const percent = this.steps > 0 ? Math.floor((100 * this.next) / this.steps) : 0;
      return translate('FeinwerkDeleteVisitsFilter_RecalculateRunning', formatPercent(percent));
    },
    skippedText(): string {
      const months = monthsText(this.skipped);
      return this.severalSites
        ? translate('FeinwerkDeleteVisitsFilter_RecalculateSkippedSome', months)
        : translate('FeinwerkDeleteVisitsFilter_RecalculateSkipped', months);
    },
    doneText(): string {
      if (this.days) {
        return [
          translate('FeinwerkDeleteVisitsFilter_RecalculateDone', formatCount(this.days)),
          reportsText(this.reportsByCronOnly),
          this.skipped.length ? this.skippedText : '',
        ].filter((text) => text !== '').join(' ');
      }
      return this.skipped.length
        ? this.skippedText
        : translate('FeinwerkDeleteVisitsFilter_RecalculateNothing');
    },
  },
  methods: {
    /** Many websites and years take several requests; each one continues where the last stopped. */
    async recalculate(): Promise<void> {
      this.running = true;
      this.next = 0;
      this.steps = 0;
      this.days = null;
      this.error = null;
      let days = 0;
      const skipped = new Set<string>();
      try {
        let done = false;
        while (!done) {
          // eslint-disable-next-line no-await-in-loop
          const result = await recalculateReports(this.idJob, this.next);
          days += result.days;
          result.skipped_months.forEach((month) => skipped.add(month));
          this.next = result.next;
          this.steps = result.steps;
          done = result.done;
        }
        this.skipped = Array.from(skipped).sort();
        this.days = days;
      } catch (e) {
        this.error = errorMessage(e);
      } finally {
        this.running = false;
      }
    },
  },
});
</script>
