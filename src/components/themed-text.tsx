import { Platform, StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTextScale } from '@/hooks/TextScaleContext';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const { scale } = useTextScale();
  const baseStyle = (StyleSheet.flatten(styles[type]) ?? {}) as TextStyle;
  const scaledStyle = {
    ...baseStyle,
    fontSize: (baseStyle.fontSize ?? 16) * scale,
    lineHeight: baseStyle.lineHeight ? baseStyle.lineHeight * scale : undefined,
  };

  return <Text style={[{ color: theme[themeColor ?? 'text'] }, scaledStyle, style]} {...rest} />;
}

const styles = StyleSheet.create({
  small: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
  smallBold: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
  },
  default: {
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
  },
  link: {
    lineHeight: 22,
    fontSize: 14,
    fontWeight: '800',
  },
  linkPrimary: {
    lineHeight: 22,
    fontSize: 14,
    fontWeight: '800',
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 12,
  },
});
