import { useEffect, useMemo, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { PixelIcon } from "./components/PixelIcon";
import { cards, domains, findCard } from "./content/cards";
import type { CardRow, GrammarCue, KoineCard, PairRow } from "./content/schema";

type Route =
  | { view: "domains" }
  | { view: "domain"; domain: string }
  | { view: "card"; cardId: string };

const LAST_CARD_KEY = "koinecards:v2:last-card";

function routeFromHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/u, "");
  if (hash.startsWith("domain/")) return { view: "domain", domain: decodeURIComponent(hash.slice(7)) };
  if (hash.startsWith("card/")) return { view: "card", cardId: decodeURIComponent(hash.slice(5)) };
  return { view: "domains" };
}

function navigate(route: Route) {
  if (route.view === "domains") window.location.hash = "/";
  if (route.view === "domain") window.location.hash = `/domain/${encodeURIComponent(route.domain)}`;
  if (route.view === "card") window.location.hash = `/card/${encodeURIComponent(route.cardId)}`;
}

function SpeakerMark({ cue }: { cue: GrammarCue }) {
  const plural = cue.personNumber.endsWith("pl");
  return (
    <span aria-hidden="true" className={`speakerMark speakerMark--${cue.perspective} ${plural ? "speakerMark--plural" : ""}`}>
      <span className="speakerMark__figure">
        <span className="speakerMark__head" />
        <span className="speakerMark__body" />
      </span>
      {plural && (
        <span className="speakerMark__figure speakerMark__figure--second">
          <span className="speakerMark__head" />
          <span className="speakerMark__body" />
        </span>
      )}
      <span className="speakerMark__voice" />
    </span>
  );
}

function cueLabel(cue: GrammarCue) {
  if (cue.personNumber === "1sg") return "ἐγώ";
  if (cue.personNumber === "1pl") return "ἡμεῖς";
  if (cue.personNumber === "2sg") return "σύ";
  if (cue.personNumber === "2pl") return "ὑμεῖς";
  return "";
}

function SpeakerCue({ cue }: { cue: GrammarCue }) {
  if (cue.perspective === "neutral") return null;
  return (
    <span aria-label={`${cue.perspective} ${cue.personNumber}`} className="speakerCue">
      <SpeakerMark cue={cue} />
      <span lang="grc">{cueLabel(cue)}</span>
    </span>
  );
}

function Pair({ row }: { row: PairRow }) {
  return (
    <div className={`phrasePair ${row.reviewStatus === "needs-decision" ? "phrasePair--flagged" : ""}`}>
      {row.variants.map((variant, index) => {
        const cue = row.variantGrammar[index];
        return (
          <div className={`phraseLane phraseLane--${cue.perspective}`} key={`${row.id}-${index}`}>
            <SpeakerCue cue={cue} />
            <span lang="grc">{variant}</span>
          </div>
        );
      })}
      {row.reviewStatus === "needs-decision" && <span aria-label="Greek review needed" className="reviewFlag">?</span>}
    </div>
  );
}

function Phrase({ row }: { row: Exclude<CardRow, PairRow> }) {
  const perspective = row.grammar?.perspective ?? "neutral";
  return (
    <div className={`singlePhrase singlePhrase--${perspective} ${row.kind === "note" ? "singlePhrase--note" : ""}`}>
      {row.grammar && <SpeakerCue cue={row.grammar} />}
      <span lang={row.kind === "note" ? "en" : "grc"}>{row.text}</span>
      {row.reviewStatus === "needs-decision" && <span aria-label="Greek review needed" className="reviewFlag">?</span>}
    </div>
  );
}

