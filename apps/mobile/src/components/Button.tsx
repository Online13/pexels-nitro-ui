import {
  AnimationCurve,
  GestureRecognizerState,
  LongPressGestureRecognizer,
  Text,
  View,
  type ViewProps,
} from "nitro-ui-renderer";
import { useMemo } from "react";
import { useTheme } from "../theme";

type Props = ViewProps & {
  title: string;
  onPress: () => void;
  variant?: "primary" | "ghost";
};

export function Button({ title, onPress, variant = "primary", ...props }: Props) {
  const theme = useTheme();
  const tap = useMemo(() => {
    const recognizer = new LongPressGestureRecognizer();
    recognizer.minimumPressDuration = 0;

    recognizer.onLongPress = (gesture, view) => {
      const { state } = gesture;

      let scale: number;
      if (state === GestureRecognizerState.Began) {
        scale = 0.95;
      } else if (
        state === GestureRecognizerState.Ended ||
        state === GestureRecognizerState.Cancelled
      ) {
        scale = 1;
      } else {
        return;
      }

      view
        .animate(0.15, AnimationCurve.EaseOut, () => {
          view.setScale(scale, scale, scale);
        })
        .startAnimation();

      if (state === GestureRecognizerState.Ended) {
        onPress();
      }
    };
    return recognizer;
  }, [onPress]);

  const primary = variant === "primary";

  return (
    <View
      {...props}
      style={{
        background: primary ? theme.accent : undefined,
        cornerRadius: 14,
        cornerCurve: "continuous",
        ...props.style,
      }}
      layout={{
        paddingHorizontal: primary ? 18 : 10,
        paddingVertical: 12,
        alignItems: "center",
        justifyContent: "center",
        ...props.layout,
      }}
      gestureRecognizers={[tap]}
    >
      <Text
        fontSize={16}
        fontWeight="semibold"
        color={primary ? theme.onAccent : theme.accent}
      >
        {title}
      </Text>
    </View>
  );
}
