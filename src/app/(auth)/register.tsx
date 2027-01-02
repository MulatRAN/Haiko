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
import { inscrireAvecEmail } from '@/services/authService';

export default function RegisterScreen() {
  const { scale } = useTextScale();
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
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
      const { error } = await inscrireAvecEmail(email, password);
      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes('already registered')) {
          setErrorMsg('Cette adresse e-mail est déjà associée à un compte. Essayez de vous connecter.');
        } else if (msg.includes('invalid') && msg.includes('email')) {
          setErrorMsg('Cette adresse e-mail n’est pas valide. Utilisez un domaine réel (ex. @gmail.com).');
        } else {
          //setErrorMsg("L'inscription n'a pas pu aboutir. Vérifiez votre saisie et réessayez.");
          console.log('SUPABASE SIGNUP ERROR:', JSON.stringify(error, null, 2));
          setErrorMsg(`${error.status ?? ''} - ${error.message}`);
        }
      }
      // Si succès : Supabase ouvre immédiatement la session (sans confirmation e-mail)
      // et NavigationGuard redirige automatiquement vers '/'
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
        Créer un compte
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
          placeholder="Mot de passe (8 caractères min.)"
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

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleRegister} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={theme.primaryText} />
        ) : (
          <ThemedText style={[styles.buttonText, { fontSize: 16 * scale, color: theme.primaryText }]}>S&apos;inscrire</ThemedText>
        )}
      </Pressable>

      <Link href="/login" style={styles.link}>
        <ThemedText type="link">Déjà un compte ? Se connecter</ThemedText>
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
  link: { textAlign: 'center', marginTop: 12 },
});
