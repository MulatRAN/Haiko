/// <reference lib="deno.ns" />

import {
  handleSubmitAnswer,
  isSubmissionResult,
  mapSubmissionError,
  type SubmissionDependencies,
  type SubmissionOutcome,
  type SubmissionPayload,
} from "./handler.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

function request(body: string): Request {
  return new Request("http://localhost/submit-answer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
}

function dependencies(
  outcome: SubmissionOutcome,
): SubmissionDependencies {
  return {
    submitAnswer: () => Promise.resolve(outcome),
  };
}

Deno.test("rejects malformed JSON", async () => {
  const response = await handleSubmitAnswer(
    request("{"),
    dependencies({
      ok: true,
      data: {
        attempt_id: "attempt-id",
        attempt_number: 1,
        is_correct: true,
        created_at: "2026-12-23T18:00:00Z",
      },
    }),
  );

  assertEquals(response.status, 400);
  assertEquals((await response.json()).error, "INVALID_REQUEST");
});

Deno.test("rejects an invalid payload", async () => {
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    dependencies({
      ok: true,
      data: {
        attempt_id: "attempt-id",
        attempt_number: 1,
        is_correct: true,
        created_at: "2026-12-23T18:00:00Z",
      },
    }),
  );

  assertEquals(response.status, 400);
  assertEquals((await response.json()).error, "INVALID_REQUEST");
});

Deno.test("returns a confirmed submission", async () => {
  const received: { payload?: SubmissionPayload } = {};
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "A",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    {
      submitAnswer: (payload) => {
        received.payload = payload;
        return Promise.resolve({
          ok: true,
          data: {
            attempt_id: "attempt-id",
            attempt_number: 1,
            is_correct: true,
            created_at: "2026-12-23T18:00:00Z",
          },
        });
      },
    },
  );

  assertEquals(response.status, 200);
  assertEquals(received.payload?.challenge_id, "challenge");
  assertEquals((await response.json()).attempt_number, 1);
});

Deno.test("maps authentication failures", async () => {
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "A",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    dependencies({ ok: false, error: "AUTH_REQUIRED" }),
  );

  assertEquals(response.status, 401);
  assertEquals((await response.json()).error, "AUTH_REQUIRED");
});

Deno.test("maps idempotency conflicts", async () => {
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "A",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    dependencies({ ok: false, error: "IDEMPOTENCY_CONFLICT" }),
  );

  assertEquals(response.status, 409);
  assertEquals((await response.json()).error, "IDEMPOTENCY_CONFLICT");
});

Deno.test("maps missing challenges", async () => {
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "A",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    dependencies({ ok: false, error: "CHALLENGE_NOT_FOUND" }),
  );

  assertEquals(response.status, 404);
  assertEquals((await response.json()).error, "CHALLENGE_NOT_FOUND");
});

Deno.test("maps invalid requests", async () => {
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "A",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    dependencies({ ok: false, error: "INVALID_REQUEST" }),
  );

  assertEquals(response.status, 400);
  assertEquals((await response.json()).error, "INVALID_REQUEST");
});

Deno.test("maps unexpected failures", async () => {
  const response = await handleSubmitAnswer(
    request(JSON.stringify({
      challenge_id: "challenge",
      raw_answer: "A",
      idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    })),
    {
      submitAnswer: () => Promise.reject(new Error("unexpected")),
    },
  );

  assertEquals(response.status, 500);
  assertEquals((await response.json()).error, "SUBMISSION_FAILED");
});

Deno.test("validates submission results", () => {
  assertEquals(
    isSubmissionResult({
      attempt_id: "attempt-id",
      attempt_number: 1,
      is_correct: true,
      created_at: "2026-12-23T18:00:00Z",
    }),
    true,
  );
  assertEquals(
    isSubmissionResult({
      attempt_id: "attempt-id",
      attempt_number: 0,
      is_correct: true,
      created_at: "2026-12-23T18:00:00Z",
    }),
    false,
  );
});

Deno.test("maps RPC error messages", () => {
  assertEquals(
    mapSubmissionError("HAIKO_IDEMPOTENCY_CONFLICT"),
    "IDEMPOTENCY_CONFLICT",
  );
  assertEquals(
    mapSubmissionError("HAIKO_CHALLENGE_NOT_FOUND"),
    "CHALLENGE_NOT_FOUND",
  );
  assertEquals(
    mapSubmissionError("HAIKO_INVALID_ANSWER"),
    "INVALID_REQUEST",
  );
  assertEquals(mapSubmissionError("unexpected"), "SUBMISSION_FAILED");
});
