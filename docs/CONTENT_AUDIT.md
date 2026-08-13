# Greek Content Audit

## V2 audit result

The structured V2 corpus contains all 13 legacy cards and 592 learning rows. The first complete editorial pass is finished:

- 465 rows reviewed and retained (`approved`)
- 125 rows changed with an explicit `auditNote` (`corrected`)
- 2 interpretive rows still awaiting Zak’s decision (`needs-decision`)
- 0 unreviewed rows

Every slash variant now has explicit `perspective` and `personNumber` metadata. The UI no longer assumes that every slash means “I / you.” It can distinguish:

- first-person singular self narration (`1sg`)
- first-person plural self narration (`1pl`)
- second-person singular address (`2sg`)
- second-person plural address (`2pl`)
- neutral alternatives that are not speaker forms

## Editorial policy used

1. Prefer clearly attested GNT, LXX, early Christian, and early Imperial Koine.
2. Use broader ancient Greek, including Hippocratic/medical writers, where the everyday domain requires it.
3. Keep defensible ancient circumlocutions where modern concepts lack an ancient one-word equivalent.
4. Retain the dagger (`†`) for intentional modern extensions or modern technical senses.
5. Treat present/aorist imperative choice as aspectual. A present command is retained when the card functions as ongoing coaching; an aorist is retained for bounded actions.
6. Do not silently adjudicate genuinely interpretive speaker/context questions.

## Major correction groups

The pass corrected more than typography. Representative groups include:

- morphology and accent: `νίπτε`, `ἀνάπνει`, `πνεῖ`, `ὤθει`, `ἐπίδει`, `ἰάου`
- voice/person mismatches: `ἀνίσταμαι / ἀνίστασο`, middle commands such as `βουλεύου`, reciprocal caregiver/baby objects
- agreement: `ἀμφοτέραις χερσίν`, plural `τὰ σκέλη ἐργάζονται`
- semantic calques: `πυρήν` (“fruit pit/kernel”) replaced by `τὸ μέσον τοῦ σώματος`; “listen to the body” recast as `προσέχω τῷ σώματι`
- natural actions: “open/close the water” recast as `ἀφίημι / παύω τὸ ὕδωρ`
- attested everyday/technical language: `ἀφοδεύω`, `λέντιον`, `ἱμάντας`, Hippocratic `ἐπιδῶ / ἐπίδει`
- malformed legacy slash rows and duplicated commands converted to their actual structure
- English exercise glosses removed from Greek learning rows; marked technical labels retained where necessary

The deterministic editorial script is `scripts/apply-greek-audit.mjs`. It asserts the expected V1 source form before applying each correction, so a later content migration cannot silently overwrite or double-apply the audit.

## Reference spot-checks

The pass used primary texts and morphology/lexicon references selectively for high-risk forms rather than treating the legacy corpus as authoritative. Representative checks include:

- Dickinson College’s *Ancient Greek for Everyone* imperative tables for contracted and irregular command morphology: <https://dcc.dickinson.edu/grammar/age/introduction-imperative>
- Hippocrates, *De fistulis* for medical `ἐπίδει` (“bind/bandage it”): <https://scaife.perseus.org/reader/urn:cts:greekLit:tlg0627.tlg030.1st1K-grc1:1-5/>
- *Acts of Paul and Thecla* 24 for early Christian Koine `πάρεσο αὐτῇ`: <https://sites.google.com/site/literaltranslationofthebible/acts-of-paul-thecla>
- GNT `ἀφεδρών` in Matthew 15:17 and Mark 7:19, and GNT `λέντιον` in John 13:4–5
- LSJ/Perseus forms and senses for specialized ancient vocabulary such as `ἀφοδεύω`, `ἱμάς`, `ἐπίδεσμος`, and `σαίρω`

## Remaining decisions

### 1. `001-wake-sleep-r033` — `σύ μένε`

The surrounding prayer/bedtime context does not make the speaker certain. It could mean:

- an address to God: “you remain,” or
- coaching oneself as an addressee: “you, remain/stay.”

The intended speaker should be chosen before release.

### 2. `011-gym-day-3-r015` — `ἵσταμαι / ἵστασο`

“I stand / stand” does not describe the normal setup for a barbell hip thrust. The correct wording depends on the user’s actual setup: seated against a bench, lying/supine, or a general “take your position” cue. This should not be guessed.

## Marked modern extensions

The dagger remains visible for deliberately adapted domains, including coffee/tea, supplements, shampoo, dishwasher use, contemporary workout programming, gloves, and infant-care objects. A dagger does not necessarily mean the Greek morphology is uncertain; it means the ancient word or construction is being extended to a modern object or technical sense.

## UI Greek

The V2 interface Greek was reviewed alongside the cards. The back label `ὀπίσω`, continue label `ἀνάγνωθι πάλιν`, and motto `ὁ βίος ἐν λόγοις` are retained. The audit seal now distinguishes completed cards (`δεδοκίμασται`, “has been examined/approved”) from cards with an open decision (`κρίνεται`, “is being considered”). These are interface phrases, not part of the 592-row learning corpus.
