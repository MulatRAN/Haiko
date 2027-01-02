import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { HaikoCard, HaikoHeader, HaikoScreen } from '@/components/ui/haiko-ui';
import { HaikoIcon } from '@/components/ui/haiko-icons';
import { ThemedText } from '@/components/themed-text';
import { TEXT_SCALE_OPTIONS, useTextScale, type TextScale } from '@/hooks/TextScaleContext';
import { THEME_OPTIONS, useThemePreference, type ThemePreference } from '@/hooks/ThemeContext';
import { useTheme } from '@/hooks/use-theme';

const labels: Record<TextScale, string> = { 1: 'Normale · 100 %', 1.3: 'Grande · 130 %', 1.6: 'Très grande · 160 %', 2: 'Maximale · 200 %' };
const themeLabels: Record<ThemePreference, string> = { system: 'Système', light: 'Jour', dark: 'Nuit' };

export default function SettingsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { scale, setScale } = useTextScale();
  const { preference, setPreference } = useThemePreference();
  const [error, setError] = useState<string | null>(null);

  const chooseScale = async (nextScale: TextScale) => { setError(null); if (!await setScale(nextScale)) setError('Le réglage n’a pas pu être enregistré.'); };
  const chooseTheme = async (nextPreference: ThemePreference) => { setError(null); if (!await setPreference(nextPreference)) setError('Le thème n’a pas pu être enregistré.'); };

  return (
    <HaikoScreen contentStyle={styles.content}>
      <HaikoHeader title="Réglages" onBack={() => router.back()} />
      <ThemedText themeColor="textSecondary">Personnalise Haiko pour apprendre confortablement.</ThemedText>
      <HaikoCard><ThemedText type="subtitle">Taille du texte</ThemedText><ThemedText type="small" themeColor="textSecondary">La taille choisie s’applique à tous les écrans.</ThemedText><View style={styles.options}>{TEXT_SCALE_OPTIONS.map((option) => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: scale === option }} onPress={() => void chooseScale(option)} style={[styles.option, { borderColor: scale === option ? theme.primary : theme.border, backgroundColor: scale === option ? theme.backgroundSelected : theme.inputBackground }]}><ThemedText>{labels[option]}</ThemedText>{scale === option ? <HaikoIcon name="check" width={20} height={20} color={theme.primary} /> : null}</Pressable>)}</View><HaikoCard style={styles.preview}><ThemedText type="smallBold">Aperçu</ThemedText><ThemedText>Un sac de riz coûte 50 000 Ar.</ThemedText></HaikoCard></HaikoCard>
      <HaikoCard><ThemedText type="subtitle">Apparence</ThemedText><ThemedText type="small" themeColor="textSecondary">Choisis les couleurs qui te conviennent.</ThemedText><View style={styles.options}>{THEME_OPTIONS.map((option) => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: preference === option }} onPress={() => void chooseTheme(option)} style={[styles.option, { borderColor: preference === option ? theme.primary : theme.border, backgroundColor: preference === option ? theme.backgroundSelected : theme.inputBackground }]}><ThemedText>{themeLabels[option]}</ThemedText>{preference === option ? <HaikoIcon name="check" width={20} height={20} color={theme.primary} /> : null}</Pressable>)}</View></HaikoCard>
      {error ? <ThemedText accessibilityLiveRegion="polite" style={{ color: theme.error }}>{error}</ThemedText> : null}
    </HaikoScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16 },
  options: { gap: 10, marginTop: 4 },
  option: { minHeight: 52, paddingHorizontal: 14, borderWidth: 1, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  preview: { marginTop: 4, borderRadius: 16, shadowOpacity: 0 },
});
