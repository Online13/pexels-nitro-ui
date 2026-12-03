import { View } from "nitro-ui-renderer";
import { sizes, spacing, useTheme } from "../../theme";
import { Text } from "./Text";

interface Props {
  color: string;
}

export function ColorDot({ color }: Props) {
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
