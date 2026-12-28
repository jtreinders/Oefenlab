/* Meetkundig construeren — tekenblad, gereedschap, oefenen en uitleg. De meetkunde staat in model.js. */
import { HULP } from './uitleghulp.js';
import {
  BREED, HOOG, afst, midden, snijpunten, klikpunten, isRecht, afstandTotLijn, voetpunt, beschrijf, zelfde,
  maakOpdracht, demo, stapNu, LEVELS, driehoek, omMiddelpunt as omM, inMiddelpunt as inM,
} from './model.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'construeren';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) {} };
const RUSTIG = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
const nl = (x, d = 1) => Number(x).toFixed(d).replace('.', ',');
const VAK = (getComputedStyle(document.body).getPropertyValue('--vak') || '#1d4fd8').trim() || '#1d4fd8';
const KL = {inkt: '#16233b', boog: '#64748b', raster: '#e2e8f0', raster5: '#cbd5e1', meet: '#b45309', goed: '#17703f', fout: '#b3261e', licht: '#94a3b8'};
const PX = 40;                                    // 1 cm = 40 eenheden in het beeld

/* =====================================================================
   TEKENBLAD
   ===================================================================== */
const SVG = $('#bord'), G_TEKEN = $('#teken'), G_PUNTEN = $('#punten'), G_VB = $('#voorbeeld');
const B = {
  gegeven: [], eigen: [],                         // objecten op het bord
  gereedschap: 'passer', gereed: ['passer', 'liniaal', 'loodlijn', 'meten', 'punt'],
  stap1: null,                                    // eerste klik: punt of lijn
  vast: false, straal: null,                      // passer: zelfde opening
  meting: null, markeer: [], muis: null,
  extraLabels: [],                                // namen die na een opdracht verschijnen (M, I, Z)
};
const alle = () => [...B.gegeven, ...B.eigen];
let PUNTEN = [];                                  // klikpunten met namen

function raster() {
  let s = `<rect x="0" y="0" width="640" height="480" fill="#fff"/>`;
  for (let x = 0; x <= BREED; x++) s += `<line x1="${x * PX}" y1="0" x2="${x * PX}" y2="480" stroke="${x % 5 ? KL.raster : KL.raster5}" stroke-width="1"/>`;
  for (let y = 0; y <= HOOG; y++) s += `<line x1="0" y1="${y * PX}" x2="640" y2="${y * PX}" stroke="${y % 5 ? KL.raster : KL.raster5}" stroke-width="1"/>`;
  $('#raster').innerHTML = s;
}
/** Een rechte lijn tot aan de rand van het bord, als lijnstuk in beeldcoördinaten. */
function totRand(o) {
  const d = {x: o.b.x - o.a.x, y: o.b.y - o.a.y}, ts = [];
  const tmin = o.soort === 'lijnstuk' || o.soort === 'straal' ? 0 : -Infinity, tmax = o.soort === 'lijnstuk' ? 1 : Infinity;
  if (o.soort === 'lijnstuk') return [o.a, o.b];
  for (const [p, q, rand] of [[o.a.x, d.x, 0], [o.a.x, d.x, BREED], [o.a.y, d.y, 0], [o.a.y, d.y, HOOG]]) if (Math.abs(q) > 1e-9) ts.push((rand - p) / q);
  const binnen = ts.map(t => ({t, x: o.a.x + t * d.x, y: o.a.y + t * d.y})).filter(p => p.x >= -1e-6 && p.x <= BREED + 1e-6 && p.y >= -1e-6 && p.y <= HOOG + 1e-6 && p.t >= tmin && p.t <= tmax).sort((a, b) => a.t - b.t);
  if (o.soort === 'straal') return [o.a, binnen.at(-1) || o.b];
  return binnen.length >= 2 ? [binnen[0], binnen.at(-1)] : [o.a, o.b];
}
const L = (p, q, stijl) => `<line x1="${p.x * PX}" y1="${p.y * PX}" x2="${q.x * PX}" y2="${q.y * PX}" ${stijl}/>`;
const halo = 'paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"';

