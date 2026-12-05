import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HttpError } from "../../src/core/http";
import { PexelsService } from "../../src/pexels/pexels-service";

const pexels = new PexelsService(env.PEXELS_API_KEY);
const firstPage = { page: 1, perPage: 15 };

function mockFetch(response: Response | Error) {
	return vi
		.spyOn(globalThis, "fetch")
		.mockImplementation(async () => (response instanceof Error ? Promise.reject(response) : response));
}

async function catchError(promise: Promise<unknown>): Promise<HttpError> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof HttpError) return error;
		throw error;
	}
	throw new Error("Expected an HttpError");
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe("PexelsService", () => {
	it("sends the API key and query params, skipping undefined values", async () => {
		const fetchSpy = mockFetch(Response.json({ ok: true }));

		const body = await pexels.search({ query: "ocean", color: undefined, page: 2, perPage: 15 });

		expect(body).toEqual({ ok: true });
		const [url, init] = fetchSpy.mock.calls[0];
		expect(String(url)).toBe("https://api.pexels.com/v1/search?query=ocean&page=2&per_page=15");
		expect(new Headers(init?.headers).get("Authorization")).toBe("test-key");
	});

	it.each([
		[404, "not_found", 404],
		[429, "rate_limited", 429],
		[401, "internal_error", 500],
		[500, "upstream_error", 502],
	] as const)("maps Pexels %i to %s (%i)", async (upstream, code, status) => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		mockFetch(new Response("error", { status: upstream }));

		const error = await catchError(pexels.curated(firstPage));

		expect(error.code).toBe(code);
		expect(error.status).toBe(status);
	});

	it("maps network failures to upstream_error", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		mockFetch(new TypeError("network down"));

		const error = await catchError(pexels.curated(firstPage));

		expect(error.code).toBe("upstream_error");
	});

	it("maps invalid JSON to upstream_error", async () => {
		mockFetch(new Response("<html>", { status: 200 }));

		const error = await catchError(pexels.curated(firstPage));

		expect(error.code).toBe("upstream_error");
	});

	it("fails with internal_error when the key is missing, without calling Pexels", async () => {
		const fetchSpy = mockFetch(Response.json({}));

		const error = await catchError(new PexelsService("").curated(firstPage));

		expect(error.code).toBe("internal_error");
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});
