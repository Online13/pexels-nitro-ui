import { View } from "nitro-ui-renderer";
import { useState } from "react";
import { icons } from "../../assets/icons";
import { spacing, useTheme } from "../../theme";
import { Icon } from "../atoms/Icon";
import { Pressable } from "../atoms/Pressable";
import { Text } from "../atoms/Text";

export type ListRowProps = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
};

export function ListRow({ title, subtitle, onPress }: ListRowProps) {
  const theme = useTheme();
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onPressedChange={setPressed}
      disabled={!onPress}
      pressScale={1}
      style={{ background: pressed ? theme.surfaceMuted : undefined }}
      layout={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md + 2,
      }}
    >
      <View layout={{ flex: 1, gap: 2 }}>
        <Text variant="bodyStrong">{title}</Text>
        {subtitle ? <Text variant="secondary">{subtitle}</Text> : null}
      </View>
      {onPress ? <Icon source={icons.chevron} size={20} color={theme.textSecondary} /> : null}
    </Pressable>
  );
}
