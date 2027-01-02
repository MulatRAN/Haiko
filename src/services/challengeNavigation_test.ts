/// <reference lib="deno.ns" />

import {
  type ChallengeNavigationCatalogue,
  getNextChallenge,
  getNotionIdForChallenge,
} from "./challengeNavigation.ts";

function assertEquals(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const catalogue: ChallengeNavigationCatalogue = {
  lessons: [
    {
      id: "lesson-a",
      notion_id: "notion-a",
      position: 1,
    },
    {
      id: "lesson-b",
      notion_id: "notion-a",
      position: 2,
    },
  ],
  challenges: [
    {
      id: "challenge-1",
      lesson_id: "lesson-a",
      position: 1,
      kind: "Texte",
      completed: true,
    },
    {
      id: "challenge-2",
      lesson_id: "lesson-a",
      position: 2,
      kind: "Texte",
      completed: false,
    },
    {
      id: "challenge-3",
      lesson_id: "lesson-b",
      position: 1,
      kind: "Texte",
      completed: false,
    },
    {
      id: "challenge-4",
      lesson_id: "lesson-b",
      position: 2,
      kind: "Texte",
      completed: true,
    },
  ],
};

Deno.test("selects the next unfinished challenge in editorial order", () => {
  assertEquals(getNextChallenge(catalogue, "challenge-1")?.id, "challenge-2");
  assertEquals(getNextChallenge(catalogue, "challenge-2")?.id, "challenge-3");
});

Deno.test("returns the notion when the sequence has no unfinished challenge", () => {
  assertEquals(getNextChallenge(catalogue, "challenge-3"), null);
  assertEquals(getNotionIdForChallenge(catalogue, "challenge-3"), "notion-a");
});

Deno.test("skipping does not change completion state", () => {
  const next = getNextChallenge(catalogue, "challenge-1");
  assertEquals(next?.completed, false);
  assertEquals(
    catalogue.challenges?.find((item) => item.id === "challenge-1")?.completed,
    true,
  );
});
