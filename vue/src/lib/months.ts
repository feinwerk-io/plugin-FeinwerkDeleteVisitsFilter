/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** The month after a month (YYYY-MM). */
function next(month: string): string {
  const [year, number] = month.split('-').map(Number);
  return number === 12 ? `${year + 1}-01` : `${year}-${String(number + 1).padStart(2, '0')}`;
}

/** Consecutive months (YYYY-MM, ascending) as pairs of the first and the last one. */
export function monthRuns(months: string[]): [string, string][] {
  const runs: [string, string][] = [];
  months.forEach((month) => {
    const last = runs[runs.length - 1];
    if (last && next(last[1]) === month) {
      last[1] = month;
    } else {
      runs.push([month, month]);
    }
  });
  return runs;
}
