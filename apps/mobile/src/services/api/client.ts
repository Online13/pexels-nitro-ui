import type { ApiError, ApiErrorCode } from "@nitro-ui-pexel/shared";
import { API_BASE_URL } from "./config";

export type ApiRequestErrorCode = ApiErrorCode | "network_error";

export class ApiRequestError extends Error {
  readonly code: ApiRequestErrorCode;
  readonly status: number | null;

  constructor(code: ApiRequestErrorCode, message: string, status: number | null = null) {
    super(message);
    this.name = "ApiRequestError";
    this.code = code;
    this.status = status;
  }
}

export type QueryParams = Record<string, string | number | undefined>;

export const apiClient = {
  async get<T>(path: string, query: QueryParams = {}): Promise<T> {
    const url = new URL(path, API_BASE_URL);
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }

    let response;
    try {
      response = await fetch(url, { headers: { Accept: "application/json" } });
    } catch {
      throw new ApiRequestError("network_error", "Could not reach the server. Check your connection.");
    }

    const body: unknown = await response.json().catch(() => undefined);
    if (response.ok && body !== undefined) return body as T;
    if (isApiError(body)) {
      throw new ApiRequestError(body.error.code, body.error.message, response.status);
    }
    throw new ApiRequestError(
      "internal_error",
      `Unexpected response from the server (${response.status}).`,
      response.status,
    );
  },
};

function isApiError(body: unknown): body is ApiError {
  if (typeof body !== "object" || body === null || !("error" in body)) return false;
  const { error } = body;
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string" &&
    "message" in error &&
    typeof error.message === "string"
  );
}
