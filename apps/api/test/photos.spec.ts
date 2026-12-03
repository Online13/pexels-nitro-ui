import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import worker from "../src/index";
import { pexelsPage } from "./fixtures";

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

function call(path: string) {
	return worker.fetch(new IncomingRequest(`http://api.test${path}`), env);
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
