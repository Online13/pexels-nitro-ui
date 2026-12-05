import { storage } from "./storage";

const storageKey = "onboardingCompleted";

export function isOnboardingCompleted(): boolean {
  return storage.getBoolean(storageKey) ?? false;
}

export function completeOnboarding(): void {
  storage.set(storageKey, true);
}
