export const THEME_OPTIONS = ["system", "light", "dark"] as const;
export type ThemePreference = (typeof THEME_OPTIONS)[number];
export type ResolvedTheme = Exclude<ThemePreference, "system">;

export function parseThemePreference(value: string | null): ThemePreference {
  return THEME_OPTIONS.includes(value as ThemePreference)
    ? value as ThemePreference
    : "system";
}

export function resolveTheme(
  preference: ThemePreference,
  systemScheme: "light" | "dark" | null | undefined,
): ResolvedTheme {
  if (preference !== "system") return preference;
  return systemScheme === "dark" ? "dark" : "light";
}
