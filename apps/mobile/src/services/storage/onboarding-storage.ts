import { MMKV } from "nitro-mmkv";

const storage = new MMKV();
const storageKey = "onboardingCompleted";

export function isOnboardingCompleted(): boolean {
  return storage.getBoolean(storageKey) ?? false;
}

export function completeOnboarding(): void {
  storage.set(storageKey, true);
}
