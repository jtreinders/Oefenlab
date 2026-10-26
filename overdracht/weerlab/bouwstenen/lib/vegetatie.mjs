import { lokaal, random, pad, ovaal, verloop } from "./basis.mjs";
/** Voet ligt op (x,y); soort: den | loof | slank. Grootte en zaad zijn decoratief. */
export function boom(c, o = {}) {
  lokaal(c, o, () => {
    const { soort = "den", seed = 1 } = o,
      r = random(seed);
    ovaal(c, 12, 2, 23, 4, "#243d3625");
    pad(
      c,
      [
        [-3, 0],
        [-2, -60],
        [2, -60],
        [4, 0],
      ],
      "#675440",
    );
    if (soort === "den") {
      for (let j = 0; j < 7; j++) {
        const y = -91 + j * 11,
          w = 7 + j * 3.3;
        const p = [[0, y - 10]];
        for (let k = 0; k < 6; k++)
          p.push([-w + k * w * 0.4, y + 16 + r() * 5]);
        p.push([w, y + 10], [0, y - 10]);
        pad(
          c,
          p,
          verloop(c, -w, y, w, y + 20, [
            [0, "#75945d"],
            [0.4, "#426e50"],
            [1, "#244d40"],
          ]),
        );
      }
    } else {
      const slim = soort === "slank",
        w = slim ? 16 : 34;
      for (let i = 0; i < 7; i++) {
        const y = -34 - i * 7;
        pad(
          c,
          [
            [0, -14],
            [(-1) ** i * w * 0.7, y],
            [0, y - 12],
          ],
          "#685c44",
          1.8,
        );
      }
      for (let i = 0; i < 62; i++) {
        const a = r() * Math.PI * 2,
          rr = Math.sqrt(r()),
          x = Math.cos(a) * w * rr,
          y = -62 + Math.sin(a) * (slim ? 44 : 32) * rr;
        ovaal(
          c,
          x,
          y,
          5 + r() * 8,
          5 + r() * 8,
          verloop(c, x - 6, y - 8, x + 7, y + 9, [
            [0, "#9baa67"],
            [0.4, "#628850"],
            [1, "#315d43"],
          ]),
        );
      }
    }
  });
}
export function struik(c, o = {}) {
  lokaal(c, o, () => {
    const r = random(o.seed || 3);
    ovaal(c, 7, 1, 36, 4, "#243d3620");
    for (let i = 0; i < 26; i++) {
      const x = (r() - 0.5) * 65,
        y = -5 - r() * 18;
      ovaal(c, x, y, 7 + r() * 8, 5 + r() * 6, i % 3 ? "#567f50" : "#91a565");
    }
  });
}
export function gras(c, o = {}) {
  lokaal(c, o, () => {
    const r = random(o.seed || 5);
    for (let i = 0; i < 45; i++) {
      const x = (r() - 0.5) * (o.breedte || 110),
        h = 4 + r() * 13;
      pad(
        c,
        [
          [x, 0],
          [x + (r() - 0.5) * 9, -h],
        ],
        i % 3 ? "#697f47" : "#9da56b",
        0.7 + r(),
      );
    }
  });
}
