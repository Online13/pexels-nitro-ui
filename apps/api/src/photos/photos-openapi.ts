import { apiErrorResponse, errorResponses, jsonResponse, type OpenApiOperation } from "../core/openapi";
import { paginationQuerySchema } from "../core/pagination";
import { paginatedPhotosSchema, photoIdParamsSchema, photoSchema, searchPhotosQuerySchema } from "./photos-dto";

const paginatedPhotos = jsonResponse("A page of photos", paginatedPhotosSchema);
const notFound = apiErrorResponse("NotFound", "Photo not found");

export const curatedDocs: OpenApiOperation = {
	summary: "Curated photos",
	operationId: "getCurated",
	requestParams: { query: paginationQuerySchema },
	responses: { "200": paginatedPhotos, ...errorResponses },
};

export const searchDocs: OpenApiOperation = {
	summary: "Search photos",
	operationId: "searchPhotos",
	requestParams: { query: searchPhotosQuerySchema },
	responses: { "200": paginatedPhotos, ...errorResponses },
};

export const photoByIdDocs: OpenApiOperation = {
	summary: "Photo by id",
	operationId: "getPhoto",
	requestParams: { path: photoIdParamsSchema },
	responses: { "200": jsonResponse("The photo", photoSchema), "404": notFound, ...errorResponses },
};

export const similarDocs: OpenApiOperation = {
	summary: "Photos similar to a photo",
	description:
		"Approximation: searches the photo's alt text with the same orientation, or a broad query filtered by its average color when alt is empty. The source photo is excluded, so a page can hold one item fewer than perPage.",
	operationId: "getSimilarPhotos",
	requestParams: { path: photoIdParamsSchema, query: paginationQuerySchema },
	responses: { "200": paginatedPhotos, "404": notFound, ...errorResponses },
};
