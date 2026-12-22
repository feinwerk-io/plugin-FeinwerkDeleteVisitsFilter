/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** Whole percent; `below` marks a share under 1 percent. */
export interface Share {
  percent: number;
  below: boolean;
}

/** Never 0 for a match and never 100 while a visit does not match. */
export function shareOf(count: number, all: number): Share {
  if (count <= 0 || all <= 0) {
    return { percent: 0, below: false };
  }
  if (count >= all) {
    return { percent: 100, below: false };
  }
  const percent = Math.round((100 * count) / all);
  return percent < 1
    ? { percent: 1, below: true }
    : { percent: Math.min(99, percent), below: false };
}

/** Websites on which the segment matches at least half of all visits: it may be too wide. */
export function wideSites<T extends { count: number; visits_total: number }>(sites: T[]): T[] {
  return sites.filter((site) => site.count > 0 && site.count * 2 >= site.visits_total);
}

/** Whether the segment matches every visit of these websites. */
export function coversAll(sites: { count: number; visits_total: number }[]): boolean {
  return sites.length > 0 && sites.every((site) => site.count >= site.visits_total);
}

/** An example of a stored address after Matomo cut off this many bytes, and what it stands for. */
export function maskedAddress(bytes: number): { example: string; addresses: number } {
  const kept = [198, 51, 100, 7].map((part, index) => (index < 4 - bytes ? part : 0));
  return { example: kept.join('.'), addresses: 256 ** bytes };
}
