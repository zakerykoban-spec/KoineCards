import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const legacyDirectory = path.join(root, "cards");
const outputFile = path.join(root, "src", "content", "cards.json");

if (fs.existsSync(outputFile)) {
  const currentDocument = JSON.parse(fs.readFileSync(outputFile, "utf8"));
  if (currentDocument.schemaVersion === 2 && currentDocument.contentStatus === "approved") {
    throw new Error("Refusing to overwrite the approved canonical V2 corpus with legacy card snapshots.");
  }
}

const greekPattern = /\p{Script=Greek}/u;
const lowercasePattern = /\p{Ll}/u;
const pictographPattern = /\p{Extended_Pictographic}/u;
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

const knownFlags = [
  [/ἀμφοτέροις χερσίν/u, "agreement"],
  [/νῖπτε/u, "accent"],
  [/ἀναπληρόω|τεκμηριόω/u, "contraction"],
  [/ἵστημι \/ ἵστησο|καθίημι \/ κάθιθι/u, "form-mismatch"],
  [/πάρεσο/u, "form-review"],
  [/ΠΑΝΤΑ/u, "meaning-review"],
  [/χρῶμαι ἐλαίῳ \/ λοσιόν/u, "malformed-pair"],
  [/ἐσθίεις \/ ἔσθιε|ἀναπαύῃ \/ ἀναπαύου/u, "person-mismatch"],
];

const iconFamilies = new Map([
  ["🏠", "home"], ["🛋️", "home"], ["🛏️", "sleep"], ["🛌", "sleep"],
  ["😴", "sleep"], ["🚶", "movement"], ["👣", "movement"], ["🚪", "door"],
  ["⬆️", "direction"], ["⬇️", "direction"], ["⬅️", "direction"], ["➡️", "direction"],
  ["↔️", "direction"], ["🔄", "direction"], ["🏋️", "weight"], ["⚖️", "weight"],
  ["💪", "body"], ["🦵", "body"], ["🦶", "body"], ["🫀", "body"],
  ["✋", "hand"], ["🤲", "hand"], ["🧍", "person"], ["🙋", "person"],
  ["👤", "person"], ["🐕", "dog"], ["🐕🐕", "dog-group"], ["👶", "baby"],
  ["🍼", "baby"], ["🤱", "baby"], ["🏥", "medical"], ["🩺", "medical"],
  ["🩹", "medical"], ["🧤", "medical"], ["🍽️", "food"], ["🥣", "food"],
  ["🥄", "food"], ["🍎", "food"], ["🍌", "food"], ["🥤", "drink"],
  ["🥛", "drink"], ["☕️", "drink"], ["🍵", "drink"], ["💧", "water"],
  ["🚰", "water"], ["🚿", "clean"], ["🧼", "clean"], ["🧽", "clean"],
  ["🧻", "clean"], ["🧴", "clean"], ["🧺", "object"], ["📦", "object"],
  ["🪑", "rest"], ["⏳", "rest"], ["⏸️", "rest"], ["🧠", "think"],
  ["🤔", "think"], ["🗣️", "speak"], ["👂", "listen"], ["👀", "see"],
  ["⏱️", "time"], ["⏰", "time"], ["🌅", "time"], ["🌙", "time"],
  ["⚠️", "attention"], ["🛑", "attention"], ["👌", "complete"], ["🏁", "complete"],
  ["✅", "complete"], ["🕊️", "peace"], ["🙏", "prayer"], ["✨", "light"],
]);

function normalize(raw) {
  return raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").normalize("NFC");
}

function extractPictographs(line) {
  const segments = [...segmenter.segment(line)];
  const icons = [];
  let consumed = 0;

  for (const { segment, index } of segments) {
    if (index !== consumed) break;
    if (/^\s+$/u.test(segment)) {
      consumed += segment.length;
      continue;
    }
    if (!pictographPattern.test(segment)) break;
    icons.push(segment);
    consumed += segment.length;
  }

  const joined = icons.join("");
  return {
    icons,
    text: line.slice(consumed).trim(),
    iconKey: iconFamilies.get(joined) ?? iconFamilies.get(icons[0]) ?? "object",
  };
}

