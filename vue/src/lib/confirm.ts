/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

export function requiresTypedConfirmation(total: number, threshold: number): boolean {
  return total >= threshold;
}

/**
 * Accepts the number as the page shows it in any language: digit groups of three or two (the
 * Indian grouping 12,34,567) separated by a dot, comma, space (also no-break and narrow no-break)
 * or typographic apostrophe.
 */
export function typedCountMatches(input: string, total: number): boolean {
  const digits = input.trim().replace(/(\d)[\s.',’](?=\d{2,3}(\D|$))/g, '$1');
  return /^\d+$/.test(digits) && parseInt(digits, 10) === total;
}
