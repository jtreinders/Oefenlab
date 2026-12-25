// Modeltests fase 5 (regeren).  node --test bronnen/verkiezingen/tests/regeren.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/maatschappijleer/verkiezingen/model.js';
import * as R from '../../../site/maatschappijleer/verkiezingen/regeren.js';

const P = id => M.PARTIJEN.find(p => p.id === id);

test('Eerste Kamer heeft 75 zetels en meerderheid 38', () => {
  const ek = R.eersteKamer([30, 20, 25, 15, 10, 20, 10, 10, 10]);
  assert.equal(ek.reduce((a, b) => a + b, 0), 75);
  assert.equal(R.EK_MEERDERHEID, 38);
});

test('begroting: zonder keuzes ≈ 2,8% tekort; meer uitgeven maakt het tekort groter', () => {
  const nu = R.begroting([0, 0, 0, 0]);
  assert.ok(Math.abs(nu.tekortPct - 2.79) < 0.02);
  assert.ok(!nu.brief);
  const meer = R.begroting([1, 1, 0, 1]);
  assert.ok(meer.tekortPct > 3 && meer.brief, 'meer zorg, uitkeringen en politie: boven 3%');
  assert.ok(R.begroting([0, 0, 1, 0]).tekortPct < nu.tekortPct, 'meer belasting: kleiner tekort');
});

test('wensen van partijen passen bij hun programma', () => {
  assert.equal(R.wensBegroting(P('SF'), 0), 1, 'socialisten willen meer zorg');
  assert.equal(R.wensBegroting(P('VK'), 0), -1, 'rechts-liberalen willen minder zorggeld');
  assert.equal(R.wensBegroting(P('TO'), 3), 1, 'conservatieven willen meer politie');
  assert.ok(R.steunNaBegroting(70, P('SF'), [1, 1, 1, 0]) > 70);
  assert.ok(R.steunNaBegroting(70, P('SF'), [-1, -1, -1, 0]) < 70);
});

test('stemgedrag: coalitie voor, oppositie alleen als de wet hen dichterbij brengt', () => {
  const wet = { thema: 3, waarde: 1, novelle: 0 }; // strenger migratiebeleid
  assert.ok(R.stemtVoor(P('OL'), wet, true), 'coalitiediscipline');
  assert.ok(!R.stemtVoor(P('OL'), wet, false));
  assert.ok(R.stemtVoor(P('TO'), wet, false));
  assert.ok(!R.stemtVoor({ prog: [0, 0, 0, 0, 0, 0] }, wet, false), 'wie "zoals nu" wil, stemt tegen');
  const st = R.stemming([P('OL'), P('TO')], [40, 35], wet, []);
  assert.equal(st.voor, 35);
  assert.ok(!st.aangenomen);
});

test('novelle maakt de wet één stap zachter', () => {
  assert.deepEqual(R.novelle({ thema: 0, waarde: -2, novelle: 0 }), { thema: 0, waarde: -1, novelle: 1 });
  assert.equal(R.novelle({ thema: 0, waarde: 0, novelle: 0 }), null);
});

test('Statenverkiezing: regeringspartijen verliezen gemiddeld', () => {
  let voor = 0, na = 0;
  for (const seed of ['a', 'b', 'c', 'd', 'e', 'f']) {
    const s = M.nieuwSpel({ seed, partijSpeler: 'VK' });
    const coal = [3, 4, 5];
    const u = M.uitslag(s);
    voor += coal.reduce((a, i) => a + u.zetels[i], 0);
    const ps = R.statenverkiezing(s, coal, [0, 0, 0, 0], false);
    na += coal.reduce((a, i) => a + ps.tk[i], 0);
    assert.equal(ps.ek.reduce((a, b) => a + b, 0), 75);
  }
  assert.ok(na < voor);
});

test('crisis alleen bij lage steun', () => {
  const s = M.nieuwSpel({ seed: 'x', partijSpeler: 'VK' });
  const akk = [1, 1, 1, 0, 0, 0];
  assert.equal(R.crisis(s, [4, 5], { 4: 80, 5: 70 }, akk), null);
  const c = R.crisis(s, [4, 5], { 4: 80, 5: 50 }, akk);
  assert.equal(c.partner, 5);
  assert.ok(c.ernstig);
  assert.equal(Math.abs(c.eis - akk[c.thema]), 1);
});

test('formatie toont 75 versus 76: exact één voorbeeldzetel wisselt zonder spelmodel te wijzigen', async()=>{
  const {readFileSync}=await import('node:fs');
  const {halfrond,stoelStraal,MEERDERHEID,heeftMeerderheid}=await import('../../../site/maatschappijleer/zetels-verdelen/zetels.js');
  const html=readFileSync(new URL('../../../site/maatschappijleer/verkiezingen/index.html',import.meta.url),'utf8');
  const bron=html.slice(html.indexOf('function coalitieVoorbeeld()'),html.indexOf('function fFormatie()'));
  const kaart=new Function('STOEL','STR','MEERDERHEID',bron+'return coalitieVoorbeeld();')(halfrond(150,400),stoelStraal(150,400),MEERDERHEID);
  const svgs=[...kaart.matchAll(/<svg .*?<\/svg>/gs)].map(m=>m[0]);
  assert.equal(svgs.length,2);
  assert.equal(heeftMeerderheid(75),false);
  assert.equal(heeftMeerderheid(76),true);
  const kleuren=svgs.map(s=>[...s.matchAll(/<circle cx="[^"]+" cy="[^"]+" r="[^"]+" fill="(#236795|#dce2e9)"/g)].map(m=>m[1]));
  assert.ok(kleuren.every(c=>c.length===150));
  assert.deepEqual(kleuren.map(c=>c.filter(k=>k==='#236795').length),[75,76]);
  assert.equal(kleuren[0].filter((k,i)=>k!==kleuren[1][i]).length,1);
  assert.match(kaart,/75\/150 · geen meerderheid/);
  assert.match(kaart,/76\/150 · wel meerderheid/);
  assert.match(kaart,/afspraken maken over hun beleid/);
  assert.match(html.slice(html.indexOf('function fFormatie()'),html.indexOf('// onderhandelen')),/\$\{coalitieVoorbeeld\(\)\}/);
});
