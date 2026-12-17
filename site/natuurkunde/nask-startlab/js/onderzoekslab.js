import { investigations } from './onderzoek-proeven.js';
import { $, $$, btn, feedback } from "./core.js";
import { SENSES } from "./data.js";
export function onderzoekslab(host, activity = "onderzoek") {
  host.innerHTML = `<div class="workspace"><section class="ol-card"><h2>Onderzoekslab</h2><div id="research-controls" class="stack"></div><div id="research-feedback" class="feedback" aria-live="polite"></div></section><section class="stage" id="research-image"></section></div>`;
  const controls = $("#research-controls", host),
    image = $("#research-image", host),
    fb = $("#research-feedback", host);
  if (activity === "zintuigen") {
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
  } else {
    investigations(controls, image, fb);
  }

  return { destroy() {} };
}