function CardReader({ card, onVisit }: { card: KoineCard; onVisit: (cardId: string) => void }) {
  useEffect(() => {
    localStorage.setItem(LAST_CARD_KEY, card.id);
    onVisit(card.id);
    window.scrollTo({ top: 0 });
  }, [card.id, onVisit]);

  return (
    <article className="reader">
      <header className="readerHero">
        <PixelIcon icon={card.iconKey} meaning={card.id} size={52} />
        <div>
          <p className="eyebrow">{card.domain}</p>
          <h1 lang="grc">{card.titleGreek}</h1>
          <p>{card.titleEnglish}</p>
        </div>
        <span className="auditSeal" lang="grc" title={card.contentStatus === "approved" ? "Greek audit complete" : "Greek decision pending"}>
          {card.contentStatus === "approved" ? "δεδοκίμασται" : "κρίνεται"}
        </span>
      </header>

      <div className="perspectiveKey" aria-label="Speaker perspective key">
        <span className="perspectiveKey__self"><SpeakerMark cue={{ perspective: "self", personNumber: "1sg" }} /> ἐγώ / ἡμεῖς · self voice</span>
        <span className="perspectiveKey__addressed"><SpeakerMark cue={{ perspective: "addressed", personNumber: "2sg" }} /> σύ / ὑμεῖς · addressed voice</span>
      </div>

      {card.sections.map((section) => (
        <section className="cardSection" key={section.id}>
          {section.title && (
            <h2><PixelIcon icon={section.iconKey} meaning={section.title} size={28} /><span lang="grc">{section.title}</span></h2>
          )}
          <div className="phraseStack">
            {section.rows.map((row) => (
              <div className="phraseRow" key={row.id}>
                <span className="phraseRow__icon">
                  <PixelIcon
                    icon={row.iconKey}
                    legacyEmoji={row.legacyEmoji}
                    meaning={row.kind === "pair" ? row.variants.join(" ") : row.text}
                    size={28}
                  />
                </span>
                {row.kind === "pair" ? <Pair row={row} /> : <Phrase row={row} />}
              </div>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}

function UpdateNotice() {
  const { needRefresh: [needRefresh, setNeedRefresh], updateServiceWorker } = useRegisterSW();
  if (!needRefresh) return null;
  return (
    <div className="updateNotice" role="status">
      <span>An update is ready.</span>
      <button onClick={() => void updateServiceWorker(true)} type="button">Update</button>
      <button aria-label="Dismiss update" onClick={() => setNeedRefresh(false)} type="button">×</button>
    </div>
  );
}

export function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  const [lastCardId, setLastCardId] = useState(() => localStorage.getItem(LAST_CARD_KEY));

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener("hashchange", onHashChange);
    if (!window.location.hash) navigate({ view: "domains" });
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const activeCard = route.view === "card" ? findCard(route.cardId) : undefined;
  const activeDomain = route.view === "domain" ? domains.find(({ domain }) => domain === route.domain) : undefined;
  const lastCard = useMemo(() => lastCardId ? findCard(lastCardId) : undefined, [lastCardId]);

  function goBack() {
    if (activeCard) navigate({ view: "domain", domain: activeCard.domain });
    else navigate({ view: "domains" });
  }

  return (
    <div className="appShell">
      <header className="topbar">
        <button aria-label="Koine Cards home" className="brand" onClick={() => navigate({ view: "domains" })} type="button">
          <PixelIcon icon="object" meaning="brand" size={30} />
          <span><b lang="grc">ΚΟΙΝΗ</b><small>CARDS</small></span>
        </button>
        {route.view !== "domains" && <button className="backButton" lang="grc" onClick={goBack} type="button"><span aria-hidden="true">‹</span> ὀπίσω</button>}
      </header>

      <main className="mainContent">
        {route.view === "domains" && (
          <section className="directory">
            <header className="pageIntro">
              <p className="eyebrow">Embodied Koine</p>
              <h1 lang="grc">ὁ βίος ἐν λόγοις</h1>
              <p>Speak the small movements of ordinary life.</p>
            </header>

            {lastCard && (
              <button className="continueCard" onClick={() => navigate({ view: "card", cardId: lastCard.id })} type="button">
                <PixelIcon icon={lastCard.iconKey} meaning={lastCard.id} size={36} />
                <span><small lang="grc">ἀνάγνωθι πάλιν</small><b lang="grc">{lastCard.titleGreek}</b></span>
                <span aria-hidden="true">›</span>
              </button>
            )}

            <div className="domainGrid">
              {domains.map(({ domain, cards: domainCards }, index) => (
                <button className="domainTile" key={domain} onClick={() => navigate({ view: "domain", domain })} type="button">
                  <span className="domainTile__number">{String(index + 1).padStart(2, "0")}</span>
                  <PixelIcon icon={domainCards[0].iconKey} meaning={domainCards[0].id} size={42} />
                  <span className="domainTile__copy"><b lang="grc">{domain}</b><small>{domainCards.length} {domainCards.length === 1 ? "card" : "cards"}</small></span>
                  <span aria-hidden="true">›</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {route.view === "domain" && activeDomain && (
          <section className="cardDirectory">
            <header className="pageIntro pageIntro--compact">
              <p className="eyebrow">Domain</p>
              <h1 lang="grc">{activeDomain.domain}</h1>
              <p>{activeDomain.cards.length} embodied activity {activeDomain.cards.length === 1 ? "card" : "cards"}</p>
            </header>
            <div className="cardGrid">
              {activeDomain.cards.map((card, index) => (
                <button className="cardTile" key={card.id} onClick={() => navigate({ view: "card", cardId: card.id })} type="button">
                  <span className="cardTile__number">{String(index + 1).padStart(2, "0")}</span>
                  <PixelIcon icon={card.iconKey} meaning={card.id} size={40} />
                  <span className="cardTile__copy"><b lang="grc">{card.titleGreek}</b><small>{card.titleEnglish}</small></span>
                  <span aria-hidden="true">›</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {route.view === "card" && activeCard && <CardReader card={activeCard} onVisit={setLastCardId} />}
        {route.view === "card" && !activeCard && <p className="emptyState">Card not found.</p>}
      </main>
      <UpdateNotice />
    </div>
  );
}
