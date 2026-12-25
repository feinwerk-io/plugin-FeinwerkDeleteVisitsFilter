/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

export type JobStatus = 'queued' | 'running' | 'held' | 'done' | 'cancelled' | 'failed';
export type JobSource = 'ui' | 'api' | 'console' | 'rule' | 'visitorlog';

export interface JobMessage {
  key: string;
  params: (string | number)[];
}

/** As returned by Job::toApiArray(). */
export interface Job {
  idjob: number;
  status: JobStatus;
  source: JobSource;
  idrule: number | null;
  idsites: number[];
  segment: string;
  date_from: string;
  date_to: string;
  batch_size: number;
  max_visits: number | null;
  estimated_visits: number | null;
  deleted_visits: number;
  /** PHP sends [] for an empty map – read it through normalizeRows(). */
  deleted_rows: unknown;
  batches: number;
  invalidated_dates: number;
  /** Index (from 0) of the website currently processed. */
  site_index: number;
  sites_total: number;
  messages: JobMessage[];
  error: string | null;
  created_by: string | null;
  created_at: string;
  /** Visits that started later are kept (UTC). */
  started_up_to: string;
  /** Reports with a segment may still show the deleted visits (deletions of earlier versions). */
  may_need_recalculation: boolean;
  started_at: string | null;
  finished_at: string | null;
  heartbeat_at: string | null;
}

export interface ProcessResult {
  busy: boolean;
  jobs: Job[];
}

export interface PreviewSite {
  idsite: number;
  name: string;
  count: number;
  /** All visits of these days, matching or not. */
  visits_total: number;
}

export interface SampleVisit {
  idsite: number;
  idvisit: number;
  visitor_id: string;
  /** Last action in the website's timezone. */
  time: string;
  ip: string;
  referrer_type: number;
  referrer_name: string;
  browser: string;
  browser_name: string;
  os: string;
  os_name: string;
  device_type: number | null;
  actions: number;
  entry_url: string;
}

export interface RawDataLimit {
  /** Matomo keeps raw data for this many days. */
  days: number;
  first_day: string;
  month: string;
}

export interface Preview {
  /** Time of the check (UTC): only visits that started up to it are counted and deleted. */
  checked_at: string;
  /** A fast copy of the raw data answered: checked_at is the time of that copy. */
  fast: boolean;
  total: number;
  visits_total: number;
  action_level: boolean;
  /** Bytes Matomo cuts off stored IP addresses; 0 without a condition on them. */
  ip_mask_bytes: number;
  /** Where Matomo deletes raw data: reports before first_day stay, its month is partly gone. */
  raw_data_limit: RawDataLimit | null;
  sites: PreviewSite[];
  sample: SampleVisit[];
}

/** An answer of a check in steps; the last one has the matches, or says why there are none. */
export interface PreviewStep extends Partial<Preview> {
  done: boolean;
  next: string;
  /** How much of the days is counted, 0 to 100. */
  percent: number;
  /** Why the fast copy could not answer: nothing was counted then. */
  refused: string | null;
}

export interface Recalculation {
  idjob: number;
  done: boolean;
  next: number;
  steps: number;
  days: number;
  /** Months (YYYY-MM) that stay as they are: Matomo no longer has all of their raw data. */
  skipped_months: string[];
}

/** Changed reports have to be opened before Matomo deletes their raw data. */
export interface OpenReports {
  /** Matomo keeps raw data for this many days. */
  days: number;
  /** A cron job runs: only reports with segments processed in real time have to be opened. */
  cron: boolean;
}

export interface JobTemplate {
  idJob: number;
  idSites: number[];
  segment: string;
  dateFrom: string;
  dateTo: string;
}
