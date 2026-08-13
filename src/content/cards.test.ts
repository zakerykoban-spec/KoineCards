import { describe, expect, it } from "vitest";
import { cardDocument, cards, domains } from "./cards";

describe("canonical Koine Cards content", () => {
  it("contains the complete legacy card set", () => {
    expect(cardDocument.schemaVersion).toBe(2);
    expect(cards).toHaveLength(13);
    expect(domains.map(({ domain }) => domain)).toEqual([
      "Οἶκος",
      "Ζῷα",
      "Γυμνάσιον",
      "Ἐργασία / Θεραπεία",
      "Βρέφος",
    ]);
  });

  it("records an explicit result for every audited row", () => {
    const rows = cards.flatMap((card) => card.sections.flatMap((section) => section.rows));
    expect(rows).toHaveLength(592);
    expect(rows.filter((row) => row.reviewStatus === "approved")).toHaveLength(465);
    expect(rows.filter((row) => row.reviewStatus === "corrected")).toHaveLength(125);
    expect(rows.filter((row) => row.reviewStatus === "needs-decision")).toHaveLength(2);
    expect(rows.some((row) => row.reviewStatus === "unreviewed")).toBe(false);
  });

  it("classifies every slash variant by actual speaker grammar", () => {
    const pairs = cards.flatMap((card) => card.sections.flatMap((section) => section.rows)).filter((row) => row.kind === "pair");
    expect(pairs.every((row) => row.variantGrammar.length === row.variants.length)).toBe(true);
    expect(pairs.some((row) => row.variantGrammar.some((cue) => cue.personNumber === "2pl"))).toBe(true);
    expect(pairs.every((row) => new Set(row.variants).size === row.variants.length)).toBe(true);
  });

  it("contains the adjudicated high-risk corrections", () => {
    const serialized = JSON.stringify(cards);
    expect(serialized).toContain("ἀφοδεύω");
    expect(serialized).toContain("ἀνάπνει");
    expect(serialized).toContain("ἀμφοτέραις χερσίν");
    expect(serialized).toContain("τὸ μέσον τοῦ σώματος");
    expect(serialized).not.toContain("νῖπτε");
    expect(serialized).not.toContain("ὁ πυρήν");
    expect(serialized).not.toContain("ἀμφοτέροις χερσίν");
  });

  it("does not render legacy metadata as learning content", () => {
    const serialized = JSON.stringify(cards);
    expect(serialized).not.toContain("--- CARD TEXT BELOW ---");
    expect(serialized).not.toContain("STATUS: DRAFT");
  });
});
