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
  classifyError: (error) => {
    if (error instanceof FunctionsHttpError) {
      return mapHttpStatus(error.context.status);
    }
    return "retryable";
  },
});
