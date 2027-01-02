import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

import { Colors, Spacing } from '@/constants/theme';
import { useThemePreference } from '@/hooks/ThemeContext';

export function SupabaseConfigurationError() {
  const { resolvedTheme } = useThemePreference();
  const colors = Colors[resolvedTheme];

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          Configuration Supabase manquante
        </Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          Ajoutez EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY dans
          .env.local, puis redémarrez Expo.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.four,
  },
  content: {
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: Spacing.two,
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
  },
});
