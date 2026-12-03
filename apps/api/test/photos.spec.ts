import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import { dispatch } from "../src/index";
import { pexelsPage, pexelsPhoto } from "./fixtures";

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

function call(path: string) {
	return dispatch(new IncomingRequest(`http://api.test${path}`), env);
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
});
