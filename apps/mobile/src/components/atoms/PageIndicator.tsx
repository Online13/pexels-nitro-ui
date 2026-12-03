import { View } from "nitro-ui-renderer";
import { radius, sizes, spacing, useTheme } from "../../theme";

interface Props {
  count: number;
  index: number;
}

export function PageIndicator({ count, index }: Props) {
  const theme = useTheme();
  return (
    <View layout={{ flexDirection: "row", justifyContent: "center", gap: spacing.sm }}>
      {Array.from({ length: count }, (_, page) => {
        const active = page === index;
        return (
          <View
            key={page}
            style={{
              background: active ? theme.accent : theme.border,
              cornerRadius: radius.full(sizes.pageDot),
            }}
            layout={{
              width: active ? sizes.pageDot * 3 : sizes.pageDot,
              height: sizes.pageDot,
            }}
          />
        );
      })}
    </View>
  );
}
