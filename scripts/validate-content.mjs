import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentFile = path.join(root, "src", "content", "cards.json");
const document = JSON.parse(fs.readFileSync(contentFile, "utf8"));
const errors = [];
const ids = new Set();
let rows = 0;
let unresolved = 0;
let decisions = 0;

if (document.schemaVersion !== 2) errors.push("schemaVersion must be 2");
if (document.cards?.length !== 13) errors.push(`expected 13 cards, found ${document.cards?.length ?? 0}`);

function inspectString(value, label) {
  if (typeof value !== "string") return;
  if (value !== value.normalize("NFC")) errors.push(`${label} is not NFC-normalized`);
  if (/^(CARD:|DOMAIN:|STATUS:|DATE:|--- CARD TEXT BELOW ---)/u.test(value)) {
    errors.push(`${label} contains legacy scaffold text`);
  }
}

for (const card of document.cards ?? []) {
  if (ids.has(card.id)) errors.push(`duplicate card id: ${card.id}`);
  ids.add(card.id);
  inspectString(card.titleGreek, `${card.id}.titleGreek`);
  for (const section of card.sections ?? []) {
    inspectString(section.title, `${section.id}.title`);
    for (const row of section.rows ?? []) {
      rows += 1;
      if (ids.has(row.id)) errors.push(`duplicate row id: ${row.id}`);
      ids.add(row.id);
      if (!row.reviewStatus) errors.push(`${row.id} has no reviewStatus`);
      if (row.reviewStatus === "unreviewed") unresolved += 1;
      if (row.reviewStatus === "needs-decision") decisions += 1;
      inspectString(row.text, `${row.id}.text`);
      for (const [index, variant] of (row.variants ?? []).entries()) {
        inspectString(variant, `${row.id}.variants[${index}]`);
      }
      if (row.kind === "pair" && row.variants.length < 2) errors.push(`${row.id} is an incomplete pair`);
      if (row.variants?.length > 2 && row.reviewStatus !== "needs-decision") {
        errors.push(`${row.id} has more than two variants without needs-decision status`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Content validation passed: ${document.cards.length} cards, ${rows} rows, ${unresolved} unreviewed, ${decisions} flagged.`);
