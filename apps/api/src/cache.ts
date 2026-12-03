/** Seconds to cache successful responses, per route. */
const TTL_RULES: { pattern: URLPattern; ttl: number }[] = [
	{ pattern: new URLPattern({ pathname: "/photos/curated" }), ttl: 600 },
	{ pattern: new URLPattern({ pathname: "/photos/search" }), ttl: 600 },
	{ pattern: new URLPattern({ pathname: "/photos/:id/similar" }), ttl: 3600 },
	{ pattern: new URLPattern({ pathname: "/photos/:id" }), ttl: 86400 },
];

/** TTL in seconds for a path, or undefined when responses on that path are not cached. */
export function cacheTtl(pathname: string): number | undefined {
	return TTL_RULES.find((rule) => rule.pattern.test({ pathname }))?.ttl;
}

/**
 * Serves GET responses from the Cache API, keeping Pexels calls within the rate limit.
 * Only 200 responses are stored; errors always reach the handler again.
 */
export async function withCache(
	request: Request,
	ctx: ExecutionContext,
	handler: () => Promise<Response>,
): Promise<Response> {
	const url = new URL(request.url);
	const ttl = cacheTtl(url.pathname);
	if (ttl === undefined) return handler();

	// Same entry regardless of query parameter order.
	url.searchParams.sort();
	const key = new Request(url.toString(), { method: "GET" });

	const cache = caches.default;
	const cached = await cache.match(key);
	if (cached) return cached;

	const response = await handler();
	if (response.status !== 200) return response;

	const cacheable = new Response(response.body, response);
	cacheable.headers.set("Cache-Control", `public, max-age=${ttl}`);
	ctx.waitUntil(cache.put(key, cacheable.clone()));
	return cacheable;
}
