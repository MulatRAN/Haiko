import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTextScale } from '@/hooks/TextScaleContext';
import { useTheme } from '@/hooks/use-theme';
import { demanderReinitialisationMotDePasse } from '@/services/authService';

export default function ForgotPasswordScreen() {
  const { scale } = useTextScale();
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleResetRequest = async () => {
    setErrorMsg(null);
    setInfoMsg(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await demanderReinitialisationMotDePasse(email);

      // Si erreur réseau explicite, on permet de réessayer ; sinon message neutre obligatoire
      if (error && error.message.toLowerCase().includes('network')) {
        setErrorMsg("L'envoi n'a pas pu aboutir. Vérifiez votre connexion et réessayez.");
      } else {
        setInfoMsg(
          'Si un compte correspond à cette adresse, un e-mail de réinitialisation vient d’être envoyé.'
        );
      }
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
        Mot de passe oublié
      </ThemedText>

      <ThemedText style={[styles.subtitle, { fontSize: 14 * scale }]}>
        Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.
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

      {errorMsg && <ThemedText accessibilityLiveRegion="polite" style={[styles.error, { fontSize: 14 * scale, color: theme.error }]}>{errorMsg}</ThemedText>}
      {infoMsg && <ThemedText accessibilityLiveRegion="polite" style={[styles.success, { fontSize: 14 * scale, color: theme.success }]}>{infoMsg}</ThemedText>}

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleResetRequest} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={theme.primaryText} />
        ) : (
          <ThemedText style={[styles.buttonText, { fontSize: 16 * scale, color: theme.primaryText }]}>Envoyer le lien</ThemedText>
        )}
      </Pressable>

      <Link href="/login" style={styles.link}>
        <ThemedText type="link">Retour à la connexion</ThemedText>
      </Link>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { textAlign: 'center', marginBottom: 4 },
  subtitle: { textAlign: 'center', fontSize: 14, opacity: 0.8 },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  error: { fontSize: 14 },
  success: { fontSize: 14 },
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
