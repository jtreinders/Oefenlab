import { simuleer } from "../../../bronnen/weerlab/kern/pakketje.mjs";
import { canvasKader, pad, random, verloop } from "./lib/basis.mjs";
import { wolk } from "./lib/wolken.mjs";
import { boom, struik, gras } from "./lib/vegetatie.mjs";
import { zee, golf, rivier, neerslag } from "./lib/water.mjs";
import { berg, rots, sneeuwAccent, ondergrond } from "./lib/terrein.mjs";
import { huis, akker } from "./lib/mens.mjs";
import { procesPijl } from "./lib/pijlen.mjs";
import { modelbeeld } from "./lib/modelbeeld.mjs";
const $ = (s) => document.querySelector(s),
  NS = "http://www.w3.org/2000/svg";
const catalogus = [
  [
    "Wolken · stapel, laag en bui",
    "Eén contour per wolkmassa, zachte schaduw en een lichte bovenzijde. Vorm, breedte, hoogte en zaad zijn instelbaar.",
    (c) => {
      wolk(c, { x: 95, y: 115, schaal: 0.7 });
      wolk(c, { x: 250, y: 115, type: "laag", schaal: 0.68 });
      wolk(c, { x: 410, y: 115, type: "bui", schaal: 0.65, seed: 8 });
    },
  ],
  [
    "Bergen en rotsen",
    "Het buitenprofiel blijft invoer. Onregelmatige lichtvlakken, fijne korrel en losse rotsen vullen het materiaal aan.",
    (c) => {
      berg(c, {
        punten: [
          [0, 185],
          [75, 135],
          [170, 38],
          [220, 80],
          [290, 160],
          [340, 185],
        ],
        bodem: 210,
      });
      rots(c, { x: 390, y: 170 });
      rots(c, { x: 452, y: 180, schaal: 0.6 });
    },
  ],
  [
    "Vegetatie · den, loofboom en slanke boom",
    "Drie herkenbare silhouetten, met verschillende kroonhoogtes en bladgroepen. Struik en gras vullen de lage vegetatie aan.",
    (c) => {
      boom(c, { x: 70, y: 170, schaal: 1.4 });
      boom(c, { x: 190, y: 170, soort: "loof", schaal: 1.3, seed: 4 });
      boom(c, { x: 305, y: 170, soort: "slank", schaal: 1.3 });
      struik(c, { x: 420, y: 165 });
      gras(c, { x: 425, y: 189 });
    },
  ],
  [
    "Water · zee, golf, rivier en regen",
    "Rimpels variëren in lengte en afstand. Een rivier accepteert alleen punten in aflopende richting. Regen valt omlaag.",
    (c) => {
      zee(c, { x: 0, y: 110, breedte: 220, hoogte: 100 });
      golf(c, {
        x: 30,
        y: 75,
        breedte: 160,
        hoogte: 14,
        kleur: "#267ca8",
        dikte: 3,
      });
      rivier(c, {
        punten: [
          [280, 20],
          [290, 65],
          [270, 110],
          [300, 145],
          [290, 200],
        ],
        breedte: 10,
      });
      neerslag(c, { x: 350, y: 25, breedte: 125, hoogte: 160 });
    },
  ],
  [
    "Sneeuw · vlokken en bergaccenten",
    "Vlokken hebben drie assen. Het witte oppervlak is een indicatie bij koude modelpunten, geen berekende sneeuwlaag.",
    (c) => {
      berg(c, {
        punten: [
          [0, 210],
          [100, 60],
          [155, 35],
          [225, 115],
          [270, 210],
        ],
        bodem: 210,
      });
      sneeuwAccent(c, {
        punten: [
          [60, 120],
          [100, 60],
          [155, 35],
          [190, 72],
          [225, 115],
        ],
        koud: [false, true, true, true, false],
      });
      c.fillStyle = "#7693a1";
      c.fillRect(300, 0, 200, 210);
      neerslag(c, { x: 310, y: 10, breedte: 180, hoogte: 190, sneeuw: true });
    },
  ],
  [
    "Ondergrond · lagen en grondwater",
    "Gebogen gesteentelagen met fijne inclusies. De blauwe zone geeft schematisch verzadigde ondergrond aan.",
    (c) => ondergrond(c, { y: 35, breedte: 500, hoogte: 150 }),
  ],
  [
    "Menselijke elementen · huisjes en akkers",
    "Een belichte gevel en een schaduwgevel. Akkers krijgen een eigen vlak en onregelmatige rijen; alles is schematisch.",
    (c) => {
      akker(c, { x: 150, y: 155, schaal: 1.6 });
      huis(c, { x: 325, y: 150, schaal: 1.8 });
      huis(c, { x: 420, y: 170, schaal: 1.1 });
    },
  ],
  [
    "Procespijlen · vier verschillende lijnen",
    "Water: doorgetrokken. Planten: onderbroken. Energie: gestippeld. Lucht: streep-punt. Namen staan ook buiten het beeld.",
    null,
  ],
];
const tekeningen = [];
for (const [titel, tekst, teken] of catalogus) {
  const a = document.createElement("article");
  a.className = "kaart";
  const el = document.createElementNS(
    teken ? "http://www.w3.org/1999/xhtml" : NS,
    teken ? "canvas" : "svg",
  );
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", titel);
  a.append(el);
  const box = document.createElement("div");
  box.className = "tekst";
  const h = document.createElement("h3");
  h.textContent = titel;
  const p = document.createElement("p");
  p.textContent = tekst;
  box.append(h, p);
  a.append(box);
  $("#catalogus").append(a);
  if (teken) tekeningen.push([el, teken]);
  else {
    el.setAttribute("viewBox", "0 0 500 210");
    el.innerHTML = ["water", "vegetatie", "energie", "lucht"]
      .map((soort, i) =>
        procesPijl({
          soort,
          id: "catalogus-" + soort,
          punten: [
            [35, 35 + i * 45],
            [460, 35 + i * 45],
          ],
        }),
      )
      .join("");
  }
}
const invoer = {
  standaard: { berghoogte: 2500, wind: "aanlandig" },
  laag: { berghoogte: 1000, wind: "aanlandig" },
  droog: { berghoogte: 2500, rv: 10, wind: "aanlandig" },
  omgekeerd: { berghoogte: 2500, wind: "aflandig" },
};
let resultaat, beeld;
function model() {
  resultaat = simuleer(invoer[$("#scenario").value]);
  beeld = modelbeeld(resultaat);
  window.bouwstenenResultaat = resultaat;
  const s = resultaat.samenvatting,
    fmt = (n) =>
      Number.isFinite(n)
        ? n.toLocaleString("nl-NL", { maximumFractionDigits: 1 })
        : "geen";
  $("#waarden").innerHTML = [
    [
      "Berekende wolkenbasis",
      Number.isFinite(s.wolkenbasis)
        ? fmt(s.wolkenbasis) + " m"
        : "Geen wolkenbasis",
    ],
    ["Berekende neerslag · loef", fmt(s.regenLoef) + " g/kg"],
    ["Berekende neerslag · lij", fmt(s.regenLij) + " g/kg"],
  ]
    .map(([n, v]) => `<div><dt>${n}</dt><dd>${v}</dd></div>`)
    .join("");
  $("#beschrijving").textContent =
    `${invoer[$("#scenario").value].berghoogte} m hoge berg. Wind ${$("#scenario").value === "omgekeerd" ? "van rechts, vanaf land" : "van links, vanaf zee"}. ${beeld.some((p) => p.nat) ? "Neerslag waar de kern condensatie met uitregenen aangeeft." : "In dit voorbeeld tekent de kern geen neerslag boven land."} De beek volgt de helling naar zee; ondergrond en aankleding blijven schematisch.`;
  land();
  pijlen();
}
function land() {
  const start = performance.now(),
    c = canvasKader($("#land"), 1000, 470);
  if (!c) {
    $("#status").textContent =
      "Canvas is niet beschikbaar. De beschrijving en berekende waarden blijven leesbaar.";
    return;
  }
  c.fillStyle = "#dfebeb";
  c.fillRect(0, 0, 1000, 470);
  ondergrond(c, { x: 240, y: 370, breedte: 760, hoogte: 100 });
  const landpunten = beeld.filter((p) => p.x >= 240),
    punten = landpunten.map((p) => [p.x, p.y]);
  berg(c, { punten, bodem: 370, seed: 21 });
  zee(c, { x: 0, y: 350, breedte: 240, hoogte: 120 });
  const at = (x) =>
    landpunten.reduce((a, b) =>
      Math.abs(a.x - x) < Math.abs(b.x - x) ? a : b,
    );
  const stroom = landpunten
    .filter((p) => p.x >= 245 && p.x <= 460)
    .reverse()
    .map((p) => [p.x, p.y + 7]);
  rivier(c, { punten: stroom, breedte: 4 });
  const r = random(45);
  for (let i = 0; i < 160; i++) {
    const x = 255 + r() * 730,
      p = at(x);
    if (p.z > 1550 || Math.abs(x - 410) < 10) continue;
    const schaal = 0.12 + r() * 0.19;
    boom(c, {
      x,
      y: p.y + 3,
      schaal,
      soort: ["den", "loof", "slank"][i % 3],
      seed: i + 5,
    });
    if (i % 7 === 0)
      struik(c, { x: x + 10, y: p.y + 8, schaal: 0.25, seed: i + 1 });
  }
  for (const x of [785, 835, 890]) {
    const p = at(x);
    akker(c, { x, y: p.y + 8, schaal: 0.25 });
    huis(c, { x: x + 10, y: p.y + 2, schaal: 0.35 });
  }
  sneeuwAccent(c, { punten, koud: landpunten.map((p) => p.koud), seed: 44 });
  // Clip elke neerslagkolom op haar eigen oppervlak en op land. Geen regen in de grond.
  for (let i = 0; i < landpunten.length; i += 2) {
    const p = landpunten[i];
    if (!p.nat) continue;
    neerslag(c, {
      x: p.x - 2,
      y: Math.max(15, p.y - 80) + 25,
      breedte: 7,
      hoogte: Math.min(55, p.y - 15),
      intensiteit: Math.min(0.16, 0.025 + p.regen * 1.5),
      sneeuw: p.koud,
      seed: i + 11,
    });
  }
  // Kleine samenhangende massa's volgen uitsluitend natte modelpunten.
  const nat = landpunten.filter((p) => p.nat);
  for (let i = 3; i < nat.length; i += 14) {
    const p = nat[i];
    wolk(c, {
      x: p.x,
      y: Math.max(26, p.y - 77),
      breedte: 100,
      hoogte: 37,
      type: p.koud ? "bui" : "stapel",
      seed: i,
    });
  }
  pad(
    c,
    [
      [232, 351],
      [240, 351],
      [250, 354],
    ],
    "#e9e4ca",
    4,
  );
  window.bouwstenenRenderMs = performance.now() - start;
  window.bouwstenenGereed = true;
}
function pijlen() {
  const soort = $("#proces").value;
  if (soort === "geen") {
    $("#proceslaag").innerHTML = "";
    return;
  }
  const at = (x) =>
      beeld.reduce((a, b) => (Math.abs(a.x - x) < Math.abs(b.x - x) ? a : b)),
    right = $("#scenario").value === "omgekeerd";
  const routes = {
    water: [
      [
        [350, 420],
        [265, 420],
      ],
      [
        [95, 340],
        [95, 295],
      ],
    ],
    vegetatie: [
      [
        [330, at(330).y - 15],
        [330, at(330).y - 60],
      ],
    ],
    energie: [
      [
        [110, 45],
        [170, 130],
      ],
    ],
    lucht: [
      right
        ? [
            [860, 285],
            [700, 190],
            [520, 70],
            [370, 210],
          ]
        : [
            [110, 290],
            [290, 275],
            [400, 160],
            [520, 70],
            [690, 190],
            [820, 290],
          ],
    ],
  };
  $("#proceslaag").innerHTML = routes[soort]
    .map((punten, i) => procesPijl({ soort, punten, id: "land-" + soort + i }))
    .join("");
}
let laatsteBreedte = 0;
new ResizeObserver((entries) => {
  const w = Math.round(entries[0].contentRect.width);
  if (w === laatsteBreedte) return;
  laatsteBreedte = w;
  land();
  for (const [el, teken] of tekeningen) {
    const c = canvasKader(el, 500, 210);
    if (!c) continue;
    c.fillStyle = "#dfebeb";
    c.fillRect(0, 0, 500, 210);
    teken(c);
  }
}).observe(document.querySelector("main"));
$("#scenario").addEventListener("change", model);
$("#proces").addEventListener("change", pijlen);
model();
