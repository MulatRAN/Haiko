import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const storageKey = (userId: string) => `haiko.lastNotion.${userId}`;

export async function getLastNotion(userId: string): Promise<string | null> {
  const key = storageKey(userId);
  if (Platform.OS === 'web') {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  }
  return SecureStore.getItemAsync(key);
}

export async function saveLastNotion(userId: string, notionId: string): Promise<void> {
  const key = storageKey(userId);
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, notionId);
    return;
  }
  await SecureStore.setItemAsync(key, notionId);
}
