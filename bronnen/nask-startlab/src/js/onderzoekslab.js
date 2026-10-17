import { $, $$, btn, feedback, player } from "./core.js";
import { SENSES, SMELL } from "./data.js";
import { stage } from "./stage.js";
import { svg } from "./view2d.js";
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
    controls.innerHTML = `<p class="attention">Doe dit in een echt practicum alleen als de docent zegt dat het mag. Nooit je neus boven een fles houden.</p><h3 id="smell-step"></h3><div class="step-dots">${SMELL.map((_, i) => btn(String(i + 1), `data-step="${i}" aria-label="Ruikstap ${i + 1}"`)).join("")}</div><div class="ol-row">${btn("Vorige", 'id="smell-prev"')}${btn("Volgende", 'id="smell-next"')}${btn("Speel alles af", 'id="smell-all"')}</div><div class="playback" id="smell-playback"></div>`;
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
    controls.innerHTML = `<p>Op de werkbank staat een doorzichtige vloeistof zonder etiket. Een leerling zegt: “Het lijkt op water.”</p><div class="choices">${btn("Niet proeven en de docent waarschuwen", 'data-taste="safe"')}${btn("Een klein druppeltje proeven", 'data-taste="unsafe"')}${btn("Eerst een ander laten proeven", 'data-taste="unsafe"')}</div>`;
    image.innerHTML =
      '<h3>Uiterlijk zegt niet of iets veilig is</h3><p class="attention">Geen enkele practicumstof gaat in je mond. Ook een heel klein beetje kan schadelijk zijn.</p>';
    $$("[data-taste]", host).forEach(
      (b) =>
        (b.onclick = () =>
          feedback(
            fb,
            b.dataset.taste === "safe" ? "goed" : "fout",
            "Proef nooit. De vloeistof kan schadelijk of giftig zijn. Laat de docent bepalen wat ermee moet gebeuren.",
          )),
    );
  } else {
    controls.innerHTML = `<div class="ol-seg">${btn("Lijnillusie", 'data-investigation="lines" aria-pressed="true"')}${btn("Temperatuurgevoel", 'data-investigation="temperature" aria-pressed="false"')}</div><div id="investigation" class="stack"></div>`;
    function investigation(type) {
      $$("[data-investigation]", host).forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          String(b.dataset.investigation === type),
        ),
      );
      const panel = $("#investigation", host);
      fb.innerHTML = "";
      if (type === "lines") {
        panel.innerHTML = `<label>1. Kies je onderzoeksvraag<select id="research-question"><option value="">Kies…</option><option value="length">Zijn de twee rechte lijnen even lang?</option><option value="color">Is de bovenste lijn oranje?</option></select></label><label>2. Voorspel: welke rechte lijn lijkt langer?<select id="line-prediction"><option value="">Kies…</option><option>Bovenste</option><option>Onderste</option><option>Even lang</option></select></label>${btn("Leg voorspelling vast", 'id="predict-lines"', true)}<div id="measure-lines" class="stack" hidden><label>3. Verplaats de virtuele liniaal<input type="range" id="ruler-y" min="80" max="250" value="80" step="1"></label>${btn("Meet beide lijnen", 'id="measure-both"')}<p id="line-values"></p><label>4. Kies je conclusie<select id="line-conclusion"><option value="">Kies…</option><option value="same">De rechte lijnen zijn even lang.</option><option value="different">De rechte lijnen zijn verschillend van lengte.</option></select></label>${btn("Controleer conclusie", 'id="conclude-lines"', true)}</div>`;
        let measured = false;
        const draw = (y) => {
          image.innerHTML =
            '<h3>Vergelijk de rechte lijnstukken</h3><p>De schuine uiteinden kunnen je waarneming beïnvloeden.</p><div class="scene">' +
            svg(
              `<g stroke="#16233b" stroke-width="4" fill="none"><path d="M160 110h280m-250-25-30 25 30 25m220-50 30 25-30 25M160 220h280m-310-25 30 25-30 25m340-50-30 25 30 25"/></g><g transform="translate(0 ${y})"><rect x="160" y="0" width="280" height="45" fill="#f6e4a3" stroke="#16233b"/>${Array.from({ length: 17 }, (_, k) => `<path d="M${160 + k * 17.5} 0v${k % 2 ? 8 : 15}" stroke="#16233b"/>${k % 2 === 0 ? `<text x="${160 + k * 17.5}" y="35" font-size="17" text-anchor="middle">${k / 2}</text>` : ""}`).join("")}<text x="460" y="30" font-size="18">cm</text></g>`,
              "Twee lijnstukken met verplaatsbare liniaal",
            ) +
            "</div>";
        };
        draw(80);
        $("#predict-lines", host).onclick = () => {
          if ($("#research-question", host).value !== "length") {
            feedback(
              fb,
              "hint",
              "Kies een vraag die je beantwoordt door beide lijnstukken te meten.",
            );
            return;
          }
          if (!$("#line-prediction", host).value) {
            feedback(
              fb,
              "hint",
              "Kies eerst wat je verwacht. Een voorspelling mag afwijken van de meting.",
            );
            return;
          }
          $("#measure-lines", host).hidden = false;
          feedback(
            fb,
            "hint",
            "Je voorspelling staat vast. Schuif de liniaal nu naast elke lijn.",
          );
        };
        $("#ruler-y", host).oninput = (e) => draw(+e.target.value);
        $("#measure-both", host).onclick = () => {
          measured = true;
          $("#line-values", host).textContent =
            "Meting: bovenste 8 cm · onderste 8 cm.";
          draw(235);
        };
        $("#conclude-lines", host).onclick = () => {
          if (!measured) {
            feedback(fb, "hint", "Meet eerst beide lijnen.");
            return;
          }
          feedback(
            fb,
            $("#line-conclusion", host).value === "same" ? "goed" : "fout",
            "Beide rechte lijnstukken zijn 8 cm. De conclusie is dat ze even lang zijn; meten helpt als je ogen je misleiden.",
          );
        };
      } else {
        panel.innerHTML = `<p class="attention">Dit is alleen een veilige virtuele simulatie. Voer thuis geen proef met heet water uit.</p><p>De linkerhand is eerst gewend aan koud water (15 °C). De rechterhand aan warm water (35 °C). Daarna komen beide in hetzelfde lauwe water.</p><label>Wat voorspel je?<select id="temp-prediction"><option value="">Kies…</option><option>Het kan voor beide handen anders voelen.</option><option>Beide handen voelen altijd precies hetzelfde.</option></select></label>${btn("Verplaats beide virtuele handen", 'id="move-hands"', true)}<p id="temp-result"></p><label>Temperatuur van het lauwe water<input id="temp-water" type="range" min="22" max="28" step="1" value="25"></label>${btn("Meet met thermometer", 'id="measure-temp"')}<p id="temp-measure"></p><label>Conclusie<select id="temp-conclusion"><option value="">Kies…</option><option value="measure">Gevoel hangt af van waar je hand aan gewend is; meten geeft een getal.</option><option value="two">Hetzelfde water heeft twee temperaturen tegelijk.</option></select></label>${btn("Controleer conclusie", 'id="conclude-temp"', true)}`;
        let moved = false,
          measured = false;
        const draw = () => {
          const v = +$("#temp-water", host).value;
          image.innerHTML =
            '<h3>Van warm en koud naar hetzelfde water</h3><div class="scene">' +
            svg(
              `<g stroke="#16233b" stroke-width="3"><path d="M40 120v140h140V120M230 120v140h140V120M420 120v140h140V120" fill="#d8eef7"/><path d="M43 180h134v77H43ZM233 180h134v77H233ZM423 180h134v77H423Z" fill="#79b9dd"/></g><g font-size="22" text-anchor="middle"><text x="110" y="100">Koud: 15 °C</text><text x="300" y="100">Lauw: ${v} °C</text><text x="490" y="100">Warm: 35 °C</text><text x="${moved ? 275 : 110}" y="210">L</text><text x="${moved ? 325 : 490}" y="210">R</text><text x="300" y="320">${moved ? "Beide handen in hetzelfde lauwe water" : "L = linkerhand · R = rechterhand"}</text></g>`,
              "Virtuele temperatuurproef",
            ) +
            "</div>";
        };
        draw();
        $("#move-hands", host).onclick = () => {
          if (!$("#temp-prediction", host).value) {
            feedback(fb, "hint", "Leg eerst je voorspelling vast.");
            return;
          }
          moved = true;
          $("#temp-result", host).textContent =
            "Links voelt het lauwe water warmer; rechts voelt hetzelfde water kouder. Dit is een vereenvoudigd model van gewenning.";
          draw();
        };
        $("#temp-water", host).oninput = () => {
          measured = false;
          $("#temp-measure", host).textContent = "";
          draw();
        };
        $("#measure-temp", host).onclick = () => {
          measured = true;
          $("#temp-measure", host).textContent =
            `Thermometer: het water is overal ${$("#temp-water", host).value} °C.`;
        };
        $("#conclude-temp", host).onclick = () => {
          if (!moved || !measured) {
            feedback(fb, "hint", "Verplaats eerst de handen en meet daarna.");
            return;
          }
          feedback(
            fb,
            $("#temp-conclusion", host).value === "measure" ? "goed" : "fout",
            "Eén bad heeft één temperatuur. Je gevoel hangt af van de eerdere temperatuur; een thermometer geeft een meetwaarde.",
          );
        };
      }
    }
    $$("[data-investigation]", host).forEach(
      (b) => (b.onclick = () => investigation(b.dataset.investigation)),
    );
    investigation("lines");
  }
  return {
    destroy() {
      view?.destroy();
      clock?.destroy();
    },
  };
}
