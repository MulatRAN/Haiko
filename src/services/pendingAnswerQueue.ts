export type PendingAnswer = {
  user_id: string;
  idempotency_key: string;
  challenge_id: string;
  raw_answer: string;
  created_at: string;
};

export type PendingAnswerInput = {
  challenge_id: string;
  raw_answer: string;
};

export type PendingAnswerStorage = {
  getItem: () => Promise<string | null>;
  setItem: (value: string) => Promise<void>;
  removeItem: () => Promise<void>;
};

export type PendingAnswerQueueDependencies = {
  userId: string;
  storage: PendingAnswerStorage;
  createIdempotencyKey: () => string;
  now: () => string;
};

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isPendingAnswer(value: unknown): value is PendingAnswer {
  if (typeof value !== "object" || value === null) return false;

  const answer = value as Record<string, unknown>;
  return (
    typeof answer.user_id === "string" &&
    UUID_PATTERN.test(answer.user_id) &&
    typeof answer.idempotency_key === "string" &&
    UUID_PATTERN.test(answer.idempotency_key) &&
    typeof answer.challenge_id === "string" &&
    answer.challenge_id.trim() !== "" &&
    typeof answer.raw_answer === "string" &&
    answer.raw_answer.trim() !== "" &&
    answer.raw_answer.length <= 20 &&
    typeof answer.created_at === "string" &&
    Number.isFinite(Date.parse(answer.created_at))
  );
}

async function readPendingAnswers(
  storage: PendingAnswerStorage,
  userId: string,
): Promise<PendingAnswer[]> {
  const raw = await storage.getItem();
  if (raw === null) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("Pending answer queue is invalid.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isPendingAnswer)) {
    throw new Error("Pending answer queue is invalid.");
  }

  if (parsed.some((answer) => answer.user_id !== userId)) {
    throw new Error("Pending answer queue owner mismatch.");
  }

  return parsed;
}

function validateInput(input: PendingAnswerInput): void {
  if (
    input.challenge_id.trim() === "" ||
    input.raw_answer.trim() === "" ||
    input.raw_answer.length > 20
  ) {
    throw new Error("Invalid pending answer.");
  }
}

export function createPendingAnswerQueue(
  dependencies: PendingAnswerQueueDependencies,
) {
  const { userId, storage, createIdempotencyKey, now } = dependencies;

  if (!UUID_PATTERN.test(userId)) {
    throw new Error("Invalid pending answer owner.");
  }

  return {
    async enqueue(input: PendingAnswerInput): Promise<PendingAnswer> {
      validateInput(input);

      const queue = await readPendingAnswers(storage, userId);
      const idempotency_key = createIdempotencyKey();
      if (!UUID_PATTERN.test(idempotency_key)) {
        throw new Error("Invalid idempotency key.");
      }
      if (queue.some((answer) => answer.idempotency_key === idempotency_key)) {
        throw new Error("Idempotency key already exists.");
      }

      const pendingAnswer: PendingAnswer = {
        user_id: userId,
        idempotency_key,
        challenge_id: input.challenge_id,
        raw_answer: input.raw_answer,
        created_at: now(),
      };
      if (!isPendingAnswer(pendingAnswer)) {
        throw new Error("Invalid pending answer.");
      }

      await storage.setItem(JSON.stringify([...queue, pendingAnswer]));
      return pendingAnswer;
    },

    load(): Promise<PendingAnswer[]> {
      return readPendingAnswers(storage, userId);
    },

    async remove(idempotency_key: string): Promise<void> {
      const queue = await readPendingAnswers(storage, userId);
      const next = queue.filter(
        (answer) => answer.idempotency_key !== idempotency_key,
      );
      if (next.length === queue.length) {
        throw new Error("Pending answer not found.");
      }
      await storage.setItem(JSON.stringify(next));
    },

    async clear(): Promise<void> {
      await storage.removeItem();
    },
  };
}
