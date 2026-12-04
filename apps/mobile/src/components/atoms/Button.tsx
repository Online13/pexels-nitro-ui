import type { ViewProps } from "nitro-ui-renderer";
import type { IconSource } from "../../assets/icons";
import { radius, sizes, spacing, useTheme } from "../../theme";
import { Icon } from "./Icon";
import { Pressable } from "../core/Pressable";
import { Text } from "./Text";

interface Props {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  icon?: IconSource;
  disabled?: boolean;
  layout?: ViewProps["layout"];
}

export function Button({
  title,
  onPress,
  variant = "primary",
  icon,
  disabled = false,
  layout,
}: Props) {
  const theme = useTheme();
  const primary = variant === "primary";
  const labelColor = primary ? theme.onPrimary : theme.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        background: primary ? theme.primary : undefined,
        borderColor: primary ? undefined : theme.border,
        cornerRadius: radius.sm,
        cornerCurve: "continuous",
        opacity: disabled ? 0.4 : 1,
      }}
      layout={{
        flexDirection: "row",
        gap: spacing.sm,
        minHeight: sizes.hitTarget + spacing.xs,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: primary ? 0 : sizes.hairline,
        ...layout,
      }}
    >
      {icon ? <Icon source={icon} size={20} color={labelColor} /> : null}
      <Text variant="strong" weight="semibold" color={primary ? "onPrimary" : "primary"}>
        {title}
      </Text>
    </Pressable>
  );
}
