import { describe, expect, it } from "vitest";
import { mapPhoto, mapPhotoPage } from "../../src/pexels/pexels-mapper";
import { pexelsPhoto } from "../fixtures";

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
