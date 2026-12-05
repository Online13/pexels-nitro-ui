import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { describe, expect, it, vi } from "vitest";
import { HttpError } from "../../src/core/http";
import { Router } from "../../src/core/router";

/** Unique query value per call site, so tests never share cache entries. */
function unique(): string {
	return crypto.randomUUID();
}

async function handle(router: Router, url: string, init?: { method?: string }): Promise<Response> {
	const ctx = createExecutionContext();
	const response = await router.handle(new Request(url, init), ctx);
	await waitOnExecutionContext(ctx);
	return response;
}

function okHandler() {
	return vi.fn(async () => Response.json({ ok: true }));
}

describe("Router", () => {
	it("passes path params to the first matching route", async () => {
		const first = vi.fn(async () => Response.json({ route: "first" }));
		const second = okHandler();
		const router = new Router([
			{ path: "/items/:id", handler: first },
			{ path: "/items/:id", handler: second },
		]);

		const response = await router.dispatch(new Request("http://api.test/items/42"));

		expect(await response.json()).toEqual({ route: "first" });
		expect(first).toHaveBeenCalledWith(expect.any(Request), { id: "42" });
		expect(second).not.toHaveBeenCalled();
	});

	it("returns 404 JSON when no route matches", async () => {
		const response = await new Router([]).dispatch(new Request("http://api.test/nope"));

		expect(response.status).toBe(404);
		expect(await response.json()).toEqual({ error: { code: "not_found", message: "No route for /nope" } });
	});

	it("turns an HttpError from a handler into its ApiError response", async () => {
		const router = new Router([
			{
				path: "/bad",
				handler: () => {
					throw new HttpError("bad_request", "nope");
				},
			},
		]);

		const response = await router.dispatch(new Request("http://api.test/bad"));

		expect(response.status).toBe(400);
		expect(await response.json()).toEqual({ error: { code: "bad_request", message: "nope" } });
	});

	it("turns an unexpected error into a 500 internal_error", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		const router = new Router([
			{
				path: "/boom",
				handler: () => {
					throw new Error("boom");
				},
			},
		]);

		const response = await router.dispatch(new Request("http://api.test/boom"));

		expect(response.status).toBe(500);
		expect(await response.json()).toMatchObject({ error: { code: "internal_error" } });
		vi.restoreAllMocks();
	});

	it("rejects non-GET methods with 405 and an Allow header, without calling the handler", async () => {
		const handler = okHandler();
		const router = new Router([{ path: "/items", handler }]);

		const response = await handle(router, "http://api.test/items", { method: "POST" });

		expect(response.status).toBe(405);
		expect(response.headers.get("Allow")).toBe("GET");
		expect(handler).not.toHaveBeenCalled();
	});

	it("caches responses of routes with a cacheTtl", async () => {
		const handler = okHandler();
		const router = new Router([{ path: "/cached", handler, cacheTtl: 60 }]);
		const url = `http://api.test/cached?t=${unique()}`;

		const first = await handle(router, url);
		await handle(router, url);

		expect(handler).toHaveBeenCalledTimes(1);
		expect(first.headers.get("Cache-Control")).toBe("public, max-age=60");
	});

	it("never caches routes without a cacheTtl", async () => {
		const handler = okHandler();
		const router = new Router([{ path: "/fresh", handler }]);
		const url = `http://api.test/fresh?t=${unique()}`;

		await handle(router, url);
		await handle(router, url);

		expect(handler).toHaveBeenCalledTimes(2);
	});

	it("never caches through dispatch", async () => {
		const handler = okHandler();
		const router = new Router([{ path: "/cached", handler, cacheTtl: 60 }]);
		const url = `http://api.test/cached?t=${unique()}`;

		await router.dispatch(new Request(url));
		await router.dispatch(new Request(url));

		expect(handler).toHaveBeenCalledTimes(2);
	});
});
