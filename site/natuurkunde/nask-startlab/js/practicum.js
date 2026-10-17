import { $, $$, btn, feedback, pick } from "./core.js";
import { MATERIALS, SAFETY, EMERGENCY } from "./data.js";
import { stage } from "./stage.js";
import { toonAfbeelding } from "../../../afbeeldingen/bibliotheek.js";
import { safetyIcon, flameName } from "./view2d.js";
export function practicum(host, activity = "practicumbank") {
  let view;
  host.innerHTML = `<div class="workspace"><section class="ol-card"><h2>${activity === "brander" ? "Brandersimulator" : activity === "veiligheid" ? "Veilig in het practicumlokaal" : "Virtuele practicumbank"}</h2><div class="stack" id="practicum-controls"></div><div class="feedback" id="practicum-feedback" aria-live="polite"></div></section><section class="stage" id="practicum-image"></section></div>`;
  const controls = $("#practicum-controls", host),
    image = $("#practicum-image", host),
    fb = $("#practicum-feedback", host);
  if (activity === "brander") {
    controls.innerHTML = `<p>Gas bepaalt de grootte; lucht bepaalt de vlamsoort. Dit is een model, geen instructie om een echte brander aan te steken.</p><label>Voorspel voordat je de instelling verandert<select id="burner-prediction"><option value="">Kies je voorspelling…</option><option value="gas">Meer gas maakt de vlam groter.</option><option value="air">Meer lucht verandert geel in blauw.</option><option value="wrong">De luchtschijf regelt de gasstroom.</option></select></label>${btn("Voorspelling vastleggen", 'id="burner-unlock"', true)}<fieldset id="burner-settings" disabled><legend>Probeer je voorspelling</legend><label>Gaskraan: <output id="gas-value">50%</output><input id="gas" type="range" min="0" max="100" value="50" step="1"></label><label>Luchtschijf: <output id="air-value">0%</output><input id="air" type="range" min="0" max="100" value="0" step="1"></label></fieldset><label class="ol-check"><input type="checkbox" id="cutaway"> Transparante doorsnede in 3D</label><p class="readout" id="flame-name"></p><p id="flame-use"></p><div class="ol-row">${btn("Nieuwe voorspelling", 'id="burner-lock"')}${btn("Stilstaand beeld: begin", 'id="burner-start"')}${btn("Stilstaand beeld: eind", 'id="burner-end"')}</div><p class="controls-note">Oranje bolletjes/pijlen: gasstroom. Blauwe bolletjes/pijlen: lucht met zuurstof. In de schoorsteen mengen gas en lucht.</p>`;
    view = stage(
      image,
      { kind: "burner", gas: 50, air: 0, progress: 0, cutaway: false },
      { animate: true, title: "Gas, lucht en de vlam" },
    );
    const update = () => {
      const gas = +$("#gas", host).value,
        air = +$("#air", host).value;
      $("#gas-value", host).value = gas + "%";
      $("#air-value", host).value = air + "%";
      $("#flame-name", host).textContent = flameName(gas, air);
      $("#flame-use", host).textContent =
        gas === 0
          ? "Er stroomt geen gas; er is geen vlam."
          : air < 20
            ? "Pauzevlam: goed zichtbaar. Niet gebruiken om te verwarmen."
            : air < 70
              ? "Stille blauwe vlam: rustig verwarmen."
              : "Ruisende blauwe vlam: sterk verwarmen. Het model maakt geen geluid.";
      view.update({ gas, air, cutaway: $("#cutaway", host).checked });
    };
    $("#burner-unlock", host).onclick = () => {
      const p = $("#burner-prediction", host).value;
      if (!p) {
        feedback(fb, "hint", "Kies eerst wat je verwacht.");
        return;
      }
      $("#burner-settings", host).disabled = false;
      feedback(
        fb,
        p === "wrong" ? "fout" : "goed",
        p === "wrong"
          ? "De gaskraan regelt gas. De luchtschijf regelt lucht. Onderzoek nu wat er verandert."
          : "Je verwachting staat vast. Verander gas en lucht en bekijk de vlam.",
      );
    };
    $("#burner-lock", host).onclick = () => {
      $("#burner-settings", host).disabled = true;
      $("#burner-prediction", host).value = "";
      feedback(fb, "hint", "Wat verwacht je bij je volgende verandering?");
    };
    $("#gas", host).oninput = update;
    $("#air", host).oninput = update;
    $("#cutaway", host).onchange = update;
    $("#burner-start", host).onclick = () => view.clock.seek(0);
    $("#burner-end", host).onclick = () => view.clock.seek(1);
    update();
  } else if (activity === "veiligheid") {
    controls.innerHTML = `<p>Bekijk acht situaties in het lokaal. Kies er één en beoordeel wat je ziet.</p><div class="safety-grid">${SAFETY.map((s, i) => btn(safetyIcon(s.tool) + s.name, `data-situation="${i}"`)).join("")}</div><div id="safety-question" class="stack" hidden><h3 id="safety-title"></h3><div class="ol-row">${btn("Veilig", 'data-safe="true"')}${btn("Onveilig", 'data-safe="false"')}</div></div>`;
    image.innerHTML = `<h3>Veiligheidsmiddelen in het lokaal</h3><p>Waarvoor gebruik je ze? Waarschuw bij incidenten direct de docent.</p><div class="safety-grid">${EMERGENCY.map((e) => btn(safetyIcon(e.id) + e.name, `data-emergency="${e.id}"`)).join("")}</div><div id="emergency-info" class="attention" aria-live="polite">Kies een veiligheidsmiddel.</div>`;
    const bescherming = document.createElement("div");
    bescherming.className = "ol-afbeelding-host";
    image.append(bescherming);
    toonAfbeelding(bescherming, { onderwerp: "persoonlijke-bescherming", categorie: "veiligheid" });
    let selected = 0;
    $$("[data-situation]", host).forEach(
      (b) =>
        (b.onclick = () => {
          selected = +b.dataset.situation;
          $("#safety-title", host).textContent = SAFETY[selected].name;
          $("#safety-question", host).hidden = false;
          fb.innerHTML = "";
        }),
    );
    $$("[data-safe]", host).forEach(
      (b) =>
        (b.onclick = () => {
          const s = SAFETY[selected];
          feedback(
            fb,
            (b.dataset.safe === "true") === s.safe ? "goed" : "fout",
            s.why,
          );
        }),
    );
    $$("[data-emergency]", host).forEach(
      (b) =>
        (b.onclick = () => {
          const e = EMERGENCY.find((x) => x.id === b.dataset.emergency);
          $("#emergency-info", host).textContent = e.name + ": " + e.use;
        }),
    );
  } else {
    let selected = MATERIALS[0],
      task = pick(MATERIALS);
    controls.innerHTML = `<p>Bekijk een voorwerp in 2D of draai het in 3D. De knoppen bedienen dezelfde voorwerpen als het beeld.</p>${btn("Hele werkbank bekijken", 'id="bench-overview"')}<div class="select-grid">${MATERIALS.map((m) => btn(m.name, `data-material="${m.id}" aria-pressed="${m.id === selected.id}"`)).join("")}</div><h3 id="material-name"></h3><p id="material-use"></p><label>Benoem het gekozen materiaal<select id="name-material"><option value="">Kies de naam…</option>${MATERIALS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("")}</select></label>${btn("Controleer de naam", 'id="check-name"', true)}<h3>Welke kies je voor deze handeling?</h3><p id="material-task"></p>${btn("Kies het geselecteerde materiaal", 'id="check-use"', true)}${btn("Andere handeling", 'id="new-material-task"')}`;
    view = stage(
      image,
      { kind: "material", material: selected.id },
      {
        title: "Bekijk, draai en herken",
        onPick: () => {
          $("#material-name", host).textContent = selected.name;
          feedback(fb, "hint", selected.use);
        },
      },
    );
    const show = () => {
      $$("[data-material]", host).forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          String(b.dataset.material === selected.id),
        ),
      );
      $("#material-name", host).textContent = selected.name;
      $("#material-use", host).textContent = selected.use;
      $("#name-material", host).value = "";
      view.update({ kind: "material", material: selected.id });
    };
    $("#bench-overview", host).onclick = () => {
      view.update({ kind: "bench" });
      $("#material-name", host).textContent =
        "Bekerglas · brander · maatcilinder";
      $("#material-use", host).textContent =
        "Kies een materiaal in de lijst om het apart te bekijken.";
    };
    const showTask = () => {
      $("#material-task", host).textContent = task.use;
    };
    $$("[data-material]", host).forEach(
      (b) =>
        (b.onclick = () => {
          selected = MATERIALS.find((m) => m.id === b.dataset.material);
          show();
        }),
    );
    $("#check-name", host).onclick = () =>
      feedback(
        fb,
        $("#name-material", host).value === selected.id ? "goed" : "fout",
        `Dit is een ${selected.name.toLowerCase()}. ${selected.use}`,
      );
    $("#check-use", host).onclick = () =>
      feedback(
        fb,
        selected.id === task.id ? "goed" : "fout",
        `Bij deze handeling past: ${task.name.toLowerCase()}. ${task.use}`,
      );
    $("#new-material-task", host).onclick = () => {
      task = pick(MATERIALS.filter((m) => m.id !== task.id));
      fb.innerHTML = "";
      showTask();
    };
    show();
    showTask();
  }
  return {
    destroy() {
      view?.destroy();
    },
  };
}
