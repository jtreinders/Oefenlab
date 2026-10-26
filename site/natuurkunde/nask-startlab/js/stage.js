import { $, $$, btn, player, feedback } from "./core.js";
import { renderSVG } from "./view2d.js";
import { toonAfbeelding } from "../../../afbeeldingen/bibliotheek.js";
import { SHAPE_DESCRIPTIONS } from './data.js';
export function stage(
  host,
  initial,
  { animate = false, onPick = () => {}, title = "Bekijk en onderzoek" } = {},
) {
  let state = { ...initial },
    view = null,
    mode = "2d",
    generation = 0,
    dead = false;
  const can3D = (s) =>
    ["material", "burner", "collection", "bench"].includes(s.kind) ||
    (s.kind === "change" &&
      ["bevriezen", "smelten", "verdampen"].includes(s.change)) ||
    (s.kind === "instrument" && s.instrument === "maatcilinder");
  host.dataset.mode = "2d";
  host.classList.toggle('stage13',!!state.practicum13);
  host.innerHTML = `<div class="stage-head"><strong>${title}</strong><div class="stage-tools"><div class="ol-seg" data-modes aria-label="Weergave" ${can3D(state) ? "" : "hidden"}>${btn("2D", 'data-mode="2d" aria-pressed="true"')}${btn("3D", 'data-mode="3d" aria-pressed="false"')}</div><div class="playback"></div></div></div><div class="scene" tabindex="0" aria-label="Interactief beeld. Gebruik de knoppen om te bedienen."></div><div class="ol-row camera" hidden>${btn("↶", 'data-camera="left" aria-label="Draai linksom"')}${btn("↷", 'data-camera="right" aria-label="Draai rechtsom"')}${btn("+", 'data-camera="in" aria-label="Zoom in"')}${btn("−", 'data-camera="out" aria-label="Zoom uit"')}${btn("Beginstand", 'data-camera="home"')}</div><p class="controls-note" data-camera-note hidden>Sleep om te draaien, of gebruik de draaiknoppen. Met focus op het beeld: pijlen, +, − en Home. De lijst naast het beeld bedient dezelfde objecten.</p><div class="stage-status" aria-live="polite"></div>`;
  const scene = $(".scene", host),
    status = $(".stage-status", host);
  const illustratie = document.createElement("div");
  illustratie.className = "ol-afbeelding-host";
  illustratie.hidden = true;
  host.append(illustratie);
  let afbeeldingSleutel = "";
  function herkenningsbeeld() {
    if(state.practicum13 && state.kind==='material')scene.before(illustratie);
    const onderwerp = state.kind === "material"
      ? ({ reageerbuis: "reageerbuis", knijper: "knijper" }[state.material] || state.material)
      : null;
    const sleutel = JSON.stringify([onderwerp, !!state.hideName, !!state.practicum13, state.imageId13]);
    if (sleutel === afbeeldingSleutel) return;
    afbeeldingSleutel = sleutel;
    toonAfbeelding(illustratie, state.practicum13 ? {id:state.imageId13 || "geen-herkenningsbeeld"} : onderwerp
      ? { onderwerp, categorie: "labmateriaal" }
      : { id: "geen-herkenningsbeeld" }, { anoniem: !!state.hideName });
  }
  function draw() {
    if (dead) return;
    if(state.practicum13)scene.setAttribute('aria-label',state.kind==='material'&&state.hideName?`Vorm: ${SHAPE_DESCRIPTIONS[state.material]}. Gebruik de naamkeuze naast het model.`:'Interactief beeld. Gebruik de knoppen om te bedienen.');
    herkenningsbeeld();
    if (mode === "3d") view?.update(state);
    else scene.innerHTML = renderSVG(state);
  }
  async function setMode(next) {
    if (next === "3d" && !can3D(state)) return;
    host.dataset.mode = next;
    const gen = ++generation;
    view?.destroy();
    view = null;
    mode = next;
    $$("[data-mode]", host).forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.mode === mode)),
    );
    $(".camera", host).hidden = next !== "3d";
    $("[data-camera-note]", host).hidden = next !== "3d";
    if (next === "2d") {
      status.textContent = "";
      draw();
      return;
    }
    scene.innerHTML = "";
    status.textContent = "3D laden…";
    try {
      const { create3D } = await import("./view3d.js");
      if (dead || gen !== generation) return;
      view = create3D(scene, state, onPick, () => fallback());
      status.textContent =
        "3D gereed. De instellingen blijven gelijk in 2D en 3D.";
    } catch {
      if (!dead && gen === generation) fallback();
    }
  }
  function fallback() {
    setMode("2d");
    feedback(
      status,
      "hint",
      "3D is niet beschikbaar. In 2D kun je alle leerstof en opdrachten gebruiken.",
    );
  }
  $$("[data-mode]", host).forEach(
    (b) => (b.onclick = () => setMode(b.dataset.mode)),
  );
  $$("[data-camera]", host).forEach(
    (b) => (b.onclick = () => view?.move(b.dataset.camera)),
  );
  scene.addEventListener("click", (e) => {
    const target = e.target.closest("[data-pick]");
    if (target) onPick(target.dataset.pick);
  });
  scene.addEventListener("keydown", (e) => {
    const target = e.target.closest("[data-pick]");
    if (target && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      onPick(target.dataset.pick);
      return;
    }
    const key = {
      ArrowLeft: "left",
      ArrowRight: "right",
      ArrowUp: "in",
      ArrowDown: "out",
      "+": "in",
      "-": "out",
      Home: "home",
    }[e.key];
    if (key && mode === "3d") {
      e.preventDefault();
      view?.move(key);
    }
  });
  const playback = $(".playback", host);
  let clock;
  if (animate)
    clock = player(playback, (p) => {
      state.progress = p;
      draw();
    });
  else playback.remove();
  draw();
  return {
    update(patch) {
      state = { ...state, ...patch };
      host.classList.toggle('stage13',!!state.practicum13);
      $("[data-modes]", host).hidden = !can3D(state);
      if (!can3D(state) && mode === "3d") setMode("2d");
      else draw();
    },
    setMode,
    clock,
    get mode() {
      return mode;
    },
    get state() {
      return state;
    },
    destroy() {
      dead = true;
      toonAfbeelding(illustratie, { id: "geen-herkenningsbeeld" });
      generation++;
      clock?.destroy();
      view?.destroy();
    },
  };
}
