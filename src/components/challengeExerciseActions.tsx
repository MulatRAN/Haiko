import { View } from "react-native";
import { CatalogueAction } from "@/components/cataloguePage";
import { ThemedText } from "@/components/themed-text";

export function ChallengeExerciseActions({
  result,
  explanation,
  isPending,
  isSending,
  onValidate,
  onRetrySubmission,
  onRetry,
  onContinue,
  onSkip,
}: {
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
    return (
      <View style={styles.group}>
        <CatalogueAction
          label={isPending ? "Réessayer l’envoi" : "Valider"}
          onPress={isPending ? onRetrySubmission : onValidate}
          disabled={isSending}
        />
        <CatalogueAction
          label="Passer le défi"
          onPress={onSkip}
          disabled={isSending}
        />
      </View>
    );
  }

  return (
    <View accessibilityLiveRegion="polite" style={styles.group}>
      <ThemedText type="subtitle">{result ? "Correct" : "Incorrect"}</ThemedText>
      <ThemedText>{explanation}</ThemedText>
      <CatalogueAction label="Réessayer" onPress={onRetry} />
      <CatalogueAction label="Continuer" onPress={onContinue} />
    </View>
  );
}

const styles = {
  group: { gap: 12 },
};
