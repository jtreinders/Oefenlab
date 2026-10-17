import { $, $$, btn, feedback, fmt } from "./core.js";
import { CHANGES } from "./data.js";
import { stage } from "./stage.js";
export function veranderlab(host, activity = "veranderlab") {
  let view;
  host.innerHTML = `<div class="workspace"><section class="ol-card"><h2>${activity === "classificeren" ? "Welke natuur onderzoek je?" : activity === "materialen" ? "Van stof naar voorwerp" : "NaSk-veranderlab"}</h2><div id="activity-controls"></div><div class="feedback" id="activity-feedback" aria-live="polite"></div></section><div class="stage" id="lab-image"></div></div>`;
  const controls = $("#activity-controls", host),
    fb = $("#activity-feedback", host);
  if (activity === "classificeren") {
    const examples = [
      ["Een plant groeit.", "Biologie"],
      ["Een dier zoekt eten.", "Biologie"],
      ["Je ziet een regenboog.", "Natuurkunde"],
      ["Een bel geeft geluid.", "Natuurkunde"],
      ["Bliksem licht de lucht op.", "Natuurkunde"],
      ["IJzer roest.", "Scheikunde"],
      ["Een lamp werkt op elektriciteit.", "Natuurkunde"],
    ];
    controls.innerHTML = `<label>Kies een verschijnsel<select id="phenomenon">${examples.map(([p], i) => `<option value="${i}">${p}</option>`).join("")}</select></label><p>Gaat dit over levende natuur, verschijnselen zonder nieuwe stoffen, of een verandering met andere stoffen?</p><div class="choices">${["Biologie", "Natuurkunde", "Scheikunde"].map((x) => btn(x, `data-class="${x}"`)).join("")}</div>`;
    view = stage(
      $("#lab-image", host),
      { kind: "nature", example: "plant" },
      { title: "Levende en niet-levende natuur" },
    );
    $$("[data-class]", host).forEach(
      (b) =>
        (b.onclick = () => {
          const [p, answer] = examples[+$("#phenomenon", host).value];
          feedback(
            fb,
            b.dataset.class === answer ? "goed" : "fout",
            `${p} ${answer === "Biologie" ? "Levende natuur hoort bij biologie." : answer === "Natuurkunde" ? "Dit hoort bij natuurkunde. Er ontstaan geen andere stoffen." : "Bij roesten ontstaat een andere stof: scheikunde."}`,
          );
        }),
    );
    $("#phenomenon", host).onchange = () => {
      fb.innerHTML = "";
      const i = +$("#phenomenon", host).value;
      view.update(
        i === 5
          ? { kind: "change", change: "roesten", progress: 1 }
          : {
              kind: "nature",
              example: [
                "plant",
                "dier",
                "regenboog",
                "geluid",
                "bliksem",
                "roest",
                "elektriciteit",
              ][i],
            },
      );
    };
  } else if (activity === "materialen") {
    const objects = [
      ["pan", "aluminium"],
      ["fles", "glas"],
      ["stoel", "hout"],
      ["draad", "koper"],
    ];
    controls.innerHTML = `<label>Voorwerp<select id="object">${objects.map(([o], i) => `<option value="${i}">${o}</option>`).join("")}</select></label><label>Van welk materiaal maak je dit voorbeeld?<select id="material-choice"><option>glas</option><option>aluminium</option><option>hout</option><option>koper</option></select></label>${btn("Controleer", 'id="material-check"', true)}<p>Een materiaal is een stof die je gebruikt om een voorwerp te maken. Andere materiaalkeuzes zijn soms ook mogelijk; hier gebruiken we de voorbeelden uit de uitleg.</p>`;
    view = stage(
      $("#lab-image", host),
      { kind: "product", object: "pan", material: "aluminium" },
      { title: "Voorwerp en materiaal" },
    );
    $("#object", host).onchange = () => {
      const [object, material] = objects[+$("#object", host).value];
      view.update({ kind: "product", object, material });
      fb.innerHTML = "";
    };
    $("#material-check", host).onclick = () => {
      const [o, m] = objects[+$("#object", host).value],
        good = $("#material-choice", host).value === m;
      feedback(
        fb,
        good ? "goed" : "fout",
        `In dit voorbeeld: ${o} is het voorwerp, ${m} is de stof die we als materiaal gebruiken.`,
      );
    };
  } else {
    controls.innerHTML = `<p>Kies een verandering. Voorspel eerst of er andere stoffen ontstaan. Speel het model af, of kies direct een stilstaand begin- of eindbeeld.</p><label>Verandering<select id="change">${CHANGES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select></label><div class="choices">${btn("Dezelfde stof blijft", 'data-predict="same"')}${btn("Er ontstaan andere stoffen", 'data-predict="new"')}</div><div class="ol-row">${btn("Beginbeeld", 'data-frame="0"')}${btn("Eindbeeld", 'data-frame="1"')}</div><p class="attention">Dit is een model. Stippen stellen deeltjes voor; echte deeltjes kun je niet zo zien. Waterdamp zelf is onzichtbaar.</p>`;
    view = stage(
      $("#lab-image", host),
      { kind: "change", change: CHANGES[0].id, progress: 0 },
      { animate: true, title: "Van begin naar eind" },
    );
    const current = () =>
      CHANGES.find((c) => c.id === $("#change", host).value);
    $("#change", host).onchange = () => {
      view.clock.seek(0);
      view.update({ change: current().id, progress: 0 });
      fb.innerHTML = "";
    };
    $$("[data-frame]", host).forEach(
      (b) =>
        (b.onclick = () => {
          view.clock.seek(+b.dataset.frame);
          feedback(fb, "hint", current().explain);
        }),
    );
    $$("[data-predict]", host).forEach(
      (b) =>
        (b.onclick = () => {
          const c = current();
          feedback(
            fb,
            (b.dataset.predict === "new") === c.chemical ? "goed" : "fout",
            c.explain,
          );
          view.clock.play();
        }),
    );
  }
  return {
    destroy() {
      view?.destroy();
    },
  };
}
