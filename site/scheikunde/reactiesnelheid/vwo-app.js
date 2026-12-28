/* =====================================================================
   Reactiesnelheid havo/vwo en hbo/wo – de app
   Rekenwerk in vwo-model.js; het vat bouwt voort op Box uit gedeeld/deeltjes.js.
   ===================================================================== */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './vwo-uitleghulp.js';
import {Box, tekenStandaard} from '../../gedeeld/deeltjes.js';
import * as M from './vwo-model.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'reactiesnelheid-vwo';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const minder = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const {fmt} = M;
const komma = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');

/* =====================================================================
   Het vat: Box uit gedeeld/deeltjes.js, met de beweging van het botsingsmodel
   ===================================================================== */
class BotsVat extends Box {
  constructor(canvas) { super(canvas, {w: M.W, h: M.H}); this.model = new M.Botsing(); this.P = this.model.P; }
  step(dt) {
    if (!this.paused) {
      if (minder()) { for (let k = 0; k < 4; k++) this.model.stap(dt / 4); } else this.model.stap(dt);
    }
    this.P = this.model.P;
    const f = Math.min(1, this.model.conc('i2') / 0.04);
    this.tint = `rgba(107,47,166,${(0.04 + 0.4 * f).toFixed(3)})`;
    this.draw();
  }
}
const vat = new BotsVat($('#vat'));
let GM = 'conc', vorige = null, volgendMonster = 0, wacht = 0;
const S = {h2: 30, i2: 30, T: 300, kat: false};
function start(o = {}, {bewaarVorige = true} = {}) {
  if (bewaarVorige && vat.model.t > 3) vorige = {d: vat.model.monsters.slice(), naam: naamRun()};
  Object.assign(S, o); vat.model.reset({h2: S.h2, i2: S.i2, T: S.T, kat: S.kat}); vat.P = vat.model.P; volgendMonster = 0; tekenAlles();
}
const naamRun = () => `${vat.model.tel('h2') + vat.model.tel('hi') / 2} H₂ · ${Math.round(vat.model.T)} K${vat.model.kat ? ' · kat.' : ''}`;
let last = 0;
function lus(t) {
  const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
  if (!document.hidden && $('#vat').offsetParent !== null) {
    const m = vat.model;
    if (m.t < 60 || vat.paused) vat.step(m.t < 60 ? dt : 0);
    if (!vat.paused && m.t >= volgendMonster && m.t <= 60.01) { m.monster(); volgendMonster = m.t + 0.5; }
    wacht -= dt; if (wacht <= 0) { wacht = 0.25; tekenAlles(); }
  }
  requestAnimationFrame(lus);
}
requestAnimationFrame(lus);
$('#pauze').onclick = () => { vat.paused = !vat.paused; $('#pauze').setAttribute('aria-pressed', String(vat.paused)); $('#pauze').textContent = vat.paused ? 'Verder' : 'Pauzeren'; };
$('#opnieuw').onclick = () => start({}, {bewaarVorige: true});
document.querySelectorAll('#gm button').forEach(b => b.onclick = () => zetGrafiek(b.dataset.gm));
function zetGrafiek(m) { GM = m; document.querySelectorAll('#gm button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.gm === m))); grafiek(); }

function legenda() {
  const box = $('#legenda'); box.innerHTML = '';
  for (const [s, t] of [['h2', 'H₂'], ['i2', 'I₂'], ['hi', 'HI']]) {
    const sp = document.createElement('span'), cv = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = 28 * dpr; cv.height = 22 * dpr; cv.style.width = '28px'; cv.style.height = '22px'; cv.style.verticalAlign = 'middle'; cv.setAttribute('aria-hidden', 'true');
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); tekenStandaard(c, {type: s, x: 14, y: 11, a: 0});
    sp.append(cv, ` ${t}`); box.append(sp);
  }
  const e = document.createElement('span'); e.className = 'small'; e.textContent = '· 1 deeltje = 0,001 mol in 1,0 L'; box.append(e);
}
function tekenAlles() { toestand(); grafiek(); tellers(); }
function toestand() { $('#toestand').textContent = `T = ${Math.round(vat.model.T)} K (${Math.round(vat.model.T - 273)} °C)${vat.model.kat ? ' · katalysator' : ''} · t = ${Math.min(60, Math.floor(vat.model.t))} s`; }
function snelheidNu() { const d = vat.model.monsters; if (d.length < 3) return null; const a = d.at(-1), b = d.find(p => p.t >= a.t - 10) || d[0]; const dt = a.t - b.t; return dt > 1 ? (b.i2 - a.i2) / dt : null; }
function tellers() {
  const p = vat.model.perSeconde, s = snelheidNu(), frac = M.fractieBoven(vat.model.Ea, vat.model.T);
  $('#tellers').innerHTML = `Botsingen H₂–I₂: <b>${komma(p.botsingen, 1)}</b> per s · effectief: <b>${komma(p.effectief, 1)}</b> per s<br>Gemiddelde snelheid (laatste 10 s): <b>${s == null ? '…' : fmt(Math.max(0, s), 2) + ' mol L⁻¹ s⁻¹'}</b> · genoeg energie: <b>${komma(frac * 100, 1)}%</b> van de botsingen`;
}
function grafiek() {
  const svg = $('#graf');
  if (GM === 'energie') return energieGrafiek(svg);
  const x0 = 44, x1 = 300, y0 = 132, y1 = 16, d = vat.model.monsters;
  const top = Math.max(...d.map(p => Math.max(p.h2, p.i2, p.hi)), ...(vorige ? vorige.d.map(p => p.i2) : [0]));
  const ymax = top <= 0.02 ? 0.02 : top <= 0.04 ? 0.04 : top <= 0.06 ? 0.06 : 0.08;
  const X = t => x0 + t / 60 * (x1 - x0), Y = c => y0 - c / ymax * (y0 - y1);
  let h = '';
  for (let i = 0; i <= 4; i++) { const y = y0 - i * (y0 - y1) / 4; h += `<line class="grid" x1="${x0}" x2="${x1}" y1="${y}" y2="${y}"/><text x="${x0 - 4}" y="${y + 3.5}" text-anchor="end">${fmt(ymax * i / 4, 2)}</text>`; }
  for (let t = 0; t <= 60; t += 10) h += `<text x="${X(t)}" y="${y0 + 13}" text-anchor="middle">${t}</text>`;
  h += `<line class="ax" x1="${x0}" x2="${x0}" y1="${y1}" y2="${y0}"/><line class="ax" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/><text x="4" y="10">c (mol/L)</text><text x="${x1}" y="${y0 + 25}" text-anchor="end">t (s)</text>`;
  const lijn = (pts, k, kleur, streep = '') => `<polyline fill="none" stroke="${kleur}" stroke-width="2.4" ${streep ? `stroke-dasharray="${streep}"` : ''} points="${pts.map(p => `${X(p.t).toFixed(1)},${Y(p[k]).toFixed(1)}`).join(' ')}"/>`;
  if (vorige) h += lijn(vorige.d, 'i2', '#9aa3ad', '4 4') + `<text x="${x1 + 4}" y="${Math.min(y0, Y(vorige.d.at(-1).i2) + 3.5)}" style="fill:#5b6558">vorige</text>`;
  h += lijn(d, 'hi', '#b45309', '2 3') + lijn(d, 'h2', '#5b6558', '7 4') + lijn(d, 'i2', '#6b2fa6');
  const eind = [{t: 'I₂', y: Y(d.at(-1).i2), k: '#6b2fa6'}, {t: 'H₂', y: Y(d.at(-1).h2), k: '#5b6558'}, {t: 'HI', y: Y(d.at(-1).hi), k: '#b45309'}].sort((a, b) => a.y - b.y);
  for (let i = 1; i < eind.length; i++) if (eind[i].y - eind[i - 1].y < 11) eind[i].y = eind[i - 1].y + 11;
  for (const e of eind) h += `<text x="${x1 + 4}" y="${e.y + 3.5}" style="fill:${e.k};font-weight:700">${e.t}</text>`;
  svg.innerHTML = h;
  svg.setAttribute('aria-label', `Concentratie-tijddiagram. Nu: [I₂] ${fmt(d.at(-1).i2, 2)}, [HI] ${fmt(d.at(-1).hi, 2)} mol/L.`);
}
function energieGrafiek(svg) {
  const x0 = 44, x1 = 330, y0 = 132, y1 = 14, Emax = 30e3, T = vat.model.T, Ea = vat.model.Ea;
  const fmax = M.verdeling(R1 * 250 / 2, 250) * 1.15;
  const X = E => x0 + E / Emax * (x1 - x0), Y = f => y0 - f / fmax * (y0 - y1);
  const pad = (temp, van = 0) => { let p = ''; for (let i = 0; i <= 120; i++) { const E = van + (Emax - van) * i / 120; p += `${i ? 'L' : 'M'}${X(E).toFixed(1)} ${Y(M.verdeling(Math.max(E, 1), temp)).toFixed(1)}`; } return p; };
  let h = `<line class="ax" x1="${x0}" x2="${x0}" y1="${y1}" y2="${y0}"/><line class="ax" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>
    <text x="4" y="10">aantal botsingen</text><text x="${x1}" y="${y0 + 25}" text-anchor="end">botsingsenergie (kJ/mol)</text>`;
  for (let E = 0; E <= Emax; E += 5e3) h += `<text x="${X(E)}" y="${y0 + 13}" text-anchor="middle">${E / 1000}</text>`;
  h += `<path d="${pad(T, Ea)} L${X(Emax)} ${y0} L${X(Ea)} ${y0} Z" fill="var(--vak)" opacity=".22"/>`;
  if (Math.abs(T - 300) > 1) h += `<path d="${pad(300)}" fill="none" stroke="#9aa3ad" stroke-width="2" stroke-dasharray="4 4"/><text x="${X(2.2e3)}" y="${Y(M.verdeling(2.2e3, 300)) - 6}" style="fill:#5b6558">300 K</text>`;
  h += `<path d="${pad(T)}" fill="none" stroke="var(--vak)" stroke-width="2.6"/>`;
  h += `<line x1="${X(Ea)}" x2="${X(Ea)}" y1="${y1}" y2="${y0}" stroke="#1d211c" stroke-width="2"/><text x="${X(Ea) + 4}" y="${y1 + 10}" style="font-weight:700">Eₐ${vat.model.kat ? ' (met katalysator)' : ''}</text>`;
  if (vat.model.kat) h += `<line x1="${X(M.EA)}" x2="${X(M.EA)}" y1="${y1 + 16}" y2="${y0}" stroke="#9aa3ad" stroke-width="2" stroke-dasharray="4 4"/><text x="${X(M.EA) + 4}" y="${y1 + 26}" style="fill:#5b6558">zonder</text>`;
  h += `<text x="${X(Ea) + 6}" y="${y0 - 8}" style="fill:var(--vak);font-weight:700">${komma(M.fractieBoven(Ea, T) * 100, 1)}%</text>`;
  svg.innerHTML = h;
  svg.setAttribute('aria-label', `Energieverdeling bij ${Math.round(T)} K. ${komma(M.fractieBoven(Ea, T) * 100, 1)}% van de botsingen heeft meer energie dan Eₐ = ${Ea / 1000} kJ/mol.`);
}
const R1 = M.R;
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const NIVEAUS = [{id: 'havo', naam: 'havo/vwo', extra: 'reactiesnelheid berekenen en de energieverdeling van deeltjes'}, {id: 'hbo', naam: 'hbo/wo', extra: 'reactiesnelheid berekenen, orde, halfwaardetijd en de vergelijking van Arrhenius'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
Niveau.paginas([{id: 'vmbo', naam: 'vmbo', pagina: 'index.html'}]);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  if (t !== TAB) stopSpeel();
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'vrij') { start({h2: 30, i2: 30, T: 300, kat: false}, {bewaarVorige: false}); vorige = null; caption('H₂ + I₂ → 2 HI', 'Kijk hoe vaak een H₂ en een I₂ botsen, en hoe vaak dat een reactie geeft.'); }
  if (t === 'oefen' && !Q) caption('Leerpad', 'Kies een onderdeel.');
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {...lees('instellingen', {}), niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0; render();
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { Q = null; R = null; Niveau.bewaar(NIVEAUS, b.dataset.n); zetNiveau(b.dataset.n); });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen
   ===================================================================== */
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Waterstof (H₂) en jood (I₂) reageren tot waterstofjodide (HI). Verander de concentratie, de temperatuur of zet een katalysator in. Druk op Start: de vorige meting blijft als stippellijn in de grafiek staan.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Verander iets en start een nieuwe meting.</p>
    <div class="formule" style="font-size:1.1rem;font-weight:700;text-align:center;padding:6px;background:var(--wash);border-radius:8px">H₂(g) + I₂(g) → 2 HI(g)</div>
    <div class="rij"><label for="vh2">Begin: H₂ <span class="waarde" id="vh2w">${S.h2} deeltjes (${komma(S.h2 / 1000, 3)} mol/L)</span></label><input type="range" id="vh2" min="10" max="40" step="5" value="${S.h2}"></div>
    <div class="rij"><label for="vi2">Begin: I₂ <span class="waarde" id="vi2w">${S.i2} deeltjes (${komma(S.i2 / 1000, 3)} mol/L)</span></label><input type="range" id="vi2" min="10" max="40" step="5" value="${S.i2}"></div>
    <div class="rij"><label for="vT">Temperatuur <span class="waarde" id="vTw">${S.T} K (${S.T - 273} °C)</span></label><input type="range" id="vT" min="${M.T.min}" max="${M.T.max}" step="${M.T.stap}" value="${S.T}"></div>
    <div class="actions"><button type="button" class="chipbtn" id="vkat" aria-pressed="${S.kat}">Katalysator</button></div>
    <label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"><option value="">Gaat de reactie sneller of langzamer dan de vorige meting?</option><option value="sneller">Sneller</option><option value="langzamer">Langzamer</option><option value="gelijk">Even snel</option></select>
    <div class="actions"><button type="button" class="btn" id="vstart">▶ Start de meting</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
  </section>
  <section class="card"><h3>Wat zie je?</h3>
    <ul><li>Alleen een botsing met genoeg energie (meer dan Eₐ) geeft een reactie: een <b>effectieve botsing</b>. Kijk naar de gele kringetjes.</li>
    <li>Onder het vat staan de botsingen per seconde en de gemiddelde reactiesnelheid.</li>
    <li>Kies bij de grafiek <b>energieverdeling</b>: het gekleurde deel rechts van Eₐ zijn de botsingen met genoeg energie.</li></ul></section>`;
  const opslaan = () => { S.h2 = +$('#vh2').value; S.i2 = +$('#vi2').value; S.T = +$('#vT').value; $('#vh2w').textContent = `${S.h2} deeltjes (${komma(S.h2 / 1000, 3)} mol/L)`; $('#vi2w').textContent = `${S.i2} deeltjes (${komma(S.i2 / 1000, 3)} mol/L)`; $('#vTw').textContent = `${S.T} K (${S.T - 273} °C)`; };
  ['#vh2', '#vi2', '#vT'].forEach(id => $(id).oninput = opslaan);
  $('#vkat').onclick = () => { S.kat = !S.kat; $('#vkat').setAttribute('aria-pressed', String(S.kat)); };
  $('#vstart').onclick = () => {
    const oud = vat.model.t > 3 ? {T: vat.model.T, kat: vat.model.kat} : null, p = $('#vpred').value;
    start({h2: S.h2, i2: S.i2, T: S.T, kat: S.kat});
    const fb = $('#vfb');
    if (oud) {
      const factor = verwachteFactor(oud);
      const uit = factor > 1.15 ? 'sneller' : factor < 0.87 ? 'langzamer' : 'gelijk';
      fb.className = 'fb info';
      fb.textContent = `Volgens het model gaat deze meting ongeveer ${komma(factor, 1)} keer zo snel als de vorige (${uit === 'gelijk' ? 'even snel' : uit}). ${redenen(oud)}${p ? (p === uit ? ' Je voorspelling klopt.' : ' Je voorspelling klopte niet.') : ''}`;
    } else { fb.className = 'fb info'; fb.textContent = 'De meting loopt. Verander daarna iets en start opnieuw om te vergelijken.'; }
    $('#vpred').value = '';
  };
}
/* verwachte verhouding van de beginsnelheid: concentraties × fractie boven Eₐ × botsingsfrequentie (∝ √T) */
function verwachteFactor(oud) {
  const m = vat.model, nu = M.fractieBoven(m.Ea, m.T) * Math.sqrt(m.T) * S.h2 * S.i2;
  const o = M.fractieBoven(oud.kat ? M.EA_KAT : M.EA, oud.T) * Math.sqrt(oud.T) * (vorige ? vorige.d[0].h2 * 1000 : 30) * (vorige ? vorige.d[0].i2 * 1000 : 30);
  return nu / o;
}
function redenen(oud) {
  const t = [];
  if (vorige && (S.h2 !== Math.round(vorige.d[0].h2 * 1000) || S.i2 !== Math.round(vorige.d[0].i2 * 1000))) t.push('andere concentratie: meer of minder botsingen per seconde');
  if (Math.round(oud.T) !== S.T) t.push(S.T > oud.T ? 'hogere temperatuur: snellere deeltjes en meer botsingen met genoeg energie' : 'lagere temperatuur: tragere deeltjes en minder botsingen met genoeg energie');
  if (oud.kat !== S.kat) t.push(S.kat ? 'katalysator: lagere Eₐ, dus meer effectieve botsingen' : 'zonder katalysator: hogere Eₐ');
  return t.length ? 'Reden: ' + t.join('; ') + '.' : '';
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'rh-wat', t: 'Wat is reactiesnelheid?', p: 'De <b>reactiesnelheid</b> zegt hoeveel mol stof per liter per seconde reageert of ontstaat. De eenheid is <b>mol L⁻¹ s⁻¹</b>. Kijk naar de grafiek: [I₂] daalt en [HI] stijgt.'},
  {id: 'rh-gemiddeld', t: 'Gemiddelde snelheid', p: 'De <b>gemiddelde reactiesnelheid</b> tussen twee tijdstippen is s = Δ[stof] / Δt. Voor een beginstof neem je de afname: s = −Δ[I₂] / Δt. Onder het vat zie je de gemiddelde snelheid van de laatste 10 seconden.'},
  {id: 'rh-neemt-af', t: 'De snelheid neemt af', p: 'In het begin daalt [I₂] snel, daarna steeds langzamer. De beginstoffen raken op: er zijn <b>minder botsingen</b> per seconde. Hoe steiler de grafiek, hoe groter de snelheid. Op één moment lees je de snelheid af met een <b>raaklijn</b>.'},
  {id: 'rh-botsen', t: 'Botsende deeltjes', p: 'Deeltjes reageren alleen als ze <b>botsen</b>. Niet elke botsing geeft een reactie. Alleen een botsing met genoeg energie is een <b>effectieve botsing</b>: dan zie je een geel kringetje. Kijk onder het vat: veel botsingen, weinig effectief.'},
  {id: 'rh-ea', t: 'Activeringsenergie', gm: 'energie', p: 'De energie die minstens nodig is, heet de <b>activeringsenergie Eₐ</b>. De grafiek laat zien hoeveel botsingen elke energie hebben. Alleen het gekleurde deel rechts van Eₐ is effectief.'},
  {id: 'rh-conc', t: 'Concentratie hoger', o: {h2: 40, i2: 40}, p: 'Meer deeltjes per liter: <b>meer botsingen per seconde</b>, dus ook meer effectieve botsingen. De reactie gaat sneller. De stippellijn is de vorige meting.'},
  {id: 'rh-temp', t: 'Temperatuur hoger', o: {T: 425}, gm: 'energie', p: 'Bij een hogere temperatuur bewegen de deeltjes sneller. Er zijn meer botsingen, en de energieverdeling schuift naar rechts: een <b>groter deel</b> van de botsingen heeft genoeg energie. Dat tweede effect is het grootst.'},
  {id: 'rh-kat', t: 'Een katalysator', o: {kat: true}, gm: 'energie', p: 'Een katalysator zorgt voor een andere route met een <b>lagere Eₐ</b>. De lijn van Eₐ schuift naar links, dus meer botsingen zijn effectief. De katalysator raakt niet op.'},
  {id: 'rh-verdeling', t: 'Verdelingsgraad', p: 'Bij een reactie met een vaste stof (zink in zoutzuur) kunnen alleen deeltjes aan het <b>oppervlak</b> botsen. Poeder heeft een veel groter oppervlak dan een korrel: meer botsingen per seconde, dus sneller.'},
  {id: 'rh-orde', t: 'Snelheidsvergelijking', hbo: true, p: 'Voor deze reactie geldt <b>s = k · [H₂] · [I₂]</b>. De machten (hier 1 en 1) heten de <b>orde</b>; je bepaalt ze met proeven, niet uit de reactievergelijking. Verdubbel je [H₂], dan verdubbelt s. Totaal is dit een tweede-ordereactie.'},
  {id: 'rh-half', t: 'Halfwaardetijd', hbo: true, p: 'Bij een eerste-ordereactie (s = k[A]) daalt [A] exponentieel: [A] = [A]₀ · e^(−kt). De <b>halfwaardetijd</b> t½ = ln 2 / k hangt dan niet van de beginconcentratie af.'},
  {id: 'rh-arrhenius', t: 'Arrhenius', hbo: true, o: {T: 400}, gm: 'energie', p: 'De snelheidsconstante hangt af van de temperatuur: <b>k = A · e^(−Eₐ/RT)</b>. Dus ln(k₂/k₁) = −Eₐ/R · (1/T₂ − 1/T₁). De factor e^(−Eₐ/RT) hoort bij het gekleurde deel van de energieverdeling.'},
];
const walk = () => WALK.filter(x => !x.hbo || NIV === 'hbo');
let W = 0, speelInt = null;
function gaStap(i) {
  W = i; const w = walk()[W];
  vorige = null; start({h2: 30, i2: 30, T: 300, kat: false}, {bewaarVorige: false});
  if (w.o) { // vergelijkingsmeting bij de standaardinstelling, daarna de veranderde meting live
    const m = vat.model; for (let k = 0; k < 1200; k++) { m.stap(0.05); if (k % 10 === 9) m.monster(); }
    vorige = {d: m.monsters.slice()}; start({h2: 30, i2: 30, T: 300, kat: false, ...w.o}, {bewaarVorige: false}); }
  zetGrafiek(w.gm || 'conc');
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
function stopSpeel() { clearInterval(speelInt); speelInt = null; }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.hbo || n === 'hbo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speelInt ? '■ Stoppen' : '▶ Speel alles af'}</button></div></section>
  <section class="card uitleg"><h2>Vijf factoren</h2>
    <table><thead><tr><th>Factor</th><th>Wat doet het?</th></tr></thead><tbody>
      <tr><td>Soort stof</td><td>Sommige stoffen reageren met een lagere Eₐ dan andere.</td></tr>
      <tr><td>Concentratie</td><td>Meer deeltjes per liter: meer botsingen per seconde.</td></tr>
      <tr><td>Verdelingsgraad</td><td>Groter oppervlak: meer botsingen per seconde.</td></tr>
      <tr><td>Temperatuur</td><td>Snellere deeltjes: meer botsingen, en meer botsingen met genoeg energie.</td></tr>
      <tr><td>Katalysator</td><td>Lagere Eₐ: meer botsingen zijn effectief.</td></tr></tbody></table></section>
  <section class="card uitleg"><h2>Rekenen</h2>
    <ul><li>Gemiddelde snelheid: s = Δ[stof] / Δt in mol L⁻¹ s⁻¹ (voor een beginstof de afname).</li><li>Uit een hoeveelheid gas: eerst Δ[stof] = Δn / V.</li>
    ${NIV === 'hbo' ? '<li>Snelheidsvergelijking: s = k · [A]^m · [B]^n</li><li>Eerste orde: [A] = [A]₀ · e^(−kt), t½ = ln 2 / k</li><li>Arrhenius: ln(k₂/k₁) = −Eₐ/R · (1/T₂ − 1/T₁)</li>' : ''}</ul></section>`;
  $('#wvor').onclick = () => { stopSpeel(); gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { stopSpeel(); gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopSpeel(); gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: id => { const i = walk().findIndex(x => x.id === id); if (i >= 0) { stopSpeel(); gaStap(i); renderUitleg(); } }});
  $('#wspeel').onclick = () => {
    if (speelInt) { stopSpeel(); renderUitleg(); return; }
    gaStap(0); speelInt = setInterval(() => { if (vat.paused || TAB !== 'uitleg') return; if (W < walk().length - 1) { gaStap(W + 1); renderUitleg(); } else { stopSpeel(); renderUitleg(); } }, 12000);
    renderUitleg();
  };
}
document.addEventListener('click', e => { if (speelInt && e.target.closest('.uh-knop')) { stopSpeel(); const k = $('#wspeel'); if (k) k.textContent = '▶ Speel alles af'; } });   // wie hulp opent, krijgt niet vanzelf de volgende stap
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Gemiddelde reactiesnelheid', ex: 's = Δ[stof] / Δt', desc: 'Reken de gemiddelde snelheid uit, ook uit een hoeveelheid gas.', soort: ['gemiddeld', 'gemiddeld', 'gas']},
  {id: 2, title: 'Botsende-deeltjesmodel', ex: 'effectieve botsingen', desc: 'Kies de juiste verklaring voor een snellere of langzamere reactie.', soort: ['verklaring']},
  {id: 3, title: 'Energieverdeling en Eₐ', ex: 'genoeg energie?', desc: 'Lees de energieverdeling af bij temperatuur en katalysator.', soort: ['verdeling']},
  {id: 4, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['gemiddeld', 'gas', 'verklaring', 'verdeling']},
  {id: 5, title: 'Orde en snelheidsvergelijking', ex: 's = k[A]^m[B]^n', desc: 'Bepaal de orde met beginsnelheden en reken k uit.', soort: ['orde'], hbo: true},
  {id: 6, title: 'Halfwaardetijd', ex: 't½ = ln 2 / k', desc: 'Reken met een eerste-ordereactie.', soort: ['half'], hbo: true},
  {id: 7, title: 'Arrhenius', ex: 'k bij een andere T', desc: 'Reken k of Eₐ uit met de vergelijking van Arrhenius.', soort: ['arrhenius'], hbo: true},
  {id: 8, title: 'Alles door elkaar (hbo/wo)', ex: 'hbo/wo', desc: 'Vragen van alle onderdelen.', soort: ['gemiddeld', 'verklaring', 'verdeling', 'orde', 'half', 'arrhenius'], hbo: true},
];
const levels = () => LEVELS.filter(l => !l.hbo || NIV === 'hbo');
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const GEN = {gemiddeld: M.genGemiddeld, gas: M.genGas, verklaring: M.genVerklaring, verdeling: M.genVerdeling, orde: M.genOrde, half: M.genHalf, arrhenius: M.genArrhenius};
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map(l => { const p = PROG[l.id] || {}; return `${l.id === 5 ? '<li class="groep">Verder voor hbo/wo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : l.id}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; nieuweVraag(); }
const sleutelVraag = g => JSON.stringify([g.soort, g.rx?.vgl, g.v?.wat, g.vraag, g.vorm]);
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let g, n = 0;
  do { g = GEN[L.soort[Math.floor(Math.random() * L.soort.length)]](); n++; } while (n < 8 && R.vorige && sleutelVraag(g) === R.vorige);
  R.vorige = sleutelVraag(g);
  Q = bouwVraag(g); Q.g = g; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  if (g.soort === 'verdeling') { vorige = null; start({h2: 30, i2: 30, T: 300, kat: false}, {bewaarVorige: false}); zetGrafiek('energie'); caption('Energieverdeling bij 300 K', 'Kijk naar het gekleurde deel rechts van Eₐ.'); }
  else caption(g.label[0].toUpperCase() + g.label.slice(1), 'Het vat loopt mee als voorbeeld.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, marge: 0.02, ...extra});
const schud = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function bouwVraag(g) {
  switch (g.soort) {
    case 'gemiddeld': {
      const dc = Math.abs(g.c2 - g.c1), dt = g.t2 - g.t1, begin = g.rx.kant === 'begin';
      return {
        prompt: `<div class="ask">Bereken de gemiddelde reactiesnelheid tussen t = ${g.t1} s en t = ${g.t2} s, uitgedrukt in ${g.rx.stof}.</div><div class="mid">${g.rx.vgl}</div>
          <table class="boe"><thead><tr><th>t (s)</th><th>[${g.rx.stof}] (mol L⁻¹)</th></tr></thead><tbody><tr><td>${g.t1}</td><td>${komma(g.c1, 3)}</td></tr><tr><td>${g.t2}</td><td>${komma(g.c2, 3)}</td></tr></tbody></table>`,
        resTekst: `${g.rx.stof}: s = ${fmt(g.antwoord, 3)} mol L⁻¹ s⁻¹`,
        stappen: [
          getal(`Hoeveel is [${g.rx.stof}] ${begin ? 'gedaald' : 'gestegen'}?`, 'Trek de twee concentraties van elkaar af.', 'full', dc, {eenheid: 'mol L⁻¹', marge: 0.005, antwoord: `${komma(dc, 3)} mol L⁻¹`, fout: () => 'Bereken het verschil tussen de twee concentraties.'}),
          getal(`Hoeveel seconden zit ertussen?`, 'Δt = t₂ − t₁', 'medium', dt, {eenheid: 's', marge: 0.001, antwoord: `${dt} s`, fout: () => 'Trek de tijden van elkaar af.'}),
          getal('Gemiddelde reactiesnelheid', `s = ${begin ? '−' : ''}Δ[${g.rx.stof}] / Δt`, 'altijd', g.antwoord, {eenheid: 'mol L⁻¹ s⁻¹', antwoord: `s = ${fmt(g.antwoord, 3)} mol L⁻¹ s⁻¹`,
            fout: v => M.isGoed(v, dc) ? 'Deel nog door de tijd.' : M.isGoed(v, dc / g.t2) && g.t1 > 0 ? 'Deel door Δt, niet door t₂.' : M.isGoed(v, -g.antwoord) ? 'De snelheid is positief: neem voor een beginstof de afname.' : 's = Δ[stof] / Δt.'})],
      };
    }
    case 'gas': return {
      prompt: `<div class="ask">Magnesium reageert met ${komma(g.V * 1000, 0)} mL zoutzuur. In ${g.dt} s ontstaat ${komma(g.n, 4)} mol H₂. Bereken de gemiddelde reactiesnelheid uitgedrukt in de vorming van H₂ (mol L⁻¹ s⁻¹).</div><div class="mid">Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g)</div>`,
      resTekst: `${komma(g.n, 4)} mol H₂ in ${g.dt} s: s = ${fmt(g.antwoord, 3)} mol L⁻¹ s⁻¹`,
      stappen: [
        getal('Hoeveel mol L⁻¹ is dat?', 'Deel het aantal mol door het volume in liter.', 'full', g.n / g.V, {eenheid: 'mol L⁻¹', antwoord: `${fmt(g.n / g.V, 3)} mol L⁻¹`, fout: v => M.isGoed(v, g.n / (g.V * 1000)) ? 'Reken het volume om naar liter, niet milliliter.' : 'n / V, met V in liter.'}),
        getal('Gemiddelde reactiesnelheid', 's = Δ[H₂] / Δt', 'altijd', g.antwoord, {eenheid: 'mol L⁻¹ s⁻¹', antwoord: `s = ${fmt(g.antwoord, 3)} mol L⁻¹ s⁻¹`, fout: v => M.isGoed(v, g.n / g.dt) ? 'Deel eerst door het volume: de snelheid is per liter.' : M.isGoed(v, g.n / g.V) ? 'Deel nog door de tijd.' : 'Deel de concentratie door de tijd.'})],
    };
    case 'verklaring': {
      const opts = schud([g.v.goed, ...g.v.fout]);
      return {prompt: `<div class="ask">Welke verklaring hoort hierbij?</div><div class="mid">${g.v.wat}</div>`, resTekst: `${g.v.wat} → ${g.v.goed}`,
        stappen: [keuze('Kies de verklaring', 'Denk aan het aantal botsingen per seconde, en aan het deel dat genoeg energie heeft.', 'altijd', opts, opts.indexOf(g.v.goed), opts.map(() => 'Dit is niet de goede verklaring. Kijk naar de tabel met de vijf factoren in Uitleg.'), {uitleg: ''})]};
    }
    case 'verdeling': return {
      prompt: `<div class="ask">Bekijk de energieverdeling.</div><div class="mid">${g.vraag}</div>`, resTekst: `${g.vraag} → ${g.opties[g.goed]}`,
      stappen: [keuze(g.vraag, 'Eₐ blijft bij verwarmen op dezelfde plek; de verdeling verandert.', 'altijd', g.opties, g.goed, g.opties.map(() => g.uitleg), {uitleg: g.uitleg})],
      naGoed: () => { if (g.actie.T || g.actie.kat) { start({h2: 30, i2: 30, T: g.actie.T || 300, kat: !!g.actie.kat}, {bewaarVorige: false}); zetGrafiek('energie'); caption('Zo verandert het', g.uitleg); } },
    };
    case 'orde': {
      const tab = `<table class="boe"><thead><tr><th>proef</th><th>[A] (mol L⁻¹)</th><th>[B] (mol L⁻¹)</th><th>s (mol L⁻¹ s⁻¹)</th></tr></thead><tbody>${g.rijen.map((r, i) => `<tr><td>${i + 1}</td><td>${komma(r[0], 2)}</td><td>${komma(r[1], 2)}</td><td>${fmt(r[2], 3)}</td></tr>`).join('')}</tbody></table>`;
      const sR = Number(g.rijen[0][2].toPrecision(3)), kR = sR / (0.10 ** g.m * 0.10 ** g.n);
      return {
        prompt: `<div class="ask">Voor A + B → C zijn de beginsnelheden gemeten. Bepaal de snelheidsvergelijking s = k · [A]^m · [B]^n.</div>${tab}`, resTekst: `m = ${g.m}, n = ${g.n}, k = ${fmt(g.k, 2)}`,
        stappen: [
          keuze('Wat is de orde in A (m)?', `Vergelijk proef 1 en 2: [A] wordt ${g.f} keer zo groot. Hoeveel keer zo groot wordt s?`, 'altijd', ['0', '1', '2'], g.m, ['s verandert niet als [A] verandert: orde 0 is het niet, want s verandert wel.', '', ''].map((x, i) => x || `Kijk: s wordt ${komma(g.f ** g.m, 0)} keer zo groot. ${g.f}^m = ${komma(g.f ** g.m, 0)}.`)),
          keuze('Wat is de orde in B (n)?', `Vergelijk proef 1 en 3: [B] wordt ${g.f} keer zo groot.`, 'altijd', ['0', '1', '2'], g.n, ['', '', ''].map(() => `Kijk: s wordt ${komma(g.f ** g.n, 0)} keer zo groot.`)),
          getal('Reken k uit met proef 1', `k = s / ([A]^${g.m} · [B]^${g.n})`, 'altijd', kR, {marge: 0.03, antwoord: `k = ${fmt(kR, 3)}`, fout: () => 'Vul de waarden van proef 1 in en let op de machten.'})],
      };
    }
    case 'half': return g.vorm === 't12' ? {
      prompt: `<div class="ask">Een eerste-ordereactie heeft k = ${fmt(g.k, 2)} s⁻¹. Bereken de halfwaardetijd.</div>`, resTekst: `t½ = ${fmt(g.antwoord, 3)} s`,
      stappen: [getal('t½', 't½ = ln 2 / k', 'altijd', g.antwoord, {eenheid: 's', antwoord: `t½ = ${fmt(g.antwoord, 3)} s`, fout: v => M.isGoed(v, 0.5 / g.k) ? 'Gebruik ln 2 (0,693), niet 0,5.' : 't½ = 0,693 / k.'})]} : {
      prompt: `<div class="ask">Een eerste-ordereactie heeft k = ${fmt(g.k, 2)} s⁻¹ en [A]₀ = ${komma(g.c0, 2)} mol L⁻¹. Bereken [A] na ${g.t} s.</div>`, resTekst: `[A] = ${fmt(g.antwoord, 3)} mol L⁻¹`,
      stappen: [getal('[A]', '[A] = [A]₀ · e^(−k·t)', 'altijd', g.antwoord, {eenheid: 'mol L⁻¹', antwoord: `[A] = ${fmt(g.antwoord, 3)} mol L⁻¹`, fout: v => M.isGoed(v, g.c0 * (1 - g.k * g.t)) ? 'Het verloop is exponentieel, niet lineair.' : 'Gebruik [A] = [A]₀ · e^(−k·t).'})]};
    case 'arrhenius': return g.vorm === 'k2' ? {
      prompt: `<div class="ask">k = ${fmt(g.k1, 2)} bij ${g.T1} K. Eₐ = ${g.Ea / 1000} kJ/mol. Bereken k bij ${g.T2} K.</div>`, resTekst: `k(${g.T2} K) = ${fmt(g.antwoord, 3)}`,
      stappen: [getal(`k bij ${g.T2} K`, 'ln(k₂/k₁) = −Eₐ/R · (1/T₂ − 1/T₁), met Eₐ in J/mol.', 'altijd', g.antwoord, {marge: 0.03, antwoord: `k = ${fmt(g.antwoord, 3)}`, fout: v => M.isGoed(v, g.k1 * Math.exp(g.Ea / M.R * (1 / g.T2 - 1 / g.T1)), 0.03) ? 'Let op het minteken: bij een hogere T wordt k groter.' : 'Reken Eₐ om naar J/mol en gebruik T in kelvin.'})]} : {
      prompt: `<div class="ask">k = ${fmt(g.k1, 2)} bij ${g.T1} K en k = ${fmt(g.k2, 3)} bij ${g.T2} K. Bereken Eₐ in kJ/mol.</div>`, resTekst: `Eₐ = ${fmt(g.antwoord, 3)} kJ/mol`,
      stappen: [getal('Eₐ', 'Eₐ = R · ln(k₂/k₁) / (1/T₁ − 1/T₂)', 'altijd', g.antwoord, {eenheid: 'kJ/mol', marge: 0.03, antwoord: `Eₐ = ${fmt(g.antwoord, 3)} kJ/mol`, fout: v => M.isGoed(v, g.antwoord * 1000, 0.03) ? 'Geef het antwoord in kJ/mol (deel door 1000).' : 'Gebruik ln (natuurlijke logaritme) en T in kelvin.'})]};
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
  let html = `<div class="qhead"><span>${L.id}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${g.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div><div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.eenheid ? `Antwoord (${s.eenheid})` : 'Antwoord'}</label><input id="in${i}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${esc(s.ingevuld || '')}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? 'good' : ''}" id="fb${i}" aria-live="polite">${af ? `<b>Goed!</b> ${s.goedTekst || ''}` : ''}</div>`;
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
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const i = +f.dataset.f, s = Q.stappen[i], inp = $('#in' + i), fb = $('#fb' + i), v = M.leesGetal(inp.value);
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in. Je mag ook 2,5e-3 of 2,5 × 10^-3 typen.'; return; }
    if (!M.antwoordGoed(v, s.juist, s.marge)) { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fout ? s.fout(v) : ''} Probeer het nog eens.`; return; }
    s.ingevuld = inp.value; s.goedTekst = s.antwoord || ''; stapGoed(i);
  }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) { const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon); Q.naGoed?.(); }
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
legenda();
start({}, {bewaarVorige: false});
{ const id = UitlegHulp.hervat(), w = WALK.find(x => x.id === id); if (w) { if (w.hbo) NIV = 'hbo'; W = walk().indexOf(w); TAB = 'uitleg'; } }   // terug van een ander lab: verder bij dezelfde stap
zetNiveau(NIV);
zetTab(TAB);
