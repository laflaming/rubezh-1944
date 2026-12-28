export type Preferences = { quality: number; muted: boolean };
export const preferencesKey = "rubezh.preferences.v1";
type Store = Pick<Storage, "getItem" | "setItem">;
const browserStore = () => localStorage;
export function readPreferences(
  store: () => Store = browserStore,
): Preferences {
  const preferences: Preferences = { quality: 1, muted: false };
  try {
    const value = JSON.parse(store().getItem(preferencesKey) ?? "null");
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (
        Number.isInteger(value.quality) &&
        value.quality >= 0 &&
        value.quality <= 4
      )
        preferences.quality = value.quality === 4 ? 1 : value.quality;
      if (typeof value.muted === "boolean") preferences.muted = value.muted;
    }
  } catch {}
  return preferences;
}
export function savePreferences(
  preferences: Preferences,
  store: () => Store = browserStore,
) {
  try {
    store().setItem(
      preferencesKey,
      JSON.stringify({
        quality: preferences.quality,
        muted: preferences.muted,
      }),
    );
  } catch {}
}
