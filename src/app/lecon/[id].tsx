import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Fibo } from '@/components/ui/fibo';
import { HaikoCard, HaikoTag } from '@/components/ui/haiko-ui';
import { CatalogueAction, CataloguePage } from '@/components/cataloguePage';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { useCatalogue } from '@/hooks/useCatalogue';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const { catalogue, error, retry } = useCatalogue();
  const lesson = catalogue?.lessons?.find((item) => item.id === id);
  const challenges = (catalogue?.challenges ?? []).filter((item) => item.lesson_id === id).sort((a, b) => a.position - b.position);
  const openChallenge = (challengeId: string) => router.push({ pathname: '/defi/[id]', params: { id: challengeId } } as unknown as Href);
  const firstChallenge = lesson?.progress.next_challenge_id ?? challenges[0]?.id;

  return (
    <CataloguePage>
      {error ? <CatalogueAction label="Réessayer le chargement" onPress={retry} /> : !catalogue ? <ActivityIndicator color={theme.primary} /> : !lesson ? <ThemedText>Mini-leçon indisponible.</ThemedText> : <>
        <View style={styles.heading}><View style={styles.headingCopy}><HaikoTag tone="lesson">Mini-leçon · 1 min</HaikoTag><ThemedText type="title">{lesson.title}</ThemedText><ThemedText themeColor="textSecondary">Une explication courte avant de passer à la pratique.</ThemedText></View><Fibo width={94} height={90} mood="curious" /></View>
        <HaikoCard tone="lesson"><HaikoTag tone="lesson">À retenir</HaikoTag><ThemedText>{lesson.reminder}</ThemedText></HaikoCard>
        <HaikoCard><HaikoTag tone="points">Piste de démarche</HaikoTag><ThemedText>{lesson.guidance}</ThemedText></HaikoCard>
        {firstChallenge ? <CatalogueAction label="Je passe au défi" onPress={() => openChallenge(firstChallenge)} variant="primary" /> : null}
        <View style={styles.challengeHeading}><ThemedText type="subtitle">Les défis</ThemedText><ThemedText type="small" themeColor="textSecondary">{challenges.length} à découvrir</ThemedText></View>
        {challenges.map((item) => <Pressable key={item.id} accessibilityRole="button" onPress={() => openChallenge(item.id)}><HaikoCard style={styles.challengeCard}><View style={styles.challengeNumber}><ThemedText style={{ color: theme.primary }}>{item.position}</ThemedText></View><View style={styles.challengeCopy}><ThemedText type="smallBold">Défi {item.position}</ThemedText><ThemedText type="small" themeColor="textSecondary">{item.kind}{item.completed ? ' · Terminé' : ''}</ThemedText></View><ThemedText type="link" style={{ color: theme.primary }}>Ouvrir</ThemedText></HaikoCard></Pressable>)}
      </>}
      <CatalogueAction label="Retour" onPress={() => router.back()} variant="ghost" />
    </CataloguePage>
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  headingCopy: { flex: 1, gap: 8 },
  challengeHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  challengeCard: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 72 },
  challengeNumber: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#EEE9FF', alignItems: 'center', justifyContent: 'center' },
  challengeCopy: { flex: 1, gap: 3 },
});
