import { Image, type ColorValue } from "nitro-ui-renderer";
import { ImageFactory } from "nitro-ui-renderer/hybrids";
import { useMemo } from "react";
import type { IconSource } from "../../assets/icons";
import { sizes, useTheme } from "../../theme";

export type IconProps = {
  source: IconSource;
  size?: number;
  color?: ColorValue;
};

export function Icon({ source, size = sizes.icon, color }: IconProps) {
  const theme = useTheme();
  const image = useMemo(
    () => ("sfSymbol" in source ? ImageFactory.loadFromSymbol(source.sfSymbol) : source),
    [source],
  );
  return (
    <Image
      image={image}
      resizeMode="contain"
      layout={{ width: size, height: size }}
      style={{ tintColor: color ?? theme.text }}
    />
  );
}
