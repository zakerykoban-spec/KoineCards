import rawCards from "./cards.json";
import type { CardDocument, KoineCard } from "./schema";

export const cardDocument = rawCards as CardDocument;
export const cards: KoineCard[] = cardDocument.cards;

export const domains = Array.from(new Set(cards.map((card) => card.domain))).map((domain) => ({
  domain,
  cards: cards.filter((card) => card.domain === domain),
}));

export function findCard(cardId: string): KoineCard | undefined {
  return cards.find((card) => card.id === cardId);
}
