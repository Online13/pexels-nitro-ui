import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Text } from "../atoms/Text";

interface Props {
  label: string;
  value?: string;
}

export function SectionLabel({ label, value }: Props) {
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
