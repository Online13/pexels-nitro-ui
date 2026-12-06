import { useColorScheme, type FontWeight } from "nitro-ui-renderer";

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
  primary: "#191919",
  onPrimary: "#ffffff",
  onPhoto: "#ffffff",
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
  primary: "#f5f5f5",
  onPrimary: "#191919",
  onPhoto: "#ffffff",
};

export type Theme = typeof light;

export const brand = {
  nitroOrange: "#ff5a0b",
  nitroCream: "#f4efe6",
  nitroInk: "#3b2720",
  photoScrim: "#000000b3",
  clear: "#00000000",
} as const;

export function useTheme(): Theme {
  return useColorScheme() === "dark" ? dark : light;
}

export const typography = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: "bold" },
  title: { fontSize: 24, lineHeight: 30, fontWeight: "bold" },
  heading: { fontSize: 20, lineHeight: 25, fontWeight: "semibold" },
  body: { fontSize: 17, lineHeight: 22, fontWeight: "regular" },
  bodyStrong: { fontSize: 17, lineHeight: 22, fontWeight: "medium" },
  secondary: { fontSize: 15, lineHeight: 20, fontWeight: "regular" },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: "regular" },
} as const satisfies Record<string, { fontSize: number; lineHeight: number; fontWeight: FontWeight }>;

export type TypographyVariant = keyof typeof typography;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  screen: 16,
} as const;

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  full: (size: number) => size / 2,
} as const;

export const sizes = {
  hitTarget: 44,
  icon: 24,
  avatar: 44,
  appIcon: 88,
  swatch: 28,
  colorDot: 14,
  pageDot: 8,
  hairline: 1,
  underline: 2,
} as const;

export const motion = {
  press: 0.15,
  pressScale: 0.95,
  fade: 0.2,
  slide: 0.25,
  pulse: 0.8,
  pulseOpacity: 0.5,
  reveal: 0.7,
  revealDamping: 0.82,
  stagger: 0.06,
} as const;
