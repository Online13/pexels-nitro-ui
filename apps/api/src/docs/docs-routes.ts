import type { Route } from "../core/router";
import type { DocsController } from "./docs-controller";

export function docsRoutes(controller: DocsController): Route[] {
	return [
		{ path: "/openapi.json", handler: () => controller.openApiSpec() },
		{ path: "/docs", handler: () => controller.swaggerUi() },
	];
}
