import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEMO_CARD_ID,
  DEMO_STORY,
  cardHasVisibleStory,
  demoSearchText,
  demoStoryForCard,
  personStoryView,
  textMatchesQuery,
} from "./demo-story.ts";

describe("demo story seed", () => {
  it("is a labelled Telugu mango-tree sample on elder-1 only", () => {
    assert.equal(DEMO_CARD_ID, "elder-1");
    assert.equal(DEMO_STORY.cardId, "elder-1");
    assert.equal(DEMO_STORY.label, "Sample story");
    assert.equal(DEMO_STORY.languageCode, "te-IN");
    assert.equal(
      DEMO_STORY.transcript,
      "నా చిన్నప్పుడు మా ఊరిలో ఒక పెద్ద మామిడి చెట్టు ఉండేది. వేసవిలో మేమందరం దాని కింద కూర్చుని కథలు చెప్పుకునేవాళ్ళం.",
    );
    assert.match(DEMO_STORY.englishGloss.toLowerCase(), /mango tree/);
    assert.match(DEMO_STORY.disclaimer.toLowerCase(), /not a family recording/);
    assert.equal(demoStoryForCard("elder-1")?.label, "Sample story");
    assert.equal(demoStoryForCard("elder-2"), null);
  });

  it("lets young-side search find mango and మామిడి from demo metadata", () => {
    const hay = demoSearchText();
    assert.equal(textMatchesQuery("mango", hay), true);
    assert.equal(textMatchesQuery("mango tree", hay), true);
    assert.equal(textMatchesQuery("మామిడి", hay), true);
    assert.equal(textMatchesQuery("Sample story", hay), true);
    assert.equal(textMatchesQuery("Demo story", hay), true);
    assert.equal(textMatchesQuery("unrelated-word", hay), false);
  });

  it("treats elder-1 as having a story even with no IndexedDB recording", () => {
    assert.equal(cardHasVisibleStory("elder-1", undefined), true);
    assert.equal(cardHasVisibleStory("elder-2", undefined), false);
    assert.equal(
      cardHasVisibleStory("elder-2", { chapters: [{}] }),
      true,
    );
  });

  it("shows a real recording first and never lets the demo replace it", () => {
    const real = { chapters: [{ size: 12 }], transcript: "real words" };
    const withReal = personStoryView("elder-1", real);
    assert.equal(withReal.realFirst, true);
    assert.equal(withReal.real, real);
    assert.equal(withReal.demo?.label, "Sample story");

    const demoOnly = personStoryView("elder-1", undefined);
    assert.equal(demoOnly.realFirst, false);
    assert.equal(demoOnly.real, null);
    assert.equal(demoOnly.demo?.transcript, DEMO_STORY.transcript);

    const other = personStoryView("elder-2", undefined);
    assert.equal(other.demo, null);
    assert.equal(other.real, null);
  });
});
