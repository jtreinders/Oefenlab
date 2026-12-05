// Modeltests Verkiezingen en coalitie.  node --test bronnen/verkiezingen/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/maatschappijleer/verkiezingen/model.js';

const speel = (seed, spelerZet) => {
  const s = M.nieuwSpel({ seed });
  for (let r = 0; r < 4; r++) { if (spelerZet) spelerZet(s); M.speelRonde(s, spelerZet ? 0 : -1); }
  return { s, u: M.uitslag(s) };
};

test('zelfde seed geeft hetzelfde spel', () => {
  assert.deepEqual(speel('abc').u.zetels, speel('abc').u.zetels);
});

test('elke uitslag verdeelt precies 150 zetels', () => {
  for (let t = 0; t < 50; t++) assert.equal(speel('z' + t).u.zetels.reduce((a, b) => a + b, 0), 150);
});

test('(volledig) balans over 400 spellen zonder speler: lichte voorsprong rechts/conservatief, maar niet altijd', () => {
  const N = 400; let R = 0, L = 0, groot = 0;
  for (let t = 0; t < N; t++) {
    const { s, u } = speel('balans' + t);
    let r = 0, l = 0;
    s.partijen.forEach((p, i) => { const b = M.blok(p); if (b === 'rechts') r += u.zetels[i]; if (b === 'links') l += u.zetels[i]; });
    if (r >= 76) R++; if (l >= 76) L++; if (Math.max(...u.zetels) >= 40) groot++;
  }
  assert.ok(R > L, `rechts ${R} moet vaker winnen dan links ${L}`);
  assert.ok(R / N < 0.85, `rechts wint te vaak: ${R / N}`);
  assert.ok(L / N > 0.1, `links wint te weinig: ${L / N}`);
  assert.ok(groot / N <= 0.05, `te vaak een partij met 40+ zetels: ${groot / N}`);
});

test('het start-landschap is versplinterd: geen partij boven 35 of onder 5 zetels', () => {
  for (const dg of ['ZP', 'LD']) {
    const u = M.uitslag(M.nieuwSpel({ seed: 's', doelgroep: dg }));
    u.zetels.forEach(z => assert.ok(z >= 5 && z <= 35, `start ${dg}: ${u.zetels}`));
  }
});

test('campagne voeren loont: een actieve speler wint gemiddeld zetels t.o.v. een speler die niets doet', () => {
  let winst = 0; const N = 60;
  for (let t = 0; t < N; t++) {
    const passief = speel('c' + t, () => {}).u.zetels[0];
    const actief = speel('c' + t, s => { M.doeActie(s, 0, 'krant'); M.doeActie(s, 0, 'deuren', { groep: 4 }); }).u.zetels[0];
    winst += actief - passief;
  }
  assert.ok(winst / N >= 2, `gemiddelde winst ${winst / N}`);
});

test('formatie: breekpunten, tevredenheid en praten', () => {
  const [SF, , , VK] = M.PARTIJEN;
  assert.equal(M.wilPraten(SF, VK), false, 'socialisten en rechts-liberalen liggen te ver uit elkaar');
  assert.equal(M.tevredenheid(SF, SF.prog), 100);
  assert.equal(M.stapTOp(SF, SF.prog).weg, false);
  const akkoord = SF.prog.map(() => 2);
  assert.equal(M.stapTOp(SF, akkoord).weg, true);
  const c = M.compromis([SF, VK], [30, 30]);
  assert.equal(c.length, M.THEMAS.length);
});

test('debat: een duidelijk antwoord helpt groepen dichtbij, ontwijken kost vertrouwen; exitpoll telt op tot 150', () => {
  const s = M.nieuwSpel({ seed: 'debat' });
  const p = s.partijen[0], v0 = p.vertrouwen;
  M.debatEffect(s, 0, 0, 'eigen');
  const dichtbij = M.GROEPEN.filter(g => Math.abs(g.pos[0] - p.prog[0]) < 1);
  assert.ok(dichtbij.length > 0 && dichtbij.every(g => (p.bonus[g.id] || 0) > 0));
  const q = s.partijen[1], w0 = q.vertrouwen;
  M.debatEffect(s, 1, 2, 'ontwijken');
  assert.ok(q.vertrouwen < w0);
  assert.ok(p.vertrouwen > v0);
  const ex = M.exitpoll(s, M.uitslag(s).zetels);
  assert.equal(ex.reduce((a, b) => a + b, 0), 150);
});

test('havo/vwo: 9 thema\'s, 5 dimensies, en een uitslag van 150 zetels', () => {
  const s = M.nieuwSpel({ seed: 'h', niv: 'havo' });
  assert.equal(M.themas(s).length, 9);
  assert.equal(M.dimensies(s).length, 5);
  s.partijen.forEach(p => { assert.equal(p.prog.length, 9); assert.equal(M.positie(p).length, 5); });
  for (let r = 0; r < 4; r++) M.speelRonde(s);
  assert.equal(M.uitslag(s).zetels.reduce((a, b) => a + b, 0), 150);
  assert.equal(M.compromis(s.partijen.slice(0, 3), [30, 30, 20]).length, 9);
});

test('meer spelers: speelRonde laat de computer niet spelen voor menselijke partijen', () => {
  const s = M.nieuwSpel({ seed: 'm', partijSpeler: 'SF' });
  const r = M.speelRonde(s, [0, 3]);
  const namen = r.verslag.map(v => v.tekst).join(' ');
  assert.ok(!namen.includes(s.partijen[0].naam + ':') && !namen.includes(s.partijen[3].naam + ':'));
  assert.ok(namen.includes(s.partijen[1].naam));
});
