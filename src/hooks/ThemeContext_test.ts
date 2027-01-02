/// <reference lib="deno.ns" />

import {
  parseThemePreference,
  resolveTheme,
} from "./themePreference.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

Deno.test("defaults an unknown stored theme to system", () => {
  assertEquals(parseThemePreference(null), "system");
  assertEquals(parseThemePreference("invalid"), "system");
  assertEquals(parseThemePreference("dark"), "dark");
});

Deno.test("resolves system preference from the current device scheme", () => {
  assertEquals(resolveTheme("system", "dark"), "dark");
  assertEquals(resolveTheme("system", "light"), "light");
  assertEquals(resolveTheme("light", "dark"), "light");
});
