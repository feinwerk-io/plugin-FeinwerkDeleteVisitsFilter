<template>
  <MatomoDialog
    :model-value="modelValue"
    :options="dialogOptions"
    @update:model-value="$emit('update:modelValue', $event)"
    @validation="confirm()"
  >
    <div class="ui-confirm fwdvf-dialog fwdvf-confirm">
      <h2 id="fwdvf-confirm-title" tabindex="-1">
        {{ translate('FeinwerkDeleteVisitsFilter_ConfirmTitle') }}
      </h2>
      <ul>
        <li class="fwdvf-confirm-visits">
          {{ translate('FeinwerkDeleteVisitsFilter_ConfirmVisits', shareText(total, visitsTotal)) }}
        </li>
        <li>{{ translate('FeinwerkDeleteVisitsFilter_ConfirmWebsites', sitesText) }}</li>
        <li>{{ translate('FeinwerkDeleteVisitsFilter_ConfirmDateRange', dateRangeText) }}</li>
        <li>
          {{ translate('FeinwerkDeleteVisitsFilter_ConfirmSegmentLabel') }}
          <code class="fwdvf-code fwdvf-confirm-segment">{{ segment }}</code>
        </li>
      </ul>
      <Alert v-if="warnings.length" severity="warning">
        <p v-for="text in warnings" :key="text" class="fwdvf-warning">{{ text }}</p>
      </Alert>
      <p>{{ translate('FeinwerkDeleteVisitsFilter_ConfirmIrreversible') }}</p>
      <p>{{ translate('FeinwerkDeleteVisitsFilter_ConfirmStartedBefore') }}</p>
      <div v-if="needsTyping" class="fwdvf-confirm-typing">
        <!-- Phones only: the list above is out of view while the number is typed. -->
        <p class="fwdvf-confirm-again" aria-hidden="true">
          {{ translate('FeinwerkDeleteVisitsFilter_ConfirmVisits', shareText(total, visitsTotal)) }}
          <br />{{ dateRangeText }}
        </p>
        <label for="fwdvf-confirm-count">
          {{ translate('FeinwerkDeleteVisitsFilter_ConfirmTypeCount', formattedTotal) }}
        </label>
        <input
          id="fwdvf-confirm-count"
          v-model="typed"
          type="text"
          inputmode="numeric"
          class="browser-default"
          autocomplete="off"
        />
        <p v-if="mismatch" class="fwdvf-error">
          {{ translate('FeinwerkDeleteVisitsFilter_ConfirmTypeMismatch') }}
        </p>
      </div>
      <!-- Matomo's order: the action first, Cancel last. Matomo 5.1 focuses the last -->
      <!-- footer link (no focusSelector before 5.2), later versions the one dialogOptions -->
      <!-- names: Cancel either way, so a held Enter cannot confirm. -->
      <!-- role names the MatomoDialog button (yes/no/validation), not an ARIA role. -->
      <!-- eslint-disable vuejs-accessibility/aria-role -->
      <input
        type="button"
        role="validation"
        :value="translate('FeinwerkDeleteVisitsFilter_DeleteNow')"
      />
      <input type="button" role="no" :value="translate('FeinwerkDeleteVisitsFilter_Cancel')" />
      <!-- eslint-enable vuejs-accessibility/aria-role -->
    </div>
  </MatomoDialog>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { defineComponent, PropType } from 'vue';
import { Alert, MatomoDialog } from 'CoreHome';
import { formatCount, shareText } from '../labels';
import { requiresTypedConfirmation, typedCountMatches } from '../lib/confirm';
import { isNarrow } from '../lib/scroll';

export interface ConfirmData {
  typed: string;
  mismatch: boolean;
  /** a phone: the dialog is higher than the screen */
  narrow: boolean;
}

export default defineComponent({
  props: {
    modelValue: { type: Boolean, required: true },
    total: { type: Number, required: true },
    visitsTotal: { type: Number, required: true },
    /** what the segment may match beside the intended visits */
    warnings: { type: Array as PropType<string[]>, required: true },
    threshold: { type: Number, required: true },
    sitesText: { type: String, required: true },
    dateRangeText: { type: String, required: true },
    segment: { type: String, required: true },
  },
  emits: ['update:modelValue', 'confirm'],
  components: { Alert, MatomoDialog },
  data(): ConfirmData {
    return { typed: '', mismatch: false, narrow: false };
  },
  computed: {
    needsTyping(): boolean {
      return requiresTypedConfirmation(this.total, this.threshold);
    },
    // Read when the dialog opens (Matomo 5.2 and later): focus the typed-count input, else the
    // cancel link, the last one in the footer. On a phone the input would scroll the facts out of
    // view, so the dialog starts at its title.
    dialogOptions(): { focusSelector: string } {
      if (!this.needsTyping) {
        return { focusSelector: '.modal.open .modal-footer a:last-child' };
      }
      return { focusSelector: this.narrow ? '#fwdvf-confirm-title' : '#fwdvf-confirm-count' };
    },
    formattedTotal(): string {
      return formatCount(this.total);
    },
  },
  watch: {
    modelValue(open: boolean): void {
      if (open) {
        this.typed = '';
        this.mismatch = false;
        this.narrow = isNarrow();
      }
    },
  },
  methods: {
    shareText,
    // role="validation" does not close the dialog by itself:
    // it stays open until the number matches.
    confirm(): void {
      if (!this.modelValue) {
        return;
      }
      if (this.needsTyping && !typedCountMatches(this.typed, this.total)) {
        this.mismatch = true;
        return;
      }
      this.$emit('update:modelValue', false);
      this.$emit('confirm');
    },
  },
});
</script>
