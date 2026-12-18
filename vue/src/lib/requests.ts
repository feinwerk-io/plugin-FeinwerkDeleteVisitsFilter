/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

// Over HTTP, Matomo cuts a plain list to [General] API_datatable_default_limit (100 by default)
// when the request has no filter_limit; -1 returns all of it.
const ALL_ROWS = -1;

export function jobsParams(offset: number, limit: number, status: string, source: string) {
  return {
    offset, limit, status, source, filter_limit: ALL_ROWS,
  };
}

export function storedSegmentsParams(idSite: number) {
  return { idSite, filter_limit: ALL_ROWS };
}
