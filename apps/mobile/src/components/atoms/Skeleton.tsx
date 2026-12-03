import { AnimationCurve, View, type ViewProps, type ViewRef } from "nitro-ui-renderer";
import { useEffect, useRef } from "react";
import { motion, radius, useTheme } from "../../theme";

export function Skeleton({ style, ...props }: ViewProps) {
  const theme = useTheme();
  const ref = useRef<ViewRef>(null);

  useEffect(() => {
    let dimmed = false;
    const timer = setInterval(() => {
      const view = ref.current;
      if (!view) {
        return;
      }
      dimmed = !dimmed;
      view
        .animate(motion.pulse, AnimationCurve.EaseInOut, () => {
          view.opacity = dimmed ? motion.pulseOpacity : 1;
        })
        .startAnimation();
    }, motion.pulse * 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View
      {...props}
      ref={ref}
      style={{ background: theme.surfaceMuted, cornerRadius: radius.md, cornerCurve: "continuous", ...style }}
    />
  );
}
