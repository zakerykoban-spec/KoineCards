import type { CSSProperties } from "react";
import type { IconKey } from "../content/schema";

export type SpriteName = keyof typeof spriteCells;

interface SpriteCell {
  column: number;
  row: number;
}

export const spriteCells = {
  bed: { column: 0, row: 0 },
  sunrise: { column: 1, row: 0 },
  moon: { column: 2, row: 0 },
  house: { column: 3, row: 0 },
  doorway: { column: 4, row: 0 },
  stairs: { column: 5, row: 0 },
  bowl: { column: 0, row: 1 },
  cup: { column: 1, row: 1 },
  jug: { column: 2, row: 1 },
  wash: { column: 3, row: 1 },
  tunic: { column: 4, row: 1 },
  dishes: { column: 5, row: 1 },
  basket: { column: 0, row: 2 },
  waste: { column: 1, row: 2 },
  dog: { column: 2, row: 2 },
  baby: { column: 3, row: 2 },
  weight: { column: 4, row: 2 },
  body: { column: 5, row: 2 },
  medical: { column: 0, row: 3 },
  writing: { column: 1, row: 3 },
  movement: { column: 2, row: 3 },
  hand: { column: 3, row: 3 },
  rest: { column: 4, row: 3 },
  speak: { column: 5, row: 3 },
  listen: { column: 0, row: 4 },
  see: { column: 1, row: 4 },
  think: { column: 2, row: 4 },
  attention: { column: 3, row: 4 },
  stop: { column: 4, row: 4 },
  breath: { column: 5, row: 4 },
  prayer: { column: 0, row: 5 },
  peace: { column: 1, row: 5 },
  complete: { column: 2, row: 5 },
  time: { column: 3, row: 5 },
  heat: { column: 4, row: 5 },
  cut: { column: 5, row: 5 },
} as const satisfies Record<string, SpriteCell>;

export const iconSpriteMap = {
  attention: "attention",
  baby: "baby",
  body: "body",
  clean: "wash",
  complete: "complete",
  direction: "movement",
  dog: "dog",
  "dog-group": "dog",
  door: "doorway",
  drink: "cup",
  food: "bowl",
  hand: "hand",
  home: "house",
  light: "sunrise",
  listen: "listen",
  medical: "medical",
  movement: "movement",
  object: "writing",
  peace: "peace",
  person: "movement",
  prayer: "prayer",
  rest: "rest",
  see: "see",
  sleep: "bed",
  speak: "speak",
  think: "think",
  time: "time",
  water: "jug",
  weight: "weight",
} as const satisfies Record<IconKey, SpriteName>;

export const legacyEmojiSpriteMap: Readonly<Record<string, SpriteName>> = {
  "☀️": "sunrise", "🌤️": "sunrise", "🌅": "sunrise",
  "🌆": "moon", "🌇": "moon", "🌑": "moon", "🌙": "moon",
  "🌬️": "breath", "💨": "breath", "😮‍💨": "breath", "👃": "breath",
  "👉": "hand", "✋": "hand", "🤲": "hand", "🪢": "hand",
  "🤫": "peace", "🫶": "peace", "🕊️": "peace",
  "⏹️": "stop", "🛑": "stop", "🔒": "doorway", "🚪": "doorway", "🌳": "doorway",
  "🫗": "jug", "💧": "jug", "🚰": "jug",
  "🔥": "heat", "✂️": "cut", "🪒": "cut", "💇": "cut",
  "📦": "basket", "🧺": "basket", "🗑️": "waste", "👕": "tunic", "🪜": "stairs",
  "🍽️": "bowl", "🥣": "bowl", "🥄": "bowl", "🍎": "bowl", "🍌": "bowl",
  "🥤": "cup", "🥛": "cup", "☕️": "cup", "🍵": "cup", "🧪": "cup",
  "🚿": "wash", "🧼": "wash", "🧽": "wash", "🧴": "wash", "🧻": "wash",
  "🫧": "wash", "💦": "wash", "🛁": "wash", "🪥": "wash", "🙂": "wash", "💆": "wash", "🧹": "wash",
  "🪞": "see", "👀": "see", "⚙️": "hand", "▶️": "hand",
  "➕": "weight", "➖": "weight", "🏋️": "weight", "⚖️": "weight",
  "🔢": "writing", "✍️": "writing", "📄": "writing",
  "🪡": "medical", "🧷": "medical", "🩹": "medical", "🧤": "medical", "🩺": "medical",
  "🌡️": "attention", "⚠️": "attention", "🎯": "attention", "🙋": "attention", "❓": "attention",
  "🍼": "baby", "🤱": "baby", "👶": "baby", "🎶": "speak", "🗣️": "speak", "👂": "listen",
  "🧠": "think", "🤔": "think", "🙏": "prayer",
  "👌": "complete", "🏁": "complete", "✅": "complete", "👍": "complete",
  "🪑": "rest", "⏳": "rest", "⏸️": "rest", "⏱️": "time", "⏰": "time",
  "🛌": "bed", "🛏️": "bed", "😴": "bed", "🏠": "house", "🛋️": "house",
  "🚶": "movement", "👣": "movement", "🤸": "movement", "⬆️": "movement", "⬇️": "movement",
  "➡️": "movement", "⬅️": "movement", "↔️": "movement", "🔄": "movement", "⏮️": "movement", "⏭️": "movement",
  "👤": "movement", "🧍": "movement", "🐕": "dog", "🐕🐕": "dog",
  "💪": "body", "🦵": "body", "🫀": "body",
};

