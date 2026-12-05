import type { ApiError, ApiErrorCode } from "@nitro-ui-pexel/shared";

export const STATUS_BY_CODE: Record<ApiErrorCode, number> = {
	bad_request: 400,
	not_found: 404,
	method_not_allowed: 405,
	rate_limited: 429,
	upstream_error: 502,
	internal_error: 500,
};

/** Error that maps to an `ApiError` JSON response. Throw it from handlers. */
export class HttpError extends Error {
	readonly code: ApiErrorCode;

	constructor(code: ApiErrorCode, message: string) {
		super(message);
		this.name = "HttpError";
		this.code = code;
	}

	get status(): number {
		return STATUS_BY_CODE[this.code];
	}
}

export function json(data: unknown, init?: ResponseInit): Response {
	const headers = new Headers(init?.headers);
	headers.set("Content-Type", "application/json; charset=utf-8");
	return new Response(JSON.stringify(data), { ...init, headers });
}

export function errorResponse(error: unknown): Response {
	if (error instanceof HttpError) {
		const body: ApiError = { error: { code: error.code, message: error.message } };
		const headers = error.code === "method_not_allowed" ? { Allow: "GET" } : undefined;
		return json(body, { status: error.status, headers });
	}
	console.error("Unhandled error", error);
	const body: ApiError = { error: { code: "internal_error", message: "Internal server error" } };
	return json(body, { status: 500 });
}
