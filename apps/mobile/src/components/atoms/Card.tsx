import { View, type ViewProps } from "nitro-ui-renderer";
import { radius, useTheme } from "../../theme";

export function Card({ layout, style, ...props }: ViewProps) {
  const theme = useTheme();
  return (
    <View
      {...props}
      style={{ background: theme.surfaceMuted, cornerRadius: radius.lg, cornerCurve: "continuous", ...style }}
      layout={{ padding: 20, ...layout }}
    />
  );
}
