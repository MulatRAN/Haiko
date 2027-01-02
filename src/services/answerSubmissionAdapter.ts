import { FunctionsHttpError } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase";
import {
  createAnswerSubmission,
  mapHttpStatus,
  withTimeout,
} from "@/services/answerSubmission";

export const submitPendingAnswer = createAnswerSubmission({
  invoke: async (body) => {
    const supabase = getSupabaseClient();
    const result = await withTimeout(
      supabase.functions.invoke("submit-answer", { body }),
      10_000,
      (callback, delay) => setTimeout(callback, delay),
      (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>),
    );
    return result;
  },
  classifyError: async (error) => {
    console.error("[Haiko] Answer submission error:", error);
    if (error instanceof FunctionsHttpError) {
      let body: unknown = null;
      try {
        body = await error.context.clone().json();
      } catch {
        console.error(
          "[Haiko] Answer submission error body could not be read.",
        );
      }
      console.error("[Haiko] Answer submission HTTP error:", {
        status: error.context.status,
        body,
      });
      if (
        error.context.status === 404 &&
        typeof body === "object" &&
        body !== null &&
        (body as Record<string, unknown>).code === "NOT_FOUND"
      ) {
        return "retryable";
      }
      return mapHttpStatus(error.context.status);
    }
    return "retryable";
  },
});
