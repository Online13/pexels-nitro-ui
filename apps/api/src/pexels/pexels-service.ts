import { HttpError } from "../core/http";
import type { Pagination } from "../core/pagination";
import type { PexelsPhoto, PexelsPhotoPage, PexelsSearchParams } from "./pexels-types";

const PEXELS_BASE_URL = "https://api.pexels.com/v1";

type Query = Record<string, string | number | undefined>;

/**
 * Pexels API client. Holds the API key.
 * Maps every failure to an `HttpError` so callers never see raw upstream errors.
 */
export class PexelsService {
	constructor(private readonly apiKey: string) {}

	curated({ page, perPage }: Pagination): Promise<PexelsPhotoPage> {
		return this.get("/curated", { page, per_page: perPage });
	}

	search({ query, orientation, color, page, perPage }: PexelsSearchParams): Promise<PexelsPhotoPage> {
		return this.get("/search", { query, orientation, color, page, per_page: perPage });
	}

	photo(id: number): Promise<PexelsPhoto> {
		return this.get(`/photos/${id}`);
	}

	/** GET a Pexels endpoint and parse its JSON body. Undefined query values are skipped. */
	private async get<T>(path: string, query: Query = {}): Promise<T> {
		if (!this.apiKey) {
			throw new HttpError("internal_error", "PEXELS_API_KEY is not set");
		}

		const url = new URL(PEXELS_BASE_URL + path);
		for (const [key, value] of Object.entries(query)) {
			if (value !== undefined) url.searchParams.set(key, String(value));
		}

		let response: Response;
		try {
			response = await fetch(url, { headers: { Authorization: this.apiKey } });
		} catch (cause) {
			console.error("Pexels request failed", cause);
			throw new HttpError("upstream_error", "Pexels is unreachable");
		}

		if (!response.ok) {
			throw upstreamError(response.status);
		}

		try {
			return (await response.json()) as T;
		} catch {
			throw new HttpError("upstream_error", "Pexels returned an invalid response");
		}
	}
}

function upstreamError(status: number): HttpError {
	switch (status) {
		case 404:
			return new HttpError("not_found", "Resource not found");
		case 429:
			return new HttpError("rate_limited", "Pexels rate limit reached, try again later");
		case 401:
		case 403:
			console.error(`Pexels rejected the API key (${status})`);
			return new HttpError("internal_error", "Server is misconfigured");
		default:
			return new HttpError("upstream_error", `Pexels responded with ${status}`);
	}
}
