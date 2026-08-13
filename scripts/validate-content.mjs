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
let approved = 0;
let corrected = 0;
const perspectives = new Set(["self", "addressed", "neutral"]);
const personNumbers = new Set(["1sg", "1pl", "2sg", "2pl", "none"]);

if (document.schemaVersion !== 2) errors.push("schemaVersion must be 2");
if (document.cards?.length !== 11) errors.push(`expected 11 cards, found ${document.cards?.length ?? 0}`);
if (document.contentStatus !== "approved") errors.push("document contentStatus must be approved");

function inspectString(value, label) {
  if (typeof value !== "string") return;
  if (value !== value.normalize("NFC")) errors.push(`${label} is not NFC-normalized`);
  if (/(?:^|\s)\p{M}/u.test(value)) errors.push(`${label} contains a detached combining mark`);
  if (value !== value.trim()) errors.push(`${label} contains leading or trailing whitespace`);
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
      if (row.reviewStatus === "approved") approved += 1;
      if (row.reviewStatus === "corrected") corrected += 1;
      if (row.reviewStatus === "corrected" && !row.auditNote) errors.push(`${row.id} is corrected without an auditNote`);
      if (row.reviewStatus === "needs-decision" && row.reviewFlags.length === 0) errors.push(`${row.id} needs a decision but has no review flag`);
      inspectString(row.text, `${row.id}.text`);
      for (const [index, variant] of (row.variants ?? []).entries()) {
        inspectString(variant, `${row.id}.variants[${index}]`);
      }
      if (row.kind === "pair" && row.variants.length < 2) errors.push(`${row.id} is an incomplete pair`);
      if (row.kind === "pair" && row.variantGrammar?.length !== row.variants.length) {
        errors.push(`${row.id} does not have one grammar cue per variant`);
      }
      for (const [index, cue] of (row.variantGrammar ?? []).entries()) {
        if (!perspectives.has(cue.perspective)) errors.push(`${row.id}.variantGrammar[${index}] has an invalid perspective`);
        if (!personNumbers.has(cue.personNumber)) errors.push(`${row.id}.variantGrammar[${index}] has an invalid personNumber`);
      }
      if (row.grammar) {
        if (!perspectives.has(row.grammar.perspective)) errors.push(`${row.id}.grammar has an invalid perspective`);
        if (!personNumbers.has(row.grammar.personNumber)) errors.push(`${row.id}.grammar has an invalid personNumber`);
      }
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

if (unresolved > 0 || decisions > 0) {
  console.error(`content audit is incomplete: ${unresolved} unreviewed, ${decisions} flagged`);
  process.exit(1);
}

console.log(`Content validation passed: ${document.cards.length} cards, ${rows} rows, ${approved} approved, ${corrected} corrected, ${unresolved} unreviewed, ${decisions} flagged.`);
