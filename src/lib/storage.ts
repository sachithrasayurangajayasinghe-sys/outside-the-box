import type { SavedThought } from "@/lib/thought";

const STORAGE_KEY = "outside-the-box.latest-thought";

export function saveThought(thought: SavedThought): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(thought));
}

export function loadThought(): SavedThought | null {
  const value = window.localStorage.getItem(STORAGE_KEY);

  if (!value) return null;

  try {
    const parsed = JSON.parse(value) as SavedThought;
    if (
      !parsed.id ||
      !parsed.originalThought ||
      !parsed.createdAt ||
      !parsed.organized?.title ||
      !parsed.organized?.cleanedUpThought ||
      !parsed.organized?.oneNextStep
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearThought(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
