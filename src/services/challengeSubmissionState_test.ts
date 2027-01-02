/// <reference lib="deno.ns" />

import {
  isPendingWorkerState,
  isWorkerStateForChallenge,
} from "./challengeSubmissionState.ts";
import type { PendingAnswerWorkerState } from "./pendingAnswerWorker.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const pendingAnswer = {
  user_id: "11111111-1111-1111-1111-111111111111",
  idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  challenge_id: "challenge-a",
  raw_answer: "A",
  created_at: "2026-12-23T18:00:00Z",
};

Deno.test("matches a worker state to the current challenge", () => {
  const state: PendingAnswerWorkerState = {
    status: "pending",
    pendingAnswer,
    retryAt: 1,
  };

  assertEquals(isWorkerStateForChallenge(state, "challenge-a"), true);
  assertEquals(isWorkerStateForChallenge(state, "challenge-b"), false);
  assertEquals(isPendingWorkerState(state, "challenge-a"), true);
});

Deno.test("does not mark an idle worker as pending", () => {
  assertEquals(
    isPendingWorkerState({ status: "idle" }, "challenge-a"),
    false,
  );
});
