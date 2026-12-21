import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { CatalogueAction, CataloguePage } from '@/components/cataloguePage';
import { ThemedText } from '@/components/themed-text';
import { useCatalogue } from '@/hooks/useCatalogue';

export default function NotionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { catalogue, error, retry } = useCatalogue();
  const notion = catalogue?.notions?.find((item) => item.id === id);
  const lessons = (catalogue?.lessons ?? []).filter((item) => item.notion_id === id)
    .sort((a, b) => a.position - b.position);

  return (
    <CataloguePage>
      {error ? <CatalogueAction label="Réessayer le chargement" onPress={retry} /> : !catalogue ? <ActivityIndicator /> : !notion ? (
        <ThemedText>Notion indisponible.</ThemedText>
      ) : (
        <>
          <ThemedText type="title">{notion.name}</ThemedText>
          <ThemedText type="subtitle">Mini-leçons</ThemedText>
          {lessons.map((lesson) => (
            <CatalogueAction key={lesson.id} label={`${lesson.position}. ${lesson.title}`} onPress={() =>
              router.push({ pathname: '/lecon/[id]', params: { id: lesson.id } } as unknown as Href)} />
          ))}
          {lessons.length === 0 && <ThemedText>Aucune mini-leçon disponible.</ThemedText>}
        </>
      )}
      <CatalogueAction label="Retour au catalogue" onPress={() => router.dismissTo('/')} />
    </CataloguePage>
  );
}
