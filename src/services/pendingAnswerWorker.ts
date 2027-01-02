import type { AnswerSubmissionOutcome } from "./answerSubmission";
import type { PendingAnswer } from "./pendingAnswerQueue";

export type PendingAnswerQueueLike = {
  load: () => Promise<PendingAnswer[]>;
  remove: (idempotency_key: string) => Promise<void>;
};

export type PendingAnswerWorkerState =
  | { status: "idle" }
  | { status: "sending"; pendingAnswer: PendingAnswer }
  | {
    status: "pending";
    pendingAnswer: PendingAnswer;
    retryAt: number;
  }
  | { status: "offline"; pendingAnswer?: PendingAnswer }
  | {
    status: "confirmed";
    pendingAnswer: PendingAnswer;
    result: Extract<AnswerSubmissionOutcome, { ok: true }>["result"];
  }
  | { status: "not_registered"; pendingAnswer: PendingAnswer }
  | { status: "authentication_required"; pendingAnswer: PendingAnswer }
  | { status: "error"; message: string };

export type PendingAnswerWorkerDependencies = {
  queue: PendingAnswerQueueLike;
  submitAnswer: (
    pendingAnswer: PendingAnswer,
  ) => Promise<AnswerSubmissionOutcome>;
  isConnected: () => Promise<boolean>;
  onNetworkChange: (
    callback: (connected: boolean) => void,
  ) => () => void;
  onAppStateChange: (
    callback: (
      state: "active" | "inactive" | "background" | "extension" | "unknown",
    ) => void,
  ) => () => void;
  schedule: (
    callback: () => Promise<void>,
    delay: number,
  ) => unknown;
  cancelScheduled: (handle: unknown) => void;
  onStateChange: (state: PendingAnswerWorkerState) => void;
};

const RETRY_DELAYS = [2_000, 5_000, 15_000, 30_000, 60_000];

export function createPendingAnswerWorker(
  dependencies: PendingAnswerWorkerDependencies,
) {
  let started = false;
  let runningPromise: Promise<void> | null = null;
  let timerHandle: unknown = null;
  let unsubscribeNetwork: (() => void) | null = null;
  let unsubscribeAppState: (() => void) | null = null;
  const retryCounts = new Map<string, number>();

  const emit = (state: PendingAnswerWorkerState) => {
    dependencies.onStateChange(state);
  };

  const clearTimer = () => {
    if (timerHandle !== null) {
      dependencies.cancelScheduled(timerHandle);
      timerHandle = null;
    }
  };

  const retryNow = (): Promise<void> => {
    if (runningPromise) return runningPromise;

    runningPromise = drain().finally(() => {
      runningPromise = null;
    });
    return runningPromise;
  };

  const scheduleRetry = (pendingAnswer: PendingAnswer) => {
    const retryCount = (retryCounts.get(pendingAnswer.idempotency_key) ?? 0) +
      1;
    retryCounts.set(pendingAnswer.idempotency_key, retryCount);

    const delay =
      RETRY_DELAYS[Math.min(retryCount - 1, RETRY_DELAYS.length - 1)];
    clearTimer();
    timerHandle = dependencies.schedule(async () => {
      timerHandle = null;
      await retryNow();
    }, delay);
    emit({
      status: "pending",
      pendingAnswer,
      retryAt: Date.now() + delay,
    });
  };

  async function drain(): Promise<void> {
    let queue: PendingAnswer[];
    try {
      queue = await dependencies.queue.load();
    } catch (error) {
      emit({
        status: "error",
        message: error instanceof Error
          ? error.message
          : "Pending answer queue failed.",
      });
      return;
    }

    if (queue.length === 0) {
      emit({ status: "idle" });
      return;
    }

    let pendingAnswer = queue[0];
    let connected: boolean;
    try {
      connected = await dependencies.isConnected();
    } catch {
      emit({ status: "offline", pendingAnswer });
      return;
    }
    if (!connected) {
      emit({ status: "offline", pendingAnswer });
      return;
    }

    while (true) {
      emit({ status: "sending", pendingAnswer });
      let outcome: AnswerSubmissionOutcome;
      try {
        outcome = await dependencies.submitAnswer(pendingAnswer);
      } catch (error) {
        console.error("[Haiko] Pending answer submission failed:", error);
        outcome = { ok: false, kind: "retryable" };
      }

      if (outcome.ok) {
        try {
          await dependencies.queue.remove(pendingAnswer.idempotency_key);
        } catch (error) {
          emit({
            status: "error",
            message: error instanceof Error
              ? error.message
              : "Pending answer could not be removed.",
          });
          return;
        }
        retryCounts.delete(pendingAnswer.idempotency_key);
        emit({
          status: "confirmed",
          pendingAnswer,
          result: outcome.result,
        });

        try {
          queue = await dependencies.queue.load();
        } catch (error) {
          emit({
            status: "error",
            message: error instanceof Error
              ? error.message
              : "Pending answer queue failed.",
          });
          return;
        }
        if (queue.length === 0) {
          emit({ status: "idle" });
          return;
        }
        pendingAnswer = queue[0];
        continue;
      }

      if (outcome.kind === "retryable") {
        scheduleRetry(pendingAnswer);
        return;
      }
      if (outcome.kind === "authentication_required") {
        emit({ status: "authentication_required", pendingAnswer });
        return;
      }

      try {
        await dependencies.queue.remove(pendingAnswer.idempotency_key);
      } catch (error) {
        emit({
          status: "error",
          message: error instanceof Error
            ? error.message
            : "Pending answer could not be removed.",
        });
        return;
      }
      retryCounts.delete(pendingAnswer.idempotency_key);
      emit({ status: "not_registered", pendingAnswer });

      try {
        queue = await dependencies.queue.load();
      } catch (error) {
        emit({
          status: "error",
          message: error instanceof Error
            ? error.message
            : "Pending answer queue failed.",
        });
        return;
      }
      if (queue.length === 0) {
        emit({ status: "idle" });
        return;
      }
      pendingAnswer = queue[0];
    }
  }

  return {
    async start(): Promise<void> {
      if (started) return;
      started = true;

      unsubscribeNetwork = dependencies.onNetworkChange((connected) => {
        clearTimer();
        void retryNow();
        if (!connected) {
          emit({ status: "offline" });
        }
      });
      unsubscribeAppState = dependencies.onAppStateChange((state) => {
        if (state === "active") void retryNow();
      });

      await retryNow();
    },

    stop(): void {
      started = false;
      unsubscribeNetwork?.();
      unsubscribeAppState?.();
      unsubscribeNetwork = null;
      unsubscribeAppState = null;
      clearTimer();
    },

    retryNow,
  };
}
