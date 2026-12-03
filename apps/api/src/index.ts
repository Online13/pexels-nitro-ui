import { errorResponse, HttpError } from "./http";
import { getCurated, searchPhotos } from "./photos";

export type RouteParams = Record<string, string | undefined>;

type Handler = (request: Request, env: Env, params: RouteParams) => Promise<Response>;

type Route = { pattern: URLPattern; handler: Handler };

/** GET routes, matched in order. */
const routes: Route[] = [
	{ pattern: new URLPattern({ pathname: "/photos/curated" }), handler: getCurated },
	{ pattern: new URLPattern({ pathname: "/photos/search" }), handler: searchPhotos },
];

export default {
	async fetch(request, env): Promise<Response> {
		try {
			if (request.method !== "GET") {
				throw new HttpError("method_not_allowed", `Method ${request.method} not allowed`);
			}

			for (const route of routes) {
				const match = route.pattern.exec(request.url);
				if (match) return await route.handler(request, env, match.pathname.groups);
			}

			throw new HttpError("not_found", `No route for ${new URL(request.url).pathname}`);
		} catch (error) {
			return errorResponse(error);
		}
	},
} satisfies ExportedHandler<Env>;
