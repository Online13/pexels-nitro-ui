import type { Pagination } from "../core/pagination";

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

/** Parameters of Pexels `/search`. `color` takes a color name or a hex code. */
export type PexelsSearchParams = Pagination & {
	query: string;
	orientation?: string;
	color?: string;
};
