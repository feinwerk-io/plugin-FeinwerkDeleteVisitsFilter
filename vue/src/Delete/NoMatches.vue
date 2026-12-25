<template>
  <div class="fwdvf-preview fwdvf-nomatch">
    <Alert severity="info">
      <p><strong>{{ title }}</strong></p>
      <p v-if="preview.fast">{{ quickCountText(preview) }}</p>
      <p v-if="rawDataText">{{ rawDataText }}</p>
      <p v-if="ipText">{{ ipText }}</p>
      <button
        v-if="shortened && shortened.segment"
        type="button"
        class="btn btn-outline"
        :disabled="checking"
        @click="$emit('check-with', shortened.segment)"
      >
        {{ checkLabel }}
      </button>
      <button
        v-if="preview.fast"
        type="button"
        class="btn btn-outline"
        :disabled="checking"
        @click="$emit('count-exactly')"
      >
        {{ translate('FeinwerkDeleteVisitsFilter_CountExactly') }}
      </button>
    </Alert>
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
import { Alert, translate } from 'CoreHome';
import { formatCount, quickCountText } from '../labels';
import { rawDataEffects } from '../lib/rawData';
import { maskedAddress } from '../lib/share';
import { namesIpv4, ShortenedIps, shortenIps } from '../lib/shortenedIps';
import { Preview } from '../types';

/** One answer when nothing matches: why, as far as the page knows, and the way out. */
export default defineComponent({
  props: {
    preview: { type: Object as PropType<Preview>, required: true },
    dateFrom: { type: String, required: true },
    dateTo: { type: String, required: true },
    segment: { type: String, required: true },
    checking: { type: Boolean, required: true },
  },
  emits: ['check-with', 'count-exactly'],
  components: { Alert },
  computed: {
    title(): string {
      return this.preview.visits_total > 0
        ? translate('FeinwerkDeleteVisitsFilter_NoMatchAmong', formatCount(this.preview.visits_total))
        : translate('FeinwerkDeleteVisitsFilter_NoVisitsInPeriod');
    },
    /** The visits of days before the first raw data are gone, their reports still show them. */
    rawDataText(): string {
      const limit = this.preview.raw_data_limit;
      if (!limit || !rawDataEffects(limit, this.dateFrom, this.dateTo).earlier) {
        return '';
      }
      return [
        translate('FeinwerkDeleteVisitsFilter_RawDataDeleted', formatCount(limit.days)),
        translate('FeinwerkDeleteVisitsFilter_RawDataEarlier', limit.first_day),
      ].join(' ');
    },
    /** How many bytes Matomo cuts off, where that can be the reason; else 0. */
    maskBytes(): number {
      return this.preview.visits_total > 0 ? this.preview.ip_mask_bytes : 0;
    },
    shortened(): ShortenedIps | null {
      return this.maskBytes > 0 && this.maskBytes < 4
        ? shortenIps(this.segment, this.maskBytes)
        : null;
    },
    ipText(): string {
      if (this.maskBytes > 3) {
        return translate('FeinwerkDeleteVisitsFilter_MaskedIpsAll');
      }
      if (this.shortened) {
        return translate(
          'FeinwerkDeleteVisitsFilter_MaskedIpStored',
          this.shortened.from,
          this.shortened.to,
          formatCount(maskedAddress(this.maskBytes).addresses),
        );
      }
      return this.maskBytes > 0 && !namesIpv4(this.segment)
        ? translate(
          'FeinwerkDeleteVisitsFilter_MaskedIpsNoMatch',
          maskedAddress(this.maskBytes).example,
        )
        : '';
    },
    checkLabel(): string {
      return this.shortened && this.shortened.single
        ? translate('FeinwerkDeleteVisitsFilter_MaskedIpCheck', this.shortened.to)
        : translate('FeinwerkDeleteVisitsFilter_MaskedIpsCheck');
    },
  },
  methods: { quickCountText },
});
</script>