function tekenObject(o, eigen) {
  if (o.soort === 'punt') return '';
  if (o.soort === 'cirkel') return `<circle cx="${o.m.x * PX}" cy="${o.m.y * PX}" r="${o.r * PX}" fill="none" stroke="${o.kleur || KL.boog}" stroke-width="${o.dik || 1.6}" ${o.dik ? '' : 'stroke-dasharray="1 0"'}/>`;
  const [p, q] = totRand(o);
  let s = L(p, q, `stroke="${eigen ? (o.kleur || VAK) : KL.inkt}" stroke-width="${eigen ? 2.2 : 3}" stroke-linecap="round"`);
  if (o.lood) {                                      // rechte-hoekje en eventueel het verlengde van de zijde
    const {voet, ref} = o.lood, d = {x: ref.b.x - ref.a.x, y: ref.b.y - ref.a.y}, n = Math.hypot(d.x, d.y), u = {x: d.x / n * 0.35, y: d.y / n * 0.35}, w = {x: (o.b.x - o.a.x), y: (o.b.y - o.a.y)}, m = Math.hypot(w.x, w.y);
    let v = {x: w.x / m * 0.35, y: w.y / m * 0.35};
    const naarPunt = {x: o.a.x - voet.x, y: o.a.y - voet.y}; if (v.x * naarPunt.x + v.y * naarPunt.y < 0) v = {x: -v.x, y: -v.y};
    s += `<path d="M${(voet.x + u.x) * PX} ${(voet.y + u.y) * PX} L${(voet.x + u.x + v.x) * PX} ${(voet.y + u.y + v.y) * PX} L${(voet.x + v.x) * PX} ${(voet.y + v.y) * PX}" fill="none" stroke="${VAK}" stroke-width="1.5"/>`;
    if (ref.soort === 'lijnstuk' && (voet.t < 0 || voet.t > 1)) s += L(voet.t < 0 ? ref.a : ref.b, voet, `stroke="${KL.inkt}" stroke-width="1.6" stroke-dasharray="6 5"`);
  }
  if (o.naam && o.soort === 'lijn') { const [, q2] = totRand(o); s += `<text x="${q2.x * PX - 18}" y="${q2.y * PX - 8}" font-size="18" font-style="italic" fill="${KL.inkt}" ${halo}>l</text>`; }
  return s;
}
function teken() {
  let s = '';
  B.gegeven.forEach(o => { s += tekenObject(o, false); });
  B.eigen.forEach(o => { s += tekenObject(o, true); });
  for (const m of B.markeer) s += tekenObject({...m, kleur: KL.goed, dik: 3}, true);
  if (B.meting) {
    const {p, q} = B.meting, mid = midden(p, q);
    s += L(p, q, `stroke="${KL.meet}" stroke-width="3" stroke-dasharray="2 4" stroke-linecap="round"`);
    s += `<text x="${mid.x * PX + 8}" y="${mid.y * PX - 8}" font-size="18" font-weight="700" fill="${KL.meet}" ${halo}>${nl(afst(p, q))} cm</text>`;
  }
  G_TEKEN.innerHTML = s;
  PUNTEN = klikpunten(alle());
  let n = 0;
  PUNTEN.forEach(p => { if (!p.naam) p.label = 'S' + (++n); });
  let ps = '';
  for (const p of PUNTEN) ps += p.naam ? `<circle cx="${p.x * PX}" cy="${p.y * PX}" r="4.5" fill="${KL.inkt}"/>` : `<circle cx="${p.x * PX}" cy="${p.y * PX}" r="3.5" fill="#fff" stroke="${KL.boog}" stroke-width="1.8"/>`;
  for (const o of B.gegeven.filter(o => o.soort === 'punt')) ps += `<text x="${o.x * PX + 9}" y="${o.y * PX - 9}" font-size="20" font-weight="700" fill="${KL.inkt}" ${halo}>${o.naam}</text>`;
  for (const e of B.extraLabels) ps += `<circle cx="${e.x * PX}" cy="${e.y * PX}" r="5" fill="${KL.goed}"/><text x="${e.x * PX + 9}" y="${e.y * PX - 9}" font-size="20" font-weight="700" fill="${KL.goed}" ${halo}>${e.naam}</text>`;
  if (B.stap1?.punt) ps += `<circle cx="${B.stap1.punt.x * PX}" cy="${B.stap1.punt.y * PX}" r="9" fill="none" stroke="${VAK}" stroke-width="3"/>`;
  if (B.stap1?.lijn) ps += tekenObject({...B.stap1.lijn, kleur: VAK, soort: B.stap1.lijn.soort}, true).replace(/stroke-width="[\d.]+"/, 'stroke-width="5" stroke-opacity=".45"');
  G_PUNTEN.innerHTML = ps;
  vulToetsenbord();
  tekenVoorbeeld();
}

