import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Button } from "../atoms/Button";
import { Text } from "../atoms/Text";

interface EmptyProps {
  state: "empty";
  message: string;
}

interface ErrorProps {
  state: "error";
  message: string;
  onRetry: () => void;
}

type Props = EmptyProps | ErrorProps;

export function StateView(props: Props) {
  return (
    <View
      layout={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.lg,
        padding: spacing.xxl,
      }}
    >
      <Text variant="body" color="secondary" textAlign="center">
        {props.message}
      </Text>
      {props.state === "error" ? (
        <Button title="Retry" variant="secondary" onPress={props.onRetry} />
      ) : null}
    </View>
  );
}
