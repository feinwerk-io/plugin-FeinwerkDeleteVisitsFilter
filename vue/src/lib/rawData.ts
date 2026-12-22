/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { RawDataLimit } from '../types';

/** Whether reports up to this day can change: those of days before the first raw data stay. */
export function reachesRawData(firstDay: string | null, to: string): boolean {
  return firstDay === null || to >= firstDay;
}

/**
 * What Matomo's deletion of old raw data means for a date range (YYYY-MM-DD). `month`: the unique
 * visitors of its month can come out too low; `earlier`: reports of days before it stay as they
 * are.
 */
export function rawDataEffects(
  limit: RawDataLimit | null,
  from: string,
  to: string,
): { month: boolean; earlier: boolean } {
  return {
    month: limit !== null && reachesRawData(limit.first_day, to),
    earlier: limit !== null && from < limit.first_day,
  };
}
