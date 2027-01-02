import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

import { CatalogueAction, CataloguePage } from "@/components/cataloguePage";
import { ThemedText } from "@/components/themed-text";
import {
  TEXT_SCALE_OPTIONS,
  useTextScale,
  type TextScale,
} from "@/hooks/TextScaleContext";
import {
  THEME_OPTIONS,
  useThemePreference,
  type ThemePreference,
} from "@/hooks/ThemeContext";
import { useTheme } from "@/hooks/use-theme";

const labels: Record<TextScale, string> = {
  1: "100 %",
  1.3: "130 %",
  1.6: "160 %",
  2: "200 %",
};

const themeLabels: Record<ThemePreference, string> = {
  system: "Système",
  light: "Clair",
  dark: "Sombre",
};

export default function SettingsScreen() {
  const router = useRouter();
  const { scale, setScale } = useTextScale();
  const { preference, setPreference } = useThemePreference();
  const theme = useTheme();
  const [error, setError] = useState<string | null>(null);

  const chooseScale = async (nextScale: TextScale) => {
    setError(null);
    const saved = await setScale(nextScale);
    if (!saved) {
      setError("Le réglage n’a pas pu être enregistré.");
    }
  };

  const chooseTheme = async (nextPreference: ThemePreference) => {
    setError(null);
    const saved = await setPreference(nextPreference);
    if (!saved) {
      setError("Le thème n’a pas pu être enregistré.");
    }
  };

  return (
    <CataloguePage>
      <ThemedText type="title">Paramètres</ThemedText>
      <ThemedText type="subtitle">Taille du texte</ThemedText>
      <ThemedText>
        Choisissez une taille pour les écrans Haiko.
      </ThemedText>
      <View style={styles.options}>
        {TEXT_SCALE_OPTIONS.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="radio"
            accessibilityState={{ checked: scale === option }}
            onPress={() => void chooseScale(option)}
            style={[
              styles.option,
              { borderColor: theme.border },
              scale === option && [
                styles.selected,
                { borderColor: theme.selectedBorder },
              ],
            ]}
          >
            <ThemedText>{labels[option]}</ThemedText>
          </Pressable>
        ))}
      </View>
      <ThemedText type="subtitle">Thème</ThemedText>
      <ThemedText>Choisissez l’apparence de l’application.</ThemedText>
      <View style={styles.options}>
        {THEME_OPTIONS.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="radio"
            accessibilityState={{ checked: preference === option }}
            onPress={() => void chooseTheme(option)}
            style={[
              styles.option,
              { borderColor: theme.border },
              preference === option && [
                styles.selected,
                { borderColor: theme.selectedBorder },
              ],
            ]}
          >
            <ThemedText>{themeLabels[option]}</ThemedText>
          </Pressable>
        ))}
      </View>
      {error && (
        <ThemedText accessibilityLiveRegion="polite" style={[styles.error, { color: theme.error }]}>
          {error}
        </ThemedText>
      )}
      <CatalogueAction label="Retour" onPress={() => router.back()} />
    </CataloguePage>
  );
}

const styles = StyleSheet.create({
  options: { gap: 12 },
  option: {
    minHeight: 48,
    padding: 14,
    borderWidth: 1,
    borderRadius: 10,
  },
  selected: { borderWidth: 3 },
  error: {},
});
