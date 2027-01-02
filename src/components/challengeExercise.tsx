import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { ChallengeExerciseActions } from "./challengeExerciseActions";
import { ThemedText } from "@/components/themed-text";
import { HaikoCard, HaikoTag } from "@/components/ui/haiko-ui";
import { HaikoIcon } from "@/components/ui/haiko-icons";
import { useAuth } from "@/hooks/AuthContext";
import { useTextScale } from "@/hooks/TextScaleContext";
import { useTheme } from "@/hooks/use-theme";
import {
  isCorrectAnswer,
  isNumericChallenge,
  validateAnswer,
} from "@/services/answerCorrection";
import {
  isPendingWorkerState,
  isWorkerStateForChallenge,
} from "@/services/challengeSubmissionState";
import { getPendingAnswerQueue } from "@/services/pendingAnswerStorage";
import { createPendingAnswerWorkerAdapter } from "@/services/pendingAnswerWorkerAdapter";
import type { PendingAnswerWorkerState } from "@/services/pendingAnswerWorker";
import type { Challenge } from "@/services/catalogueService";

const keys = [
  "1",
  "2",
  "3",
  "−",
  "4",
  "5",
  "6",
  "/",
  "7",
  "8",
  "9",
  ",",
  "0",
  "⌫",
];
const choices = ["A", "B", "C"];
const keyLabels: Record<string, string> = {
  "1": "Chiffre 1",
  "2": "Chiffre 2",
  "3": "Chiffre 3",
  "−": "Moins",
  "4": "Chiffre 4",
  "5": "Chiffre 5",
  "6": "Chiffre 6",
  "/": "Barre de fraction",
  "7": "Chiffre 7",
  "8": "Chiffre 8",
  "9": "Chiffre 9",
  ",": "Virgule",
  "0": "Chiffre 0",
  "⌫": "Effacer",
};

