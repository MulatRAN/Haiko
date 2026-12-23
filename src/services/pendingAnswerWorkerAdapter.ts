import * as Network from "expo-network";
import { AppState, type AppStateStatus } from "react-native";
import { submitPendingAnswer } from "@/services/answerSubmissionAdapter";
import { pendingAnswerQueue } from "@/services/pendingAnswerStorage";
import {
  createPendingAnswerWorker,
  type PendingAnswerWorkerState,
} from "@/services/pendingAnswerWorker";

export function createPendingAnswerWorkerAdapter(
  onStateChange: (state: PendingAnswerWorkerState) => void,
) {
  return createPendingAnswerWorker({
    queue: pendingAnswerQueue,
    submitAnswer: submitPendingAnswer,
    isConnected: async () => {
      const state = await Network.getNetworkStateAsync();
      return state.isConnected === true &&
        state.isInternetReachable !== false;
    },
    onNetworkChange: (callback) => {
      const subscription = Network.addNetworkStateListener((state) => {
        callback(state.isConnected === true);
      });
      return () => subscription.remove();
    },
    onAppStateChange: (callback) => {
      const subscription = AppState.addEventListener(
        "change",
        (state: AppStateStatus) => callback(state),
      );
      return () => subscription.remove();
    },
    schedule: (callback, delay) => {
      return setTimeout(() => {
        void callback();
      }, delay);
    },
    cancelScheduled: (handle) => {
      clearTimeout(handle as ReturnType<typeof setTimeout>);
    },
    onStateChange,
  });
}
