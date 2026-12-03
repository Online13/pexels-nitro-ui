import { Text as NativeText, type TextProps as NativeTextProps } from "nitro-ui-renderer";
import { typography, useTheme, type Theme, type TypographyVariant } from "../../theme";

type TextColor = "primary" | "secondary" | "accent" | "onAccent" | "inverse";

const colorTokens: Record<TextColor, keyof Theme> = {
  primary: "text",
  secondary: "textSecondary",
  accent: "accent",
  onAccent: "onAccent",
  inverse: "background",
};

export interface TypographyTextProps
  extends Omit<NativeTextProps, "color" | "fontSize" | "fontWeight" | "lineHeight" | "font"> {
  color?: TextColor;
  weight?: NativeTextProps["fontWeight"];
}

interface TokenTextProps extends TypographyTextProps {
  token: TypographyVariant;
}

export function TypographyText({
  token,
  color = "primary",
  weight,
  ...props
}: TokenTextProps) {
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

export type TextVariant = "body" | "strong" | "secondary" | "caption";

const textTokens = {
  body: "body",
  strong: "bodyStrong",
  secondary: "secondary",
  caption: "caption",
} as const satisfies Record<TextVariant, TypographyVariant>;

const mutedVariants: ReadonlySet<TextVariant> = new Set(["secondary", "caption"]);

interface TextProps extends TypographyTextProps {
  variant?: TextVariant;
}

export function Text({ variant = "body", color, ...props }: TextProps) {
  return (
    <TypographyText
      {...props}
      token={textTokens[variant]}
      color={color ?? (mutedVariants.has(variant) ? "secondary" : "primary")}
    />
  );
}
