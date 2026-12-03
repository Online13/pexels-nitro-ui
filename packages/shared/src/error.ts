export type ApiErrorCode =
  /** Invalid or missing request parameters (400). */
  | "bad_request"
  /** Resource does not exist (404). */
  | "not_found"
  /** HTTP method not supported, only GET is (405). */
  | "method_not_allowed"
  /** Pexels rate limit reached (429). */
  | "rate_limited"
  /** Pexels failed or returned an unexpected response (502). */
  | "upstream_error"
  /** Server misconfiguration or bug (500). */
  | "internal_error";

export type ApiError = {
  error: {
    code: ApiErrorCode;
    message: string;
  };
};
