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

  it("keeps every migrated row explicitly under review", () => {
    const rows = cards.flatMap((card) => card.sections.flatMap((section) => section.rows));
    expect(rows.length).toBeGreaterThan(400);
    expect(rows.every((row) => ["unreviewed", "needs-decision"].includes(row.reviewStatus))).toBe(true);
  });

  it("does not render legacy metadata as learning content", () => {
    const serialized = JSON.stringify(cards);
    expect(serialized).not.toContain("--- CARD TEXT BELOW ---");
    expect(serialized).not.toContain("STATUS: DRAFT");
  });
});
