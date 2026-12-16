import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessen } from '../../site/nederlands/taallabs/nt2/lessen.mjs';
import arabisch from '../../site/nederlands/taallabs/nt2/arabisch.mjs';
import syrisch from '../../site/nederlands/taallabs/nt2/syrisch.js';
import oekraiens from '../../site/nederlands/taallabs/nt2/oekraiens.js';
import russisch from '../../site/nederlands/taallabs/nt2/russisch.js';
import engels from '../../site/nederlands/taallabs/nt2/engels.js';
import spaans from '../../site/nederlands/taallabs/nt2/spaans.js';
import { gesprekken, vergelijk } from '../../site/nederlands/taallabs/gesprek/situaties.mjs';
import { langeGesprekken, TALEN } from '../../site/nederlands/taallabs/gesprek/lang.js';
import { voorbeelden } from '../../site/nederlands/taallabs/uitspraak/voorbeelden.mjs';
import { analyseer, toonhoogte } from '../../site/nederlands/taallabs/uitspraak/signaal.mjs';
import { norm } from '../../site/nederlands/taallabs/taal.mjs';
import { maakContext } from '../../site/nederlands/taallabs/grammatica/context.mjs';
import { meng, registreer } from '../../site/nederlands/taallabs/grammatica/mengen.mjs';

test('NT2 dekt het volledige alfabet, vier niveaus en de vakwoorden met passende Arabische steun', () => {
  assert.deepEqual(lessen.find(l=>l.id==='alfabet').kaarten.map(k=>k.antwoord).join(''), 'abcdefghijklmnopqrstuvwxyz');
  assert.deepEqual([...new Set(lessen.map(l=>l.niveau))], ['pre-A1','A1','A2','B1','vak']);
  assert.equal(arabisch.dir,'rtl');
  assert.match(arabisch.status,/controle nodig/);
  const ids = new Set();
  for (const l of lessen) {
    assert.ok(l.kaarten.length >= 6,l.id);
    assert.ok(arabisch.instructie[l.soort],l.id);
    assert.equal(arabisch.lessen[l.id].length,l.kaarten.length+2,l.id);
    for (const k of l.kaarten) {
      assert.ok(!ids.has(k.id),k.id); ids.add(k.id);
      if (k.blokken) {
        const zin = ` ${k.antwoord.replace(/\.$/,'')} `;
        assert.equal(k.blokken.slice().sort((a,b)=>zin.indexOf(` ${a} `)-zin.indexOf(` ${b} `)).join(' '),zin.trim(),k.id);
      } else assert.equal(new Set(k.opties.map(w=>norm(w))).size,3,k.id);
    }
  }
});

test('alle gesprekssituaties hebben twee afzonderlijke vervolgvragen en een grammaticale valkuil', () => {
  for (const rijen of Object.values(gesprekken)) {
    assert.equal(new Set(rijen.map(r=>r.id)).size,rijen.length);
    assert.equal(rijen.length,Object.values(gesprekken)[0].length);
    assert.ok(rijen.every(r=>r.takken.every(t=>t.afsluiting)),'elke route heeft een afsluiting');
    assert.deepEqual([...new Set(rijen.map(r=>r.niveau))],['A1','A2','B1']);
    for (const g of rijen) {
      assert.equal(new Set(g.takken.map(t=>t.vraag)).size,2,g.id);
      assert.equal(new Set(g.takken.map(t=>t.slot)).size,2,g.id);
      assert.ok(g.uitleg && g.takken.every(t=>t.register));
      assert.ok(g.takken.every(t=>norm(t.antwoord)!==norm(g.fout)));
    }
  }
});
test('vrije antwoorden worden alleen aan expliciete modelzinnen gekoppeld', () => {
  assert.equal(vergelijk('  J’ai mal à la gorge ! ',["J'ai mal à la gorge."],norm),0);
  assert.equal(vergelijk('Je souffre de la gorge.',["J’ai mal à la gorge."],norm),-1);
  assert.equal(vergelijk('Ich wohne in köln.', ['Ich wohne in Köln.'],t=>norm(t,true)),-1);
});

test('herhaling gaat naar het zwakke onderwerp zonder terugkerende duplicaten', () => {
  const bronnen = [{id:'A',items:[1,2,3]},{id:'B',items:[1,4,5]},{id:'C',items:[6,7]}];
  const h = {};
  registreer(h,'B',false); registreer(h,'B',false); registreer(h,'A',true);
  const resultaat = meng(bronnen,7,h,b=>b.items.slice(),x=>x,x=>x);
  assert.deepEqual(resultaat.slice(0,3).map(x=>x.bron.id),['B','C','A']);
  assert.deepEqual([...new Set(resultaat.map(x=>x.item))].sort(),[1,2,3,4,5,6,7]);
  registreer(h,'B',true); registreer(h,'B',true); registreer(h,'B',true);
  assert.deepEqual(h.B,{ gehad:5,herhaal:0 });
  assert.deepEqual(meng(bronnen,3,h,()=>[],x=>x),[]);
});

