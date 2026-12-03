import { Linking } from "nitro-ui-core";
import { Pressable } from "../core/Pressable";
import { Text, type TextVariant } from "./Text";

interface Props {
  url: string;
  children: string;
  variant?: TextVariant;
}

export function Link({ url, children, variant = "body" }: Props) {
  return (
    <Pressable onPress={() => void Linking.openURL(url)} pressScale={1}>
      <Text variant={variant} weight="bold" color="accent">
        {children}
      </Text>
    </Pressable>
  );
}
