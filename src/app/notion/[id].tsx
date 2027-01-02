import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Fibo } from '@/components/ui/fibo';
import { HaikoCard, HaikoProgress, HaikoTag } from '@/components/ui/haiko-ui';
import { CatalogueAction, CataloguePage } from '@/components/cataloguePage';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { useCatalogue } from '@/hooks/useCatalogue';

export default function NotionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const { catalogue, error, retry } = useCatalogue();
  const notion = catalogue?.notions?.find((item) => item.id === id);
  const lessons = (catalogue?.lessons ?? []).filter((item) => item.notion_id === id).sort((a, b) => a.position - b.position);

  return (
    <CataloguePage>
      {error ? <CatalogueAction label="Réessayer le chargement" onPress={retry} /> : !catalogue ? <ActivityIndicator color={theme.primary} /> : !notion ? <ThemedText>Notion indisponible.</ThemedText> : <>
        <View style={styles.top}><View style={styles.titleCopy}><HaikoTag>Le socle</HaikoTag><ThemedText type="title">{notion.name}</ThemedText><ThemedText themeColor="textSecondary">Une notion, des mini-leçons et des défis pour progresser à ton rythme.</ThemedText></View><Fibo width={94} height={90} mood="thinking" /></View>
        <HaikoCard style={styles.progressCard}><View style={styles.progressHeader}><ThemedText type="smallBold">Progression</ThemedText><ThemedText type="small" themeColor="textSecondary">{notion.progress.completed_challenges}/{notion.progress.total_challenges} défis</ThemedText></View><HaikoProgress value={notion.progress.progress_percent} label={`${notion.progress.progress_percent}% de progression`} /><ThemedText type="small" themeColor="textSecondary">{notion.progress.status}</ThemedText></HaikoCard>
        <View style={styles.sectionHeading}><ThemedText type="subtitle">Mini-leçons</ThemedText><ThemedText type="small" themeColor="textSecondary">{lessons.length} disponibles</ThemedText></View>
        {lessons.map((lesson) => <Pressable key={lesson.id} accessibilityRole="button" onPress={() => router.push({ pathname: '/lecon/[id]', params: { id: lesson.id } } as unknown as Href)}><HaikoCard style={styles.lessonCard}><View style={styles.number}><ThemedText style={{ color: theme.primary }}>{lesson.position}</ThemedText></View><View style={styles.lessonCopy}><View style={styles.lessonMeta}><HaikoTag tone="lesson">Mini-leçon</HaikoTag><ThemedText type="small" themeColor="textSecondary">{lesson.difficulty}</ThemedText></View><ThemedText type="smallBold">{lesson.title}</ThemedText><ThemedText type="small" themeColor="textSecondary">{lesson.progress.completed_challenges}/{lesson.progress.total_challenges} défis · {lesson.progress.status}</ThemedText><HaikoProgress value={lesson.progress.progress_percent} label={`${lesson.progress.progress_percent}% de progression`} /></View></HaikoCard></Pressable>)}
        {lessons.length === 0 ? <ThemedText>Aucune mini-leçon disponible.</ThemedText> : null}
      </>}
      <CatalogueAction label="Retour au catalogue" onPress={() => router.dismissTo('/')} variant="ghost" />
    </CataloguePage>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  titleCopy: { flex: 1, gap: 8 },
  progressCard: { gap: 10 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  lessonCard: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  number: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EEE9FF', alignItems: 'center', justifyContent: 'center' },
  lessonCopy: { flex: 1, gap: 7 },
  lessonMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
