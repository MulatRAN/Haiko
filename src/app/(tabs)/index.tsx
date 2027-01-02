import { useCallback, useEffect, useState } from 'react';
import { useRouter, type Href } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { fetchCatalogue, type Catalogue } from '@/services/catalogueService';
import { useAuth } from '@/hooks/AuthContext';
import { getLastNotion, saveLastNotion } from '@/services/lastNotion';

const resumedAccounts = new Set<string>();

export default function CatalogueScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setCatalogue(await fetchCatalogue());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void fetchCatalogue()
      .then((data) => { if (active) setCatalogue(data); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user || !catalogue || resumedAccounts.has(user.id)) return;
    let active = true;
    void getLastNotion(user.id).then((id) => {
      if (!active) return;
      resumedAccounts.add(user.id);
      if (id && catalogue.notions?.some((notion) => notion.id === id)) {
        router.push({ pathname: '/notion/[id]', params: { id } } as unknown as Href);
      }
    }).catch(() => { if (active) resumedAccounts.add(user.id); });
    return () => { active = false; };
  }, [catalogue, router, user]);

  const openNotion = (id: string) => {
    if (user) void saveLastNotion(user.id, id).catch(() => {});
    router.push({ pathname: '/notion/[id]', params: { id } } as unknown as Href);
  };

  return (
    <ThemedView style={styles.page}>
      <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title">Catalogue</ThemedText>
          {loading && <ActivityIndicator accessibilityLabel="Chargement du catalogue" />}
          {error && (
            <>
              <ThemedText>Impossible de charger le catalogue.</ThemedText>
              <Pressable accessibilityRole="button" onPress={() => void load()}>
                <ThemedText type="link">Réessayer</ThemedText>
              </Pressable>
            </>
          )}
          {!loading && !error && (
            <Pressable accessibilityRole="button" onPress={() => router.push('/parametres' as unknown as Href)} style={styles.settingsAction}>
              <ThemedText type="link">Paramètres</ThemedText>
            </Pressable>
          )}
          {!loading && !error && (catalogue?.notions?.length ?? 0) === 0 && (
            <ThemedText>Aucune notion publiée pour le moment.</ThemedText>
          )}
          {!loading && !error && catalogue?.branches?.map((branch) => (
            <ThemedView key={branch.id} style={styles.group}>
              <ThemedText type="subtitle">{branch.name}</ThemedText>
              {catalogue.notions?.filter((notion) => notion.branch_id === branch.id).map((notion) => (
                <Pressable key={notion.id} accessibilityRole="button" onPress={() => openNotion(notion.id)}>
                  <ThemedView type="backgroundElement" style={styles.card}>
                    <ThemedText type="smallBold">{notion.name}</ThemedText>
                  </ThemedView>
                </Pressable>
              ))}
            </ThemedView>
          ))}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { padding: 20, paddingBottom: 100, gap: 20, width: '100%', maxWidth: 720, alignSelf: 'center' },
  group: { gap: 12 },
  card: { minHeight: 48, padding: 16, borderRadius: 12, justifyContent: "center" },
  settingsAction: { minHeight: 48, justifyContent: "center" },
});
