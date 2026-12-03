import { View } from "nitro-ui-renderer";
import { Children, Fragment, type ReactNode } from "react";
import { radius, sizes, useTheme } from "../../theme";

interface Props {
  children: ReactNode;
}

export function ListGroup({ children }: Props) {
  const theme = useTheme();
  const rows = Children.toArray(children);
  return (
    <View
      style={{ borderColor: theme.border, cornerRadius: radius.md, cornerCurve: "continuous" }}
      layout={{ borderWidth: sizes.hairline, overflow: "hidden" }}
    >
      {rows.map((row, index) => (
        <Fragment key={index}>
          {index > 0 ? (
            <View style={{ background: theme.border }} layout={{ height: sizes.hairline }} />
          ) : null}
          {row}
        </Fragment>
      ))}
    </View>
  );
}
