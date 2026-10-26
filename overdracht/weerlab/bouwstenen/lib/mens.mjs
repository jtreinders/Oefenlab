import { lokaal, pad, verloop, random } from "./basis.mjs";
export function huis(c, o = {}) {
  lokaal(c, o, () => {
    pad(
      c,
      [
        [-24, 2],
        [8, 12],
        [38, 3],
        [8, -6],
      ],
      "#273e3328",
    );
    pad(
      c,
      [
        [-20, 0],
        [-20, -28],
        [12, -28],
        [12, 0],
      ],
      "#eee2c3",
    );
    pad(
      c,
      [
        [12, 0],
        [12, -28],
        [28, -37],
        [28, -8],
      ],
      "#b5af98",
    );
    pad(
      c,
      [
        [-26, -27],
        [-4, -49],
        [17, -28],
      ],
      verloop(c, -20, -45, 15, -25, [
        [0, "#a76e51"],
        [1, "#764f40"],
      ]),
    );
    pad(
      c,
      [
        [-4, -49],
        [13, -58],
        [33, -38],
        [17, -28],
      ],
      "#714e42",
    );
    pad(
      c,
      [
        [-6, 0],
        [-6, -16],
        [3, -16],
        [3, 0],
      ],
      "#695f51",
    );
    for (const x of [-15, 6])
      pad(
        c,
        [
          [x, -20],
          [x + 5, -20],
          [x + 5, -13],
          [x, -13],
        ],
        "#54727a",
      );
  });
}
export function akker(c, o = {}) {
  lokaal(c, o, () => {
    const r = random(o.seed || 1),
      p = [
        [-70, 0],
        [-40, -30],
        [65, -22],
        [80, 8],
      ];
    pad(c, p, "#aaa16b");
    c.save();
    const shape = new Path2D();
    p.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
    shape.closePath();
    c.clip(shape);
    for (let i = 0; i < 20; i++) {
      const x = -80 + i * 10;
      pad(
        c,
        [
          [x, 15],
          [x + 35, -40],
        ],
        i % 3 ? "#667d43" : "#d4c085",
        2 + r() * 2,
      );
    }
    c.restore();
  });
}
