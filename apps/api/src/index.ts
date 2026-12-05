import { coreComponents } from "./core/openapi";
import { Router } from "./core/router";
import { DocsController } from "./docs/docs-controller";
import { docsRoutes } from "./docs/docs-routes";
import { DocsService } from "./docs/docs-service";
import { PexelsService } from "./pexels/pexels-service";
import { PhotosController } from "./photos/photos-controller";
import { photosComponents } from "./photos/photos-openapi";
import { photosRoutes } from "./photos/photos-routes";
import { PhotosService } from "./photos/photos-service";

/** Builds the app by hand: services, then controllers, then routes. */
export function createApp(env: Env): Router {
	const pexels = new PexelsService(env.PEXELS_API_KEY);
	const apiRoutes = photosRoutes(new PhotosController(new PhotosService(pexels)));
	const docs = new DocsController(new DocsService(apiRoutes, [coreComponents, photosComponents]));
	return new Router([...docsRoutes(docs), ...apiRoutes]);
}

export default {
	fetch(request, env, ctx): Promise<Response> {
		return createApp(env).handle(request, ctx);
	},
} satisfies ExportedHandler<Env>;
