export type ReviewStatus = "unreviewed" | "needs-decision" | "approved" | "corrected";
export type Perspective = "self" | "addressed" | "neutral";
export type PersonNumber = "1sg" | "1pl" | "2sg" | "2pl" | "none";
export type IconKey =
  | "attention"
  | "baby"
  | "body"
  | "clean"
  | "complete"
  | "direction"
  | "dog"
  | "dog-group"
  | "door"
  | "drink"
  | "food"
  | "hand"
  | "home"
  | "light"
  | "listen"
  | "medical"
  | "movement"
  | "object"
  | "peace"
  | "person"
  | "prayer"
  | "rest"
  | "see"
  | "sleep"
  | "speak"
  | "think"
  | "time"
  | "water"
  | "weight";

interface BaseRow {
  id: string;
  iconKey: IconKey;
  legacyEmoji: string;
  modernTerm: boolean;
  reviewStatus: ReviewStatus;
  reviewFlags: string[];
  auditNote?: string;
}

export interface GrammarCue {
  perspective: Perspective;
  personNumber: PersonNumber;
}

export interface PairRow extends BaseRow {
  kind: "pair";
  variants: string[];
  variantGrammar: GrammarCue[];
}

export interface PhraseRow extends BaseRow {
  kind: "phrase" | "note";
  text: string;
  grammar?: GrammarCue;
}

export type CardRow = PairRow | PhraseRow;

export interface CardSection {
  id: string;
  title: string;
  iconKey: IconKey;
  rows: CardRow[];
}

export interface KoineCard {
  id: string;
  legacyFile: string;
  titleGreek: string;
  titleEnglish: string;
  domain: string;
  status: string;
  date: string;
  iconKey: IconKey;
  contentStatus: "audit-in-progress" | "approved";
  sections: CardSection[];
}

export interface CardDocument {
  schemaVersion: 2;
  contentStatus: "audit-in-progress" | "approved";
  sourcePolicy: string;
  auditDate?: string;
  cards: KoineCard[];
}
