/* Technisch tekenen – eigen soorten stappen: hokjes kleuren, stapels bouwen en lijnen trekken op stippenpapier. Zie onderbouw/route.js voor de afspraken. */
import * as K from './kern.js';
import {isoStippen, isoPlek, isoLijn, optie, INKT} from './beeld.js';

/* pijltjestoetsen binnen een raster van knoppen */
function pijltjes(el, kolommen) {
  el.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowLeft: -1, ArrowDown: kolommen, ArrowUp: -kolommen}[e.key]; if (!d) return; const L = [...el.querySelectorAll('[data-v]')], i = L.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); e.stopPropagation(); L[i + d]?.focus(); });
}
const raster = {
  html: (st, S) => { S.v ||= st.doel.map(r => r.map(() => false)); const C = st.doel[0].length; return `<div class="hokjes ${st.wat}" style="--k:${C}" role="group" aria-label="Raster van ${st.doel.length} rijen en ${C} kolommen">${S.v.map((r, i) => r.map((v, j) => `<button type="button" data-v="${i},${j}" aria-pressed="${v}" aria-label="Rij ${i + 1}, kolom ${j + 1}"></button>`).join('')).join('')}</div><p class="small">Klik op een hokje om het te kleuren. Klik nog eens om het leeg te maken.</p><div class="actions"><button type="button" class="btn" data-kijk>Controleer</button><button type="button" class="btn sec" data-leeg>Alles leeg</button></div>`; },
  koppel: (el, st, S, api) => {
    pijltjes(el, st.doel[0].length);
    el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const [i, j] = b.dataset.v.split(',').map(Number); S.v[i][j] = !S.v[i][j]; b.setAttribute('aria-pressed', String(S.v[i][j])); });
    el.querySelector('[data-leeg]').onclick = () => { S.v = null; api.opnieuw('[data-v]'); };
    el.querySelector('[data-kijk]').onclick = () => {
      if (!S.v.flat().some(Boolean)) return api.meld('Kleur eerst een paar hokjes.');
      if (K.zelfde(S.v, st.doel)) return api.goed();
      if (K.zelfde(S.v, K.spiegel(st.doel))) return api.mis('Links en rechts zijn verwisseld. Je tekende het spiegelbeeld.');
      const tel = a => a.map(r => r.filter(Boolean).length), kol = a => a[0].map((_, j) => a.filter(r => r[j]).length), fout = kol(st.doel).map((n, j) => S.v.some((r, i) => r[j] !== st.doel[i][j]) ? j + 1 : 0).filter(Boolean);
      const n = tel(S.v).reduce((a, b) => a + b, 0), d = tel(st.doel).reduce((a, b) => a + b, 0);
      api.mis(`Kijk nog eens naar kolom ${fout.join(', ').replace(/, ([^,]*)$/, ' en $1')}. ${n > d ? 'Je kleurde te veel hokjes.' : n < d ? 'Je kleurde te weinig hokjes.' : 'Het aantal klopt wel.'}`);
    };
  },
  antwoord: st => `<span class="optsvg">${optie(st.doel, st.wat === 'snede' ? 'snede' : st.wat)}</span>`
};
const bouw = {
  html: (st, S) => { S.h ||= st.h.map(r => r.map(() => 0)); const ny = st.h.length, C = st.h[0].length; return `<p class="small">Dit is het model van boven. Klik om te stapelen: 1, 2, 3 en weer 0.</p><div class="hokjes boven getal" style="--k:${C}" role="group" aria-label="Bovenkant van je model">${Array.from({length: ny}, (_, i) => ny - 1 - i).map(y => S.h[y].map((v, x) => `<button type="button" data-v="${y},${x}" class="${v ? 'vol' : ''}" aria-label="Rij ${ny - y} van achter, kolom ${x + 1}: ${v} hoog">${v || ''}</button>`).join('')).join('')}</div><p class="small voorkant">▲ voorkant</p><div class="actions"><button type="button" class="btn" data-kijk>Controleer</button><button type="button" class="btn sec" data-leeg>Alles leeg</button></div>`; },
  koppel: (el, st, S, api) => {
    pijltjes(el, st.h[0].length); api.beeld({eigen: S.h});
    el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const [y, x] = b.dataset.v.split(',').map(Number); S.h[y][x] = (S.h[y][x] + 1) % 4; api.opnieuw(`[data-v="${y},${x}"]`); });
    el.querySelector('[data-leeg]').onclick = () => { S.h = null; api.opnieuw('[data-v]'); };
    el.querySelector('[data-kijk]').onclick = () => {
      if (!S.h.flat().some(Boolean)) return api.meld('Zet eerst een paar blokjes neer.');
      const fout = afwijkend(S.h, st.h); if (!fout.length) return api.goed();
      api.mis(`Nog niet gelijk: ${fout.map(w => 'het ' + K.NAAM[w]).join(', ').replace(/, ([^,]*)$/, ' en $1')}. ${fout.length < 3 ? 'De rest klopt.' : ''}`);
    };
  },
  antwoord: st => `<table class="telblad" aria-label="Hoogte per plek van boven gezien">${[...st.h].reverse().map(r => `<tr>${r.map(v => `<td>${v || '·'}</td>`).join('')}</tr>`).join('')}</table><span class="small">Van boven gezien, voorkant onder. Andere bouwsels met dezelfde aanzichten zijn ook goed.</span>`
};
/** Welke aanzichten van bouwsel a wijken af van die van b? Beide zijn hoogtekaarten van dezelfde grootte. */
export function afwijkend(a, b) {
  const hoog = Math.max(1, ...a.flat(), ...b.flat()), M = h => ({...K.stapel(h), nz: hoog});
  return K.AANZICHTEN.filter(w => !K.zelfde(K.aanzicht(M(a), w), K.aanzicht(M(b), w)));
}

