import { useSafeAreaInsets, View, type ViewProps } from "nitro-ui-renderer";
import { useTheme } from "../../theme";

export function Scaffold(props: ViewProps) {
  const { top, bottom } = useSafeAreaInsets();
  const theme = useTheme();
  return (
    <View
      {...props}
      style={{
        background: theme.background,
        ...props.style,
      }}
      layout={{
        flex: 1,
        paddingTop: top + 12,
        paddingBottom: bottom + 8,
        ...props.layout,
      }}
    />
  );
}
