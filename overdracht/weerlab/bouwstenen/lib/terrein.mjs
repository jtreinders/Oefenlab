import { lokaal, random, pad, ovaal, verloop } from "./basis.mjs";
/** Een oppervlak in Canvas-coördinaten. Geen eigen bergsilhouet: dat blijft modelinvoer. */
export function berg(c, { punten = [], bodem = 360, seed = 1, ...o } = {}) {
  lokaal(c, o, () => {
    if (punten.length < 2) return;
    const r = random(seed),
      shape = new Path2D();
    punten.forEach(([x, y], i) =>
      i ? shape.lineTo(x, y) : shape.moveTo(x, y),
    );
    shape.lineTo(punten.at(-1)[0], bodem);
    shape.lineTo(punten[0][0], bodem);
    shape.closePath();
    c.fillStyle = verloop(c, punten[0][0], 0, punten.at(-1)[0], bodem, [
      [0, "#b5b98c"],
      [0.38, "#929e7b"],
      [0.58, "#596e61"],
      [1, "#b0ac7d"],
    ]);
    c.fill(shape);
    c.save();
    c.clip(shape);
    const top = Math.min(...punten.map((p) => p[1])),
      left = punten[0][0],
      right = punten.at(-1)[0];
    // Asymmetrische facetten op meerdere schalen; nooit een tegel of herhaald golfpatroon.
    for (let i = 0; i < 110; i++) {
      const x = left + r() * (right - left),
        y = top + r() * (bodem - top),
        w = 8 + r() * 70,
        h = 15 + r() * 100;
      pad(
        c,
        [
          [x, y],
          [x - w * 0.7, y + h],
          [x + w * 0.3, y + h * 0.8],
        ],
        i % 3 ? "#d4cda522" : "#283f3930",
      );
    }
    for (let i = 0; i < 3100; i++) {
      const x = left + r() * (right - left),
        y = top + r() * (bodem - top);
      pad(
        c,
        [
          [x, y],
          [x - 1 - r() * 7, y + 1 + r() * 4],
        ],
        i % 2 ? "#f0e6bb2a" : "#304c4126",
        0.4 + r() * 1.4,
      );
    }
    c.restore();
  });
}
export function rots(c, o = {}) {
  lokaal(c, o, () => {
    pad(
      c,
      [
        [-35, 0],
        [-29, -22],
        [-11, -44],
        [11, -49],
        [32, -22],
        [38, 0],
      ],
      verloop(c, -25, -40, 35, 0, [
        [0, "#c9c5ae"],
        [0.45, "#939b8c"],
        [1, "#596b65"],
      ]),
    );
    pad(
      c,
      [
        [-11, -44],
        [-3, -17],
        [11, -8],
        [32, -22],
        [11, -49],
      ],
      "#4a5c5659",
    );
    pad(
      c,
      [
        [-29, -22],
        [-3, -17],
        [11, -8],
        [38, 0],
      ],
      "#e5dcc066",
      1.3,
    );
  });
}
/** Wit accent: indicatie uit pakkettemperatuur, géén sneeuwvoorraad. */
export function sneeuwAccent(
  c,
  { punten = [], koud = [], seed = 1, ...o } = {},
) {
  lokaal(c, o, () => {
    const r = random(seed);
    for (let i = 0; i < punten.length - 1; i++) {
      if (!koud[i]) continue;
      const [x, y] = punten[i],
        [xx, yy] = punten[i + 1],
        d = 4 + r() * 10;
      pad(
        c,
        [
          [x, y],
          [xx, yy],
          [xx + 2, yy + d],
          [x, y + 3 + r() * 5],
        ],
        verloop(c, x, y, x + 4, y + d, [
          [0, "#fffef4"],
          [1, "#bfd3d3"],
        ]),
      );
    }
  });
}
export function ondergrond(c, o = {}) {
  lokaal(c, o, () => {
    const { breedte = 600, hoogte = 95, grondwater = 0.72, seed = 1 } = o,
      r = random(seed),
      kleuren = ["#c3b599", "#9a917e", "#b4aa94", "#797e73", "#aaa28d"];
    c.save();
    c.beginPath();
    c.rect(0, 0, breedte, hoogte);
    c.clip();
    c.fillStyle = kleuren[0];
    c.fillRect(0, 0, breedte, hoogte);
    for (let j = 1; j < 5; j++) {
      const p = [];
      for (let x = 0; x <= breedte + 8; x += 8)
        p.push([
          x,
          (j * hoogte) / 5 + Math.sin((x / breedte) * 4 + j) * hoogte * 0.05,
        ]);
      pad(c, [...p, [breedte + 8, hoogte], [0, hoogte]], kleuren[j]);
      pad(c, p, "#5e615550", 1);
    }
    for (let i = 0; i < 250; i++) {
      const x = r() * breedte,
        y = r() * hoogte;
      ovaal(c, x, y, 1 + r() * 4, 0.5 + r() * 1.5, "#4a4c4325");
    }
    if (grondwater !== null) {
      const y = Math.max(0, Math.min(1, grondwater)) * hoogte;
      c.fillStyle = "#267ca84d";
      c.fillRect(0, y, breedte, hoogte - y);
      pad(
        c,
        [
          [0, y],
          [breedte, y],
        ],
        "#267ca8",
        1.8,
      );
    }
    c.restore();
  });
}
