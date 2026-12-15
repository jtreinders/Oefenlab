// Tests voor Oefenen (leerpad) en de gedeelde werkvorm van Weer en klimaat.
// node --test bronnen/weerlab/tests/oefenen.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {maakLevels, maakToeval} from '../didactiek/oefenen.mjs';
import {beginWerkvorm} from '../werkvorm.mjs';
import {trekRonde, getalGoed} from '../../../site/aardrijkskunde/oefenmotor.js';
import {VUISTREGEL} from '../kern/eenheden.mjs';
import {simuleer} from '../kern/pakketje.mjs';

const LEERDOELEN = ['afkoelen', 'regenschaduw', 'kringloop', 'landschap', 'klimaat'];
const pools = zaad => maakLevels(maakToeval(zaad)).map(l => l.vragen());

test('vijf niveaus, van stijgende lucht tot alles door elkaar', () => {
  const levels = maakLevels(maakToeval(1));
  assert.deepEqual(levels.map(l => l.title), ['Stijgende lucht koelt af', 'Loef, lij en föhn', 'De waterkringloop', 'Klimaten, neerslag en wind', 'Alles door elkaar']);
  for (const l of levels) assert.ok(l.desc.length > 10 && l.title.length > 3);
});

test('elke vraag is volledig en heeft gerichte feedback', () => {
  for (let zaad = 1; zaad <= 40; zaad++) for (const pool of pools(zaad)) {
    assert.ok(pool.length >= 6, 'genoeg vragen voor een ronde van zes');
    assert.equal(new Set(pool.map(q => q.id)).size, pool.length, 'unieke id per pool');
    for (const q of pool) {
      assert.ok(LEERDOELEN.includes(q.ld), `${q.id}: leerdoel uit de bank`);
      assert.ok(q.v && q.hint && q.uitleg, `${q.id}: vraag, hint en uitleg`);
      assert.ok(!/undefined|NaN/.test(q.v + q.hint + q.uitleg), `${q.id}: geen lege waarden`);
      if (q.soort === 'getal') {
        assert.ok(Number.isFinite(q.antwoord) && q.antwoord !== 0, `${q.id}: antwoord`);
        assert.ok(q.fouten.length >= 2, `${q.id}: bekende denkfouten`);
        for (const [w, fb] of q.fouten) {
          assert.ok(!getalGoed(w, q.antwoord, q.marge), `${q.id}: denkfout ${w} mag niet goed gerekend worden`);
          assert.ok(fb.length > 20);
        }
        assert.ok(getalGoed(q.antwoord, q.antwoord, q.marge));
        assert.ok(!getalGoed(q.antwoord + (q.eenheid === 'm' ? 50 : 1), q.antwoord, q.marge), `${q.id}: een stap ernaast is fout`);
      } else {
        assert.ok(q.fout.length >= 2, `${q.id}: minstens twee afleiders`);
        const opties = [q.goed, ...q.fout.map(f => f[0])];
        assert.equal(new Set(opties).size, opties.length, `${q.id}: geen dubbele opties`);
        for (const [, fb] of q.fout) assert.ok(fb.length > 20, `${q.id}: feedback per fout antwoord`);
      }
    }
  }
});

test('alle leerdoelen van de bank komen aan bod', () => {
  const ld = new Set(pools(3).flat().map(q => q.ld));
  assert.deepEqual([...ld].sort(), [...LEERDOELEN].sort());
});

test('rekenvragen volgen de vuistregels', () => {
  const alle = Array.from({length: 30}, (_, i) => pools(i + 1).flat()).flat();
  const droog = alle.find(q => q.id.startsWith('afk-droog-'));
  const [, t0, h] = droog.id.match(/afk-droog-(\d+)-(\d+)/).map(Number);
  assert.equal(droog.antwoord, t0 - h / 100 * VUISTREGEL.droog);
  const top = alle.find(q => q.id.startsWith('fohn-top-'));
  const [, a, b, c] = top.id.match(/fohn-top-(\d+)-(\d+)-(\d+)/).map(Number);
  assert.equal(top.antwoord, a - b / 100 * VUISTREGEL.droog - (c - b) / 100 * VUISTREGEL.nat);
  const lij = alle.find(q => q.id.startsWith('fohn-lij-'));
  const [, berg, tTop] = lij.id.match(/fohn-lij-(\d+)-(-?\d+)/).map(Number);
  assert.equal(lij.antwoord, tTop + berg / 100 * VUISTREGEL.droog);
});

test('modelvragen kloppen met de rekenkern en de uitleg', () => {
  const alle = Array.from({length: 40}, (_, i) => pools(i + 1).flat()).flat();
  for (const q of alle.filter(q => q.id.startsWith('fohn-kant-'))) {
    const [, wind, berg] = q.id.match(/fohn-kant-(\w+)-(\d+)/);
    const s = simuleer({berghoogte: +berg, wind, rv: wind === 'aanlandig' ? 85 : 80, rvLand: 80}).samenvatting;
    assert.ok(s.regenLoef > s.regenLij, `${q.id}: loef natter dan lij`);
    assert.ok(!q.goed.includes('achter de berg'), `${q.id}: goede kant is de loefzijde`);
  }
  for (const q of alle.filter(q => q.id.startsWith('fohn-hoog-'))) assert.equal(q.goed, 'Er valt meer regen', q.id);
  for (const q of alle.filter(q => q.id.startsWith('afk-vocht-'))) {
    const hoog = q.id.split('-').pop();
    assert.ok(q.goed.startsWith(`Bij ${hoog} %`), `${q.id}: vochtigere lucht geeft een lagere wolk`);
  }
});

test('een nieuwe ronde herhaalt niet direct dezelfde vraag', () => {
  const levels = maakLevels(maakToeval(7));
  for (const level of levels) {
    let vorige = [], laatste = null;
    for (let ronde = 0; ronde < 10; ronde++) {
      const qs = trekRonde(level.vragen(), 6, vorige, laatste);
      assert.equal(qs.length, 6);
      assert.equal(new Set(qs.map(q => q.id)).size, 6, 'geen vraag twee keer in één ronde');
      assert.notEqual(qs[0].id, laatste, 'eerste vraag is niet de vorige laatste vraag');
      vorige = qs.map(q => q.id); laatste = qs[5].id;
    }
  }
});

test('werkvorm: URL, dan hervatten, anders Vrij proberen', () => {
  assert.equal(beginWerkvorm('', '', null), 'vrij');
  assert.equal(beginWerkvorm('', '', 'uitleg'), 'uitleg');
  assert.equal(beginWerkvorm('', '', 'onzin'), 'vrij');
  assert.equal(beginWerkvorm('?tab=oefen', '', 'uitleg'), 'oefenen');
  assert.equal(beginWerkvorm('?tab=uitleg', '', 'oefenen'), 'uitleg');
  assert.equal(beginWerkvorm('', '#oefenen', 'vrij'), 'oefenen');
  assert.equal(beginWerkvorm('?deel=wereld', '#regio=amazone', 'oefenen'), 'oefenen');
});
