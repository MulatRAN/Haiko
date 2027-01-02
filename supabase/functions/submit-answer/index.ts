import { createSupabaseContext } from "npm:@supabase/server@1";
import {
  handleSubmitAnswer,
  isSubmissionResult,
  mapSubmissionError,
  type SubmissionOutcome,
  type SubmissionPayload,
} from "./handler.ts";

type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: {
      haiko_submit_answer: {
        Args: {
          p_challenge_id: string;
          p_raw_answer: string;
          p_idempotency_key: string;
        };
        Returns: unknown;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

type SupabaseContext = NonNullable<
  Awaited<ReturnType<typeof createSupabaseContext<Database>>>["data"]
>;
type SupabaseClient = SupabaseContext["supabase"];

async function submitAnswer(
  supabase: SupabaseClient,
  payload: SubmissionPayload,
): Promise<SubmissionOutcome> {
  const { data, error } = await supabase.rpc("haiko_submit_answer", {
    p_challenge_id: payload.challenge_id,
    p_raw_answer: payload.raw_answer,
    p_idempotency_key: payload.idempotency_key,
  });

  if (error) {
    return { ok: false, error: mapSubmissionError(error.message) };
  }
  if (!isSubmissionResult(data)) {
    return { ok: false, error: "SUBMISSION_FAILED" };
  }

  return { ok: true, data };
}

export default {
  fetch: async (request: Request): Promise<Response> => {
    const { data: context, error } = await createSupabaseContext<Database>(
      request,
      {
        auth: "user",
      },
    );

    if (error) {
      return Response.json(
        { error: "AUTH_REQUIRED" },
        { status: error.status },
      );
    }

    return handleSubmitAnswer(request, {
      submitAnswer: (payload) => submitAnswer(context.supabase, payload),
    });
  },
};
