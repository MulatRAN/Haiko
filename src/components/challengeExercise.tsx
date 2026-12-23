import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { CatalogueAction } from '@/components/cataloguePage';
import { ThemedText } from '@/components/themed-text';
import { isCorrectAnswer, isNumericChallenge, validateAnswer } from '@/services/answerCorrection';
import type { Challenge } from '@/services/catalogueService';

const keys = ['1', '2', '3', '−', '4', '5', '6', '/', '7', '8', '9', ',', '0', '⌫'];
const choices = ['A', 'B', 'C'];

export function ChallengeExercise({ challenge }: { challenge: Challenge }) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<boolean | null>(null);
  const numeric = isNumericChallenge(challenge);

  const updateAnswer = (value: string) => {
    setAnswer(value);
    setError(null);
  };
  const pressKey = (key: string) => {
    if (key === '⌫') updateAnswer(answer.slice(0, -1));
    else if (answer.length < 20) updateAnswer(answer + (key === '−' ? '-' : key));
  };
  const validate = () => {
    const message = validateAnswer(challenge, answer);
    setError(message);
    if (!message) setResult(isCorrectAnswer(challenge, answer));
  };
  const retry = () => {
    setAnswer('');
    setError(null);
    setResult(null);
  };

  return (
    <>
      <ThemedText type="title">Défi {challenge.position}</ThemedText>
      <ThemedText>{challenge.question}</ThemedText>
      {result === null && (challenge.kind === 'Choix multiple' ? (
        <View style={styles.group}>
          {[challenge.choice_a, challenge.choice_b, challenge.choice_c].map((choice, index) => {
            const value = choices[index];
            return choice ? (
              <Pressable key={value} accessibilityRole="radio" accessibilityState={{ checked: answer === value }}
                onPress={() => updateAnswer(value)} style={[styles.choice, answer === value && styles.selected]}>
                <ThemedText>{value}. {choice}</ThemedText>
              </Pressable>
            ) : null;
          })}
        </View>
      ) : (
        <View style={styles.group}>
          <ThemedText>Réponse {challenge.unit ? `(en ${challenge.unit})` : ''}</ThemedText>
          <TextInput accessibilityLabel="Votre réponse" value={answer} onChangeText={updateAnswer}
            maxLength={numeric ? 20 : undefined} showSoftInputOnFocus={!numeric}
            autoCapitalize="none" autoCorrect={false} style={styles.input} />
          {challenge.precision_rule && <ThemedText type="small">Précision : {challenge.precision_rule}</ThemedText>}
          {numeric && <View style={styles.keypad}>
            {keys.map((key) => (
              <Pressable key={key} accessibilityRole="button" accessibilityLabel={key === '⌫' ? 'Effacer' : key}
                onPress={() => pressKey(key)} style={styles.key}>
                <ThemedText>{key}</ThemedText>
              </Pressable>
            ))}
          </View>}
        </View>
      ))}
      {error && <ThemedText accessibilityLiveRegion="polite">{error}</ThemedText>}
      {result === null ? (
        <CatalogueAction label="Valider" onPress={validate} />
      ) : (
        <View accessibilityLiveRegion="polite" style={styles.group}>
          <ThemedText type="subtitle">{result ? 'Correct' : 'Incorrect'}</ThemedText>
          <ThemedText>{challenge.explanation}</ThemedText>
          <CatalogueAction label="Réessayer" onPress={retry} />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  group: { gap: 12 },
  choice: { padding: 14, borderWidth: 1, borderColor: '#8793a5', borderRadius: 10 },
  selected: { borderColor: '#3975e5', borderWidth: 2 },
  input: { padding: 12, borderWidth: 1, borderColor: '#8793a5', borderRadius: 10, color: '#64748b' },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  key: { width: '23%', padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#8793a5', borderRadius: 8 },
});
