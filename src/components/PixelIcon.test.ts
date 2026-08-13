import { describe, expect, it } from "vitest";
import { iconSpriteMap, spritePatterns } from "./PixelIcon";

describe("pixel icon family", () => {
  it("maps every declared icon to a sprite", () => {
    expect(Object.keys(iconSpriteMap)).toHaveLength(29);
    for (const spriteName of Object.values(iconSpriteMap)) {
      expect(spritePatterns[spriteName]).toBeDefined();
    }
  });

  it("uses a consistent 16 by 16 pixel canvas", () => {
    for (const pattern of Object.values(spritePatterns)) {
      expect(pattern).toHaveLength(16);
      for (const row of pattern) expect(row).toHaveLength(16);
    }
  });

  it("only uses colors from the shared sprite palette", () => {
    for (const pattern of Object.values(spritePatterns)) {
      expect(pattern.join("")).toMatch(/^[.abdgmopstw]+$/u);
    }
  });
});
