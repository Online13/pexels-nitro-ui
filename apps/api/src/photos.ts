import { isOrientation, isPhotoColor, ORIENTATIONS, PHOTO_COLORS, type Orientation } from "@nitro-ui-pexel/shared";
import { HttpError, json } from "./http";
import type { RouteParams } from "./index";
import { parseEnum, parsePagination, parsePhotoId } from "./params";
import { mapPhoto, mapPhotoPage, pexelsGet, type PexelsPhoto, type PexelsPhotoPage } from "./pexels";

/** GET /photos/curated?page&perPage */
export async function getCurated(request: Request, env: Env): Promise<Response> {
	const { page, perPage } = parsePagination(new URL(request.url).searchParams);
	const result = await pexelsGet<PexelsPhotoPage>(env, "/curated", { page, per_page: perPage });
	return json(mapPhotoPage(result));
}

/** Query used when a photo has no alt text. Pexels search requires a non-empty query. */
const FALLBACK_SIMILAR_QUERY = "photo";

/**
 * GET /photos/:id/similar?page&perPage
 *
 * Pexels has no "similar photos" endpoint. Approximation: search with the photo's alt text
 * and the same orientation. Without alt text, search a broad query filtered by the photo's
 * average color. The source photo is removed from the results.
 */
export async function getSimilarPhotos(request: Request, env: Env, params: RouteParams): Promise<Response> {
	const id = parsePhotoId(params.id);
	const { page, perPage } = parsePagination(new URL(request.url).searchParams);

	const photo = await pexelsGet<PexelsPhoto>(env, `/photos/${id}`);
	const alt = photo.alt?.trim();

	const result = await pexelsGet<PexelsPhotoPage>(env, "/search", {
		query: alt || FALLBACK_SIMILAR_QUERY,
		orientation: orientationOf(photo),
		color: alt ? undefined : (photo.avg_color ?? undefined),
		page,
		per_page: perPage,
	});

	const similar = mapPhotoPage(result);
	return json({ ...similar, items: similar.items.filter((item) => item.id !== id) });
}

function orientationOf({ width, height }: PexelsPhoto): Orientation {
	if (width > height) return "landscape";
	if (width < height) return "portrait";
	return "square";
}

/** GET /photos/search?query&orientation&color&page&perPage */
export async function searchPhotos(request: Request, env: Env): Promise<Response> {
	const searchParams = new URL(request.url).searchParams;

	const query = searchParams.get("query")?.trim();
	if (!query) throw new HttpError("bad_request", "query is required");

	const orientation = parseEnum(searchParams, "orientation", ORIENTATIONS, isOrientation);
	const color = parseEnum(searchParams, "color", PHOTO_COLORS, isPhotoColor);
	const { page, perPage } = parsePagination(searchParams);

	const result = await pexelsGet<PexelsPhotoPage>(env, "/search", {
		query,
		orientation,
		color,
		page,
		per_page: perPage,
	});
	return json(mapPhotoPage(result));
}

/** GET /photos/:id */
export async function getPhoto(_request: Request, env: Env, params: RouteParams): Promise<Response> {
	const id = parsePhotoId(params.id);
	const photo = await pexelsGet<PexelsPhoto>(env, `/photos/${id}`);
	return json(mapPhoto(photo));
}
