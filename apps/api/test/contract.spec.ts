import type { ApiError, PageParams, Paginated, Photo, SearchPhotosParams } from "@nitro-ui-pexel/shared";
import { describe, expectTypeOf, it } from "vitest";
import type * as z from "zod";
import type { apiErrorSchema } from "../src/core/openapi";
import type { paginationQuerySchema } from "../src/core/pagination";
import type { paginatedPhotosSchema, photoSchema, searchPhotosQuerySchema } from "../src/photos/photos-dto";

/** Flattens an intersection so type equality compares plain object types. */
type Simplify<T> = { [K in keyof T]: T[K] };

// Checked by `bun run typecheck`: the API schemas, which drive validation and /openapi.json,
// must describe exactly the types the mobile app uses from @nitro-ui-pexel/shared.
describe("API schemas match the shared contract", () => {
	it("responses", () => {
		expectTypeOf<z.output<typeof photoSchema>>().toEqualTypeOf<Photo>();
		expectTypeOf<z.output<typeof paginatedPhotosSchema>>().toEqualTypeOf<Paginated<Photo>>();
		expectTypeOf<z.output<typeof apiErrorSchema>>().toEqualTypeOf<ApiError>();
	});

	it("query parameters", () => {
		expectTypeOf<keyof z.input<typeof paginationQuerySchema>>().toEqualTypeOf<keyof PageParams>();
		expectTypeOf<keyof z.input<typeof searchPhotosQuerySchema>>().toEqualTypeOf<keyof SearchPhotosParams>();
		expectTypeOf<z.output<typeof searchPhotosQuerySchema>>().toEqualTypeOf<
			Simplify<Omit<SearchPhotosParams, keyof PageParams> & Required<PageParams>>
		>();
	});
});
