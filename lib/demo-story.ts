/** Seeded development demo. Never written to IndexedDB; never overwrites a real recording. */

export const DEMO_CARD_ID = "elder-1";

export const DEMO_STORY = {
  cardId: DEMO_CARD_ID,
  label: "Sample story",
  languageCode: "te-IN",
  speechLang: "te-IN",
  transcript:
    "నా చిన్నప్పుడు మా ఊరిలో ఒక పెద్ద మామిడి చెట్టు ఉండేది. వేసవిలో మేమందరం దాని కింద కూర్చుని కథలు చెప్పుకునేవాళ్ళం.",
  englishGloss: "mango tree",
  disclaimer: "Sample story. This is a made-up story for trying the app. It is not a family recording.",
} as const;

export type DemoStory = typeof DEMO_STORY;

export function demoStoryForCard(cardId: string): DemoStory | null {
  return cardId === DEMO_CARD_ID ? DEMO_STORY : null;
}

export function demoSearchText(): string {
  return [DEMO_STORY.label, "Demo story", DEMO_STORY.transcript, DEMO_STORY.englishGloss, "mango", "మామిడి"].join(" ");
}

export function textMatchesQuery(query: string, haystack: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return haystack.toLowerCase().includes(q);
}

export function cardHasVisibleStory(
  cardId: string,
  userStory: { chapters?: unknown[] } | undefined,
): boolean {
  if (userStory?.chapters && userStory.chapters.length > 0) return true;
  return cardId === DEMO_CARD_ID;
}

export function personStoryView<T extends { chapters?: unknown[] }>(
  cardId: string,
  userStory: T | undefined,
): { real: T | null; demo: DemoStory | null; realFirst: boolean } {
  const real = userStory?.chapters && userStory.chapters.length > 0 ? userStory : null;
  const demo = demoStoryForCard(cardId);
  return { real, demo, realFirst: !!real };
}
