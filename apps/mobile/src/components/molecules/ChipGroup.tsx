import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Chip } from "../atoms/Chip";

export type ChipOption<T extends string> = { value: T; label: string };

interface Props<T extends string> {
  options: readonly ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function ChipGroup<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <View layout={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
      {options.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          selected={option.value === value}
          onPress={option.value === value ? undefined : () => onChange(option.value)}
        />
      ))}
    </View>
  );
}
