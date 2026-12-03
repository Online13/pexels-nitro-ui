import type { Paginated, Photo } from "@nitro-ui-pexel/shared";
import { HttpError } from "./http";

const PEXELS_BASE_URL = "https://api.pexels.com/v1";

/** Photo as returned by Pexels. */
export type PexelsPhoto = {
	id: number;
	width: number;
	height: number;
	url: string;
	photographer: string;
	photographer_url: string;
	photographer_id: number;
	avg_color: string | null;
	alt: string | null;
	src: {
		original: string;
		large2x: string;
		large: string;
		medium: string;
		small: string;
		portrait: string;
		landscape: string;
		tiny: string;
	};
};

/** Paginated photo list as returned by Pexels (`/curated`, `/search`). */
export type PexelsPhotoPage = {
	photos: PexelsPhoto[];
	page: number;
	per_page: number;
	/** Documented as optional on `/curated`. */
	total_results?: number;
	next_page?: string;
	prev_page?: string;
};

type Query = Record<string, string | number | undefined>;

/**
 * GET a Pexels endpoint and parse its JSON body.
 * Maps every failure to an `HttpError` so handlers never see raw upstream errors.
 */
export async function pexelsGet<T>(env: Env, path: string, query: Query = {}): Promise<T> {
	if (!env.PEXELS_API_KEY) {
		throw new HttpError("internal_error", "PEXELS_API_KEY is not set");
	}

	const url = new URL(PEXELS_BASE_URL + path);
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined) url.searchParams.set(key, String(value));
	}

	let response: Response;
	try {
		response = await fetch(url, { headers: { Authorization: env.PEXELS_API_KEY } });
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

export function mapPhoto(photo: PexelsPhoto): Photo {
	return {
		id: photo.id,
		width: photo.width,
		height: photo.height,
		url: photo.url,
		alt: photo.alt ?? "",
		avgColor: photo.avg_color ?? "#000000",
		photographer: {
			id: photo.photographer_id,
			name: photo.photographer,
			url: photo.photographer_url,
		},
		src: {
			original: photo.src.original,
			large2x: photo.src.large2x,
			large: photo.src.large,
			medium: photo.src.medium,
			small: photo.src.small,
			portrait: photo.src.portrait,
			landscape: photo.src.landscape,
			tiny: photo.src.tiny,
		},
	};
}

export function mapPhotoPage(page: PexelsPhotoPage): Paginated<Photo> {
	return {
		items: page.photos.map(mapPhoto),
		page: page.page,
		perPage: page.per_page,
		totalResults: page.total_results ?? 0,
		nextPage: page.next_page ? page.page + 1 : null,
	};
}
