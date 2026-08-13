# Koine Cards V2

Koine Cards is a static, offline-capable reader for practicing embodied Koine Greek through ordinary daily activities.

V2 is under controlled development on `agent/koinecards-v2`. The Greek content audit is intentionally incomplete: migrated rows are marked `unreviewed` or `needs-decision` until each expression has been adjudicated.

## Development

```sh
npm install
npm run dev
npm test
npm run build
```

The production build uses the GitHub Pages base path `/KoineCards/` and emits the site to `dist/`.

## Content sources

- `cards/` preserves the original V1 text files as the immutable migration reference.
- `src/content/cards.json` is the structured V2 runtime content.
- `scripts/migrate-legacy-cards.mjs` performs the deterministic initial migration.
- `scripts/validate-content.mjs` enforces structural, normalization, and audit-status invariants.

Do not rerun the migration after manual Greek adjudication begins unless the resulting replacement of reviewed content is explicitly intended.
