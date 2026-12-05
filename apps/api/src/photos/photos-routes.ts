import type { Route } from "../core/router";
import type { PhotosController } from "./photos-controller";

const TEN_MINUTES = 600;
const ONE_HOUR = 3600;
const ONE_DAY = 86400;

export function photosRoutes(controller: PhotosController): Route[] {
	return [
		{ path: "/photos/curated", handler: (request) => controller.curated(request), cacheTtl: TEN_MINUTES },
		{ path: "/photos/search", handler: (request) => controller.search(request), cacheTtl: TEN_MINUTES },
		// After the static /photos/* routes: `:id` would also match "curated" and "search".
		{ path: "/photos/:id", handler: (_request, params) => controller.byId(params), cacheTtl: ONE_DAY },
		{
			path: "/photos/:id/similar",
			handler: (request, params) => controller.similar(request, params),
			cacheTtl: ONE_HOUR,
		},
	];
}
