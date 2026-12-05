import type { Orientation, Paginated, Photo } from "@nitro-ui-pexel/shared";
import type { Pagination } from "../core/pagination";
import { mapPhoto, mapPhotoPage } from "../pexels/pexels-mapper";
import type { PexelsService } from "../pexels/pexels-service";
import type { PexelsPhoto } from "../pexels/pexels-types";
import type { SearchPhotosDto } from "./photos-dto";

/** Query used when a photo has no alt text. Pexels search requires a non-empty query. */
const FALLBACK_SIMILAR_QUERY = "photo";

export class PhotosService {
	constructor(private readonly pexels: PexelsService) {}

	async curated(pagination: Pagination): Promise<Paginated<Photo>> {
		return mapPhotoPage(await this.pexels.curated(pagination));
	}

	async search(params: SearchPhotosDto): Promise<Paginated<Photo>> {
		return mapPhotoPage(await this.pexels.search(params));
	}

	async byId(id: number): Promise<Photo> {
		return mapPhoto(await this.pexels.photo(id));
	}

	/**
	 * Pexels has no "similar photos" endpoint. Approximation: search with the photo's alt text
	 * and the same orientation. Without alt text, search a broad query filtered by the photo's
	 * average color. The source photo is removed from the results.
	 */
	async similar(id: number, { page, perPage }: Pagination): Promise<Paginated<Photo>> {
		const photo = await this.pexels.photo(id);
		const alt = photo.alt?.trim();

		const result = await this.pexels.search({
			query: alt || FALLBACK_SIMILAR_QUERY,
			orientation: orientationOf(photo),
			color: alt ? undefined : (photo.avg_color ?? undefined),
			page,
			perPage,
		});

		const similar = mapPhotoPage(result);
		return { ...similar, items: similar.items.filter((item) => item.id !== id) };
	}
}

function orientationOf({ width, height }: PexelsPhoto): Orientation {
	if (width > height) return "landscape";
	if (width < height) return "portrait";
	return "square";
}
