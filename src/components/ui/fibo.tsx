import Svg, { Circle, Ellipse, G, Path, Rect, type SvgProps } from 'react-native-svg';

export type FiboMood = 'curious' | 'thinking' | 'success' | 'error' | 'offline';

const palette: Record<FiboMood, { body: string; dark: string; light: string; face: string }> = {
  curious: { body: '#14B8A6', dark: '#0B8A7C', light: '#9BEDE1', face: '#1E1B3A' },
  thinking: { body: '#8B6CFF', dark: '#5B3FD6', light: '#DAD0FF', face: '#1E1B3A' },
  success: { body: '#22C55E', dark: '#15803D', light: '#B6F5CB', face: '#1E1B3A' },
  error: { body: '#FF8A4C', dark: '#C2372A', light: '#FFD6BD', face: '#1E1B3A' },
  offline: { body: '#9CA3AF', dark: '#4B5563', light: '#E5E7EB', face: '#1E1B3A' },
};

function BodyMotifs({ color }: { color: string }) {
  return (
    <G fill={color} opacity={0.85}>
      <Path d="M86 96l6-10 6 10z" />
      <Circle cx="110" cy="92" r="3.5" />
      <Path d="M76 104h8M80 100v8" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <Rect x="120" y="98" width="7" height="7" rx="1.5" />
      <Circle cx="98" cy="112" r="2.5" />
    </G>
  );
}

export function Fibo({ mood = 'curious', showGround = false, ...props }: SvgProps & { mood?: FiboMood; showGround?: boolean }) {
  const colors = palette[mood];
  const eyeY = mood === 'success' ? 89 : mood === 'error' ? 91 : 86;

  return (
    <Svg viewBox="0 0 200 190" {...props} accessibilityLabel={`Fibo, état ${mood}`}>
      {showGround ? <G stroke="#9A6A3A" strokeLinecap="round"><Path d="M8 150H192" strokeWidth="7" /><Path d="M24 144v12M60 144v12M96 144v12M132 144v12M168 144v12" strokeWidth="3" /></G> : null}
      <Path d="M64 112C40 112 24 128 26 150c2 22 26 32 40 20 12-10 6-28-8-26-12 2-12 18-2 18" fill="none" stroke={colors.dark} strokeWidth="16" strokeLinecap="round" />
      <Path d="M64 112C40 112 24 128 26 150c2 22 26 32 40 20 12-10 6-28-8-26-12 2-12 18-2 18" fill="none" stroke={colors.body} strokeWidth="10" strokeLinecap="round" />
      <Path d="m86 126-6 20M134 124l6 22" stroke={colors.dark} strokeWidth="10" strokeLinecap="round" />
      <Ellipse cx="80" cy="149" rx="8" ry="4.5" fill={colors.dark} /><Ellipse cx="141" cy="149" rx="8" ry="4.5" fill={colors.dark} />
      <Path d="M58 112C56 84 84 66 118 68c22 2 34 16 34 36s-20 32-48 32c-24 0-44-8-46-24Z" fill={colors.body} />
      <Path d="M64 118c18 14 58 16 84-4-6 16-26 24-46 24-18 0-32-6-38-20Z" fill={colors.light} />
      <G fill={colors.dark}><Circle cx="76" cy="84" r="4" /><Circle cx="90" cy="74" r="4.5" /><Circle cx="106" cy="69" r="5" /><Circle cx="122" cy="69" r="4.5" /></G>
      <BodyMotifs color={colors.light} />
      <Path d="M128 70c12-14 44-12 56 10 8 16 2 36-20 40-14 2-26-4-32-14Z" fill={colors.body} />
      <Path d="M128 74c2-24 22-34 40-20-10 4-20 10-28 22Z" fill={colors.dark} />
      <Circle cx="158" cy={eyeY} r="17" fill={colors.dark} /><Circle cx="158" cy={eyeY} r="14" fill={colors.body} />
      {mood === 'success' ? <Path d="M150 89q8-11 16 0" fill="none" stroke={colors.face} strokeWidth="3.5" strokeLinecap="round" /> : <><Circle cx="158" cy={eyeY} r="10" fill="#fff" /><Circle cx={mood === 'error' ? 161 : 160} cy={eyeY - 1} r="5.5" fill={colors.face} /><Circle cx={mood === 'error' ? 163 : 162} cy={eyeY - 4} r="2" fill="#fff" /></>}
      <Ellipse cx="172" cy="101" rx="5" ry="3" fill="#FF8FA3" opacity=".7" />
      {mood === 'error' ? <Path d="M168 106 184 104" fill="none" stroke={colors.face} strokeWidth="3" strokeLinecap="round" /> : <Path d="M168 106q10 5 18-5" fill="none" stroke={colors.face} strokeWidth="3" strokeLinecap="round" />}
    </Svg>
  );
}
