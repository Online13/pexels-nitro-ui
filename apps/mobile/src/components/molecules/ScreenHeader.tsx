import { View } from "nitro-ui-renderer";
import type { ReactNode } from "react";
import { spacing } from "../../theme";
import { Text } from "../atoms/Text";

export type ScreenHeaderProps = {
  title: string;
  trailing?: ReactNode;
};

export function ScreenHeader({ title, trailing }: ScreenHeaderProps) {
  return (
    <View
      layout={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.md,
        paddingHorizontal: spacing.screen,
        paddingVertical: spacing.sm,
      }}
    >
      <Text variant="largeTitle" numberOfLines={1} layout={{ flexShrink: 1 }}>
        {title}
      </Text>
      {trailing ? <View layout={{ alignItems: "flex-end", flexShrink: 1 }}>{trailing}</View> : null}
    </View>
  );
}
