import { admitted, qualityLevels, qualityDescriptions, defaultQuality } from "./quality.mjs";
import { topics } from "./catalog.mjs";
import { answer, check, words } from "./answers.mjs";
import production from "./production.mjs";
import {
  assertProduction,
  selectSentences,
  reportStore,
  reportTypes,
  replaceReported,
} from "./bank-runtime.mjs";
import theorySentence from "./theory-example.mjs";
import { theory } from "./theory.mjs";
import {extensionTheory, checkControl} from "./theory-modules.mjs";
import { supports, adapt, load, save } from "./session.mjs";
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const defaults = () => ({
  version: 1,
  tab: "vrij",
  vrij: { settings: { topic: "wg", level: "1F", count: 10 }, round: null },
  oefen: { settings: { topic: "wg", level: "1F", count: 10 }, round: null },
  uitleg: { topic: "wg", revealed: false, step: 0 },
  quality: defaultQuality(production),
  qualityExplicit: false,
  progress: {},
});
let storage;
try {
  storage = window.localStorage;
} catch {
  storage = null;
}
let bankError = "";
try {
  assertProduction(production);
} catch {
  production.sentences = [];
  bankError = "De zinnenbank kon niet veilig worden geladen.";
}
const reports = reportStore(storage);
let state = load(storage, defaults());
state.history ||= [];
if (!state.qualityExplicit || !Object.hasOwn(qualityLevels, state.quality)) state.quality = defaultQuality(production);
// Alleen actuele exportdata mogen actieve vragen leveren; reeds behaalde resultaten blijven bewaard.
for (const mode of ["vrij", "oefen"])
  for (const key of ["round", "paused"]) {
    const r=state[mode][key];
    if(r) refreshPending(r);
  }
const explicit = new URLSearchParams(location.search).get("tab");
if (["vrij", "oefen", "uitleg"].includes(explicit)) state.tab = explicit;
const persist = () => save(storage, state);
const name = (id) => topics.find((t) => t.id === id)?.name || id;
const opts = (items, value) =>
  items
    .map(
      ([v, n]) =>
        `<option value="${v}" ${String(value) === String(v) ? "selected" : ""}>${esc(n)}</option>`,
    )
    .join("");
