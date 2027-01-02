import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';

import { Fibo } from '@/components/ui/fibo';
import { HaikoButton, HaikoCard, HaikoIconButton, HaikoProgress, HaikoScreen, HaikoTag } from '@/components/ui/haiko-ui';
import { ThemedText } from '@/components/themed-text';
import { useAuth } from '@/hooks/AuthContext';
import { useTheme } from '@/hooks/use-theme';
import { fetchCatalogue, type Catalogue, type Notion } from '@/services/catalogueService';
import { getLastNotion, saveLastNotion } from '@/services/lastNotion';

const resumedAccounts = new Set<string>();

export default function CatalogueScreen() {
  const router = useRouter();
  const theme = useTheme();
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
    void fetchCatalogue().then((data) => { if (active) setCatalogue(data); }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user || !catalogue || resumedAccounts.has(user.id)) return;
    let active = true;
    void getLastNotion(user.id).then((id) => {
      if (!active) return;
      resumedAccounts.add(user.id);
      if (id && catalogue.notions?.some((notion) => notion.id === id)) router.push({ pathname: '/notion/[id]', params: { id } } as unknown as Href);
    }).catch(() => { if (active) resumedAccounts.add(user.id); });
    return () => { active = false; };
  }, [catalogue, router, user]);

  const currentNotion = useMemo(() => catalogue?.notions?.find((notion) => notion.progress.status === 'En cours'), [catalogue]);
  const pseudo = String(user?.user_metadata?.pseudo ?? user?.email?.split('@')[0] ?? 'toi');
  const openNotion = (notion: Notion) => {
    if (user) void saveLastNotion(user.id, notion.id).catch(() => {});
    router.push({ pathname: '/notion/[id]', params: { id: notion.id } } as unknown as Href);
  };

  return (
    <HaikoScreen contentStyle={styles.content}>
      <View style={styles.header}><View style={styles.avatar}><ThemedText style={styles.avatarText}>{pseudo.charAt(0).toUpperCase()}</ThemedText></View><View style={styles.headerCopy}><ThemedText type="small" themeColor="textSecondary">Salama, {pseudo} !</ThemedText><ThemedText type="subtitle">Prête pour un défi ?</ThemedText></View><HaikoIconButton name="settings" label="Ouvrir les paramètres" onPress={() => router.push('/parametres' as unknown as Href)} /></View>

      {currentNotion ? <Pressable accessibilityRole="button" onPress={() => openNotion(currentNotion)}><HaikoCard style={styles.resumeCard}><Fibo width={126} height={120} mood="curious" /><View style={styles.resumeCopy}><HaikoTag>Ta notion en cours</HaikoTag><ThemedText type="subtitle" style={styles.resumeTitle}>{currentNotion.name}</ThemedText><ThemedText type="small" style={styles.resumeDetail}>{currentNotion.progress.completed_challenges}/{currentNotion.progress.total_challenges} défis terminés</ThemedText><HaikoProgress value={currentNotion.progress.progress_percent} label={`${currentNotion.progress.progress_percent}% de progression`} /><ThemedText type="link" style={styles.resumeLink}>Reprendre</ThemedText></View></HaikoCard></Pressable> : null}

      {loading ? <ActivityIndicator accessibilityLabel="Chargement du catalogue" color={theme.primary} /> : null}
      {error ? <HaikoCard tone="error"><ThemedText>Impossible de charger le catalogue.</ThemedText><HaikoButton label="Réessayer" onPress={() => void load()} /></HaikoCard> : null}
      {!loading && !error && (catalogue?.notions?.length ?? 0) === 0 ? <HaikoCard><ThemedText>Aucune notion publiée pour le moment.</ThemedText></HaikoCard> : null}
      {!loading && !error ? catalogue?.branches?.map((branch) => {
        const notions = catalogue.notions?.filter((notion) => notion.branch_id === branch.id) ?? [];
        if (notions.length === 0) return null;
        return <View key={branch.id} style={styles.branch}><View style={styles.branchTitle}><ThemedText type="subtitle">{branch.name}</ThemedText><ThemedText type="small" themeColor="textSecondary">{notions.length} notion{notions.length > 1 ? 's' : ''}</ThemedText></View>{notions.map((notion) => <Pressable key={notion.id} accessibilityRole="button" onPress={() => openNotion(notion)}><HaikoCard style={styles.notionCard}><View style={styles.notionIcon}><ThemedText style={{ color: theme.lesson, fontSize: 20, fontWeight: '900' }}>%</ThemedText></View><View style={styles.notionCopy}><ThemedText type="smallBold">{notion.name}</ThemedText><ThemedText type="small" themeColor="textSecondary">{notion.progress.status} · {notion.progress.completed_challenges}/{notion.progress.total_challenges}</ThemedText><HaikoProgress value={notion.progress.progress_percent} label={`${notion.progress.progress_percent}% de progression`} /></View></HaikoCard></Pressable>)}</View>;
      }) : null}
    </HaikoScreen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 18 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#C7365A', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: '900', fontSize: 18 },
  headerCopy: { flex: 1, gap: 2 },
  resumeCard: { minHeight: 170, flexDirection: 'row', overflow: 'hidden', paddingRight: 10, backgroundColor: '#6C4DF6', borderColor: '#6C4DF6' },
  resumeCopy: { flex: 1, gap: 8 },
  resumeTitle: { color: '#FFFFFF' },
  resumeDetail: { color: '#F4F2FF' },
  resumeLink: { color: '#FFFFFF' },
  branch: { gap: 10 },
  branchTitle: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  notionCard: { minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: 12 },
  notionIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#DDF7F2', alignItems: 'center', justifyContent: 'center' },
  notionCopy: { flex: 1, gap: 5 },
});
