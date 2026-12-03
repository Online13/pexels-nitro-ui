import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HttpError } from "../src/http";
import { mapPhoto, mapPhotoPage, pexelsGet, type PexelsPhoto } from "../src/pexels";

const pexelsPhoto: PexelsPhoto = {
	id: 2014422,
	width: 3024,
	height: 3024,
	url: "https://www.pexels.com/photo/brown-rocks-during-golden-hour-2014422/",
	photographer: "Joey Farina",
	photographer_url: "https://www.pexels.com/@joey",
	photographer_id: 680589,
	avg_color: "#978E82",
	alt: "Brown Rocks During Golden Hour",
	src: {
		original: "https://images.pexels.com/photos/2014422/pexels-photo-2014422.jpeg",
		large2x: "https://images.pexels.com/photos/2014422/large2x.jpeg",
		large: "https://images.pexels.com/photos/2014422/large.jpeg",
		medium: "https://images.pexels.com/photos/2014422/medium.jpeg",
		small: "https://images.pexels.com/photos/2014422/small.jpeg",
		portrait: "https://images.pexels.com/photos/2014422/portrait.jpeg",
		landscape: "https://images.pexels.com/photos/2014422/landscape.jpeg",
		tiny: "https://images.pexels.com/photos/2014422/tiny.jpeg",
	},
};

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

describe("mapPhoto", () => {
	it("maps Pexels snake_case fields to the shared Photo", () => {
		expect(mapPhoto(pexelsPhoto)).toEqual({
			id: 2014422,
			width: 3024,
			height: 3024,
			url: pexelsPhoto.url,
			alt: "Brown Rocks During Golden Hour",
			avgColor: "#978E82",
			photographer: { id: 680589, name: "Joey Farina", url: "https://www.pexels.com/@joey" },
			src: pexelsPhoto.src,
		});
	});

	it("falls back when alt and avg_color are null", () => {
		const photo = mapPhoto({ ...pexelsPhoto, alt: null, avg_color: null });

		expect(photo.alt).toBe("");
		expect(photo.avgColor).toBe("#000000");
	});
});

describe("mapPhotoPage", () => {
	it("turns next_page URL into a page number", () => {
		const page = mapPhotoPage({
			photos: [pexelsPhoto],
			page: 2,
			per_page: 15,
			total_results: 8000,
			next_page: "https://api.pexels.com/v1/curated/?page=3&per_page=15",
		});

		expect(page).toMatchObject({ page: 2, perPage: 15, totalResults: 8000, nextPage: 3 });
		expect(page.items).toHaveLength(1);
	});

	it("returns nextPage null on the last page and defaults totalResults", () => {
		const page = mapPhotoPage({ photos: [], page: 5, per_page: 15 });

		expect(page.nextPage).toBeNull();
		expect(page.totalResults).toBe(0);
	});
});

describe("pexelsGet", () => {
	it("sends the API key and query params, skipping undefined values", async () => {
		const fetchSpy = mockFetch(Response.json({ ok: true }));

		const body = await pexelsGet(env, "/search", { query: "ocean", page: 2, color: undefined });

		expect(body).toEqual({ ok: true });
		const [url, init] = fetchSpy.mock.calls[0];
		expect(String(url)).toBe("https://api.pexels.com/v1/search?query=ocean&page=2");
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

		const error = await catchError(pexelsGet(env, "/curated"));

		expect(error.code).toBe(code);
		expect(error.status).toBe(status);
	});

	it("maps network failures to upstream_error", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		mockFetch(new TypeError("network down"));

		const error = await catchError(pexelsGet(env, "/curated"));

		expect(error.code).toBe("upstream_error");
	});

	it("maps invalid JSON to upstream_error", async () => {
		mockFetch(new Response("<html>", { status: 200 }));

		const error = await catchError(pexelsGet(env, "/curated"));

		expect(error.code).toBe("upstream_error");
	});

	it("fails with internal_error when the key is missing, without calling Pexels", async () => {
		const fetchSpy = mockFetch(Response.json({}));

		const error = await catchError(pexelsGet({ ...env, PEXELS_API_KEY: "" }, "/curated"));

		expect(error.code).toBe("internal_error");
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});
