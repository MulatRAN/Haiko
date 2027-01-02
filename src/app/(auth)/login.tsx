import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTextScale } from '@/hooks/TextScaleContext';
import { connecterAvecEmail } from '@/services/authService';

export default function LoginScreen() {
  const { scale } = useTextScale();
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

    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Connexion Haiko
      </ThemedText>



      <TextInput
        style={[styles.input, { fontSize: 16 * scale }]}
        placeholder="Adresse e-mail"
        placeholderTextColor="#888"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.passwordInput, { fontSize: 16 * scale }]}
          placeholder="Mot de passe"
          placeholderTextColor="#888"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.toggleBtn}>
          <ThemedText type="link">{showPassword ? 'Masquer' : 'Afficher'}</ThemedText>
        </Pressable>
      </View>

      {errorMsg && <ThemedText style={[styles.error, { fontSize: 14 * scale }]}>{errorMsg}</ThemedText>}

      <Pressable style={styles.button} onPress={handleLogin} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <ThemedText style={[styles.buttonText, { fontSize: 16 * scale }]}>Se connecter</ThemedText>
        )}
      </Pressable>

      <Link href="/forgot-password" style={styles.link}>
        <ThemedText type="link">Mot de passe oublié ?</ThemedText>
      </Link>

      <Link href="/register" style={styles.link}>
        <ThemedText type="link">Pas encore de compte ? S&apos;inscrire</ThemedText>
      </Link>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { textAlign: 'center', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  passwordInput: { flex: 1, padding: 14, fontSize: 16, color: '#000' },
  toggleBtn: { paddingHorizontal: 14 },
  error: { color: '#d32f2f', fontSize: 14 },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  link: { textAlign: 'center', marginTop: 8 },
});
