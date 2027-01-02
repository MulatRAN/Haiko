/// <reference lib="deno.ns" />

import type { AnswerSubmissionOutcome } from "./answerSubmission.ts";
import {
  createPendingAnswerWorker,
  type PendingAnswerQueueLike,
  type PendingAnswerWorkerState,
} from "./pendingAnswerWorker.ts";
import type { PendingAnswer } from "./pendingAnswerQueue.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

function pendingAnswer(
  idempotency_key: string,
  challenge_id: string,
): PendingAnswer {
  return {
    user_id: "11111111-1111-1111-1111-111111111111",
    idempotency_key,
    challenge_id,
    raw_answer: "A",
    created_at: "2026-12-23T18:00:00Z",
  };
}

function createQueue(initial: PendingAnswer[]): PendingAnswerQueueLike & {
  pending: PendingAnswer[];
} {
  const queue = {
    pending: initial,
    load: () => Promise.resolve([...queue.pending]),
    remove: (idempotency_key: string) => {
      queue.pending = queue.pending.filter(
        (answer) => answer.idempotency_key !== idempotency_key,
      );
      return Promise.resolve();
    },
  };
  return queue;
}

function fakeScheduler() {
  const scheduled: {
    callback: () => Promise<void>;
    delay: number;
  }[] = [];
  return {
    schedule: (callback: () => Promise<void>, delay: number) => {
      scheduled.push({ callback, delay });
      return scheduled.length;
    },
    cancelScheduled: () => {},
    runNext: async () => {
      const item = scheduled.shift();
      if (!item) throw new Error("No scheduled callback.");
      await item.callback();
    },
    delays: () => scheduled.map((item) => item.delay),
  };
}

function result(): Extract<AnswerSubmissionOutcome, { ok: true }>["result"] {
  return {
    attempt_id: "attempt",
    attempt_number: 1,
    is_correct: true,
    created_at: "2026-12-23T18:00:00Z",
  };
}

Deno.test("processes pending answers in FIFO order", async () => {
  const queue = createQueue([
    pendingAnswer("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "challenge-a"),
    pendingAnswer("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", "challenge-b"),
  ]);
  const submitted: string[] = [];
  const states: PendingAnswerWorkerState[] = [];
  const worker = createPendingAnswerWorker({
    queue,
    submitAnswer: (answer) => {
      submitted.push(answer.challenge_id);
      return Promise.resolve({ ok: true, result: result() });
    },
    isConnected: () => Promise.resolve(true),
    onNetworkChange: () => () => {},
    onAppStateChange: () => () => {},
    schedule: () => 1,
    cancelScheduled: () => {},
    onStateChange: (state) => states.push(state),
  });

  await worker.retryNow();

  assertEquals(submitted.join(","), "challenge-a,challenge-b");
  assertEquals(queue.pending.length, 0);
  assertEquals(states.at(-1)?.status, "idle");
});

Deno.test("uses the documented retry delay sequence", async () => {
  const queue = createQueue([
    pendingAnswer("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "challenge-a"),
  ]);
  const scheduler = fakeScheduler();
  const worker = createPendingAnswerWorker({
    queue,
    submitAnswer: () =>
      Promise.resolve({
        ok: false,
        kind: "retryable",
      }),
    isConnected: () => Promise.resolve(true),
    onNetworkChange: () => () => {},
    onAppStateChange: () => () => {},
    schedule: scheduler.schedule,
    cancelScheduled: scheduler.cancelScheduled,
    onStateChange: () => {},
  });

  await worker.retryNow();
  assertEquals(scheduler.delays()[0], 2_000);

  for (const delay of [5_000, 15_000, 30_000, 60_000, 60_000]) {
    await scheduler.runNext();
    assertEquals(scheduler.delays()[0], delay);
  }
});

Deno.test("removes a non-replayable answer", async () => {
  const queue = createQueue([
    pendingAnswer("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "challenge-a"),
  ]);
  const states: PendingAnswerWorkerState[] = [];
  const worker = createPendingAnswerWorker({
    queue,
    submitAnswer: () =>
      Promise.resolve({
        ok: false,
        kind: "not_registered",
      }),
    isConnected: () => Promise.resolve(true),
    onNetworkChange: () => () => {},
    onAppStateChange: () => () => {},
    schedule: () => 1,
    cancelScheduled: () => {},
    onStateChange: (state) => states.push(state),
  });

  await worker.retryNow();

  assertEquals(queue.pending.length, 0);
  assertEquals(states.at(-1)?.status, "idle");
  assertEquals(
    states.some((state) => state.status === "not_registered"),
    true,
  );
});

Deno.test("keeps an answer pending after authentication failure", async () => {
  const queue = createQueue([
    pendingAnswer("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "challenge-a"),
  ]);
  const states: PendingAnswerWorkerState[] = [];
  const worker = createPendingAnswerWorker({
    queue,
    submitAnswer: () =>
      Promise.resolve({
        ok: false,
        kind: "authentication_required",
      }),
    isConnected: () => Promise.resolve(true),
    onNetworkChange: () => () => {},
    onAppStateChange: () => () => {},
    schedule: () => 1,
    cancelScheduled: () => {},
    onStateChange: (state) => states.push(state),
  });

  await worker.retryNow();

  assertEquals(queue.pending.length, 1);
  assertEquals(states.at(-1)?.status, "authentication_required");
});

Deno.test("retries on network reconnect and app activation", async () => {
  let connected = false;
  const listeners: {
    network?: (connected: boolean) => void;
    appState?: (
      state:
        | "active"
        | "inactive"
        | "background"
        | "extension"
        | "unknown",
    ) => void;
  } = {};
  const queue = createQueue([
    pendingAnswer("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "challenge-a"),
  ]);
  let submissions = 0;
  const worker = createPendingAnswerWorker({
    queue,
    submitAnswer: () => {
      submissions += 1;
      return Promise.resolve({ ok: true, result: result() });
    },
    isConnected: () => Promise.resolve(connected),
    onNetworkChange: (callback) => {
      listeners.network = callback;
      return () => {};
    },
    onAppStateChange: (callback) => {
      listeners.appState = callback;
      return () => {};
    },
    schedule: () => 1,
    cancelScheduled: () => {},
    onStateChange: () => {},
  });

  await worker.start();
  assertEquals(submissions, 0);

  connected = true;
  listeners.network?.(true);
  await worker.retryNow();
  assertEquals(submissions, 1);

  queue.pending.push(
    pendingAnswer("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", "challenge-b"),
  );
  connected = false;
  await worker.retryNow();
  listeners.appState?.("active");
  connected = true;
  await worker.retryNow();
  assertEquals(submissions, 2);

  worker.stop();
});
