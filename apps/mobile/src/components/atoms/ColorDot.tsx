import { View } from "nitro-ui-renderer";
import { sizes, spacing, useTheme } from "../../theme";
import { Text } from "./Text";

export function ColorDot({ color }: { color: string }) {
  const theme = useTheme();
  return (
    <View layout={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
      <View
        style={{ background: color, borderColor: theme.border, cornerRadius: 4 }}
        layout={{ width: sizes.colorDot, height: sizes.colorDot, borderWidth: sizes.hairline }}
      />
      <Text variant="secondary">{color.toLowerCase()}</Text>
    </View>
  );
}
