import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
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
import { connecterAvecEmail } from '@/services/authService';

export default function LoginScreen() {
  const { scale } = useTextScale();
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setErrorMsg(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await connecterAvecEmail(email, password);
      if (error) {
        if (error.message.toLowerCase().includes('invalid login credentials')) {
          setErrorMsg('E-mail ou mot de passe incorrect.');
        } else {
          setErrorMsg('La connexion a échoué. Vérifiez vos informations et réessayez.');
        }
      }
      // Si succès : NavigationGuard détecte la session et redirige automatiquement vers '/'
    } catch {
      setErrorMsg('Erreur réseau. Vérifiez votre connexion internet et réessayez.');
    } finally {
      setSubmitting(false);
    }
  };

  return (

    <ThemedView style={styles.page}>
      <ScrollView contentContainerStyle={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Connexion Haiko
      </ThemedText>



      <TextInput
        accessibilityLabel="Adresse e-mail"
        style={[styles.input, { fontSize: 16 * scale, borderColor: theme.border, backgroundColor: theme.inputBackground, color: theme.text }]}
        placeholder="Adresse e-mail"
        placeholderTextColor={theme.placeholder}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <View style={[styles.passwordContainer, { borderColor: theme.border, backgroundColor: theme.inputBackground }]}>
        <TextInput
          accessibilityLabel="Mot de passe"
          style={[styles.passwordInput, { fontSize: 16 * scale, color: theme.text }]}
          placeholder="Mot de passe"
          placeholderTextColor={theme.placeholder}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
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

      {errorMsg && <ThemedText accessibilityLiveRegion="polite" style={[styles.error, { fontSize: 14 * scale, color: theme.error }]}>{errorMsg}</ThemedText>}

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleLogin} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={theme.primaryText} />
        ) : (
          <ThemedText style={[styles.buttonText, { fontSize: 16 * scale, color: theme.primaryText }]}>Se connecter</ThemedText>
        )}
      </Pressable>

      <Link href="/forgot-password" style={styles.link}>
        <ThemedText type="link">Mot de passe oublié ?</ThemedText>
      </Link>

      <Link href="/register" style={styles.link}>
        <ThemedText type="link">Pas encore de compte ? S&apos;inscrire</ThemedText>
      </Link>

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
  link: { textAlign: 'center', marginTop: 8 },
});
