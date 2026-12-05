import type { Route } from "../core/router";
import type { PhotosController } from "./photos-controller";
import { curatedDocs, photoByIdDocs, searchDocs, similarDocs } from "./photos-openapi";

const TEN_MINUTES = 600;
const ONE_HOUR = 3600;
const ONE_DAY = 86400;

export function photosRoutes(controller: PhotosController): Route[] {
	return [
		{
			path: "/photos/curated",
			handler: (request) => controller.curated(request),
			cacheTtl: TEN_MINUTES,
			docs: curatedDocs,
		},
		{
			path: "/photos/search",
			handler: (request) => controller.search(request),
			cacheTtl: TEN_MINUTES,
			docs: searchDocs,
		},
		// After the static /photos/* routes: `:id` would also match "curated" and "search".
		{
			path: "/photos/:id",
			handler: (_request, params) => controller.byId(params),
			cacheTtl: ONE_DAY,
			docs: photoByIdDocs,
		},
		{
			path: "/photos/:id/similar",
			handler: (request, params) => controller.similar(request, params),
			cacheTtl: ONE_HOUR,
			docs: similarDocs,
		},
	];
}
