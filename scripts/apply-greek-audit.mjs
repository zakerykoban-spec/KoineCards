import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentFile = path.join(root, "src", "content", "cards.json");
const document = JSON.parse(fs.readFileSync(contentFile, "utf8"));

const rowById = new Map();
const sectionById = new Map();
const cardById = new Map();

for (const card of document.cards) {
  cardById.set(card.id, card);
  for (const section of card.sections) {
    sectionById.set(section.id, section);
    for (const row of section.rows) rowById.set(row.id, row);
  }
}

function equal(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function replaceValue(target, key, from, to, label) {
  if (equal(target[key], to)) return;
  if (!equal(target[key], from)) {
    throw new Error(`${label}: expected ${JSON.stringify(from)}, found ${JSON.stringify(target[key])}`);
  }
  target[key] = to;
}

const cardCorrections = [
  ["003-food-drink", "titleGreek", "ΤΡΟΦΗ & ΠΟΤΟΝ", "ΤΡΟΦΗ ΚΑΙ ΠΟΤΟΝ"],
  ["008-gym-general-1", "titleGreek", "ΓΥΜΝΑΣΙΟΝ — ΓΕΝΙΚΑ I", "ΓΥΜΝΑΣΙΟΝ — ΓΕΝΙΚΑ Αʹ"],
  ["002-aphedron", "titleEnglish", "Bathroom / Relief", "Toilet / Relief"],
];

for (const [id, key, from, to] of cardCorrections) {
  replaceValue(cardById.get(id), key, from, to, `${id}.${key}`);
}

const sectionCorrections = [
  ["003-food-drink-s03", "ΚΑΦΕΣ / ΤΣΑΪ", "ΚΑΦΕΣ† / ΤΣΑΪ†"],
  ["003-food-drink-s06", "ΠΡῸ / ΜΕΤᾺ ΓΥΜΝΑΣΙΟΝ", "ΠΡΟ / ΜΕΤΑ ΤΟ ΓΥΜΝΑΣΙΟΝ"],
  ["003-food-drink-s07", "ΣΚΟΝΗ / ΠΟΤΟΝ", "ΣΚΟΝΗ† / ΠΟΤΟΝ"],
  ["005-movement-home-s03", "ΚΛΙΜΑΞ / ΚΛΙΜΑΚΕΣ — ΣΚΑΛΑΙ", "ΚΛΙΜΑΞ — ΑΝΟΔΟΣ / ΚΑΘΟΔΟΣ"],
  ["005-movement-home-s04", "ΟΡΟΦΟΙ — ΕΝΤΟΣ ΤΟΥ ΟἼΚΟΥ", "ΑΝΩ / ΚΑΤΩ ΕΝΤΟΣ ΤΟΥ ΟἼΚΟΥ"],
  ["008-gym-general-1-s03", "ΠΡΟΘΕΡΜΑΣΙΑ", "ΠΡΟΘΕΡΜΑΣΙΑ†"],
  ["008-gym-general-1-s06", "ΣΕΙΡΑΙ / ἈΡΙΘΜΟΣ†", "ΣΕΙΡΑΙ† / ΚΙΝΗΣΕΙΣ†"],
  ["009-gym-day-1-s02", "ΑΣΚΗΣΙΣ Αʹ — ΒΑΡΥΣ ΚΑΘΙΣΜΟΣ (BB Squat)", "ΑΣΚΗΣΙΣ Αʹ — ΚΑΘΙΣΜΑ ΜΕΤΑ ΒΑΡΟΥΣ† (BB Squat)"],
  ["009-gym-day-1-s03", "ΑΣΚΗΣΙΣ Βʹ — ῬΟΥΜΑΝΙΚΗ ἌΡΣΙΣ (Romanian Dead Lift)", "ΑΣΚΗΣΙΣ Βʹ — ῬΟΥΜΑΝΙΚΗ ΑΡΣΙΣ† (Romanian Deadlift)"],
  ["009-gym-day-1-s04", "ΑΣΚΗΣΙΣ Γʹ — ΒΟΥΛΓΑΡΙΚΟΣ ΚΑΘΙΣΜΟΣ (Bulgarian Split Squat)", "ΑΣΚΗΣΙΣ Γʹ — ΚΑΘΙΣΜΑ ΕΦ’ ΕΝΟΣ ΣΚΕΛΟΥΣ† (Bulgarian Split Squat)"],
  ["009-gym-day-1-s05", "ΑΣΚΗΣΙΣ Δʹ — ΚΥΛΙΣΜΟΙ (Roll Outs)", "ΑΣΚΗΣΙΣ Δʹ — ΚΥΛΙΣΕΙΣ† (Rollouts)"],
  ["009-gym-day-1-s06", "ΑΣΚΗΣΙΣ Εʹ — ΦΟΡΑ ΒΑΡΟΥΣ (Suitcase Carry)", "ΑΣΚΗΣΙΣ Εʹ — ΦΟΡΑ ΒΑΡΟΥΣ ΜΙᾼ ΧΕΙΡΙ† (Suitcase Carry)"],
  ["010-gym-day-2-s03", "ΑΣΚΗΣΙΣ Βʹ — ΚΩΠΗ ΜΟΝΟΧΕΙΡΟΣ (One-Arm DB Row)", "ΑΣΚΗΣΙΣ Βʹ — ΕΛΞΙΣ ΒΑΡΟΥΣ ΜΙᾼ ΧΕΙΡΙ† (One-Arm DB Row)"],
  ["010-gym-day-2-s04", "ΑΣΚΗΣΙΣ Γʹ — ἙΛΞΙΣ ΒΕΒΑΡΗΜΕΝΗ (Weighted Pull-Up)", "ΑΣΚΗΣΙΣ Γʹ — ΕΛΞΙΣ ΜΕΤΑ ΒΑΡΟΥΣ† (Weighted Pull-Up)"],
  ["010-gym-day-2-s05", "ΑΣΚΗΣΙΣ Δʹ — ΠΛΑΤΕΙΑ ἜΓΕΡΣΙΣ (DB Lateral Raise)", "ΑΣΚΗΣΙΣ Δʹ — ΠΛΑΓΙΑ ΑΡΣΙΣ† (DB Lateral Raise)"],
  ["010-gym-day-2-s07", "ΑΣΚΗΣΙΣ Ϛʹ — ἌΡΣΙΣ ΚΡΕΜΑΜΕΝΟΣ (Hanging Leg Raise)", "ΑΣΚΗΣΙΣ Ϛʹ — ΑΡΣΙΣ ΣΚΕΛΩΝ ΕΚ ΚΡΕΜΑΣΕΩΣ† (Hanging Leg Raise)"],
  ["011-gym-day-3-s02", "ΑΣΚΗΣΙΣ Αʹ — ΠΡΟΣΘΙΟΣ ΚΑΘΙΣΜΟΣ (Front BB Squat)", "ΑΣΚΗΣΙΣ Αʹ — ΠΡΟΣΘΙΟΝ ΚΑΘΙΣΜΑ ΜΕΤΑ ΒΑΡΟΥΣ† (Front BB Squat)"],
  ["011-gym-day-3-s04", "ΑΣΚΗΣΙΣ Γʹ — ΚΩΠΗ ΒΑΡΕΙΑ (BB Row)", "ΑΣΚΗΣΙΣ Γʹ — ΕΛΞΙΣ ΒΑΡΟΥΣ† (BB Row)"],
  ["011-gym-day-3-s05", "ΑΣΚΗΣΙΣ Δʹ — ΣΥΝΔΥΑΣΜΟΣ (Biceps / Triceps Superset)", "ΑΣΚΗΣΙΣ Δʹ — ΣΥΝΔΥΑΣΜΟΣ† (Biceps / Triceps Superset)"],
  ["011-gym-day-3-s06", "ΚΑΜΨΙΣ ΒΡΑΧΙΟΝΩΝ (EZ Curls)", "ΚΑΜΨΙΣ / ΕΚΤΑΣΙΣ ΒΡΑΧΙΟΝΩΝ† (EZ Curls / Skull Crushers)"],
  ["011-gym-day-3-s07", "ΑΣΚΗΣΙΣ Εʹ — ΦΟΡΑ ΒΑΡΕΩΝ (Farmer Carry)", "ΑΣΚΗΣΙΣ Εʹ — ΦΟΡΑ ΒΑΡΩΝ ΑΜΦΟΤΕΡΑΙΣ ΧΕΡΣΙΝ† (Farmer Carry)"],
];

for (const [id, from, to] of sectionCorrections) {
  replaceValue(sectionById.get(id), "title", from, to, `${id}.title`);
}

const corrections = [
  ["001-wake-sleep-r010", ["ἀναπνέω ἡσύχως", "πνέε ἡσύχως"], ["ἀναπνέω ἡσύχως", "ἀνάπνει ἡσύχως"], "Matched the command to ἀναπνέω and corrected its present imperative."],
  ["001-wake-sleep-r014", "ἐγώ εἰμι", "παρών εἰμι", "Replaced an incomplete identity formula with idiomatic ‘I am present.’"],
  ["001-wake-sleep-r029", ["κατακλίνομαι ἐπὶ τὴν κλίνην", "κατάκλινε ἐπὶ τὴν κλίνην"], ["κατακλίνομαι ἐπὶ τὴν κλίνην", "κατακλίνου ἐπὶ τὴν κλίνην"], "Corrected the command to the middle voice used by the self-narration."],
  ["002-aphedron-r007", ["ἀπολύομαι", "ἀπόλυου"], ["ἀφοδεύω", "ἀφόδευε"], "Replaced ‘I am released’ with the attested verb for relieving oneself."],
  ["002-aphedron-r009", ["λαμβάνω τὸ χαρτίον", "λάμβανε τὸ χαρτίον"], ["λαμβάνω τὸ χαρτίον†", "λάμβανε τὸ χαρτίον†"], "Marked the modern toilet-paper use of χαρτίον as an extension."],
  ["002-aphedron-r013", ["καταμάσσω τὰς χεῖρας τῷ λινδίῳ", "καταμάσσε τὰς χεῖρας τῷ λινδίῳ"], ["ἀπομάσσω τὰς χεῖρας τῷ λεντίῳ", "ἀπόμασσε τὰς χεῖρας τῷ λεντίῳ"], "Corrected the wiping verb and used NT λέντιον ‘towel.’"],
  ["003-food-drink-r005", ["βουλεύομαι", "βούλευε"], ["βουλεύομαι", "βουλεύου"], "Corrected the imperative to the middle voice of βουλεύομαι."],
  ["003-food-drink-r016", ["λαμβάνω τσάϊ†", "λάμβανε τσάϊ†"], ["λαμβάνω τσάι†", "λάμβανε τσάι†"], "Normalized the marked modern loanword spelling."],
  ["003-food-drink-r033", ["ἀναπληρόω", "ἀναπλήρου"], ["ἀναπληρῶ", "ἀναπλήρου"], "Contracted the present indicative correctly."],
  ["004-self-cleaning-grooming-r008", ["ἀνοίγω τὸ ὕδωρ", "ἄνοιγε τὸ ὕδωρ"], ["ἀφίημι τὸ ὕδωρ", "ἄφες τὸ ὕδωρ"], "Replaced the modern calque ‘open the water’ with ‘release/let the water flow.’"],
  ["004-self-cleaning-grooming-r013", ["νίπτω τὰς χεῖρας", "νῖπτε τὰς χεῖρας"], ["νίπτω τὰς χεῖρας", "νίπτε τὰς χεῖρας"], "Corrected the present imperative accent."],
  ["004-self-cleaning-grooming-r014", ["νίπτω τὸ πρόσωπον", "νῖπτε τὸ πρόσωπον"], ["νίπτω τὸ πρόσωπον", "νίπτε τὸ πρόσωπον"], "Corrected the present imperative accent."],
  ["004-self-cleaning-grooming-r015", ["χρῶμαι σαμπουάν†", "χρῶ σαμπουάν†"], ["χρῶμαι τῷ σαμπουάν†", "χρῶ τῷ σαμπουάν†"], "Made the dative governed by χράομαι explicit with the indeclinable loanword."],
  ["004-self-cleaning-grooming-r018", ["χρῶμαι μαλακτικῷ†", "χρῶ μαλακτικῷ†"], ["χρῶμαι τῷ μαλακτικῷ†", "χρῶ τῷ μαλακτικῷ†"], "Made the governed dative explicit."],
  ["004-self-cleaning-grooming-r021", ["λαμβάνω ξυράφιον†", "λάμβανε ξυράφιον†"], ["λαμβάνω τὸ ξυρόν", "λάμβανε τὸ ξυρόν"], "Replaced a marked modern diminutive with the ancient word for a razor."],
  ["004-self-cleaning-grooming-r022", ["χρῶμαι κρέμᾳ ξυρήσεως†", "χρῶ κρέμᾳ ξυρήσεως†"], ["χρῶμαι τῇ κρέμᾳ ξυρήσεως†", "χρῶ τῇ κρέμᾳ ξυρήσεως†"], "Made the governed dative explicit."],
  ["004-self-cleaning-grooming-r027", ["χρῶμαι πάστῃ†", "χρῶ πάστῃ†"], ["χρῶμαι τῇ πάστῃ†", "χρῶ τῇ πάστῃ†"], "Made the governed dative explicit."],
  ["004-self-cleaning-grooming-r030", ["ἀπομάσσομαι", "ἀπόμασσε"], ["ἀπομάσσομαι", "ἀπομάσσου"], "Corrected the command to the middle voice ‘wipe yourself.’"],
  ["004-self-cleaning-grooming-r032", ["χρῶμαι ἀποσμητικῷ†", "χρῶ ἀποσμητικῷ†"], ["χρῶμαι τῷ ἀποσμητικῷ†", "χρῶ τῷ ἀποσμητικῷ†"], "Made the governed dative explicit."],
  ["004-self-cleaning-grooming-r033", ["χρῶμαι ἐλαίῳ", "λοσιόν†", "χρῶ"], ["χρῶμαι ἐλαίῳ", "χρῶ ἐλαίῳ"], "Repaired a malformed three-part slash row and retained the ancient oil formulation."],
  ["004-self-cleaning-grooming-r039", ["κλείω τὸ ὕδωρ", "κλεῖε τὸ ὕδωρ"], ["παύω τὸ ὕδωρ", "παῦσον τὸ ὕδωρ"], "Replaced the modern calque ‘close the water’ with ‘stop the water.’"],
  ["005-movement-home-r021", "ὁ ἄνω τόπος ἐστίν", "ἄνω εἰμί", "Replaced an incomplete copular fragment with useful self-location language."],
  ["005-movement-home-r022", "ὁ κάτω τόπος ἐστίν", "κάτω εἰμί", "Replaced an incomplete copular fragment with useful self-location language."],
  ["005-movement-home-r043", ["ἵστημι", "ἵστησο"], ["ἵσταμαι", "ἵστασο"], "Corrected the transitive/intransitive voice mismatch."],
  ["006-dishes-cleanup-r013", ["ἀνοίγω τὸ ὕδωρ", "ἄνοιγε τὸ ὕδωρ"], ["ἀφίημι τὸ ὕδωρ", "ἄφες τὸ ὕδωρ"], "Replaced the modern calque with ‘release/let the water flow.’"],
  ["006-dishes-cleanup-r016", ["νίπτω τὰ σκεύη", "νῖπτε τὰ σκεύη"], ["νίπτω τὰ σκεύη", "νίπτε τὰ σκεύη"], "Corrected the present imperative accent."],
  ["006-dishes-cleanup-r029", ["ἄρχομαι", "ἄρχου"], ["κινῶ τὴν μηχανήν†", "κίνει τὴν μηχανήν†"], "Clarified that the machine, rather than the speaker, is being started."],
  ["007-dogs-r019", ["κρατῶ τὸν δεσμόν†", "κράτει τὸν δεσμόν†"], ["κρατῶ τὸν ἱμάντα", "κράτει τὸν ἱμάντα"], "Replaced the abstract ‘bond’ with the ancient word for a strap."],
  ["007-dogs-r020", ["κρατῶ τοὺς δεσμούς†", "κράτει τοὺς δεσμούς†"], ["κρατῶ τοὺς ἱμάντας", "κράτει τοὺς ἱμάντας"], "Replaced the abstract ‘bonds’ with the ancient word for straps."],
  ["007-dogs-r040", ["ἄνοιγε τὴν θύραν", "ἄνοιγε τὴν θύραν"], ["ἀνοίγω τὴν θύραν", "ἄνοιγε τὴν θύραν"], "Restored the missing first-person self-narration."],
  ["007-dogs-r041", ["ἐξέρχομαι ἔξω", "ἔξελθε ἔξω"], ["ἐξέρχομαι", "ἔξελθε"], "Removed a redundant adverb already contained in ἐξέρχομαι."],
  ["007-dogs-r048", ["ἀκούω φωνήν", "ἄκουε"], ["ἀκούω φωνήν", "ἄκουε φωνήν"], "Restored the omitted object in the command."],
  ["007-dogs-r049", ["ἀκούω φωνάς", "ἀκούετε"], ["ἀκούω φωνάς", "ἀκούετε φωνάς"], "Restored the omitted object in the plural command."],
  ["008-gym-general-1-r007", "τὸ σῶμα παρόν ἐστιν", "παρὼν εἰμί", "Replaced an unnatural personification of the body with ‘I am present.’"],
  ["008-gym-general-1-r010", ["ἀναπνέω", "πνέε"], ["ἀναπνέω", "ἀνάπνει"], "Matched the command to ἀναπνέω and corrected its present imperative."],
  ["008-gym-general-1-r024", ["ἀνίστημι", "ἀνίστηθι"], ["ἀνίσταμαι", "ἀνίστασο"], "Corrected the voice and retained imperfective coaching aspect."],
  ["008-gym-general-1-r025", ["καθίημι", "κάθιθι"], ["καταβαίνω", "κατάβαινε"], "Replaced malformed and semantically unsuitable forms with ‘descend/lower.’"],
  ["008-gym-general-1-r026", "κινοῦμαι ἴσα", "κινοῦμαι ὁμαλῶς", "Replaced ‘equally’ with idiomatic ‘evenly/smoothly.’"],
  ["008-gym-general-1-r029", "βάρος ἐπὶ τοῦ ἐδάφους", "τὸ βάρος ἐπὶ τοῦ ἐδάφους κεῖται", "Completed the elliptical location statement."],
  ["008-gym-general-1-r032", "ἡ καρδία ταχέως κινεῖται", "ἡ καρδία ταχέως πάλλει", "Used the specific verb for the heart beating/pulsing."],
  ["008-gym-general-1-r036", ["ἀναπνέω βαθέως", "πνέε βαθέως"], ["ἀναπνέω βαθέως", "ἀνάπνει βαθέως"], "Matched the command to ἀναπνέω and corrected its present imperative."],
  ["008-gym-general-1-r041", ["ἀκούω τὸ σῶμα", "ἄκουε τὸ σῶμα"], ["προσέχω τῷ σώματι", "πρόσεχε τῷ σώματι"], "Replaced the English calque ‘listen to the body’ with ‘pay attention to the body.’"],
  ["008-gym-general-1-r044", ["πνέω ἡσύχως", "πνέε ἡσύχως"], ["πνέω ἡσύχως", "πνεῖ ἡσύχως"], "Corrected the present imperative of πνέω."],
  ["009-gym-day-1-r001", "ἡμέρα μία", "ἡμέρα πρώτη", "Used the ordinal consistently for ‘day one.’"],
  ["009-gym-day-1-r006", "τὰ σκέλη ἐργάζεται", "τὰ σκέλη ἐργάζονται", "Corrected subject–verb number agreement."],
  ["009-gym-day-1-r007", "ὁ πυρήν ἰσχυρός ἐστιν", "τὸ μέσον τοῦ σώματος ἰσχυρόν ἐστιν", "Replaced the misleading fruit-pit sense of πυρήν with an ancient circumlocution for the body’s center."],
  ["009-gym-day-1-r009", ["ἀνίστημι", "ἀνίστηθι"], ["ἀνίσταμαι", "ἀνίστασο"], "Corrected the voice and retained imperfective coaching aspect."],
  ["009-gym-day-1-r010", "ἀμφοτέροις χερσίν (διμερές)", "ἀμφοτέραις χερσίν", "Corrected feminine agreement and removed a redundant modern label."],
  ["009-gym-day-1-r018", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["009-gym-day-1-r024", "ἀνίστημι", "ἀνίσταμαι", "Corrected the intransitive voice for rising."],
  ["009-gym-day-1-r025", "ἓν σκέλος (μονόπλευρον)", "ἐφ’ ἑνὸς σκέλους", "Replaced an agreement-poor label with ‘on one leg.’"],
  ["009-gym-day-1-r026", "ἴσον ποίει", "ὁμοίως ποίει", "Used the adverb ‘likewise/equally’ rather than a neuter adjective."],
  ["009-gym-day-1-r029", "ὁ πυρήν ἐργάζεται", "τὸ μέσον τοῦ σώματος ἐργάζεται", "Replaced a misleading modern semantic calque."],
  ["009-gym-day-1-r038", "μονόχειρον", "μιᾷ χειρί", "Replaced an unsupported neuter label with the idiomatic instrumental phrase ‘with one hand.’"],
  ["009-gym-day-1-r039", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["009-gym-day-1-r042", "ἐπαίρω τὰς πτέρνας (calf raises)", "ἐπαίρω τὰς πτέρνας", "Removed an English gloss from the Greek learning row."],
  ["009-gym-day-1-r050", "εὐκινησία (mobility)†", "εὐκινησία†", "Removed an English gloss while retaining the marked modern technical sense."],
  ["010-gym-day-2-r008", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["010-gym-day-2-r010", ["ὠθῶ", "ὦθε"], ["ὠθῶ", "ὤθει"], "Corrected the present imperative of contracted ὠθέω."],
  ["010-gym-day-2-r011", "ἀμφοτέροις χερσίν (διμερές)", "ἀμφοτέραις χερσίν", "Corrected feminine agreement and removed a redundant modern label."],
  ["010-gym-day-2-r021", "μονόχειρον", "μιᾷ χειρί", "Replaced an unsupported neuter label with ‘with one hand.’"],
  ["010-gym-day-2-r027", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["010-gym-day-2-r028", "προστιθέναι βάρος", "προστίθημι βάρος", "Replaced an isolated infinitive with first-person embodied narration."],
  ["010-gym-day-2-r029", "ζώνη†", "ζώνη", "Removed an unnecessary modern-term marker from an ancient noun."],
  ["010-gym-day-2-r031", "ἔλεγχος", "βραδέως καὶ ἀκριβῶς", "Replaced the misleading modern sense ‘control’ with ‘slowly and precisely.’"],
  ["010-gym-day-2-r035", "αἴρω πλάγια", "αἴρω εἰς τὰ πλάγια", "Used the idiomatic directional construction ‘to the sides.’"],
  ["010-gym-day-2-r036", "τίθημι βραδέως", "καταβιβάζω βραδέως", "Clarified the exercise cue as lowering slowly."],
  ["010-gym-day-2-r037", "ἀμφοτέροις χερσίν", "ἀμφοτέραις χερσίν", "Corrected feminine agreement."],
  ["010-gym-day-2-r043", "ἀμφοτέροις χερσίν", "ἀμφοτέραις χερσίν", "Corrected feminine agreement."],
  ["010-gym-day-2-r046", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["010-gym-day-2-r050", "ἔλεγχος", "βραδέως καὶ ἀκριβῶς", "Replaced the misleading modern sense ‘control’ with ‘slowly and precisely.’"],
  ["010-gym-day-2-r059", "εὐκινησία (mobility)†", "εὐκινησία†", "Removed an English gloss while retaining the marked modern technical sense."],
  ["011-gym-day-3-r007", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["011-gym-day-3-r009", ["ἀνίστημι", "ἀνίστηθι"], ["ἀνίσταμαι", "ἀνίστασο"], "Corrected the voice and retained imperfective coaching aspect."],
  ["011-gym-day-3-r010", "ἀμφοτέροις χερσίν (διμερές)", "ἀμφοτέραις χερσίν", "Corrected feminine agreement and removed a redundant modern label."],
  ["011-gym-day-3-r018", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["011-gym-day-3-r019", ["ὠθῶ", "ὦθε"], ["ὠθῶ", "ὤθει"], "Corrected the present imperative of contracted ὠθέω."],
  ["011-gym-day-3-r021", "ἀμφοτέροις χερσίν", "ἀμφοτέραις χερσίν", "Corrected feminine agreement."],
  ["011-gym-day-3-r029", "ἀμφοτέροις χερσίν", "ἀμφοτέραις χερσίν", "Corrected feminine agreement."],
  ["011-gym-day-3-r030", "ἔλεγχος", "βραδέως καὶ ἀκριβῶς", "Replaced the misleading modern sense ‘control’ with ‘slowly and precisely.’"],
  ["011-gym-day-3-r035", "ἀμφοτέροις χερσίν", "ἀμφοτέραις χερσίν", "Corrected feminine agreement."],
  ["011-gym-day-3-r036", "ἘΚΤΕΙΝΩ ΤΟὺΣ ΒΡΑΧΙΟΝΑΣ (Skull Crushers)", "ἔκτασις βραχιόνων†", "Converted an embedded English subsection label into a marked Greek exercise label."],
  ["011-gym-day-3-r040", "ἀμφοτέροις χερσίν", "ἀμφοτέραις χερσίν", "Corrected feminine agreement."],
  ["011-gym-day-3-r047", "διχειρον", "ἀμφοτέραις χερσίν", "Replaced a malformed, unaccented label with the idiomatic phrase ‘with both hands.’"],
  ["011-gym-day-3-r048", "ὁ πυρήν", "τὸ μέσον τοῦ σώματος", "Replaced a misleading modern semantic calque."],
  ["011-gym-day-3-r060", "εὐκινησία (mobility)†", "εὐκινησία†", "Removed an English gloss while retaining the marked modern technical sense."],
  ["012-work-medical-surgery-r032", ["ἐπιδέω", "ἐπίδεε"], ["ἐπιδῶ", "ἐπίδει"], "Contracted the medical verb and corrected its present imperative; the form is attested in Hippocratic instructions."],
  ["012-work-medical-surgery-r035", ["ἰάομαι", "ἴαο"], ["ἰάομαι", "ἰάου"], "Corrected the present middle imperative."],
  ["012-work-medical-surgery-r037", ["ῥάπτω†", "ῥάπτε†"], ["ῥάπτω", "ῥάπτε"], "Removed an unnecessary modern-term marker from an ancient medical verb."],
  ["012-work-medical-surgery-r042", ["νίπτω τὰς χεῖρας", "νῖπτε τὰς χεῖρας"], ["νίπτω τὰς χεῖρας", "νίπτε τὰς χεῖρας"], "Corrected the present imperative accent."],
  ["012-work-medical-surgery-r044", ["γράφω†", "γράφε†"], ["γράφω", "γράφε"], "Removed an unnecessary modern-term marker from a common ancient verb."],
  ["012-work-medical-surgery-r045", ["τεκμηριόω†", "τεκμηρίου†"], ["ἀναγράφω τὴν πρᾶξιν", "ἀνάγραφε τὴν πρᾶξιν"], "Replaced ‘prove by evidence’ with the attested sense ‘record the procedure.’"],
  ["012-work-medical-surgery-r048", ["πνέω ἡσύχως", "πνέε ἡσύχως"], ["πνέω ἡσύχως", "πνεῖ ἡσύχως"], "Corrected the present imperative of πνέω."],
  ["013-baby-r005", ["ἀγαπῶ", "ἀγάπα"], ["ἀγαπῶ σε", "ἀγάπα με"], "Restored the reciprocal objects required by the caregiver/baby dialogue."],
  ["013-baby-r013", ["πνέω ἡσύχως", "πνέε ἡσύχως"], ["πνέω ἡσύχως", "πνεῖ ἡσύχως"], "Corrected the present imperative of πνέω."],
  ["013-baby-r021", ["περιβάλλω σε", "περίβαλλε με"], ["περιβάλλω σε", "περίβαλλέ με"], "Added the secondary accent required before an enclitic."],
  ["013-baby-r023", ["ἀνοίγω τὸ ὕδωρ", "ἄνοιγε τὸ ὕδωρ"], ["ἀφίημι τὸ ὕδωρ", "ἄφες τὸ ὕδωρ"], "Replaced the modern calque with ‘release/let the water flow.’"],
  ["013-baby-r025", ["νίπτω σε", "νῖψόν με"], ["νίπτω σε", "νίψόν με"], "Corrected the aorist imperative accent while retaining the enclitic secondary accent."],
  ["013-baby-r027", ["ἀπομάσσομαι", "ἀπόμασσε"], ["ἀπομάσσω σε", "ἀπόμασσέ με"], "Corrected the voice and restored reciprocal caregiver/baby objects."],
];

for (const [id, from, to, note] of corrections) {
  const row = rowById.get(id);
  const key = Array.isArray(from) ? "variants" : "text";
  replaceValue(row, key, from, to, `${id}.${key}`);
  row.auditNote = note;
}

const pairToPhrase = new Map([
  ["005-movement-home-r039", ["πρόσεχε", "2sg"]],
  ["007-dogs-r007", ["ἔρχου", "2sg"]],
  ["007-dogs-r008", ["ἔρχεσθε", "2pl"]],
  ["007-dogs-r009", ["μένε", "2sg"]],
  ["007-dogs-r010", ["μένετε", "2pl"]],
  ["007-dogs-r011", ["παῦε", "2sg"]],
  ["007-dogs-r012", ["παύεσθε", "2pl"]],
  ["007-dogs-r021", ["ἀνάμενε", "2sg"]],
  ["007-dogs-r022", ["ἀναμένετε", "2pl"]],
  ["007-dogs-r023", ["κάθισον", "2sg"]],
  ["007-dogs-r024", ["καθίσατε", "2pl"]],
  ["007-dogs-r025", ["κατάβηθι", "2sg"]],
  ["007-dogs-r026", ["κατάβητε", "2pl"]],
  ["007-dogs-r027", ["ἀνάβηθι", "2sg"]],
  ["007-dogs-r028", ["ἀνάβητε", "2pl"]],
  ["007-dogs-r034", ["ἔσθιε", "2sg"]],
  ["007-dogs-r035", ["ἐσθίετε", "2pl"]],
  ["007-dogs-r036", ["πῖνε", "2sg"]],
  ["007-dogs-r037", ["πίνετε", "2pl"]],
  ["007-dogs-r042", ["πορεύου", "2sg"]],
  ["007-dogs-r043", ["πορεύεσθε", "2pl"]],
  ["007-dogs-r044", ["μένε ὀλίγον", "2sg"]],
  ["007-dogs-r054", ["κατάκεισο", "2sg"]],
  ["007-dogs-r055", ["κατακείσθε", "2pl"]],
  ["013-baby-r037", ["κατάκεισο", "2sg"]],
]);

for (const [id, [text, personNumber]] of pairToPhrase) {
  const row = rowById.get(id);
  if (row.kind === "pair") {
    if (id === "007-dogs-r023") {
      if (!equal(row.variants, ["κάθησο", "κάθησο"])) throw new Error(`${id}: unexpected source variants`);
    } else if (!equal(row.variants, [text, text])) {
      throw new Error(`${id}: expected duplicate variants, found ${JSON.stringify(row.variants)}`);
    }
    row.kind = "phrase";
    row.text = text;
    delete row.variants;
    delete row.perspective;
  }
  row.grammar = { perspective: "addressed", personNumber };
  row.auditNote = id === "007-dogs-r023"
    ? "Collapsed a duplicate command and aligned singular κάθισον with plural καθίσατε."
    : "Collapsed a duplicated slash-form into one correctly classified addressed command.";
}

const dogReturn = rowById.get("007-dogs-r045");
if (dogReturn.kind === "phrase") {
  replaceValue(dogReturn, "text", "εἴσελθε πάλιν", "εἴσελθε πάλιν", "007-dogs-r045.text");
  dogReturn.kind = "pair";
  dogReturn.variants = ["εἴσελθε πάλιν", "εἰσέλθετε πάλιν"];
  delete dogReturn.text;
}
dogReturn.variantGrammar = [
  { perspective: "addressed", personNumber: "2sg" },
  { perspective: "addressed", personNumber: "2pl" },
];
dogReturn.auditNote = "Added the missing plural dog command and classified singular/plural addressees explicitly.";

const selfPrefixes = [
  "ἀλλάσσω", "ἀναπαύομαι", "ἀναπνέω", "ἀνίσταμαι", "ἀνυψῶ", "αἰσθάνομαι", "αἴρω", "ἄνω εἰμί",
  "βαδίζω", "βλέπω", "δεῖπνον ἐσθίω", "ἐκτείνω", "ἐννοῶ", "ἐπαίρω", "ἐσθίω", "ἕλκω",
  "θερμαίνομαι", "ἵσταμαι", "καταβαίνω", "καταβιβάζω", "κατέρχομαι", "κάμπτω", "κάτω εἰμί",
  "κινοῦμαι", "κοπιῶ", "κρέμαμαι", "λαμβάνω", "μένω", "ὀσφραίνομαι", "παρὼν εἰμί", "πίνω",
  "πνέω", "ποιῶ", "πορεύομαι", "προστίθημι", "πρῶτον ἐσθίω", "τίθημι", "φυλάσσομαι",
];

const addressedPrefixes = [
  "ἴσον ποίει", "ὁμοίως ποίει", "νῦν παῦε", "παῦε", "παύεσθε", "πρόσεχε", "σύ μένε", "σὺ μένε",
  "καθαρός εἶ", "μένετε",
];

function phraseGrammar(text) {
  if (selfPrefixes.some((prefix) => text === prefix || text.startsWith(`${prefix} `))) {
    return { perspective: "self", personNumber: "1sg" };
  }
  if (addressedPrefixes.some((prefix) => text === prefix || text.startsWith(`${prefix} `))) {
    const plural = text === "παύεσθε" || text === "μένετε";
    return { perspective: "addressed", personNumber: plural ? "2pl" : "2sg" };
  }
  return undefined;
}

const pairGrammarOverrides = new Map([
  ["007-dogs-r014", [{ perspective: "self", personNumber: "1sg" }, { perspective: "addressed", personNumber: "2pl" }]],
  ["007-dogs-r018", [{ perspective: "self", personNumber: "1pl" }, { perspective: "addressed", personNumber: "2pl" }]],
  ["007-dogs-r049", [{ perspective: "self", personNumber: "1sg" }, { perspective: "addressed", personNumber: "2pl" }]],
  ["009-gym-day-1-r012", [{ perspective: "neutral", personNumber: "none" }, { perspective: "neutral", personNumber: "none" }]],
  ["010-gym-day-2-r013", [{ perspective: "neutral", personNumber: "none" }, { perspective: "neutral", personNumber: "none" }]],
  ["011-gym-day-3-r012", [{ perspective: "neutral", personNumber: "none" }, { perspective: "neutral", personNumber: "none" }]],
  ["013-baby-r011", [{ perspective: "addressed", personNumber: "2sg" }, { perspective: "addressed", personNumber: "2sg" }]],
  ["013-baby-r038", [{ perspective: "addressed", personNumber: "2sg" }, { perspective: "addressed", personNumber: "2sg" }]],
]);

const approvedNotes = new Map([
  ["013-baby-r002", "Retained early Christian Koine πάρεσο; classical πάρισθι is an available alternative, but πάρεσο is attested in Acts of Paul and Thecla."],
]);

const modernTermOverrides = new Map([
  ["002-aphedron-r009", true],
  ["004-self-cleaning-grooming-r021", false],
  ["004-self-cleaning-grooming-r033", false],
  ["006-dishes-cleanup-r029", true],
  ["007-dogs-r019", false],
  ["007-dogs-r020", false],
  ["010-gym-day-2-r029", false],
  ["011-gym-day-3-r036", true],
  ["012-work-medical-surgery-r037", false],
  ["012-work-medical-surgery-r044", false],
  ["012-work-medical-surgery-r045", false],
]);

const decisions = new Map([
  ["001-wake-sleep-r033", "Context is uncertain: σύ μένε may address God (‘you remain’) or coach the learner (‘you, remain’). Choose intended speaker before release."],
  ["011-gym-day-3-r015", "ἵσταμαι / ἵστασο does not describe a normal hip-thrust setup. Decide whether this row should cue sitting, lying, or the start position used in the actual routine."],
]);

let approved = 0;
let corrected = 0;
let needsDecision = 0;

for (const card of document.cards) {
  for (const section of card.sections) {
    for (const row of section.rows) {
      delete row.perspective;
      row.reviewFlags = [];

      if (row.kind === "pair") {
        row.variantGrammar = pairGrammarOverrides.get(row.id) ?? [
          { perspective: "self", personNumber: "1sg" },
          { perspective: "addressed", personNumber: "2sg" },
        ];
      } else if (row.kind === "phrase") {
        row.grammar ??= phraseGrammar(row.text);
        if (!row.grammar) delete row.grammar;
      }

      if (approvedNotes.has(row.id)) row.auditNote = approvedNotes.get(row.id);
      if (modernTermOverrides.has(row.id)) row.modernTerm = modernTermOverrides.get(row.id);

      if (decisions.has(row.id)) {
        row.reviewStatus = "needs-decision";
        row.reviewFlags = [decisions.get(row.id)];
        row.auditNote = decisions.get(row.id);
        needsDecision += 1;
      } else if (approvedNotes.has(row.id)) {
        row.reviewStatus = "approved";
        approved += 1;
      } else if (row.auditNote) {
        row.reviewStatus = "corrected";
        corrected += 1;
      } else {
        row.reviewStatus = "approved";
        approved += 1;
      }
    }
  }
  card.contentStatus = card.sections.some((section) => section.rows.some((row) => row.reviewStatus === "needs-decision"))
    ? "audit-in-progress"
    : "approved";
}

document.contentStatus = needsDecision > 0 ? "audit-in-progress" : "approved";
document.sourcePolicy = "V2 editorial audit completed; clear corrections are reasoned in auditNote, modern extensions retain †, and interpretive questions remain explicitly flagged.";
document.auditDate = "2026-08-12";

fs.writeFileSync(contentFile, `${JSON.stringify(document, null, 2)}\n`);
console.log(`Greek audit applied: ${approved} approved, ${corrected} corrected, ${needsDecision} needs decision.`);
