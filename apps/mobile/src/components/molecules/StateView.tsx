import { View } from "nitro-ui-renderer";
import { spacing } from "../../theme";
import { Button } from "../atoms/Button";
import { Spinner } from "../atoms/Spinner";
import { Text } from "../atoms/Text";

export type StateViewProps =
  | { state: "loading" }
  | { state: "empty"; message: string }
  | { state: "error"; message: string; onRetry: () => void };

export function StateView(props: StateViewProps) {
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
      {props.state === "loading" ? <Spinner size={28} /> : null}
      {props.state === "loading" ? null : (
        <Text variant="body" color="secondary" textAlign="center">
          {props.message}
        </Text>
      )}
      {props.state === "error" ? (
        <Button title="Retry" variant="secondary" onPress={props.onRetry} />
      ) : null}
    </View>
  );
}
