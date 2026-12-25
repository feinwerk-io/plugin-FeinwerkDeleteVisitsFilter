<template>
  <div class="fwdvf-preview">
    <!-- One website: its count is in the heading, so it needs no table of one row. -->
    <div class="fwdvf-preview-head">
      <h3>{{ matchesText(preview.total, preview.visits_total) }}</h3>
      <a
        v-if="!multipleSites"
        :href="logUrl(preview.sites[0].idsite)"
        target="_blank"
        rel="noreferrer noopener"
      >
        {{ translate('FeinwerkDeleteVisitsFilter_ViewInVisitorLog') }}
      </a>
    </div>
    <p v-if="preview.fast" class="fwdvf-hint">
      {{ quickCountText(preview) }} {{ translate('FeinwerkDeleteVisitsFilter_PreviewExactLater') }}
    </p>
    <Alert v-if="preview.action_level" severity="info">
      {{ translate('FeinwerkDeleteVisitsFilter_ActionLevelHint') }}
    </Alert>
    <Alert v-if="warnings.length" severity="warning">
      <p v-for="text in warnings" :key="text" class="fwdvf-warning">{{ text }}</p>
    </Alert>
    <table v-if="multipleSites" class="entityTable dataTable fwdvf-table fwdvf-matches">
      <thead>
        <tr>
          <th>{{ translate('FeinwerkDeleteVisitsFilter_PreviewWebsite') }}</th>
          <th class="fwdvf-num">{{ translate('FeinwerkDeleteVisitsFilter_PreviewVisits') }}</th>
          <th />
        </tr>
      </thead>
      <tbody>
        <tr v-for="site in preview.sites" :key="site.idsite">
          <td>{{ site.name }} <span class="fwdvf-muted">({{ site.idsite }})</span></td>
          <td class="fwdvf-num">{{ shareText(site.count, site.visits_total) }}</td>
          <td>
            <a
              v-if="site.count > 0"
              :href="logUrl(site.idsite)"
              target="_blank"
              rel="noreferrer noopener"
            >
              {{ translate('FeinwerkDeleteVisitsFilter_ViewInVisitorLog') }}
            </a>
          </td>
        </tr>
      </tbody>
      <!-- Cells, not headers: Matomo pads header cells differently, -->
      <!-- so a total in header cells would not line up with the counts. -->
      <tfoot>
        <tr class="fwdvf-total">
          <td>{{ translate('FeinwerkDeleteVisitsFilter_PreviewSum') }}</td>
          <td class="fwdvf-num">{{ shareText(preview.total, preview.visits_total) }}</td>
          <td />
        </tr>
      </tfoot>
    </table>
    <p v-if="reportsNote" class="fwdvf-hint">{{ reportsNote }}</p>
    <template v-if="preview.sample.length">
      <h4>{{ translate('FeinwerkDeleteVisitsFilter_SampleTitle') }}</h4>
      <div class="fwdvf-table-scroll">
        <table class="entityTable dataTable fwdvf-table fwdvf-sample">
          <thead>
            <tr>
              <th>{{ translate('FeinwerkDeleteVisitsFilter_SampleTime') }}</th>
              <th v-if="multipleSites">
                {{ translate('FeinwerkDeleteVisitsFilter_SampleWebsite') }}
              </th>
              <th>{{ translate('FeinwerkDeleteVisitsFilter_SampleIp') }}</th>
              <th>{{ translate('FeinwerkDeleteVisitsFilter_SampleDevice') }}</th>
              <th class="fwdvf-num">{{ translate('FeinwerkDeleteVisitsFilter_SampleActions') }}</th>
              <th>{{ translate('FeinwerkDeleteVisitsFilter_SampleEntry') }}</th>
              <th>{{ translate('FeinwerkDeleteVisitsFilter_SampleReferrer') }}</th>
              <th v-if="profileEnabled" />
            </tr>
          </thead>
          <tbody>
            <tr v-for="visit in preview.sample" :key="`${visit.idsite}-${visit.idvisit}`">
              <td class="fwdvf-nowrap">{{ visit.time }}</td>
              <td v-if="multipleSites">{{ siteName(visit.idsite) }}</td>
              <td>{{ visit.ip }}</td>
              <td :title="`${visit.browser} / ${visit.os}`">
                {{ visit.browser_name || visit.browser }} / {{ visit.os_name || visit.os }}
              </td>
              <td class="fwdvf-num">{{ visit.actions }}</td>
              <td class="fwdvf-url" :title="visit.entry_url">{{ visit.entry_url }}</td>
              <td>{{ visit.referrer_name || '-' }}</td>
              <td v-if="profileEnabled" class="fwdvf-profile">
                <!-- eslint-disable-next-line vuejs-accessibility/click-events-have-key-events -->
                <a href="" @click.prevent="showProfile(visit)">
                  {{ translate('FeinwerkDeleteVisitsFilter_SampleProfile') }}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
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
import { Alert, Matomo, translate } from 'CoreHome';
import {
  formatCount, maskedIpText, matchesText, quickCountText, shareText, wideText,
} from '../labels';
import { rawDataEffects } from '../lib/rawData';
import { visitorLogUrl } from '../lib/visitorLog';
import { Preview, SampleVisit } from '../types';

/** The matches of a segment, at least one (see NoMatches). */
export default defineComponent({
  props: {
    preview: { type: Object as PropType<Preview>, required: true },
    dateFrom: { type: String, required: true },
    dateTo: { type: String, required: true },
    segment: { type: String, required: true },
    reportsByCronOnly: { type: Boolean, required: true },
  },
  components: { Alert },
  computed: {
    profileEnabled(): boolean {
      return !!Matomo.visitorProfileEnabled;
    },
    multipleSites(): boolean {
      return this.preview.sites.length > 1;
    },
    /** What to know before deleting, in one box. */
    warnings(): string[] {
      return [
        wideText(this.preview.sites),
        maskedIpText(this.preview.ip_mask_bytes, this.segment),
        this.rawDataText,
      ].filter((text) => text !== '');
    },
    rawDataText(): string {
      const limit = this.preview.raw_data_limit;
      const { month, earlier } = rawDataEffects(limit, this.dateFrom, this.dateTo);
      if (!limit || (!month && !earlier)) {
        return '';
      }
      return [
        translate('FeinwerkDeleteVisitsFilter_RawDataDeleted', formatCount(limit.days)),
        month ? translate('FeinwerkDeleteVisitsFilter_RawDataMonth', limit.month) : '',
        earlier ? translate('FeinwerkDeleteVisitsFilter_RawDataEarlier', limit.first_day) : '',
      ].filter((text) => text !== '').join(' ');
    },
    /** Not for days whose reports keep their numbers anyway. */
    reportsNote(): string {
      const limit = this.preview.raw_data_limit;
      if (limit && this.dateTo < limit.first_day) {
        return '';
      }
      return this.reportsByCronOnly
        ? translate('FeinwerkDeleteVisitsFilter_PreviewReportsAfterArchiving')
        : translate('FeinwerkDeleteVisitsFilter_PreviewReportsWhenOpened');
    },
  },
  methods: {
    formatCount,
    matchesText,
    quickCountText,
    shareText,
    logUrl(idSite: number): string {
      return visitorLogUrl(idSite, this.dateFrom, this.dateTo, this.segment);
    },
    siteName(idSite: number): string {
      const site = this.preview.sites.find((candidate) => candidate.idsite === idSite);
      return site ? site.name : `#${idSite}`;
    },
    showProfile(visit: SampleVisit): void {
      Matomo.helper.showVisitorProfilePopup(visit.visitor_id, visit.idsite);
    },
  },
});
</script>
