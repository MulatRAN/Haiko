import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import {
  createPendingAnswerQueue,
  type PendingAnswerStorage,
} from "@/services/pendingAnswerQueue";

const LEGACY_STORAGE_KEY = "haiko.pendingAnswers";

const storageKey = (userId: string) => `haiko.pendingAnswers.${userId}`;

function createStorage(userId: string): PendingAnswerStorage {
  const key = storageKey(userId);
  return {
    getItem: () => {
      if (Platform.OS === "web") {
        if (typeof localStorage === "undefined") {
          throw new Error("Pending answer storage is unavailable.");
        }
        return Promise.resolve(localStorage.getItem(key));
      }
      return SecureStore.getItemAsync(key);
    },
    setItem: async (value) => {
      if (Platform.OS === "web") {
        if (typeof localStorage === "undefined") {
          throw new Error("Pending answer storage is unavailable.");
        }
        localStorage.setItem(key, value);
        return;
      }
      await SecureStore.setItemAsync(key, value);
    },
    removeItem: async () => {
      if (Platform.OS === "web") {
        if (typeof localStorage === "undefined") {
          throw new Error("Pending answer storage is unavailable.");
        }
        localStorage.removeItem(key);
        return;
      }
      await SecureStore.deleteItemAsync(key);
    },
  };
}

export function getPendingAnswerQueue(userId: string) {
  return createPendingAnswerQueue({
    userId,
    storage: createStorage(userId),
    createIdempotencyKey: Crypto.randomUUID,
    now: () => new Date().toISOString(),
  });
}

export async function clearPendingAnswerQueue(userId: string): Promise<void> {
  await getPendingAnswerQueue(userId).clear();
}

export async function hasPendingAnswers(userId: string): Promise<boolean> {
  return (await getPendingAnswerQueue(userId).load()).length > 0;
}

export async function clearLegacyPendingAnswerQueue(): Promise<void> {
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    }
    return;
  }
  await SecureStore.deleteItemAsync(LEGACY_STORAGE_KEY);
}
