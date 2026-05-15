/**
 * Shared API response/request types.
 */

export interface ApiSuccess<T = void> {
  ok: true;
  data?: T;
}

export interface ApiError {
  ok: false;
  error: string;
  status?: number;
}

export type ApiResult<T = void> = ApiSuccess<T> | ApiError;

/** Contact form request body */
export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

/** Rate-limit metadata returned in headers */
export interface RateLimitMeta {
  limit: number;
  remaining: number;
  reset: number; // Unix timestamp seconds
}
