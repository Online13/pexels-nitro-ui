import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp } from "../../src/index";
import type { PexelsPhoto } from "../../src/pexels/pexels-types";
import { pexelsPage, pexelsPhoto } from "../fixtures";

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

const app = createApp(env);

function call(path: string) {
	return app.dispatch(new IncomingRequest(`http://api.test${path}`));
}

function mockPexels(body: unknown, status = 200) {
	return vi.spyOn(globalThis, "fetch").mockImplementation(async () => Response.json(body, { status }));
}

function pexelsUrl(spy: ReturnType<typeof mockPexels>): URL {
	return new URL(String(spy.mock.calls[0][0]));
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe("GET /photos/curated", () => {
	it("returns a mapped page of curated photos", async () => {
		const spy = mockPexels(pexelsPage());

		const response = await call("/photos/curated");

		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body).toMatchObject({ page: 1, perPage: 15, totalResults: 8000, nextPage: 2 });
		expect(body).toHaveProperty("items.0.avgColor", "#978E82");
		expect(pexelsUrl(spy).pathname).toBe("/v1/curated");
	});

	it("uses page 1 and perPage 15 by default", async () => {
		const spy = mockPexels(pexelsPage());

		await call("/photos/curated");

		expect(pexelsUrl(spy).searchParams.get("page")).toBe("1");
		expect(pexelsUrl(spy).searchParams.get("per_page")).toBe("15");
	});

	it("forwards page and perPage", async () => {
		const spy = mockPexels(pexelsPage({ page: 3, per_page: 30 }));

		await call("/photos/curated?page=3&perPage=30");

		expect(pexelsUrl(spy).searchParams.get("page")).toBe("3");
		expect(pexelsUrl(spy).searchParams.get("per_page")).toBe("30");
	});

	it("caps perPage at 80", async () => {
		const spy = mockPexels(pexelsPage());

		await call("/photos/curated?perPage=500");

		expect(pexelsUrl(spy).searchParams.get("per_page")).toBe("80");
	});

	it.each(["page=0", "page=-1", "page=abc", "page=1.5", "perPage=0", "perPage=ten"])(
		"rejects %s with 400 without calling Pexels",
		async (query) => {
			const spy = mockPexels(pexelsPage());

			const response = await call(`/photos/curated?${query}`);

			expect(response.status).toBe(400);
			expect(await response.json()).toMatchObject({ error: { code: "bad_request" } });
			expect(spy).not.toHaveBeenCalled();
		},
	);

	it("returns nextPage null on the last page", async () => {
		mockPexels(pexelsPage({ next_page: undefined }));

		const response = await call("/photos/curated");

		expect(await response.json()).toMatchObject({ nextPage: null });
	});
});

describe("GET /photos/search", () => {
	it("returns a mapped page of search results", async () => {
		const spy = mockPexels(pexelsPage());

		const response = await call("/photos/search?query=ocean");

		expect(response.status).toBe(200);
		expect(await response.json()).toMatchObject({ page: 1, nextPage: 2, items: [{ id: 2014422 }] });
		expect(pexelsUrl(spy).pathname).toBe("/v1/search");
		expect(pexelsUrl(spy).searchParams.get("query")).toBe("ocean");
	});

	it("trims the query", async () => {
		const spy = mockPexels(pexelsPage());

		await call("/photos/search?query=%20mountain%20lake%20");

		expect(pexelsUrl(spy).searchParams.get("query")).toBe("mountain lake");
	});

	it("forwards orientation, color, page and perPage", async () => {
		const spy = mockPexels(pexelsPage());

		await call("/photos/search?query=ocean&orientation=portrait&color=blue&page=2&perPage=40");

		const params = pexelsUrl(spy).searchParams;
		expect(params.get("orientation")).toBe("portrait");
		expect(params.get("color")).toBe("blue");
		expect(params.get("page")).toBe("2");
		expect(params.get("per_page")).toBe("40");
	});

	it("omits empty filters", async () => {
		const spy = mockPexels(pexelsPage());

		await call("/photos/search?query=ocean&orientation=&color=");

		expect(pexelsUrl(spy).searchParams.has("orientation")).toBe(false);
		expect(pexelsUrl(spy).searchParams.has("color")).toBe(false);
	});

	it.each([
		["missing query", ""],
		["blank query", "query=%20%20"],
		["invalid orientation", "query=ocean&orientation=round"],
		["invalid color", "query=ocean&color=%23ffffff"],
		["invalid page", "query=ocean&page=0"],
	])("rejects %s with 400 without calling Pexels", async (_case, query) => {
		const spy = mockPexels(pexelsPage());

		const response = await call(`/photos/search?${query}`);

		expect(response.status).toBe(400);
		expect(await response.json()).toMatchObject({ error: { code: "bad_request" } });
		expect(spy).not.toHaveBeenCalled();
	});
});

