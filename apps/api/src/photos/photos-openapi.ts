import { ORIENTATIONS, PHOTO_COLORS } from "@nitro-ui-pexel/shared";
import { apiErrorResponse, errorResponses, jsonResponse, ref, type OpenApiComponents, type OpenApiOperation } from "../core/openapi";

const PHOTO_SIZES = ["original", "large2x", "large", "medium", "small", "portrait", "landscape", "tiny"];

const paginatedPhotos = jsonResponse("A page of photos", ref("schemas/PaginatedPhotos"));

export const photosComponents: OpenApiComponents = {
	parameters: {
		id: { name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 }, example: 2014422 },
	},
	responses: {
		NotFound: apiErrorResponse("Photo not found"),
	},
	schemas: {
		Photo: {
			type: "object",
			required: ["id", "width", "height", "url", "alt", "avgColor", "photographer", "src"],
			properties: {
				id: { type: "integer" },
				width: { type: "integer", description: "Original width in pixels" },
				height: { type: "integer", description: "Original height in pixels" },
				url: { type: "string", format: "uri", description: "Photo page on pexels.com" },
				alt: { type: "string", description: "Text description, can be empty" },
				avgColor: { type: "string", example: "#7A8B6F" },
				photographer: {
					type: "object",
					required: ["id", "name", "url"],
					properties: {
						id: { type: "integer" },
						name: { type: "string" },
						url: { type: "string", format: "uri" },
					},
				},
				src: {
					type: "object",
					required: PHOTO_SIZES,
					properties: Object.fromEntries(PHOTO_SIZES.map((size) => [size, { type: "string", format: "uri" }])),
				},
			},
		},
		PaginatedPhotos: {
			type: "object",
			required: ["items", "page", "perPage", "totalResults", "nextPage"],
			properties: {
				items: { type: "array", items: ref("schemas/Photo") },
				page: { type: "integer" },
				perPage: { type: "integer" },
				totalResults: { type: "integer" },
				nextPage: { type: ["integer", "null"], description: "Null on the last page" },
			},
		},
	},
};

export const curatedDocs: OpenApiOperation = {
	summary: "Curated photos",
	operationId: "getCurated",
	parameters: [ref("parameters/page"), ref("parameters/perPage")],
	responses: { "200": paginatedPhotos, ...errorResponses },
};

export const searchDocs: OpenApiOperation = {
	summary: "Search photos",
	operationId: "searchPhotos",
	parameters: [
		{ name: "query", in: "query", required: true, schema: { type: "string", minLength: 1 }, example: "ocean" },
		{ name: "orientation", in: "query", schema: { type: "string", enum: ORIENTATIONS } },
		{ name: "color", in: "query", schema: { type: "string", enum: PHOTO_COLORS } },
		ref("parameters/page"),
		ref("parameters/perPage"),
	],
	responses: { "200": paginatedPhotos, ...errorResponses },
};

export const photoByIdDocs: OpenApiOperation = {
	summary: "Photo by id",
	operationId: "getPhoto",
	parameters: [ref("parameters/id")],
	responses: {
		"200": jsonResponse("The photo", ref("schemas/Photo")),
		"404": ref("responses/NotFound"),
		...errorResponses,
	},
};

export const similarDocs: OpenApiOperation = {
	summary: "Photos similar to a photo",
	description:
		"Approximation: searches the photo's alt text with the same orientation, or a broad query filtered by its average color when alt is empty. The source photo is excluded, so a page can hold one item fewer than perPage.",
	operationId: "getSimilarPhotos",
	parameters: [ref("parameters/id"), ref("parameters/page"), ref("parameters/perPage")],
	responses: { "200": paginatedPhotos, "404": ref("responses/NotFound"), ...errorResponses },
};
