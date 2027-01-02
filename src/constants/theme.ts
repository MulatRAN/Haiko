/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1E1B3A',
    background: '#FFF8F0',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EEE9FF',
    textSecondary: '#66627F',
    primary: '#6C4DF6',
    primaryText: '#ffffff',
    accent: '#FFB020',
    accentShadow: '#D98E00',
    error: '#C2372A',
    success: '#15803D',
    border: '#D9D3E8',
    socialBorder: '#8C88A6',
    selectedBorder: '#6C4DF6',
    inputBackground: '#FFFFFF',
    placeholder: '#8B879F',
    lesson: '#0A6F64',
    lessonBackground: '#DDF7F2',
    warning: '#B0470F',
    points: '#8F5500',
    pointsBackground: '#FFF1D6',
    cardShadow: '#D9D2E5',
    primaryShadow: '#4B2FD1',
    successShadow: '#0F5C2B',
    outlineShadow: '#E4DDF2',
    successBackground: '#E7F9EE',
    errorBackground: '#FFF1EF',
  },
  dark: {
    text: '#F4F2FF',
    background: '#141226',
    backgroundElement: '#201D36',
    backgroundSelected: '#2C2552',
    textSecondary: '#ABA7C6',
    primary: '#6C4DF6',
    primaryText: '#ffffff',
    accent: '#FFB020',
    accentShadow: '#D98E00',
    error: '#FF9C90',
    success: '#6EE7A0',
    border: '#8C88A6',
    socialBorder: '#8C88A6',
    selectedBorder: '#B4A2FF',
    inputBackground: '#201D36',
    placeholder: '#ABA7C6',
    lesson: '#7DE1D3',
    lessonBackground: '#143B38',
    warning: '#FFB38A',
    points: '#FFD580',
    pointsBackground: '#493619',
    cardShadow: '#0B0A17',
    primaryShadow: '#4B2FD1',
    successShadow: '#0F5C2B',
    outlineShadow: '#0B0A17',
    successBackground: '#14301F',
    errorBackground: '#361B22',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radii = {
  small: 10,
  medium: 16,
  large: 24,
  pill: 999,
} as const;

export const Typography = {
  title: 28,
  subtitle: 20,
  body: 16,
  small: 13,
  label: 12,
} as const;

export const HaikoShadow = {
  offset: { width: 0, height: 4 },
  opacity: 1,
  radius: 0,
  elevation: 4,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
