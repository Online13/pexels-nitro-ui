import type { ColorValue } from "nitro-ui-renderer";
import type { IconSource } from "../../assets/icons";
import { sizes } from "../../theme";
import { Icon } from "./Icon";
import { Pressable } from "../core/Pressable";

interface Props {
  icon: IconSource;
  onPress: () => void;
  color?: ColorValue;
  disabled?: boolean;
}

export function IconButton({ icon, onPress, color, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      layout={{
        width: sizes.hitTarget,
        height: sizes.hitTarget,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon source={icon} color={color} />
    </Pressable>
  );
}
