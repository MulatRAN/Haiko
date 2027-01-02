/// <reference lib="deno.ns" />

import {
  createPendingAnswerQueue,
  type PendingAnswerStorage,
} from "./pendingAnswerQueue.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

function assertJsonEquals(actual: unknown, expected: unknown): void {
  assertEquals(JSON.stringify(actual), JSON.stringify(expected));
}

async function assertRejects(
  operation: () => Promise<unknown>,
  message: string,
): Promise<void> {
  try {
    await operation();
  } catch (error) {
    if (error instanceof Error) {
      assertEquals(error.message, message);
      return;
    }
    throw error;
  }
  throw new Error(`Expected rejection: ${message}`);
}

function memoryStorage(initial: string | null = null): PendingAnswerStorage & {
  value: string | null;
} {
  const storage = {
    value: initial,
    getItem: () => Promise.resolve(storage.value),
    setItem: (value: string) => {
      storage.value = value;
      return Promise.resolve();
    },
    removeItem: () => {
      storage.value = null;
      return Promise.resolve();
    },
  };
  return storage;
}

function queueWithKeys(keys: string[], storage: PendingAnswerStorage) {
  let index = 0;
  return createPendingAnswerQueue({
    userId: "11111111-1111-1111-1111-111111111111",
    storage,
    createIdempotencyKey: () => keys[index++],
    now: () => "2026-12-23T18:00:00Z",
  });
}

Deno.test("enqueues answers in FIFO order and restores them", async () => {
  const storage = memoryStorage();
  const queue = queueWithKeys([
    "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
  ], storage);

  const first = await queue.enqueue({
    challenge_id: "challenge-a",
    raw_answer: "A",
  });
  const second = await queue.enqueue({
    challenge_id: "challenge-b",
    raw_answer: "B",
  });

  assertJsonEquals(await queue.load(), [first, second]);
  assertEquals(storage.value !== null, true);
});

Deno.test("removes one pending answer and preserves the remaining order", async () => {
  const storage = memoryStorage();
  const queue = queueWithKeys([
    "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    "cccccccc-cccc-cccc-cccc-cccccccccccc",
  ], storage);

  await queue.enqueue({ challenge_id: "challenge-a", raw_answer: "A" });
  const second = await queue.enqueue({
    challenge_id: "challenge-b",
    raw_answer: "B",
  });
  await queue.enqueue({ challenge_id: "challenge-c", raw_answer: "C" });
  await queue.remove(second.idempotency_key);

  assertJsonEquals(
    (await queue.load()).map((answer) => answer.challenge_id),
    ["challenge-a", "challenge-c"],
  );
});

Deno.test("clears the persisted queue", async () => {
  const storage = memoryStorage();
  const queue = queueWithKeys([
    "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  ], storage);

  await queue.enqueue({ challenge_id: "challenge-a", raw_answer: "A" });
  await queue.clear();

  assertEquals(storage.value, null);
  assertJsonEquals(await queue.load(), []);
});

Deno.test("rejects an invalid persisted queue", async () => {
  const queue = queueWithKeys([], memoryStorage("{"));

  await assertRejects(
    () => queue.load(),
    "Pending answer queue is invalid.",
  );
});

Deno.test("rejects a duplicate idempotency key", async () => {
  const storage = memoryStorage();
  const queue = queueWithKeys([
    "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  ], storage);

  await queue.enqueue({ challenge_id: "challenge-a", raw_answer: "A" });
  await assertRejects(
    () => queue.enqueue({ challenge_id: "challenge-b", raw_answer: "B" }),
    "Idempotency key already exists.",
  );
});

Deno.test("rejects a queue persisted for another user", async () => {
  const storage = memoryStorage(JSON.stringify([{
    user_id: "22222222-2222-2222-2222-222222222222",
    idempotency_key: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    challenge_id: "challenge-a",
    raw_answer: "A",
    created_at: "2026-12-23T18:00:00Z",
  }]));
  const queue = queueWithKeys([], storage);

  await assertRejects(
    () => queue.load(),
    "Pending answer queue owner mismatch.",
  );
});
