import { isOrientation, isPhotoColor, ORIENTATIONS, PHOTO_COLORS } from "@nitro-ui-pexel/shared";
import { HttpError, json } from "./http";
import { parseEnum, parsePagination } from "./params";
import { mapPhotoPage, pexelsGet, type PexelsPhotoPage } from "./pexels";

/** GET /photos/curated?page&perPage */
export async function getCurated(request: Request, env: Env): Promise<Response> {
	const { page, perPage } = parsePagination(new URL(request.url).searchParams);
	const result = await pexelsGet<PexelsPhotoPage>(env, "/curated", { page, per_page: perPage });
	return json(mapPhotoPage(result));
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
