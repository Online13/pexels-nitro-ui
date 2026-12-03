import {
  AnimationCurve,
  GestureRecognizerState,
  LongPressGestureRecognizer,
  View,
  type ViewProps,
} from "nitro-ui-renderer";
import { useEffect, useMemo, useRef } from "react";
import { motion } from "../../theme";

export type PressableProps = ViewProps & {
  onPress?: () => void;
  onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean;
  pressScale?: number;
};

export function Pressable({
  onPress,
  onPressedChange,
  disabled = false,
  pressScale = motion.pressScale,
  ...props
}: PressableProps) {
  const handlers = useRef({ onPress, onPressedChange, pressScale });
  handlers.current = { onPress, onPressedChange, pressScale };

  const gesture = useMemo(() => {
    const recognizer = new LongPressGestureRecognizer();
    recognizer.minimumPressDuration = 0;
    recognizer.onLongPress = (event, view) => {
      const { state } = event;
      const began = state === GestureRecognizerState.Began;
      const finished =
        state === GestureRecognizerState.Ended || state === GestureRecognizerState.Cancelled;
      if (!began && !finished) {
        return;
      }
      const scale = began ? handlers.current.pressScale : 1;
      view
        .animate(motion.press, AnimationCurve.EaseOut, () => {
          view.setScale(scale, scale, scale);
        })
        .startAnimation();
      handlers.current.onPressedChange?.(began);
      if (state === GestureRecognizerState.Ended) {
        handlers.current.onPress?.();
      }
    };
    return recognizer;
  }, []);

  useEffect(() => {
    gesture.isEnabled = !disabled;
  }, [gesture, disabled]);

  useEffect(() => () => gesture.dispose(), [gesture]);

  return <View {...props} gestureRecognizers={[gesture]} />;
}
