import { isRejectedWithValue, type Middleware } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { snackHelper } from '../../helpers';
import type { TApiResponse } from '../../types';

/**
 * Type predicate to narrow an unknown error to `FetchBaseQueryError`
 */
export const isFetchBaseQueryError = (error: unknown ): error is FetchBaseQueryError => {
  return typeof error === 'object' && error != null && 'status' in error
}


/**
 * Redux middleware that detects RTK Query errors and shows user-facing snackbars.
 *
 * This middleware checks incoming actions for RTK Query rejection payloads produced by
 * createApi (using isRejectedWithValue and isFetchBaseQueryError). When an error payload
 * is detected it extracts the HTTP/fetch status and the API response shape
 * (assumed as TApiResponse<unknown>) and triggers a global snackbar via snackHelper:
 *
 * - If the API response contains a code and a message, the message is shown as an error.
 * - If the status indicates a FETCH_ERROR (network-level failure) and no structured
 *   error message is available, a generic "Network error. Check your connection." message
 *   is shown.
 *
 * The middleware always forwards the action to the next middleware/reducer by returning
 * next(action).
 */
const rtkQueryErrorLogger: Middleware = () => (next) => (action) => {
  if (!isRejectedWithValue(action) || !isFetchBaseQueryError(action.payload)) { return next(action); }
  const status = action.payload.status;
  const errorData = action.payload.data as TApiResponse<unknown>;

  const errorMessage = errorData?.message || 'Something went wrong. Please try again later.';
  const errorCode = errorData?.code;

  if (errorCode && errorMessage) {
    snackHelper.triggerGlobalSnackbar(errorMessage, 'error');
  } else if (status === 'FETCH_ERROR') {
    snackHelper.triggerGlobalSnackbar('Network error. Check your connection.', 'error');
  }

  return next(action);
};

export default rtkQueryErrorLogger;