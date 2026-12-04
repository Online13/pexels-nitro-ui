import { useEffect, useId } from "react";
import { StatusBar as StatusBarNative } from "app-statusbar";
import { Appearance, useColorScheme, type ColorSchemeName } from "nitro-ui-renderer";

type StatusBarStyle = "light" | "dark";

interface Entry {
  id: string;
  style: StatusBarStyle;
}

const statusBar = new StatusBarNative();
const entries: Entry[] = [];

function themeStyle(colorScheme: ColorSchemeName): StatusBarStyle {
  return colorScheme === "dark" ? "light" : "dark";
}

function applyTopStyle() {
  const top = entries[entries.length - 1];
  statusBar.setStyle(top ? top.style : themeStyle(Appearance.getColorScheme()));
}

Appearance.addOnColorSchemeChangedListener(applyTopStyle);

interface Props {
  style?: StatusBarStyle;
}

export function StatusBar({ style }: Props) {
  const id = useId();
  const colorScheme = useColorScheme();
  const resolvedStyle = style ?? themeStyle(colorScheme);

  useEffect(() => {
    entries.push({ id, style: resolvedStyle });
    applyTopStyle();
    return () => {
      entries.splice(
        entries.findIndex((entry) => entry.id === id),
        1,
      );
      applyTopStyle();
    };
  }, [id]);

  useEffect(() => {
    const entry = entries.find((candidate) => candidate.id === id);
    if (!entry || entry.style === resolvedStyle) return;
    entry.style = resolvedStyle;
    applyTopStyle();
  }, [id, resolvedStyle]);

  return null;
}