/* ---------- klikken ---------- */
function naarCm(e) {
  const pt = SVG.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  const p = pt.matrixTransform(SVG.getScreenCTM().inverse());
  return {x: p.x / PX, y: p.y / PX};
}
function tolCm() { const m = SVG.getScreenCTM(); const schaal = m ? Math.hypot(m.a, m.b) : 1; return Math.max(0.3, 22 / (schaal * PX)); }
function dichtstePunt(p, tol = tolCm()) {
  let best = null, bd = tol;
  for (const q of PUNTEN) { const d = afst(p, q); if (d < bd) { bd = d; best = q; } }
  return best;
}
function dichtsteLijn(p, tol = tolCm()) {
  let best = null, bd = tol;
  for (const o of alle()) {
    if (!isRecht(o)) continue;
    const d = afstandTotLijn(p, o), v = voetpunt(p, o);
    if (o.soort === 'lijnstuk' && (v.t < -0.05 || v.t > 1.05)) continue;
    if (o.soort === 'straal' && v.t < -0.05) continue;
    if (d < bd) { bd = d; best = o; }
  }
  return best;
}
const GEREEDSCHAP = {
  passer: {naam: 'Passer', icoon: '<svg viewBox="0 0 24 24"><path d="M12 3v3M12 6l-6 15M12 6l6 15" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="5" r="2" fill="currentColor"/></svg>'},
  liniaal: {naam: 'Liniaal', icoon: '<svg viewBox="0 0 24 24"><rect x="2" y="9" width="20" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 9v3M10 9v2M14 9v3M18 9v2" stroke="currentColor" stroke-width="1.6"/></svg>'},
  loodlijn: {naam: 'Loodlijn', icoon: '<svg viewBox="0 0 24 24"><path d="M3 20h18M12 20V4" stroke="currentColor" stroke-width="2"/><path d="M12 16h4v4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'},
  meten: {naam: 'Meten', icoon: '<svg viewBox="0 0 24 24"><path d="M4 12h16M4 8v8M20 8v8" stroke="currentColor" stroke-width="2"/></svg>'},
  punt: {naam: 'Punt', icoon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>'},
};
const UITLEG_GEREEDSCHAP = {
  passer: () => B.vast && B.straal ? `Klik op een punt: daar komt een boog met opening ${nl(B.straal)} cm.` : B.stap1?.punt ? 'Klik waar de boog door moet gaan (of op een punt).' : 'Klik op het punt waar de passerpunt moet staan.',
  liniaal: () => B.stap1?.punt ? 'Klik op het tweede punt.' : 'Klik op het eerste punt van de lijn.',
  loodlijn: () => B.stap1?.lijn ? 'Klik op het punt waar de loodlijn door moet gaan.' : 'Klik op de lijn waar de loodlijn loodrecht op moet staan.',
  meten: () => B.stap1?.punt ? 'Klik op het tweede punt.' : 'Klik op het eerste punt.',
  punt: () => 'Klik ergens om een punt te zetten.',
};
function zetGereedschap(g) {
  if (!B.gereed.includes(g)) g = B.gereed[0];
  B.gereedschap = g; B.stap1 = null;
  $('#gereedschap').innerHTML = B.gereed.map(k => `<button type="button" data-g="${k}" aria-pressed="${k === g}">${GEREEDSCHAP[k].icoon}<span>${GEREEDSCHAP[k].naam}</span></button>`).join('');
  $('#gereedschap').querySelectorAll('button').forEach(b => b.onclick = () => zetGereedschap(b.dataset.g));
  $('#opening').hidden = g !== 'passer';
  $('#opening').setAttribute('aria-pressed', String(B.vast));
  $('#opening').textContent = B.vast && B.straal ? `Zelfde opening (${nl(B.straal)} cm)` : 'Zelfde opening';
  $('#kbLijnRij').hidden = g !== 'loodlijn';
  hint(UITLEG_GEREEDSCHAP[g]());
  teken();
}
$('#opening').onclick = () => { if (!B.straal) { hint('Teken eerst een boog: dan onthoudt de passer die opening.'); return; } B.vast = !B.vast; zetGereedschap('passer'); };
function hint(t) { const el = $('#bordHint'); if (el) el.textContent = t; }

function klik(p) {
  if (BEZIG) return;
  const g = B.gereedschap, punt = dichtstePunt(p);
  if (g === 'punt') { const namen = 'PQRSTUVWXYZ'; const naam = namen[B.eigen.filter(o => o.soort === 'punt').length % namen.length]; nieuw({soort: 'punt', x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10, naam}); return; }
  if (g === 'loodlijn' && !B.stap1) {
    const l = dichtsteLijn(p);
    if (!l) { hint('Klik precies op een lijn of zijde.'); return; }
    B.stap1 = {lijn: l}; hint(UITLEG_GEREEDSCHAP.loodlijn()); teken(); return;
  }
  if (g === 'loodlijn') {
    if (!punt) { hint('Klik op een punt: een gegeven punt of een snijpunt.'); return; }
    const ref = B.stap1.lijn, v = voetpunt(punt, ref), d = {x: ref.b.x - ref.a.x, y: ref.b.y - ref.a.y};
    const b = afst(punt, v) > 0.05 ? {x: v.x, y: v.y} : {x: punt.x - d.y, y: punt.y + d.x};
    B.stap1 = null; nieuw({soort: 'lijn', a: {x: punt.x, y: punt.y}, b, lood: {voet: v, ref}, mNaam: puntNaam(punt)}); return;
  }
  if (g === 'passer') {
    if (!B.stap1) {
      if (!punt) { hint('Zet de passerpunt op een punt: een gegeven punt of een snijpunt.'); return; }
      if (B.vast && B.straal) { nieuw({soort: 'cirkel', m: {x: punt.x, y: punt.y}, r: B.straal, mNaam: puntNaam(punt)}); return; }
      B.stap1 = {punt}; hint(UITLEG_GEREEDSCHAP.passer()); teken(); return;
    }
    const dichtbij = dichtstePunt(p, tolCm() * 0.6), doel = dichtbij || p, r = afst(B.stap1.punt, doel);
    if (r < 0.2) { hint('Die opening is te klein. Klik verder weg.'); return; }
    const m = B.stap1.punt; B.stap1 = null; B.straal = r;
    nieuw({soort: 'cirkel', m: {x: m.x, y: m.y}, r, mNaam: puntNaam(m)}); return;
  }
  // liniaal en meten: twee punten
  if (!punt) { hint('Klik op een punt: een gegeven punt of een snijpunt.'); return; }
  if (!B.stap1) { B.stap1 = {punt}; hint(UITLEG_GEREEDSCHAP[g]()); teken(); return; }
  if (zelfde(B.stap1.punt, punt, 0.05)) { hint('Kies een ander punt.'); return; }
  const a = B.stap1.punt; B.stap1 = null;
  if (g === 'meten') { B.meting = {p: a, q: punt}; hint(`${puntNaam(a)}${puntNaam(punt)} = ${nl(afst(a, punt))} cm`); teken(); naMeting(afst(a, punt)); return; }
  nieuw({soort: 'lijn', a: {x: a.x, y: a.y}, b: {x: punt.x, y: punt.y}});
}
const puntNaam = p => p.naam || p.label || 'een punt';
SVG.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.preventDefault(); klik(naarCm(e)); });
SVG.addEventListener('pointermove', e => { B.muis = naarCm(e); tekenVoorbeeld(); });
SVG.addEventListener('pointerleave', () => { B.muis = null; tekenVoorbeeld(); });
function tekenVoorbeeld() {
  let s = '';
  const p = B.muis;
  if (p && !BEZIG) {
    const g = B.gereedschap, punt = g === 'loodlijn' && !B.stap1 ? null : dichtstePunt(p);
    if (punt && g !== 'punt') s += `<circle cx="${punt.x * PX}" cy="${punt.y * PX}" r="11" fill="none" stroke="${VAK}" stroke-width="2" stroke-dasharray="3 3"/>`;
    const q = punt || p;
    if (g === 'passer' && B.stap1?.punt) s += `<circle cx="${B.stap1.punt.x * PX}" cy="${B.stap1.punt.y * PX}" r="${afst(B.stap1.punt, q) * PX}" fill="none" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="6 5"/>` + L(B.stap1.punt, q, `stroke="${VAK}" stroke-width="1" stroke-dasharray="3 3"`);
    if (g === 'passer' && !B.stap1 && B.vast && B.straal && punt) s += `<circle cx="${punt.x * PX}" cy="${punt.y * PX}" r="${B.straal * PX}" fill="none" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="6 5"/>`;
    if ((g === 'liniaal' || g === 'meten') && B.stap1?.punt) s += L(B.stap1.punt, q, `stroke="${g === 'meten' ? KL.meet : VAK}" stroke-width="1.5" stroke-dasharray="6 5"`);
    if (g === 'loodlijn' && !B.stap1) { const l = dichtsteLijn(p); if (l) s += tekenObject({...l}, true).replace(/stroke="[^"]+"/, `stroke="${VAK}"`).replace(/stroke-width="[\d.]+"/, 'stroke-width="6" stroke-opacity=".3"'); }
    if (g === 'loodlijn' && B.stap1?.lijn) { const ref = B.stap1.lijn, d = {x: ref.b.x - ref.a.x, y: ref.b.y - ref.a.y}; s += tekenObject({soort: 'lijn', a: q, b: {x: q.x - d.y, y: q.y + d.x}}, true).replace(/stroke-width="[\d.]+"/, 'stroke-width="1.5" stroke-dasharray="6 5"'); }
  }
  G_VB.innerHTML = s;
}

/* ---------- toetsenbord ---------- */
function vulToetsenbord() {
  const sel = $('#kbPunt'), oud = sel.value;
  sel.innerHTML = PUNTEN.map((p, i) => `<option value="${i}">${esc(p.naam || p.label)}${p.naam ? '' : ' – ' + esc(p.bron)}</option>`).join('');
  if (oud && +oud < PUNTEN.length) sel.value = oud;
  const rechten = alle().filter(isRecht), sl = $('#kbLijn');
  sl.innerHTML = rechten.map((o, i) => `<option value="${i}">${esc(o.naam ? (o.soort === 'lijnstuk' ? 'zijde ' + o.naam : o.naam) : o.soort === 'straal' ? `been door ${o.b.naam || '?'}` : o.lood ? 'loodlijn' : 'eigen lijn')}</option>`).join('');
}
$('#kbKies').onclick = () => { const p = PUNTEN[+$('#kbPunt').value]; if (!p) return; if (B.gereedschap === 'loodlijn' && !B.stap1) { hint('Kies eerst een lijn.'); return; } klik({x: p.x, y: p.y}); };
$('#kbKiesLijn').onclick = () => { const o = alle().filter(isRecht)[+$('#kbLijn').value]; if (!o) return; B.stap1 = {lijn: o}; hint(UITLEG_GEREEDSCHAP.loodlijn()); teken(); };

/* ---------- ongedaan maken en wissen ---------- */
$('#ongedaan').onclick = () => { if (BEZIG) return; B.stap1 = null; B.eigen.pop(); B.meting = null; naWijziging(null); teken(); };
$('#wis').onclick = () => { if (BEZIG) return; B.stap1 = null; B.eigen = []; B.meting = null; B.markeer = []; B.extraLabels = []; naWijziging(null); teken(); };

function nieuw(o) {
  B.eigen.push(o); B.meting = null;
  naWijziging(o);
  teken();
  hint(UITLEG_GEREEDSCHAP[B.gereedschap]());
}
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

/* =====================================================================
   TABBLADEN
   ===================================================================== */
let TAB = 'vrij', BEZIG = false;
const BORDEN = {};
function kiesTab(t) {
  if (TAB !== t) BORDEN[TAB] = {gegeven: B.gegeven, eigen: B.eigen, gereed: B.gereed, labels: B.extraLabels};
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  try { history.replaceState(null, '', location.pathname + location.search + '#' + t); } catch (e) {}
  stopDemo();
  render();
}
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
document.querySelector('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const bs = [...document.querySelectorAll('nav.tabs button')], i = bs.findIndex(b => b.dataset.tab === TAB);
  const j = (i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length; kiesTab(bs[j].dataset.tab); bs[j].focus();
});
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q && Q.soort === 'kennis');
  $('#score').hidden = !(TAB === 'oefen' && R && !R.klaar);
  if (TAB === 'uitleg') { renderUitleg(); WALK[W].doe(); return; }
  ({oefen: renderOefen, vrij: renderVrij})[TAB]();
}
function zetBord(gegeven, gereed) {
  B.gegeven = gegeven; B.eigen = []; B.stap1 = null; B.meting = null; B.markeer = []; B.extraLabels = [];
  B.gereed = gereed; zetGereedschap(gereed.includes(B.gereedschap) ? B.gereedschap : gereed[0]);
}
const bordHintHtml = '<p class="small" id="bordHint" aria-live="polite"></p>';

