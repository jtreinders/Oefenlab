// Snelle DOM-simulatie, zonder browser. Zie README.md voor de optionele testdependency.
const { parseHTML } = await import(
  process.env.GRAMMATICALAB_DOM_MODULE || "linkedom"
);
import { readFileSync } from "node:fs";
const appRoot = new URL(
  "../../../site/nederlands/grammaticalab/",
  import.meta.url,
);
import assert from "node:assert/strict";
import {topics} from "../../../site/nederlands/grammaticalab/catalog.mjs";
import {extensionTheory} from "../../../site/nederlands/grammaticalab/theory-modules.mjs";
import { answer, generate, patterns } from "../../../site/nederlands/grammaticalab/engine.mjs";
// Synthetische goedkeuringen bestaan uitsluitend in het testproces, nooit
// in de opgeleverde productiebank of kandidatenbestanden.
import production from "../../../site/nederlands/grammaticalab/production.mjs";
import {
  emptyBank,
  makeRecord,
  runValidation,
  transition,
  exportProduction,
  timestamp,
} from "../bank/model.mjs";
// Directe, deterministische testfixtures: geen volumegeneratie met spreidingsquotum.
const fixture = emptyBank(), unique=new Set();
for(const p of patterns) for(let i=0;i<40;i++) {
  const sentence=generate({seed:700000+i*patterns.length+Number(p.id.slice(1)),patternId:p.id});
  if(unique.has(sentence.text))continue;
  unique.add(sentence.text);
  const record=makeRecord(sentence);runValidation(record,timestamp);
  assert(record.checks.passed);fixture.records.push(record);
}
for (const r of fixture.records)
  transition(r, "approved", {
    actor: "DOM-testfixture",
    basis: "uitsluitend synthetisch testbesluit",
    at: timestamp,
    reviewedTopics: Object.keys(r.checks.supported).filter(
      (t) => r.checks.supported[t],
    ),
  });
production.sentences = exportProduction(fixture).sentences;
let memory = null;
const localData = new Map();
async function boot(suffix, { blocked = false } = {}) {
  const { window } = parseHTML(
    readFileSync(new URL("index.html", appRoot), "utf8"),
  );
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.location = { search: "" };
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: {
      getItem(k) {
        if (blocked) throw Error("blocked");
        return k === "grammaticalab-sessie-v1" ? memory : localData.get(k);
      },
      setItem(k, v) {
        if (blocked) throw Error("blocked");
        if (k === "grammaticalab-sessie-v1") memory = v;
        else localData.set(k, v);
      },
    },
  });
  await import(new URL("app.mjs?" + suffix, appRoot).href);
  return window;
}
let win = await boot("initial");
const state = () => JSON.parse(memory),
  panel = () =>
    document.querySelector(
      "#panel-" +
        document.querySelector('[data-tab][aria-selected="true"]').dataset.tab,
    );
const click = (sel) => {
  const b = typeof sel === "string" ? panel().querySelector(sel) : sel;
  assert(b, "Bediening ontbreekt: " + sel);
  b.click();
};
function set(k, v) {
  const e = panel().querySelector(`[data-setting="${k}"]`); // linkedom select heeft alleen een getter: gebruik de option-selectie.
  for (const o of e.querySelectorAll("option")) {
    o.removeAttribute("selected");
    if (o.value === String(v)) o.setAttribute("selected", "");
  }
  e.dispatchEvent(new win.Event("change", { bubbles: true }));
}
function tab(t) {
  document.querySelector("#tab-" + t).click();
}
function solve() {
  const r = state()[state().tab].round,
    q = r.question,
    s = r.sentences[r.index],
    target = r.route[q.step];
  const ex =
    target === "subject"
      ? { woorden: s.clauses.find((c) => c.id === s.targetClause).subject }
      : answer(s, target);
  for (const [key, ids] of Object.entries(ex))
    for (const id of ids) click(`[data-token="${id}"][data-key="${key}"]`);
  click('[data-action="check"]');
  assert.equal(state()[state().tab].round.question.feedback.type, "good");
  click('[data-action="next"]');
}
assert.equal(state().tab, "vrij");
for (const id of ["vrij", "oefen"])
  assert.equal(
    document.querySelector(`#panel-${id} [data-setting="topic"]`).options
      .length,
    9,
  );
