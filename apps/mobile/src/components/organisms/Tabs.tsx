import { AnimationCurve, View, type ViewRef } from "nitro-ui-renderer";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, radius, sizes, spacing, useTheme } from "../../theme";
import { HorizontalList } from "../atoms/HorizontalList";
import { Pressable } from "../atoms/Pressable";
import { Text } from "../atoms/Text";

export type TabOption<T extends string> = { value: T; label: string };

export type TabsProps<T extends string> = {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessory?: ReactNode;
  inset?: number;
};

const height = sizes.hitTarget;
const slideDistance = spacing.xxl;

const keyOf = (option: TabOption<string>) => option.value;

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  accessory,
  inset = spacing.screen,
}: TabsProps<T>) {
  const theme = useTheme();
  const index = options.findIndex((option) => option.value === value);
  const previous = useRef(index);
  const direction = Math.sign(index - previous.current) || 1;

  useEffect(() => {
    previous.current = index;
  }, [index]);

  return (
    <View layout={{ height, flexDirection: "row", alignItems: "stretch" }}>
      <View
        style={{ background: theme.border }}
        layout={{ position: "absolute", left: 0, right: 0, bottom: 0, height: sizes.hairline }}
      />
      <View layout={{ flex: 1 }}>
        <HorizontalList
          items={options}
          keyOf={keyOf}
          height={height}
          gap={spacing.xl}
          contentPadding={{ left: inset, right: inset }}
          renderItem={(option) => (
            <Tab
              label={option.label}
              selected={option.value === value}
              direction={direction}
              onPress={() => {
                if (option.value !== value) {
                  onChange(option.value);
                }
              }}
            />
          )}
        />
      </View>
      {accessory ? (
        <View layout={{ justifyContent: "center", paddingRight: spacing.xs }}>{accessory}</View>
      ) : null}
    </View>
  );
}

type TabProps = {
  label: string;
  selected: boolean;
  direction: number;
  onPress: () => void;
};

function Tab({ label, selected, direction, onPress }: TabProps) {
  const theme = useTheme();
  const underline = useRef<ViewRef>(null);
  const mounted = useRef(false);

  useLayoutEffect(() => {
    const view = underline.current;
    if (!view) {
      return;
    }
    if (!mounted.current) {
      mounted.current = true;
      view.opacity = selected ? 1 : 0;
      return;
    }
    if (selected) {
      view.setTranslation(-direction * slideDistance, 0, 0);
      view.opacity = 0;
    }
    const offset = selected ? 0 : direction * slideDistance;
    view
      .animate(motion.slide, AnimationCurve.EaseOut, () => {
        view.setTranslation(offset, 0, 0);
        view.opacity = selected ? 1 : 0;
      })
      .startAnimation();
  }, [selected]);

  return (
    <Pressable onPress={onPress} pressScale={1} layout={{ height }}>
      <View layout={{ flex: 1, justifyContent: "center" }}>
        <Text
          variant="body"
          weight={selected ? "semibold" : "regular"}
          color={selected ? "primary" : "secondary"}
        >
          {label}
        </Text>
      </View>
      <View
        ref={underline}
        style={{ background: theme.text, cornerRadius: radius.full(sizes.underline) }}
        layout={{ height: sizes.underline }}
      />
    </Pressable>
  );
}
