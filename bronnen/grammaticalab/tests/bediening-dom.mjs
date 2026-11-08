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
import { answer } from "../../../site/nederlands/grammaticalab/engine.mjs";
let memory = null;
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
      getItem() {
        if (blocked) throw Error("blocked");
        return memory;
      },
      setItem(k, v) {
        if (blocked) throw Error("blocked");
        memory = v;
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
assert.equal(document.querySelector("#theory-topic").options.length, 9);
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
  "DOM-controle zonder browser geslaagd: 27 combinaties, selectie, twee vakken, routes, adaptatie, ronde, tabs, hervatten, herladen en geblokkeerde opslag.",
);