assert.equal(document.querySelector("#theory-topic").options.length, topics.length + Object.keys(extensionTheory).length);
set("topic", "og");
set("level", "3F");
set("count", 5);
click('[data-action="start"]');
click("[data-token]");
const selected = state().vrij.round.question.selections;
tab("uitleg");
click("#reveal");
tab("oefen");
tab("vrij");
assert.deepEqual(state().vrij.round.question.selections, selected);
// Fase 6: alle uitlegmodules renderen; fout, goed en tabwissel bewaren controlefeedback.
for (const topic of [...topics.map(t=>t.id), ...Object.keys(extensionTheory)]) {
  tab("uitleg");
  const e=panel().querySelector("#theory-topic");
  for(const o of e.options) {o.removeAttribute("selected");if(o.value===topic)o.setAttribute("selected","");}
  e.dispatchEvent(new win.Event("change",{bubbles:true}));
  assert(panel().querySelectorAll("mark").length>=2);
  click('[data-control="1"]');
  assert(panel().querySelector('.fb.bad').textContent.includes('Probeer opnieuw'));
  click('[data-control="0"]');
  assert(panel().querySelector('.fb.good').textContent.includes('Goed'));
  tab("vrij");tab("uitleg");
  assert.equal(state().uitleg.controlChoice,0);
}
tab("vrij");
// Bronopdracht: 27 uitlegcellen, native voorbeeldbediening en opgeslagen niveaukeuze.
function chooseTheory(id,value) {
 const e=panel().querySelector('#'+id);assert(e);
 for(const o of e.options){o.removeAttribute('selected');if(o.value===value)o.setAttribute('selected','');}
 e.dispatchEvent(new win.Event('change',{bubbles:true}));
}
for(const topic of topics.map(t=>t.id))for(const level of ['1F','2F','3F']){
 tab('uitleg');chooseTheory('theory-topic',topic);chooseTheory('theory-level',level);
 assert.equal(state().uitleg.level,level);
 const example=panel().querySelector('[data-lesson-example]');assert(example&&example.querySelector('summary'));
 example.open=true;example.dispatchEvent(new win.Event('toggle',{bubbles:true}));
 click('[data-control="1"]');assert(panel().querySelector('.fb.bad'));
 click('[data-control="0"]');assert(panel().querySelector('.fb.good'));
 tab('vrij');tab('uitleg');assert(panel().querySelector('[data-lesson-example]').hasAttribute('open'));
 assert.equal(state().uitleg.controlChoice,0);
}
chooseTheory('theory-topic','pv');chooseTheory('theory-level','2F');
click('[data-control="1"]');chooseTheory('theory-level','3F');chooseTheory('theory-level','2F');
assert.equal(state().uitleg.controlChoice,1);
tab('vrij');
// Deselectie en twee aparte selecties, inclusief niet-aaneengesloten werkwoorden.
click("[data-token]");
for (let i = 0; i < 5; i++) solve();
assert.equal(state().vrij.round.results.length, 5);
assert(!panel().textContent.includes("Onderdeel gehaald"));
tab("oefen");
set("topic", "lv");
set("level", "3F");
click('[data-action="start"]');
const route = state().oefen.round.route;
assert.deepEqual(route, ["pv", "subject", "wg", "lv"]);
// Fout op een tussenstap blijft meetellen, ook bij een goed eindantwoord.
click('[data-action="check"]');
assert.equal(state().oefen.round.question.failed, true);
click('[data-action="next"]');
while (state().oefen.round.index < 10) solve();
assert.equal(state().oefen.round.results.filter((x) => x.clean).length, 9);
assert.equal(state().progress["lv:3F"], true);
set("topic", "mv");
click('[data-action="start"]');
click('[data-action="hint"]');
const snapshot = state().oefen.round;
tab("vrij");
tab("oefen");
assert.deepEqual(state().oefen.round, snapshot);
click('[data-action="stop"]');
assert.equal(state().oefen.round, null);
click('[data-action="resume"]');
assert.deepEqual(state().oefen.round, snapshot);
win = await boot("reload");
assert.deepEqual(state().oefen.round, snapshot);
// Alle 27 onderwerp/niveaucombinaties door de echte controller laten lopen.
for (const topic of ["wg", "zn", "lw", "bn", "vn", "og", "pv", "lv", "mv"])
  for (const level of ["1F", "2F", "3F"]) {
    tab("vrij");
    set("topic", topic);
    set("level", level);
    set("count", 5);
    click('[data-action="start"]');
    solve();
    tab("uitleg");
    const e = panel().querySelector("#theory-topic");
    for (const o of e.options) {
      o.removeAttribute("selected");
      if (o.value === topic) o.setAttribute("selected", "");
    }
    e.dispatchEvent(new win.Event("change", { bubbles: true }));
    click("#reveal");
    tab("oefen");
    set("topic", topic);
    set("level", level);
    click('[data-action="start"]');
    while (state().oefen.round.index === 0) solve();
  }
