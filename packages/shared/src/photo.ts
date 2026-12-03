import type { PageParams } from "./pagination";

export const ORIENTATIONS = ["landscape", "portrait", "square"] as const;
export type Orientation = (typeof ORIENTATIONS)[number];

export const PHOTO_COLORS = [
  "red",
  "orange",
  "yellow",
  "green",
  "turquoise",
  "blue",
  "violet",
  "pink",
  "brown",
  "black",
  "gray",
  "white",
] as const;
export type PhotoColor = (typeof PHOTO_COLORS)[number];

export function isOrientation(value: string): value is Orientation {
  return (ORIENTATIONS as readonly string[]).includes(value);
}

export function isPhotoColor(value: string): value is PhotoColor {
  return (PHOTO_COLORS as readonly string[]).includes(value);
}

export type Photographer = {
  id: number;
  name: string;
  /** Photographer page on pexels.com. */
  url: string;
};

/** Image URLs in the sizes Pexels serves. */
export type PhotoSrc = {
  /** Full resolution. Use for downloads. */
  original: string;
  /** 940x650 at DPR 2. */
  large2x: string;
  /** 940x650 at DPR 1. */
  large: string;
  /** Height 350. */
  medium: string;
  /** Height 130. */
  small: string;
  /** 800x1200 crop. */
  portrait: string;
  /** 1200x627 crop. */
  landscape: string;
  /** 280x200 crop. */
  tiny: string;
};

export type Photo = {
  id: number;
  /** Original width in pixels. */
  width: number;
  /** Original height in pixels. */
  height: number;
  /** Photo page on pexels.com. Use for "View on Pexels" and sharing. */
  url: string;
  /** Text description. Can be empty. */
  alt: string;
  /** Average color as hex, e.g. "#7A8B6F". Use as a loading placeholder. */
  avgColor: string;
  photographer: Photographer;
  src: PhotoSrc;
};

export type SearchPhotosParams = PageParams & {
  query: string;
  orientation?: Orientation;
  color?: PhotoColor;
};
