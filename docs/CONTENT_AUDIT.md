# Greek Content Audit

## Current gate

The V2 runtime contains all 13 legacy cards as structured content:

- 592 learning rows
- 571 rows marked `unreviewed`
- 21 rows automatically marked `needs-decision`
- zero rows marked `approved` or `corrected`

No migrated Greek was silently rewritten during the foundation pass.

## Review states

- `unreviewed`: preserved from V1 and not yet adjudicated
- `needs-decision`: a known linguistic or structural problem requires an explicit decision
- `approved`: reviewed and retained unchanged
- `corrected`: reviewed and changed with the reason recorded

## Initial automatic flags

The migration flags repeated instances of:

- article/adjective agreement problems
- suspect accentuation
- uncontracted verb forms
- voice, person, or form mismatches
- malformed slash-pairs
- known meaning problems

Automatic flags are triage aids, not proof that unflagged Greek is correct.

## Editorial policy proposed for the correction pass

1. Prefer clearly attested GNT, LXX, and early Imperial Koine.
2. Use broader ancient Greek, including Philo and medical writers, when appropriate.
3. Mark transparent later adaptations when an ancient everyday equivalent is unavailable.
4. Use modern borrowing only when a useful ancient circumlocution would be misleading or cumbersome.
5. Treat present/aorist imperative choice as an aspect decision, not a mechanical tense conversion.
6. Do not force command, narration, dialogue, singular, and plural rows into a false first-person/second-person pair.

## UI Greek introduced in V2

The small amount of new Greek interface copy must be reviewed alongside the cards before release. It currently includes the brand line, back label, continue label, content-review seal, and page motto.
