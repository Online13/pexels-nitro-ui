import { json } from "../core/http";
import { paginationQuerySchema } from "../core/pagination";
import { parseRequest, queryOf } from "../core/params";
import type { RouteParams } from "../core/router";
import { photoIdParamsSchema, searchPhotosQuerySchema } from "./photos-dto";
import type { PhotosService } from "./photos-service";

export class PhotosController {
	constructor(private readonly photos: PhotosService) {}

	/** GET /photos/curated?page&perPage */
	async curated(request: Request): Promise<Response> {
		const pagination = parseRequest(paginationQuerySchema, queryOf(request));
		return json(await this.photos.curated(pagination));
	}

	/** GET /photos/search?query&orientation&color&page&perPage */
	async search(request: Request): Promise<Response> {
		const params = parseRequest(searchPhotosQuerySchema, queryOf(request));
		return json(await this.photos.search(params));
	}

	/** GET /photos/:id */
	async byId(params: RouteParams): Promise<Response> {
		const { id } = parseRequest(photoIdParamsSchema, params);
		return json(await this.photos.byId(id));
	}

	/** GET /photos/:id/similar?page&perPage */
	async similar(request: Request, params: RouteParams): Promise<Response> {
		const { id } = parseRequest(photoIdParamsSchema, params);
		const pagination = parseRequest(paginationQuerySchema, queryOf(request));
		return json(await this.photos.similar(id, pagination));
	}
}
