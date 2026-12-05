import { json } from "../core/http";
import type { DocsService } from "./docs-service";

export class DocsController {
	constructor(private readonly docs: DocsService) {}

	/** GET /openapi.json */
	openApiSpec(): Response {
		return json(this.docs.getOpenApiSpec());
	}

	/** GET /docs: Swagger UI for `/openapi.json`. */
	swaggerUi(): Response {
		return new Response(this.docs.getSwaggerUiHtml(), {
			headers: { "Content-Type": "text/html; charset=utf-8" },
		});
	}
}
