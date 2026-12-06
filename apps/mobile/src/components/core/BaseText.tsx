import { Text as NativeText, type TextProps as NativeTextProps } from "nitro-ui-renderer";
import { typography, useTheme, type Theme, type TypographyVariant } from "../../theme";
import type { DistributiveOmit } from "../../utils/types";

type TextColor = "primary" | "secondary" | "accent" | "onAccent" | "onPrimary" | "onPhoto" | "inverse";

const colorTokens: Record<TextColor, keyof Theme> = {
  primary: "text",
  secondary: "textSecondary",
  accent: "accent",
  onAccent: "onAccent",
  onPrimary: "onPrimary",
  onPhoto: "onPhoto",
  inverse: "background",
};

type Props = DistributiveOmit<NativeTextProps, "color" | "fontSize" | "fontWeight" | "lineHeight" | "font"> & {
  token: TypographyVariant;
  color?: TextColor;
  weight?: NativeTextProps["fontWeight"];
};

export function BaseText({ token, color = "primary", weight, ...props }: Props) {
  const theme = useTheme();
  const style = typography[token];
  return (
    <NativeText
      {...props}
      fontSize={style.fontSize}
      lineHeight={style.lineHeight}
      fontWeight={weight ?? style.fontWeight}
      color={theme[colorTokens[color]]}
    />
  );
}