/* =====================================================================
   VRIJ PROBEREN
   ===================================================================== */
const STARTFIGUREN = {
  leeg: {naam: 'Leeg tekenblad', maak: () => []},
  lijnstuk: {naam: 'Lijnstuk AB', maak: () => { const A = P(4, 6, 'A'), Bp = P(11, 7, 'B'); return [{soort: 'lijnstuk', a: A, b: Bp, gegeven: true, naam: 'AB'}, A, Bp]; }},
  hoek: {naam: 'Hoek A', maak: () => { const A = P(3, 9, 'A'), Bp = P(12, 9.5, 'B'), C = P(9, 2.5, 'C'); return [{soort: 'straal', a: A, b: Bp, gegeven: true}, {soort: 'straal', a: A, b: C, gegeven: true}, A]; }},
  scherp: {naam: 'Scherpe driehoek ABC', maak: () => driehoek(zaad(7)).objs},
  stomp: {naam: 'Stompe driehoek ABC', maak: () => driehoek(zaad(11), true).objs},
  puntlijn: {naam: 'Punt P en lijn l', maak: () => [{soort: 'lijn', a: {x: 1, y: 9}, b: {x: 15, y: 8}, gegeven: true, naam: 'lijn l'}, P(7, 3, 'P')]},
};
const P = (x, y, naam) => ({soort: 'punt', x, y, naam, gegeven: true});
function zaad(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
let VRIJ = lees('vrij', 'scherp'); if (!STARTFIGUREN[VRIJ]) VRIJ = 'scherp';
let vrijEigen = null;
function herstelBord(t) {
  const b = BORDEN[t]; if (!b) return false;
  B.gegeven = b.gegeven; B.eigen = b.eigen; B.extraLabels = b.labels || []; B.stap1 = null; B.meting = null; B.markeer = []; B.gereed = b.gereed; zetGereedschap(B.gereedschap);
  return true;
}
function renderVrij() {
  if (!vrijEigen || vrijEigen.fig !== VRIJ) { zetBord(STARTFIGUREN[VRIJ].maak(), ['passer', 'liniaal', 'loodlijn', 'meten', 'punt']); vrijEigen = {fig: VRIJ}; BORDEN.vrij = null; }
  else if (!herstelBord('vrij')) zetBord(STARTFIGUREN[VRIJ].maak(), ['passer', 'liniaal', 'loodlijn', 'meten', 'punt']);
  caption('Vrij proberen', 'Construeer wat je wilt. Lijnen gaan alleen door punten die er al zijn.');
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Er zijn geen opgaven en geen score. Kies een figuur en construeer met het gereedschap onder het tekenblad. Met Meten meet je de afstand tussen twee punten.</p></div></details></div>
    <p><label for="vFig"><b>Begin met</b></label><br><select id="vFig">${Object.entries(STARTFIGUREN).map(([k, v]) => `<option value="${k}" ${k === VRIJ ? 'selected' : ''}>${v.naam}</option>`).join('')}</select></p>
    <h3>Gereedschap</h3>
    <ul>
      <li><b>Passer:</b> klik op een punt (de passerpunt) en dan waar de boog door moet gaan. <i>Zelfde opening</i> houdt de opening vast.</li>
      <li><b>Liniaal:</b> klik op twee punten. De lijn gaat door beide punten.</li>
      <li><b>Loodlijn</b> (geodriehoek): klik op een lijn en dan op een punt.</li>
      <li><b>Meten:</b> klik op twee punten. Eén hokje is 1 cm.</li>
      <li><b>Punt:</b> zet zelf een punt neer.</li>
    </ul>
    ${bordHintHtml}
    <h3>Probeer eens</h3>
    <ul class="small"><li>Construeer bij de driehoek alle drie de middelloodlijnen. Gaan ze door één punt?</li><li>Teken bij de stompe driehoek de drie hoogtelijnen. Waar snijden ze?</li><li>Zet bij lijnstuk AB een punt op de middelloodlijn en meet de afstanden tot A en tot B.</li></ul></section>`;
  $('#vFig').onchange = e => { VRIJ = e.target.value; bewaar('vrij', VRIJ); vrijEigen = null; renderVrij(); };
  hint(UITLEG_GEREEDSCHAP[B.gereedschap]());
}

/* =====================================================================
   OEFENEN
   ===================================================================== */
const SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const nrVan = id => LEVELS.findIndex(l => l.id === id) + 1;
const lv = () => LEVELS.find(l => l.id === R.level);

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) { if (BORDEN.oefen) { herstelBord('oefen'); BORDEN.oefen = null; } return renderOpdracht(); }
  B.gegeven = []; B.eigen = []; B.markeer = []; B.extraLabels = []; zetGereedschap('passer');
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  caption('Leerpad', 'Kies een onderdeel. Je construeert op het tekenblad.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp: alle stappen staan erbij. Gaat het goed, dan wordt de hulp minder.</p>
    <ol class="path">${LEVELS.map((l, i) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : i + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best != null ? `beste: ${p.best} van ${l.ronde}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; nieuweOpdracht(); }
function nieuweOpdracht() {
  const o = maakOpdracht(R.level);
  BORDEN.oefen = null;
  Q = {...o, misser: false, af: false, melding: null, laatsteFout: null};
  if (o.soort === 'kennis') {
    const d = demo(o.figuur); zetBord(d.gegeven, ['meten']); B.eigen = d.stappen.map(x => ({...x})); teken();
    caption('Meetkundige plaatsen', 'Het tekenblad laat een voorbeeld zien.');
  } else {
    zetBord(o.gegeven, o.gereedschap);
    caption(o.titel, o.opdracht);
  }
  render();
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function renderOpdracht() {
  const l = lv();
  let html = `<div class="qhead"><span>${nrVan(R.level)}. ${l.title} · opdracht ${R.i + 1} van ${l.ronde}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="ask">${esc(Q.titel)}</div><div class="big">${esc(Q.opdracht)}</div></div>`;
  if (Q.soort === 'kennis') {
    html += `<section class="card step"><div class="choices">${Q.keuze.map(k => `<button type="button" class="choice ${Q.af && k === Q.antwoord ? 'ok' : ''}" data-k="${esc(k)}" ${Q.af ? 'disabled' : ''}>${esc(k)}</button>`).join('')}</div>
      <div class="fb ${Q.af ? 'good' : ''}" id="fbK" aria-live="polite">${Q.af ? `<b>Goed!</b> ${esc(Q.uitleg)}` : ''}</div></section>`;
  } else {
    const nu = stapNu(Q, alle());
    if (R.support === 'full') html += `<ol class="stappen">${Q.stappen.map((s, i) => `<li class="${i < nu || Q.af ? 'af' : i === nu ? 'nu' : ''}"><span class="nr">${i < nu || Q.af ? '✓' : i + 1}</span><span>${esc(s.tekst)}${i === nu && !Q.af ? `<br><span class="small hand">${esc(s.hint)}</span>` : ''}</span></li>`).join('')}</ol>`;
    else if (R.support === 'medium' && !Q.af) html += `<div><button class="link hintbtn" type="button" id="hintKnop">Hint: wat is de volgende stap?</button><p class="hand" id="hintTekst" hidden>${esc(Q.stappen[Math.min(nu, Q.stappen.length - 1)].tekst)}</p></div>`;
    if (Q.vraag && (nu >= 1 || Q.af)) html += `<section class="card step"><h3>Meet en vul in</h3><form class="inrow" id="vraagForm"><label class="small" for="vraagIn" style="width:100%">${esc(Q.vraag.label)} in ${Q.vraag.eenheid}</label>
      <input id="vraagIn" inputmode="decimal" autocomplete="off" ${Q.af ? 'disabled' : ''} value="${esc(Q.invoer ?? '')}"><span class="eenheid">${Q.vraag.eenheid}</span><button class="btn" ${Q.af ? 'disabled' : ''}>Controleer</button></form></section>`;
    html += bordHintHtml;
    html += `<div class="fb ${Q.laatsteFout ? 'bad' : Q.af ? 'good' : ''}" id="fbC" aria-live="polite">${Q.laatsteFout ? `<b>Dat helpt niet.</b> ${esc(Q.laatsteFout)} Maak het ongedaan en probeer het opnieuw.` : Q.af ? `<b>Goed geconstrueerd!</b> ${esc(succesTekst())}` : ''}</div>`;
  }
  html += `<div id="nextwrap">${Q.af ? `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${R.i === lv().ronde - 1 ? 'Bekijk je resultaat' : 'Volgende opdracht →'}</button></div>` : ''}</div>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; render(); };
  $('#hintKnop') && ($('#hintKnop').onclick = () => { $('#hintTekst').hidden = false; $('#hintKnop').remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => kiesKennis(b));
  $('#vraagForm') && ($('#vraagForm').onsubmit = e => { e.preventDefault(); controleerMeting($('#vraagIn').value); });
  $('#verder') && ($('#verder').onclick = volgende);
  if (Q.soort !== 'kennis') hint(UITLEG_GEREEDSCHAP[B.gereedschap]());
}
function succesTekst() {
  return {afstand: 'De afstand meet je langs de loodlijn: dat is de kortste weg.', middelloodlijn: 'Elk punt op de middelloodlijn ligt even ver van A als van B.', bissectrice: 'Elk punt op de bissectrice ligt even ver van de twee benen.',
    omgeschreven: 'Het middelpunt M ligt even ver van A, B en C.', ingeschreven: 'Het middelpunt I ligt even ver van de drie zijden.', zwaartelijn: 'De zwaartelijn gaat naar het midden van de overstaande zijde.', hoogtelijn: Q.buiten ? 'Bij deze stompe driehoek valt de hoogtelijn buiten de driehoek.' : 'De hoogtelijn staat loodrecht op de overstaande zijde.'}[Q.soort] || '';
}
/** Na elke handeling op het bord. */
function naWijziging(nieuwObj) {
  if (TAB !== 'oefen' || !Q || Q.soort === 'kennis' || Q.af) return;
  Q.laatsteFout = null;
  if (nieuwObj) {
    const f = Q.fout(alle().slice(0, -1), nieuwObj);
    if (f) { Q.laatsteFout = f; Q.misser = true; }
  }
  const nu = stapNu(Q, alle()), klaar = Q.vraag ? false : nu >= Q.stappen.length;
  if (klaar) afronden();
  renderOpdracht();
  if (!Q.af && !Q.laatsteFout && nieuwObj) { const fb = $('#fbC'); if (fb) { fb.className = 'fb good'; fb.innerHTML = `<b>Goed.</b> ${nu < Q.stappen.length && R.support !== 'none' ? 'Volgende stap: ' + esc(Q.stappen[nu].tekst) : 'Ga verder.'}`; } }
}
function naMeting() { /* de meting zelf wordt niet nagekeken; de ingevulde waarde wel */ }
function controleerMeting(waarde) {
  const v = Number(String(waarde).trim().replace(',', '.').replace(/\s*cm$/i, ''));
  const fb = $('#fbC');
  if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = 'Vul een getal in, bijvoorbeeld 4,5.'; return; }
  Q.invoer = waarde;
  if (stapNu(Q, alle()) < 1) { fb.className = 'fb bad'; fb.innerHTML = '<b>Eerst de loodlijn.</b> De afstand meet je langs de loodlijn uit P op l.'; Q.misser = true; return; }
  if (Math.abs(v - Q.vraag.antwoord) <= Q.vraag.tol) { afronden(); renderOpdracht(); return; }
  Q.misser = true; fb.className = 'fb bad';
  fb.innerHTML = v > Q.vraag.antwoord ? '<b>Te groot.</b> Meet je wel langs de loodlijn? Elke andere weg is langer. Meet van P tot het voetpunt.' : '<b>Te klein.</b> Meet van P tot het snijpunt van de loodlijn met l. Eén hokje is 1 cm.';
}
function afronden() {
  if (Q.af) return;
  Q.af = true;
  const schoon = !Q.misser; R.res.push({ok: schoon, t: Q.titel}); schoon ? R.goed++ : R.fout++;
  Q.melding = adapt(schoon);
  // laat het belangrijke punt zien
  const A = alle().find(o => o.naam === 'A'), Bp = alle().find(o => o.naam === 'B'), C = alle().find(o => o.naam === 'C');
  if (Q.soort === 'omgeschreven' && A && Bp && C) B.extraLabels = [{...omM(A, Bp, C), naam: 'M'}];
  if (Q.soort === 'ingeschreven' && A && Bp && C) B.extraLabels = [{...inM(A, Bp, C), naam: 'I'}];
  if (Q.soort === 'middelloodlijn' && A && Bp) B.extraLabels = [{...midden(A, Bp), naam: 'M'}];
  teken();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
  caption('Goed geconstrueerd', succesTekst());
}
function kiesKennis(knop) {
  const fb = $('#fbK');
  if (knop.dataset.k === Q.antwoord) { afronden(); renderOpdracht(); return; }
  Q.misser = true; knop.classList.add('no'); knop.disabled = true;
  fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> Kijk naar het voorbeeld op het tekenblad.`;
}
function volgende() { R.i++; if (R.i >= lv().ronde) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweOpdracht(); $('#left').scrollIntoView?.({block: 'start'}); }
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; if (i < 2 && R.streak >= 2) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende opdracht krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende opdracht krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= lv().nodig) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  const l = lv();
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>foutloos</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= l.nodig ? `<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${l.nodig} van de ${l.ronde} opdrachten foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

/* =====================================================================
   UITLEG: het lab construeert zelf, stap voor stap
   ===================================================================== */
let gepauzeerd = false, demoTimers = [];
function zetPauze(p) { gepauzeerd = p; $('#pauze').setAttribute('aria-pressed', String(p)); $('#pauze').textContent = p ? 'Afspelen' : 'Pauzeren'; }
$('#pauze').onclick = () => zetPauze(!gepauzeerd);
function stopDemo() { demoTimers.forEach(clearTimeout); demoTimers = []; BEZIG = false; $('#pauze').hidden = true; }
function speelDemo(soort, tekstStappen) {
  stopDemo();
  const d = demo(soort);
  zetBord(d.gegeven, ['meten']);
  const lijst = d.stappen.map(x => ({...x}));
  if (RUSTIG) { B.eigen = lijst; teken(); return; }
  BEZIG = true; $('#pauze').hidden = false; zetPauze(false);
  let i = 0;
  const volgendeStap = () => {
    if (TAB !== 'uitleg') return stopDemo();
    if (gepauzeerd) { demoTimers.push(setTimeout(volgendeStap, 200)); return; }
    if (i >= lijst.length) { BEZIG = false; $('#pauze').hidden = true; return; }
    B.eigen.push(lijst[i++]); teken();
    if (tekstStappen && tekstStappen[i - 1]) caption(WALK[W].t, tekstStappen[i - 1]);
    demoTimers.push(setTimeout(volgendeStap, 1300));
  };
  demoTimers.push(setTimeout(volgendeStap, 600));
}
const WALK = [
  {id: 'construeren', t: '1. Construeren', p: 'Construeren is precies tekenen met alleen een <b>passer</b> en een <b>liniaal</b>. Voor een loodlijn gebruik je de <b>geodriehoek</b>. Je meet geen hoeken en rekent niets uit: de bogen van de passer bepalen waar de lijnen komen. Laat de bogen altijd staan: zo zie je hoe je het gedaan hebt.', doe: () => { stopDemo(); zetBord(STARTFIGUREN.lijnstuk.maak(), ['passer', 'liniaal']); }},
  {id: 'afstand', t: '2. Afstand van een punt tot een lijn', p: 'De <b>afstand</b> van punt P tot lijn l is de <b>kortste</b> afstand. Die meet je langs de <b>loodlijn</b>: de lijn door P die loodrecht op l staat. Elke andere weg van P naar l is langer.', doe: () => speelDemo('afstand')},
  {id: 'middelloodlijn', t: '3. De middelloodlijn', p: 'Zet de passer in A en neem een opening van <b>meer dan de helft van AB</b>. Teken een boog. Doe hetzelfde in B, met <b>dezelfde opening</b>. Trek een lijn door de twee snijpunten van de bogen. Die lijn staat loodrecht op AB en gaat door het midden: de <b>middelloodlijn</b>.', doe: () => speelDemo('middelloodlijn', ['Een boog om A.', 'Met dezelfde opening een boog om B.', 'Een lijn door de twee snijpunten: de middelloodlijn.'])},
  {id: 'even-ver-punten', t: '4. Even ver van A als van B', p: 'Elk punt op de middelloodlijn ligt <b>even ver van A als van B</b>. En elk punt dat even ver van A als van B ligt, ligt op de middelloodlijn. Daarom heet de middelloodlijn een <b>meetkundige plaats</b>. Probeer het in Vrij proberen met de meetlat.', doe: () => speelDemo('middelloodlijn')},
  {id: 'bissectrice', t: '5. De bissectrice', p: 'Zet de passer in het hoekpunt A en teken een boog die beide benen snijdt. Zet de passer in die twee snijpunten en teken, met <b>dezelfde opening</b>, twee bogen die elkaar snijden. De lijn van A door dat snijpunt deelt de hoek in twee gelijke delen: de <b>bissectrice</b>.', doe: () => speelDemo('bissectrice', ['Een boog om het hoekpunt A.', 'Een boog vanuit het snijpunt op het ene been.', 'Met dezelfde opening een boog vanuit het andere been.', 'De lijn van A door het snijpunt: de bissectrice.'])},
  {id: 'even-ver-lijnen', t: '6. Even ver van twee lijnen', p: 'Elk punt op de bissectrice ligt <b>even ver van de twee benen</b>. Je meet die afstanden langs de loodlijnen. De bissectrice is dus ook een meetkundige plaats.', doe: () => speelDemo('bissectrice')},
  {id: 'omgeschreven', t: '7. De omgeschreven cirkel', p: 'Construeer de middelloodlijnen van twee zijden. Hun snijpunt <b>M</b> ligt even ver van alle drie de hoekpunten. De cirkel om M door A gaat dus ook door B en C: de <b>omgeschreven cirkel</b>. Bij een stompe driehoek ligt M buiten de driehoek.', doe: () => speelDemo('omgeschreven', ['De middelloodlijn van AB.', 'De middelloodlijn van BC.', 'De cirkel om M door de hoekpunten.'])},
  {id: 'ingeschreven', t: '8. De ingeschreven cirkel', p: 'Construeer de bissectrices van twee hoeken. Hun snijpunt <b>I</b> ligt even ver van alle drie de zijden. Teken de loodlijn uit I op een zijde: het voetpunt geeft de straal. De cirkel om I raakt alle drie de zijden: de <b>ingeschreven cirkel</b>.', doe: () => speelDemo('ingeschreven', ['De bissectrice van hoek A.', 'De bissectrice van hoek B.', 'De cirkel om I die de zijden raakt.'])},
  {id: 'zwaartelijn', t: '9. De zwaartelijn', p: 'Een <b>zwaartelijn</b> gaat van een hoekpunt naar het <b>midden</b> van de overstaande zijde. Het midden vind je met de middelloodlijn. De drie zwaartelijnen gaan door één punt: het <b>zwaartepunt</b>.', doe: () => speelDemo('zwaartelijn')},
  {id: 'hoogtelijn', t: '10. De hoogtelijn', p: 'Een <b>hoogtelijn</b> is de loodlijn uit een hoekpunt op de overstaande zijde. Die teken je met de geodriehoek. Bij een stompe driehoek valt een hoogtelijn buiten de driehoek: dan teken je hem op het <b>verlengde</b> van de zijde.', doe: () => speelDemo('hoogtelijn')},
];
let W = 0;
function renderUitleg() {
  const w = WALK[W];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${WALK.length}<span class="wdots">${WALK.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === WALK.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === WALK.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wopnieuw">↻ Nog eens tekenen</button></div></section>
    <section class="card"><h2>Op een rij</h2><div class="tabelvak" style="overflow-x:auto"><table class="meters" style="width:100%;border-collapse:collapse">
      <tr><th style="text-align:left">Even ver van…</th><th style="text-align:left">ligt op / is</th></tr>
      <tr><td>twee punten A en B</td><td>de middelloodlijn van AB</td></tr>
      <tr><td>twee lijnen (benen van een hoek)</td><td>de bissectrice</td></tr>
      <tr><td>drie hoekpunten</td><td>M, middelpunt van de omgeschreven cirkel</td></tr>
      <tr><td>drie zijden</td><td>I, middelpunt van de ingeschreven cirkel</td></tr></table></div></section>`;
  const ga = i => { W = i; renderUitleg(); WALK[W].doe(); caption(WALK[W].t, WALK[W].p.replace(/<[^>]+>/g, '')); };
  $('#wvor').onclick = () => ga(W - 1); $('#wvol').onclick = () => ga(W + 1); $('#wopnieuw').onclick = () => ga(W);
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  UitlegHulp.koppel({gaNaar: id => { const i = WALK.findIndex(x => x.id === id); if (i >= 0) ga(i); }});
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav.tabs,details')) return;
  if (e.key === 'ArrowRight' && W < WALK.length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   START
   ===================================================================== */
raster();
const start = (location.hash || '').slice(1);
const terug = UitlegHulp.hervat();
if (terug) W = Math.max(0, WALK.findIndex(x => x.id === terug));
const begin = terug ? 'uitleg' : ['oefen', 'vrij', 'uitleg'].includes(start) ? start : 'vrij';
kiesTab(begin);

/* testhaak (alleen lezen en sturen voor browsertests) */
window.Construeren = {
  toestand: () => ({TAB, gereedschap: B.gereedschap, eigen: B.eigen.length, punten: PUNTEN.map(p => ({x: p.x, y: p.y, naam: p.naam || p.label})), Q: Q && {soort: Q.soort, af: Q.af, misser: Q.misser, stap: Q.stappen ? stapNu(Q, alle()) : null, antwoord: Q.antwoord, vraag: Q.vraag}, R: R && {i: R.i, goed: R.goed, klaar: !!R.klaar, support: R.support}}),
  gegeven: () => B.gegeven.map(o => ({...o})),
  klik: (x, y) => klik({x, y}), kiesLijn: i => { const o = alle().filter(isRecht)[i]; B.stap1 = {lijn: o}; },
  zetGereedschap, kiesTab, startRonde, nieuweOpdracht, zetOpening: v => { B.vast = v; },
  passer: (x, y, r) => { B.straal = r; B.vast = true; zetGereedschap('passer'); klik({x, y}); B.vast = false; },
};
