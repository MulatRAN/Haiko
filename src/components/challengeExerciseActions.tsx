import { StyleSheet, View } from 'react-native';

import { HaikoButton, HaikoCard } from '@/components/ui/haiko-ui';
import { Fibo } from '@/components/ui/fibo';
import { ThemedText } from '@/components/themed-text';

export function ChallengeExerciseActions({ result, explanation, isPending, isSending, onValidate, onRetrySubmission, onRetry, onContinue, onSkip }: {
  result: boolean | null;
  explanation: string;
  isPending: boolean;
  isSending: boolean;
  onValidate: () => void;
  onRetrySubmission: () => void;
  onRetry: () => void;
  onContinue: () => void;
  onSkip: () => void;
}) {
  if (result === null) {
    return <View style={styles.group}><HaikoButton label={isPending ? 'Réessayer l’envoi' : isSending ? 'Envoi en cours…' : 'Valider'} onPress={isPending ? onRetrySubmission : onValidate} disabled={isSending} /><HaikoButton label="Passer le défi" onPress={onSkip} variant="ghost" disabled={isSending} /></View>;
  }

  return <View accessibilityLiveRegion="polite" style={styles.resultGroup}><HaikoCard tone={result ? 'success' : 'error'} style={styles.resultCard}><Fibo width={92} height={88} mood={result ? 'success' : 'error'} /><View style={styles.resultCopy}><ThemedText type="subtitle" style={{ color: result ? '#15803D' : '#C2372A' }}>{result ? 'Bravo, c’est juste !' : 'Presque !'}</ThemedText><ThemedText>{result ? 'Une étape de plus dans ta progression.' : 'Chaque erreur t’apprend quelque chose. Lis l’explication puis recommence.'}</ThemedText></View></HaikoCard><ThemedText type="smallBold">EXPLICATION DÉTAILLÉE</ThemedText><HaikoCard><ThemedText>{explanation}</ThemedText></HaikoCard><HaikoButton label={result ? 'Défi suivant' : 'Réessayer'} onPress={result ? onContinue : onRetry} variant={result ? 'success' : 'primary'} />{result ? <HaikoButton label="Recommencer" onPress={onRetry} variant="outline" /> : null}</View>;
}

const styles = StyleSheet.create({
  group: { gap: 12 },
  resultGroup: { gap: 12 },
  resultCard: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  resultCopy: { flex: 1, gap: 8 },
});
