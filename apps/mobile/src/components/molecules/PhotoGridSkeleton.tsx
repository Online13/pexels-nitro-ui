import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Skeleton } from "../atoms/Skeleton";

const columns = [
  [240, 160, 220, 180],
  [160, 220, 180, 240],
] as const;

export function PhotoGridSkeleton() {
  return (
    <View
      layout={{
        flex: 1,
        flexDirection: "row",
        gap: spacing.md,
        paddingHorizontal: spacing.screen,
        overflow: "hidden",
      }}
    >
      {columns.map((heights, column) => (
        <View key={column} layout={{ flex: 1, gap: spacing.md }}>
          {heights.map((height, row) => (
            <Skeleton key={row} layout={{ height }} />
          ))}
        </View>
      ))}
    </View>
  );
}
