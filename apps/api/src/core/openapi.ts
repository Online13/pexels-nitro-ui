import type { ApiErrorCode } from "@nitro-ui-pexel/shared";
import * as z from "zod";
import type { ZodOpenApiOperationObject, ZodOpenApiResponseObject } from "zod-openapi";
import { STATUS_BY_CODE } from "./http";

/** OpenAPI operation of a GET route, described with Zod schemas. The path and method come from the route. */
export type OpenApiOperation = ZodOpenApiOperationObject;

const API_ERROR_CODES = Object.keys(STATUS_BY_CODE) as [ApiErrorCode, ...ApiErrorCode[]];

/** Body of every error response, as `ApiError` in the shared contract. */
export const apiErrorSchema = z
	.object({ error: z.object({ code: z.enum(API_ERROR_CODES), message: z.string() }) })
	.meta({ id: "ApiError" });

/** Response with a JSON body of the given schema. */
export function jsonResponse(description: string, schema: z.ZodType): ZodOpenApiResponseObject {
	return { description, content: { "application/json": { schema } } };
}

/** Error response, registered as the `id` component. */
export function apiErrorResponse(id: string, description: string): ZodOpenApiResponseObject {
	return { ...jsonResponse(description, apiErrorSchema), id };
}

/** Errors any route can return. Spread into an operation's `responses`. */
export const errorResponses = {
	"400": apiErrorResponse("BadRequest", "Invalid or missing parameter"),
	"429": apiErrorResponse("RateLimited", "Pexels rate limit reached"),
	"500": apiErrorResponse("InternalError", "Server misconfiguration or bug"),
	"502": apiErrorResponse("UpstreamError", "Pexels failed or returned an unexpected response"),
};

/** Converts a `URLPattern` path to an OpenAPI path: `/photos/:id` becomes `/photos/{id}`. */
export function toOpenApiPath(path: string): string {
	return path.replace(/:(\w+)/g, "{$1}");
}
