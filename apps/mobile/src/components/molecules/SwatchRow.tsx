import { sizes, spacing } from "../../theme";
import { ColorSwatch, swatchOuterSize } from "../atoms/ColorSwatch";
import { HorizontalList } from "../atoms/HorizontalList";

export type Swatch<T extends string> = { value: T; color: string };

export type SwatchRowProps<T extends string> = {
  swatches: readonly Swatch<T>[];
  value: T | null;
  onChange: (value: T | null) => void;
  inset?: number;
};

const keyOf = (swatch: Swatch<string>) => swatch.value;

export function SwatchRow<T extends string>({
  swatches,
  value,
  onChange,
  inset = spacing.screen,
}: SwatchRowProps<T>) {
  return (
    <HorizontalList
      items={swatches}
      keyOf={keyOf}
      height={swatchOuterSize + sizes.hairline * 2}
      gap={spacing.md}
      contentPadding={{ left: inset, right: inset }}
      renderItem={(swatch) => (
        <ColorSwatch
          color={swatch.color}
          selected={swatch.value === value}
          onPress={() => onChange(swatch.value === value ? null : swatch.value)}
        />
      )}
    />
  );
}
