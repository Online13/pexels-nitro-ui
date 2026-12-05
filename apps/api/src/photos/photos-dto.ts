import { isOrientation, isPhotoColor, ORIENTATIONS, PHOTO_COLORS, type Orientation, type PhotoColor } from "@nitro-ui-pexel/shared";
import { HttpError } from "../core/http";
import { parseEnum, parsePagination, parsePositiveInt, type Pagination } from "../core/params";

export type SearchPhotosDto = Pagination & {
	query: string;
	orientation?: Orientation;
	color?: PhotoColor;
};

/** Reads `/photos/search` query parameters. Throws 400 on a missing query or an invalid parameter. */
export function parseSearchPhotos(searchParams: URLSearchParams): SearchPhotosDto {
	const query = searchParams.get("query")?.trim();
	if (!query) throw new HttpError("bad_request", "query is required");

	const orientation = parseEnum(searchParams, "orientation", ORIENTATIONS, isOrientation);
	const color = parseEnum(searchParams, "color", PHOTO_COLORS, isPhotoColor);
	return { query, orientation, color, ...parsePagination(searchParams) };
}

/** Reads a photo id from a path segment. Throws 400 when it is not a positive integer. */
export function parsePhotoId(raw: string | undefined): number {
	return parsePositiveInt(raw ?? "", "id");
}
