import { useState } from 'react';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { CatalogueAction, CataloguePage } from '@/components/cataloguePage';
import { ThemedText } from '@/components/themed-text';
import { useCatalogue } from '@/hooks/useCatalogue';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { catalogue, error, retry } = useCatalogue();
  const [selected, setSelected] = useState<string | null>(null);
  const lesson = catalogue?.lessons?.find((item) => item.id === id);
  const challenges = (catalogue?.challenges ?? []).filter((item) => item.lesson_id === id)
    .sort((a, b) => a.position - b.position);
  const challenge = challenges.find((item) => item.id === selected) ?? challenges[0];
  const openChallenge = () => {
    if (challenge) router.push({ pathname: '/defi/[id]', params: { id: challenge.id } } as unknown as Href);
  };

  return (
    <CataloguePage>
      {error ? <CatalogueAction label="Réessayer le chargement" onPress={retry} /> : !catalogue ? <ActivityIndicator /> : !lesson ? (
        <ThemedText>Mini-leçon indisponible.</ThemedText>
      ) : (
        <>
          <ThemedText type="title">{lesson.title}</ThemedText>
          <ThemedText>{lesson.difficulty}</ThemedText>
          <ThemedText type="subtitle">Rappel</ThemedText>
          <ThemedText>{lesson.reminder}</ThemedText>
          <ThemedText type="subtitle">Piste de démarche</ThemedText>
          <ThemedText>{lesson.guidance}</ThemedText>
          {challenges.map((item) => (
            <CatalogueAction key={item.id} label={`${item.id === challenge?.id ? '✓ ' : ''}Défi ${item.position}`}
              onPress={() => setSelected(item.id)} />
          ))}
          {challenge && <>
            <CatalogueAction label="Continuer" onPress={openChallenge} />
            <CatalogueAction label="Passer" onPress={openChallenge} />
          </>}
        </>
      )}
      <CatalogueAction label="Retour" onPress={() => router.back()} />
    </CataloguePage>
  );
}
