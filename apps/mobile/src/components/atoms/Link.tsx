import { Linking } from "nitro-ui-core";
import type { TypographyVariant } from "../../theme";
import { Pressable } from "./Pressable";
import { Text } from "./Text";

export type LinkProps = {
  url: string;
  children: string;
  variant?: TypographyVariant;
};

export function Link({ url, children, variant = "body" }: LinkProps) {
  return (
    <Pressable onPress={() => void Linking.openURL(url)} pressScale={1}>
      <Text variant={variant} weight="bold" color="accent">
        {children}
      </Text>
    </Pressable>
  );
}
