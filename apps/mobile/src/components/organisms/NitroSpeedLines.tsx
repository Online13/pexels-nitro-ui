import { View, useColorScheme } from "nitro-ui-renderer";
import { brand, motion, radius, spacing, useTheme } from "../../theme";
import { Text } from "../atoms/Text";
import { Reveal } from "../core/Reveal";

const bars: readonly [number, number, number][] = [
  [136.82, 0, 104.315],
  [316.725, 0, 58.9607],
  [101.291, 20.4023, 282.709],
  [67.2754, 40.8086, 268.347],
  [353.762, 40.8086, 24.189],
  [0, 61.2148, 95.2442],
  [136.82, 61.2148, 53.6694],
  [212.408, 61.2148, 99.0238],
  [113.387, 81.6172, 55.9371],
  [228.283, 81.6172, 61.9843],
  [141.354, 102.023, 49.1339],
  [216.945, 102.023, 55.1812],
  [164.033, 122.426, 26.4567],
  [200.314, 122.426, 44.5985],
  [142.865, 142.828, 74.0788],
  [121.701, 163.234, 38.5512],
];

const markWidth = 384;
const markHeight = 176;
const barHeight = 12.7527;
const platforms = ["iOS", "Android", "React"];

interface Props {
  width: number;
}

export function NitroSpeedLines({ width }: Props) {
  const dark = useColorScheme() === "dark";
  const theme = useTheme();
  const scale = (width * 0.82) / markWidth;
  return (
    <View
      style={{
        background: dark ? brand.nitroInk : brand.nitroCream,
        cornerRadius: radius.lg,
        cornerCurve: "continuous",
      }}
      layout={{ flex: 1, alignItems: "center", justifyContent: "center", overflow: "hidden" }}
    >
      <View layout={{ width: markWidth * scale, height: markHeight * scale }}>
        {bars.map(([x, y, length], index) => (
          <Reveal
            key={`${x}:${y}`}
            delay={index * motion.stagger * 0.5}
            fromX={-width}
            style={{ background: brand.nitroOrange, cornerRadius: (barHeight * scale) / 2 }}
            layout={{
              position: "absolute",
              left: x * scale,
              top: y * scale,
              width: length * scale,
              height: barHeight * scale,
            }}
          />
        ))}
      </View>
      <View
        layout={{
          position: "absolute",
          left: spacing.lg,
          bottom: spacing.lg,
          flexDirection: "row",
          gap: spacing.sm,
        }}
      >
        {platforms.map((platform, index) => (
          <Reveal
            key={platform}
            delay={motion.stagger * (bars.length / 2 + index * 2)}
            fromY={spacing.lg}
            style={{ background: theme.surface, cornerRadius: radius.full(spacing.xxl) }}
            layout={{ paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2 }}
          >
            <Text variant="secondary" weight="semibold" color="primary">
              {platform}
            </Text>
          </Reveal>
        ))}
      </View>
    </View>
  );
}
