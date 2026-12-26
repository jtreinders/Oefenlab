/* Lab Periodiek systeem: ontstaan, kern en grenzen. */
import { maakKernbeeld } from '../../gedeeld/kernbeeld.js';
import { ELEMENTEN, BIJ_Z, BIJ_SYM, NUCLIDEN, SOORT_NAAM, VERVAL, atoomVoor, vervalInfo, hoofdVerval, isotopen, naamVan, notatieVan, vergelijking, tijd } from '../../gedeeld/kernhulp.js';
import * as P from './platen.js';
import { EIG_Z } from '../../gedeeld/eigenschappen.js';
import { ONDERDELEN, LEVELS } from './inhoud.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const APP = 'periodiek-systeem';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const later = (fn, ms) => (window.OefenlabAnimatie ? window.OefenlabAnimatie.timeout(fn, ms) : setTimeout(fn, ms));
const stopLater = id => { if (id == null) return; if (window.OefenlabAnimatie) window.OefenlabAnimatie.clear(id); else clearTimeout(id); };
const hoofd = t => t.charAt(0).toUpperCase() + t.slice(1);

/* ---------- het beeld ---------- */
const beeld = maakKernbeeld($('#kernbeeld'), { element: atoomVoor(79) });
let HUIDIG = 'Au-197', verberg = false;
function atoomVanNaam(naam) {
  const x = NUCLIDEN[naam];
  if (x) return { ...atoomVoor(x.Z, x.A, { info: vervalInfo(naam) }), kernNaam: naam };
  const [s, A] = naam.split('-');
  return atoomVoor(BIJ_SYM[s].Z, +A);
}
function toonKern(naam, { wolk, verval } = {}) {
  HUIDIG = naam;
  $('#plaat').hidden = true;
  const a = atoomVanNaam(naam);
  a.verberg = verberg;
  beeld.zet(a);
  if (wolk !== undefined) zetWeergave(wolk ? 'wolk' : 'schillen');
  $('#vbar').hidden = false;
  vervalKnop();
  if (verval) later(() => { if (HUIDIG === naam && $('#plaat').hidden) doeVerval(); }, 900);
}
function toonPlaat(spec) {
  const { plaat, ...o } = spec;
  $('#plaat').innerHTML = P[plaat](o);
  $('#plaat').hidden = false;
  $('#verval').disabled = true;
  $('#vbar').hidden = true;
}
function toonBeeld(b) { if (!b) return; if (b.plaat) toonPlaat(b); else toonKern(b.kern, b); }
function caption(f, t = '') { $('#caption').innerHTML = `<div class="f">${f}</div>${t ? `<div class="hand">${t}</div>` : ''}`; }
function zetWeergave(w) {
  beeld.weergave(w);
  document.querySelectorAll('[data-w]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.w === w)));
}
document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => zetWeergave(b.dataset.w));
$('#lijnen').onchange = e => beeld.banen(e.target.checked);
function vervalKnop() {
  const v = hoofdVerval(HUIDIG);
  const knop = $('#verval');
  knop.disabled = !v || !$('#plaat').hidden || verberg;
  knop.textContent = v ? `Laat vervallen (${VERVAL[v[0]].kort})` : 'Stabiel: vervalt niet';
}
let naVerval = null;
function doeVerval() {
  const v = hoofdVerval(HUIDIG);
  if (!v || beeld.bezig()) return;
  const van = HUIDIG;
  $('#verval').disabled = true;
  caption(`${naamVan(van)}: ${VERVAL[v[0]].naam}`, 'Kijk naar de grote kern rechts.');
  beeld.verval(v[0], () => {
    const tekst = vergelijking(van, v[0], v[1]);
    if (v[1] !== 'SF' && NUCLIDEN[v[1]]) toonKern(v[1]);
    else vervalKnop();
    caption(tekst, v[1] === 'SF' ? 'De kern is in twee kleinere kernen gesplitst.' : `Er is ${VERVAL[v[0]].straling} vrijgekomen. Nieuwe kern: ${naamVan(v[1])} (${vervalInfo(v[1])}).`);
    if (naVerval) naVerval(van, v);
  });
}
$('#verval').onclick = doeVerval;

