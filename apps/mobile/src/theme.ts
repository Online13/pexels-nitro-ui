import { useColorScheme } from "nitro-ui-renderer";

const light = {
  background: "#f5f3ee",
  surface: "#ffffff",
  surfaceMuted: "#ebe8e1",
  border: "#e3dfd6",
  text: "#1c1b19",
  textSecondary: "#6b675f",
  textTertiary: "#9a958b",
  accent: "#d9623b",
  onAccent: "#ffffff",
  shadow: "#1c1b1914",
};

const dark: typeof light = {
  background: "#121110",
  surface: "#1d1c1a",
  surfaceMuted: "#2a2826",
  border: "#2f2d2a",
  text: "#f3f1ec",
  textSecondary: "#aaa59c",
  textTertiary: "#77736b",
  accent: "#ec7a52",
  onAccent: "#ffffff",
  shadow: "#00000000",
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === "dark" ? dark : light;
}
