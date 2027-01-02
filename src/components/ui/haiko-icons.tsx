import Svg, { Circle, Line, Path, Rect, type SvgProps } from 'react-native-svg';

type IconProps = SvgProps & { color?: string };

export function HaikoIcon({ name, color = '#1E1B3A', ...props }: IconProps & { name: string }) {
  const common = { stroke: color, strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  if (name === 'back') return <Svg viewBox="0 0 24 24" {...props}><Path d="M15 5 8 12l7 7" fill="none" {...common} /></Svg>;
  if (name === 'close') return <Svg viewBox="0 0 24 24" {...props}><Path d="m6 6 12 12M18 6 6 18" fill="none" {...common} /></Svg>;
  if (name === 'mail') return <Svg viewBox="0 0 24 24" {...props}><Rect x="3" y="5" width="18" height="14" rx="3" fill="none" {...common} /><Path d="m4 7 8 6 8-6" fill="none" {...common} /></Svg>;
  if (name === 'lock') return <Svg viewBox="0 0 24 24" {...props}><Rect x="4" y="10" width="16" height="11" rx="3" fill="none" {...common} /><Path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" {...common} /></Svg>;
  if (name === 'eye') return <Svg viewBox="0 0 24 24" {...props}><Path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" fill="none" {...common} /><Circle cx="12" cy="12" r="3" fill={color} /></Svg>;
  if (name === 'user') return <Svg viewBox="0 0 24 24" {...props}><Circle cx="12" cy="8" r="4" fill="none" {...common} /><Path d="M4 21c1-4 4-6 8-6s7 2 8 6" fill="none" {...common} /></Svg>;
  if (name === 'chevron') return <Svg viewBox="0 0 24 24" {...props}><Path d="m9 5 7 7-7 7" fill="none" {...common} /></Svg>;
  if (name === 'check') return <Svg viewBox="0 0 24 24" {...props}><Path d="m5 12.5 4.5 4.5L19 7.5" fill="none" {...common} /></Svg>;
  if (name === 'info') return <Svg viewBox="0 0 24 24" {...props}><Circle cx="12" cy="12" r="9" fill="none" {...common} /><Path d="M12 11v6M12 7.5v.5" fill="none" {...common} /></Svg>;
  if (name === 'star') return <Svg viewBox="0 0 24 24" {...props}><Path d="m12 2.5 2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8Z" fill={color} /></Svg>;
  if (name === 'wifi-off') return <Svg viewBox="0 0 24 24" {...props}><Path d="M3 3 21 21M5 8.5a11 11 0 0 1 14 0M8 12a6 6 0 0 1 8 0M11 15.5a2 2 0 0 1 2 0" fill="none" {...common} /></Svg>;
  if (name === 'settings') return <Svg viewBox="0 0 24 24" {...props}><Path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.5V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.5h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5h2.5v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.5H21a1.7 1.7 0 0 0-1.6 1Z" fill="none" {...common} /></Svg>;
  if (name === 'google') return <Svg viewBox="0 0 48 48" {...props}><Path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><Path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><Path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" /><Path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></Svg>;
  return <Svg viewBox="0 0 24 24" {...props}><Line x1="5" y1="12" x2="19" y2="12" {...common} /></Svg>;
}
