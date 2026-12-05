/**
 * Serves a GET response from the Cache API, keeping Pexels calls within the rate limit.
 * Only 200 responses are stored, for `ttl` seconds; errors always reach the handler again.
 */
export async function withCache(
	request: Request,
	ctx: ExecutionContext,
	ttl: number,
	handler: () => Promise<Response>,
): Promise<Response> {
	const url = new URL(request.url);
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
