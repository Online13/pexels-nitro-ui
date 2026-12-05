import { View } from "nitro-ui-renderer";
import { radius, sizes, spacing, typography } from "../../theme";
import { Skeleton } from "../atoms/Skeleton";

const photoRatio = 5 / 4;
const lineRadius = radius.full(typography.body.fontSize);
const buttonHeight = sizes.hitTarget + spacing.xs;

interface Props {
  width: number;
}

export function PhotoDetailsSkeleton({ width }: Props) {
  return (
    <View layout={{ flex: 1, overflow: "hidden" }}>
      <Skeleton style={{ cornerRadius: 0 }} layout={{ width, height: width * photoRatio }} />
      <View layout={{ gap: spacing.lg, paddingHorizontal: spacing.screen, paddingTop: spacing.lg }}>
        <View layout={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
          <Skeleton
            style={{ cornerRadius: radius.full(sizes.avatar) }}
            layout={{ width: sizes.avatar, height: sizes.avatar }}
          />
          <View layout={{ flex: 1, gap: spacing.sm }}>
            <Skeleton
              style={{ cornerRadius: lineRadius }}
              layout={{ width: "45%", height: typography.body.fontSize }}
            />
            <Skeleton
              style={{ cornerRadius: lineRadius }}
              layout={{ width: "60%", height: typography.secondary.fontSize }}
            />
          </View>
        </View>
        <View layout={{ gap: spacing.sm }}>
          <Skeleton
            style={{ cornerRadius: lineRadius }}
            layout={{ height: typography.body.fontSize }}
          />
          <Skeleton
            style={{ cornerRadius: lineRadius }}
            layout={{ width: "70%", height: typography.body.fontSize }}
          />
        </View>
        <View layout={{ flexDirection: "row", gap: spacing.md }}>
          <Skeleton layout={{ flex: 1, height: buttonHeight }} />
          <Skeleton layout={{ flex: 1, height: buttonHeight }} />
        </View>
      </View>
    </View>
  );
}
