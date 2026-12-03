import { radius, sizes, spacing, useTheme } from "../../theme";
import { Pressable } from "./Pressable";
import { Text } from "./Text";

export type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected = false, onPress }: ChipProps) {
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
      <Text variant="bodyStrong" color={selected ? "inverse" : "primary"}>
        {label}
      </Text>
    </Pressable>
  );
}
