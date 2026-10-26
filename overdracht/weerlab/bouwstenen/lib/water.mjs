import { lokaal, random, pad, verloop } from "./basis.mjs";
export function golf(c, o = {}) {
  lokaal(c, o, () => {
    const { breedte = 85, hoogte = 6 } = o;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(
      breedte * 0.3,
      -hoogte,
      breedte * 0.45,
      hoogte * 0.4,
      breedte * 0.66,
      -hoogte * 0.3,
    );
    c.bezierCurveTo(breedte * 0.8, -hoogte * 0.7, breedte * 0.9, 0, breedte, 0);
    c.strokeStyle = o.kleur || "#e3f3ebaa";
    c.lineWidth = o.dikte || 1.3;
    c.stroke();
  });
}
export function zee(c, o = {}) {
  lokaal(c, o, () => {
    const { breedte = 260, hoogte = 110, seed = 1 } = o,
      r = random(seed);
    c.fillStyle = verloop(c, breedte, 0, 0, hoogte, [
      [0, "#8dc6c4"],
      [0.25, "#53a2b2"],
      [1, "#245f80"],
    ]);
    c.fillRect(0, 0, breedte, hoogte);
    c.save();
    c.beginPath();
    c.rect(0, 0, breedte, hoogte);
    c.clip();
    for (let i = 0; i < 95; i++)
      golf(c, {
        x: r() * breedte,
        y: r() * hoogte,
        breedte: 8 + r() * 44,
        hoogte: 1 + r() * 3,
        dikte: 0.4 + r(),
        kleur: i % 4 ? "#e8f5e67a" : "#164c6b45",
      });
    c.restore();
  });
}
/** Points in downstream order, supplied by adapter. Reject upward segments. */
export function rivier(c, { punten = [], breedte = 6, ...o } = {}) {
  lokaal(c, o, () => {
    for (let i = 1; i < punten.length; i++)
      if (punten[i][1] < punten[i - 1][1] - 0.01)
        throw new RangeError("Rivier moet bergaf lopen (Canvas-y neemt toe).");
    pad(c, punten, "#e4e9d2", breedte + 3);
    pad(c, punten, "#267ca8", breedte);
    pad(
      c,
      punten.map(([x, y]) => [x - 1, y]),
      "#b5dfe0",
      Math.max(0.7, breedte * 0.23),
    );
  });
}
/** Neerslag alleen binnen expliciete boven-/ondergrens, intensiteit 0..1. */
export function neerslag(c, o = {}) {
  lokaal(c, o, () => {
    const {
        breedte = 200,
        hoogte = 100,
        intensiteit = 0.6,
        sneeuw = false,
        seed = 1,
      } = o,
      r = random(seed),
      n = Math.round(62 * Math.max(0, Math.min(1, intensiteit)));
    for (let i = 0; i < n; i++) {
      const x = r() * breedte,
        y = r() * Math.max(0, hoogte - 9);
      if (sneeuw) {
        for (let j = 0; j < 3; j++) {
          const a = (j * Math.PI) / 3,
            dx = Math.cos(a) * 3,
            dy = Math.sin(a) * 3;
          pad(
            c,
            [
              [x - dx, y - dy],
              [x + dx, y + dy],
            ],
            "#f4faff",
            1.2,
          );
        }
      } else
        pad(
          c,
          [
            [x, y],
            [x - 0.8, y + 5.5],
          ],
          "#377c9c99",
          1.1,
        );
    }
  });
}
