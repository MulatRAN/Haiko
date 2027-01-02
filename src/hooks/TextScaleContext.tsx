import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import * as SecureStore from "expo-secure-store";

export const TEXT_SCALE_OPTIONS = [1, 1.3, 1.6, 2] as const;
export type TextScale = (typeof TEXT_SCALE_OPTIONS)[number];

type TextScaleContextValue = {
  scale: TextScale;
  setScale: (scale: TextScale) => Promise<boolean>;
};

const STORAGE_KEY = "haiko-text-scale";
const TextScaleContext = createContext<TextScaleContextValue | null>(null);

export function TextScaleProvider({ children }: { children: ReactNode }) {
  const [scale, setScaleState] = useState<TextScale>(1);

  useEffect(() => {
    void SecureStore.getItemAsync(STORAGE_KEY)
      .then((value) => {
        if (!value) return;
        const parsed = Number(value);
        if (TEXT_SCALE_OPTIONS.includes(parsed as TextScale)) {
          setScaleState(parsed as TextScale);
        }
      })
      .catch((error) => {
        console.error("[Haiko] Text scale load failed:", error);
      });
  }, []);

  const setScale = useCallback(async (nextScale: TextScale) => {
    setScaleState(nextScale);
    try {
      await SecureStore.setItemAsync(STORAGE_KEY, String(nextScale));
      return true;
    } catch (error) {
      console.error("[Haiko] Text scale save failed:", error);
      return false;
    }
  }, []);

  const value = useMemo(() => ({ scale, setScale }), [scale, setScale]);

  return (
    <TextScaleContext.Provider value={value}>
      {children}
    </TextScaleContext.Provider>
  );
}

export function useTextScale() {
  const context = useContext(TextScaleContext);
  if (!context) {
    throw new Error("useTextScale must be used within TextScaleProvider.");
  }
  return context;
}
