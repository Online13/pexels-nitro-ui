import type { PexelsPhoto, PexelsPhotoPage } from "../src/pexels/pexels-types";

export const pexelsPhoto: PexelsPhoto = {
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

export function pexelsPage(overrides: Partial<PexelsPhotoPage> = {}): PexelsPhotoPage {
	return {
		photos: [pexelsPhoto],
		page: 1,
		per_page: 15,
		total_results: 8000,
		next_page: "https://api.pexels.com/v1/curated/?page=2&per_page=15",
		...overrides,
	};
}
