// Animaties bij vergelijkingen in de hulpteksten: elk lab met een beeldspraak.js doet vanzelf mee.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readdirSync, existsSync, readFileSync } from 'node:fs';
const MAP = new URL('../../site/aardrijkskunde/', import.meta.url);
for (const lab of readdirSync(MAP).filter(m => existsSync(new URL(`${m}/beeldspraak.js`, MAP)))) test(`${lab}: elke animatie tekent, heeft tekst en wordt gebruikt`, async () => {
  const { BEELDSPRAAK } = await import(new URL(`${lab}/beeldspraak.js`, MAP)), hulp = readFileSync(new URL(`${lab}/uitleghulp.js`, MAP), 'utf8');
  for (const [naam, d] of Object.entries(BEELDSPRAAK)) { assert.ok(hulp.includes(`'${naam}'`), `${naam} wordt niet gebruikt`); assert.ok(d.naam && d.duur >= 6000);
    for (let i = 0; i <= 60; i++) { const r = d.teken(i / 60); assert.ok(!/NaN|undefined|Infinity/.test(r.svg + r.tekst), `${naam} op ${i / 60}`); assert.ok(r.tekst.length > 15); } }
});
