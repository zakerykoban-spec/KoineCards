import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentFile = path.join(root, "src", "content", "cards.json");
const document = JSON.parse(fs.readFileSync(contentFile, "utf8"));

let approved = 0;
let corrected = 0;
let unresolved = 0;

for (const card of document.cards) {
  for (const section of card.sections) {
    for (const row of section.rows) {
      if (row.reviewStatus === "approved") approved += 1;
      if (row.reviewStatus === "corrected") corrected += 1;
      if (row.reviewStatus === "unreviewed" || row.reviewStatus === "needs-decision") unresolved += 1;
    }
  }

  card.contentStatus = card.sections.some((section) =>
    section.rows.some((row) => row.reviewStatus === "unreviewed" || row.reviewStatus === "needs-decision"))
    ? "audit-in-progress"
    : "approved";
}

if (unresolved > 0) {
  throw new Error(`Greek audit has ${unresolved} unresolved row${unresolved === 1 ? "" : "s"}`);
}

document.contentStatus = "approved";
document.sourcePolicy = "V2 editorial audit completed; clear corrections are reasoned in auditNote, modern extensions retain †, and Zak’s two interpretive decisions are resolved.";
document.auditDate = "2026-08-13";

fs.writeFileSync(contentFile, `${JSON.stringify(document, null, 2)}\n`);
console.log(`Greek audit confirmed: ${approved} approved, ${corrected} corrected, ${unresolved} unresolved.`);
