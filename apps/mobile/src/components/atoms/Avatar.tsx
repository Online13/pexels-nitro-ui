import { View } from "nitro-ui-renderer";
import { radius, sizes, useTheme } from "../../theme";
import { Text } from "./Text";

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

interface Props {
  name: string;
  size?: "md";
}

const diameters = { md: sizes.avatar };

export function Avatar({ name, size = "md" }: Props) {
  const theme = useTheme();
  const diameter = diameters[size];
  return (
    <View
      style={{ background: theme.accentMuted, cornerRadius: radius.full(diameter) }}
      layout={{ width: diameter, height: diameter, alignItems: "center", justifyContent: "center" }}
    >
      <Text variant="strong" weight="semibold" color="accent">
        {initials(name)}
      </Text>
    </View>
  );
}
