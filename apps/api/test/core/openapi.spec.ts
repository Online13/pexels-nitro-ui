import { describe, expect, it } from "vitest";
import { toOpenApiPath } from "../../src/core/openapi";

describe("toOpenApiPath", () => {
	it.each([
		["/photos/curated", "/photos/curated"],
		["/photos/:id", "/photos/{id}"],
		["/photos/:id/similar", "/photos/{id}/similar"],
	])("%s → %s", (path, expected) => {
		expect(toOpenApiPath(path)).toBe(expected);
	});
});
