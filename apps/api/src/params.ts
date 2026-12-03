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

/**
 * Reads an optional enum value from the query string.
 * Returns undefined when absent or empty, throws 400 when not one of `values`.
 */
export function parseEnum<T extends string>(
	searchParams: URLSearchParams,
	name: string,
	values: readonly T[],
	isValue: (value: string) => value is T,
): T | undefined {
	const raw = searchParams.get(name);
	if (raw === null || raw === "") return undefined;
	if (!isValue(raw)) {
		throw new HttpError("bad_request", `${name} must be one of: ${values.join(", ")}`);
	}
	return raw;
}

/** Reads a photo id from a path segment. Throws 400 when it is not a positive integer. */
export function parsePhotoId(raw: string | undefined): number {
	return toPositiveInt(raw ?? "", "id");
}

function parsePositiveInt(searchParams: URLSearchParams, name: string): number | undefined {
	const raw = searchParams.get(name);
	if (raw === null) return undefined;
	return toPositiveInt(raw, name);
}

function toPositiveInt(raw: string, name: string): number {
	const value = Number(raw);
	if (!/^\d+$/.test(raw) || value < 1 || !Number.isSafeInteger(value)) {
		throw new HttpError("bad_request", `${name} must be a positive integer`);
	}
	return value;
}
