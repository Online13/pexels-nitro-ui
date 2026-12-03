import { json } from "./http";
import { parsePagination } from "./params";
import { mapPhotoPage, pexelsGet, type PexelsPhotoPage } from "./pexels";

/** GET /photos/curated?page&perPage */
export async function getCurated(request: Request, env: Env): Promise<Response> {
	const { page, perPage } = parsePagination(new URL(request.url).searchParams);
	const result = await pexelsGet<PexelsPhotoPage>(env, "/curated", { page, per_page: perPage });
	return json(mapPhotoPage(result));
}
