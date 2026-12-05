import { mergeComponents, toOpenApiPath, type OpenApiComponents } from "../core/openapi";
import type { Route } from "../core/router";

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

/** Builds the API docs from what each feature declares: route operations and shared components. */
export class DocsService {
	constructor(
		private readonly routes: readonly Route[],
		private readonly components: readonly OpenApiComponents[],
	) {}

	/** OpenAPI spec of every route that declares `docs`. Served at `/openapi.json`. */
	getOpenApiSpec() {
		return {
			openapi: "3.1.0",
			info: {
				title: "nitro pexel API",
				version: "1.0.0",
				description: "Proxy of the Pexels API for the nitro pexel app. Every route is GET only.",
			},
			paths: Object.fromEntries(
				this.routes.flatMap((route) => (route.docs ? [[toOpenApiPath(route.path), { get: route.docs }]] : [])),
			),
			components: mergeComponents(this.components),
		};
	}

	/** Swagger UI page for `/openapi.json`. */
	getSwaggerUiHtml(): string {
		return DOCS_HTML;
	}
}
