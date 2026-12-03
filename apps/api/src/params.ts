import { PER_PAGE_DEFAULT, PER_PAGE_MAX } from "@nitro-ui-pexel/shared";
import { HttpError } from "./http";

export type Pagination = { page: number; perPage: number };

/**
 * Reads `page` and `perPage` from the query string.
 * Both must be positive integers; `perPage` is capped at `PER_PAGE_MAX`.
 */
export function parsePagination(searchParams: URLSearchParams): Pagination {
	const page = parsePositiveInt(searchParams, "page") ?? 1;
	const perPage = parsePositiveInt(searchParams, "perPage") ?? PER_PAGE_DEFAULT;
	return { page, perPage: Math.min(perPage, PER_PAGE_MAX) };
}

function parsePositiveInt(searchParams: URLSearchParams, name: string): number | undefined {
	const raw = searchParams.get(name);
	if (raw === null) return undefined;
	if (!/^\d+$/.test(raw) || Number(raw) < 1) {
		throw new HttpError("bad_request", `${name} must be a positive integer`);
	}
	return Number(raw);
}
