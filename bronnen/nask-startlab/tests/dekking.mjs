import { fmt } from "../src/js/core.js";
import assert from "node:assert/strict";
import {
  LEARNING_GOALS,
  EXPLANATIONS,
  ACTIVITIES,
} from "../src/js/learning-goals.js";
import { QUESTIONS, makeRound, correct } from "../src/js/questions.js";
import { MATERIALS, CONVERSIONS } from "../src/js/data.js";
const expected = [
  ...Array.from({ length: 3 }, (_, i) => `1.1.${i + 1}`),
  ...Array.from({ length: 4 }, (_, i) => `1.2.${i + 1}`),
  ...Array.from({ length: 4 }, (_, i) => `1.3.${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `1.4.${i + 1}`),
];
assert.deepEqual(Object.keys(LEARNING_GOALS), expected);
assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
for (const id of expected) {
  assert(
    EXPLANATIONS.some((s) => s.goals.includes(id) && s.text.length > 40),
    id + " mist uitleg",
  );
  assert(
    ACTIVITIES.some((a) => a.goals.includes(id)),
    id + " mist activiteit",
  );
  const variants = QUESTIONS.filter((q) => q.goals.includes(id));
  assert(variants.length >= 3, id + " mist vraagvarianten");
  assert(
    new Set(variants.map((q) => q.prompt)).size >= 3,
    id + " mist verschillende vragen",
  );
}
for (const x of [...EXPLANATIONS, ...ACTIVITIES, ...QUESTIONS]) {
  assert(x.goals.length);
  for (const id of x.goals) assert(LEARNING_GOALS[id], `Onbekend doel ${id}`);
}
assert.equal(fmt(0.0025), "0,0025");
assert.equal(fmt(35000), "35000");
for (const q of QUESTIONS) {
  if (q.type === "number") assert(correct(q, fmt(q.answer)), q.id + " afgeronde of onbruikbare weergave");
  assert(q.why.length > 10);
  if (q.options && !["match"].includes(q.type))
    assert(q.options.includes(q.answer), q.id);
  if (q.type === "number")
    assert(correct(q, String(q.answer).replace(".", ",")), q.id);
  if (q.type === "number") assert(!correct(q, ""), q.id + " leeg getal");
}
for (let n = 0; n < 100; n++)
  for (const m of ["A", "B", "C", "D", "E"]) {
    const round = makeRound(m);
    assert.equal(round.length, m === "E" ? 10 : 6);
    assert.equal(new Set(round.map((q) => q.id)).size, round.length);
    if (m === "E") assert.equal(new Set(round.map((q) => q.module)).size, 4);
    else
      for (const g of expected.filter((id) => LEARNING_GOALS[id].module === m))
        assert(round.some((q) => q.goals.includes(g)));
  }
assert.equal(MATERIALS.length, 12);
assert.equal(CONVERSIONS.length, 10);
console.log(
  `PASS: alle ${expected.length} leerdoelen met uitleg, activiteit en ≥3 vraagvarianten; ${QUESTIONS.length} vragen; 500 geldige rondes.`,
);

// De goedgekeurde ronde-1-uitbreiding blijft onderdeel van de bestaande bouwcontrole.
await import('./nieuw-vak.mjs');
await import('./onderzoeken.mjs');


await import('./practicum.mjs');
