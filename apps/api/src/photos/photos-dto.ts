import { ORIENTATIONS, PHOTO_COLORS } from "@nitro-ui-pexel/shared";
import * as z from "zod";
import { paginatedSchema, paginationQuerySchema } from "../core/pagination";
import { positiveInt } from "../core/params";

export const photoIdParamsSchema = z.object({
	id: positiveInt().meta({ example: 2014422 }),
});

export const searchPhotosQuerySchema = z.object({
	query: z.string({ error: "is required" }).trim().min(1, { error: "is required" }).meta({ example: "ocean" }),
	orientation: z.enum(ORIENTATIONS, { error: `must be one of: ${ORIENTATIONS.join(", ")}` }).optional(),
	color: z.enum(PHOTO_COLORS, { error: `must be one of: ${PHOTO_COLORS.join(", ")}` }).optional(),
	...paginationQuerySchema.shape,
});

export type SearchPhotosDto = z.output<typeof searchPhotosQuerySchema>;

export const photoSchema = z
	.object({
		id: z.number().int(),
		width: z.number().int().meta({ description: "Original width in pixels" }),
		height: z.number().int().meta({ description: "Original height in pixels" }),
		url: z.url().meta({ description: "Photo page on pexels.com" }),
		alt: z.string().meta({ description: "Text description, can be empty" }),
		avgColor: z.string().meta({ example: "#7A8B6F" }),
		photographer: z.object({
			id: z.number().int(),
			name: z.string(),
			url: z.url(),
		}),
		src: z.object({
			original: z.url(),
			large2x: z.url(),
			large: z.url(),
			medium: z.url(),
			small: z.url(),
			portrait: z.url(),
			landscape: z.url(),
			tiny: z.url(),
		}),
	})
	.meta({ id: "Photo" });

export const paginatedPhotosSchema = paginatedSchema(photoSchema).meta({ id: "PaginatedPhotos" });
