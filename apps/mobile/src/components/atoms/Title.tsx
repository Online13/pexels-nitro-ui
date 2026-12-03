import type { TypographyVariant } from "../../theme";
import { TypographyText, type TypographyTextProps } from "./Text";

export type TitleSize = "large" | "medium" | "small";

const titleTokens = {
  large: "largeTitle",
  medium: "title",
  small: "heading",
} as const satisfies Record<TitleSize, TypographyVariant>;

interface Props extends TypographyTextProps {
  size?: TitleSize;
}

export function Title({ size = "small", ...props }: Props) {
  return <TypographyText {...props} token={titleTokens[size]} />;
}
