import * as z from "zod";
import { HttpError } from "./http";

/** Positive integer read from a query string or a path segment. */
export function positiveInt() {
	return z.coerce.number({ error: "must be a positive integer" }).int().min(1);
}

/** Query parameters as an object. Empty values count as absent; a repeated name keeps its first value. */
export function queryOf(request: Request): Record<string, string> {
	const query = new Map<string, string>();
	for (const [name, value] of new URL(request.url).searchParams) {
		if (value !== "" && !query.has(name)) query.set(name, value);
	}
	return Object.fromEntries(query);
}

/** Validates request input against a schema. Throws 400 naming the first invalid parameter. */
export function parseRequest<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
	const result = schema.safeParse(input);
	if (result.success) return result.data;
	const [issue] = result.error.issues;
	throw new HttpError("bad_request", `${issue.path.join(".")} ${issue.message}`);
}
