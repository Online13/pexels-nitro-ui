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

interface Props
  extends Omit<NativeTextProps, "color" | "fontSize" | "fontWeight" | "lineHeight" | "font"> {
  token: TypographyVariant;
  color?: TextColor;
  weight?: NativeTextProps["fontWeight"];
}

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
