/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { reactive } from 'vue';
import {
  cancelJob, errorMessage, getJob, processJobs,
} from '../api';
import { JobsLoop } from '../lib/jobsLoop';
import { withoutResult, withResult } from '../lib/results';
import { Job } from '../types';

export interface JobResultsState {
  list: Job[];
}

/**
 * Finished deletions stay where the user started them, as one line each with "Show in History"
 * and "Dismiss", until the user hides them or reloads the page.
 */
export const JobResults = {
  state: reactive<JobResultsState>({ list: [] }),
  add(job: Job): void {
    this.state.list = withResult(this.state.list, job);
  },
  dismiss(idJob: number): void {
    this.state.list = withoutResult(this.state.list, idJob);
  },
};

export default new JobsLoop({
  processJobs,
  getJob,
  cancelJob,
  finished: (job) => JobResults.add(job),
  describeError: errorMessage,
  wait: (ms) => new Promise((resolve) => {
    setTimeout(resolve, ms);
  }),
  now: () => Date.now(),
});
