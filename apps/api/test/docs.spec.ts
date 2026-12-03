import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { openApiSpec } from "../src/docs";
import { dispatch, routes } from "../src/index";

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

function call(path: string) {
	return dispatch(new IncomingRequest(`http://api.test${path}`), env);
}

const DOC_ROUTES = ["/openapi.json", "/docs"];

describe("GET /openapi.json", () => {
	it("returns the OpenAPI spec", async () => {
		const response = await call("/openapi.json");

		expect(response.status).toBe(200);
		expect(response.headers.get("Content-Type")).toContain("application/json");
		expect(await response.json()).toMatchObject({ openapi: "3.1.0", info: { title: "nitro pexel API" } });
	});

	it("documents every API route and nothing else", () => {
		const apiPaths = routes
			.map((route) => route.pattern.pathname)
			.filter((path) => !DOC_ROUTES.includes(path))
			.map((path) => path.replace(/:(\w+)/g, "{$1}"));

		expect(Object.keys(openApiSpec.paths).sort()).toEqual(apiPaths.sort());
	});

	it("resolves every $ref", () => {
		const refs = JSON.stringify(openApiSpec).match(/"#\/components\/[^"]+"/g) ?? [];

		for (const ref of refs) {
			const target = ref
				.slice(3, -1)
				.split("/")
				.reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], openApiSpec);
			expect(target, ref).toBeDefined();
		}
	});
});

describe("GET /docs", () => {
	it("serves Swagger UI pointing at /openapi.json", async () => {
		const response = await call("/docs");

		expect(response.status).toBe(200);
		expect(response.headers.get("Content-Type")).toContain("text/html");
		const html = await response.text();
		expect(html).toContain("swagger-ui-bundle.js");
		expect(html).toContain('url: "/openapi.json"');
	});
});
