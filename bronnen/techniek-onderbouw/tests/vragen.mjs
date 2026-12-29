/* Gedeelde controle voor de vraagmakers van de vier onderbouwroutes. */
import assert from 'node:assert/strict';
/** Toevalsgetallen met een vaste start, zodat een fout herhaalbaar is. */
export const dobbel = z => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const plat = t => String(t).replace(/<[^>]+>/g, '').trim();
export function controleerVragen(onderdelen, maakVraag, {n = 60, soorten = [], minstens = 6} = {}) {
  for (const o of onderdelen) for (const stand of ['veel', 'minder', 'geen']) {
    const sleutels = new Set();
    for (let i = 0; i < n; i++) {
      const Q = maakVraag(o.id, dobbel(i * 7919 + stand.length * 31 + o.id.length), stand), waar = `${o.id}/${stand}/${i}`;
      const {beeld, ...rest} = Q; assert.ok(beeld?.scene, waar + ': geen beeld');
      assert.doesNotMatch(JSON.stringify(rest), /undefined|NaN|\[object/, waar);
      assert.ok(Q.prompt && Q.samen && Q.tag && Q.stappen.length, waar + ': onvolledig');
      for (const st of Q.stappen) {
        assert.ok(st.vraag && st.hint, waar + ': stap zonder vraag of hint');
        if (st.soort === 'keuze') {
          assert.equal(st.opties.filter(x => x.ok).length, 1, waar + ': niet precies één goed antwoord');
          assert.ok(st.opties.length >= 2, waar + ': te weinig opties');
          assert.equal(new Set(st.opties.map(x => x.svg ? x.svg + x.t : plat(x.t))).size, st.opties.length, waar + ': dubbele optie');
        } else if (st.soort === 'getal') {
          assert.ok(Number.isFinite(st.antwoord), waar + ': antwoord is geen getal');
          for (const [w] of st.fouten || []) assert.ok(!Number.isNaN(w), waar);
          assert.ok(Math.abs(st.antwoord * 1000 - Math.round(st.antwoord * 1000)) < 1e-6, waar + ': antwoord heeft te veel decimalen: ' + st.antwoord);
        } else if (st.soort === 'volgorde') assert.equal(new Set(st.items).size, st.items.length, waar);
        else assert.ok(soorten.includes(st.soort), waar + ': onbekende soort ' + st.soort);
      }
      sleutels.add(Q.sleutel || Q.prompt);
    }
    assert.ok(sleutels.size >= minstens, `${o.id}/${stand}: maar ${sleutels.size} verschillende vragen`);
  }
}
export function controleerUitleg(walk, hulp, animaties) {
  const ids = walk.map(w => w.id); assert.equal(new Set(ids).size, ids.length);
  for (const w of walk) {
    assert.ok(w.t && w.p && w.b?.scene, w.id);
    const h = hulp[w.id]; assert.ok(h?.snap, `${w.id}: geen hulptekst`);
    for (const k of h.voorkennis || []) if (k.stap) assert.ok(ids.includes(k.stap), `${w.id}: voorkennis ${k.stap}`);
  }
  const html = JSON.stringify(hulp), gebruikt = [...html.matchAll(/data-uh-anim=\\"([\w-]+)/g)].map(m => m[1]);
  for (const g of gebruikt) assert.ok(animaties[g], 'animatie ontbreekt: ' + g);
  for (const [n, a] of Object.entries(animaties)) {
    assert.ok(gebruikt.includes(n), 'animatie wordt niet gebruikt: ' + n);
    assert.ok(a.naam && a.duur >= 3000 && a.fasen >= 2, n);
    for (let i = 0; i <= 40; i++) { const b = a.teken(i / 40); assert.ok(b.tekst, n); assert.doesNotMatch(b.svg, /NaN|undefined/, n + ' op ' + i / 40); }
    assert.notEqual(a.teken(0).svg, a.teken(1).svg, n + ' beweegt niet');
  }
}
/** Elke scène tekenen op een paar tijden; klein lettertype en kapotte getallen vallen zo op. */
export function controleerBeeld(teken, beelden) {
  for (const B of beelden) {
    const u = teken(B), s = [u.vast, u.boven, ...(u.los ? [0, .4, 1.7, 5, 30].map(t => u.los(t)) : [])].join(''); const naam = JSON.stringify(B).slice(0, 90);
    assert.ok(u.label, naam + ': geen beschrijving'); assert.doesNotMatch(s, /NaN|undefined|Infinity/, naam);
    for (const [, g] of s.matchAll(/font-size="([\d.]+)"/g)) assert.ok(+g >= 14, `${naam}: letter van ${g} px`);
  }
}
