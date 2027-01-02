import type { ReactNode } from 'react';
import { useState } from 'react';
import { ActivityIndicator, Animated, Pressable, ScrollView, StyleSheet, TextInput, View, type TextInputProps, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HaikoShadow, Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTextScale } from '@/hooks/TextScaleContext';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HaikoIcon } from './haiko-icons';

export function HaikoScreen({ children, scroll = true, contentStyle }: { children: ReactNode; scroll?: boolean; contentStyle?: ViewStyle }) {
  const content = <View style={[styles.content, contentStyle]}>{children}</View>;
  return <ThemedView style={styles.page}><SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>{scroll ? <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">{content}</ScrollView> : content}</SafeAreaView></ThemedView>;
}

export function HaikoHeader({ title, subtitle, onBack, right, backVariant = 'plain' }: { title?: string; subtitle?: string; onBack?: () => void; right?: ReactNode; backVariant?: 'plain' | 'outlined' }) {
  const theme = useTheme();
  return <View style={styles.header}><View style={styles.headerSide}>{onBack ? <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={onBack} style={[styles.iconButton, backVariant === 'outlined' && { backgroundColor: theme.backgroundElement, borderColor: theme.border }, backVariant === 'outlined' && styles.outlinedIconButton]}><HaikoIcon name="back" width={22} height={22} color={theme.text} /></Pressable> : null}</View><View style={styles.headerText}>{title ? <ThemedText type="subtitle" numberOfLines={2}>{title}</ThemedText> : null}{subtitle ? <ThemedText type="small" themeColor="textSecondary">{subtitle}</ThemedText> : null}</View><View style={[styles.headerSide, styles.headerRight]}>{right}</View></View>;
}

export function HaikoIconButton({ name, label, onPress, disabled = false }: { name: string; label: string; onPress?: () => void; disabled?: boolean }) {
  const theme = useTheme();
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={[styles.iconButton, disabled && styles.disabled]}><HaikoIcon name={name} width={22} height={22} color={theme.text} /></Pressable>;
}

export function HaikoButton({ label, onPress, variant = 'primary', disabled = false, loading = false, icon, leadingIcon }: { label: string; onPress: () => void; variant?: 'primary' | 'outline' | 'success' | 'ghost' | 'social' | 'accent' | 'onboarding'; disabled?: boolean; loading?: boolean; icon?: string; leadingIcon?: string }) {
  const theme = useTheme();
  const [pressProgress] = useState(() => new Animated.Value(0));
  const backgroundColor = variant === 'primary' ? theme.primary : variant === 'success' ? theme.success : variant === 'accent' ? theme.accent : variant === 'ghost' || variant === 'onboarding' ? 'transparent' : theme.backgroundElement;
  const textColor = variant === 'outline' || variant === 'ghost' ? theme.primary : variant === 'social' ? theme.text : variant === 'accent' ? theme.text : variant === 'onboarding' ? '#FFFFFF' : theme.primaryText;
  const isSocial = variant === 'social';
  const depthColor = variant === 'primary' ? theme.primaryShadow : variant === 'success' ? theme.successShadow : variant === 'accent' ? theme.accentShadow : variant === 'ghost' || variant === 'onboarding' ? 'transparent' : theme.outlineShadow;
  const animatePress = (toValue: number) => {
    Animated.spring(pressProgress, { toValue, useNativeDriver: true, speed: 28, bounciness: 2 }).start();
  };
  return <View style={[styles.buttonDepth, { backgroundColor: depthColor, paddingBottom: variant === 'ghost' || variant === 'onboarding' ? 0 : 5 }]}><Animated.View style={[styles.buttonFace, { transform: [{ translateY: pressProgress.interpolate({ inputRange: [0, 1], outputRange: [0, 5] }) }] }]}><Pressable accessibilityRole="button" accessibilityState={{ disabled, busy: loading }} disabled={disabled || loading} onPress={onPress} onPressIn={() => animatePress(1)} onPressOut={() => animatePress(0)} style={[styles.button, { backgroundColor, borderColor: variant === 'outline' ? theme.primary : isSocial ? theme.socialBorder : variant === 'onboarding' ? 'rgba(255,255,255,0.55)' : backgroundColor }, variant === 'outline' && styles.outlineButton, isSocial && styles.socialButton, variant === 'onboarding' && styles.onboardingButton, variant === 'ghost' && styles.ghostButton, disabled && !isSocial && styles.disabled]}>{loading ? <ActivityIndicator color={textColor} /> : <>{leadingIcon ? <HaikoIcon name={leadingIcon} width={20} height={20} color={textColor} /> : null}<ThemedText style={[styles.buttonText, { color: textColor }]}>{label}</ThemedText>{icon ? <HaikoIcon name={icon} width={20} height={20} color={textColor} /> : null}</>}</Pressable></Animated.View></View>;
}

export function HaikoCard({ children, style, tone = 'default' }: { children: ReactNode; style?: ViewStyle; tone?: 'default' | 'success' | 'error' | 'lesson' }) {
  const theme = useTheme();
  const backgroundColor = tone === 'success' ? theme.successBackground : tone === 'error' ? theme.errorBackground : tone === 'lesson' ? theme.lessonBackground : theme.backgroundElement;
  return <ThemedView style={[styles.card, { backgroundColor, borderColor: theme.border, shadowColor: theme.cardShadow }, style]}>{children}</ThemedView>;
}

export function HaikoTag({ children, tone = 'primary' }: { children: ReactNode; tone?: 'primary' | 'lesson' | 'success' | 'error' | 'points' }) {
  const theme = useTheme();
  const colors = tone === 'lesson' ? [theme.lessonBackground, theme.lesson] : tone === 'success' ? [theme.successBackground, theme.success] : tone === 'error' ? [theme.errorBackground, theme.error] : tone === 'points' ? [theme.pointsBackground, theme.points] : [theme.backgroundSelected, theme.primary];
  return <View style={[styles.tag, { backgroundColor: colors[0] }]}><ThemedText style={[styles.tagText, { color: colors[1] }]}>{children}</ThemedText></View>;
}

export function HaikoField({ label, icon, style, ...props }: TextInputProps & { label: string; icon?: string }) {
  const theme = useTheme();
  const { scale } = useTextScale();
  return <View style={styles.fieldGroup}><ThemedText type="smallBold" themeColor="textSecondary">{label}</ThemedText><View style={[styles.field, { borderColor: theme.border, backgroundColor: theme.inputBackground }, style]}>{icon ? <HaikoIcon name={icon} width={20} height={20} color={theme.primary} /> : null}<TextInput {...props} accessibilityLabel={props.accessibilityLabel ?? label} placeholderTextColor={theme.placeholder} style={[styles.input, { color: theme.text, fontSize: 16 * scale }]} /></View></View>;
}

export function HaikoProgress({ value, label }: { value: number; label?: string }) {
  const theme = useTheme();
  return <View accessible accessibilityLabel={label} style={[styles.progressTrack, { backgroundColor: theme.backgroundSelected }]}><View style={[styles.progressFill, { width: `${Math.max(0, Math.min(100, value))}%`, backgroundColor: theme.lesson }]} /></View>;
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 36 },
  content: { width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 20, gap: 16 },
  header: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerSide: { width: 48, minHeight: 48, justifyContent: 'center' },
  headerRight: { alignItems: 'flex-end' },
  headerText: { flex: 1, gap: 2 },
  iconButton: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  outlinedIconButton: { borderWidth: 2, borderRadius: Radii.small },
  buttonDepth: { width: '100%', borderRadius: Radii.medium },
  buttonFace: { width: '100%' },
  button: { minHeight: 54, borderRadius: Radii.medium, borderWidth: 1, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, ...HaikoShadow },
  outlineButton: { shadowOpacity: 0 },
  socialButton: { borderWidth: 2 },
  onboardingButton: { borderWidth: 2, shadowOpacity: 0, shadowOffset: { width: 0, height: 0 }, elevation: 0 },
  ghostButton: { shadowOpacity: 0, borderWidth: 0 },
  buttonText: { fontWeight: '900' },
  card: { borderRadius: Radii.large, borderWidth: 1, padding: 16, gap: 10, shadowOffset: HaikoShadow.offset, shadowOpacity: HaikoShadow.opacity, shadowRadius: HaikoShadow.radius, elevation: HaikoShadow.elevation },
  tag: { alignSelf: 'flex-start', borderRadius: Radii.small, paddingHorizontal: 9, paddingVertical: 5 },
  tagText: { fontSize: 12, lineHeight: 15, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.4 },
  fieldGroup: { gap: 6 },
  field: { minHeight: 52, borderRadius: Radii.small, borderWidth: 1, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, minHeight: 50, paddingVertical: 10, fontSize: 16, fontWeight: '600' },
  progressTrack: { height: 8, borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 8 },
  disabled: { opacity: 0.5 },
});
