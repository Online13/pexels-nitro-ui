import { View, type ViewProps, type ViewRef } from "nitro-ui-renderer";
import { useEffect, useRef } from "react";
import { motion } from "../../theme";

interface Props extends ViewProps {
  delay?: number;
  fromX?: number;
  fromY?: number;
  fromRotate?: number;
  fromScale?: number;
  rotate?: number;
}

export function Reveal({
  delay = 0,
  fromX = 0,
  fromY = 0,
  rotate = 0,
  fromRotate = rotate,
  fromScale = 1,
  style,
  ...props
}: Props) {
  const ref = useRef<ViewRef>(null);

  useEffect(() => {
    const view = ref.current;
    if (!view) {
      return;
    }
    const animator = view.animateSpring(motion.reveal, motion.revealDamping, () => {
      view.opacity = 1;
      view.setTranslation(0, 0, 0);
      view.setRotation(rotate);
      view.setScale(1, 1, 1);
    });
    animator.startAnimation(delay);
    return () => animator.stopAnimation();
  }, [delay, rotate]);

  return (
    <View
      {...props}
      ref={ref}
      style={{
        ...style,
        opacity: 0,
        translateX: fromX,
        translateY: fromY,
        rotate: fromRotate,
        scale: fromScale,
      }}
    />
  );
}
