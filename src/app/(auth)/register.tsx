import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { HaikoButton, HaikoField, HaikoHeader, HaikoScreen } from '@/components/ui/haiko-ui';
import { HaikoIcon } from '@/components/ui/haiko-icons';
import { ThemedText } from '@/components/themed-text';
import { useTextScale } from '@/hooks/TextScaleContext';
import { useTheme } from '@/hooks/use-theme';
import { inscrireAvecEmail } from '@/services/authService';

export default function RegisterScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { scale } = useTextScale();
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    setErrorMsg(null);
    if (pseudo.trim().length < 2) {
      setErrorMsg('Choisis un pseudo de 2 caractères minimum.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await inscrireAvecEmail(email, password, pseudo);
      if (error) {
        const message = error.message.toLowerCase();
        setErrorMsg(message.includes('already registered') ? 'Cette adresse e-mail est déjà associée à un compte. Essayez de vous connecter.' : 'L’inscription n’a pas pu aboutir. Vérifiez votre saisie et réessayez.');
      }
    } catch {
      setErrorMsg('Erreur réseau. Vérifiez votre connexion internet et réessayez.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <HaikoScreen contentStyle={styles.content}>
      <HaikoHeader onBack={() => router.back()} />
      <View style={styles.copy}><ThemedText type="title">Crée ton compte</ThemedText><ThemedText themeColor="textSecondary">C’est gratuit. Ton pseudo apparaîtra dans le classement.</ThemedText></View>
      <View style={styles.form}>
        <HaikoField label="Pseudo" icon="user" value={pseudo} onChangeText={setPseudo} autoCapitalize="none" maxLength={30} placeholder="Mialy_R" />
        <HaikoField label="Adresse e-mail" icon="mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="mialy.r@mail.mg" />
        <View style={styles.passwordGroup}><HaikoField label="Mot de passe" icon="lock" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} placeholder="8 caractères minimum" style={{ paddingRight: 52 }} /><Pressable accessibilityRole="button" accessibilityLabel={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onPress={() => setShowPassword((value) => !value)} style={styles.passwordToggle}><HaikoIcon name="eye" width={20} height={20} color={theme.textSecondary} /></Pressable></View>
        {password.length > 0 ? <ThemedText type="small" style={{ color: password.length >= 8 ? theme.success : theme.warning }}>{password.length >= 8 ? 'Mot de passe solide' : '8 caractères minimum'}</ThemedText> : null}
        {errorMsg ? <ThemedText accessibilityLiveRegion="polite" style={[styles.error, { color: theme.error, fontSize: 14 * scale }]}>{errorMsg}</ThemedText> : null}
        <HaikoButton label="Créer mon compte" onPress={() => void handleRegister()} loading={submitting} />
        <HaikoButton label="S’inscrire avec Google" onPress={() => undefined} variant="outline" disabled />
      </View>
      <View style={styles.footer}><ThemedText themeColor="textSecondary">Déjà inscrit·e ? </ThemedText><Link href="/login" asChild><Pressable><ThemedText type="link" style={{ color: theme.primary }}>Se connecter</ThemedText></Pressable></Link></View>
    </HaikoScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 18, paddingTop: 4 },
  copy: { gap: 8 },
  form: { gap: 14 },
  passwordGroup: { position: 'relative' },
  passwordToggle: { position: 'absolute', right: 4, bottom: 4, minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  error: { lineHeight: 20 },
  footer: { marginTop: 'auto', paddingTop: 24, paddingBottom: 8, flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
});