/* Lijnen trekken op stippenpapier: klik op twee stippen, sleep, of gebruik de pijltjestoetsen en Enter. */
export const stippen = {
  html: (st, S) => {
    const doel = [...K.isolijnen(K.stapel(st.h))];
    S.vast ||= doel.slice(0, Math.round(doel.length * (st.deel || 0))); S.eigen ||= []; S.cur ||= [0, 0];
    return `<svg class="stippen" viewBox="0 40 300 280" tabindex="0" role="application" aria-label="Stippenpapier. Pijl rechts en links lopen schuin omhoog, pijl omhoog en omlaag recht. Enter begint of eindigt een lijn."></svg><div class="ol-sr" aria-live="polite" data-meld></div>
      <p class="small">Klik op een stip en dan op een andere stip. ${S.vast.length ? 'De grijze lijnen staan er al.' : 'Het maakt niet uit waar op het papier je begint.'} Dezelfde lijn nog eens trekken haalt hem weg.</p>
      <div class="actions"><button type="button" class="btn" data-kijk>Controleer</button><button type="button" class="btn sec" data-terug>Laatste lijn weg</button><button type="button" class="btn sec" data-leeg>Alles weg</button></div>`;
  },
  koppel: (el, st, S, api) => {
    const svg = el.querySelector('svg'), meld = t => { el.querySelector('[data-meld]').textContent = t; }, doel = K.isolijnen(K.stapel(st.h));
    let van = null, muis = null;
    const D = isoStippen(7), alle = () => new Set([...S.vast, ...S.eigen.flat()]);
    const teken = () => { const c = isoPlek(S.cur); svg.innerHTML = isoLijn(new Set(S.eigen.flat()), INKT, 4) + isoLijn(new Set(S.vast), '#7d8ca6', 4) + (van && muis ? `<path d="M${isoPlek(van).join(' ')}L${muis.join(' ')}" stroke="#8a5a00" stroke-width="3" stroke-dasharray="6 5"/>` : '') + D.map(p => { const [x, y] = isoPlek(p), aan = van && p.join() === van.join(); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${aan ? 8 : 4}" fill="${aan ? '#8a5a00' : '#475569'}"/>`; }).join('') + (document.activeElement === svg && svg.matches(':focus-visible') ? `<circle cx="${c[0]}" cy="${c[1]}" r="12" fill="none" stroke="#16233b" stroke-width="3"/>` : ''); };
    const wissel = (a, b) => { const s = K.stukjes(a, b); if (!s) { if (a.join() !== b.join()) api.meld('Die lijn loopt niet langs de stippen. Teken recht omhoog of schuin langs een rij stippen.'); return; }
      const er = alle(); if (s.every(e => er.has(e))) S.eigen = S.eigen.map(L => L.filter(e => !s.includes(e))).filter(L => L.length); else S.eigen.push(s.filter(e => !er.has(e))); meld(`${S.eigen.length} lijnen getekend.`); };
    const kiesPunt = p => { if (!van) { van = p; meld('Lijn begonnen.'); } else { wissel(van, p); van = null; } muis = null; teken(); };
    const pos = e => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; };
    const dichtbij = q => { let b = null, d = 20; for (const p of D) { const [x, y] = isoPlek(p), a = Math.hypot(x - q[0], y - q[1]); if (a < d) { d = a; b = p; } } return b; };
    let neer = null;
    svg.onpointerdown = e => { const p = dichtbij(pos(e)); if (!p) return; neer = p; S.cur = p; kiesPunt(p); try { svg.setPointerCapture(e.pointerId); } catch (_) { /* oude browser */ } };
    svg.onpointermove = e => { if (!van) return; muis = pos(e); teken(); };
    svg.onpointerup = e => { const p = dichtbij(pos(e)); if (van && neer && p && p.join() !== neer.join()) { S.cur = p; kiesPunt(p); } neer = null; };
    svg.onfocus = svg.onblur = teken;
    svg.onkeydown = e => { const d = {ArrowRight: [1, 0], ArrowLeft: [0, 1], ArrowUp: [1, 1], ArrowDown: [-1, -1]}[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); const p = [S.cur[0] + d[0], S.cur[1] + d[1]]; if (D.some(q => q.join() === p.join())) S.cur = p; else meld('Rand van het papier.'); teken(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kiesPunt(S.cur); } else if (e.key === 'Escape') { van = null; teken(); } };
    el.querySelector('[data-terug]').onclick = () => { S.eigen.pop(); teken(); };
    el.querySelector('[data-leeg]').onclick = () => { S.eigen = []; van = null; teken(); };
    el.querySelector('[data-kijk]').onclick = () => {
      if (!S.eigen.length) return api.meld('Trek eerst een paar lijnen.');
      const u = K.kijkNa(alle(), doel); if (u.goed) return api.goed();
      api.mis(u.mist && u.teveel ? `Er ${u.mist === 1 ? 'ontbreekt 1 stukje' : `ontbreken ${u.mist} stukjes`} en er ${u.teveel === 1 ? 'staat 1 stukje' : `staan ${u.teveel} stukjes`} verkeerd.` : u.mist ? `Er ${u.mist === 1 ? 'ontbreekt nog 1 stukje' : `ontbreken nog ${u.mist} stukjes`} lijn.` : `Er ${u.teveel === 1 ? 'staat 1 stukje' : `staan ${u.teveel} stukjes`} lijn te veel. Teken geen lijn die je niet kunt zien.`);
    };
    teken();
  },
  antwoord: st => { const plek = p => isoPlek(p); return `<svg class="stippen klein" viewBox="0 40 300 280" role="img" aria-label="De goede isometrische tekening">${isoStippen(7).map(p => { const [x, y] = plek(p); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#94a3b8"/>`; }).join('')}${isoLijn(K.isolijnen(K.stapel(st.h)), INKT, 4)}</svg>`; }
};
export const SOORTEN = {raster, bouw, stippen};
