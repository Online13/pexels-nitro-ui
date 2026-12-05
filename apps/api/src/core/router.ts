import { withCache } from "./cache";
import { errorResponse, HttpError } from "./http";
import type { OpenApiOperation } from "./openapi";

export type RouteParams = Record<string, string | undefined>;

export type Route = {
	/** `URLPattern` pathname, e.g. `/photos/:id`. */
	path: string;
	handler: (request: Request, params: RouteParams) => Response | Promise<Response>;
	/** Seconds to cache 200 responses. Omit to never cache. */
	cacheTtl?: number;
	/** OpenAPI operation for `/openapi.json`. Omit to leave the route out of the spec. */
	docs?: OpenApiOperation;
};

type Match = { route: Route; params: RouteParams };

/** GET-only router. Routes are matched in order. */
export class Router {
	private readonly patterns: { route: Route; pattern: URLPattern }[];

	constructor(readonly routes: readonly Route[]) {
		this.patterns = routes.map((route) => ({ route, pattern: new URLPattern({ pathname: route.path }) }));
	}

	/** Worker entry: rejects non-GET methods and caches responses of routes that declare a `cacheTtl`. */
	async handle(request: Request, ctx: ExecutionContext): Promise<Response> {
		try {
			if (request.method !== "GET") {
				throw new HttpError("method_not_allowed", `Method ${request.method} not allowed`);
			}

			const match = this.match(request);
			const ttl = match?.route.cacheTtl;
			if (ttl === undefined) return await this.run(request, match);
			return await withCache(request, ctx, ttl, () => this.run(request, match));
		} catch (error) {
			return errorResponse(error);
		}
	}

	/** Routes a GET request without caching. Errors become `ApiError` responses, so they are never cached. */
	dispatch(request: Request): Promise<Response> {
		return this.run(request, this.match(request));
	}

	private match(request: Request): Match | undefined {
		for (const { route, pattern } of this.patterns) {
			const result = pattern.exec(request.url);
			if (result) return { route, params: result.pathname.groups };
		}
		return undefined;
	}

	private async run(request: Request, match: Match | undefined): Promise<Response> {
		try {
			if (!match) throw new HttpError("not_found", `No route for ${new URL(request.url).pathname}`);
			return await match.route.handler(request, match.params);
		} catch (error) {
			return errorResponse(error);
		}
	}
}
