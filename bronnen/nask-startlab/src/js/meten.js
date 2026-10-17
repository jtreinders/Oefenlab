import { $, $$, btn, feedback, pick, fmt, player } from "./core.js";
import { INSTRUMENTS, CONVERSIONS } from "./data.js";
import { stage } from "./stage.js";
import { correct } from "./questions.js";
export function meten(host, activity = "aflezen") {
  let view,
    clock,
    offset = 0;
  host.innerHTML = `<div class="workspace"><section class="ol-card"><h2>${activity === "omrekenen" ? "Omrekentrainer" : "Virtuele meettafel"}</h2><div id="measure-controls" class="stack"></div><div id="measure-feedback" class="feedback" aria-live="polite"></div></section><section class="stage" id="measure-image"></section></div>`;
  const controls = $("#measure-controls", host),
    image = $("#measure-image", host),
    fb = $("#measure-feedback", host);
  if (activity === "omrekenen") {
    controls.innerHTML = `<p>Een andere eenheid verandert het getal, maar niet de hoeveelheid.</p><label>Omrekening<select id="conversion">${CONVERSIONS.map(([a, b, f], i) => `<option value="${i}">${a} → ${b}</option>`).join("")}</select></label><label>Beginwaarde<input type="text" inputmode="decimal" id="conversion-value" value="2,5"></label>${btn("Laat de stappen zien", 'id="show-conversion"', true)}<label>Jouw antwoord<input type="text" inputmode="decimal" id="conversion-answer"></label>${btn("Controleer", 'id="check-conversion"', true)}${btn("Nieuwe waarde", 'id="new-conversion"')}`;
    let want = 25;
    const draw = () => {
      const [from, to, factor] = CONVERSIONS[+$("#conversion", host).value],
        raw = $("#conversion-value", host).value.trim();
      if (!/^\d+(?:[.,]\d+)?$/.test(raw)) {
        feedback(fb, "hint", "Vul een positief getal in, bijvoorbeeld 2,5.");
        return;
      }
      const value = Number(raw.replace(",", "."));
      want = value * factor;
      const times = factor >= 1 ? "×" : "÷",
        factorText = fmt(factor >= 1 ? factor : 1 / factor);
      image.innerHTML = `<h3>Dezelfde hoeveelheid, andere eenheid</h3><p class="readout">${fmt(value)} ${from}</p><p class="readout">${times} ${factorText}</p><div class="unit-blocks" aria-hidden="true">${Array.from({ length: 10 }, () => "<i></i>").join("")}</div><p>${factor === 10 || factor === 0.1 ? "Eén groep van 10 kleine eenheden is 1 grotere eenheid." : factor === 100 || factor === 0.01 ? "10 × 10 = 100 kleine eenheden vormen 1 grotere eenheid." : "10 × 10 × 10 = 1000 kleine eenheden vormen 1 grotere eenheid."}</p><div class="step-dots">${String(
        fmt(value),
      )
        .split("")
        .map((x) => `<span class="digit">${x}</span>`)
        .join(
          "",
        )}</div><p>Het getal wordt ${factor >= 1 ? "groter" : "kleiner"}: de komma schuift ${Math.round(Math.abs(Math.log10(factor)))} plaatsen naar ${factor >= 1 ? "rechts" : "links"}.</p><p class="readout">= ${fmt(want)} ${to}</p><p>${fmt(value)} ${from} en ${fmt(want)} ${to} stellen precies dezelfde hoeveelheid voor.</p>`;
    };
    $("#show-conversion", host).onclick = draw;
    $("#conversion", host).onchange = () => {
      fb.innerHTML = "";
      $("#conversion-answer", host).value = "";
      draw();
    };
    $("#check-conversion", host).onclick = () => {
      draw();
      feedback(
        fb,
        correct(
          { type: "number", answer: want },
          $("#conversion-answer", host).value,
        )
          ? "goed"
          : "fout",
        `Gebruik de factor tussen de eenheden. Het antwoord is ${fmt(want)} ${CONVERSIONS[+$("#conversion", host).value][1]}.`,
      );
    };
    $("#new-conversion", host).onclick = () => {
      $("#conversion-value", host).value = fmt(
        pick([0.75, 1.2, 3.5, 24, 180, 2500]),
      );
      $("#conversion-answer", host).value = "";
      fb.innerHTML = "";
      draw();
    };
    draw();
  } else {
    let instrument = INSTRUMENTS[activity === "analoog" ? 1 : 0],
      value = 12,
      startValue = 12;
    controls.innerHTML = `<p>Kies een instrument. Verplaats bij de liniaal de nul naar het begin van het voorwerp. Lees daarna zelf de schaal af.</p><div class="select-grid">${INSTRUMENTS.map((i) => btn(i.name, `data-instrument="${i.id}" aria-pressed="${i.id === instrument.id}"`)).join("")}</div><label>Wat meet dit instrument?<select id="quantity-choice"><option value="">Kies…</option>${["tijd", "lengte", "temperatuur", "massa", "volume"].map((s) => `<option>${s}</option>`).join("")}</select></label>${btn("Controleer de grootheid", 'id="check-quantity"')}<div id="ruler-controls"><label>Liniaal verplaatsen (ook met pijltjestoetsen)<input type="range" id="ruler-position" min="-80" max="80" value="0"></label>${btn("Nul tegen begin zetten", 'id="align-ruler"')}</div><label>Afgelezen meetwaarde<input type="text" inputmode="decimal" id="reading" autocomplete="off"></label><p id="reading-unit"></p><div class="ol-row">${btn("Controleer", 'id="check-reading"', true)}${btn("Hint", 'id="reading-hint"')}${btn("Nieuw voorwerp / nieuwe meting", 'id="new-reading"')}</div><label class="ol-check"><input type="checkbox" id="pair-clock"> Toon dezelfde tijd ook digitaal</label><div class="ol-card"><h3>Grootheid · meetwaarde · eenheid</h3><p id="measurement-parts"></p></div>`;
    view = stage(
      image,
      { kind: "instrument", instrument: instrument.id, value, offset: 0 },
      { animate: true, title: "Aflezen op een schaal" },
    );
    // Eén klok voor de analoge en digitale weergave; pauze behoudt de meetstand.
    view.clock.destroy();
    clock = player(
      $(".playback", image),
      (p) => {
        if (["analoog", "digitaal"].includes(instrument.id)) {
          value = (startValue + Math.floor(p * 60)) % 60;
          view.update({ value });
        }
      },
      { duration: 60000 },
    );
    const show = () => {
      startValue = value;
      clock.seek(0);
      $$("[data-instrument]", host).forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          String(b.dataset.instrument === instrument.id),
        ),
      );
      $(".playback", image).hidden = !["analoog", "digitaal"].includes(
        instrument.id,
      );
      $("#ruler-controls", host).hidden = instrument.id !== "liniaal";
      $("#pair-clock", host).parentElement.hidden = instrument.id !== "analoog";
      $("#reading-unit", host).textContent =
        "Geef je antwoord in " + instrument.unit + ".";
      $("#quantity-choice", host).value = "";
      $("#measurement-parts", host).innerHTML =
        `<b>${instrument.quantity}</b> = <span id="revealed-value">…</span> <b>${instrument.unit}</b>. Wat je meet · het getal · de maat.`;
      view.update({
        instrument: instrument.id,
        value,
        offset,
        pair: $("#pair-clock", host).checked,
      });
      $("#reading", host).value = "";
      fb.innerHTML = "";
    };
    const generate = () => {
      value =
        instrument.id === "maatcilinder"
          ? pick([22, 34, 46, 58, 72, 86])
          : instrument.id === "thermometer"
            ? pick([8, 17, 23, 31, 42])
            : instrument.id === "liniaal"
              ? pick([4, 7, 9, 12, 16])
              : instrument.id === "weegschaal"
                ? pick([125, 235, 480, 725])
                : pick([8, 17, 23, 36, 49, 55]);
      offset = instrument.id === "liniaal" ? 40 : 0;
      $("#ruler-position", host).value = offset;
      show();
    };
    $$("[data-instrument]", host).forEach(
      (b) =>
        (b.onclick = () => {
          instrument = INSTRUMENTS.find((i) => i.id === b.dataset.instrument);
          generate();
        }),
    );
    $("#ruler-position", host).oninput = (e) => {
      offset = +e.target.value;
      view.update({ offset });
    };
    $("#align-ruler", host).onclick = () => {
      offset = 0;
      $("#ruler-position", host).value = "0";
      view.update({ offset });
    };
    $("#pair-clock", host).onchange = (e) =>
      view.update({ pair: e.target.checked });
    $("#new-reading", host).onclick = generate;
    $("#check-quantity", host).onclick = () =>
      feedback(
        fb,
        $("#quantity-choice", host).value === instrument.quantity
          ? "goed"
          : "fout",
        `${instrument.name} meet de grootheid ${instrument.quantity}, hier in ${instrument.unit}.`,
      );
    $("#reading-hint", host).onclick = () =>
      feedback(
        fb,
        "hint",
        instrument.id === "maatcilinder"
          ? "Lees op ooghoogte de onderkant van het gebogen wateroppervlak. Elk klein streepje is 2 mL."
          : instrument.id === "liniaal"
            ? "Zet eerst de nul tegen het begin van het voorwerp. Het einde geeft de lengte."
            : "Zoek de nul en bepaal hoeveel één schaaldeel is. Bij een digitale stopwatch staat min : s.",
      );
    $("#check-reading", host).onclick = () => {
      if (instrument.id === "liniaal" && offset !== 0) {
        feedback(
          fb,
          "hint",
          "Zet de nul van de liniaal eerst tegen het begin van het voorwerp.",
        );
        return;
      }
      const right = correct(
        { type: "number", answer: value },
        $("#reading", host).value,
      );
      feedback(
        fb,
        right ? "goed" : "fout",
        `${instrument.quantity} = ${fmt(value)} ${instrument.unit}. ${instrument.id === "maatcilinder" ? "Je leest onderaan het gebogen wateroppervlak." : "Kijk naar de schaal en de eenheid."}`,
      );
      $("#revealed-value", host).textContent = fmt(value);
    };
    // Slepen van de liniaal is aanvullend op de toegankelijke schuifknop.
    let drag = null;
    const scene = $(".scene", image);
    scene.addEventListener("pointerdown", (e) => {
      if (instrument.id !== "liniaal" || view.mode === "3d") return;
      drag = { x: e.clientX, offset };
      scene.setPointerCapture(e.pointerId);
    });
    scene.addEventListener("pointermove", (e) => {
      if (!drag) return;
      offset = Math.max(
        -80,
        Math.min(
          80,
          Math.round(
            drag.offset + ((e.clientX - drag.x) * 600) / scene.clientWidth,
          ),
        ),
      );
      $("#ruler-position", host).value = offset;
      view.update({ offset });
    });
    scene.addEventListener("pointerup", () => (drag = null));
    scene.addEventListener("pointercancel", () => (drag = null));
    generate();
  }
  return {
    destroy() {
      clock?.destroy();
      view?.destroy();
    },
  };
}
