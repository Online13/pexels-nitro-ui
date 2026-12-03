import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Text } from "../atoms/Text";

export type SectionLabelProps = {
  label: string;
  value?: string;
};

export function SectionLabel({ label, value }: SectionLabelProps) {
  return (
    <View layout={{ flexDirection: "row", alignItems: "baseline", marginBottom: spacing.sm }}>
      <Text variant="secondary">{value === undefined ? label : `${label} · `}</Text>
      {value === undefined ? null : (
        <Text variant="secondary" weight="semibold" color="primary">
          {value}
        </Text>
      )}
    </View>
  );
}
