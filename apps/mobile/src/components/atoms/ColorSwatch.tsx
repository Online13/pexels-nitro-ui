import { View } from "nitro-ui-renderer";
import { radius, sizes, useTheme } from "../../theme";
import { Pressable } from "./Pressable";

export type ColorSwatchProps = {
  color: string;
  selected?: boolean;
  onPress?: () => void;
};

const ringGap = 3;
const ringWidth = 2;
export const swatchOuterSize = sizes.swatch + (ringGap + ringWidth) * 2;

export function ColorSwatch({ color, selected = false, onPress }: ColorSwatchProps) {
  const theme = useTheme();
  const outer = swatchOuterSize;
  return (
    <Pressable
      onPress={onPress}
      style={{ borderColor: selected ? theme.text : undefined, cornerRadius: radius.full(outer) }}
      layout={{
        width: outer,
        height: outer,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: selected ? ringWidth : 0,
      }}
    >
      <View
        style={{ background: color, borderColor: "rgba(0, 0, 0, 0.12)", cornerRadius: radius.full(sizes.swatch) }}
        layout={{ width: sizes.swatch, height: sizes.swatch, borderWidth: sizes.hairline }}
      />
    </Pressable>
  );
}
