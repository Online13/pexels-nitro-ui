import { describe, expect, it } from "vitest";
import * as z from "zod";
import { HttpError } from "../../src/core/http";
import { parseRequest, positiveInt, queryOf } from "../../src/core/params";

describe("queryOf", () => {
	it("treats empty values as absent and keeps the first value of a repeated name", () => {
		const query = queryOf(new Request("http://api.test/x?a=1&b=&a=2&c=3"));

		expect(query).toEqual({ a: "1", c: "3" });
	});
});

describe("parseRequest", () => {
	const schema = z.object({ page: positiveInt() });

	it("returns the parsed output", () => {
		expect(parseRequest(schema, { page: "3" })).toEqual({ page: 3 });
	});

	it.each(["0", "-1", "abc", "1.5", "99999999999999999999"])("rejects page=%s with a 400 naming it", (page) => {
		let error: unknown;
		try {
			parseRequest(schema, { page });
		} catch (caught) {
			error = caught;
		}

		expect(error).toBeInstanceOf(HttpError);
		expect(error).toMatchObject({ code: "bad_request", message: "page must be a positive integer" });
	});
});
