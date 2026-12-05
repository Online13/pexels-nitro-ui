import { json } from "../core/http";
import { parsePagination } from "../core/params";
import type { RouteParams } from "../core/router";
import { parsePhotoId, parseSearchPhotos } from "./photos-dto";
import type { PhotosService } from "./photos-service";

export class PhotosController {
	constructor(private readonly photos: PhotosService) {}

	/** GET /photos/curated?page&perPage */
	async curated(request: Request): Promise<Response> {
		const pagination = parsePagination(new URL(request.url).searchParams);
		return json(await this.photos.curated(pagination));
	}

	/** GET /photos/search?query&orientation&color&page&perPage */
	async search(request: Request): Promise<Response> {
		const params = parseSearchPhotos(new URL(request.url).searchParams);
		return json(await this.photos.search(params));
	}

	/** GET /photos/:id */
	async byId(params: RouteParams): Promise<Response> {
		const id = parsePhotoId(params.id);
		return json(await this.photos.byId(id));
	}

	/** GET /photos/:id/similar?page&perPage */
	async similar(request: Request, params: RouteParams): Promise<Response> {
		const id = parsePhotoId(params.id);
		const pagination = parsePagination(new URL(request.url).searchParams);
		return json(await this.photos.similar(id, pagination));
	}
}
