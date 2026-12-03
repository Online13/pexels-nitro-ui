import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Chip } from "../atoms/Chip";

export type ChipOption<T extends string> = { value: T; label: string };

export type ChipGroupProps<T extends string> = {
  options: readonly ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function ChipGroup<T extends string>({ options, value, onChange }: ChipGroupProps<T>) {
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
