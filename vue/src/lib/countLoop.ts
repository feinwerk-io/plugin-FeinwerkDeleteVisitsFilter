/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { isApiAnswer } from './errors';

/** What every answer of a count in steps says (API method previewDeletionInSteps). */
export interface CountStep {
  done: boolean;
  /** Handed back unchanged, the server goes on from there. */
  next: string;
}

/** Pauses before a step without an answer is asked for again. */
export const RETRY_AFTER_MS = [1000, 4000];

function pause(ms: number): Promise<void> {
  return new Promise((resolve) => { setTimeout(resolve, ms); });
}

/**
 * Asks for the steps of a count one after the other and returns the last answer; null when it is no
 * longer wanted. A step that got no answer (connection, web server) is asked for again: it changes
 * nothing on the server, and a count of many minutes would be lost with it. The first one is not:
 * then nothing is lost, and the user learns at once that something is wrong.
 */
export async function countInSteps<T extends CountStep>(
  ask: (next: string) => Promise<T>,
  wanted: () => boolean,
  onProgress: (step: T) => void,
  wait: (ms: number) => Promise<void> = pause,
): Promise<T | null> {
  let next = '';
  let failures = 0;
  for (;;) {
    try {
      // one step needs the answer of the one before
      // eslint-disable-next-line no-await-in-loop
      const step = await ask(next);
      if (!wanted()) {
        return null;
      }
      if (step.done) {
        return step;
      }
      failures = 0;
      next = step.next;
      onProgress(step);
    } catch (e) {
      if (!wanted()) {
        return null;
      }
      if (next === '' || isApiAnswer(e) || failures >= RETRY_AFTER_MS.length) {
        throw e;
      }
      // eslint-disable-next-line no-await-in-loop
      await wait(RETRY_AFTER_MS[failures]);
      failures += 1;
      if (!wanted()) {
        return null;
      }
    }
  }
}
