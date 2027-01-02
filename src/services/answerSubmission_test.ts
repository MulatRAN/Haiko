/// <reference lib="deno.ns" />

import {
  createAnswerSubmission,
  mapHttpStatus,
  withTimeout,
} from "./answerSubmission.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const pendingAnswer = {
  user_id: "11111111-1111-1111-1111-111111111111",
  idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  challenge_id: "challenge",
  raw_answer: "A",
  created_at: "2026-12-23T18:00:00Z",
};

Deno.test("returns a confirmed answer submission", async () => {
  const submit = createAnswerSubmission({
    invoke: () =>
      Promise.resolve({
        data: {
          attempt_id: "attempt",
          attempt_number: 1,
          is_correct: true,
          created_at: "2026-12-23T18:00:00Z",
        },
        error: null,
      }),
    classifyError: () => Promise.resolve("retryable"),
  });

  assertEquals(
    (await submit(pendingAnswer)).ok,
    true,
  );
});

Deno.test("marks invalid server data as retryable", async () => {
  const submit = createAnswerSubmission({
    invoke: () =>
      Promise.resolve({
        data: { attempt_number: 0 },
        error: null,
      }),
    classifyError: () => Promise.resolve("retryable"),
  });

  assertEquals(
    (await submit(pendingAnswer)).ok,
    false,
  );
});

Deno.test("maps authentication HTTP errors", () => {
  assertEquals(mapHttpStatus(401), "authentication_required");
});

Deno.test("maps non-replayable HTTP errors", () => {
  assertEquals(mapHttpStatus(400), "not_registered");
  assertEquals(mapHttpStatus(404), "not_registered");
  assertEquals(mapHttpStatus(409), "not_registered");
});

Deno.test("maps service HTTP errors as retryable", () => {
  assertEquals(mapHttpStatus(500), "retryable");
  assertEquals(mapHttpStatus(503), "retryable");
});

Deno.test("maps thrown invocation failures as retryable", async () => {
  const submit = createAnswerSubmission({
    invoke: () => Promise.reject(new Error("network")),
    classifyError: () => Promise.resolve("not_registered"),
  });

  assertEquals(
    (await submit(pendingAnswer)).ok,
    false,
  );
});

Deno.test("times out an unanswered invocation", async () => {
  const scheduler: { callback?: () => void } = {};
  const operation = withTimeout(
    new Promise(() => {}),
    10_000,
    (next) => {
      scheduler.callback = next;
      return 1;
    },
    () => {},
  );

  scheduler.callback?.();

  try {
    await operation;
  } catch (error) {
    assertEquals(
      error instanceof Error ? error.message : "",
      "Answer submission timed out.",
    );
    return;
  }
  throw new Error("Expected timeout.");
});
