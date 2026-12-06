import type { ComponentProps } from "react";
import type { TypographyVariant } from "../../theme";
import { BaseText } from "../core/BaseText";
import type { DistributiveOmit } from "../../utils/types";

export type TextVariant = "body" | "strong" | "secondary" | "caption";

const textTokens = {
  body: "body",
  strong: "bodyStrong",
  secondary: "secondary",
  caption: "caption",
} as const satisfies Record<TextVariant, TypographyVariant>;

const mutedVariants: ReadonlySet<TextVariant> = new Set(["secondary", "caption"]);

type Props = DistributiveOmit<ComponentProps<typeof BaseText>, "token"> & {
  variant?: TextVariant;
};

export function Text({ variant = "body", color, ...props }: Props) {
  return (
    <BaseText
      {...props}
      token={textTokens[variant]}
      color={color ?? (mutedVariants.has(variant) ? "secondary" : "primary")}
    />
  );
}
