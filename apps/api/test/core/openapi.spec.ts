import { describe, expect, it } from "vitest";
import { mergeComponents, toOpenApiPath } from "../../src/core/openapi";

describe("toOpenApiPath", () => {
	it.each([
		["/photos/curated", "/photos/curated"],
		["/photos/:id", "/photos/{id}"],
		["/photos/:id/similar", "/photos/{id}/similar"],
	])("%s → %s", (path, expected) => {
		expect(toOpenApiPath(path)).toBe(expected);
	});
});

describe("mergeComponents", () => {
	it("merges each section across features", () => {
		const merged = mergeComponents([
			{ schemas: { A: { type: "string" } } },
			{ schemas: { B: { type: "integer" } }, parameters: { id: { name: "id" } } },
		]);

		expect(merged).toEqual({
			parameters: { id: { name: "id" } },
			responses: {},
			schemas: { A: { type: "string" }, B: { type: "integer" } },
		});
	});

	it("throws when two features declare the same component", () => {
		expect(() => mergeComponents([{ schemas: { Photo: {} } }, { schemas: { Photo: {} } }])).toThrow(
			"Duplicate OpenAPI component schemas/Photo",
		);
	});
});
