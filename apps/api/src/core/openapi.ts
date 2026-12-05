import { PER_PAGE_DEFAULT, PER_PAGE_MAX } from "@nitro-ui-pexel/shared";
import { STATUS_BY_CODE } from "./http";

/** OpenAPI 3.1 operation of a GET route. The path and method come from the route. */
export type OpenApiOperation = {
	summary: string;
	description?: string;
	operationId: string;
	parameters?: unknown[];
	responses: Record<string, unknown>;
};

/** Reusable OpenAPI components a feature contributes to the spec. */
export type OpenApiComponents = {
	parameters?: Record<string, unknown>;
	responses?: Record<string, unknown>;
	schemas?: Record<string, unknown>;
};

const SECTIONS = ["parameters", "responses", "schemas"] as const;

/** `$ref` to a component, e.g. `ref("schemas/Photo")`. */
export function ref(name: string) {
	return { $ref: `#/components/${name}` };
}

/** Response with a JSON body of the given schema. */
export function jsonResponse(description: string, schema: unknown) {
	return { description, content: { "application/json": { schema } } };
}

/** Errors any route can return. Spread into an operation's `responses`. */
export const errorResponses = {
	"400": ref("responses/BadRequest"),
	"429": ref("responses/RateLimited"),
	"500": ref("responses/InternalError"),
	"502": ref("responses/UpstreamError"),
};

/** Components shared by every feature: errors and pagination parameters. */
export const coreComponents: OpenApiComponents = {
	parameters: {
		page: { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
		perPage: {
			name: "perPage",
			in: "query",
			description: `Values above ${PER_PAGE_MAX} are capped.`,
			schema: { type: "integer", minimum: 1, default: PER_PAGE_DEFAULT },
		},
	},
	responses: {
		BadRequest: apiErrorResponse("Invalid or missing parameter"),
		RateLimited: apiErrorResponse("Pexels rate limit reached"),
		UpstreamError: apiErrorResponse("Pexels failed or returned an unexpected response"),
		InternalError: apiErrorResponse("Server misconfiguration or bug"),
	},
	schemas: {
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
};

/** Response with an `ApiError` body. */
export function apiErrorResponse(description: string) {
	return jsonResponse(description, ref("schemas/ApiError"));
}

/** Converts a `URLPattern` path to an OpenAPI path: `/photos/:id` becomes `/photos/{id}`. */
export function toOpenApiPath(path: string): string {
	return path.replace(/:(\w+)/g, "{$1}");
}

/** Merges feature components. Throws when two features declare the same component. */
export function mergeComponents(list: readonly OpenApiComponents[]): Required<OpenApiComponents> {
	const merged: Required<OpenApiComponents> = { parameters: {}, responses: {}, schemas: {} };
	for (const components of list) {
		for (const section of SECTIONS) {
			for (const [name, value] of Object.entries(components[section] ?? {})) {
				if (name in merged[section]) throw new Error(`Duplicate OpenAPI component ${section}/${name}`);
				merged[section][name] = value;
			}
		}
	}
	return merged;
}