describe("GET /photos/:id", () => {
	it("returns the mapped photo", async () => {
		const spy = mockPexels(pexelsPhoto);

		const response = await call("/photos/2014422");

		expect(response.status).toBe(200);
		expect(await response.json()).toMatchObject({
			id: 2014422,
			avgColor: "#978E82",
			photographer: { id: 680589, name: "Joey Farina" },
		});
		expect(pexelsUrl(spy).pathname).toBe("/v1/photos/2014422");
	});

	it.each(["abc", "0", "12a", "1.5", "99999999999999999999"])(
		"rejects id %s with 400 without calling Pexels",
		async (id) => {
			const spy = mockPexels(pexelsPhoto);

			const response = await call(`/photos/${id}`);

			expect(response.status).toBe(400);
			expect(await response.json()).toMatchObject({ error: { code: "bad_request" } });
			expect(spy).not.toHaveBeenCalled();
		},
	);

	it("returns 404 for an unknown photo", async () => {
		mockPexels({ error: "Not Found" }, 404);

		const response = await call("/photos/1");

		expect(response.status).toBe(404);
		expect(await response.json()).toMatchObject({ error: { code: "not_found" } });
	});

	it("does not shadow /photos/curated or /photos/search", async () => {
		const spy = mockPexels(pexelsPage());

		await call("/photos/curated");
		await call("/photos/search?query=ocean");

		expect(spy.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual(["/v1/curated", "/v1/search"]);
	});
});

describe("GET /photos/:id/similar", () => {
	const other = { ...pexelsPhoto, id: 111 };

	/** Answers /photos/:id with `source` and /search with a page holding the source and another photo. */
	function mockSimilar(source: PexelsPhoto) {
		return vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
			const url = new URL(String(input));
			if (url.pathname.startsWith("/v1/photos/")) return Response.json(source);
			return Response.json(pexelsPage({ photos: [source, other] }));
		});
	}

	function searchUrl(spy: ReturnType<typeof mockSimilar>): URL {
		const call = spy.mock.calls.find(([input]) => new URL(String(input)).pathname === "/v1/search");
		if (!call) throw new Error("Pexels /search was not called");
		return new URL(String(call[0]));
	}

	it("searches with the alt text and the same orientation, excluding the source photo", async () => {
		const spy = mockSimilar({ ...pexelsPhoto, width: 3000, height: 4000 });

		const response = await call("/photos/2014422/similar?perPage=10");

		expect(response.status).toBe(200);
		const body = (await response.json()) as { items: { id: number }[] };
		expect(body.items.map((item) => item.id)).toEqual([111]);
		const params = searchUrl(spy).searchParams;
		expect(params.get("query")).toBe("Brown Rocks During Golden Hour");
		expect(params.get("orientation")).toBe("portrait");
		expect(params.has("color")).toBe(false);
		expect(params.get("per_page")).toBe("10");
	});

	it.each([
		[4000, 3000, "landscape"],
		[3000, 3000, "square"],
	])("derives orientation from %ix%i as %s", async (width, height, orientation) => {
		const spy = mockSimilar({ ...pexelsPhoto, width, height });

		await call("/photos/2014422/similar");

		expect(searchUrl(spy).searchParams.get("orientation")).toBe(orientation);
	});

	it("falls back to a broad query filtered by average color when alt is empty", async () => {
		const spy = mockSimilar({ ...pexelsPhoto, alt: "  " });

		await call("/photos/2014422/similar");

		const params = searchUrl(spy).searchParams;
		expect(params.get("query")).toBe("photo");
		expect(params.get("color")).toBe("#978E82");
	});

	it("returns 404 when the source photo does not exist", async () => {
		const spy = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("", { status: 404 }));

		const response = await call("/photos/999999999/similar");

		expect(response.status).toBe(404);
		expect(spy).toHaveBeenCalledTimes(1);
	});

	it("rejects an invalid id with 400 without calling Pexels", async () => {
		const spy = mockSimilar(pexelsPhoto);

		const response = await call("/photos/abc/similar");

		expect(response.status).toBe(400);
		expect(spy).not.toHaveBeenCalled();
	});
});
