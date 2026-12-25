/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { NumberFormatter, translate } from 'CoreHome';
import {
  RANGE_FROM_MARK, RANGE_TO_MARK, RangePart, rangeParts,
} from './lib/dateRange';
import { formatLocalDateTime, parseUtc } from './lib/datetime';
import { monthRuns } from './lib/months';
import { rateDigits } from './lib/progress';
import {
  coversAll, maskedAddress, shareOf, wideSites,
} from './lib/share';
import { matchedShortIp, namesIpv4 } from './lib/shortenedIps';
import { SiteNames, summarizeSites } from './lib/sites';
import {
  JobMessage, JobSource, JobStatus, Preview, PreviewSite,
} from './types';

const STATUS_KEYS: Record<JobStatus, string> = {
  queued: 'FeinwerkDeleteVisitsFilter_StatusQueued',
  running: 'FeinwerkDeleteVisitsFilter_StatusRunning',
  held: 'FeinwerkDeleteVisitsFilter_StatusHeld',
  done: 'FeinwerkDeleteVisitsFilter_StatusDone',
  cancelled: 'FeinwerkDeleteVisitsFilter_StatusCancelled',
  failed: 'FeinwerkDeleteVisitsFilter_StatusFailed',
};

const SOURCE_KEYS: Record<JobSource, string> = {
  ui: 'FeinwerkDeleteVisitsFilter_SourceUi',
  api: 'FeinwerkDeleteVisitsFilter_SourceApi',
  console: 'FeinwerkDeleteVisitsFilter_SourceConsole',
  rule: 'FeinwerkDeleteVisitsFilter_SourceRule',
  visitorlog: 'FeinwerkDeleteVisitsFilter_SourceVisitorLog',
};

export function statusLabel(status: JobStatus): string {
  return STATUS_KEYS[status] ? translate(STATUS_KEYS[status]) : status;
}

export function sourceLabel(source: JobSource): string {
  return SOURCE_KEYS[source] ? translate(SOURCE_KEYS[source]) : source;
}

export function formatCount(value: number): string {
  return NumberFormatter.formatNumber(value, 0);
}

export function formatPercent(percent: number): string {
  return NumberFormatter.formatPercent(percent, 0);
}

/** How far a check is, and what it found so far. */
export function countingText(percent: number, found: number): string {
  return translate(
    'FeinwerkDeleteVisitsFilter_CountingProgress',
    formatPercent(percent),
    formatCount(found),
  );
}

function sharePercent(count: number, all: number): string {
  const { percent, below } = shareOf(count, all);
  const text = formatPercent(percent);
  return below ? `< ${text}` : text;
}

/** "400 of 12,300 (3%)" */
export function shareText(count: number, all: number): string {
  return translate(
    'FeinwerkDeleteVisitsFilter_ShareOf',
    formatCount(count),
    formatCount(all),
    sharePercent(count, all),
  );
}

/** "400 matching visits (3% of all visits)" */
export function matchesText(count: number, all: number): string {
  return count > 0
    ? translate(
      'FeinwerkDeleteVisitsFilter_PreviewTotalShare',
      formatCount(count),
      sharePercent(count, all),
    )
    : translate('FeinwerkDeleteVisitsFilter_PreviewTotal', formatCount(count));
}

/** When the reports show a deletion: at the next opening, or after the next archiving run. */
export function reportsText(byCronOnly: boolean): string {
  return byCronOnly
    ? translate('FeinwerkDeleteVisitsFilter_ReportsAfterArchiving')
    : translate('FeinwerkDeleteVisitsFilter_ReportsWhenOpened');
}

export function formatRate(perSecond: number): string {
  return NumberFormatter.formatNumber(perSecond, rateDigits(perSecond));
}

export function sitesText(ids: number[], names: SiteNames, allIds: number[]): string {
  const summary = summarizeSites(ids, names, allIds);
  if (summary.all) {
    return translate('FeinwerkDeleteVisitsFilter_SiteModeAll');
  }
  const text = summary.names.join(', ');
  return summary.more > 0
    ? `${text} ${translate('FeinwerkDeleteVisitsFilter_MoreWebsites', summary.more)}`
    : text;
}

/** The note that a segment may be too wide, with the websites it covers to at least a half. */
export function wideText(sites: PreviewSite[]): string {
  const wide = wideSites(sites);
  if (!wide.length) {
    return '';
  }
  const names: SiteNames = {};
  wide.forEach((site) => {
    names[site.idsite] = site.name;
  });
  const text = sitesText(wide.map((site) => site.idsite), names, []);
  return coversAll(wide)
    ? translate('FeinwerkDeleteVisitsFilter_WideSegmentAll', text)
    : translate('FeinwerkDeleteVisitsFilter_WideSegment', text);
}

/**
 * What a shortened IP address in the segment stands for; '' when Matomo keeps them whole, or when
 * the segment matches no visits of other addresses through it.
 */
export function maskedIpText(maskBytes: number, segment: string): string {
  if (!maskBytes) {
    return '';
  }
  if (maskBytes > 3) {
    return translate('FeinwerkDeleteVisitsFilter_MaskedIpsAll');
  }
  const { example, addresses } = maskedAddress(maskBytes);
  const address = namesIpv4(segment) ? matchedShortIp(segment, maskBytes) : example;
  return address
    ? translate('FeinwerkDeleteVisitsFilter_MaskedIps', address, formatCount(addresses))
    : '';
}

export function dateRangeText(from: string, to: string): string {
  return from === to ? from : translate('FeinwerkDeleteVisitsFilter_DateRangeValue', from, to);
}

/** Months as a list, consecutive ones as the first and the last one. */
export function monthsText(months: string[]): string {
  return monthRuns(months).map(([from, to]) => dateRangeText(from, to)).join(', ');
}

/** The date range in pieces, each date on one line (tables). */
export function dateRangeParts(from: string, to: string): RangePart[] {
  return rangeParts(
    translate('FeinwerkDeleteVisitsFilter_DateRangeValue', RANGE_FROM_MARK, RANGE_TO_MARK),
    from,
    to,
  );
}

/** "Y-m-d H:i:s" in UTC → local date and time of the browser ("2026-11-11 22:57"). */
export function formatUtc(datetime: string | null): string {
  if (!datetime) {
    return '-';
  }
  const ms = parseUtc(datetime);
  return Number.isNaN(ms) ? datetime : formatLocalDateTime(ms);
}

/** The time of a quick count; '' when Matomo's own tables were counted, just now. */
export function quickCountText(preview: Preview): string {
  return preview.fast
    ? translate('FeinwerkDeleteVisitsFilter_PreviewQuickCount', formatUtc(preview.checked_at))
    : '';
}

export function messageText(message: JobMessage): string {
  return translate(message.key, ...message.params.map((param) => `${param}`));
}
