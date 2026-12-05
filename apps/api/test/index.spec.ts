import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import worker, { createApp } from "../src/index";

// Typed `Request` for `worker.fetch()`, as in the Workers vitest template.
const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

async function call(path: string, init?: { method?: string }) {
	const ctx = createExecutionContext();
	const response = await worker.fetch(new IncomingRequest(`http://api.test${path}`, init), env, ctx);
	await waitOnExecutionContext(ctx);
	return response;
}

describe("router", () => {
	it("returns 404 JSON for unknown paths", async () => {
		const response = await call("/nope");

		expect(response.status).toBe(404);
		expect(response.headers.get("Content-Type")).toContain("application/json");
		expect(await response.json()).toEqual({
			error: { code: "not_found", message: "No route for /nope" },
		});
	});

	it("returns 405 with Allow header for non-GET methods", async () => {
		const response = await call("/photos/curated", { method: "POST" });

		expect(response.status).toBe(405);
		expect(response.headers.get("Allow")).toBe("GET");
		expect(await response.json()).toMatchObject({ error: { code: "method_not_allowed" } });
	});
});

describe("app routes", () => {
	it("caches photo routes with their TTL and never caches docs", () => {
		const ttls = Object.fromEntries(createApp(env).routes.map((route) => [route.path, route.cacheTtl]));

		expect(ttls).toEqual({
			"/openapi.json": undefined,
			"/docs": undefined,
			"/photos/curated": 600,
			"/photos/search": 600,
			"/photos/:id": 86400,
			"/photos/:id/similar": 3600,
		});
	});
});