/* ---------- tabbladen ---------- */
let TAB = 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => {
  TAB = b.dataset.tab; stopLater(speel); speel = null;
  document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  render();
});
document.querySelector('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const knoppen = [...document.querySelectorAll('nav.tabs button')], i = knoppen.indexOf(document.activeElement);
  if (i < 0) return;
  const n = knoppen[(i + (e.key === 'ArrowRight' ? 1 : knoppen.length - 1)) % knoppen.length];
  n.focus(); n.click();
});
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  if (TAB !== 'oefen' && verberg) { verberg = false; }
  naVerval = null;
  ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
}

/* =================== Vrij proberen =================== */
const V = Object.assign({ modus: 'element', kleur: 'soort', acht: false, Z: 79, naam: 'Au-197', bouwZ: 6, bouwN: 6, b: 0, d: 7 }, lees('vrij', {}));
let reeksLog = [];
const bewaarV = () => bewaar('vrij', { modus: V.modus, kleur: V.kleur, acht: V.acht, Z: V.Z, naam: V.naam, bouwZ: V.bouwZ, bouwN: V.bouwN, b: V.b, d: V.d });

function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Klik een element aan en bekijk de kern. Is de kern instabiel, laat hem dan vervallen. Of bouw zelf een kern, of laat in de fusiemachine twee kernen botsen.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score.</p>
    <div class="pick"><div class="picklabel">Wat wil je doen?</div>
      <div class="pickrow"><select id="vmodus" aria-label="Wat wil je doen?">
        <option value="element">Bekijk een element</option><option value="bouw">Bouw een kern</option><option value="fusie">Fusiemachine: maak een nieuw element</option></select></div></div>
    <div id="vinhoud"></div></section>`;
  $('#vmodus').value = V.modus;
  $('#vmodus').onchange = e => { V.modus = e.target.value; bewaarV(); renderVrij(); };
  ({ element: vrijElement, bouw: vrijBouw, fusie: vrijFusie })[V.modus]();
}

/* --- het periodiek systeem als knoppen --- */
function rijKolom(el) { const [k, r] = P.cel(el); return [k, r <= 7 ? r : r + 1]; }   // f-rijen: rij 10 en 11
function ptHtml() {
  let h = '';
  for (const el of ELEMENTEN) {
    const [k, r] = rijKolom(el);
    h += `<button type="button" style="grid-column:${k};grid-row:${r};background:${P.kleurVan(el, V.kleur)}" data-z="${el.Z}" aria-pressed="${el.Z === V.Z}" tabindex="${el.Z === V.Z ? 0 : -1}" aria-label="${esc(hoofd(el.naam))}, atoomnummer ${el.Z}"><small>${el.Z}</small><b>${el.sym}</b></button>`;
  }
  h += `<span class="verwijs" style="grid-column:3;grid-row:6">57–71</span><span class="verwijs" style="grid-column:3;grid-row:7">89–103</span>`;
  if (V.acht) h += `<span class="leeg" style="grid-column:1;grid-row:8">119</span><span class="leeg" style="grid-column:2;grid-row:8">120</span><span class="g8" style="grid-row:8">g-blok vanaf ± 121 (voorspeld)</span>`;
  else h += `<span class="leeg" style="grid-column:1;grid-row:8" title="Element 119 is nog niet gemaakt">119?</span>`;
  h += `<span class="ruimte" style="grid-row:9"></span>`;
  return `<div class="pt-wrap"><div class="pt" role="group" aria-label="Periodiek systeem: kies een element">${h}</div></div>
    <div class="pt-legenda">${P.legendaVan(V.kleur).map(([t, k]) => `<span><i style="background:${k}"></i>${t}</span>`).join('')}</div>`;
}
function vrijElement() {
  $('#vinhoud').innerHTML = `<div class="inrow" style="margin-top:6px"><label class="small" for="vkleur">Kleur de vakjes naar</label>
      <select id="vkleur">${Object.entries(P.KLEURMODI).map(([k, m]) => `<option value="${k}">${m.naam}</option>`).join('')}</select>
      <label class="small" style="display:inline-flex;gap:6px;align-items:center;min-height:44px;white-space:nowrap;width:auto"><input type="checkbox" id="vacht" style="width:20px;height:20px" ${V.acht ? 'checked' : ''}> Periode 8 (voorspeld)</label></div>
    ${ptHtml()}<div id="detail"></div>`;
  $('#vkleur').value = V.kleur;
  $('#vkleur').onchange = e => { V.kleur = e.target.value; bewaarV(); vrijElement(); };
  $('#vacht').onchange = e => { V.acht = e.target.checked; bewaarV(); vrijElement(); };
  const pt = $('#vinhoud .pt');
  pt.querySelectorAll('button').forEach(b => b.onclick = () => kiesElement(+b.dataset.z));
  pt.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const huidig = BIJ_Z[+document.activeElement.dataset.z]; if (!huidig) return;
    let [k, r] = rijKolom(huidig);
    for (let stap = 0; stap < 20; stap++) {
      k += d[0]; r += d[1];
      if (k < 1 || k > 18 || r < 1 || r > 11) break;
      const doel = ELEMENTEN.find(x => { const [a, b] = rijKolom(x); return a === k && b === r; });
      if (doel) { const knop = pt.querySelector(`[data-z="${doel.Z}"]`); pt.querySelectorAll('button').forEach(x => x.tabIndex = -1); knop.tabIndex = 0; knop.focus(); break; }
    }
  });
  detail();
  toonKern(V.naam);
  caption(`${hoofd(naamVan(V.naam))}`, vervalInfo(V.naam));
  naVerval = (van, v) => { reeksLog.push({ van, v }); if (v[1] !== 'SF' && NUCLIDEN[v[1]]) { V.naam = v[1]; V.Z = NUCLIDEN[v[1]].Z; bewaarV(); markeer(); } detail(); };
}
function markeer() {
  document.querySelectorAll('#vinhoud .pt button').forEach(b => { const ja = +b.dataset.z === V.Z; b.setAttribute('aria-pressed', String(ja)); b.tabIndex = ja ? 0 : -1; });
}
function kiesElement(Z) {
  const el = BIJ_Z[Z];
  V.Z = Z; V.naam = el.std || `${el.sym}-${Math.round(2.5 * Z)}`; reeksLog = []; bewaarV();
  markeer(); detail(); toonKern(V.naam);
  caption(hoofd(naamVan(V.naam)), vervalInfo(V.naam));
}
function detail() {
  const el = BIJ_Z[V.Z], iso = isotopen(V.Z);
  const opties = iso.map(k => `<option value="${k}" ${k === V.naam ? 'selected' : ''}>${esc(naamVan(k))} · ${esc(vervalInfo(k))}</option>`).join('');
  $('#detail').innerHTML = `<div class="card" style="margin-top:12px"><h3>${hoofd(el.naam)} (${el.sym})</h3>
    <dl class="info-el"><dt>Atoomnummer</dt><dd>${el.Z} (= ${el.Z} protonen)</dd>
      <dt>Atoommassa</dt><dd>${el.massa ? String(el.massa).replace('.', ',') + ' u' : 'geen vaste waarde (alleen radioactieve kernen)'}</dd>
      <dt>Plaats</dt><dd>periode ${el.p}, ${el.blok === 'f' ? 'f-rij (groep 3)' : 'groep ' + el.g}, ${el.blok}-blok</dd>
      <dt>Soort</dt><dd>${SOORT_NAAM[el.soort]}</dd>
      <dt>Geschiedenis</dt><dd>${el.kunst ? 'eerst door mensen gemaakt' : el.k1869 ? 'rond 1869 al bekend' : 'na 1869 ontdekt'}</dd>
      ${EIG_Z[el.Z]?.r ? `<dt>Atoomstraal</dt><dd>${EIG_Z[el.Z].r} pm</dd>` : ''}
      ${EIG_Z[el.Z]?.ie ? `<dt>Ionisatie-energie</dt><dd>${EIG_Z[el.Z].ie} kJ/mol</dd>` : ''}
      ${EIG_Z[el.Z]?.en ? `<dt>Elektronegativiteit</dt><dd>${String(EIG_Z[el.Z].en).replace('.', ',')}</dd>` : ''}
      ${EIG_Z[el.Z]?.iso?.length ? `<dt>Isotopen in de natuur</dt><dd>${EIG_Z[el.Z].iso.filter(i => i[1] >= 0.1).map(([A, p]) => `${A} (${String(p >= 10 ? p.toFixed(1) : p.toFixed(2)).replace('.', ',')} %)`).join(', ')}</dd>` : ''}</dl>
    ${iso.length > 1 ? `<label class="small" for="viso">Kies een kern (isotoop) van ${el.naam}</label><select id="viso">${opties}</select>` : ''}
    <div class="actions"><button type="button" class="btn sec" id="dverval" ${hoofdVerval(V.naam) ? '' : 'disabled'}>Laat vervallen</button>
      <button type="button" class="btn sec" id="dreeks" ${hoofdVerval(V.naam) ? '' : 'disabled'}>Speel de hele reeks af</button></div>
    ${reeksLog.length ? `<h3>Wat er gebeurde</h3><ol class="reeks">${reeksLog.map(({ van, v }) => `<li>${vergelijking(van, v[0], v[1])} <span class="small">(${VERVAL[v[0]].kort}, t½ ${tijd(NUCLIDEN[van].t)})</span></li>`).join('')}</ol>` : ''}</div>`;
  $('#viso')?.addEventListener('change', e => { V.naam = e.target.value; reeksLog = []; bewaarV(); toonKern(V.naam); caption(hoofd(naamVan(V.naam)), vervalInfo(V.naam)); detail(); });
  $('#dverval').onclick = doeVerval;
  $('#dreeks').onclick = () => {
    const door = () => { if (TAB !== 'vrij' || V.modus !== 'element') return; if (!hoofdVerval(HUIDIG)) return; doeVerval(); later(door, 3600); };
    door();
  };
}

/* --- bouw een kern --- */
function vrijBouw() {
  const Z = V.bouwZ, Nn = V.bouwN, A = Z + Nn, el = BIJ_Z[Z], naam = `${el.sym}-${A}`, x = NUCLIDEN[naam];
  let status;
  if (x) status = x.t ? `<b>Bestaat, maar is instabiel.</b> Halveringstijd ${x.ongeveer ? 'ongeveer ' : ''}${tijd(x.t)}. Vervalt door ${VERVAL[hoofdVerval(naam)[0]].naam}.` : '<b>Stabiel.</b> Deze kern vervalt niet.';
  else {
    const iso = isotopen(Z).map(k => NUCLIDEN[k]);
    const best = iso.length ? iso.reduce((a, b) => ((a.t === 0 ? Infinity : a.t) >= (b.t === 0 ? Infinity : b.t) ? a : b)) : null;
    const Nb = best ? best.A - best.Z : Z * 1.5;
    status = '<b>Deze kern staat niet in de lijst.</b> Hij is nooit waargenomen of valt meteen uit elkaar. ' +
      (Nn > Nb + 3 ? 'Er zijn veel te veel neutronen: zo\'n kern zou neutronen kwijtraken of β⁻-verval doen.' :
        Nn < Nb - 3 ? 'Er zijn te weinig neutronen: zo\'n kern zou β⁺-verval of elektronvangst doen, of protonen kwijtraken.' : '');
  }
  $('#vinhoud').innerHTML = `<p class="small">Voeg protonen en neutronen toe. Het aantal protonen bepaalt het element.</p>
    <div class="teller">
      <div class="tel"><span>Protonen (+)</span><b id="tz">${Z}</b><div class="rij"><button type="button" class="btn sec" data-d="z-1" aria-label="Eén proton minder">−</button><button type="button" class="btn sec" data-d="z1" aria-label="Eén proton meer">+</button></div></div>
      <div class="tel"><span>Neutronen</span><b id="tn">${Nn}</b><div class="rij"><button type="button" class="btn sec" data-d="n-1" aria-label="Eén neutron minder">−</button><button type="button" class="btn sec" data-d="n1" aria-label="Eén neutron meer">+</button></div></div>
    </div>
    <div class="status" aria-live="polite"><div><b>${hoofd(el.naam)}-${A}</b> (${el.sym}, atoomnummer ${Z}, massagetal ${A})</div><div>${status}</div></div>
    <div class="actions"><span class="small">Probeer:</span>${[['C-12', 'koolstof-12'], ['C-14', 'koolstof-14'], ['Pb-208', 'lood-208'], ['U-238', 'uraan-238'], ['Og-294', 'oganesson-294']].map(([k, t]) => `<button type="button" class="btn sec" data-k="${k}">${t}</button>`).join('')}</div>
    <div class="actions"><button type="button" class="btn sec" id="bverval" ${x && x.t ? '' : 'disabled'}>Laat vervallen</button></div>`;
  $('#vinhoud').querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
    const [s, d] = [b.dataset.d[0], +b.dataset.d.slice(1)];
    if (s === 'z') V.bouwZ = Math.min(118, Math.max(1, V.bouwZ + d)); else V.bouwN = Math.min(184, Math.max(0, V.bouwN + d));
    bewaarV(); vrijBouw(); $(`#vinhoud [data-d="${b.dataset.d}"]`)?.focus();
  });
  $('#vinhoud').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const y = NUCLIDEN[b.dataset.k]; V.bouwZ = y.Z; V.bouwN = y.A - y.Z; bewaarV(); vrijBouw(); });
  $('#bverval').onclick = doeVerval;
  naVerval = (van, v) => { if (v[1] !== 'SF' && NUCLIDEN[v[1]]) { const y = NUCLIDEN[v[1]]; V.bouwZ = y.Z; V.bouwN = y.A - y.Z; bewaarV(); vrijBouw(); } };
  if (HUIDIG !== naam || !$('#plaat').hidden) toonKern(naam);
  caption(`${hoofd(el.naam)}-${A}`, x ? vervalInfo(naam) : 'niet waargenomen');
}

