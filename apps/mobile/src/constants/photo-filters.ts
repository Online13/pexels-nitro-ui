import type { Orientation, PhotoColor } from "@nitro-ui-pexel/shared";
import type { ChipOption } from "../components/molecules/ChipGroup";
import type { Swatch } from "../components/molecules/SwatchRow";

export type OrientationFilter = Orientation | "all";

export const orientationOptions: readonly ChipOption<OrientationFilter>[] = [
  { value: "all", label: "All" },
  { value: "landscape", label: "Landscape" },
  { value: "portrait", label: "Portrait" },
  { value: "square", label: "Square" },
];

export const colorSwatches: readonly Swatch<PhotoColor>[] = [
  { value: "red", color: "#e5484d" },
  { value: "orange", color: "#f5873a" },
  { value: "yellow", color: "#f5c842" },
  { value: "green", color: "#3ea66b" },
  { value: "turquoise", color: "#2bb5b0" },
  { value: "blue", color: "#3b7dd8" },
  { value: "violet", color: "#7c5bd6" },
  { value: "pink", color: "#e86aa3" },
  { value: "brown", color: "#8b5a3c" },
  { value: "black", color: "#1f2328" },
  { value: "gray", color: "#9aa1ab" },
  { value: "white", color: "#ffffff" },
];
