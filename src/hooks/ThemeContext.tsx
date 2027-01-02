import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import * as SecureStore from "expo-secure-store";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  parseThemePreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from "@/hooks/themePreference";

export { THEME_OPTIONS, parseThemePreference, resolveTheme } from "@/hooks/themePreference";
export type { ResolvedTheme, ThemePreference } from "@/hooks/themePreference";

const STORAGE_KEY = "haiko-theme-preference";

type ThemeContextValue = {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  loading: boolean;
  setPreference: (preference: ThemePreference) => Promise<boolean>;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void SecureStore.getItemAsync(STORAGE_KEY)
      .then((value) => {
        if (active) setPreferenceState(parseThemePreference(value));
      })
      .catch((error) => {
        console.error("[Haiko] Theme preference load failed:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const setPreference = useCallback(async (nextPreference: ThemePreference) => {
    setPreferenceState(nextPreference);
    try {
      await SecureStore.setItemAsync(STORAGE_KEY, nextPreference);
      return true;
    } catch (error) {
      console.error("[Haiko] Theme preference save failed:", error);
      return false;
    }
  }, []);

  const value = useMemo(
    () => ({
      preference,
      resolvedTheme: resolveTheme(preference, systemScheme),
      loading,
      setPreference,
    }),
    [loading, preference, setPreference, systemScheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemePreference() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemePreference must be used within ThemePreferenceProvider.");
  }
  return context;
}
