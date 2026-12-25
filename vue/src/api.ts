/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { AjaxHelper, Matomo, translate } from 'CoreHome';
import { isApiAnswer } from './lib/errors';
import { jobsParams, sendRequest, storedSegmentsParams } from './lib/requests';
import { StoredSegment } from './lib/segment';
import {
  Job, PreviewStep, ProcessResult, Recalculation,
} from './types';

// abortable: false – a hash change (tab switch, visitor profile) must not cancel a request: Matomo
// never settles aborted requests. createErrorNotification: false – the page shows errors itself.
const OPTIONS = { abortable: false, createErrorNotification: false };

function call<R>(method: string, postParams: QueryParameters = {}): Promise<R> {
  return sendRequest<R>(new AjaxHelper(), `FeinwerkDeleteVisitsFilter.${method}`, postParams);
}

// Matomo's API HTML-escapes exception messages; callers escape again where needed (Vue
// interpolation, NotificationsStore), so decode here to avoid double escaping. AjaxHelper's fixed
// English transport failure texts are replaced by a translated one.
export function errorMessage(error: unknown): string {
  return isApiAnswer(error)
    ? Matomo.helper.htmlDecode(error.message)
    : translate('FeinwerkDeleteVisitsFilter_RequestFailed');
}

// Without an answer nobody knows whether the server still made the job.
export function startErrorMessage(error: unknown): string {
  return isApiAnswer(error)
    ? errorMessage(error)
    : translate('FeinwerkDeleteVisitsFilter_StartWithoutAnswer');
}

export function previewStep(
  idSites: string,
  segment: string,
  dateFrom: string,
  dateTo: string,
  fast: boolean,
  next: string,
): Promise<PreviewStep> {
  return call<PreviewStep>('previewDeletionInSteps', {
    idSites, segment, dateFrom, dateTo, sampleSize: 20, fast: fast ? 1 : 0, next,
  });
}

export function createJob(
  idSites: string,
  segment: string,
  dateFrom: string,
  dateTo: string,
  batchSize: string,
  startedUpTo: string,
  countedVisits: number,
): Promise<{ idjob: number }> {
  return call<{ idjob: number }>('createJob', {
    idSites, segment, dateFrom, dateTo, batchSize, source: 'ui', startedUpTo, countedVisits,
  });
}

export function processJobs(): Promise<ProcessResult> {
  return call<ProcessResult>('processJobs');
}

export function getJob(idJob: number): Promise<Job> {
  return call<Job>('getJob', { idJob });
}

export function getJobs(
  offset: number,
  limit: number,
  status: string,
  source: string,
): Promise<Job[]> {
  return call<Job[]>('getJobs', jobsParams(offset, limit, status, source));
}

export function cancelJob(idJob: number): Promise<Job> {
  return call<Job>('cancelJob', { idJob });
}

export function retryJob(idJob: number): Promise<Job> {
  return call<Job>('retryJob', { idJob });
}

export function recalculateReports(idJob: number, step: number): Promise<Recalculation> {
  return call<Recalculation>('recalculateReports', { idJob, step });
}

export function storedSegments(idSite: number): Promise<StoredSegment[]> {
  return AjaxHelper.post<StoredSegment[]>(
    { method: 'SegmentEditor.getAll' },
    storedSegmentsParams(idSite),
    OPTIONS,
  );
}
