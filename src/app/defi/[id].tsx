import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { CatalogueAction, CataloguePage } from '@/components/cataloguePage';
import { ChallengeExercise } from '@/components/challengeExercise';
import { fetchChallenge, type Challenge } from '@/services/catalogueService';

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    void fetchChallenge(id).then((data) => {
      if (active) setChallenge(data);
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [id, attempt]);

  return (
    <CataloguePage>
      {error ? (
        <CatalogueAction label="Réessayer le chargement" onPress={() => {
          setError(false);
          setChallenge(null);
          setAttempt((value) => value + 1);
        }} />
      ) : !challenge || challenge.id !== id ? <ActivityIndicator /> : (
        <ChallengeExercise key={challenge.id} challenge={challenge} />
      )}
      <CatalogueAction label="Retour à la mini-leçon" onPress={() => router.back()} />
    </CataloguePage>
  );
}
