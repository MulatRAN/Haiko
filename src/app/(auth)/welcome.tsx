import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fibo } from '@/components/ui/fibo';
import { HaikoButton } from '@/components/ui/haiko-ui';
import { ThemedText } from '@/components/themed-text';
import { useTextScale } from '@/hooks/TextScaleContext';

export default function WelcomeScreen() {
  const router = useRouter();
  const { scale } = useTextScale();

  return (
    <LinearGradient colors={['#6C4DF6', '#5B3FD6', '#3F28A8']} start={{ x: 0.5, y: 0 }} end={{ x: 0.7, y: 1 }} style={styles.page}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View pointerEvents="none" accessibilityElementsHidden style={styles.decorations}>
          <Text allowFontScaling={false} style={[styles.decoration, styles.percent, { fontSize: 54 * scale, lineHeight: 58 * scale }]}>%</Text>
          <Text allowFontScaling={false} style={[styles.decoration, styles.pi, { fontSize: 44 * scale, lineHeight: 48 * scale }]}>π</Text>
          <Text allowFontScaling={false} style={[styles.decoration, styles.square, { fontSize: 40 * scale, lineHeight: 44 * scale }]}>x²</Text>
          <Text allowFontScaling={false} style={[styles.decoration, styles.sigma, { fontSize: 48 * scale, lineHeight: 52 * scale }]}>Σ</Text>
          <Text allowFontScaling={false} style={[styles.decoration, styles.root, { fontSize: 36 * scale, lineHeight: 40 * scale }]}>√</Text>
        </View>
        <View style={styles.hero}>
          <View style={styles.halo}>
            <Svg width="250" height="250" viewBox="0 0 250 250" style={StyleSheet.absoluteFill} pointerEvents="none">
              <Defs>
                <RadialGradient id="welcomeHalo" cx="50%" cy="48%" r="70%">
                  <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.22} />
                  <Stop offset="55%" stopColor="#FFFFFF" stopOpacity={0.14} />
                  <Stop offset="82%" stopColor="#FFFFFF" stopOpacity={0.04} />
                  <Stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
                </RadialGradient>
              </Defs>
              <Circle cx="125" cy="125" r="125" fill="url(#welcomeHalo)" />
            </Svg>
            <Fibo width={220} height={209} mood="curious" showGround />
          </View>
          <ThemedText style={[styles.logo, { color: '#FFFFFF', fontSize: 56 * scale, lineHeight: 62 * scale }]}>haiko</ThemedText>
          <ThemedText style={[styles.tagline, { color: '#FFFFFF', fontSize: 20 * scale, lineHeight: 26 * scale }]}>Les maths, enfin utiles{`\n`}dans ta vie.</ThemedText>
          <ThemedText style={[styles.description, { color: '#FFFFFF', fontSize: 16 * scale, lineHeight: 23 * scale }]}>Une mini-leçon, un défi, une explication.{`\n`}Avec Fibo, tu progresses à ton rythme.</ThemedText>
        </View>
        <View style={styles.actions}>
          <HaikoButton label="C’est parti !" variant="accent" onPress={() => router.push('/register')} />
          <HaikoButton label="J’ai déjà un compte" variant="onboarding" onPress={() => router.push('/login')} />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  safeArea: { flex: 1 },
  decorations: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  decoration: { position: 'absolute', color: 'rgba(255,255,255,0.1)', fontWeight: '900', includeFontPadding: false },
  percent: { left: 24, top: 58 },
  pi: { right: 30, top: 88 },
  square: { left: 40, top: 268 },
  sigma: { right: 36, top: 298 },
  root: { left: 150, top: 38 },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, zIndex: 1 },
  halo: { width: 250, height: 250, borderRadius: 125, alignItems: 'center', justifyContent: 'center' },
  logo: { marginTop: 6, fontWeight: '900', letterSpacing: -1 },
  tagline: { marginTop: 6, textAlign: 'center', fontWeight: '800' },
  description: { marginTop: 12, textAlign: 'center', fontWeight: '600' },
  actions: { paddingHorizontal: 24, paddingBottom: 36, gap: 14, zIndex: 1 },
});