function settings(mode) {
  const s = state[mode].settings;
  return `<section class="card"><h2>${mode === "vrij" ? "Vrij proberen" : "Begeleid oefenen"}</h2><p>${mode === "vrij" ? "Maak zelf een oefenreeks. Je krijgt feedback, zonder beheersingsbeoordeling." : "Werk in tien opgaven van veel naar weinig hulp. Voer de tussenstappen zelf uit. Twee goede antwoorden op rij geven minder hulp; daarna zijn er drie nodig. Na een fout krijg je meer hulp."}</p><div class="settings pick"><label>Grammaticaonderwerp<select data-setting="topic">${opts(
    topics.map((t) => [t.id, t.name]),
    s.topic,
  )}</select></label><label>Niveau<select data-setting="level">${opts(
    [
      ["1F", "1F — Basis"],
      ["2F", "2F — Gemiddeld"],
      ["3F", "3F — Gevorderd"],
    ],
    s.level,
  )}</select></label>${
    mode === "vrij"
      ? `<label>Aantal opgaven<select data-setting="count">${opts(
          [5, 10, 15, 20, 30].map((n) => [n, n]),
          s.count,
        )}</select></label>`
      : ""
  }<label>Welke zinnen wil je gebruiken?<select data-quality>${opts(Object.entries(qualityLevels), state.quality)}</select></label><p class="small">${qualityDescriptions[state.quality]}</p><p class="small">Je keuze geldt voor nieuwe opgaven en tussenstappen. Eerder beantwoorde opgaven blijven bewaard.</p><div class="actions"><button class="btn" data-action="start">${state[mode].round ? "Start een nieuwe reeks" : "Start oefenreeks"}</button>${state[mode].paused ? '<button class="btn sec" data-action="resume">Hervat gestopte reeks</button>' : ""}${state[mode].round ? '<span class="small">Een nieuwe reeks vervangt de lopende reeks in deze werkvorm.</span>' : ""}</div></div>${
    mode === "oefen"
      ? `<p class="small">Gehaald in deze browser: ${
          Object.keys(state.progress)
            .filter((k) => state.progress[k])
            .map((k) => {
              const [t, l] = k.split(":");
              return esc(name(t) + " " + l);
            })
            .join(", ") || "nog geen onderdelen"
        }.</p>`
      : ""
  }${state[mode].notice || bankError ? `<p role="status">${esc(state[mode].notice || bankError)}</p>` : ""}<p class="small">Beschikbaar binnen jouw kwaliteitskeuze: ${production.sentences.filter((x) => admitted(x, state.quality, s.topic) && x.level === s.level && x.supportedTopics.includes(s.topic)).length}.</p></section>`;
}
function route(r) {
  const t = r.topic;
  const steps = theory[t].steps;
  if (r.support === 2) return [t];
  if (r.support === 1)
    return [...new Set(steps.filter((x) => ["pv", t].includes(x)).concat(t))].filter(target=>admitted(r.sentences[r.index],r.quality,target));
  return [...new Set(steps.concat(t))].filter(target=>admitted(r.sentences[r.index],r.quality,target==="subject"?"og":target));
}
function expected(s, target) {
  return target === "subject"
    ? { woorden: s.answers.og.onderwerp }
    : s.answers[target];
}
function initQuestion(r) {
  r.question = {
    step: 0,
    selections: {},
    checked: false,
    feedback: null,
    failed: false,
    hinted: false,
    stepResults: [],
  };
  r.route = r.mode === "oefen" ? route(r) : [r.topic];
}
function selectBox(s, key, label, ids, exp, locked) {
  return `<fieldset class="selection"><legend>${esc(label)}</legend><div class="sentence" role="group" aria-label="${esc(label)}: selecteer woorden">${s.tokens.map((t) => (t.pos === "punct" ? `<span class="punct">${esc(t.text)}</span>` : `<button class="token ${locked && exp.includes(t.id) ? "correct" : ""}" data-token="${t.id}" data-key="${key}" aria-pressed="${ids.includes(t.id)}" ${locked ? "disabled" : ""}>${esc(t.text)}</button>`)).join("")}</div><p class="small">Jouw selectie: <span data-selection="${key}">${esc(words(s, ids))}</span></p></fieldset>`;
}
function question(mode) {
  const r = state[mode].round;
  if (!r) return "";
  if (r.index >= r.sentences.length) return summary(r);
  if (r.waitingReplacement)
    return `<section class="card"><p role="status">${esc(r.waitingReplacement)}</p><button class="btn sec" data-action="stop">Stoppen en voortgang bewaren</button></section>`;
  const q = r.question,
    s = r.sentences[r.index],
    target = r.route[q.step],
    ex = expected(s, target),
    th = theory[r.topic];
  const label = target === "subject" ? "Onderwerp" : name(target);
  return `<section class="card"><div class="qhead"><span class="progress">Opgave ${r.index + 1} van ${r.sentences.length}</span><span>${esc(name(r.topic))} · ${r.level}</span>${mode === "oefen" ? `<span class="sup">${["●●●", "●●○", "●○○"][r.support]} ${supports[r.support]}</span>` : ""}<button class="link" data-action="stop">Stoppen</button></div><div class="question-layout"><div class="left"><h2>${mode === "oefen" ? `Stap ${q.step + 1} van ${r.route.length}` : "Jouw opdracht"}</h2><p><b>${target === "og" ? "Selecteer het onderwerp en het werkwoordelijk gezegde in de aparte vakken." : `Selecteer ${["zn", "bn", "vn", "lw"].includes(target) ? "alle woorden van de woordsoort" : "het zinsdeel"} ${label.toLowerCase()}.`}</b></p><p>${
    topics.find((t) => t.id === target)?.kind === "woordsoort"
      ? "Bekijk de hele zin."
      : `Ontleed alleen deze hoofdzin: “${esc(
          words(
            s,
            s.clauses
              .find((c) => c.id === s.targetClause)
              .tokens.filter(
                (id) => s.tokens.find((t) => t.id === id).pos !== "vw",
              ),
          ),
        )}”.`
  } </p><details class="info"><summary aria-label="Hulp bij woorden selecteren">? Hulp bij selecteren</summary><p>Klik op ieder woord dat erbij hoort. Klik nogmaals om het weg te halen. Met Tab ga je naar een woord; met spatie of Enter kies je het. Je kunt woorden overslaan. Staat het gevraagde zinsdeel er niet? Laat de selectie leeg.</p></details>${mode === "oefen" && r.support === 0 ? `<ol class="strategy">${th.strategy.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}<div class="actions"><button class="btn" data-action="check" ${q.checked ? "disabled" : ""}>Controleer</button><button class="btn sec" data-action="hint" ${q.checked ? "disabled" : ""}>Hint</button>${q.checked ? `<button class="btn sec" data-action="next">${q.step < r.route.length - 1 ? "Volgende stap" : r.index === r.sentences.length - 1 ? "Bekijk resultaat" : "Volgende opgave"}</button>` : ""}</div></div><div class="viewer-card" aria-label="Interactieve zin">${Object.entries(
    ex,
  )
    .map(([k, ids]) =>
      selectBox(
        s,
        k,
        target === "og"
          ? k === "onderwerp"
            ? "Onderwerp"
            : "Werkwoordelijk gezegde"
          : label,
        q.selections[k] || [],
        ids,
        q.checked,
      ),
    )
    .join(
      "",
    )}<details class="report-box"><summary>Zin klopt niet?</summary><p>Je melding blijft in deze browser en wordt niet automatisch naar de beheerder gestuurd. Je score en hulpstand veranderen niet. Schrijf geen namen of andere persoonsgegevens.</p><label>Wat klopt er niet?<select data-report-type>${Object.entries(
    reportTypes,
  )
    .map(
      ([id, text]) =>
        `<option value="${id}" ${id === "logic" ? "selected" : ""}>${esc(text)}</option>`,
    )
    .join(
      "",
    )}</select></label><label>Opmerking (mag leeg blijven)<textarea data-report-note maxlength="300" rows="2"></textarea></label><button class="btn sec" data-action="report" data-sentence="${s.id}">Melden en andere zin</button></details><div class="fb ${q.feedback?.type || ""}" role="status" aria-live="polite">${q.feedback?.html || ""}</div></div></div></section>`;
}
function summary(r) {
  const correct = r.results.filter((x) => x.correct).length,
    clean = r.results.filter((x) => x.clean).length;
  return `<section class="card"><h2>Reeks afgerond</h2><p>${correct} van ${r.sentences.length} eindantwoorden goed.</p>${r.mode === "oefen" ? `<div class="fb ${clean >= 8 ? "good" : "info"}"><b>${clean >= 8 ? "Onderdeel gehaald in deze ronde." : "Oefen dit onderdeel nog een keer."}</b> ${clean} van 10 opgaven volledig foutloos en zonder opgevraagde hint; voor gehaald zijn er 8 nodig.</div>` : "<p>Dit is een oefenteller, geen beheersingsdiagnose.</p>"}<ol class="summary-list">${r.results.map((x, i) => `<li>${x.correct ? "✓" : "✗"} ${esc(production.sentences.find(s=>s.id===r.sentences[i].id) ? production.sentences.find(s=>s.id===r.sentences[i].id).text : "Deze zin is niet meer beschikbaar.")}${r.mode === "oefen" && !x.clean ? " — met fout of extra hulp" : ""}</li>`).join("")}</ol><button class="btn" data-action="start">Nieuwe reeks</button></section>`;
}
const lessonTopics = [...topics, ...Object.entries(extensionTheory).map(([id,t])=>({id,name:t.name,kind:"uitbreiding"}))];
const lesson = id => theory[id] || extensionTheory[id];
const markedExample = text => text.split(/(\[\[.*?\]\])/g).map(x=>x.startsWith("[[")?`<mark>${esc(x.slice(2,-2))}</mark>`:esc(x)).join("");
function renderTheory() {
 const u=state.uitleg, t=lesson(u.topic), title=lessonTopics.find(x=>x.id===u.topic);
 const feedback=u.controlChoice===undefined?null:checkControl(t,u.controlChoice);
 return `<section class="card"><h2>Uitleg</h2><label>Grammaticaonderwerp<select id="theory-topic">${opts(lessonTopics.map(t=>[t.id,t.name]),u.topic)}</select></label><p class="tag">${title.kind==='uitbreiding'?'Uitbreidingsmodule':title.kind==='woordsoort'?'Woordsoort — benoem losse woorden':'Zinsdeel — benoem woordgroepen'}</p><h2>${esc(title.name)}</h2><p>${esc(t.definition)}</p><h3>Herkennen en aanpakken</h3><ol>${t.strategy.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><section class="walk"><h3>Stap voor stap</h3><p>Stap ${u.step+1} van ${t.strategy.length}</p><p>${esc(t.strategy[u.step])}</p><div class="actions"><button class="btn sec" data-walk="-1" ${u.step===0?'disabled':''}>Vorige</button><button class="btn sec" data-walk="1" ${u.step===t.strategy.length-1?'disabled':''}>Volgende</button></div></section><h3>Voorbeelden</h3><p>De gemarkeerde delen laten het onderwerp van deze uitleg zien.</p><ul>${t.markedExamples.map(x=>`<li>${markedExample(x)}</li>`).join('')}</ul>${theory[u.topic]?`<h3>Zelf bekijken</h3><p>Bekijk de woorden en zinsdelen in dit vaste voorbeeld.</p><div class="example-line">${theorySentence.tokens.map(x=>`<span class="${u.revealed&&Object.values(answer(theorySentence,u.topic)).flat().includes(x.id)?'marked':''}">${esc(x.text)}</span>`).join(' ')}</div><button class="btn sec" id="reveal" aria-pressed="${u.revealed}">${u.revealed?'Verberg onderdelen':'Maak onderdelen zichtbaar'}</button>${u.revealed?`<p>${Object.entries(answer(theorySentence,u.topic)).map(([key,ids])=>`${esc(key==='woorden'?name(u.topic):key)}: <b>${esc(words(theorySentence,ids))}</b>`).join('<br>')}</p>`:''}`:''}<h3>Veelgemaakte fouten</h3><p>${esc(t.mistakes)}</p><h3>Let ook hierop</h3><p>${esc(t.exceptions)}</p><h3>Controleer jezelf</h3><p>${esc(t.control.question)}</p><div class="actions">${t.control.options.map((x,i)=>`<button class="btn sec" data-control="${i}" aria-pressed="${u.controlChoice===i}">${esc(x)}</button>`).join('')}</div><div class="fb ${feedback?(feedback.correct?'good':'bad'):''}" role="status" aria-live="polite">${feedback?`<b>${feedback.correct?'✓ Goed.':'✗ Probeer opnieuw.'}</b> ${esc(feedback.feedback)}`:''}</div></section>`;
}

function refreshPending(r) {
  if (!r || r.index >= r.sentences.length) return;
  r.quality = state.quality;
  // Afgeronde vragen blijven staan. De huidige beantwoorde vraag blijft tot Volgende.
  const current = new Map(production.sentences.map(s=>[s.id,s]));
  const active=current.get(r.sentences[r.index].id);
  if (r.question?.checked && active && admitted(active,"experimental")) r.sentences[r.index]=structuredClone(active);
  const from = r.index + (r.question?.checked && active && admitted(active,"experimental") ? 1 : 0);
  for (let i=from;i<r.sentences.length;i++) {
    const fresh=current.get(r.sentences[i].id);
    if (fresh && admitted(fresh,state.quality,r.topic)) { r.sentences[i]=structuredClone(fresh); continue; }
    try {
      const replacement=selectSentences(production,{topic:r.topic,level:r.level,count:1,quality:state.quality,
        seed:r.seed+i,exclude:[...r.sentences.map(s=>s.id),...reports.reports.map(m=>m.sentenceId)],history:state.history})[0];
      r.sentences[i]=replacement;
      if(i===r.index) initQuestion(r);
    } catch(e) { r.waitingReplacement=e.message; return; }
  }
  if (!r.question?.checked) {
    const target=r.route?.[r.question?.step || 0];
    if(!target || !admitted(r.sentences[r.index],r.quality,target==="subject"?"og":target)) {
      const previous=r.question, completed=new Set((r.route||[]).slice(0,previous?.step||0));
      initQuestion(r);
      r.route=r.route.filter(t=>!completed.has(t)||t===r.topic);
      if(previous){r.question.failed=previous.failed;r.question.hinted=previous.hinted;r.question.stepResults=previous.stepResults||[];}
    }
  }
  r.waitingReplacement=null;
}
function render() {
  for (const mode of ["vrij", "oefen"]) {
    const r = state[mode].round;
    if (
      r &&
      r.index < r.sentences.length &&
      !r.waitingReplacement &&
      reports.reports.some((m) => m.sentenceId === r.sentences[r.index].id)
    ) {
      try {
        replaceReported(
          production,
          r,
          reports.reports.map((m) => m.sentenceId),
          state.history,
        );
        initQuestion(r);
      } catch (e) {
        r.waitingReplacement = e.message;
      }
    }
  }
  for (const b of document.querySelectorAll("[data-tab]")) {
    const active = b.dataset.tab === state.tab;
    b.setAttribute("aria-selected", active);
    b.tabIndex = active ? 0 : -1;
  }
  $("#panels").innerHTML = ["oefen", "vrij", "uitleg"]
    .map(
      (m) =>
        `<div id="panel-${m}" role="tabpanel" aria-labelledby="tab-${m}" ${state.tab !== m ? "hidden" : ""}>${m === "uitleg" ? renderTheory() : settings(m) + question(m)}</div>`,
    )
    .join("");
  persist();
}
function start(mode) {
  const s = state[mode].settings;
  const seed = Date.now() >>> 0;
  let sentences;
  try {
    sentences = selectSentences(production, {
      seed,
      quality: state.quality,
      level: s.level,
      topic: s.topic,
      count: mode === "oefen" ? 10 : Number(s.count),
      exclude: reports.reports.map((r) => r.sentenceId),
      history: state.history,
    });
  } catch (e) {
    state[mode].notice = e.message;
    render();
    return;
  }
  const r = {
    mode,
    quality: state.quality,
    topic: s.topic,
    level: s.level,
    seed,
    sentences,
    index: 0,
    support: 0,
    streak: 0,
    results: [],
    waitingReplacement: null,
  };
  state[mode].notice = "";
  state.history = [
    ...state.history,
    ...sentences.map((s) => ({ id: s.id, fingerprint: s.fingerprint })),
  ].slice(-150);
  state[mode].paused = null;
  state[mode].round = r;
  initQuestion(r);
  render();
}
function explanation(s, target) {
  const c = s.clauses.find((x) => x.id === s.targetClause),
    sub = words(s, s.answers.og.onderwerp),
    wg = words(s, s.answers.wg.woorden);
  if (target === "pv")
    return "Dit is het werkwoord dat verandert bij de tijdproef. De andere werkwoordsvormen veranderen daarbij niet.";
  if (target === "wg")
    return `Deze werkwoordsvormen drukken samen de handeling uit: ${wg}. De persoonsvorm hoort erbij.`;
  if (target === "subject" || target === "og")
    return `De persoonsvorm hoort bij het onderwerp ${sub}. Het werkwoordelijk gezegde is ${wg}.`;
  if (target === "lv")
    return s.answers.lv.woorden.length
      ? `Bij “${wg}” is “${words(s, s.answers.lv.woorden)}” het lijdend voorwerp.`
      : "De hoofdzin bevat hier geen lijdend voorwerp: het gebruikte werkwoord heeft in deze zin geen lijdend voorwerp.";
  if (target === "mv")
    return s.answers.mv.woorden.length
      ? `De ontvanger is ${words(s, s.answers.mv.woorden)}; wat ontvangen wordt, is ${words(s, s.answers.lv.woorden)}.`
      : "Deze hoofdzin bevat geen meewerkend voorwerp. Niet iedere persoon is een ontvanger bij het werkwoord.";
  return {
    zn: "Deze woorden noemen personen of dingen. De lidwoorden en kenmerken horen niet bij deze woordsoort.",
    lw: "Deze woorden horen als bepaald of onbepaald lidwoord bij een zelfstandig naamwoord.",
    bn: "Deze woorden noemen een kenmerk van een zelfstandig naamwoord.",
    vn: "Deze woorden verwijzen naar een persoon of geven bezit aan.",
  }[target];
}
function action(a, button) {
  const mode = state.tab;
  if (!["vrij", "oefen"].includes(mode)) return;
  if (a === "start") return start(mode);
  if (a === "resume") {
    state[mode].round = state[mode].paused;
    state[mode].paused = null;
    refreshPending(state[mode].round);
    render();
    return;
  }
  const r = state[mode].round;
  if (!r || r.index >= r.sentences.length) return;
  if (r.waitingReplacement && a !== "stop") return;
  const q = r.question,
    s = r.sentences[r.index],
    target = r.route[q.step];
  if (a === "report") {
    // De knop draagt het oude ID: een tweede klik op een losgeraakte knop
    // kan nooit per ongeluk de vervangende zin melden.
    if (button.dataset.sentence !== s.id) return;
    button.disabled = true;
    try {
      const type = $(`#panel-${mode} [data-report-type]`).value;
      const note = $(`#panel-${mode} [data-report-note]`).value;
      reports.add(s, type, note);
      replaceReported(
        production,
        r,
        reports.reports.map((m) => m.sentenceId),
        state.history,
      );
      state.history = [
        ...state.history,
        {
          id: r.sentences[r.index].id,
          fingerprint: r.sentences[r.index].fingerprint,
        },
      ].slice(-150);
      initQuestion(r);
      state[mode].notice = reports.durable
        ? "Melding lokaal bewaard. Exporteer meldingen om ze met de beheerder te delen."
        : "Opslag is niet beschikbaar. Exporteer je melding vóór je deze pagina sluit.";
    } catch (e) {
      r.waitingReplacement = e.message;
    }
    render();
    return;
  }
  if (a === "stop") {
    state[mode].paused = r;
    state[mode].round = null;
    render();
    return;
  }
  if (a === "hint" && !q.checked) {
    q.hinted = true;
    q.feedback = {
      type: "hint",
      html: `<b>Aanwijzing</b> ${esc(theory[target === "subject" ? "og" : target].hint)}`,
    };
  }
  if (a === "check" && !q.checked) {
    const ex = expected(s, target),
      result = check(ex, q.selections);
    q.checked = true;
    q.failed ||= !result.correct;
    q.stepResults.push(result.correct);
    const missing = Object.values(result.details).reduce(
        (n, x) => n + x.missing.length,
        0,
      ),
      extra = Object.values(result.details).reduce(
        (n, x) => n + x.extra.length,
        0,
      );
    q.feedback = {
      type: result.correct ? "good" : "bad",
      html: `<b>${result.correct ? "Goed!" : "Nog niet goed."}</b> ${!result.correct ? `${missing ? `Je mist ${missing} ${missing === 1 ? "woord" : "woorden"}. ` : ""}${extra ? `Je koos ${extra} ${extra === 1 ? "woord" : "woorden"} te veel. ` : ""}` : ""}${Object.entries(
        ex,
      )
        .map(
          ([k, v]) =>
            `${target === "og" ? esc(k) : esc(target === "subject" ? "Onderwerp" : name(target))}: <b>${esc(words(s, v))}</b>.`,
        )
        .join(
          " ",
        )} ${esc(explanation(s, target))} ${esc(theory[target === "subject" ? "og" : target].hint)} ${
        target === "vn"
          ? s.tokens
              .filter((t) => ex.woorden.includes(t.id))
              .map((t) => `${esc(t.text)}: ${esc(t.subtype)}`)
              .join("; ")
          : ""
      } Ga verder of lees de oplossingsstrategie in Uitleg.`,
    };
  }
  if (a === "next" && q.checked) {
    if (q.step < r.route.length - 1) {
      q.step++;
      q.checked = false;
      q.selections = {};
      q.feedback = null;
    } else {
      const clean = !q.failed && !q.hinted;
      r.results.push({ correct: q.stepResults.at(-1), clean });
      if (mode === "oefen") adapt(r, clean);
      r.index++;
      if (r.index < r.sentences.length) initQuestion(r);
      else if (mode === "oefen" && r.results.filter((x) => x.clean).length >= 8)
        state.progress[`${r.topic}:${r.level}`] = true;
    }
  }
  if (a === "next") refreshPending(r);
  render();
  const focusTarget =
    a === "check"
      ? '[data-action="next"]'
      : a === "hint"
        ? '[data-action="check"]'
        : "h2";
  const el = $("#panel-" + mode + " " + focusTarget);
  if (el) {
    if (el.tagName === "H2") el.tabIndex = -1;
    el.focus();
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.tab) {
    state.tab = b.dataset.tab;
    render();
    return;
  }
  if (b.dataset.token) {
    const r = state[state.tab].round,
      q = r.question;
    if (q.checked) return;
    const k = b.dataset.key,
      ids = (q.selections[k] ||= []);
    const i = ids.indexOf(b.dataset.token);
    if (i < 0) ids.push(b.dataset.token);
    else ids.splice(i, 1);
    b.setAttribute("aria-pressed", ids.includes(b.dataset.token));
    $(`#panel-${state.tab} [data-selection="${k}"]`).textContent = words(
      r.sentences[r.index],
      ids,
    );
    persist();
    return;
  }
  if (b.dataset.action) {
    action(b.dataset.action, b);
    return;
  }
  if (b.id === "export-reports") {
    const blob = new Blob([reports.export()], { type: "application/json" });
    const url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = "grammaticalab-meldingen.json";
    a.click();
    URL.revokeObjectURL(url);
    return;
  }
  if (b.id === "clear-reports") {
    reports.clear();
    $("#report-status").textContent = "Lokale meldingen gewist.";
    return;
  }
  if (b.hasAttribute("data-control")) {
    state.uitleg.controlChoice=Number(b.dataset.control); render(); return;
  }
  if (b.id === "reveal") {
    state.uitleg.revealed = !state.uitleg.revealed;
    render();
  }
  if (b.dataset.walk) {
    state.uitleg.step += Number(b.dataset.walk);
    render();
  }
  if (b.id === "wissen") {
    state = defaults();
    render();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.hasAttribute("data-quality")) {
    if (!Object.hasOwn(qualityLevels,e.target.value)) return;
    state.quality=e.target.value;
    state.qualityExplicit=true;
    for(const mode of ["vrij","oefen"]) {state[mode].notice="";for(const key of ["round","paused"]) refreshPending(state[mode][key]);}
    render(); return;
  }
  if (e.target.dataset.setting) {
    const k = e.target.dataset.setting;
    state[state.tab].settings[k] =
      k === "count" ? Number(e.target.value) : e.target.value;
    state[state.tab].notice="";
    render();
  }
  if (e.target.id === "theory-topic") {
    state.uitleg = { topic: e.target.value, revealed: false, step: 0 };
    render();
  }
});
$("nav.tabs").addEventListener("keydown", (e) => {
  const bs = [...document.querySelectorAll("[data-tab]")],
    i = bs.indexOf(e.target);
  let n;
  if (e.key === "ArrowRight") n = (i + 1) % 3;
  if (e.key === "ArrowLeft") n = (i + 2) % 3;
  if (e.key === "Home") n = 0;
  if (e.key === "End") n = 2;
  if (n !== undefined) {
    e.preventDefault();
    bs[n].click();
    bs[n].focus();
  }
});
render();
