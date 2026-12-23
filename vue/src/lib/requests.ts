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

/** The parts of Matomo's AjaxHelper that sendRequest() uses. */
export interface RequestHelper {
  abortable?: boolean;
  setFormat(format: string): void;
  addParams(params: Record<string, unknown>, type: string): void;
  useCallbackInCaseOfError(): void;
  setErrorCallback(callback: null): void;
  send(): Promise<unknown>;
  /** The request itself, there once send() was called. */
  requestHandle?: { fail(callback: (xhr: { status: number }) => void): unknown } | null;
}

/**
 * A request that lost its connection is given up after this pause: when the user leaves the page,
 * the browser ends its requests the same way, and the page is gone before an error could flash up.
 */
export const LOST_AFTER_MS = 1000;

/**
 * An API request whose parameters are all in the body: the length of a segment is not limited by
 * the URL then. AjaxHelper.post() is not used for it: before Matomo 5.9 it adds an empty segment to
 * the URL, and Matomo prefers that one to the segment in the body. Rejects with the API's message;
 * a request without an API answer rejects with something that is no Error. That includes a lost
 * connection (status 0), on which send() itself would stay silent for good.
 */
export function sendRequest<R>(
  helper: RequestHelper,
  method: string,
  postParams: Record<string, unknown>,
  lostAfterMs = LOST_AFTER_MS,
): Promise<R> {
  helper.setFormat('json');
  helper.addParams({ module: 'API', format: 'json', method }, 'get');
  helper.addParams(postParams, 'post');
  // the page shows errors itself
  helper.useCallbackInCaseOfError();
  helper.setErrorCallback(null);
  // a hash change (tab switch, visitor profile) must not cancel it: Matomo never settles those
  // eslint-disable-next-line no-param-reassign
  helper.abortable = false;
  const sent = helper.send();
  const lost = new Promise<never>((resolve, reject) => {
    if (helper.requestHandle) {
      helper.requestHandle.fail((xhr) => {
        if (xhr.status === 0) {
          setTimeout(() => reject(xhr), lostAfterMs);
        }
      });
    }
  });
  return Promise.race([sent, lost]).then((answer) => {
    const { result, message } = (answer || {}) as { result?: string; message?: string };
    if (result === 'error') {
      throw new Error(message || '');
    }
    return answer as R;
  });
}
