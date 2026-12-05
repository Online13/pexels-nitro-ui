import { View } from "nitro-ui-renderer";
import { icons } from "../../assets/icons";
import type { BundledPhoto } from "../../constants/sample-photos";
import { motion, radius, spacing, useTheme } from "../../theme";
import { Icon } from "../atoms/Icon";
import { Text } from "../atoms/Text";
import { Reveal } from "../core/Reveal";
import { PhotoTile } from "../molecules/PhotoTile";

const columnCount = 3;
const columnOffsets = [spacing.xl, 0, spacing.xxl + spacing.lg];
const fadeHeight = 140;

interface Props {
  photos: readonly BundledPhoto[];
  width: number;
}

export function PhotoMosaic({ photos, width }: Props) {
  const theme = useTheme();
  const columnWidth = (width - spacing.sm * (columnCount - 1)) / columnCount;
  const columns = Array.from({ length: columnCount }, (_, column) =>
    photos.filter((_, index) => index % columnCount === column),
  );

  return (
    <View layout={{ flex: 1 }}>
      <Reveal
        delay={motion.stagger}
        fromY={-spacing.lg}
        style={{
          background: theme.surfaceMuted,
          cornerRadius: radius.sm,
          cornerCurve: "continuous",
        }}
        layout={{
          marginBottom: spacing.md,
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.sm,
          padding: spacing.sm,
        }}
      >
        <View
          style={{ background: theme.surface, cornerRadius: radius.sm - spacing.xs }}
          layout={{ paddingHorizontal: spacing.md, paddingVertical: spacing.sm }}
        >
          <Text variant="secondary" weight="semibold" color="primary">
            Photos
          </Text>
        </View>
        <Text variant="secondary" layout={{ flex: 1 }}>
          Search for free photos
        </Text>
        <View layout={{ paddingRight: spacing.sm }}>
          <Icon source={icons.search} size={20} color={theme.textSecondary} />
        </View>
      </Reveal>
      <View layout={{ flex: 1, overflow: "hidden" }}>
        <View layout={{ flexDirection: "row", gap: spacing.sm }}>
          {columns.map((column, columnIndex) => (
            <Reveal
              key={columnIndex}
              delay={columnIndex * motion.stagger * 2}
              fromY={spacing.xxl * 3}
              layout={{ width: columnWidth, gap: spacing.sm, marginTop: columnOffsets[columnIndex] }}
            >
              {column.map((photo) => (
                <PhotoTile
                  key={photo.id}
                  photo={photo}
                  image={photo.image}
                  width={columnWidth}
                  height={Math.min((columnWidth * photo.height) / photo.width, columnWidth * 1.6)}
                />
              ))}
            </Reveal>
          ))}
        </View>
        <View
          style={{
            background: {
              type: "linear-gradient",
              colors: [`${theme.background}00`, theme.background],
            },
          }}
          layout={{ position: "absolute", left: 0, right: 0, bottom: 0, height: fadeHeight }}
        />
      </View>
    </View>
  );
}
