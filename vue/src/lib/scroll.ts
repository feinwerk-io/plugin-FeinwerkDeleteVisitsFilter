/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** A phone's width, as in the stylesheets. */
export function isNarrow(): boolean {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(max-width: 600px)').matches;
}

/** Whether the user asked the system for less motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Brings the matches into view after a check: what the notes above them say belongs before the
 * delete button, which is pinned to the bottom of the screen. They stay where they are when their
 * heading is in the upper half already.
 */
export function scrollToMatches(root: ParentNode = document): boolean {
  const block = root.querySelector('.fwdvf-preview');
  if (!block) {
    return false;
  }
  const { top } = block.getBoundingClientRect();
  if (top < 0 || top > window.innerHeight / 2) {
    block.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }
  return true;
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