/* --- fusiemachine --- */
const BUNDELS = [['Ca', 20, 48], ['Ti', 22, 50], ['V', 23, 51], ['Cr', 24, 54], ['Fe', 26, 58], ['Ni', 28, 64], ['Zn', 30, 70]];
const DOELEN = [['Pb', 82, 208], ['Bi', 83, 209], ['U', 92, 238], ['Pu', 94, 244], ['Am', 95, 243], ['Cm', 96, 248], ['Bk', 97, 249], ['Cf', 98, 249], ['Es', 99, 254]];
const ECHT = {
  'Ca+Cf': ['Og-294', 'Dubna met Livermore, 2002–2005: ongeveer vijf atomen oganesson-294.'],
  'Ca+Bk': ['Ts-294', 'Dubna met Oak Ridge, 2010: tennessine. Het berkelium kwam uit Oak Ridge.'],
  'Ca+Cm': ['Lv-293', 'Dubna met Livermore, 2000: livermorium.'],
  'Ca+Pu': ['Fl-289', 'Dubna met Livermore, 1998–1999: flerovium.'],
  'Ca+Am': [null, 'Dubna met Livermore, 2003–2004: moscovium.'],
  'Ca+U': [null, 'Dubna: copernicium-283.'],
  'Zn+Bi': [null, 'RIKEN, 2004–2012: in negen jaar drie atomen nihonium-278.'],
  'Zn+Pb': ['Cn-277', 'Darmstadt, 1996: copernicium-277.'],
  'Ni+Bi': [null, 'Darmstadt, 1994: roentgenium-272.'],
  'Ni+Pb': [null, 'Darmstadt, 1994: darmstadtium (met nikkel-62 en -64).'],
  'Fe+Pb': [null, 'Darmstadt, 1984: hassium-265.'],
  'Fe+Bi': [null, 'Darmstadt, 1982: meitnerium-266.'],
  'Cr+Bi': [null, 'Darmstadt, 1981: bohrium-262.'],
  'Ti+Pu': ['Lv-290', 'Berkeley, 2024: test met een titaniumbundel. In 22 dagen twee atomen livermorium.'],
  'Ti+Bk': [null, 'Dubna zoekt hiermee sinds 2026 naar element 119. Stand 18 december 2026: nog niets gemeld.'],
  'V+Cm': [null, 'RIKEN zocht hiermee vanaf 2018 naar element 119. Gepauzeerd zonder resultaat.'],
  'Ti+Cf': [null, 'Berkeley bereidt hiermee een zoektocht naar element 120 voor.'],
  'Cr+Cm': [null, 'Dubna wil hiermee element 120 maken.'],
  'Ca+Es': [null, 'Kan in principe element 119 geven, maar er is veel te weinig einsteinium voor een trefplaat.']
};
function vrijFusie() {
  const b = BUNDELS[V.b], d = DOELEN[V.d], z = b[1] + d[1], A = b[2] + d[2], el = BIJ_Z[z];
  const echt = ECHT[`${b[0]}+${d[0]}`];
  const naamEl = el ? `${el.naam} (${el.sym})` : z === 119 ? 'nog geen element: 119 (tijdelijk ununennium)' : z === 120 ? 'nog geen element: 120 (tijdelijk unbinilium)' : `element ${z} (onbekend)`;
  $('#vinhoud').innerHTML = `<p class="small">Kies een bundel en een trefplaat. Bij samensmelten tellen de protonen op.</p>
    <div class="inrow"><label class="small" for="fb">Bundel</label><select id="fb">${BUNDELS.map((x, i) => `<option value="${i}">${esc(BIJ_SYM[x[0]].naam)}-${x[2]} (${x[1]} protonen)</option>`).join('')}</select></div>
    <div class="inrow"><label class="small" for="fd">Trefplaat</label><select id="fd">${DOELEN.map((x, i) => `<option value="${i}">${esc(BIJ_SYM[x[0]].naam)}-${x[2]} (${x[1]} protonen)</option>`).join('')}</select></div>
    <div class="status" aria-live="polite"><div><b>${b[1]} + ${d[1]} = ${z} protonen:</b> ${esc(naamEl)}</div>
      <div>Samen ${A} deeltjes. De hete kern verliest meteen een paar neutronen.</div>
      <div style="margin-top:6px">${echt ? `<b>Echt gedaan of gepland:</b> ${esc(echt[1])}` : 'Deze combinatie is (voor zover bekend) niet gebruikt om een element te ontdekken.'}</div></div>
    <div class="actions"><button type="button" class="btn sec" id="fbotsing">Bekijk de botsing</button><button type="button" class="btn sec" id="fkern" ${el ? '' : 'disabled'}>Bekijk de nieuwe kern</button></div>`;
  $('#fb').value = V.b; $('#fd').value = V.d;
  $('#fb').onchange = e => { V.b = +e.target.value; bewaarV(); vrijFusie(); };
  $('#fd').onchange = e => { V.d = +e.target.value; bewaarV(); vrijFusie(); };
  const plaat = () => toonPlaat({ plaat: 'fusie', bundel: b, doel: d, uitkomst: el ? el.sym : String(z) });
  $('#fbotsing').onclick = plaat;
  $('#fkern').onclick = () => {
    const product = echt && echt[0] ? echt[0] : `${el.sym}-${A - 3}`;
    toonKern(product);
    caption(`${hoofd(naamVan(product))}`, NUCLIDEN[product] ? vervalInfo(product) : 'Na 3 weggeschoten neutronen (schatting). Deze kern staat niet in de lijst.');
  };
  plaat();
  caption(`${b[1]} + ${d[1]} = ${z}`, naamEl);
}