export function ChallengeExercise({
  challenge,
  onContinue,
  onSkip,
}: {
  challenge: Challenge;
  onContinue: () => void;
  onSkip: () => void;
}) {
  const { user } = useAuth();
  const userId = user?.id;
  const { scale } = useTextScale();
  const theme = useTheme();
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [workerState, setWorkerState] = useState<PendingAnswerWorkerState>({
    status: "idle",
  });
  const router = useRouter();
  const challengeRef = useRef(challenge);
  const answerRef = useRef(answer);
  const routerRef = useRef(router);
  const workerRef = useRef<
    ReturnType<
      typeof createPendingAnswerWorkerAdapter
    > | null
  >(null);
  const submissionInFlightRef = useRef(false);

  useEffect(() => {
    challengeRef.current = challenge;
    answerRef.current = answer;
    routerRef.current = router;
  }, [answer, challenge, router]);

  useEffect(() => {
    if (!userId) return;

    let active = true;
    const queue = getPendingAnswerQueue(userId);
    void queue.load().then((pendingAnswers) => {
      if (!active) return;
      const pendingAnswer = pendingAnswers.find(
        (item) => item.challenge_id === challengeRef.current.id,
      );
      if (pendingAnswer) setAnswer(pendingAnswer.raw_answer);
    }).catch((loadError) => {
      console.error("[Haiko] Pending answer restore failed:", loadError);
    });

    const worker = createPendingAnswerWorkerAdapter(userId, (state) => {
      setWorkerState(state);
      const currentChallenge = challengeRef.current;
      if (
        state.status === "confirmed" &&
        isWorkerStateForChallenge(state, currentChallenge.id)
      ) {
        setResult(isCorrectAnswer(currentChallenge, answerRef.current));
        setSubmitting(false);
        setError(null);
        return;
      }
      if (
        state.status === "sending" &&
        isWorkerStateForChallenge(state, currentChallenge.id)
      ) {
        setSubmitting(true);
        return;
      }
      if (
        (state.status === "pending" || state.status === "offline") &&
        isWorkerStateForChallenge(state, currentChallenge.id)
      ) {
        setError("Envoi non confirmé");
        setSubmitting(false);
        return;
      }
      if (
        state.status === "not_registered" &&
        isWorkerStateForChallenge(state, currentChallenge.id)
      ) {
        setError("Ce résultat n'a pas pu être enregistré");
        setSubmitting(false);
        return;
      }
      if (
        state.status === "authentication_required" &&
        isWorkerStateForChallenge(state, currentChallenge.id)
      ) {
        setSubmitting(false);
        routerRef.current.replace("/(auth)/login");
        return;
      }
      if (state.status === "error") {
        setError("Envoi non confirmé");
        setSubmitting(false);
      }
    });
    workerRef.current = worker;
    void worker.start();
    return () => {
      active = false;
      worker.stop();
      workerRef.current = null;
    };
  }, [userId]);

  const numeric = isNumericChallenge(challenge);
  const currentWorkerState =
    isWorkerStateForChallenge(workerState, challenge.id) ? workerState : null;
  const isPending = currentWorkerState !== null &&
    isPendingWorkerState(currentWorkerState, challenge.id);
  const isSending = submitting ||
    (currentWorkerState?.status === "sending");
  const disabled = isSending || isPending;

  const updateAnswer = (value: string) => {
    setAnswer(value);
    setError(null);
  };
  const pressKey = (key: string) => {
    if (key === "⌫") updateAnswer(answer.slice(0, -1));
    else if (answer.length < 20) {
      updateAnswer(answer + (key === "−" ? "-" : key));
    }
  };
  const validate = async () => {
    if (submissionInFlightRef.current) return;

    const message = validateAnswer(challenge, answer);
    setError(message);
    if (message) return;

    submissionInFlightRef.current = true;
    setSubmitting(true);
    try {
      const worker = workerRef.current;
      if (!worker) throw new Error("Pending answer worker unavailable.");
      if (!user) throw new Error("Authentication required.");
      await getPendingAnswerQueue(user.id).enqueue({
        challenge_id: challenge.id,
        raw_answer: answer,
      });
      await worker.retryNow();
    } catch (error) {
      console.error("[Haiko] Pending answer enqueue failed:", error);
      setError("Envoi non confirmé");
      setSubmitting(false);
    } finally {
      submissionInFlightRef.current = false;
    }
  };
  const retrySubmission = async () => {
    if (submissionInFlightRef.current) return;

    submissionInFlightRef.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const worker = workerRef.current;
      if (!worker) throw new Error("Pending answer worker unavailable.");
      await worker.retryNow();
    } catch (error) {
      console.error("[Haiko] Manual answer retry failed:", error);
      setError("Envoi non confirmé");
      setSubmitting(false);
    } finally {
      submissionInFlightRef.current = false;
    }
  };
  const resetAttempt = () => {
    setAnswer("");
    setError(null);
    setResult(null);
    setSubmitting(false);
    submissionInFlightRef.current = false;
    setWorkerState({ status: "idle" });
  };

  return (
    <>
      <View style={styles.topbar}><View style={styles.topbarCopy}><HaikoTag tone={challenge.kind === "Choix multiple" ? "primary" : "lesson"}>Défi {challenge.position}</HaikoTag><ThemedText type="small" themeColor="textSecondary">{challenge.kind}</ThemedText></View><View style={styles.stepDots}><View style={styles.dotDone} /><View style={styles.dotActive} /></View></View>
      <HaikoCard style={styles.questionCard}><ThemedText>{challenge.question}</ThemedText></HaikoCard>
      {result === null && (challenge.kind === "Choix multiple"
        ? (
          <View style={styles.group}>
            {[challenge.choice_a, challenge.choice_b, challenge.choice_c].map(
              (choice, index) => {
                const value = choices[index];
                return choice
                  ? (
                    <Pressable
                      key={value}
                      accessibilityRole="radio"
                      accessibilityState={{
                        checked: answer === value,
                        disabled,
                      }}
                      disabled={disabled}
                      onPress={() => updateAnswer(value)}
                      style={[
                        styles.choice,
                        { borderColor: theme.border, backgroundColor: theme.inputBackground },
                        answer === value && [
                          styles.selected,
                          { borderColor: theme.selectedBorder, backgroundColor: theme.backgroundSelected },
                        ],
                      ]}
                    >
                      <View style={[styles.choiceKey, { borderColor: answer === value ? theme.primary : theme.border, backgroundColor: answer === value ? theme.primary : theme.backgroundElement }]}><ThemedText style={{ color: answer === value ? theme.primaryText : theme.text }}>{value}</ThemedText></View><ThemedText style={styles.choiceText}>{choice}</ThemedText>{answer === value ? <HaikoIcon name="check" width={22} height={22} color={theme.primary} /> : null}
                    </Pressable>
                  )
                  : null;
              },
            )}
          </View>
        )
        : (
          <View style={styles.group}>
            <ThemedText type="smallBold">Ta réponse {challenge.unit ? `(en ${challenge.unit})` : ""}</ThemedText>
            <TextInput
              accessibilityLabel="Votre réponse"
              accessibilityHint="Saisissez votre réponse."
              value={answer}
              onChangeText={updateAnswer}
              maxLength={numeric ? 20 : undefined}
              showSoftInputOnFocus={!numeric}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!disabled}
              style={[styles.input, { fontSize: 24 * scale, borderColor: theme.selectedBorder, color: theme.text, backgroundColor: theme.inputBackground }]}
            />
            {challenge.precision_rule && (
              <ThemedText type="small">
                Précision : {challenge.precision_rule}
              </ThemedText>
            )}
            {numeric && (
              <View style={styles.keypad}>
                {keys.map((key) => (
                  <Pressable
                    key={key}
                    accessibilityRole="button"
                    accessibilityLabel={keyLabels[key]}
                    accessibilityState={{ disabled }}
                    disabled={disabled}
                    onPress={() => pressKey(key)}
                    style={[styles.key, { borderColor: theme.border, backgroundColor: theme.backgroundElement }]}
                  >
                    <ThemedText>{key}</ThemedText>
                  </Pressable>
                ))}
              </View>
            )}
          </View>
        ))}
      {error && (
        <ThemedText accessibilityLiveRegion="polite">{error}</ThemedText>
      )}
      <ThemedText
        accessibilityLiveRegion="polite"
        importantForAccessibility="yes"
        style={styles.announcement}
      >
        Saisie : {answer || "vide"}
      </ThemedText>
      <ThemedText
        accessibilityLiveRegion="polite"
        importantForAccessibility="yes"
        style={styles.announcement}
      >
        {isSending ? "Envoi en cours" : isPending ? "Envoi non confirmé" : ""}
      </ThemedText>
      <ChallengeExerciseActions
        result={result}
        explanation={challenge.explanation}
        isPending={isPending}
        isSending={isSending}
        onValidate={validate}
        onRetrySubmission={retrySubmission}
        onRetry={resetAttempt}
        onContinue={onContinue}
        onSkip={onSkip}
      />
    </>
  );
}

const styles = StyleSheet.create({
  group: { gap: 12 },
  topbar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  topbarCopy: { gap: 5 },
  stepDots: { flexDirection: "row", gap: 6, alignItems: "center" },
  dotDone: { width: 32, height: 6, borderRadius: 6, backgroundColor: "#14B8A6" },
  dotActive: { width: 32, height: 6, borderRadius: 6, backgroundColor: "#6C4DF6" },
  questionCard: { gap: 8 },
  choice: {
    minHeight: 64,
    padding: 10,
    borderWidth: 1,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  selected: { borderWidth: 2 },
  choiceKey: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  choiceText: { flex: 1 },
  input: {
    minHeight: 60,
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  keypad: { flexDirection: "row", flexWrap: "wrap", gap: 8, padding: 8, borderRadius: 16 },
  key: {
    width: "31%",
    minHeight: 48,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
  },
  announcement: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
  },
});