function slugify(filename) {
  return filename
    .replace(/_DRAFT_v\d+\.txt$/u, "")
    .replace(/_/gu, "-")
    .toLowerCase();
}

function isHeading(text) {
  if (!greekPattern.test(text)) return false;
  return !lowercasePattern.test(text.replace(/\([^)]*\)/gu, ""));
}

function flagsFor(text) {
  return knownFlags.filter(([pattern]) => pattern.test(text)).map(([, flag]) => flag);
}

function rowFromLine(cardId, line, rowNumber) {
  const extracted = extractPictographs(line);
  const text = extracted.text;
  const variants = text.split(/\s+\/\s+/u).map((part) => part.trim());
  const flags = flagsFor(text);
  const reviewStatus = variants.length > 2 || flags.length > 0 ? "needs-decision" : "unreviewed";
  const base = {
    id: `${cardId}-r${String(rowNumber).padStart(3, "0")}`,
    iconKey: extracted.iconKey,
    legacyEmoji: extracted.icons.join(""),
    modernTerm: text.includes("†"),
    reviewStatus,
    reviewFlags: flags,
  };

  if (variants.length > 1) {
    return {
      ...base,
      kind: "pair",
      variants,
      perspective: "unresolved",
    };
  }

  return {
    ...base,
    kind: greekPattern.test(text) ? "phrase" : "note",
    text,
  };
}

function parseCard(filename) {
  const raw = normalize(fs.readFileSync(path.join(legacyDirectory, filename), "utf8"));
  const lines = raw.split("\n");
  const findValue = (prefix) => lines.find((line) => line.startsWith(prefix))?.slice(prefix.length).trim() ?? "";
  const firstNonEmpty = lines.find((line) => line.trim()) ?? filename;
  const titleSource = findValue("TITLE:") || firstNonEmpty;
  const titleExtracted = extractPictographs(titleSource.replace(/^TITLE:\s*/u, ""));
  const titleGreek = titleExtracted.text;
  const titleEnglish = findValue("CARD:");
  const cardId = slugify(filename);
  const divider = lines.findIndex((line) => line.trim() === "--- CARD TEXT BELOW ---");
  const bodyLines = (divider >= 0 ? lines.slice(divider + 1) : lines)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !/^(CARD:|DOMAIN:|STATUS:|DATE:|--- CARD TEXT BELOW ---|ΣΗΜΕΙΩΣΙΣ:|† =)/u.test(line))
    .filter((line) => line !== "(αʹ πρόσωπον / βʹ πρόσωπον)")
    .filter((line) => extractPictographs(line).text !== titleGreek)
    .filter((line) => line !== titleEnglish);

  const sections = [];
  let current = { id: `${cardId}-main`, title: "", iconKey: titleExtracted.iconKey, rows: [] };
  let rowNumber = 0;

  for (const line of bodyLines) {
    const extracted = extractPictographs(line);
    if (isHeading(extracted.text)) {
      if (current.rows.length > 0 || current.title) sections.push(current);
      current = {
        id: `${cardId}-s${String(sections.length + 1).padStart(2, "0")}`,
        title: extracted.text,
        iconKey: extracted.iconKey,
        rows: [],
      };
      continue;
    }

    rowNumber += 1;
    current.rows.push(rowFromLine(cardId, line, rowNumber));
  }

  if (current.rows.length > 0 || current.title) sections.push(current);

  return {
    id: cardId,
    legacyFile: filename,
    titleGreek,
    titleEnglish,
    domain: findValue("DOMAIN:") || "Ἄγνωστος",
    status: findValue("STATUS:") || "DRAFT",
    date: findValue("DATE:"),
    iconKey: titleExtracted.iconKey,
    contentStatus: "audit-in-progress",
    sections,
  };
}

const files = fs.readdirSync(legacyDirectory).filter((filename) => filename.endsWith(".txt")).sort();
const document = {
  schemaVersion: 2,
  contentStatus: "audit-in-progress",
  sourcePolicy: "Legacy Greek is preserved verbatim until each row is explicitly approved or corrected.",
  cards: files.map(parseCard),
};

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, `${JSON.stringify(document, null, 2)}\n`, "utf8");
console.log(`Migrated ${document.cards.length} cards to ${path.relative(root, outputFile)}.`);
