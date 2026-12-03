import { View } from "nitro-ui-renderer";
import type { ReactNode } from "react";
import { spacing } from "../../theme";
import { Title } from "../atoms/Title";

interface Props {
  title: string;
  trailing?: ReactNode;
}

export function ScreenHeader({ title, trailing }: Props) {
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
      <Title size="medium" numberOfLines={1} layout={{ flexShrink: 1 }}>
        {title}
      </Title>
      {trailing ? <View layout={{ alignItems: "flex-end", flexShrink: 1 }}>{trailing}</View> : null}
    </View>
  );
}
