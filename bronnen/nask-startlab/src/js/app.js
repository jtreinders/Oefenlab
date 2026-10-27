import { $, $$, btn, load, save } from "./core.js";
import { MODULES, LEARNING_GOALS, ACTIVITIES } from "./learning-goals.js";
import { exercise } from "./oefenen.js";
import { explanation } from "./uitleg.js";
import { veranderlab } from "./veranderlab.js";
import { onderzoekslab } from "./onderzoekslab.js";
import { practicum } from "./practicum.js";
import { meten } from "./meten.js";
import { hoofdkeuzes } from "../../../gedeeld/hoofdkeuze.js";
let tab = load("tab", "uitleg"),
  module = load("module", "A"),
  active = null,
  activity = null,
  goal = null;
if (!["oefen", "vrij", "uitleg"].includes(tab)) tab = "uitleg";
if (!MODULES[module] || (module === "E" && tab !== "oefen")) module = "A";
const exerciseStates = new Map();
let renderedTab, renderedModule;
// On first entry use the current module; later return to the last exercise module.
let exerciseModule = tab === "oefen" ? module : null;
const tabs = [
  ["oefen", "Oefenen"],
  ["vrij", "Vrij proberen"],
  ["uitleg", "Uitleg"],
];
$("#tabs").innerHTML = tabs
  .map(
    ([id, title]) =>
      `<button class="ol-tab" type="button" role="tab" id="tab-${id}" data-tab="${id}" aria-controls="content">${title}</button>`,
  )
  .join("");
function navigation() {
  const progress = load("progress", {});
  $$("[data-tab]").forEach((b) => {
    b.setAttribute("aria-selected", String(b.dataset.tab === tab));
    b.tabIndex = b.dataset.tab === tab ? 0 : -1;
  });
  $("#content").setAttribute("aria-labelledby", "tab-" + tab);
  $("#modules").innerHTML = Object.entries(MODULES)
    .filter(([m]) => tab === "oefen" || m !== "E")
    .map(
      ([m, title]) =>
        `<button type="button" class="module" data-module="${m}" aria-pressed="${module === m}"><strong>${m}. ${title}</strong><small>${progress[m]?.passed ? ((m==='A'||m==='B'||m==='C')?"✓ Rondescore behaald":"✓ Geslaagd") : progress[m] ? `Beste: ${progress[m].best}/${progress[m].total} zelfstandig` : "Nog geen ronde afgerond"}</small><progress value="${progress[m]?.best || 0}" max="${m === "E" ? 10 : 6}" aria-label="Voortgang ${title}"></progress></button>`,
    )
    .join("");
  $$("[data-module]").forEach(
    (b) =>
      (b.onclick = () => {
        if (module === b.dataset.module) return;
        module = b.dataset.module;
        activity = null;
        goal = null;
        render();
      }),
  );
}
function render() {
  if (renderedTab === "oefen") exerciseStates.set(renderedModule, active.snapshot());
  active?.destroy();
  active = null;
  save("tab", tab);
  save("module", module);
  navigation();
  const content = $("#content");
  content.innerHTML = "";
  renderedTab = tab;
  renderedModule = module;
  if (tab === "oefen") {
    exerciseModule = module;
    active = exercise(content, module, navigation, exerciseStates.get(module));
  }
  else if (tab === "uitleg")
    active = explanation(
      content,
      module,
      (id) => {
        tab = "vrij";
        activity = id;
        render();
      },
      goal,
    );
  else {
    const activities = ACTIVITIES.filter((a) => a.module === module),
      names = Object.fromEntries(
        Object.values(LEARNING_GOALS).map((g) => [g.activity, g.title]),
      );
    if(module==='A')Object.assign(names,{classificeren:'Welke natuur onderzoek je?',materialen:'Van stof naar voorwerp',veranderlab:'NaSk-veranderlab'});
    if(module==='C')Object.assign(names,{practicumbank:'Practicumbank',toepassingen:'Materiaal kiezen',veiligheid:'Veilig handelen',brander:'Brander onderzoeken'});
    if (!activities.some((a) => a.id === activity))
      activity =
        module === "A"
          ? "veranderlab"
          : module === "B"
            ? "onderzoek"
            : module === "C"
              ? "practicumbank"
              : "aflezen";
    content.innerHTML = `<section class="ol-card"><label>Stap 1 – Kies een activiteit<select id="activity-select" data-hoofdkeuze="kaarten" data-keuzelabel="Activiteit kiezen">${activities.map((a) => `<option value="${a.id}" ${a.id === activity ? "selected" : ""}>${names[a.id]}</option>`).join("")}</select></label></section><div id="activity-host" style="margin-top:16px"></div>`;
    $("#activity-select").onchange = (e) => {
      activity = e.target.value;
      render();
    };
    hoofdkeuzes(content);
    const f = { A: veranderlab, B: onderzoekslab, C: practicum, D: meten }[
      module
    ];
    active = f($("#activity-host"), activity);
  }
}
$$("[data-tab]").forEach(
  (b) =>
    (b.onclick = () => {
      if (tab === b.dataset.tab) return;
      tab = b.dataset.tab;
      if (tab === "oefen" && exerciseModule) module = exerciseModule;
      if (module === "E" && tab !== "oefen") module = "A";
      goal = null;
      render();
    }),
);
$("#tabs").addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
  e.preventDefault();
  const i = tabs.findIndex(([t]) => t === tab),
    n =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? 2
          : (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
  $(`[data-tab="${tabs[n][0]}"]`).click();
  $(`[data-tab="${tab}"]`).focus();
});
$("#content").addEventListener("explain-goal", (e) => {
  goal = e.detail;
  module = LEARNING_GOALS[goal].module;
  tab = "uitleg";
  render();
});
// terug.js maakt de enige link naar de startpagina. Verplaats die naar de voettekst.
const moveBack = () => {
  // terug.js zet als titel "Terug naar <vak>" (eerder "Alle onderdelen"); beide worden herkend.
  const link = [...document.querySelectorAll("a")].find(
    (a) =>
      (a.title || "").startsWith("Terug naar ") ||
      a.title === "Alle onderdelen" ||
      a.getAttribute("aria-label") === "Terug naar alle onderdelen",
  );
  if (link) {
    const tekst = link.title || "Alle onderdelen";
    link.removeAttribute("style");
    link.textContent = "← " + tekst;
    link.removeAttribute("aria-label");
    $("#back").append(link);
  }
};
window.addEventListener("load", moveBack, { once: true });
window.addEventListener("pagehide", () => active?.destroy(), { once: true });
render();

