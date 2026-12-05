import { View } from "nitro-ui-renderer";
import type { BundledPhoto } from "../../constants/sample-photos";
import { brand, motion, radius, spacing, useTheme } from "../../theme";
import { Text } from "../atoms/Text";
import { Reveal } from "../core/Reveal";
import { PhotoTile } from "../molecules/PhotoTile";

const cardRatio = 1.36;
const cardBorder = 4;
const fan = [
  { offset: -0.34, drop: 0.07, rotate: -10 },
  { offset: 0.34, drop: 0.07, rotate: 10 },
  { offset: 0, drop: 0, rotate: 0 },
];

interface Props {
  photos: readonly BundledPhoto[];
  width: number;
}

export function PhotoFan({ photos, width }: Props) {
  const theme = useTheme();
  const cardWidth = width * 0.54;
  const cardHeight = cardWidth * cardRatio;
  return (
    <View layout={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <View layout={{ width: cardWidth, height: cardHeight }}>
        {fan.map(({ offset, drop, rotate }, index) => {
          const photo = photos[index];
          if (!photo) {
            return null;
          }
          return (
            <Reveal
              key={photo.id}
              delay={motion.stagger * 3}
              rotate={rotate}
              fromRotate={0}
              fromX={-offset * cardWidth}
              fromY={-drop * cardHeight}
              fromScale={0.92}
              style={{
                background: theme.background,
                borderColor: theme.background,
                cornerRadius: radius.lg,
                cornerCurve: "continuous",
              }}
              layout={{
                position: "absolute",
                left: offset * cardWidth,
                top: drop * cardHeight,
                width: cardWidth,
                height: cardHeight,
                borderWidth: cardBorder,
                overflow: "hidden",
              }}
            >
              <PhotoTile
                photo={photo}
                width={cardWidth - cardBorder * 2}
                height={cardHeight - cardBorder * 2}
                image={photo.image}
              />
              <View
                style={{
                  background: { type: "linear-gradient", colors: [brand.clear, brand.photoScrim] },
                  cornerRadius: radius.md,
                  cornerCurve: "continuous",
                }}
                layout={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  paddingTop: spacing.xxl * 2,
                  paddingHorizontal: spacing.md,
                  paddingBottom: spacing.md,
                }}
              >
                <Text variant="caption" color="onPhoto">
                  Photo by
                </Text>
                <Text variant="strong" weight="bold" color="onPhoto" numberOfLines={1}>
                  {photo.photographer.name}
                </Text>
              </View>
            </Reveal>
          );
        })}
      </View>
    </View>
  );
}
