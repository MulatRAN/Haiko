import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { CatalogueAction, CataloguePage } from '../../components/cataloguePage';
import { ChallengeExercise } from '../../components/challengeExercise';
import { useCatalogue } from '../../hooks/useCatalogue';
import {
  getNextChallenge,
  getNotionIdForChallenge,
} from '../../services/challengeNavigation';
import { fetchChallenge, type Challenge } from '../../services/catalogueService';

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { catalogue } = useCatalogue();

  useEffect(() => {
    let active = true;
    void fetchChallenge(id).then((data) => {
      if (active) setChallenge(data);
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [id, attempt]);

  const goToNextChallenge = () => {
    const nextChallenge = getNextChallenge(catalogue, id);
    if (nextChallenge) {
      router.replace({ pathname: '/defi/[id]', params: { id: nextChallenge.id } });
      return;
    }

    const notionId = getNotionIdForChallenge(catalogue, id);
    if (notionId) {
      router.replace({ pathname: '/notion/[id]', params: { id: notionId } });
      return;
    }

    router.back();
  };

  return (
    <CataloguePage>
      {error ? (
        <CatalogueAction label="Réessayer le chargement" onPress={() => {
          setError(false);
          setChallenge(null);
          setAttempt((value) => value + 1);
        }} />
      ) : !challenge || challenge.id !== id ? <ActivityIndicator /> : (
        <ChallengeExercise
          key={challenge.id}
          challenge={challenge}
          onContinue={goToNextChallenge}
          onSkip={goToNextChallenge}
        />
      )}
      <CatalogueAction label="Retour à la mini-leçon" onPress={() => router.back()} />
    </CataloguePage>
  );
}