test('contextopgaven hebben bruikbare markeringen, unieke keuzes en volledige volgordes', () => {
  for (const taal of ['nl','en','de','fr']) {
    const lab = maakContext(taal);
    assert.deepEqual(lab.stappen.map(s=>s.vorm),['klik','kies','orden']);
    assert.equal(new Set(lab.stappen.flatMap(s=>s.zinnen.map(z=>z.split('|')[2]))).size,18);
    for (const stap of lab.stappen) {
      assert.equal(stap.zinnen.length,6);
      for (const ruw of stap.zinnen) {
        const [zin,antwoord,regel,opties,vraag] = ruw.split('|');
        assert.ok(vraag && lab.regels[regel],ruw);
        if (stap.vorm==='klik') assert.match(zin,/\[[^\]]+\]/);
        if (stap.vorm==='kies') {
          assert.equal(zin.split('___').length,2,ruw);
          assert.equal(opties.split(',').filter(o=>o===antwoord).length,1,ruw);
        }
        if (stap.vorm==='orden') assert.ok(zin.replace(/[.?!]$/,'').split(' ').length >= 3,ruw);
      }
    }
  }
});

test('ieder uitspraakpakket heeft klankparen, klemtoon, intonatie en ritme', () => {
  for (const rij of Object.values(voorbeelden)) {
    assert.deepEqual([...new Set(rij.map(v=>v.soort))],['Klanken en minimale paren','Klemtoon','Intonatie','Zinsritme']);
    assert.equal(rij.filter(v=>v.kanten.every(k=>k.stand && k.ipa)).length,3);
  }
});
test('signaalanalyse geeft tijd, energie en toonhoogte maar geen schatting bij stilte', () => {
  const hz = 8000, frames = 8000;
  const sinus = Float32Array.from({ length: frames },(_,i)=>0.62*Math.sin(2*Math.PI*200*i/hz));
  const meting = analyseer(sinus,hz);
  assert.equal(meting.duur,1);
  const midden = meting.frames[40];
  assert.ok(Math.abs(midden.toon-200)<1,midden.toon);
  const sterkste = midden.db.indexOf(Math.max(...midden.db))*hz/256;
  assert.ok(Math.abs(sterkste-200)<16,sterkste);
  assert.equal(toonhoogte(new Float32Array(256),hz),null);
  assert.equal(toonhoogte(new Float32Array(4),hz),null);
});

test('NT2-taalsteun in elke taal dekt alle lessen, kaarten en instructies', () => {
  for (const steun of [arabisch, syrisch, oekraiens, russisch, engels, spaans]) {
    assert.ok(['rtl','ltr'].includes(steun.dir),steun.naam);
    assert.match(steun.status,/controle nodig/,steun.naam);
    for (const soort of new Set(lessen.map(l=>l.soort))) assert.ok(steun.instructie[soort],`${steun.naam} ${soort}`);
    for (const l of lessen) {
      const v = steun.lessen[l.id];
      assert.equal(v?.length,l.kaarten.length+2,`${steun.naam} ${l.id}`);
      for (const t of v) assert.ok(typeof t === 'string' && t.trim(),`${steun.naam} ${l.id}`);
    }
  }
});

test('lange gesprekken: elke keuze leidt ergens heen, elke knoop is bereikbaar en elk einde heeft een afloop', () => {
  assert.deepEqual(TALEN, ['nl','en','de','fr']);
  for (const g of langeGesprekken) {
    const kn = g.knopen;
    assert.ok(kn.s, g.id);
    for (const [id, k] of Object.entries(kn)) {
      assert.equal(k.zegt.length, TALEN.length, `${g.id}/${id}`);
      if (!k.keuzes) { assert.ok(g.afloopen[id], `${g.id}/${id} heeft een afloop`); continue; }
      assert.ok(k.keuzes.length >= 2, `${g.id}/${id}`);
      for (const c of k.keuzes) { assert.ok(kn[c.naar], `${g.id}/${id} -> ${c.naar}`); assert.equal(c.tekst.length, TALEN.length); }
      assert.equal(k.fout.tekst.length, TALEN.length); assert.equal(k.fout.uitleg.length, TALEN.length);
      TALEN.forEach((t, i) => assert.ok(k.keuzes.every(c => norm(c.tekst[i]) !== norm(k.fout.tekst[i])), `${g.id}/${id} ${t}: fout is geen goed antwoord`));
    }
    const gezien = new Set(['s']), stapel = ['s'];
    while (stapel.length) for (const c of kn[stapel.pop()].keuzes || []) if (!gezien.has(c.naar)) { gezien.add(c.naar); stapel.push(c.naar); }
    assert.deepEqual([...gezien].sort(), Object.keys(kn).sort(), `${g.id}: alle knopen bereikbaar`);
    assert.ok(Object.keys(g.afloopen).length >= 3, `${g.id}: minstens drie aflopen`);
  }
});
