import { TextInput, View, type TextInputRef } from "nitro-ui-renderer";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { icons } from "../../assets/icons";
import { radius, sizes, spacing, typography, useTheme } from "../../theme";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";

export interface SearchFieldHandle {
  blur: () => void;
}

interface Props {
  ref?: Ref<SearchFieldHandle>;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchField({ ref, value, onChangeText, placeholder = "Search photos" }: Props) {
  const theme = useTheme();
  const input = useRef<TextInputRef>(null);

  useImperativeHandle(ref, () => ({ blur: () => void input.current?.blur() }), []);

  useEffect(() => {
    const field = input.current;
    if (field && field.text !== value) {
      field.setText(value);
    }
  }, [value]);

  return (
    <View
      style={{ background: theme.surfaceMuted, cornerRadius: radius.md, cornerCurve: "continuous" }}
      layout={{
        flexDirection: "row",
        alignItems: "center",
        height: sizes.hitTarget + spacing.xs,
        paddingLeft: spacing.md,
        paddingRight: value ? 0 : spacing.md,
        gap: spacing.sm,
      }}
    >
      <Icon source={icons.search} size={20} color={theme.textSecondary} />
      <TextInput
        ref={input}
        defaultValue={value}
        placeholder={placeholder}
        onTextChanged={(change) => onChangeText(change.text)}
        layout={{ flex: 1, height: typography.body.lineHeight + spacing.lg }}
      />
      {value ? (
        <IconButton icon={icons.clear} color={theme.textSecondary} onPress={() => onChangeText("")} />
      ) : null}
    </View>
  );
}
