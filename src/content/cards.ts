import rawCards from "./cards.json";
import type { CardDocument, KoineCard } from "./schema";

export const cardDocument = rawCards as CardDocument;
export const cards: KoineCard[] = cardDocument.cards;

const legacyCardAliases: Record<string, string> = {
  "009-gym-day-1": "009-gym-exercises",
  "010-gym-day-2": "009-gym-exercises",
  "011-gym-day-3": "009-gym-exercises",
};

export const domains = Array.from(new Set(cards.map((card) => card.domain))).map((domain) => ({
  domain,
  cards: cards.filter((card) => card.domain === domain),
}));

export function findCard(cardId: string): KoineCard | undefined {
  const resolvedId = legacyCardAliases[cardId] ?? cardId;
  return cards.find((card) => card.id === resolvedId);
}
