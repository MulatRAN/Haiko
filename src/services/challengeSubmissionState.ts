import type { PendingAnswerWorkerState } from "./pendingAnswerWorker";

export function isWorkerStateForChallenge(
  state: PendingAnswerWorkerState,
  challengeId: string,
): boolean {
  if (
    state.status === "sending" ||
    state.status === "pending" ||
    state.status === "confirmed" ||
    state.status === "not_registered" ||
    state.status === "authentication_required"
  ) {
    return state.pendingAnswer.challenge_id === challengeId;
  }
  if (state.status === "offline") {
    return state.pendingAnswer?.challenge_id === challengeId;
  }
  return false;
}

export function isPendingWorkerState(
  state: PendingAnswerWorkerState,
  challengeId: string,
): boolean {
  return (
    isWorkerStateForChallenge(state, challengeId) &&
    (state.status === "pending" || state.status === "offline")
  );
}
