import { investigations } from './onderzoek-proeven.js';
import { scenarios, TASTE_CASES, SMELL_CASES } from './onderzoek-situaties.js';
import { $, $$, btn, feedback, player } from "./core.js";
import { SENSES, SMELL } from "./data.js";
import { stage } from "./stage.js";
export function onderzoekslab(host, activity = "onderzoek") {
  let view, clock;
  host.innerHTML = `<div class="workspace"><section class="ol-card"><h2>Onderzoekslab</h2><div id="research-controls" class="stack"></div><div id="research-feedback" class="feedback" aria-live="polite"></div></section><section class="stage" id="research-image"></section></div>`;
  const controls = $("#research-controls", host),
    image = $("#research-image", host),
    fb = $("#research-feedback", host);
  if (activity === "ruiken") {
    let step = 0;
    view = stage(
      image,
      { kind: "smell", step },
      { title: "Veilig ruiken – alleen met toestemming" },
    );
    controls.innerHTML = `<p class="attention">Ruik alleen na expliciete toestemming van de docent én als de stof en proef geschikt zijn. Ruik niet aan onbekende of mogelijk schadelijke dampen. Laat onbekende potjes dicht. Wuiven maakt gevaarlijke damp niet veilig. Houd je gezicht weg van de opening.</p><h3 id="smell-step"></h3><div class="step-dots">${SMELL.map((_, i) => btn(String(i + 1), `data-step="${i}" aria-label="Ruikstap ${i + 1}"`)).join("")}</div><div class="ol-row">${btn("Vorige", 'id="smell-prev"')}${btn("Volgende", 'id="smell-next"')}${btn("Speel alles af", 'id="smell-all"')}</div><div class="playback" id="smell-playback"></div>`;
    const show = (n) => {
      step = Math.max(0, Math.min(3, n));
      $("#smell-step", host).textContent = SMELL[step];
      $$("[data-step]", host).forEach((b) =>
        b.setAttribute(
          "aria-current",
          +b.dataset.step === step ? "step" : "false",
        ),
      );
      view.update({ step });
      $("#smell-prev", host).disabled = step === 0;
      $("#smell-next", host).disabled = step === 3;
    };
    $(".stage-head", image).append($("#smell-playback", host));
    clock = player(
      $("#smell-playback", host),
      (p) => show(Math.min(3, Math.floor(p * 4))),
      { duration: 12000 },
    );
    $("#smell-all", host).onclick = () => {
      clock.seek(0);
      clock.play();
    };
    $("#smell-prev", host).onclick = () => {
      clock.pause();
      show(step - 1);
    };
    $("#smell-next", host).onclick = () => {
      clock.pause();
      show(step + 1);
    };
    $$("[data-step]", host).forEach(
      (b) =>
        (b.onclick = () => {
          clock.pause();
          show(+b.dataset.step);
        }),
    );
    show(0);
    scenarios(controls, fb, SMELL_CASES, 'smell');
  } else if (activity === "zintuigen") {
    controls.innerHTML = `<label>Waarneming<select id="sense-example">${SENSES.map(([s], i) => `<option value="${i}">${s}</option>`).join("")}</select></label><div class="choices">${SENSES.map(([, s]) => btn(s, `data-sense="${s}"`)).join("")}</div>`;
    image.innerHTML =
      '<h3>Vijf zintuigen</h3><p>Ogen → zien<br>Oren → horen<br>Neus → ruiken<br>Huid → voelen<br>Tong → proeven</p><p class="attention">Proeven hoort bij het dagelijks leven. Tijdens een practicum proef je nooit stoffen. Voelen en ruiken doe je niet zomaar.</p>';
    $$("[data-sense]", host).forEach(
      (b) =>
        (b.onclick = () => {
          const [sentence, sense] = SENSES[+$("#sense-example", host).value];
          feedback(
            fb,
            b.dataset.sense === sense ? "goed" : "fout",
            `${sentence} Dit neem je waar door te ${sense}.`,
          );
        }),
    );
  } else if (activity === "proeven") {
    controls.innerHTML = '<h3>Nooit proeven: kies veilig</h3>';
    scenarios(controls, fb, TASTE_CASES, 'taste');
    image.innerHTML = '<h3>Uiterlijk bewijst geen veiligheid</h3><p class="attention">Geen enkele practicumstof gaat in je mond. Ook een heel klein beetje kan schadelijk zijn. Laat onbekende stoffen staan en vraag de docent.</p>';
  } else {
    investigations(controls, image, fb);
  }

  return {
    destroy() {
      view?.destroy();
      clock?.destroy();
    },
  };
}

