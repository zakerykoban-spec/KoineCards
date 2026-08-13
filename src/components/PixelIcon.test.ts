import { describe, expect, it } from "vitest";
import { iconSpriteMap, legacyEmojiSpriteMap, resolveIconSprite, spriteCells } from "./PixelIcon";
import rawCards from "../content/cards.json";
import type { CardDocument } from "../content/schema";

const cardDocument = rawCards as unknown as CardDocument;

describe("pixel icon family", () => {
  it("contains one unique cell for each of the 36 generated sprites", () => {
    expect(Object.keys(spriteCells)).toHaveLength(36);
    const coordinates = Object.values(spriteCells).map(({ column, row }) => `${column},${row}`);
    expect(new Set(coordinates).size).toBe(36);
    expect(Object.values(spriteCells).every(({ column, row }) => column >= 0 && column < 6 && row >= 0 && row < 6)).toBe(true);
  });

  it("maps every declared content icon to a generated sprite", () => {
    expect(Object.keys(iconSpriteMap)).toHaveLength(29);
    for (const spriteName of Object.values(iconSpriteMap)) expect(spriteCells[spriteName]).toBeDefined();
    for (const spriteName of Object.values(legacyEmojiSpriteMap)) expect(spriteCells[spriteName]).toBeDefined();
  });

  it("resolves formerly generic objects from their original mnemonic or meaning", () => {
    expect(resolveIconSprite("object", "👕")).toBe("tunic");
    expect(resolveIconSprite("object", "🌬️")).toBe("breath");
    expect(resolveIconSprite("object", "", "γράφω τὰ βάρη")).toBe("writing");
    expect(resolveIconSprite("object", "", "006-dishes-cleanup")).toBe("dishes");
    expect(resolveIconSprite("object", "", "002-aphedron")).toBe("wash");
  });

  it("does not leave a non-writing generic object on the writing-tablet fallback", () => {
    const unresolved = cardDocument.cards.flatMap((card) => card.sections.flatMap((section) => section.rows)).filter((row) => {
      if (row.iconKey !== "object") return false;
      const meaning = row.kind === "pair" ? row.variants.join(" ") : row.text;
      return resolveIconSprite(row.iconKey, row.legacyEmoji, meaning) === "writing" && !/γράφω|ἀναγράφω|ἀριθμ/u.test(meaning);
    });

    expect(unresolved.map((row) => row.id)).toEqual([]);
  });
});
