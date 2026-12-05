import { Appearance } from "nitro-ui-renderer";
import { storage } from "./storage";

export type ThemePreference = "system" | "light" | "dark";

const storageKey = "theme";

export function getThemePreference(): ThemePreference {
  const value = storage.getString(storageKey);
  return value === "light" || value === "dark" ? value : "system";
}

export function applyThemePreference(preference: ThemePreference = getThemePreference()): void {
  Appearance.setColorScheme(preference === "system" ? "auto" : preference);
}

export function setThemePreference(preference: ThemePreference): void {
  storage.set(storageKey, preference);
  applyThemePreference(preference);
}
