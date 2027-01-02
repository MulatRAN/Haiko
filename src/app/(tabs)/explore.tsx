import React from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useAuth } from '@/hooks/AuthContext';
import { useTheme } from '@/hooks/use-theme';
import { hasPendingAnswers } from '@/services/pendingAnswerStorage';

export default function ProfileScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const { user, signOut } = useAuth();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const handleLogoutPress = async () => {
    const pending = user ? await hasPendingAnswers(user.id) : false;
    Alert.alert(
      'Déconnexion',
      pending
        ? 'Une réponse en attente sera supprimée. Voulez-vous vraiment vous déconnecter ?'
        : 'Voulez-vous vraiment vous déconnecter de votre compte Haiko ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.headerSection}>
          <ThemedText type="subtitle">Mon Profil</ThemedText>
          <ThemedText style={styles.emailText} themeColor="textSecondary">
            {user?.email ?? 'Utilisateur connecté'}
          </ThemedText>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold">Session active</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Votre session est sauvegardée de manière sécurisée sur cet appareil.
          </ThemedText>

          <Pressable
            style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}
            onPress={handleLogoutPress}>
            <ThemedText style={styles.logoutButtonText}>Se déconnecter</ThemedText>
          </Pressable>
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.five,
  },
  headerSection: {
    gap: Spacing.two,
    alignItems: 'center',
    paddingVertical: Spacing.six,
  },
  emailText: {
    textAlign: 'center',
    fontSize: 16,
  },
  card: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.three,
  },
  logoutButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  logoutButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.8,
  },
});
