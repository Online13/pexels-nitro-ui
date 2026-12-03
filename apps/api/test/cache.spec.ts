import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { describe, expect, it, vi } from "vitest";
import { cacheTtl, withCache } from "../src/cache";

/** Unique query value per call site, so tests never share cache entries. */
function unique(): string {
	return crypto.randomUUID();
}

async function cached(url: string, handler: () => Promise<Response>): Promise<Response> {
	const ctx = createExecutionContext();
	const response = await withCache(new Request(url), ctx, handler);
	await waitOnExecutionContext(ctx);
	return response;
}

function okHandler(body: unknown = { ok: true }) {
	return vi.fn(async () => Response.json(body));
}

describe("cacheTtl", () => {
	it.each([
		["/photos/curated", 600],
		["/photos/search", 600],
		["/photos/2014422/similar", 3600],
		["/photos/2014422", 86400],
		["/photos", undefined],
		["/nope", undefined],
		["/photos/2014422/other", undefined],
	])("%s → %s", (pathname, ttl) => {
		expect(cacheTtl(pathname)).toBe(ttl);
	});
});

describe("withCache", () => {
	it("serves the second identical request from cache", async () => {
		const url = `http://api.test/photos/curated?page=1&t=${unique()}`;
		const handler = okHandler({ page: 1 });

		const first = await cached(url, handler);
		const second = await cached(url, handler);

		expect(handler).toHaveBeenCalledTimes(1);
		expect(await first.json()).toEqual({ page: 1 });
		expect(await second.json()).toEqual({ page: 1 });
	});

	it("sets Cache-Control from the route TTL", async () => {
		const response = await cached(`http://api.test/photos/42?t=${unique()}`, okHandler());

		expect(response.headers.get("Cache-Control")).toBe("public, max-age=86400");
	});

	it("shares one entry across query parameter orders", async () => {
		const t = unique();
		const handler = okHandler();

		await cached(`http://api.test/photos/search?query=ocean&color=blue&t=${t}`, handler);
		await cached(`http://api.test/photos/search?t=${t}&color=blue&query=ocean`, handler);

		expect(handler).toHaveBeenCalledTimes(1);
	});

	it("keeps different query values apart", async () => {
		const t = unique();
		const handler = okHandler();

		await cached(`http://api.test/photos/search?query=ocean&t=${t}`, handler);
		await cached(`http://api.test/photos/search?query=forest&t=${t}`, handler);

		expect(handler).toHaveBeenCalledTimes(2);
	});

	it("does not cache error responses", async () => {
		const url = `http://api.test/photos/curated?t=${unique()}`;
		const handler = vi.fn(async () => Response.json({ error: { code: "rate_limited" } }, { status: 429 }));

		const first = await cached(url, handler);
		await cached(url, handler);

		expect(handler).toHaveBeenCalledTimes(2);
		expect(first.headers.get("Cache-Control")).toBeNull();
	});

	it("always calls the handler on uncached paths", async () => {
		const url = `http://api.test/nope?t=${unique()}`;
		const handler = okHandler();

		await cached(url, handler);
		await cached(url, handler);

		expect(handler).toHaveBeenCalledTimes(2);
	});
});
