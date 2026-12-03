import { useColorScheme } from "nitro-ui-renderer";

// Palette sampled from the mockups (light). Dark is derived, not in the mockups.
const light = {
  background: "#ffffff",
  surface: "#ffffff",
  surfaceMuted: "#f4f5f6",
  border: "#e8eaed",
  text: "#2c343e",
  textSecondary: "#5f6670",
  accent: "#047a63",
  accentMuted: "#e6f4f0",
  onAccent: "#ffffff",
};

const dark: typeof light = {
  background: "#111418",
  surface: "#1a1e23",
  surfaceMuted: "#22272e",
  border: "#2c323a",
  text: "#eef0f2",
  textSecondary: "#9aa1ab",
  accent: "#34b89a",
  accentMuted: "#12352d",
  onAccent: "#0b1f1a",
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === "dark" ? dark : light;
}
