import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTextScale } from '@/hooks/TextScaleContext';
import { useTheme } from '@/hooks/use-theme';
import { getSupabaseClient } from '@/lib/supabase';

export default function ResetPasswordScreen() {
  const { scale } = useTextScale();
  const theme = useTheme();
  const url = Linking.useURL();
  const router = useRouter();
  const supabase = getSupabaseClient();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Récupération des jetons depuis le lien profond haiko://reset-password
  useEffect(() => {
    if (!url) return;

    const handleRecovery = async () => {
      try {
        const queryPart = url.split('?')[1]?.split('#')[0];
        const hashPart = url.split('#')[1];

        const queryParams = new URLSearchParams(queryPart || '');
        const hashParams = new URLSearchParams(hashPart || '');

        const accessToken =
          hashParams.get('access_token') || queryParams.get('access_token');

        const refreshToken =
          hashParams.get('refresh_token') || queryParams.get('refresh_token');

        const tokenHash =
          queryParams.get('token_hash') || queryParams.get('token');

        const type = queryParams.get('type') || hashParams.get('type');

        if (type !== 'recovery') {
          throw new Error('Type de lien invalide.');
        }

        if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) throw error;

        } else if (tokenHash) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: 'recovery',
          });

          if (error) throw error;

        } else {
          throw new Error('Jeton de récupération introuvable.');
        }

      } catch (error) {
        console.error('Erreur de récupération :', error);
        setErrorMsg('Lien invalide ou expiré. Veuillez refaire une demande.');
      }
    };

    handleRecovery();
  }, [url, supabase]);

  const handleUpdatePassword = async () => {
    setErrorMsg(null);

    if (newPassword.length < 8) {
      setErrorMsg('Le nouveau mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('Les deux mots de passe ne correspondent pas.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setErrorMsg('Le lien est invalide ou expiré. Veuillez refaire une demande.');
      } else {
        Alert.alert(
          'Mot de passe modifié',
          'Votre mot de passe a bien été mis à jour.',
          [{ text: 'Continuer', onPress: () => router.replace('/') }]
        );
      }
    } catch {
      setErrorMsg('Erreur réseau. Vérifiez votre connexion et réessayez.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ThemedView style={styles.page}>
      <ScrollView contentContainerStyle={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Nouveau mot de passe
      </ThemedText>

      <View style={[styles.passwordContainer, { borderColor: theme.border, backgroundColor: theme.inputBackground }]}>
        <TextInput
          accessibilityLabel="Nouveau mot de passe"
          style={[styles.passwordInput, { fontSize: 16 * scale, color: theme.text }]}
          placeholder="Nouveau mot de passe (8 caractères min.)"
          placeholderTextColor={theme.placeholder}
          secureTextEntry={!showPassword}
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          onPress={() => setShowPassword(!showPassword)}
          style={styles.toggleBtn}
        >
          <ThemedText type="link">{showPassword ? 'Masquer' : 'Afficher'}</ThemedText>
        </Pressable>
      </View>

      <TextInput
        accessibilityLabel="Confirmer le mot de passe"
        style={[styles.input, { fontSize: 16 * scale, borderColor: theme.border, backgroundColor: theme.inputBackground, color: theme.text }]}
        placeholder="Confirmer le mot de passe"
        placeholderTextColor={theme.placeholder}
        secureTextEntry={!showPassword}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {errorMsg && <ThemedText accessibilityLiveRegion="polite" style={[styles.error, { fontSize: 14 * scale, color: theme.error }]}>{errorMsg}</ThemedText>}

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleUpdatePassword} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={theme.primaryText} />
        ) : (
          <ThemedText style={[styles.buttonText, { fontSize: 16 * scale, color: theme.primaryText }]}>Enregistrer le mot de passe</ThemedText>
        )}
      </Pressable>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { textAlign: 'center', marginBottom: 8 },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  passwordContainer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
  },
  passwordInput: { flex: 1, minHeight: 48, padding: 14, fontSize: 16 },
  toggleBtn: { minHeight: 48, paddingHorizontal: 14, justifyContent: 'center' },
  error: { fontSize: 14 },
  button: {
    minHeight: 48,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
});
