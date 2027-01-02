import type { PendingAnswer } from "./pendingAnswerQueue";

export type AnswerSubmissionResult = {
  attempt_id: string;
  attempt_number: number;
  is_correct: boolean;
  created_at: string;
};

export type AnswerSubmissionFailureKind =
  | "retryable"
  | "not_registered"
  | "authentication_required";

export type AnswerSubmissionOutcome =
  | { ok: true; result: AnswerSubmissionResult }
  | { ok: false; kind: AnswerSubmissionFailureKind };

export type AnswerSubmissionInvokeResult = {
  data: unknown;
  error: unknown;
};

export type AnswerSubmissionDependencies = {
  invoke: (
    body: {
      challenge_id: string;
      raw_answer: string;
      idempotency_key: string;
    },
  ) => Promise<AnswerSubmissionInvokeResult>;
  classifyError: (
    error: unknown,
  ) => Promise<AnswerSubmissionFailureKind>;
};

export function withTimeout<T>(
  operation: Promise<T>,
  timeoutMs: number,
  schedule: (callback: () => void, delay: number) => unknown,
  cancel: (handle: unknown) => void,
): Promise<T> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const handle = schedule(() => {
      if (settled) return;
      settled = true;
      reject(new Error("Answer submission timed out."));
    }, timeoutMs);

    operation.then(
      (value) => {
        if (settled) return;
        settled = true;
        cancel(handle);
        resolve(value);
      },
      (error) => {
        if (settled) return;
        settled = true;
        cancel(handle);
        reject(error);
      },
    );
  });
}

function isSubmissionResult(value: unknown): value is AnswerSubmissionResult {
  if (typeof value !== "object" || value === null) return false;

  const result = value as Record<string, unknown>;
  return (
    typeof result.attempt_id === "string" &&
    typeof result.attempt_number === "number" &&
    Number.isInteger(result.attempt_number) &&
    result.attempt_number > 0 &&
    typeof result.is_correct === "boolean" &&
    typeof result.created_at === "string"
  );
}

export function mapHttpStatus(status: number): AnswerSubmissionFailureKind {
  if (status === 401) return "authentication_required";
  if (status >= 400 && status < 500) return "not_registered";
  return "retryable";
}

export function createAnswerSubmission(
  dependencies: AnswerSubmissionDependencies,
) {
  return async (
    pendingAnswer: PendingAnswer,
  ): Promise<AnswerSubmissionOutcome> => {
    try {
      const { data, error } = await dependencies.invoke({
        challenge_id: pendingAnswer.challenge_id,
        raw_answer: pendingAnswer.raw_answer,
        idempotency_key: pendingAnswer.idempotency_key,
      });

      if (error) {
        return {
          ok: false,
          kind: await dependencies.classifyError(error),
        };
      }
      if (!isSubmissionResult(data)) {
        return { ok: false, kind: "retryable" };
      }

      return { ok: true, result: data };
    } catch (error) {
      console.error("[Haiko] Answer submission invocation failed:", error);
      return { ok: false, kind: "retryable" };
    }
  };
}
