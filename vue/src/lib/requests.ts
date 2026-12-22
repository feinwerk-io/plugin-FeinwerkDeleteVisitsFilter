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
}

/**
 * An API request whose parameters are all in the body: the length of a segment is not limited by
 * the URL then. AjaxHelper.post() is not used for it: before Matomo 5.9 it adds an empty segment to
 * the URL, and Matomo prefers that one to the segment in the body. Rejects with the API's message;
 * a request without an API answer rejects with something that is no Error.
 */
export function sendRequest<R>(
  helper: RequestHelper,
  method: string,
  postParams: Record<string, unknown>,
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
  return helper.send().then((answer) => {
    const { result, message } = (answer || {}) as { result?: string; message?: string };
    if (result === 'error') {
      throw new Error(message || '');
    }
    return answer as R;
  });
}
