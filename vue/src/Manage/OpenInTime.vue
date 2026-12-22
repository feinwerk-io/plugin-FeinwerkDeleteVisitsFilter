<template>
  <!-- No line breaks around the command: a comma or semicolon can follow it directly. -->
  <span>{{ parts[0] }}<code
    v-if="parts.length > 1"
    class="fwdvf-code fwdvf-nowrap"
  >./console core:archive</code>{{ parts[1] }}</span>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { formatCount } from '../labels';
import { OpenReports } from '../types';

/** Stands for the command in the translated sentence. */
const COMMAND_MARK = '\u0001';

/** Changed reports have to be opened before Matomo deletes their raw data, else they are empty. */
export default defineComponent({
  props: {
    openReports: { type: Object as PropType<OpenReports>, required: true },
  },
  computed: {
    parts(): string[] {
      const days = formatCount(this.openReports.days);
      return this.openReports.cron
        ? [translate('FeinwerkDeleteVisitsFilter_OpenInTimeCron', days)]
        : translate('FeinwerkDeleteVisitsFilter_OpenInTime', days, COMMAND_MARK).split(COMMAND_MARK);
    },
  },
});
</script>
