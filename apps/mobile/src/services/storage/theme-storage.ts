import { MMKV } from "nitro-mmkv";
import { Appearance } from "nitro-ui-renderer";

export type ThemePreference = "system" | "light" | "dark";

const storage = new MMKV();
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
