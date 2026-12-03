import { Text as NativeText, type TextProps as NativeTextProps } from "nitro-ui-renderer";
import { typography, useTheme, type Theme, type TypographyVariant } from "../../theme";

export type TextColor = "primary" | "secondary" | "accent" | "onAccent" | "inverse";

const colorTokens: Record<TextColor, keyof Theme> = {
  primary: "text",
  secondary: "textSecondary",
  accent: "accent",
  onAccent: "onAccent",
  inverse: "background",
};

const defaultColors: Partial<Record<TypographyVariant, TextColor>> = {
  secondary: "secondary",
  caption: "secondary",
};

export type TextProps = Omit<
  NativeTextProps,
  "color" | "fontSize" | "fontWeight" | "lineHeight" | "font"
> & {
  variant?: TypographyVariant;
  color?: TextColor;
  weight?: NativeTextProps["fontWeight"];
};

export function Text({ variant = "body", color, weight, ...props }: TextProps) {
  const theme = useTheme();
  const token = typography[variant];
  const resolved = color ?? defaultColors[variant] ?? "primary";
  return (
    <NativeText
      {...props}
      fontSize={token.fontSize}
      lineHeight={token.lineHeight}
      fontWeight={weight ?? token.fontWeight}
      color={theme[colorTokens[resolved]]}
    />
  );
}
