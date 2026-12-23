import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import {
  createPendingAnswerQueue,
  type PendingAnswerStorage,
} from "@/services/pendingAnswerQueue";

const STORAGE_KEY = "haiko.pendingAnswers";

const storage: PendingAnswerStorage = {
  getItem: () => {
    if (Platform.OS === "web") {
      if (typeof localStorage === "undefined") {
        throw new Error("Pending answer storage is unavailable.");
      }
      return Promise.resolve(localStorage.getItem(STORAGE_KEY));
    }
    return SecureStore.getItemAsync(STORAGE_KEY);
  },
  setItem: async (value) => {
    if (Platform.OS === "web") {
      if (typeof localStorage === "undefined") {
        throw new Error("Pending answer storage is unavailable.");
      }
      localStorage.setItem(STORAGE_KEY, value);
      return;
    }
    await SecureStore.setItemAsync(STORAGE_KEY, value);
  },
  removeItem: async () => {
    if (Platform.OS === "web") {
      if (typeof localStorage === "undefined") {
        throw new Error("Pending answer storage is unavailable.");
      }
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    await SecureStore.deleteItemAsync(STORAGE_KEY);
  },
};

export const pendingAnswerQueue = createPendingAnswerQueue({
  storage,
  createIdempotencyKey: Crypto.randomUUID,
  now: () => new Date().toISOString(),
});
