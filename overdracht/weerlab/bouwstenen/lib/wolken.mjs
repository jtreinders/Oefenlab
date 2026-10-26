import { lokaal, random, ovaal, verloop } from "./basis.mjs";
/** Wolk is één gesloten contour; interne zachte schaduwen worden daarin geclipt.
 * type: stapel | laag | bui. Geen waterdamp of berekende wolkhoogte. */
export function wolk(c, o = {}) {
  lokaal(c, o, () => {
    const { type = "stapel", seed = 1, breedte = 220, hoogte = 90 } = o,
      r = random(seed),
      w = breedte,
      h = hoogte * (type === "laag" ? 0.48 : type === "bui" ? 1.25 : 1);
    const p = new Path2D();
    p.moveTo(-w * 0.48, h * 0.19);
    p.bezierCurveTo(
      -w * 0.61,
      -h * 0.12,
      -w * 0.36,
      -h * 0.5,
      -w * 0.24,
      -h * 0.34,
    );
    p.bezierCurveTo(
      -w * 0.25,
      -h * 0.76,
      -w * 0.02,
      -h * 0.83,
      w * 0.07,
      -h * 0.49,
    );
    p.bezierCurveTo(
      w * 0.24,
      -h * 0.73,
      w * 0.39,
      -h * 0.44,
      w * 0.38,
      -h * 0.21,
    );
    p.bezierCurveTo(
      w * 0.61,
      -h * 0.22,
      w * 0.58,
      h * 0.21,
      w * 0.38,
      h * 0.29,
    );
    p.bezierCurveTo(
      w * 0.13,
      h * 0.42,
      -w * 0.31,
      h * 0.4,
      -w * 0.48,
      h * 0.19,
    );
    p.closePath();
    c.save();
    c.shadowColor = "#40596b35";
    c.shadowBlur = 10;
    c.shadowOffsetY = 5;
    c.fillStyle = verloop(c, 0, -h * 0.7, 0, h * 0.4, [
      [0, "#fffef6"],
      [0.4, "#f1f3ed"],
      [0.74, type === "bui" ? "#adbfc4" : "#cbd7d7"],
      [1, "#8fa7b1"],
    ]);
    c.fill(p);
    c.restore();
    c.save();
    c.clip(p);
    for (let i = 0; i < 38; i++) {
      const x = (r() - 0.5) * w,
        y = (r() - 0.6) * h,
        rr = (12 + r() * 32) * (type === "laag" ? 0.8 : 1),
        g = c.createRadialGradient(x, y, 1, x, y, rr);
      g.addColorStop(0, i % 4 ? "#ffffff42" : "#587b8a1c");
      g.addColorStop(1, "#ffffff00");
      ovaal(c, x, y, rr, rr, g);
    }
    c.restore();
  });
}
