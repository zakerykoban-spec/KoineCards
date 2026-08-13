import { describe, expect, it } from "vitest";
import { cardDocument, cards, domains, findCard } from "./cards";

describe("canonical Koine Cards content", () => {
  it("contains the consolidated V2 card set", () => {
    expect(cardDocument.schemaVersion).toBe(2);
    expect(cardDocument.contentStatus).toBe("approved");
    expect(cards).toHaveLength(11);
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
    expect(rows).toHaveLength(474);
    expect(rows.filter((row) => row.reviewStatus === "approved")).toHaveLength(391);
    expect(rows.filter((row) => row.reviewStatus === "corrected")).toHaveLength(83);
    expect(rows.some((row) => row.reviewStatus === "needs-decision")).toBe(false);
    expect(rows.some((row) => row.reviewStatus === "unreviewed")).toBe(false);
  });

  it("consolidates day-based exercise cards by body part", () => {
    const gymCards = cards.filter((card) => card.domain === "Γυμνάσιον");
    const exerciseCard = gymCards.find((card) => card.id === "009-gym-exercises");
    const serialized = JSON.stringify(cards);

    expect(gymCards.map((card) => card.id)).toEqual(["008-gym-general-1", "009-gym-exercises"]);
    expect(exerciseCard?.sections.map((section) => section.title)).toEqual([
      "ΣΕΙΡΑΙ† ΚΑΙ ΒΑΡΗ",
      "ΣΚΕΛΗ ΚΑΙ ΓΛΟΥΤΟΙ",
      "ΣΤΗΘΟΣ ΚΑΙ ΩΜΟΙ",
      "ΝΩΤΟΣ",
      "ΒΡΑΧΙΟΝΕΣ ΚΑΙ ΚΑΡΠΟΙ",
      "ΜΕΣΟΝ ΤΟΥ ΣΩΜΑΤΟΣ",
      "ΦΟΡΑ ΒΑΡΩΝ†",
    ]);
    expect(serialized).not.toContain("σύ μένε");
    expect(serialized).not.toContain("011-gym-day-3-r015");
    expect(serialized).toContain("κεῖμαι ὕπτιος ἐπὶ τοῦ ἐδάφους");
    expect(serialized).toContain("γράφω τὸ βάρος τῆς δευτέρας σειρᾶς†");
    expect(findCard("009-gym-day-1")?.id).toBe("009-gym-exercises");
    expect(findCard("010-gym-day-2")?.id).toBe("009-gym-exercises");
    expect(findCard("011-gym-day-3")?.id).toBe("009-gym-exercises");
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

  it("keeps runtime Greek normalized without detached accents", () => {
    const strings: string[] = [];
    const collectStrings = (value: unknown): void => {
      if (typeof value === "string") strings.push(value);
      else if (Array.isArray(value)) value.forEach(collectStrings);
      else if (value && typeof value === "object") Object.values(value).forEach(collectStrings);
    };

    collectStrings(cardDocument);
    expect(strings.every((value) => value === value.normalize("NFC"))).toBe(true);
    expect(strings.every((value) => !/(?:^|\s)\p{M}/u.test(value))).toBe(true);
    expect(strings.some((value) => value.includes("εἰς τὸν ἀφεδρῶνα"))).toBe(true);
  });

  it("does not render legacy metadata as learning content", () => {
    const serialized = JSON.stringify(cards);
    expect(serialized).not.toContain("--- CARD TEXT BELOW ---");
    expect(serialized).not.toContain("STATUS: DRAFT");
  });
});
