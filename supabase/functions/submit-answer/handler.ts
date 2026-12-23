export type SubmissionPayload = {
  challenge_id: string;
  raw_answer: string;
  idempotency_key: string;
};

export type SubmissionResult = {
  attempt_id: string;
  attempt_number: number;
  is_correct: boolean;
  created_at: string;
};

export type SubmissionError =
  | "AUTH_REQUIRED"
  | "INVALID_REQUEST"
  | "CHALLENGE_NOT_FOUND"
  | "IDEMPOTENCY_CONFLICT"
  | "SUBMISSION_FAILED";

export type SubmissionOutcome =
  | { ok: true; data: SubmissionResult }
  | { ok: false; error: SubmissionError };

export type SubmissionDependencies = {
  submitAnswer: (payload: SubmissionPayload) => Promise<SubmissionOutcome>;
};

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function mapSubmissionError(message?: string): SubmissionError {
  if (message === "HAIKO_AUTH_REQUIRED") return "AUTH_REQUIRED";
  if (message === "HAIKO_IDEMPOTENCY_CONFLICT") {
    return "IDEMPOTENCY_CONFLICT";
  }
  if (message === "HAIKO_CHALLENGE_NOT_FOUND") {
    return "CHALLENGE_NOT_FOUND";
  }
  if (
    message === "HAIKO_INVALID_CHALLENGE" ||
    message === "HAIKO_INVALID_ANSWER" ||
    message === "HAIKO_INVALID_IDEMPOTENCY_KEY"
  ) {
    return "INVALID_REQUEST";
  }
  return "SUBMISSION_FAILED";
}

function parsePayload(value: unknown): SubmissionPayload | null {
  if (typeof value !== "object" || value === null) return null;

  const payload = value as Record<string, unknown>;
  if (
    typeof payload.challenge_id !== "string" ||
    payload.challenge_id.trim() === "" ||
    typeof payload.raw_answer !== "string" ||
    payload.raw_answer.trim() === "" ||
    payload.raw_answer.length > 20 ||
    typeof payload.idempotency_key !== "string" ||
    !UUID_PATTERN.test(payload.idempotency_key)
  ) {
    return null;
  }

  return {
    challenge_id: payload.challenge_id,
    raw_answer: payload.raw_answer,
    idempotency_key: payload.idempotency_key,
  };
}

function errorResponse(error: SubmissionError, status: number): Response {
  return Response.json({ error }, { status });
}

function statusFor(error: SubmissionError): number {
  if (error === "AUTH_REQUIRED") return 401;
  if (error === "INVALID_REQUEST") return 400;
  if (error === "CHALLENGE_NOT_FOUND") return 404;
  if (error === "IDEMPOTENCY_CONFLICT") return 409;
  return 500;
}

export function isSubmissionResult(value: unknown): value is SubmissionResult {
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

export async function handleSubmitAnswer(
  request: Request,
  dependencies: SubmissionDependencies,
): Promise<Response> {
  if (request.method !== "POST") {
    return errorResponse("INVALID_REQUEST", 405);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("INVALID_REQUEST", 400);
  }

  const payload = parsePayload(body);
  if (!payload) {
    return errorResponse("INVALID_REQUEST", 400);
  }

  let outcome: SubmissionOutcome;
  try {
    outcome = await dependencies.submitAnswer(payload);
  } catch (error) {
    console.error("Answer submission failed:", error);
    return errorResponse("SUBMISSION_FAILED", 500);
  }

  if (!outcome.ok) {
    return errorResponse(outcome.error, statusFor(outcome.error));
  }

  return Response.json(outcome.data, { status: 200 });
}