/* =================== Uitleg =================== */
let U = Object.assign({ o: 0, s: 0 }, lees('uitleg', {})), speel = null;
function renderUitleg() {
  const O = ONDERDELEN[U.o], w = O.stappen[U.s];
  $('#left').innerHTML = `<section class="card walk"><div class="pick"><div class="picklabel">Kies een onderdeel <span>(${ONDERDELEN.length} onderdelen)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="uvor" aria-label="Vorig onderdeel">←</button>
      <select id="ukies" aria-label="Onderdeel">${ONDERDELEN.map((o, i) => `<option value="${i}" ${i === U.o ? 'selected' : ''}>${i + 1}. ${o.titel}</option>`).join('')}</select>
      <button type="button" class="btn sec" id="uvol" aria-label="Volgend onderdeel">→</button></div></div>
    <h2>${U.o + 1}. ${O.titel}</h2><p class="small">${O.kort}</p>
    <div class="wprog">Stap ${U.s + 1} van ${O.stappen.length}<span class="wdots">${O.stappen.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < U.s ? 'done' : ''} ${i === U.s ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, { titel: w.t, laatste: U.o === ONDERDELEN.length - 1 && U.s === O.stappen.length - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${U.s === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${U.s === O.stappen.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    <section class="card"><h2>De vraag van dit lab</h2><p>Hoeveel elementen kunnen er bestaan? Elk onderdeel geeft een stukje van het antwoord. Er zijn er nu 118; vakje 119 is nog leeg.</p></section>`;
  const ga = (o, s) => { U = { o, s }; bewaar('uitleg', U); renderUitleg(); };
  $('#ukies').onchange = e => { stopLater(speel); ga(+e.target.value, 0); };
  $('#uvor').onclick = () => { stopLater(speel); ga((U.o + ONDERDELEN.length - 1) % ONDERDELEN.length, 0); };
  $('#uvol').onclick = () => { stopLater(speel); ga((U.o + 1) % ONDERDELEN.length, 0); };
  $('#wvor').onclick = () => { stopLater(speel); ga(U.o, U.s - 1); };
  $('#wvol').onclick = () => { stopLater(speel); ga(U.o, U.s + 1); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopLater(speel); ga(U.o, +b.dataset.w); });
  $('#wspeel').onclick = () => {
    stopLater(speel); ga(U.o, 0);
    const door = () => { if (TAB !== 'uitleg') return; if (U.s < ONDERDELEN[U.o].stappen.length - 1) speel = later(() => { ga(U.o, U.s + 1); door(); }, 7000); };
    door();
  };
  toonBeeld(w.beeld);
  if (w.beeld.kern && w.beeld.wolk === undefined) zetWeergave('schillen');
  caption(w.t, '');
  UitlegHulp.koppel({ gaNaar: gaNaarStap });
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  ONDERDELEN.forEach((O, o) => O.stappen.forEach((x, s) => { if (x.id !== id) return;
    stopLater(speel); U = { o, s }; bewaar('uitleg', U); TAB = 'uitleg';
    document.querySelectorAll('nav.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === 'uitleg')));
    render(); }));
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav')) return;
  if (e.key === 'ArrowRight' && !$('#wvol').disabled) $('#wvol').click();
  if (e.key === 'ArrowLeft' && !$('#wvor').disabled) $('#wvor').click();
});

