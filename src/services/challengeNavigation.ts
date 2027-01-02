export type ChallengeNavigationChallenge = {
  id: string;
  lesson_id: string;
  position: number;
  kind: string;
  completed: boolean;
};

export type ChallengeNavigationCatalogue = {
  lessons: { id: string; notion_id: string; position: number }[] | null;
  challenges: ChallengeNavigationChallenge[] | null;
};

function orderedChallenges(catalogue: ChallengeNavigationCatalogue, notionId: string) {
  const lessonOrder = new Map(
    (catalogue.lessons ?? [])
      .filter((lesson) => lesson.notion_id === notionId)
      .sort((a, b) => a.position - b.position)
      .map((lesson) => [lesson.id, lesson.position]),
  );

  return (catalogue.challenges ?? [])
    .filter((challenge) => lessonOrder.has(challenge.lesson_id))
    .sort((a, b) => {
      const lessonPosition = lessonOrder.get(a.lesson_id)! - lessonOrder.get(b.lesson_id)!;
      return lessonPosition || a.position - b.position;
    });
}

export function getNotionIdForChallenge(
  catalogue: ChallengeNavigationCatalogue | null,
  challengeId: string,
): string | null {
  const challenge = catalogue?.challenges?.find((item) => item.id === challengeId);
  if (!challenge) return null;
  return catalogue?.lessons?.find((lesson) => lesson.id === challenge.lesson_id)
    ?.notion_id ?? null;
}

export function getNextChallenge(
  catalogue: ChallengeNavigationCatalogue | null,
  currentChallengeId: string,
): ChallengeNavigationChallenge | null {
  if (!catalogue) return null;
  const current = catalogue.challenges?.find((item) => item.id === currentChallengeId);
  if (!current) return null;
  const notionId = catalogue.lessons?.find((lesson) => lesson.id === current.lesson_id)
    ?.notion_id;
  if (!notionId) return null;

  const sequence = orderedChallenges(catalogue, notionId);
  const currentIndex = sequence.findIndex((item) => item.id === currentChallengeId);
  if (currentIndex < 0) return null;

  return sequence.slice(currentIndex + 1).find((item) => !item.completed) ?? null;
}
