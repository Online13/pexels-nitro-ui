import { View } from "nitro-ui-renderer";
import type { ReactNode } from "react";
import { sizes, spacing } from "../../theme";

export type TopBarProps = {
  leading?: ReactNode;
  trailing?: ReactNode;
};

export function TopBar({ leading, trailing }: TopBarProps) {
  return (
    <View
      layout={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: sizes.hitTarget,
        paddingHorizontal: spacing.xs,
      }}
    >
      <View layout={{ flexDirection: "row" }}>{leading}</View>
      <View layout={{ flexDirection: "row" }}>{trailing}</View>
    </View>
  );
}
