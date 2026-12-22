/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { Job } from '../types';

/** The most recently finished deletions the page shows a result line for. */
export const MAX_RESULTS = 3;

export type ResultSeverity = 'success' | 'danger' | 'info';

/** The list with this finished job first (replacing an older line of it), at most `max` lines. */
export function withResult(list: Job[], job: Job, max: number = MAX_RESULTS): Job[] {
  return [job].concat(list.filter((known) => known.idjob !== job.idjob)).slice(0, max);
}

/** The list with a newer state of this job in its line; a line that was hidden stays hidden. */
export function withNewerResult(list: Job[], job: Job): Job[] {
  return list.map((known) => (known.idjob === job.idjob ? job : known));
}

export function withoutResult(list: Job[], idJob: number): Job[] {
  return list.filter((known) => known.idjob !== idJob);
}

/** Done is a success, failed an error; a stopped deletion is only information. */
export function resultSeverity(job: Job): ResultSeverity {
  if (job.status === 'done') {
    return 'success';
  }
  return job.status === 'failed' ? 'danger' : 'info';
}
