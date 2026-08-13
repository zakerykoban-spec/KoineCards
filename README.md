# Koine Cards V2

Koine Cards is a static, offline-capable reader for practicing embodied Koine Greek through ordinary daily activities.

V2 is under controlled development on `agent/koinecards-v2`. The first complete Greek editorial pass is finished: 465 rows are approved, 125 carry reasoned corrections, and 2 contextual decisions remain explicitly flagged.

## Development

```sh
npm install
npm run dev
npm run audit:greek
npm test
npm run build
```

The production build uses the GitHub Pages base path `/KoineCards/` and emits the site to `dist/`.

## Content sources

- `cards/` preserves the original V1 text files as the immutable migration reference.
- `src/content/cards.json` is the structured V2 runtime content.
- `scripts/migrate-legacy-cards.mjs` performs the deterministic initial migration.
- `scripts/apply-greek-audit.mjs` applies and verifies the V2 editorial decisions.
- `scripts/validate-content.mjs` enforces structural, normalization, and audit-status invariants.
- `docs/CONTENT_AUDIT.md` records the policy, correction groups, and remaining decisions.

If the immutable V1 files are migrated again, rerun `npm run audit:greek` before validation. The audit script checks the expected legacy form before applying each correction and is safe to rerun against already-audited data.
