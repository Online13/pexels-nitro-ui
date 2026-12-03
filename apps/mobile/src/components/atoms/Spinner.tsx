import { AnimationCurve, View, type ViewRef } from "nitro-ui-renderer";
import { useEffect, useRef } from "react";
import { icons } from "../../assets/icons";
import { sizes, useTheme } from "../../theme";
import { Icon } from "./Icon";

const step = 90;
const stepDuration = 0.2;

interface Props {
  size?: number;
}

export function Spinner({ size = sizes.icon }: Props) {
  const theme = useTheme();
  const ref = useRef<ViewRef>(null);

  useEffect(() => {
    let angle = 0;
    const timer = setInterval(() => {
      const view = ref.current;
      if (!view) {
        return;
      }
      angle = (angle + step) % 360;
      view
        .animate(stepDuration, AnimationCurve.Linear, () => {
          view.setRotation(angle);
        })
        .startAnimation();
    }, stepDuration * 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View ref={ref} layout={{ width: size, height: size }}>
      <Icon source={icons.spinner} size={size} color={theme.textSecondary} />
    </View>
  );
}
