import assert from "node:assert/strict";
import { simuleer } from "../../../bronnen/weerlab/kern/pakketje.mjs";
import { modelbeeld } from "./lib/modelbeeld.mjs";
import { rivier } from "./lib/water.mjs";
import { procesPijl } from "./lib/pijlen.mjs";
for (const wind of ["aanlandig", "aflandig"])
  for (const berghoogte of [0, 1000, 2500, 3000])
    for (const rv of [1, 80, 100]) {
      const r = simuleer({ wind, berghoogte, rv }),
        voor = JSON.stringify(r),
        beeld = modelbeeld(r);
      assert.equal(JSON.stringify(r), voor, "adapter verandert kernuitkomst");
      assert.equal(beeld.length, r.punten.length);
      const origineel = [...r.punten].sort((a, b) => a.x - b.x);
      for (let i = 0; i < beeld.length; i++) {
        const p = beeld[i],
          q = origineel[i];
        assert.equal(p.nat, q.regen > 0.003 && q.x >= 12);
        assert.equal(p.koud, q.T <= 0 && q.z > 0);
        assert.equal(p.y, 350 - q.z * 0.09);
        if (i) assert.ok(p.x >= beeld[i - 1].x);
      }
      const beek = beeld.filter((p) => p.x >= 245 && p.x <= 460).reverse();
      for (let i = 1; i < beek.length; i++)
        assert.ok(beek[i].y >= beek[i - 1].y, "beek loopt omhoog");
    }
const context = { save() {}, restore() {}, translate() {}, scale() {} };
assert.throws(
  () =>
    rivier(context, {
      punten: [
        [0, 10],
        [1, 5],
      ],
    }),
  RangeError,
);
assert.throws(() => procesPijl({ soort: "onbekend" }), RangeError);
assert.throws(() => procesPijl({ punten: [[NaN, 1]] }), TypeError);
console.log(
  "48 modelvoorbeelden: projectie, neerslag/sneeuw, onveranderde kern en aflopende beek in orde.",
);
