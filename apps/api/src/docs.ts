import { ORIENTATIONS, PER_PAGE_DEFAULT, PER_PAGE_MAX, PHOTO_COLORS } from "@nitro-ui-pexel/shared";
import { json, STATUS_BY_CODE } from "./http";

const ref = (name: string) => ({ $ref: `#/components/${name}` });

const errorResponses = {
	"400": ref("responses/BadRequest"),
	"429": ref("responses/RateLimited"),
	"500": ref("responses/InternalError"),
	"502": ref("responses/UpstreamError"),
};

const paginatedPhotos = {
	description: "A page of photos",
	content: { "application/json": { schema: ref("schemas/PaginatedPhotos") } },
};

/** OpenAPI description of every route in the router. Served at `/openapi.json`. */
export const openApiSpec = {
	openapi: "3.1.0",
	info: {
		title: "nitro pexel API",
		version: "1.0.0",
		description: "Proxy of the Pexels API for the nitro pexel app. Every route is GET only.",
	},
	paths: {
		"/photos/curated": {
			get: {
				summary: "Curated photos",
				operationId: "getCurated",
				parameters: [ref("parameters/page"), ref("parameters/perPage")],
				responses: { "200": paginatedPhotos, ...errorResponses },
			},
		},
		"/photos/search": {
			get: {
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
			},
		},
		"/photos/{id}": {
			get: {
				summary: "Photo by id",
				operationId: "getPhoto",
				parameters: [ref("parameters/id")],
				responses: {
					"200": {
						description: "The photo",
						content: { "application/json": { schema: ref("schemas/Photo") } },
					},
					"404": ref("responses/NotFound"),
					...errorResponses,
				},
			},
		},
		"/photos/{id}/similar": {
			get: {
				summary: "Photos similar to a photo",
				description:
					"Approximation: searches the photo's alt text with the same orientation, or a broad query filtered by its average color when alt is empty. The source photo is excluded, so a page can hold one item fewer than perPage.",
				operationId: "getSimilarPhotos",
				parameters: [ref("parameters/id"), ref("parameters/page"), ref("parameters/perPage")],
				responses: { "200": paginatedPhotos, "404": ref("responses/NotFound"), ...errorResponses },
			},
		},
	},
	components: {
		parameters: {
			id: {
				name: "id",
				in: "path",
				required: true,
				schema: { type: "integer", minimum: 1 },
				example: 2014422,
			},
			page: { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
			perPage: {
				name: "perPage",
				in: "query",
				description: `Values above ${PER_PAGE_MAX} are capped.`,
				schema: { type: "integer", minimum: 1, default: PER_PAGE_DEFAULT },
			},
		},
		responses: {
			BadRequest: errorResponse("Invalid or missing parameter"),
			NotFound: errorResponse("Photo not found"),
			RateLimited: errorResponse("Pexels rate limit reached"),
			UpstreamError: errorResponse("Pexels failed or returned an unexpected response"),
			InternalError: errorResponse("Server misconfiguration or bug"),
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
						required: ["original", "large2x", "large", "medium", "small", "portrait", "landscape", "tiny"],
						properties: Object.fromEntries(
							["original", "large2x", "large", "medium", "small", "portrait", "landscape", "tiny"].map(
								(size) => [size, { type: "string", format: "uri" }],
							),
						),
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
			ApiError: {
				type: "object",
				required: ["error"],
				properties: {
					error: {
						type: "object",
						required: ["code", "message"],
						properties: {
							code: { type: "string", enum: Object.keys(STATUS_BY_CODE) },
							message: { type: "string" },
						},
					},
				},
			},
		},
	},
};

function errorResponse(description: string) {
	return { description, content: { "application/json": { schema: ref("schemas/ApiError") } } };
}

const SWAGGER_UI = "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.36.0";

const DOCS_HTML = `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>nitro pexel API</title>
	<link rel="stylesheet" href="${SWAGGER_UI}/swagger-ui.css" integrity="sha384-z/AtSaOHGn5MJ5auAHXUypohywlIWLBZo1jeGmhdpVIbCnFhxAH92cwdV41oyINc" crossorigin="anonymous" />
</head>
<body>
	<div id="swagger-ui"></div>
	<script src="${SWAGGER_UI}/swagger-ui-bundle.js" integrity="sha384-fUpRgC19yPykTqzdrUbdAg8NTiu16NEKf9U12J+IJWCg8/1mEI8f2+PEIz60Wyd+" crossorigin="anonymous"></script>
	<script>
		window.ui = SwaggerUIBundle({ url: "/openapi.json", dom_id: "#swagger-ui" });
	</script>
</body>
</html>
`;

/** GET /openapi.json */
export async function getOpenApiSpec(): Promise<Response> {
	return json(openApiSpec);
}

/** GET /docs: Swagger UI for `/openapi.json`. */
export async function getDocs(): Promise<Response> {
	return new Response(DOCS_HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