/* =================== Oefenen =================== */
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
let PROG = lees('voortgang', {}), R = null, Q = null;
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  verberg = false;
  const next = LEVELS.find(l => !PROG[l.id]?.mastered) || LEVELS.at(-1);
  toonPlaat({ plaat: 'tabel', modus: 'soort' });
  caption('Leerpad', 'Kies een onderdeel. Bij elke vraag past het beeld zich aan.');
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">De onderdelen volgen de Uitleg. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${LEVELS.map((l, nr) => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : nr + 1}</span>
      <div class="lvtxt"><strong>${l.titel}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = { level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: [] }; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let i, poging = 0;
  do { i = Math.floor(Math.random() * L.maak.length); poging++; } while (R.gehad.includes(i) && poging < 20);
  R.gehad.push(i); if (R.gehad.length >= L.maak.length) R.gehad = [i];
  Q = { ...L.maak[i](), stap: 0, fout: false };
  verberg = true;
  toonBeeld(Q.beeld);
  caption(L.titel, 'Lees de vraag. Het beeld helpt je.');
  render();
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  const stappen = Q.stappen.map((st, i) => {
    if (i > Q.stap) return '';
    const klaar = i < Q.stap, num = Q.stappen.length > 1 ? `<span class="num">${i + 1}</span>` : '';
    let inhoud;
    if (st.soort === 'keuze') inhoud = `<div class="choices">${st.opties.map((t, k) => `<button type="button" class="choice ${klaar && k === st.goed ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${t}</button>`).join('')}</div>`;
    else inhoud = `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">Je antwoord${st.eenheid ? ` (in ${st.eenheid})` : ''}</label>
        <input id="in${i}" inputmode="decimal" autocomplete="off" ${klaar ? `disabled value="${String(st.goed).replace('.', ',')}"` : ''}><button class="btn" ${klaar ? 'disabled' : ''}>Controleer</button></form>`;
    return `<section class="card step ${klaar ? 'done' : ''}"><h3>${num}${st.vraag}</h3>${!klaar ? hint(st.hint) : ''}${inhoud}<div class="fb" id="fb${i}" aria-live="polite"></div></section>`;
  }).join('');
  $('#left').innerHTML = `<div class="qhead"><span>${LEVELS.indexOf(L) + 1}. ${L.titel} · vraag ${R.i + 1} van ${ROUND_LEN}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="big">${Q.vraag}</div></div>${stappen}<div id="nextwrap"></div>`;
  $('#stop').onclick = () => { R = null; Q = null; verberg = false; render(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  const st = Q.stappen[Q.stap];
  if (!st) return;
  if (st.soort === 'keuze') $('#left').querySelectorAll('.step:not(.done) .choice').forEach(b => b.onclick = () => {
    const k = +b.dataset.k, fb = $('#fb' + Q.stap);
    if (k === st.goed) { b.classList.add('ok'); stapGoed(st); }
    else { b.classList.add('no'); b.disabled = true; Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>✗ Niet goed.</b> Kijk nog eens naar de vraag en kies een ander antwoord.`; }
  });
  else {
    const f = $(`form[data-f="${Q.stap}"]`);
    f.addEventListener('submit', e => {
      e.preventDefault();
      const ruw = $('#in' + Q.stap).value.trim().replace(',', '.'), v = Number(ruw), fb = $('#fb' + Q.stap);
      if (ruw === '' || !Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>! Vul een getal in.</b>'; return; }
      if (Math.abs(v - st.goed) <= st.marge + 1e-9) stapGoed(st);
      else { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>✗ Niet goed.</b> ${st.hint ? esc('Tip: ') + st.hint : 'Probeer het nog eens.'}`; }
    });
    later(() => $('#in' + Q.stap)?.focus(), 0);
  }
}
function stapGoed(st) {
  const fbId = '#fb' + Q.stap;
  Q.stap++;
  if (Q.stap < Q.stappen.length) {
    renderVraag();
    const fb = $('#fb' + (Q.stap - 1)); fb.className = 'fb good'; fb.innerHTML = `<b>✓ Goed.</b> ${st.uitleg || ''}`;
    return;
  }
  const schoon = !Q.fout;
  R.res.push({ ok: schoon, t: Q.vraag.replace(/<[^>]+>/g, '') });
  schoon ? R.goed++ : R.fout++;
  const melding = adapt(schoon);
  verberg = false;
  if (Q.beeld && Q.beeld.kern) toonKern(Q.beeld.kern, Q.beeld);
  else if (Q.beeld && Q.beeld.verborgen) toonPlaat({ ...Q.beeld, verborgen: false });
  renderVraag();
  const fb = $(fbId); fb.className = 'fb good'; fb.innerHTML = `<b>✓ Goed!</b> ${st.uitleg || ''}`;
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? `<div class="fb good"><b>✓ Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>✗ Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer, of lees eerst de Uitleg.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

/* start op Vrij proberen; een link met #uitleg of #oefenen opent die werkvorm */
const start = { '#uitleg': 'uitleg', '#oefenen': 'oefen', '#oefen': 'oefen' }[location.hash];
if (start) { TAB = start; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === start))); }
{ const h = UitlegHulp.hervat(); if (h) gaNaarStap(h); else render(); }
