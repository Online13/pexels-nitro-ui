import { withCache } from "./cache";
import { getDocs, getOpenApiSpec } from "./docs";
import { errorResponse, HttpError } from "./http";
import { getCurated, getPhoto, getSimilarPhotos, searchPhotos } from "./photos";

export type RouteParams = Record<string, string | undefined>;

type Handler = (request: Request, env: Env, params: RouteParams) => Promise<Response>;

type Route = { pattern: URLPattern; handler: Handler };

/** GET routes, matched in order. */
export const routes: Route[] = [
	{ pattern: new URLPattern({ pathname: "/openapi.json" }), handler: getOpenApiSpec },
	{ pattern: new URLPattern({ pathname: "/docs" }), handler: getDocs },
	{ pattern: new URLPattern({ pathname: "/photos/curated" }), handler: getCurated },
	{ pattern: new URLPattern({ pathname: "/photos/search" }), handler: searchPhotos },
	// After the static /photos/* routes: `:id` would also match "curated" and "search".
	{ pattern: new URLPattern({ pathname: "/photos/:id" }), handler: getPhoto },
	{ pattern: new URLPattern({ pathname: "/photos/:id/similar" }), handler: getSimilarPhotos },
];

export default {
	async fetch(request, env, ctx): Promise<Response> {
		try {
			if (request.method !== "GET") {
				throw new HttpError("method_not_allowed", `Method ${request.method} not allowed`);
			}

			return await withCache(request, ctx, () => dispatch(request, env));
		} catch (error) {
			return errorResponse(error);
		}
	},
} satisfies ExportedHandler<Env>;

/** Routes a GET request without caching. Errors become `ApiError` responses, so they are never cached. */
export async function dispatch(request: Request, env: Env): Promise<Response> {
	try {
		for (const route of routes) {
			const match = route.pattern.exec(request.url);
			if (match) return await route.handler(request, env, match.pathname.groups);
		}

		throw new HttpError("not_found", `No route for ${new URL(request.url).pathname}`);
	} catch (error) {
		return errorResponse(error);
	}
}