function spriteFromMeaning(meaning?: string): SpriteName | undefined {
  if (!meaning) return undefined;
  if (/006-dishes|ΣΚΕΥΗ/u.test(meaning)) return "dishes";
  if (/002-aphedron|ἈΦΕΔΡΩΝ|ΛΟΥΤΡΟΝ/u.test(meaning)) return "wash";
  if (/ΚΛΙΜΑΞ/u.test(meaning)) return "stairs";
  if (/ἘΝΔΥΣΙΣ|ΚΟΣΜΗΣΙΣ/u.test(meaning)) return "tunic";
  if (/ΣΕΙΡΑΙ|γράφω|ἀναγράφω/u.test(meaning)) return "writing";
  if (/ΦΟΡΑ|ΜΕΤΑΦΟΡΑ/u.test(meaning)) return "basket";
  if (/ΤΕΛΟΣ|ΤΕΛΕΙΩΣΙΣ|καλῶς ἔχει/u.test(meaning)) return "complete";
  if (/ΣΚΟΝΗ|ΠΟΤΟΝ/u.test(meaning)) return "cup";
  if (/τέμνω|κόπτω/u.test(meaning)) return "cut";
  if (/Bedroom|ἜΓΕΡΣΙΣ|ΚΑΤΑΚΛΙΣΙΣ/u.test(meaning)) return "bed";
  if (/ΠΑΡΗΓΟΡΙΑ/u.test(meaning)) return "baby";
  if (meaning === "brand") return "writing";
  return undefined;
}

export function resolveIconSprite(icon: IconKey, legacyEmoji = "", meaning = ""): SpriteName {
  return legacyEmojiSpriteMap[legacyEmoji] ?? spriteFromMeaning(meaning) ?? iconSpriteMap[icon];
}

interface PixelIconProps {
  icon: IconKey;
  label?: string;
  legacyEmoji?: string;
  meaning?: string;
  size?: number;
}

export function PixelIcon({ icon, label, legacyEmoji = "", meaning = "", size = 24 }: PixelIconProps) {
  const sprite = resolveIconSprite(icon, legacyEmoji, meaning);
  const cell = spriteCells[sprite];
  const style = {
    backgroundPosition: `${cell.column * 20}% ${cell.row * 20}%`,
    height: `${size}px`,
    width: `${size}px`,
  } as CSSProperties;

  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={`pixelIcon pixelIcon--${icon} ${size >= 28 ? "pixelIcon--emblem" : "pixelIcon--glyph"}`}
      data-multiplier={icon === "dog-group" ? "2" : undefined}
      role={label ? "img" : undefined}
      style={style}
    />
  );
}
