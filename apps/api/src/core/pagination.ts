import { PER_PAGE_DEFAULT, PER_PAGE_MAX } from "@nitro-ui-pexel/shared";
import * as z from "zod";
import { positiveInt } from "./params";

/** `page` and `perPage` query parameters. `perPage` is capped at `PER_PAGE_MAX`. */
export const paginationQuerySchema = z.object({
	page: positiveInt().default(1),
	perPage: positiveInt()
		.default(PER_PAGE_DEFAULT)
		.meta({ description: `Values above ${PER_PAGE_MAX} are capped.` })
		.transform((perPage) => Math.min(perPage, PER_PAGE_MAX)),
});

export type Pagination = z.output<typeof paginationQuerySchema>;

/** A page of `item`, as `Paginated<T>` in the shared contract. */
export function paginatedSchema<T extends z.ZodType>(item: T) {
	return z.object({
		items: z.array(item),
		page: z.number().int(),
		perPage: z.number().int(),
		totalResults: z.number().int(),
		nextPage: z.number().int().nullable().meta({ description: "Null on the last page" }),
	});
}
