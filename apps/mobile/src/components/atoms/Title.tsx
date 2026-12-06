import type { ComponentProps } from "react";
import type { TypographyVariant } from "../../theme";
import { BaseText } from "../core/BaseText";
import type { DistributiveOmit } from "../../utils/types";

export type TitleSize = "large" | "medium" | "small";

const titleTokens = {
  large: "largeTitle",
  medium: "title",
  small: "heading",
} as const satisfies Record<TitleSize, TypographyVariant>;

type Props = DistributiveOmit<ComponentProps<typeof BaseText>, "token"> & {
  size?: TitleSize;
};

export function Title({ size = "small", ...props }: Props) {
  return <BaseText {...props} token={titleTokens[size]} />;
}
