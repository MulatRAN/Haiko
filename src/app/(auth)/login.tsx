import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { HaikoButton, HaikoField, HaikoHeader, HaikoScreen } from '@/components/ui/haiko-ui';
import { HaikoIcon } from '@/components/ui/haiko-icons';
import { Fibo } from '@/components/ui/fibo';
import { ThemedText } from '@/components/themed-text';
import { useTextScale } from '@/hooks/TextScaleContext';
import { useTheme } from '@/hooks/use-theme';
import { connecterAvecEmail } from '@/services/authService';

export default function LoginScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { scale } = useTextScale();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setErrorMsg(null);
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
      const { error } = await connecterAvecEmail(email, password);
      if (error) setErrorMsg(error.message.toLowerCase().includes('invalid login credentials') ? 'E-mail ou mot de passe incorrect.' : 'La connexion a échoué. Vérifiez vos informations et réessayez.');
    } catch {
      setErrorMsg('Erreur réseau. Vérifiez votre connexion internet et réessayez.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <HaikoScreen contentStyle={styles.content}>
      <HaikoHeader onBack={() => router.replace('/welcome')} backVariant="outlined" />
      <View style={styles.hero}><View style={styles.heroCopy}><ThemedText type="title">Content de te revoir !</ThemedText><ThemedText themeColor="textSecondary">Connecte-toi pour retrouver ta notion en cours.</ThemedText></View><Fibo width={120} height={114} style={styles.fibo} /></View>
      <View style={styles.form}>
        <HaikoField label="Adresse e-mail" icon="mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="mialy.r@mail.mg" style={styles.authField} />
        <View style={styles.passwordGroup}><HaikoField label="Mot de passe" icon="lock" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} placeholder="••••••••" style={[styles.authField, styles.passwordField]} /><Pressable accessibilityRole="button" accessibilityLabel={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onPress={() => setShowPassword((value) => !value)} style={styles.passwordToggle}><HaikoIcon name="eye" width={20} height={20} color={theme.textSecondary} /></Pressable></View>
        <Link href="/forgot-password" asChild><Pressable style={styles.forgot}><ThemedText type="link" style={{ color: theme.primary }}>Mot de passe oublié ?</ThemedText></Pressable></Link>
        {errorMsg ? <ThemedText accessibilityLiveRegion="polite" style={[styles.error, { color: theme.error, fontSize: 14 * scale }]}>{errorMsg}</ThemedText> : null}
        <HaikoButton label="Se connecter" onPress={() => void handleLogin()} loading={submitting} />
        <View style={styles.separator}><View style={[styles.separatorLine, { backgroundColor: theme.border }]} /><ThemedText type="small" themeColor="textSecondary">ou</ThemedText><View style={[styles.separatorLine, { backgroundColor: theme.border }]} /></View>
        <HaikoButton label="Continuer avec Google" onPress={() => undefined} variant="social" leadingIcon="google" disabled />
      </View>
      <View style={styles.footer}><ThemedText themeColor="textSecondary">Pas encore de compte ? </ThemedText><Link href="/register" asChild><Pressable><ThemedText type="link" style={{ color: theme.primary }}>Créer un compte</ThemedText></Pressable></Link></View>
    </HaikoScreen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: 0, paddingHorizontal: 24, paddingTop: 0 },
  hero: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingTop: 6 },
  heroCopy: { flex: 1, gap: 6 },
  fibo: { marginRight: -14 },
  form: { gap: 14, paddingTop: 18 },
  authField: { minHeight: 54, borderWidth: 2, borderRadius: 14 },
  passwordField: { paddingRight: 52 },
  passwordGroup: { position: 'relative' },
  passwordToggle: { position: 'absolute', right: 4, bottom: 4, minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  forgot: { minHeight: 48, alignItems: 'flex-end', justifyContent: 'center' },
  separator: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 6 },
  separatorLine: { flex: 1, height: 2 },
  error: { lineHeight: 20 },
  footer: { marginTop: 'auto', paddingTop: 24, paddingBottom: 34, flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
});