// Melden na een fout op een tussenstap moet de fout van deze vervallen
// opgave verwijderen, terwijl eerder behaalde resultaten en hulp gelijk blijven.
tab("oefen");
set("topic", "wg");
set("level", "2F");
click('[data-action="start"]');
click('[data-action="check"]');
const beforeReport = state().oefen.round,
  reportButton = panel().querySelector('[data-action="report"]');
for(const o of panel().querySelector("[data-report-type]").querySelectorAll("option")) {
  o.removeAttribute("selected");if(o.value==="safety")o.setAttribute("selected","");
}
panel().querySelector("[data-report-note]").value = "test";
click(reportButton);
const afterReport = state().oefen.round;
assert.notEqual(
  afterReport.sentences[0].id,
  beforeReport.sentences[0].id,
  afterReport.waitingReplacement,
);
for (const k of ["results", "support", "streak", "index"])
  assert.deepEqual(afterReport[k], beforeReport[k]);
assert.equal(afterReport.question.failed, false);
assert.equal(afterReport.question.hinted, false);
assert.equal(
  JSON.parse(localData.get("grammaticalab-meldingen-v1")).reports.length,
  1,
);
reportButton.click(); // Losgeraakte knop / herhaald klikken.
assert.equal(
  JSON.parse(localData.get("grammaticalab-meldingen-v1")).reports.length,
  1,
);
const current = state().oefen.round;
win = await boot("report-reload");
assert.deepEqual(state().oefen.round, current);
// Echte exportknop: bestand bevat het gemelde stabiele ID.
let exported;
const originalURL = URL.createObjectURL;
URL.createObjectURL = (blob) => {
  exported = blob;
  return "blob:test";
};
document.querySelector("#export-reports").click();
URL.createObjectURL = originalURL;
assert.equal(
  JSON.parse(await exported.text()).reports[0].sentenceId,
  beforeReport.sentences[0].id,
);
// Kwaliteitswisseling geldt voor beide werkvormen, bewaart resultaten en valt nooit terug.
function chooseQuality(value) {
  const select=panel().querySelector("[data-quality]");
  for(const o of select.querySelectorAll("option")) {o.removeAttribute("selected");if(o.value===value)o.setAttribute("selected","");}
  select.dispatchEvent(new win.Event("change",{bubbles:true}));
}
const preservedProgress=structuredClone(state().progress), preservedResults=structuredClone(state().oefen.round.results);
production.sentences=production.sentences.map(s=>{const x=structuredClone(s);x.admission.teacherApproved=false;x.admission.aiApproved=false;return x;});
chooseQuality("teacher");
assert.equal(state().quality,"teacher");
assert(state().oefen.round.waitingReplacement);
assert.deepEqual(state().oefen.round.results,preservedResults);
assert.deepEqual(state().progress,preservedProgress);
chooseQuality("experimental");
assert.equal(state().quality,"experimental");
assert(!state().oefen.round.waitingReplacement);
win=await boot("quality-reload");
assert.equal(state().quality,"experimental");
assert.deepEqual(state().progress,preservedProgress);
console.log("Kwaliteitswisseling, weigeren van terugval, voortgang en herladen geslaagd.");
assert.equal(JSON.parse(await exported.text()).reports[0].type,"safety");
win = await boot("blocked", { blocked: true });
tab("vrij");
click('[data-action="start"]');
click("[data-token]");
click('[data-action="check"]');
assert(
  panel().textContent.includes("Nog niet goed") ||
    panel().textContent.includes("Goed!"),
);
console.log(
  "DOM-controle met 27 uitlegcellen en bewaarde voorbeeld-/niveaukeuze zonder browser geslaagd: 27 combinaties, selectie, twee vakken, routes, adaptatie, ronde, tabs, hervatten, herladen en geblokkeerde opslag.",
);

// Lege echte productie: geen kandidatenfallback; bestaande voortgang behouden.
const finalSnapshot = state();
production.sentences.length = 0;
win = await boot("empty-bank");
tab("vrij");
click('[data-action="start"]');
assert(panel().textContent.includes("onvoldoende toegelaten"));
assert(state().vrij.round.waitingReplacement);
assert.deepEqual(state().progress, finalSnapshot.progress);
assert(state().vrij.round.results);
console.log(
  "Meldknop, export, herladen, scorebehoud en lege productiebank geslaagd.",
);
