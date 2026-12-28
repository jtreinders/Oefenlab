/* =====================================================================
   Zuren en basen (havo/vwo en hbo/wo) – de app: Vrij proberen, Uitleg, Oefenen
   Rekenwerk en redeneren staan in vwo-model.js; tekenen in vwo-beeld.js.
   ===================================================================== */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './vwo-uitleghulp.js';
import * as M from './vwo-model.js';
import * as T from './vwo-beeld.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'zurenbasenvwo';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const {komma} = M, sig = M.getalTekst;
const ph = (x, d = 2) => komma(x, d);

/* ---------- beeld ---------- */
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(tekst) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = tekst; }
function toonPH(o) { $('#leeg').hidden = true; $('#beeld').hidden = false; T.phSchaal($('#beeld'), o); }
function toonTabel(o) { $('#leeg').hidden = true; $('#beeld').hidden = false; T.tabel($('#beeld'), o); }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo/vwo', extra: 'pH, pOH en Kz berekenen, zwakke zuren en rekenen aan reacties'}, {id: 'hbo', naam: 'hbo/wo', extra: 'pH en Kz berekenen, de exacte pH en de titratiecurve'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
Niveau.paginas([{id: 'vmbo', naam: 'vmbo', pagina: 'index.html'}]);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { toonTabel({}); caption('Leerpad', 'Kies een onderdeel. Rechts staat de zuur-basetabel; bij rekenvragen de pH-schaal.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {...lees('instellingen', {}), niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0;
  render();
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { Q = null; R = null; Niveau.bewaar(NIVEAUS, b.dataset.n); zetNiveau(b.dataset.n); if (TAB === 'uitleg') gaStap(W); });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen: pH berekenen of mengen
   ===================================================================== */
const SOORTEN = {
  sz: ['Sterk zuur', M.STERKE_ZUREN.map(([n, f]) => [f, `${n} (${f})`])],
  sb: ['Sterke base', M.STERKE_BASEN.map(([n, f]) => [f, `${n} (${f})`])],
  zz: ['Zwak zuur', M.ZWAKKE_ZUREN.map(([n, f]) => [f, `${n} (${f})`])],
  zb: ['Zwakke base', M.ZWAKKE_BASEN.map(([n, f]) => [f, `${n} (${f})`])],
};
let V = lees('vrij', {modus: 'ph', soort: 'zz', stof: 'CH₃COOH', c: '0,10', a: 'azijnzuur', b: 'natronloog'});
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${w === gekozen ? 'selected' : ''}>${esc(t)}</option>`).join('');
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Bereken de pH van een oplossing, of meng twee oplossingen. Bij mengen zoekt het lab in de zuur-basetabel het sterkste zuur en de sterkste base en geeft het de reactievergelijking.</p></div></details></div>
    <div class="seg" role="group" aria-label="Wat wil je doen?"><button type="button" data-m="ph" aria-pressed="${V.modus === 'ph'}">pH berekenen</button><button type="button" data-m="mengen" aria-pressed="${V.modus === 'mengen'}">Mengen</button></div>
    <div id="vrijin" style="margin-top:12px"></div></section>
    <section class="card"><h3>Uitwerking</h3><div id="uitw" class="uitwerking"></div><div class="fb" id="vfb" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.modus = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  V.modus === 'ph' ? vrijPH() : vrijMengen();
}
function vrijPH() {
  if (!SOORTEN[V.soort][1].some(([f]) => f === V.stof)) V.stof = SOORTEN[V.soort][1][0][0];
  $('#vrijin').innerHTML = `<div class="vrijform">
    <div class="rij"><div><label for="vsoort">Soort</label><select id="vsoort">${opt(Object.entries(SOORTEN).map(([k, [t]]) => [k, t]), V.soort)}</select></div>
      <div><label for="vstof">Stof</label><select id="vstof">${opt(SOORTEN[V.soort][1], V.stof)}</select></div></div>
    <div><label for="vc">Concentratie (mol L⁻¹)</label><input id="vc" inputmode="decimal" autocomplete="off" value="${esc(V.c)}"></div></div>`;
  const lees2 = e => { const oud = V.soort; V.soort = $('#vsoort').value; V.stof = $('#vstof').value; V.c = $('#vc').value; bewaar('vrij', V); if (oud !== V.soort) vrijPH(); else rekenPH(); void e; };
  $('#vrijin').querySelectorAll('select,input').forEach(e => e.addEventListener(e.tagName === 'INPUT' ? 'input' : 'change', lees2));
  rekenPH();
}
function rekenPH() {
  const c = M.leesGetal(V.c), n = Math.max(1, Math.min(M.sigCijfers(V.c), 4)), uitw = $('#uitw'), fb = $('#vfb');
  if (!(c > 0) || c > 20) { uitw.innerHTML = ''; fb.className = 'fb hint'; fb.textContent = 'Vul een concentratie in, bijvoorbeeld 0,10 of 2,5e-3.'; toonPH({}); return; }
  fb.className = 'fb'; fb.textContent = '';
  const r = [], s = V.soort; let h, oh, notatie, pad, nZ = n;
  if (s === 'sz') { h = c; notatie = `H₃O⁺(aq) + ${M.alsZuur(V.stof).base}(aq)`; r.push(`${V.stof} is een sterk zuur: het reageert aflopend met water. [H₃O⁺] = c = ${sig(c, n)} mol L⁻¹.`); pad = ['h', 'ph']; }
  else if (s === 'sb') { const per = M.STERKE_BASEN.find(x => x[1] === V.stof)[2]; oh = c * per; notatie = V.stof === 'Ba(OH)₂' ? 'Ba²⁺(aq) + 2 OH⁻(aq)' : `${V.stof.replace('OH', '')}⁺(aq) + OH⁻(aq)`; r.push(`${V.stof} is een sterke base. [OH⁻] = ${per > 1 ? `${per} × ` : ''}${sig(c, n)} = ${sig(oh, n)} mol L⁻¹.`); pad = ['oh', 'poh', 'ph']; }
  else if (s === 'zz') {
    const p = M.alsZuur(V.stof), x = M.xBenadering(p.kz, c); nZ = Math.min(n, 2); h = x; notatie = `${V.stof}(aq)`;
    r.push(`${V.stof} is een zwak zuur: ${V.stof} + H₂O ⇄ ${p.base} + H₃O⁺, met Kz = ${sig(p.kz, 2)}.`);
    r.push(`Stel [H₃O⁺] = [${p.base}] = x. Dan x² : (c − x) = Kz. Omdat x klein is ten opzichte van c: x = √(Kz × c) = √(${sig(p.kz, 2)} × ${sig(c, n)}) = ${sig(x, nZ)} mol L⁻¹.`);
    if (x / c > .05) r.push(`Let op: x is ${Math.round(x / c * 100)} % van c. De benadering is hier te grof; exact (abc-formule): x = ${sig(M.xExact(p.kz, c), nZ)}, pH = ${ph(M.pH(M.xExact(p.kz, c)), nZ)}.`);
    pad = ['h', 'ph'];
  } else {
    const p = M.alsBase(V.stof), K = M.kb(p), x = M.xBenadering(K, c); nZ = Math.min(n, 2); oh = x; notatie = V.stof === 'NH₃' ? 'NH₃(aq)' : `${V.stof}(aq) (met Na⁺ of K⁺)`;
    r.push(`${V.stof} is een zwakke base: ${V.stof} + H₂O ⇄ ${p.zuur} + OH⁻, met Kb = Kw : Kz(${p.zuur}) = ${sig(K, 2)}.`);
    r.push(`[OH⁻] = √(Kb × c) = √(${sig(K, 2)} × ${sig(c, n)}) = ${sig(x, nZ)} mol L⁻¹.`);
    pad = ['oh', 'poh', 'ph'];
  }
  if (h != null) oh = M.KW / h; else h = M.KW / oh;
  const pHv = M.pH(h), pOHv = 14 - pHv;
  r.push(pad[0] === 'h' ? `pH = −log ${sig(h, nZ)} = ${ph(pHv, nZ)}. pOH = 14,00 − pH = ${ph(pOHv, nZ)}.` : `pOH = −log ${sig(oh, nZ)} = ${ph(pOHv, nZ)}. pH = 14,00 − pOH = ${ph(pHv, nZ)}.`);
  r.push(`Afronden: de concentratie heeft ${nZ} significant${nZ === 1 ? ' cijfer' : 'e cijfers'}, dus de pH krijgt ${nZ} decimal${nZ === 1 ? 'e' : 'en'}.`);
  uitw.innerHTML = `<p class="vgl">${esc(notatie)}</p><ol>${r.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`;
  toonPH({pH: pHv, pHT: ph(pHv, nZ), pad, waarden: {h: `${sig(h, nZ)} M`, ph: ph(pHv, nZ), poh: ph(pOHv, nZ), oh: `${sig(oh, nZ)} M`}, titel: `${V.stof}, ${sig(c, n)} M`, noot: 'Kw = [H₃O⁺] × [OH⁻] = 1,0·10⁻¹⁴ (298 K)'});
  caption(SOORTEN[s][0], `pH = ${ph(pHv, nZ)}: de oplossing is ${pHv < 6.95 ? 'zuur' : pHv > 7.05 ? 'basisch' : 'neutraal'}.`);
}
function vrijMengen() {
  const lijst = M.OPLOSSINGEN.map(x => [x.id, x.naam]);
  $('#vrijin').innerHTML = `<div class="vrijform"><div class="rij"><div><label for="va">Oplossing of stof 1</label><select id="va">${opt(lijst, V.a)}</select></div>
    <div><label for="vb">Oplossing of stof 2</label><select id="vb">${opt(lijst, V.b)}</select></div></div></div>`;
  const lees2 = () => { V.a = $('#va').value; V.b = $('#vb').value; bewaar('vrij', V); rekenMengen(); };
  $('#vrijin').querySelectorAll('select').forEach(e => e.addEventListener('change', lees2));
  rekenMengen();
}
function mengUitleg(ids) {
  const d = M.deeltjesVan(ids), r = M.zuurBaseReactie(d), regels = [];
  regels.push(`<b>Stap 1. Deeltjes:</b> ${[...d, 'H₂O'].filter((x, i, a) => a.indexOf(x) === i).join(', ')}. ${ids.map(id => M.oplossing(id)).filter(x => x.notatie).map(x => `${x.naam}: ${x.notatie}`).join('; ')}.`);
  regels.push(`<b>Stap 2. Sterkste zuur:</b> ${r.zuur.zuur} (${M.sterkteZuur(r.zuur.zuur)}). <b>Sterkste base:</b> ${r.base.base} (${M.sterkteBase(r.base.base)}).`);
  if (r.soort === 'geen') regels.push(`<b>Stap 3.</b> ${r.tekst}`);
  else {
    regels.push(`<b>Stap 3. Vergelijking:</b> ${r.vergelijking}`);
    regels.push(r.soort === 'aflopend' ? `<b>Stap 4.</b> Aflopend: ${r.zuur.kz >= 1 ? 'het zuur' : 'de base'} is sterk.` : `<b>Stap 4.</b> Evenwicht: zwak zuur en zwakke base. K = Kz(${r.zuur.zuur}) : Kz(${r.base.zuur}) = ${sig(r.K, 2)}, dus het evenwicht ligt ${r.ligging}.`);
    if (r.base.base === 'CO₃²⁻' && r.zuur.kz >= 1) regels.push('Met zuur in overmaat reageert het HCO₃⁻ verder: HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O. Je ziet gasbelletjes.');
  }
  return {r, d, html: regels.map(t => `<p>${t}</p>`).join('')};
}
function rekenMengen() {
  const {r, d, html} = mengUitleg([V.a, V.b]);
  $('#uitw').innerHTML = html;
  toonTabel({deeltjes: [...d, 'H₂O'], zuur: r.soort === 'geen' ? null : r.zuur, base: r.soort === 'geen' ? null : r.base});
  caption(`${M.oplossing(V.a).naam} + ${M.oplossing(V.b).naam}`, r.soort === 'geen' ? r.tekst : `${r.vergelijking} (${r.soort === 'aflopend' ? 'aflopend' : `evenwicht, ligt ${r.ligging}`})`);
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'zw-wat', t: 'Zuren en basen', tabel: {}, p: 'Een <b>zuur</b> is een deeltje dat een H⁺-ion (een proton) kan afstaan: een protondonor. Een <b>base</b> is een deeltje dat een H⁺-ion kan opnemen: een protonacceptor. Rechts zie je de zuur-basetabel: links de zuren, rechts op dezelfde rij hun geconjugeerde base. Samen vormen ze een <b>zuur-basekoppel</b>.'},
  {id: 'zw-zuurwater', t: 'Een zuur in water', tabel: {deeltjes: ['HCl', 'H₂O'], zuur: 'HCl', base: 'H₂O'}, p: 'Los je een zuur op in water, dan geeft het zuur een H⁺-ion aan een watermolecuul. Er ontstaat een H₃O⁺-ion (oxoniumion) en een zuurrestion: HCl + H₂O → H₃O⁺ + Cl⁻. De H₃O⁺-ionen maken de oplossing zuur.'},
  {id: 'zw-basewater', t: 'Een base in water', tabel: {deeltjes: ['NH₃', 'H₂O'], zuur: 'H₂O', base: 'NH₃'}, p: 'Een base neemt een H⁺-ion op van een watermolecuul. Er ontstaan OH⁻-ionen (hydroxide-ionen): NH₃ + H₂O ⇄ NH₄⁺ + OH⁻. Elke basische oplossing bevat OH⁻-ionen. Water is hier het zuur; water kan dus zuur én base zijn: een <b>amfolyt</b>.'},
  {id: 'zw-water', t: 'Het waterevenwicht', ph: {pH: 7, pHT: '7,00', waarden: {h: '1,0·10⁻⁷ M', ph: '7,00', poh: '7,00', oh: '1,0·10⁻⁷ M'}, titel: 'Zuiver water, 298 K'}, p: 'Ook in zuiver water reageert een heel klein deel: 2 H₂O ⇄ H₃O⁺ + OH⁻. De evenwichtsconstante is de <b>waterconstante</b> Kw = [H₃O⁺] × [OH⁻] = 1,0·10⁻¹⁴ bij 298 K. In zuiver water is [H₃O⁺] = [OH⁻] = 1,0·10⁻⁷ mol L⁻¹. Voeg je een zuur toe, dan stijgt [H₃O⁺] en daalt [OH⁻].'},
  {id: 'zw-ph', t: 'pH en pOH', ph: {pH: 1.854, pHT: '1,85', pad: ['h', 'ph', 'poh', 'oh'], waarden: {h: '1,4·10⁻² M', ph: '1,85', poh: '12,15', oh: '7,1·10⁻¹³ M'}, titel: 'Zoutzuur, 1,4·10⁻² M'}, p: 'De zuurgraad druk je uit in de pH: <b>pH = −log[H₃O⁺]</b>, en terug [H₃O⁺] = 10⁻ᵖᴴ. Voor basische oplossingen: pOH = −log[OH⁻]. Bij 298 K geldt <b>pH + pOH = 14,00</b>. Wordt [H₃O⁺] tien keer zo klein, dan stijgt de pH met 1.'},
  {id: 'zw-afronden', t: 'Afronden bij logaritmen', ph: {pH: 2.345, pHT: '2,345', pad: ['ph', 'h'], waarden: {ph: '2,345', h: '4,52·10⁻³ M'}}, p: 'Bij pH-rekenen geldt een eigen afrondregel. Het aantal <b>decimalen van de pH</b> is gelijk aan het aantal <b>significante cijfers van [H₃O⁺]</b>. pH = 2,345 (drie decimalen) geeft [H₃O⁺] = 4,52·10⁻³ M (drie cijfers). En [H₃O⁺] = 3,5·10⁻⁴ M geeft pH = 3,46.'},
  {id: 'zw-sterkzwak', t: 'Sterk en zwak', tabel: {deeltjes: ['HCl', 'CH₃COOH']}, p: 'Een <b>sterk zuur</b> reageert aflopend met water: alle moleculen worden ionen. Je noteert zoutzuur daarom als H₃O⁺(aq) + Cl⁻(aq). Een <b>zwak zuur</b> reageert in een evenwicht dat sterk links ligt: je noteert azijnzuur als CH₃COOH(aq). In de tabel staan de sterke zuren boven H₃O⁺, de zwakke tussen H₃O⁺ en H₂O. Voor basen geldt hetzelfde, maar dan onderaan: sterk onder OH⁻.'},
  {id: 'zw-kz', t: 'Zuurconstante en baseconstante (vwo)', tabel: {deeltjes: ['HCOOH', 'NH₃']}, p: 'Voor een zwak zuur geldt het evenwicht HZ + H₂O ⇄ H₃O⁺ + Z⁻ met <b>Kz = [H₃O⁺][Z⁻] : [HZ]</b>. Hoe groter Kz, hoe sterker het zuur. Voor een zwakke base: <b>Kb = [HB⁺][OH⁻] : [B]</b>. Binnen een koppel geldt Kz × Kb = Kw: hoe sterker het zuur, hoe zwakker de geconjugeerde base.'},
  {id: 'zw-zouten', t: 'Zure en basische zouten', tabel: {deeltjes: ['NH₄⁺', 'Cl⁻', 'F⁻', 'Na⁺']}, p: 'Een zout kan een zure of basische oplossing geven. Kijk naar de ionen. NH₄Cl: NH₄⁺ is een zwak zuur, Cl⁻ reageert niet; de oplossing is zuur. NaF: F⁻ is een zwakke base, Na⁺ doet niets; de oplossing is basisch. Ook <b>gehydrateerde metaalionen</b> zoals Al³⁺ en Fe³⁺ zijn zwakke zuren.'},
  {id: 'zw-meerwaardig', t: 'Meerwaardig, instabiel, amfolyt', tabel: {deeltjes: ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'CO₂ + H₂O']}, p: 'Een <b>meerwaardig zuur</b> kan meer H⁺-ionen afstaan, in stappen: H₃PO₄ → H₂PO₄⁻ → HPO₄²⁻ → PO₄³⁻. Een deeltje dat zuur én base is, heet een <b>amfolyt</b> (zoals H₂PO₄⁻). Koolzuur is <b>instabiel</b>: H₂CO₃ valt uiteen in CO₂ + H₂O; daarom staat het zo in de tabel.'},
  {id: 'zw-opstellen', t: 'Zuur-basereacties opstellen', tabel: {deeltjes: ['CH₃COOH', 'Na⁺', 'OH⁻', 'H₂O'], zuur: 'CH₃COOH', base: 'OH⁻'}, p: 'Stappenplan. 1: schrijf alle deeltjes op, ook H₂O. 2: zoek het <b>sterkste zuur</b> en de <b>sterkste base</b> in de tabel. 3: laat het zuur één H⁺ aan de base geven: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. 4: aflopend als het zuur of de base sterk is, anders een evenwicht.'},
  {id: 'zw-evenwicht', t: 'Evenwicht of aflopend', tabel: {deeltjes: ['CH₃COOH', 'NH₃', 'H₂O'], zuur: 'CH₃COOH', base: 'NH₃'}, p: 'Reageert een zwak zuur met een zwakke base, dan ontstaat een evenwicht: CH₃COOH + NH₃ ⇄ CH₃COO⁻ + NH₄⁺. Staat het zuur in de tabel boven het geconjugeerde zuur van de base, dan ligt het evenwicht rechts. Hier: Kz(CH₃COOH) = 1,7·10⁻⁵ is groter dan Kz(NH₄⁺) = 5,6·10⁻¹⁰.'},
  {id: 'zw-aflopend', t: 'Rekenen aan aflopende reacties', ph: {pH: 12.301, pHT: '12,30', pad: ['oh', 'poh', 'ph'], waarden: {oh: '0,020 M', poh: '1,70', ph: '12,30'}, titel: '10 mL 0,10 M HCl + 15 mL 0,10 M NaOH'}, p: 'Meng je een sterk zuur en een sterke base, reken dan in mol. 10 mL 0,10 M zoutzuur: 1,0 mmol H₃O⁺. 15 mL 0,10 M natronloog: 1,5 mmol OH⁻. Na de reactie blijft 0,5 mmol OH⁻ over in 25 mL: [OH⁻] = 0,020 M. pOH = 1,70, dus pH = 12,30.'},
  {id: 'zw-titreren', t: 'Titreren', geen: 'Bij deze stap hoort geen beeld.', p: 'Bij een <b>titratie</b> voeg je een oplossing met bekende molariteit toe tot precies alles heeft gereageerd: het <b>equivalentiepunt</b>. Een indicator of een pH-meter laat zien wanneer dat is. Uit het toegevoegde volume reken je de hoeveelheid uit, en met de molverhouding de molariteit van de onbekende oplossing.'},
  {id: 'zw-zwakph', t: 'pH van een zwak zuur (vwo)', ph: {pH: 2.885, pHT: '2,88', pad: ['h', 'ph'], waarden: {h: '1,3·10⁻³ M', ph: '2,88'}, titel: 'Azijnzuur, 0,10 M'}, p: 'Bij een zwak zuur reageert maar een klein deel. Stel [H₃O⁺] = [Z⁻] = x, dan x² : (c − x) = Kz. Omdat x klein is: x = √(Kz × c). Azijnzuur 0,10 M: x = √(1,7·10⁻⁵ × 0,10) = 1,3·10⁻³ M, pH = 2,88. Een sterk zuur van 0,10 M heeft pH 1,00.'},
  {id: 'zw-zwakbase', t: 'pH van een zwakke base (vwo)', ph: {pH: 11.126, pHT: '11,13', pad: ['oh', 'poh', 'ph'], waarden: {oh: '1,3·10⁻³ M', poh: '2,87', ph: '11,13'}, titel: 'Ammoniak, 0,10 M'}, p: 'Voor een zwakke base werkt het net zo, met Kb en [OH⁻]. Kb(NH₃) = Kw : Kz(NH₄⁺) = 1,8·10⁻⁵. [OH⁻] = √(1,8·10⁻⁵ × 0,10) = 1,3·10⁻³ M, pOH = 2,87, pH = 14,00 − 2,87 = 11,13.'},
  {id: 'zw-exact', t: 'Exacte oplossing', hbo: true, geen: 'Bij deze stap hoort geen beeld.', p: 'Is het zuur niet zo zwak of de oplossing erg verdund, dan klopt x = √(Kz × c) niet meer. Los dan x² + Kz·x − Kz·c = 0 op met de abc-formule: x = (−Kz + √(Kz² + 4 Kz c)) : 2. Vuistregel: de benadering is goed als x minder dan 5 % van c is.'},
  {id: 'zw-half', t: 'Het halve-equivalentiepunt', hbo: true, geen: 'Bij deze stap hoort geen beeld.', p: 'Titreer je een zwak zuur met een sterke base, dan is halverwege het equivalentiepunt de helft van HZ omgezet in Z⁻. Dan is [HZ] = [Z⁻], dus [H₃O⁺] = Kz en <b>pH = pKz</b>. Zo bepaal je Kz uit een titratiecurve. Meer hierover in het lab Buffers.'},
];
const walk = () => WALK.filter(x => !x.hbo || NIV === 'hbo');
let W = 0;
const koppelZuur = f => M.alsZuur(f), koppelBase = f => M.alsBase(f);
function gaStap(i) {
  W = i; const w = walk()[W];
  if (w.tabel) toonTabel({deeltjes: w.tabel.deeltjes || [], zuur: w.tabel.zuur ? koppelZuur(w.tabel.zuur) : null, base: w.tabel.base ? koppelBase(w.tabel.base) : null});
  else if (w.ph) toonPH(w.ph); else geenBeeld(w.geen || '');
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.hbo || n === 'hbo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Formules</h2>
    <ul><li>pH = −log[H₃O⁺]; [H₃O⁺] = 10⁻ᵖᴴ</li><li>pOH = −log[OH⁻]; pH + pOH = 14,00 (298 K)</li><li>Kw = [H₃O⁺][OH⁻] = 1,0·10⁻¹⁴</li><li>Kz × Kb = Kw (binnen één koppel)</li><li>zwak zuur: [H₃O⁺] ≈ √(Kz × c)</li></ul>
    <p class="small">Buffers en amfolyten oefen je verder in de labs <a href="../buffers/">Buffers</a> en <a href="../amfolyten/">Amfolyten</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: id => { const i = walk().findIndex(x => x.id === id); if (i >= 0) { gaStap(i); renderUitleg(); } }});
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Zuur, base of amfolyt', ex: 'protondonor of protonacceptor', desc: 'Herken de rol van een deeltje.', soort: ['rol']},
  {id: 2, title: 'pH en [H₃O⁺]', ex: 'pH = −log[H₃O⁺]', desc: 'Reken tussen pH en [H₃O⁺], en rond goed af.', soort: ['ph']},
  {id: 3, title: 'pOH en Kw', ex: 'pH + pOH = 14,00', desc: 'Basische oplossingen: [OH⁻], pOH en pH.', soort: ['poh']},
  {id: 4, title: 'Sterk of zwak', ex: 'notatie van een oplossing', desc: 'Sterk of zwak, en hoe noteer je de oplossing?', soort: ['sterkzwak']},
  {id: 5, title: 'pH van sterk zuur of sterke base', ex: 'aflopend met water', desc: 'Bereken de pH uit de concentratie.', soort: ['sterkph']},
  {id: 6, title: 'Zure en basische zouten', ex: 'kijk naar de ionen', desc: 'Is de oplossing van dit zout zuur, neutraal of basisch?', soort: ['zout']},
  {id: 7, title: 'Zuur-basereacties', ex: 'sterkste zuur + sterkste base', desc: 'Stel de reactievergelijking op met de zuur-basetabel.', soort: ['reactie']},
  {id: 8, title: 'Rekenen aan aflopende reacties', ex: 'mengen en titreren', desc: 'pH na mengen, en de molariteit uit een titratie.', soort: ['mengen', 'titratie']},
  {id: 9, title: 'pH van zwak zuur of zwakke base', markering: 'vwo', ex: '√(K × c)', desc: 'Reken met Kz of Kb.', soort: ['zwakph']},
  {id: 10, title: 'Alles door elkaar', markering: 'deels vwo', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['rol', 'ph', 'poh', 'sterkzwak', 'sterkph', 'zout', 'reactie', 'mengen', 'titratie', 'zwakph']},
  {id: 11, title: 'Exacte pH', ex: 'abc-formule', desc: 'De pH als de benadering niet meer klopt.', soort: ['exact'], hbo: true},
  {id: 12, title: 'Titratiecurve', ex: 'pH = pKz', desc: 'De pH op het halve-equivalentiepunt.', soort: ['half'], hbo: true},
  {id: 13, title: 'Alles door elkaar (hbo/wo)', ex: 'hbo/wo', desc: 'Vragen van alle onderdelen.', soort: ['sterkph', 'reactie', 'mengen', 'titratie', 'zwakph', 'exact', 'half'], hbo: true},
];
const levels = () => LEVELS.filter(l => !l.hbo || NIV === 'hbo');
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const GEN = {rol: M.genRol, ph: M.genPH, poh: M.genPOH, sterkzwak: M.genSterkZwak, sterkph: M.genSterkPH, zout: M.genZout, reactie: M.genReactie, mengen: M.genMengen, titratie: M.genTitratie, zwakph: M.genZwakPH, exact: M.genExact, half: M.genHalf};

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <p class="small"><b>Examenstof?</b> Rekenen met Kz en Kb (onderdeel 9) is vwo-stof. Op havo reken je alleen met sterke zuren en basen.</p>
    <ol class="path">${L.map((l, k) => { const p = PROG[l.id] || {}; return `${l.hbo && !L[k - 1].hbo ? '<li class="groep">Verder voor hbo/wo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : k + 1}</span>
      <div class="lvtxt"><strong>${l.title}${l.markering ? ` <span class="tag">${l.markering}</span>` : ''}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: []}; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let g, n = 0, sl;
  do { g = GEN[L.soort[Math.floor(Math.random() * L.soort.length)]](); sl = JSON.stringify([g.soort, g.f, g.ids, g.type, g.richting, g.t?.zuur, g.naam]); n++; } while (n < 8 && R.gehad.includes(sl));
  R.gehad.push(sl);
  Q = bouwVraag(g); Q.g = g; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  Q.beeld ? Q.beeld(false) : geenBeeld('Bij deze vraag hoort geen beeld.');
  caption(g.label.startsWith('pH') ? g.label : g.label[0].toUpperCase() + g.label.slice(1), Q.cap || 'Gebruik de zuur-basetabel en schrijf je tussenstappen op.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, ...extra});
const geg = lijst => `<div class="gegeven">${lijst.map(t => `<span>${t}</span>`).join('')}</div>`;
const ROLLEN = ['zuur', 'base', 'amfolyt', 'geen van beide'];
const ROLUITLEG = {zuur: 'Dit deeltje kan een H⁺-ion afstaan.', base: 'Dit deeltje kan een H⁺-ion opnemen.', amfolyt: 'Dit deeltje kan een H⁺-ion afstaan én opnemen: het staat links én rechts in de tabel.', geen: 'Dit deeltje reageert niet merkbaar als zuur of base.'};
function bouwVraag(g) {
  switch (g.soort) {
    case 'rol': {
      const goed = g.antwoord === 'geen' ? 3 : ROLLEN.indexOf(g.antwoord), p = M.alsZuur(g.f), b = M.alsBase(g.f);
      return {prompt: `<div class="ask">Is dit deeltje een zuur, een base of een amfolyt?</div><div class="mid">${g.f}</div>`, resTekst: `${g.f}: ${ROLLEN[goed]}`,
        beeld: na => toonTabel({deeltjes: na ? [g.f] : [], zuur: na && p && g.antwoord !== 'base' ? p : null, base: na && b && g.antwoord !== 'zuur' ? b : null}),
        stappen: [keuze('Wat is het?', 'Zoek het deeltje in de zuur-basetabel: links staat het als zuur, rechts als base. Onder H₂O (links) of boven H₂O (rechts) reageert het niet merkbaar.', 'altijd', ROLLEN, goed,
          ROLLEN.map(() => ROLUITLEG[g.antwoord] || ''), {uitleg: ROLUITLEG[g.antwoord]})]};
    }
    case 'ph': {
      if (g.richting === 'h→pH') return {prompt: `<div class="ask">Bereken de pH.</div><div class="mid">[H₃O⁺] = ${g.h.t} mol L⁻¹</div>`, resTekst: `[H₃O⁺] = ${g.h.t} → pH ${ph(g.antwoord, g.dec)}`,
        beeld: na => toonPH({pH: na ? g.antwoord : null, pHT: ph(g.antwoord, g.dec), pad: ['h', 'ph'], waarden: {h: `${g.h.t} M`, ph: na ? ph(g.antwoord, g.dec) : undefined}}),
        stappen: [getal('Hoeveel decimalen krijgt de pH?', 'Evenveel als het aantal significante cijfers van [H₃O⁺].', 'full', g.dec, {exact: true}),
          getal('pH', 'pH = −log[H₃O⁺]', 'altijd', g.antwoord, {ph: true, dec: g.dec, fout: v => Math.abs(v + g.antwoord) < .02 ? 'Vergeet het minteken niet: pH = −log[H₃O⁺].' : '', antwoord: `pH = −log ${g.h.t} = ${ph(g.antwoord, g.dec)}.`})]};
      return {prompt: `<div class="ask">Bereken [H₃O⁺].</div><div class="mid">pH = ${g.pT}</div>`, resTekst: `pH ${g.pT} → [H₃O⁺] = ${sig(g.antwoord, g.sf)}`,
        beeld: na => toonPH({pH: g.p, pHT: g.pT, pad: ['ph', 'h'], waarden: {ph: g.pT, h: na ? `${sig(g.antwoord, g.sf)} M` : undefined}}),
        stappen: [getal('[H₃O⁺]', '[H₃O⁺] = 10⁻ᵖᴴ. Aantal significante cijfers = aantal decimalen van de pH.', 'altijd', g.antwoord, {eenheid: 'mol L⁻¹', sf: g.sf, fout: v => M.isGoed(v, 10 ** g.p) ? 'Het minteken: 10 tot de macht −pH.' : '', antwoord: `[H₃O⁺] = 10^−${g.pT} = ${sig(g.antwoord, g.sf)} mol L⁻¹.`})]};
    }
    case 'poh': {
      if (g.type === 'oh→pH') return {prompt: `<div class="ask">Bereken de pH van deze oplossing (298 K).</div><div class="mid">[OH⁻] = ${g.oh.t} mol L⁻¹</div>`, resTekst: `[OH⁻] = ${g.oh.t} → pH ${ph(g.antwoord, g.dec)}`,
        beeld: na => toonPH({pH: na ? g.antwoord : null, pHT: ph(g.antwoord, g.dec), pad: ['oh', 'poh', 'ph'], waarden: {oh: `${g.oh.t} M`, poh: na ? ph(g.pOH, g.dec) : undefined, ph: na ? ph(g.antwoord, g.dec) : undefined}}),
        stappen: [getal('pOH', 'pOH = −log[OH⁻]', 'medium', g.pOH, {ph: true, dec: g.dec}), getal('pH', 'pH = 14,00 − pOH', 'altijd', g.antwoord, {ph: true, dec: g.dec, fout: v => Math.abs(v - g.pOH) < .02 ? 'Dat is de pOH. pH = 14,00 − pOH.' : '', antwoord: `pOH = ${ph(g.pOH, g.dec)}; pH = 14,00 − ${ph(g.pOH, g.dec)} = ${ph(g.antwoord, g.dec)}.`})]};
      if (g.type === 'pH→pOH') return {prompt: `<div class="ask">Wat is de pOH?</div><div class="mid">pH = ${g.pT}</div>`, resTekst: `pH ${g.pT} → pOH ${ph(g.antwoord, g.sf)}`,
        beeld: na => toonPH({pH: g.p, pHT: g.pT, pad: ['ph', 'poh'], waarden: {ph: g.pT, poh: na ? ph(g.antwoord, g.sf) : undefined}}),
        stappen: [getal('pOH', 'pH + pOH = 14,00', 'altijd', g.antwoord, {ph: true, dec: g.sf, antwoord: `pOH = 14,00 − ${g.pT} = ${ph(g.antwoord, g.sf)}.`})]};
      return {prompt: `<div class="ask">Bereken [OH⁻] (298 K).</div><div class="mid">pH = ${g.pT}</div>`, resTekst: `pH ${g.pT} → [OH⁻] = ${sig(g.antwoord, g.sf)}`,
        beeld: na => toonPH({pH: g.p, pHT: g.pT, pad: ['ph', 'poh', 'oh'], waarden: {ph: g.pT, poh: na ? ph(g.pOH, g.sf) : undefined, oh: na ? `${sig(g.antwoord, g.sf)} M` : undefined}}),
        stappen: [getal('pOH', 'pOH = 14,00 − pH', 'medium', g.pOH, {ph: true, dec: g.sf}), getal('[OH⁻]', '[OH⁻] = 10⁻ᵖᴼᴴ', 'altijd', g.antwoord, {eenheid: 'mol L⁻¹', sf: g.sf, fout: v => M.isGoed(v, 10 ** -g.p) ? 'Dat is [H₃O⁺]. Reken eerst de pOH uit.' : '', antwoord: `pOH = ${ph(g.pOH, g.sf)}; [OH⁻] = 10^−${ph(g.pOH, g.sf)} = ${sig(g.antwoord, g.sf)} mol L⁻¹.`})]};
    }
    case 'sterkzwak': {
      const zuur = g.rol === 'zuur', opties = [...new Set([g.notatie, ...M.OPLOSSINGEN.map(o => o.notatie).filter(Boolean), zuur ? `${g.f}(aq)` : `${g.f}(aq)`, zuur ? `H₃O⁺(aq) + ${M.alsZuur(g.f)?.base || ''}(aq)` : `${M.alsBase(g.f)?.zuur || ''}(aq) + OH⁻(aq)`])];
      const kort = [g.notatie, ...opties.filter(x => x !== g.notatie && (x.includes(g.f) || x.includes(M.alsZuur(g.f)?.base || '#') || x.includes(M.alsBase(g.f)?.zuur || '#')))].slice(0, 3);
      while (kort.length < 3) kort.push(['H₂O(l)', 'OH⁻(aq)', 'H₃O⁺(aq)'].find(x => !kort.includes(x)));
      const mix = [...kort].sort((a, b) => (a + g.f).localeCompare(b + g.f));
      const reden = g.sterkte === 'sterk' ? `${g.f} reageert aflopend met water.` : `${g.f} reageert in een evenwicht met water; het evenwicht ligt links.`;
      return {prompt: `<div class="ask">Is ${g.f} een sterk of een zwak${zuur ? ' zuur' : 'ke base'}? En hoe noteer je ${zuur ? 'de oplossing' : 'het in een oplossing'}?</div><div class="mid">${g.f}</div>`, resTekst: `${g.f}: ${g.sterkte}; ${g.notatie}`,
        beeld: na => toonTabel({deeltjes: na ? [g.f] : [], zuur: na && zuur ? M.alsZuur(g.f) : null, base: na && !zuur ? M.alsBase(g.f) : null}),
        stappen: [keuze('Sterk of zwak?', zuur ? 'Sterke zuren staan in de tabel boven H₃O⁺.' : 'Sterke basen staan in de tabel onder OH⁻.', 'altijd', ['sterk', 'zwak'], g.sterkte === 'sterk' ? 0 : 1, [reden, reden]),
          keuze('Welke notatie hoort bij de oplossing?', 'Sterk: na reactie met water (ionen). Zwak: de deeltjes zoals ze erin gaan.', 'medium', mix, mix.indexOf(g.notatie), mix.map(() => reden), {uitleg: reden})]};
    }
    case 'sterkph': {
      if (g.type === 'zuur') return {prompt: `<div class="ask">Bereken de pH van ${g.naam}.</div><div class="mid">c(${g.f}) = ${g.c.t} mol L⁻¹</div>`, resTekst: `${g.c.t} M ${g.f} → pH ${ph(g.antwoord, g.dec)}`,
        beeld: na => toonPH({pH: na ? g.antwoord : null, pHT: ph(g.antwoord, g.dec), pad: ['h', 'ph'], waarden: {h: na ? `${g.c.t} M` : '?', ph: na ? ph(g.antwoord, g.dec) : undefined}, titel: `${g.f}, ${g.c.t} M`}),
        stappen: [getal('[H₃O⁺]', `${g.f} is een sterk zuur en reageert aflopend: [H₃O⁺] = c.`, 'medium', g.h, {eenheid: 'mol L⁻¹'}),
          getal('pH', 'pH = −log[H₃O⁺]', 'altijd', g.antwoord, {ph: true, dec: g.dec, antwoord: `pH = −log ${g.c.t} = ${ph(g.antwoord, g.dec)}.`})]};
      return {prompt: `<div class="ask">Bereken de pH van ${g.naam} (298 K).</div><div class="mid">c(${g.f}) = ${g.c.t} mol L⁻¹</div>`, resTekst: `${g.c.t} M ${g.f} → pH ${ph(g.antwoord, g.dec)}`,
        beeld: na => toonPH({pH: na ? g.antwoord : null, pHT: ph(g.antwoord, g.dec), pad: ['oh', 'poh', 'ph'], waarden: {oh: na ? `${sig(g.oh, g.c.sf)} M` : '?', poh: na ? ph(g.pOH, g.dec) : undefined, ph: na ? ph(g.antwoord, g.dec) : undefined}, titel: `${g.f}, ${g.c.t} M`}),
        stappen: [getal('[OH⁻]', g.per > 1 ? `Elke ${g.f} levert ${g.per} OH⁻-ionen.` : `${g.f} is een sterke base: [OH⁻] = c.`, 'medium', g.oh, {eenheid: 'mol L⁻¹'}),
          getal('pOH', 'pOH = −log[OH⁻]', 'medium', g.pOH, {ph: true, dec: g.dec}),
          getal('pH', 'pH = 14,00 − pOH', 'altijd', g.antwoord, {ph: true, dec: g.dec, fout: v => Math.abs(v - g.pOH) < .02 ? 'Dat is de pOH. pH = 14,00 − pOH.' : g.per > 1 && Math.abs(v - (14 + Math.log10(g.c.v))) < .02 ? `Vergeet niet: ${g.f} levert ${g.per} OH⁻ per formule-eenheid.` : '', antwoord: `[OH⁻] = ${sig(g.oh, g.c.sf)}; pOH = ${ph(g.pOH, g.dec)}; pH = ${ph(g.antwoord, g.dec)}.`})]};
    }
    case 'zout': {
      const opties = ['zuur', 'neutraal', 'basisch'], z = g.ionen.find(i => M.rol(i) !== 'geen' && i !== 'H₂O');
      return {prompt: `<div class="ask">Is een oplossing van dit zout zuur, neutraal of basisch?</div><div class="mid">${g.f}</div>`, resTekst: `${g.f}: ${g.antwoord}`,
        beeld: na => toonTabel({deeltjes: g.ionen, zuur: na && z && M.rol(z) !== 'base' && g.antwoord === 'zuur' ? M.alsZuur(z) : null, base: na && z && g.antwoord === 'basisch' ? M.alsBase(z) : null}),
        stappen: [keuze('Welke ionen zitten in het zout?', 'Splits het zout in het positieve en het negatieve ion.', 'full', [g.ionen.join(' en '), ...(g.f === 'NaCl' ? ['NaCl-moleculen', 'Na en Cl atomen'] : [`${g.f}-moleculen`, 'H₃O⁺ en OH⁻'])], 0, ['', 'Een zout bestaat uit ionen, niet uit moleculen.', 'Kijk naar de ionen van het zout zelf.']),
          keuze('Zuur, neutraal of basisch?', 'Zoek de ionen op in de zuur-basetabel. Een zwak zuur maakt de oplossing zuur, een (zwakke) base maakt hem basisch. Bij een amfolyt vergelijk je Kz en Kb.', 'altijd', opties, opties.indexOf(g.antwoord), opties.map(() => g.uitleg), {uitleg: g.uitleg})]};
    }
    case 'reactie': {
      const r = g.r, alle = [...g.deeltjes, 'H₂O'].filter((x, i, a) => a.indexOf(x) === i), zuren = alle.filter(M.isZuur), basen = alle.filter(M.isBase);
      const namen = g.ids.map(id => M.oplossing(id).naam).join(' + ');
      if (r.soort === 'geen') return {prompt: `<div class="ask">Welke zuur-basereactie treedt op?</div><div class="mid">${namen}</div>`, resTekst: `${namen}: geen reactie`,
        beeld: na => toonTabel({deeltjes: alle}), stappen: [keuze('Treedt er een zuur-basereactie op?', 'Zoek alle deeltjes op in de tabel. Reageert er een als zuur of base met water?', 'altijd', ['Ja', 'Nee'], 1, ['Na⁺ en Cl⁻ zijn geen zuur en geen (merkbare) base.', ''], {uitleg: 'Geen van de ionen reageert merkbaar met water.'})]};
      const fout1 = M.vergelijking([r.zuur.zuur, 'H₂O'], [r.zuur.base, 'H₃O⁺'], r.zuur.kz >= 1), fout2 = r.vergelijking.includes('→') ? r.vergelijking.replace('→', '⇄') : r.vergelijking.replace('⇄', '→');
      const fout3 = M.vergelijking(['H₂O', r.base.base], [r.base.zuur, 'OH⁻'], M.kb(r.base) >= 1);
      const vglOpties = [...new Set([r.vergelijking, fout1, fout3, fout2])].slice(0, 3).sort();
      const zz = zuren.map(f => f), bb = basen.map(f => f);
      return {prompt: `<div class="ask">Geef de vergelijking van de zuur-basereactie.</div><div class="mid">${namen}</div>`, resTekst: `${namen}: ${r.vergelijking}`,
        beeld: na => toonTabel({deeltjes: alle, zuur: na ? r.zuur : null, base: na ? r.base : null}), cap: 'De vetgedrukte deeltjes zijn aanwezig. Zoek het sterkste zuur en de sterkste base.',
        stappen: [keuze('Welk deeltje is het sterkste zuur?', 'Het zuur dat het hoogst in de linkerkolom staat. Water telt mee.', 'full', zz, zz.indexOf(r.zuur.zuur), zz.map(() => 'Kijk welk aanwezig zuur het hoogst in de tabel staat.')),
          keuze('Welk deeltje is de sterkste base?', 'De base die het laagst in de rechterkolom staat. Water telt mee.', 'medium', bb, bb.indexOf(r.base.base), bb.map(() => 'Kijk welke aanwezige base het laagst in de tabel staat.')),
          keuze('Welke vergelijking is juist?', 'Het sterkste zuur geeft één H⁺ aan de sterkste base. Aflopend (→) als een van beide sterk is, anders een evenwicht (⇄).', 'altijd', vglOpties, vglOpties.indexOf(r.vergelijking), vglOpties.map(() => `Het sterkste zuur is ${r.zuur.zuur} en de sterkste base ${r.base.base}. Kijk ook naar de pijl.`),
            {uitleg: r.soort === 'aflopend' ? 'Aflopend: het zuur of de base is sterk.' : `Evenwicht: K = ${sig(r.K, 2)}, ligt ${r.ligging}.`})]};
    }
    case 'mengen': return {prompt: `<div class="ask">${g.Vz} mL ${komma(g.cz, g.cz < .1 ? 4 : 3)} M zoutzuur wordt gemengd met ${g.Vb} mL ${komma(g.cb, g.cb < .1 ? 4 : 3)} M natronloog. Bereken de pH (298 K).</div><div class="mid">H₃O⁺ + OH⁻ → 2 H₂O</div>`,
      resTekst: `pH na mengen: ${ph(g.antwoord, 2)}`,
      beeld: na => toonPH({pH: na ? g.antwoord : null, pHT: ph(g.antwoord, 2), pad: g.over === 'H₃O⁺' ? ['h', 'ph'] : ['oh', 'poh', 'ph'], waarden: na ? (g.over === 'H₃O⁺' ? {h: `${sig(g.c, 2)} M`, ph: ph(g.antwoord, 2)} : {oh: `${sig(g.c, 2)} M`, poh: ph(14 - g.antwoord, 2), ph: ph(g.antwoord, 2)}) : {}}),
      stappen: [getal('mmol H₃O⁺', 'n = c × V (mL × M geeft mmol).', 'full', g.nH, {eenheid: 'mmol'}), getal('mmol OH⁻', 'n = c × V', 'full', g.nOH, {eenheid: 'mmol'}),
        keuze('Welk ion blijft over?', 'Het ion waarvan meer mmol is, blijft over na de aflopende reactie.', 'medium', ['H₃O⁺', 'OH⁻'], g.over === 'H₃O⁺' ? 0 : 1, ['Vergelijk de aantallen mmol.', 'Vergelijk de aantallen mmol.']),
        getal(`[${g.over}] na mengen`, 'Deel de overgebleven mmol door het totale volume in mL.', 'medium', g.c, {eenheid: 'mol L⁻¹', fout: v => M.isGoed(v, g.rest / g.Vz) || M.isGoed(v, g.rest / g.Vb) ? 'Gebruik het totale volume na mengen.' : ''}),
        getal('pH', g.over === 'H₃O⁺' ? 'pH = −log[H₃O⁺]' : 'pOH = −log[OH⁻], pH = 14,00 − pOH', 'altijd', g.antwoord, {ph: true, dec: 2, antwoord: `Over: ${komma(g.rest, 2)} mmol ${g.over} in ${g.Vz + g.Vb} mL = ${sig(g.c, 3)} M → pH ${ph(g.antwoord, 2)}.`})]};
    case 'titratie': {
      const t = g.t;
      return {prompt: `<div class="ask">${komma(g.Vm, 2)} mL ${t.zuur} wordt getitreerd met ${komma(g.cb, 4)} M natronloog. Bij het equivalentiepunt is ${komma(g.Vb, 2)} mL toegevoegd. Bereken de molariteit van het ${t.zuur}.</div><div class="mid">${t.vgl}</div>`,
        resTekst: `[${t.f}] = ${sig(g.antwoord, 4)} M`,
        stappen: [getal('mmol OH⁻ toegevoegd', 'n = c × V', 'medium', g.nOH, {eenheid: 'mmol'}),
          getal(`mmol ${t.f}`, `Molverhouding ${t.f} : OH⁻ = 1 : ${t.r}.`, 'medium', g.nZ, {eenheid: 'mmol', fout: v => t.r > 1 && M.isGoed(v, g.nOH) ? `Gebruik de molverhouding 1 : ${t.r}.` : ''}),
          getal(`[${t.f}]`, 'c = n : V', 'altijd', g.antwoord, {eenheid: 'mol L⁻¹', sf: 4, fout: v => t.r > 1 && M.isGoed(v, g.antwoord * t.r) ? `Gebruik de molverhouding 1 : ${t.r}.` : '', antwoord: `${komma(g.Vb, 2)} × ${komma(g.cb, 4)} = ${sig(g.nOH, 4)} mmol OH⁻ → ${sig(g.nZ, 4)} mmol ${t.f} → ${sig(g.antwoord, 4)} M.`})]};
    }
    case 'zwakph': {
      const zuur = g.type === 'zuur';
      return {prompt: `<div class="ask">Bereken de pH van een ${g.c.t} M oplossing van ${g.naam} (298 K).</div><div class="mid">${zuur ? `${g.f} + H₂O ⇄ ${M.alsZuur(g.f).base} + H₃O⁺` : `${g.f} + H₂O ⇄ ${g.zuurVan} + OH⁻`}</div>${geg([zuur ? `Kz = ${g.KT}` : `Kb = ${g.KT}`])}`,
        resTekst: `${g.c.t} M ${g.f} → pH ${ph(g.antwoord, 2)}`,
        beeld: na => toonPH({pH: na ? g.antwoord : null, pHT: ph(g.antwoord, 2), pad: zuur ? ['h', 'ph'] : ['oh', 'poh', 'ph'], waarden: na ? (zuur ? {h: `${sig(g.x, 2)} M`, ph: ph(g.antwoord, 2)} : {oh: `${sig(g.x, 2)} M`, poh: ph(g.pOH, 2), ph: ph(g.antwoord, 2)}) : {}, titel: `${g.f}, ${g.c.t} M`}),
        stappen: [getal(zuur ? '[H₃O⁺]' : '[OH⁻]', `x² : (c − x) = ${zuur ? 'Kz' : 'Kb'}; x is klein, dus x = √(${zuur ? 'Kz' : 'Kb'} × c).`, 'medium', g.x, {eenheid: 'mol L⁻¹', marge: .03, fout: v => M.isGoed(v, g.c.v, .05) ? `${g.f} is zwak: maar een klein deel reageert. Gebruik ${zuur ? 'Kz' : 'Kb'}.` : M.isGoed(v, g.K * g.c.v, .05) ? 'Vergeet de wortel niet.' : ''}),
          getal('pH', zuur ? 'pH = −log[H₃O⁺]' : 'pOH = −log[OH⁻], dan pH = 14,00 − pOH', 'altijd', g.antwoord, {ph: true, dec: 2, fout: v => Math.abs(v - M.pH(g.c.v)) < .02 || Math.abs(v - (14 + Math.log10(g.c.v))) < .02 ? `Je rekent alsof ${g.f} sterk is. Gebruik ${zuur ? 'Kz' : 'Kb'}.` : !zuur && Math.abs(v - g.pOH) < .02 ? 'Dat is de pOH.' : '', antwoord: `x = √(${g.KT} × ${g.c.t}) = ${sig(g.x, 2)} M → pH ${ph(g.antwoord, 2)}.`})]};
    }
    case 'exact': return {prompt: `<div class="ask">Bereken de pH van een ${g.c.t} M oplossing van ${g.naam}. Los de vergelijking exact op.</div><div class="mid">x² : (c − x) = Kz</div>${geg([`Kz = ${g.KT}`])}`, resTekst: `exact: pH ${ph(g.antwoord, 2)}`,
      stappen: [getal('[H₃O⁺] met de abc-formule', 'x² + Kz·x − Kz·c = 0, dus x = (−Kz + √(Kz² + 4·Kz·c)) : 2', 'altijd', g.x, {eenheid: 'mol L⁻¹', marge: .01, fout: v => M.isGoed(v, g.xb, .01) ? `Dat is de benadering √(Kz × c). Hier is x ${Math.round(g.xb / g.c.v * 100)} % van c: los exact op.` : ''}),
        getal('pH', 'pH = −log x', 'altijd', g.antwoord, {ph: true, dec: 2, antwoord: `x = ${sig(g.x, 3)} M → pH ${ph(g.antwoord, 2)} (benadering: ${ph(M.pH(g.xb), 2)}).`})]};
    case 'half': return {prompt: `<div class="ask">Een oplossing van ${g.naam} wordt getitreerd met natronloog. Wat is de pH op het halve-equivalentiepunt?</div><div class="mid">${g.f}</div>${geg([`Kz = ${g.KT}`])}`, resTekst: `pH = pKz = ${ph(g.antwoord, 2)}`,
      stappen: [keuze('Wat geldt op het halve-equivalentiepunt?', 'De helft van het zuur is omgezet in de geconjugeerde base.', 'full', ['[HZ] = [Z⁻]', '[HZ] = 0', '[H₃O⁺] = [OH⁻]'], 0, ['', 'Dat is pas na het equivalentiepunt.', 'Dat geldt bij pH 7.']),
        getal('pH', 'Als [HZ] = [Z⁻], dan [H₃O⁺] = Kz, dus pH = pKz = −log Kz.', 'altijd', g.antwoord, {ph: true, dec: 2, antwoord: `pH = −log ${g.KT} = ${ph(g.antwoord, 2)}.`})]};
  }
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level), g = Q.g, klaar = Q.stap >= Q.stappen.length;
  let html = `<div class="qhead"><span>${levels().indexOf(L) + 1}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${g.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.eenheid ? `Antwoord (${s.eenheid})` : 'Antwoord'}</label><input id="in${i}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${esc(s.ingevuld || '')}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? 'good' : ''}" id="fb${i}" aria-live="polite">${af ? `<b>Goed.</b> ${s.goedTekst || ''}` : ''}</div>`;
    if (i === Q.stappen.length - 1) html += `<div id="nextwrap"></div>`;
    html += `</section>`;
  });
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; zetTab('oefen'); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = +b.dataset.k, s = Q.stappen[i];
    if (k === s.goed) { s.goedTekst = s.uitleg || ''; stapGoed(i); }
    else { Q.fout = true; (s.fouteKeuzes ||= []).push(k); b.classList.add('no'); b.disabled = true; const fb = $('#fb' + i); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fouten[k] || 'Kies een ander antwoord.'}`; }
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); controleerGetal(+f.dataset.f); }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
/* een getal nakijken: waarde, en daarna het aantal significante cijfers of decimalen */
function controleerGetal(i) {
  const s = Q.stappen[i], inp = $('#in' + i), fb = $('#fb' + i), tekst = inp.value, v = M.leesGetal(tekst);
  if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>Geen getal.</b> Gebruik een komma, of typ bijvoorbeeld 4,8·10²⁴ als 4,8e24.'; return; }
  let goed;
  if (s.exact) goed = v === s.juist;
  else if (s.ph) goed = Math.abs(v - s.juist) <= 0.02;
  else if (s.decimalen != null) goed = Math.abs(v - s.juist) < 1e-9;
  else if (s.streng) goed = Math.abs(v - s.juist) <= Math.abs(s.juist) * 1e-9;
  else goed = s.marge != null && s.marge < .01 ? M.isGoed(v, s.juist, s.marge) : M.klopt1(tekst, s.juist);
  if (!goed) {
    Q.fout = true; fb.className = 'fb bad';
    // goed gerekend, maar niet (goed) afgerond?
    let extra = s.fout ? s.fout(v) : '';
    if (!extra && s.streng && M.isGoed(v, s.juist, .06)) extra = `De waarde is bijna goed. Rond af op ${s.sf} significante cijfers: gebruik zo nodig de wetenschappelijke notatie.`;
    if (!extra && s.decimalen != null && Math.abs(v - s.juist) < 1) extra = `Rond af op ${s.decimalen} decimal${s.decimalen === 1 ? 'e' : 'en'}.`;
    if (!extra && s.ph && Math.abs(v - s.juist) < .3) extra = 'Bijna. Reken nog eens na: rond pas aan het eind af.';
    if (!extra && s.sf && M.isGoed(v, s.juist, .06)) extra = `Bijna. Je antwoord wijkt iets af. Rond pas aan het eind af, op ${s.sf} significante cijfers.`;
    fb.innerHTML = `<b>Niet goed.</b> ${extra || 'Kijk naar de eenheden en de formule in de hint.'} Probeer het nog eens.`; return;
  }
  if (s.streng && M.sigCijfers(tekst) !== s.sf) { Q.fout = true; fb.className = 'fb hint'; fb.innerHTML = `<b>Bijna.</b> De waarde klopt, maar het aantal significante cijfers niet: je geeft er ${M.sigCijfers(tekst)}, het moeten er ${s.sf} zijn.`; return; }
  if (s.decimalen != null && Math.max(0, M.decimalen(tekst)) !== s.decimalen) { Q.fout = true; fb.className = 'fb hint'; fb.innerHTML = `<b>Bijna.</b> De waarde klopt, maar schrijf ${s.decimalen} decimal${s.decimalen === 1 ? 'e' : 'en'}.`; return; }
  s.ingevuld = tekst;
  const decIn = (tekst.replace(/[−–]/g, '-').split(/[.,]/)[1] || '').replace(/\D.*$/, '').length;
  const sfNoot = s.ph && s.dec != null && decIn !== s.dec ? ` Let op: geef de pH in ${s.dec} decimal${s.dec === 1 ? 'e' : 'en'} (evenveel als de significante cijfers van de concentratie): ${M.komma(s.juist, s.dec)}.`
    : s.sf && !s.streng && !s.ph && M.sigCijfers(tekst) !== s.sf ? ` Let op: geef je antwoord in ${s.sf} significante cijfers (evenveel als de decimalen van de pH): ${sig(s.juist, s.sf)}.` : '';
  s.goedTekst = (s.antwoord || '') + sfNoot; stapGoed(i);
}
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) { const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon); Q.beeld?.(true); }
  renderVraag();
}
function eindVraag() {
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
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
    ${R.goed >= MASTER ? `<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

/* ---------- start ---------- */
{ const id = UitlegHulp.hervat(), w = WALK.find(x => x.id === id); if (w) { if (w.hbo) NIV = 'hbo'; W = walk().indexOf(w); TAB = 'uitleg'; } }   // terug van een ander lab: verder bij dezelfde stap
zetNiveau(NIV);
zetTab(TAB);
