import { useNavigation } from "nitro-ui-navigation";
import { View } from "nitro-ui-renderer";
import type { ReactNode } from "react";
import { icons } from "../../assets/icons";
import { sizes, spacing } from "../../theme";
import { IconButton } from "../atoms/IconButton";
import { Title } from "../atoms/Title";

interface AppBarProps {
  children: ReactNode;
}

export function AppBar({ children }: AppBarProps) {
  return (
    <View
      layout={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: sizes.hitTarget,
        paddingHorizontal: spacing.xs,
      }}
    >
      {children}
    </View>
  );
}

interface AppBarBackButtonProps {
  onPress?: () => void;
}

export function AppBarBackButton({ onPress }: AppBarBackButtonProps) {
  const navigation = useNavigation();
  return <IconButton icon={icons.back} onPress={onPress ?? (() => navigation.goBack())} />;
}

interface AppBarTitleProps {
  children: string;
}

export function AppBarTitle({ children }: AppBarTitleProps) {
  return (
    <Title numberOfLines={1} layout={{ flex: 1, paddingHorizontal: spacing.sm }}>
      {children}
    </Title>
  );
}

interface AppBarActionProps {
  children: ReactNode;
}

export function AppBarAction({ children }: AppBarActionProps) {
  return <View layout={{ flexDirection: "row" }}>{children}</View>;
}
