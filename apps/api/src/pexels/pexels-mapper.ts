import type { Paginated, Photo } from "@nitro-ui-pexel/shared";
import type { PexelsPhoto, PexelsPhotoPage } from "./pexels-types";

export function mapPhoto(photo: PexelsPhoto): Photo {
	return {
		id: photo.id,
		width: photo.width,
		height: photo.height,
		url: photo.url,
		alt: photo.alt ?? "",
		avgColor: photo.avg_color ?? "#000000",
		photographer: {
			id: photo.photographer_id,
			name: photo.photographer,
			url: photo.photographer_url,
		},
		src: {
			original: photo.src.original,
			large2x: photo.src.large2x,
			large: photo.src.large,
			medium: photo.src.medium,
			small: photo.src.small,
			portrait: photo.src.portrait,
			landscape: photo.src.landscape,
			tiny: photo.src.tiny,
		},
	};
}

export function mapPhotoPage(page: PexelsPhotoPage): Paginated<Photo> {
	return {
		items: page.photos.map(mapPhoto),
		page: page.page,
		perPage: page.per_page,
		totalResults: page.total_results ?? 0,
		nextPage: page.next_page ? page.page + 1 : null,
	};
}
