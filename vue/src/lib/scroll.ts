/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** Whether the user asked the system for less motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Brings the running deletions into view after a start, where its progress and its result
 * appear (at once instead of smoothly for users who asked for less motion).
 */
export function scrollToRunning(root: ParentNode = document): boolean {
  const block = root.querySelector('.fwdvf-running');
  if (!block) {
    return false;
  }
  block.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  return true;
}
