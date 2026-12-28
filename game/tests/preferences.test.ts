import test from "node:test";
import assert from "node:assert/strict";
import {
  readPreferences,
  savePreferences,
  preferencesKey,
} from "../src/preferences";
function memory(value: string | null = null) {
  const data = new Map<string, string>();
  if (value !== null) data.set(preferencesKey, value);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}
test("preferences restore all graphics choices and both audio states", () => {
  for (const quality of [0, 1, 2, 3])
    for (const muted of [true, false]) {
      const store = memory();
      savePreferences({ quality, muted }, () => store);
      assert.deepEqual(
        readPreferences(() => store),
        { quality, muted },
      );
    }
});
test("invalid preferences fall back independently without discarding a valid field", () => {
  for (const quality of [-1, 5, 0.5, "0", null])
    assert.deepEqual(
      readPreferences(() => memory(JSON.stringify({ quality, muted: true }))),
      { quality: 1, muted: true },
    );
  assert.deepEqual(
    readPreferences(() => memory('{"quality":0,"muted":"false"}')),
    { quality: 0, muted: false },
  );
});
test("missing, malformed and non-object settings keep safe defaults", () => {
  for (const value of [null, "broken", "null", "[]", "false", "42"])
    assert.deepEqual(
      readPreferences(() => memory(value)),
      { quality: 1, muted: false },
    );
});
test("denied storage access never prevents settings from working in memory", () => {
  const denied = () => {
    throw new Error("Access denied");
  };
  assert.deepEqual(readPreferences(denied), { quality: 1, muted: false });
  assert.doesNotThrow(() =>
    savePreferences({ quality: 0, muted: true }, denied),
  );
  const full = {
    getItem: () => null,
    setItem: () => {
      throw new Error("Quota exceeded");
    },
  };
  assert.doesNotThrow(() =>
    savePreferences({ quality: 0, muted: true }, () => full),
  );
});

test("legacy automatic graphics migrates to a fixed medium preset", () => {
  assert.deepEqual(
    readPreferences(() => memory('{"quality":4,"muted":true}')),
    { quality: 1, muted: true },
  );
});
