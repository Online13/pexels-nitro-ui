import { radius, sizes, spacing, useTheme } from "../../theme";
import { Pressable } from "../core/Pressable";
import { Text } from "./Text";

interface Props {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected = false, onPress }: Props) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        background: selected ? theme.text : undefined,
        borderColor: selected ? theme.text : theme.border,
        cornerRadius: radius.sm,
        cornerCurve: "continuous",
      }}
      layout={{
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        borderWidth: sizes.hairline,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text variant="strong" color={selected ? "inverse" : "primary"}>
        {label}
      </Text>
    </Pressable>
  );
}
