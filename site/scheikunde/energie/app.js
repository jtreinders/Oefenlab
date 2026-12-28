/* =====================================================================
   Energie bij reacties – de app (energiediagram, wet van Hess, Oefenen, Vrij proberen, Uitleg)
   Rekenwerk en gegevens staan in model.js.
   ===================================================================== */
import * as M from './model.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'energie';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const minder = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const {fmt, fmt5, STOFFEN: ST} = M;
const komma = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');
/* vormingswarmte precies zoals in de tabel: −3,935 × 10⁵ */
const ef5 = J => J === 0 ? '0' : `${J < 0 ? '−' : '+'}${String(Math.abs(J) / 1e5).replace('.', ',')} × 10⁵`;
const kant = k => k.map(([s, c]) => `${c > 1 ? c + ' ' : ''}${ST[s].f}`).join(' + ');

/* =====================================================================
   Het beeld: energiediagram (schets) of wet van Hess (op schaal)
   ===================================================================== */
const B = {rx: null, exo: true, weergave: 'diagram', kat: false, letters: false, verborgen: false, p: -1, toonWaarde: true};
let anim = null, gepauzeerd = false;
function teken() {
  const svg = $('#beeld');
  $('#leeg').hidden = !B.verborgen; svg.style.display = B.verborgen ? 'none' : 'block';
  $('#stage').classList.toggle('leegbeeld', B.verborgen);
  if (B.verborgen) return;
  const w = B.rx ? M.reactiewarmte(B.rx) : null;
  svg.innerHTML = B.weergave === 'hess' && w ? hessSVG(w) : diagramSVG(w);
  svg.setAttribute('aria-label', B.weergave === 'hess' && w ? `Wet van Hess: beginstoffen ${fmt5(w.beginstoffen)}, producten ${fmt5(w.producten)} J ten opzichte van de elementen (0).`
    : `Energiediagram van een ${exo() ? 'exotherme' : 'endotherme'} reactie${B.toonWaarde && w ? `, ΔE = ${fmt5(w.perMol)} J mol⁻¹` : ''}.`);
}
const exo = () => B.rx ? M.reactiewarmte(B.rx).totaal < 0 : B.exo;
const pijl = (x1, y1, x2, y2, cls = 'pijl') => {
  const a = Math.atan2(y2 - y1, x2 - x1), k = 7;
  return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path d="M${x2} ${y2} L${x2 - k * Math.cos(a - .4)} ${y2 - k * Math.sin(a - .4)} L${x2 - k * Math.cos(a + .4)} ${y2 - k * Math.sin(a + .4)} Z" fill="#1d211c"/>`;
};
function tekst(x, y, t, opt = '') { return `<text x="${x}" y="${y}" ${opt}>${t}</text>`; }
function diagramSVG(w) {
  const isExo = exo(), max = 9e5;
  const span = w ? Math.max(28, Math.min(120, 28 + Math.abs(w.perMol) / max * 92)) : 80;
  const yB = isExo ? 110 : 220, yP = isExo ? yB + span : yB - span, top = Math.min(yB, yP) - 62, topKat = Math.min(yB, yP) - 30;
  const pad = t => `M50 ${yB} H105 C140 ${yB} 140 ${t} 172 ${t} C204 ${t} 204 ${yP} 240 ${yP} H305`;
  const L = B.letters;
  let h = `<path class="ax" d="M34 250 V14"/><path d="M34 8 l-5 9 h10z" fill="#1d211c"/><path class="ax" d="M34 250 H350"/><path d="M356 250 l-9 -5 v10z" fill="#1d211c"/>
    ${tekst(20, 140, 'chemische energie', 'transform="rotate(-90 20 140)" text-anchor="middle" style="font-size:11px"')}${tekst(345, 265, 'verloop reactie', 'text-anchor="end" style="font-size:11px"')}
    <path id="baan" class="curve" d="${pad(top)}"/>`;
  if (B.kat) h += `<path id="baankat" class="kat" d="${pad(topKat)}"/>${tekst(175, topKat + 14, 'met katalysator', 'text-anchor="middle" style="font-size:10px;fill:#b45309;font-weight:700"')}`;
  h += `<line class="lvl" x1="50" x2="105" y1="${yB}" y2="${yB}"/><line class="lvl" x1="240" x2="305" y1="${yP}" y2="${yP}"/><line class="hulp" x1="105" x2="320" y1="${yB}" y2="${yB}"/><line class="hulp" x1="150" x2="196" y1="${top}" y2="${top}"/>`;
  // pijlen: a = activeringsenergie, b = ΔE
  h += pijl(122, yB - 2, 122, top + 3) + tekst(110, (yB + top) / 2 + 4, L ? 'a' : 'Eₐ', 'text-anchor="end" style="font-weight:700"');
  h += pijl(318, yB, 318, yP + (isExo ? -2 : 2)) + tekst(324, (yB + yP) / 2 + 4, L ? 'b' : 'ΔE', 'style="font-weight:700"');
  const lb = L ? '1' : B.rx ? kant(B.rx.links) : 'beginstoffen', lp = L ? '3' : B.rx ? kant(B.rx.rechts) : 'reactieproducten';
  h += tekst(46, yB - 7, esc(lb), 'style="font-size:10.5px"') + tekst(310, yP + (isExo ? 15 : -7), esc(lp), 'text-anchor="end" style="font-size:10.5px"');
  h += tekst(172, top - 7, L ? '2' : 'geactiveerde toestand', 'text-anchor="middle" style="font-size:10.5px"');
  if (!L && B.toonWaarde && w) { const ym = (yB + yP) / 2; h += tekst(312, ym - 2, `${fmt5(w.perMol)}`, 'text-anchor="end" style="font-size:10px;font-weight:700"') + tekst(312, ym + 10, `J/mol ${esc(ST[B.rx.per].f.replace(/\(.*\)/, ''))}`, 'text-anchor="end" style="font-size:9.5px"'); }
  if (B.p >= 0) h += `<circle id="bal" r="7" fill="#f0b414" stroke="#1d211c" stroke-width="1.4" cx="50" cy="${yB}"/><text id="fase" class="fase" x="190" y="282" text-anchor="middle"></text>`;
  return h;
}
function hessSVG(w) {
  const vals = [0, w.beginstoffen, w.producten], hi = Math.max(...vals), lo = Math.min(...vals), sp = Math.max(1, hi - lo);
  const Y = v => 30 + (hi - v) / sp * 200;
  const y0 = Y(0), yb = Y(w.beginstoffen), yp = Y(w.producten);
  let h = `<path class="ax" d="M34 250 V14"/><path d="M34 8 l-5 9 h10z" fill="#1d211c"/>${tekst(20, 140, 'chemische energie', 'transform="rotate(-90 20 140)" text-anchor="middle" style="font-size:11px"')}
    <line class="lvl" x1="50" x2="330" y1="${y0}" y2="${y0}" style="stroke:#5b6558"/>${tekst(190, y0 - 6, 'elementen (Ef = 0)', 'text-anchor="middle" style="font-size:10.5px;fill:#5b6558"')}
    <line class="lvl" x1="50" x2="140" y1="${yb}" y2="${yb}"/><line class="lvl" x1="240" x2="330" y1="${yp}" y2="${yp}"/>`;
  if (Math.abs(yb - y0) > 6) h += pijl(70, yb, 70, y0 + (yb > y0 ? 3 : -3)) + tekst(76, (yb + y0) / 2 + 4, `ontleden: ${fmt5(-w.beginstoffen)}`, 'style="font-size:9.5px"');
  if (Math.abs(yp - y0) > 6) h += pijl(312, y0, 312, yp + (yp > y0 ? -3 : 3)) + tekst(306, y0 + (yp - y0) * 0.7 + 4, `vormen: ${fmt5(w.producten)}`, 'text-anchor="end" style="font-size:9.5px"');
  h += `<line class="hulp" x1="140" x2="175" y1="${yb}" y2="${yb}"/>` + pijl(175, yb, 175, yp + (yp > yb ? -3 : 3)) + tekst(181, yb + (yp - yb) * 0.3 + 4, `ΔE = ${fmt5(w.totaal)} J`, 'style="font-size:10.5px;font-weight:700"');
  h += tekst(50, yb + (yb > y0 ? 15 : -7), esc(kant(B.rx.links)), 'style="font-size:10px"') + tekst(330, yp + (yp > y0 ? 15 : -7), esc(kant(B.rx.rechts)), 'text-anchor="end" style="font-size:10px"');
  return h;
}
/* een bal rolt over de baan: eerst bindingen verbreken, dan nieuwe vormen */
function speel() {
  if (B.verborgen || !B.rx && B.weergave === 'hess') return;
  B.weergave = 'diagram'; zetWeergaveKnoppen(); B.p = 0; teken();
  const baan = B.kat && $('#baankat') || $('#baan'), bal = $('#bal'), fase = $('#fase'); if (!baan || !bal) return;
  const L = baan.getTotalLength(); let t = 0, last = 0;
  cancelAnimationFrame(anim);
  const stap = ts => {
    const dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts;
    if (!gepauzeerd && !document.hidden) t += dt / 3.2;
    if (minder()) t = 1;
    const q = Math.min(1, t), pt = baan.getPointAtLength(q * L);
    bal.setAttribute('cx', pt.x); bal.setAttribute('cy', pt.y);
    fase.textContent = pt.x < 160 ? 'bindingen verbreken: energie nodig' : pt.x < 184 ? 'geactiveerde toestand' : q < 1 ? 'nieuwe bindingen vormen: energie komt vrij' : (exo() ? 'klaar: er is energie vrijgekomen (ΔE < 0)' : 'klaar: er is energie opgenomen (ΔE > 0)');
    if (q < 1) anim = requestAnimationFrame(stap); else window.OefenlabAfspeel?.klaar('#vspeel,#speel');
  };
  anim = requestAnimationFrame(stap);
}
function zetWeergaveKnoppen() { document.querySelectorAll('#weergave button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.w === B.weergave))); }
document.querySelectorAll('#weergave button').forEach(b => b.onclick = () => { B.weergave = b.dataset.w; B.p = -1; zetWeergaveKnoppen(); teken(); });
$('#speel').onclick = speel;
$('#pauze').onclick = () => { gepauzeerd = !gepauzeerd; $('#pauze').setAttribute('aria-pressed', String(gepauzeerd)); $('#pauze').textContent = gepauzeerd ? 'Verder' : 'Pauzeren'; };
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function zetBeeld(o) { cancelAnimationFrame(anim); Object.assign(B, {p: -1}, o); zetWeergaveKnoppen(); $('#weergave').hidden = !B.rx; teken(); }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const NIVEAUS = [{id: 'havo', naam: 'havo/vwo'}, {id: 'hbo', naam: 'hbo/wo', extra: 'de wet van Hess met deelreacties, het verschil tussen ΔE en ΔH, en entropie en ΔG°'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  if (t !== TAB) stopSpeel();
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'vrij') vrijBeeld();
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { zetBeeld({rx: M.reactie('methaan'), verborgen: false, letters: false, toonWaarde: true, kat: false}); caption('Leerpad', 'Kies een onderdeel. Tijdens een rekenvraag verschijnt het diagram pas na je antwoord.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {...lees('instellingen', {}), niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0;
  render();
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
let V = {i: 0, water: 'l', voorspel: ''};
const vrijRx = () => M.metWater(M.REACTIES[V.i], V.water);
function vrijBeeld() { zetBeeld({rx: vrijRx(), verborgen: false, letters: false, toonWaarde: true}); }
function renderVrij() {
  const basis = M.REACTIES[V.i], rx = vrijRx(), w = M.reactiewarmte(rx), hbo = NIV === 'hbo';
  const rij = ([s, c]) => `<tr><td>${ST[s].f}</td><td>${c}</td><td>${ST[s].el ? '0 (element)' : ef5(ST[s].Ef)}</td><td>${ST[s].el ? '0' : fmt5(c * ST[s].Ef)}</td>${hbo ? `<td>${komma(ST[s].S, 1)}</td>` : ''}</tr>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een reactie. Voorspel of hij exotherm of endotherm is. Speel de reactie af en kijk in de tabel hoe de reactiewarmte uit de vormingswarmten volgt. Met <i>wet van Hess</i> zie je de niveaus op schaal.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Kies een reactie en speel hem af.</p>
    <div class="pick"><div class="picklabel">Kies een reactie <span>(${M.REACTIES.length} reacties)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige reactie">←</button>
        <select id="vkies" aria-label="Reactie">${M.REACTIES.map((r, i) => `<option value="${i}" ${i === V.i ? 'selected' : ''}>${esc(r.naam)}</option>`).join('')}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgende reactie">→</button></div></div>
    <div class="formule">${M.vglTekst(rx)}</div>
    ${basis.water && basis.id !== 'h2s' ? `<div class="rij"><span class="lbl" id="wl">Water ontstaat als</span><div class="seg" role="group" aria-labelledby="wl"><button type="button" data-water="l" aria-pressed="${V.water === 'l'}">vloeistof (l)</button><button type="button" data-water="g" aria-pressed="${V.water === 'g'}">gas (g)</button></div></div>` : ''}
    <label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"><option value="">Is deze reactie exotherm of endotherm?</option><option value="exo" ${V.voorspel === 'exo' ? 'selected' : ''}>Exotherm: er komt energie vrij</option><option value="endo" ${V.voorspel === 'endo' ? 'selected' : ''}>Endotherm: er is energie nodig</option></select>
    <div class="actions"><button type="button" class="btn" id="vspeel">▶ Speel de reactie af</button><button type="button" class="chipbtn" id="vkat" aria-pressed="${B.kat}">Katalysator</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
  </section>
  <section class="card"><div class="kop"><h3>Reactiewarmte uit vormingswarmten</h3>
      <details class="info"><summary aria-label="Hoe reken je dit uit?"><span aria-hidden="true">?</span></summary><div><p>ΔE = Σ coëfficiënt × Ef(reactieproducten) − Σ coëfficiënt × Ef(beginstoffen). Elementen hebben Ef = 0. Dit is de wet van Hess.</p></div></details></div>
    <table class="telling"><thead><tr><th>Stof</th><th>Coëf.</th><th>Ef (J mol⁻¹)</th><th>Coëf. × Ef</th>${hbo ? '<th>S° (J mol⁻¹ K⁻¹)</th>' : ''}</tr></thead><tbody>
      <tr class="kop"><td colspan="${hbo ? 5 : 4}">beginstoffen</td></tr>${rx.links.map(rij).join('')}<tr class="sum"><td colspan="3">Σ beginstoffen</td><td>${fmt5(w.beginstoffen)}</td>${hbo ? '<td></td>' : ''}</tr>
      <tr class="kop"><td colspan="${hbo ? 5 : 4}">reactieproducten</td></tr>${rx.rechts.map(rij).join('')}<tr class="sum"><td colspan="3">Σ reactieproducten</td><td>${fmt5(w.producten)}</td>${hbo ? '<td></td>' : ''}</tr></tbody></table>
    <p id="vuitkomst">${V.gespeeld ? uitkomst(rx, w, hbo) : '<span class="small">De uitkomst verschijnt als je de reactie afspeelt.</span>'}</p>
  </section>`;
  const kiesR = i => { V = {i, water: 'l', voorspel: ''}; vrijBeeld(); renderVrij(); caption(M.REACTIES[i].naam, 'Speel de reactie af. Kijk waar de producten uitkomen.'); };
  $('#vkies').onchange = e => kiesR(+e.target.value);
  $('#vvor').onclick = () => kiesR((V.i - 1 + M.REACTIES.length) % M.REACTIES.length);
  $('#vvol').onclick = () => kiesR((V.i + 1) % M.REACTIES.length);
  document.querySelectorAll('[data-water]').forEach(b => b.onclick = () => { V.water = b.dataset.water; vrijBeeld(); renderVrij(); });
  $('#vpred').onchange = e => V.voorspel = e.target.value;
  $('#vkat').onclick = () => { B.kat = !B.kat; $('#vkat').setAttribute('aria-pressed', String(B.kat)); B.weergave = 'diagram'; zetWeergaveKnoppen(); teken(); caption(B.kat ? 'Met katalysator' : 'Zonder katalysator', B.kat ? 'De top wordt lager: de activeringsenergie is kleiner. ΔE blijft gelijk.' : 'De activeringsenergie is weer groter.'); };
  $('#vspeel').onclick = () => {
    V.gespeeld = true; speel();
    const isExo = w.totaal < 0, fb = $('#vfb');
    let t = isExo ? `Exotherm: ΔE = ${fmt5(w.perMol)} J per mol ${ST[rx.per].f}. De producten hebben minder chemische energie.` : `Endotherm: ΔE = ${fmt5(w.perMol)} J per mol ${ST[rx.per].f}. De producten hebben meer chemische energie.`;
    if (V.voorspel) t += V.voorspel === (isExo ? 'exo' : 'endo') ? ' Je voorspelling klopt.' : ' Je voorspelling klopte niet.';
    fb.className = 'fb info'; fb.textContent = t; V.voorspel = ''; $('#vpred').value = '';
    $('#vuitkomst').innerHTML = uitkomst(rx, w, hbo);
  };
  if (!V.gespeeld) caption(basis.naam, 'Speel de reactie af. Kijk waar de producten uitkomen.');
}
function uitkomst(rx, w, hbo) {
  let t = `<b>ΔE = ${fmt5(w.producten)} − (${fmt5(w.beginstoffen)}) = ${fmt5(w.totaal)} J</b>${w.coef > 1 ? ` voor ${w.coef} mol ${ST[rx.per].f}, dus <b>${fmt5(w.perMol)} J mol⁻¹</b>` : ' per mol'} ${ST[rx.per].f}.`;
  if (rx.brandstof && rx.id !== 'waterstof') t += ` Specifieke CO₂-emissie: <b>${komma(M.specifiekeCO2(rx), 0)} g CO₂ per MJ</b>.`;
  if (rx.id === 'waterstof') t += ' Bij het verbranden ontstaat geen CO₂.';
  if (hbo) { const dS = M.entropie(rx), dG = M.gibbs(rx, 298.15); t += ` ΔS° = ${komma(dS, 1)} J K⁻¹ en ΔG°(298 K) = ${fmt(dG / 1000, 3)} kJ${dS !== 0 && Math.sign(w.totaal) === Math.sign(dS) ? `; ΔG° = 0 bij ongeveer ${Math.round(w.totaal / dS)} K` : ''}.`; }
  return t;
}

/* =====================================================================
   Uitleg: stap voor stap
   ===================================================================== */
const WALK = [
  {id: 'b-effect', t: 'Elke reactie heeft een energie-effect', rx: 'methaan', p: 'Bij een reactie worden bindingen in de beginstoffen <b>verbroken</b>; dat kost energie. Daarna worden nieuwe bindingen <b>gevormd</b>; dat levert energie op. Wat overblijft, is het energie-effect van de reactie.', speel: true},
  {id: 'b-exo', t: 'Exotherm', rx: 'methaan', p: 'Bij een <b>exotherme</b> reactie komt energie vrij, meestal als warmte. De producten hebben minder chemische energie dan de beginstoffen: ze liggen <b>lager</b> in het diagram. ΔE is negatief.'},
  {id: 'b-endo', t: 'Endotherm', rx: 'kalk', p: 'Bij een <b>endotherme</b> reactie is energie nodig. De producten liggen <b>hoger</b> dan de beginstoffen. ΔE is positief. Kalk branden lukt alleen in een hete oven.'},
  {id: 'b-activering', t: 'Activeringsenergie', rx: 'methaan', p: 'Aardgas brandt niet vanzelf: je hebt een vonk nodig. De beginstoffen moeten eerst in de <b>geactiveerde toestand</b> komen. De energie daarvoor heet de <b>activeringsenergie</b> Eₐ. Daarna loopt de reactie zelf door.', speel: true},
  {id: 'b-kat', t: 'Een katalysator', rx: 'methaan', kat: true, p: 'Een katalysator zorgt voor een andere route met een <b>lagere activeringsenergie</b>. De reactie gaat sneller. De niveaus van beginstoffen en producten, en dus ΔE, blijven gelijk.'},
  {id: 'w-vorming', t: 'Vormingswarmte', rx: 'koperoxide', p: 'De <b>vormingswarmte</b> Ef is de energie die vrijkomt of nodig is als 1 mol van een stof ontstaat uit de <b>elementen</b>. Voor elementen (O₂, H₂, Cu …) is Ef per afspraak 0. Koper(II)oxide heeft Ef = −1,57 × 10⁵ J mol⁻¹.'},
  {id: 'w-hess', t: 'De wet van Hess', rx: 'methaan', w: 'hess', p: 'Denk je de reactie in twee stappen: eerst de beginstoffen ontleden tot elementen, dan de producten vormen uit de elementen. Dat geeft <b>ΔE = ΣEf(reactieproducten) − ΣEf(beginstoffen)</b>. Vergeet de coëfficiënten niet.'},
  {id: 'w-voorbeeld', t: 'Rekenvoorbeeld', rx: 'h2s', w: 'hess', p: '2 H₂S + 3 O₂ → 2 SO₂ + 2 H₂O(g). Producten: 2 × −2,97 + 2 × −2,42 = −10,78 × 10⁵. Beginstoffen: 2 × −0,206 = −0,412 × 10⁵. ΔE = −10,37 × 10⁵ J per 2 mol H₂S, dus <b>−5,18 × 10⁵ J per mol H₂S</b>.'},
  {id: 'w-water', t: 'Water: vloeistof of gas?', rx: 'methaan', w: 'hess', water: 'g', p: 'H₂O(l) heeft Ef = −2,86 × 10⁵, H₂O(g) heeft Ef = −2,42 × 10⁵ J mol⁻¹. Bij condenseren komt nog energie vrij. Kijk dus altijd of water als vloeistof of als gas ontstaat.'},
  {id: 'w-co2', t: 'Specifieke CO₂-emissie', rx: 'methaan', p: 'De verbrandingswarmte is de reactiewarmte van een verbranding. De <b>specifieke CO₂-emissie</b> is het aantal gram CO₂ per MJ energie. Methaan: 44,01 g CO₂ per 0,890 MJ = <b>49 g/MJ</b>. Hoe lager, hoe minder CO₂ per hoeveelheid energie.'},
  {id: 'w-calorimeter', t: 'De calorimeter', rx: 'methaan', p: 'In een <b>calorimeter</b> meet je de temperatuurverandering van water. De warmte is <b>Q = c · m · ΔT</b> (c van water: 4,18 × 10³ J kg⁻¹ K⁻¹, m in kg). Deel door het aantal mol: dan heb je ΔE per mol. Stijgt de temperatuur, dan is ΔE negatief.'},
  {id: 'w-rendement', t: 'Rendement', rx: 'methaan', p: 'Bij een energieomzetting wordt nooit alle energie nuttig gebruikt. Een deel komt vrij in een vorm die je niet gebruikt, meestal warmte. Het <b>rendement</b> η = nuttige opbrengst / theoretische opbrengst × 100%. Een gasturbine haalt ongeveer 40%, een elektromotor ongeveer 90%.'},
  {id: 'h-enthalpie', t: 'ΔE en ΔH', hbo: true, rx: 'methaan', p: 'In het hoger onderwijs heet de reactiewarmte bij constante druk de <b>reactie-enthalpie ΔH°</b>. Je rekent hem op dezelfde manier uit met vormingsenthalpieën ΔfH°. Voor reacties met vaste stoffen en vloeistoffen is het verschil met ΔE klein.'},
  {id: 'h-entropie', t: 'Entropie en ΔG°', hbo: true, rx: 'kalk', p: 'Of een reactie vanzelf verloopt, hangt ook af van de <b>entropie</b>: <b>ΔG° = ΔH° − T·ΔS°</b>. Kalk branden is endotherm, maar ΔS° is positief (er ontstaat gas). Boven ongeveer 1100 K is ΔG° negatief. Kijk in de tabel bij Vrij proberen.'},
];
const walk = () => WALK.filter(x => !x.hbo || NIV === 'hbo');
let W = 0, speelInt = null;
function gaStap(i) {
  W = i; const w = walk()[W];
  zetBeeld({rx: M.metWater(M.reactie(w.rx), w.water || 'l'), verborgen: false, letters: false, toonWaarde: true, kat: !!w.kat, weergave: w.w || 'diagram'});
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
  if (w.speel) setTimeout(speel, 300);
}
function stopSpeel() { clearInterval(speelInt); speelInt = null; }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.hbo || n === 'hbo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speelInt ? '■ Stoppen' : '▶ Speel alles af'}</button></div></section>
  <section class="card uitleg"><h2>Reactiewarmte berekenen</h2>
    <ol><li>Schrijf de kloppende reactievergelijking op, met toestanden (let op H₂O(l) of H₂O(g)).</li><li>Zoek de vormingswarmten op. Elementen hebben Ef = 0.</li><li>Σ producten: tel coëfficiënt × Ef op. Doe hetzelfde voor de beginstoffen.</li><li>ΔE = Σ producten − Σ beginstoffen.</li><li>Deel door de coëfficiënt als je ΔE per mol van één stof wilt.</li></ol></section>
  <section class="card uitleg"><h2>Formules</h2>
    <table><tbody>
      <tr><td>Reactiewarmte</td><td>ΔE = ΣEf(reactieproducten) − ΣEf(beginstoffen)</td></tr>
      <tr><td>Exotherm / endotherm</td><td>ΔE &lt; 0 / ΔE &gt; 0</td></tr>
      <tr><td>Specifieke CO₂-emissie</td><td>massa CO₂ per mol brandstof / verbrandingswarmte per mol (in MJ)</td></tr>
      <tr><td>Calorimeter</td><td>Q = c · m · ΔT</td></tr>
      <tr><td>Rendement</td><td>η = nuttige opbrengst / theoretische opbrengst × 100%</td></tr>
      ${NIV === 'hbo' ? '<tr><td>Gibbs-energie</td><td>ΔG° = ΔH° − T·ΔS°; vanzelf als ΔG° &lt; 0</td></tr>' : ''}</tbody></table></section>`;
  $('#wvor').onclick = () => { stopSpeel(); gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { stopSpeel(); gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopSpeel(); gaStap(+b.dataset.w); renderUitleg(); });
  $('#wspeel').onclick = () => {
    if (speelInt) { stopSpeel(); renderUitleg(); return; }
    gaStap(0); speelInt = setInterval(() => { if (gepauzeerd || TAB !== 'uitleg') return; if (W < walk().length - 1) { gaStap(W + 1); renderUitleg(); } else { stopSpeel(); renderUitleg(); } }, 9000);
    renderUitleg();
  };
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Opent een leerling hulp terwijl alles afspeelt, dan stopt het afspelen: anders verdwijnt de hulp bij de volgende stap. */
$('#left').addEventListener('click', e => { if (speelInt && e.target.closest('.uh-knop')) { stopSpeel(); $('#wspeel').textContent = '▶ Speel alles af'; } });
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  const stap = WALK.find(x => x.id === id); if (!stap) return;
  stopSpeel();
  if (stap.hbo && NIV !== 'hbo') zetNiveau('hbo');
  if (TAB !== 'uitleg') zetTab('uitleg');
  gaStap(walk().indexOf(stap)); renderUitleg();
  const kop = $('#left .wstep h3'); if (kop) { kop.tabIndex = -1; kop.focus(); }
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Exotherm of endotherm?', ex: 'ΔE < 0 of ΔE > 0', desc: 'Komt er energie vrij, of is er energie nodig?', soort: ['exoendo']},
  {id: 2, title: 'Energiediagram', ex: 'Eₐ, ΔE, geactiveerde toestand', desc: 'Lees een energiediagram af.', soort: ['diagram']},
  {id: 3, title: 'Reactiewarmte berekenen', ex: 'ΔE = ΣEf(prod) − ΣEf(begin)', desc: 'Reken de reactiewarmte uit met vormingswarmten.', soort: ['reactiewarmte']},
  {id: 4, title: 'Vormingswarmte terugrekenen', markering: 'vwo', ex: 'uit de verbrandingswarmte', desc: 'Reken de vormingswarmte van een brandstof uit.', soort: ['vorming']},
  {id: 5, title: 'Specifieke CO₂-emissie', ex: 'g CO₂ per MJ', desc: 'Hoeveel CO₂ komt er vrij per MJ energie?', soort: ['co2']},
  {id: 6, title: 'Calorimeter', ex: 'Q = c · m · ΔT', desc: 'Reken uit een temperatuurmeting de reactiewarmte uit.', soort: ['calorimeter']},
  {id: 7, title: 'Rendement', ex: 'η = nuttig / theoretisch', desc: 'Reken met het rendement van een energieomzetting.', soort: ['rendement']},
  {id: 8, title: 'Alles door elkaar', markering: 'deels vwo', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['exoendo', 'diagram', 'reactiewarmte', 'vorming', 'co2', 'calorimeter', 'rendement']},
  {id: 9, title: 'Wet van Hess met deelreacties', ex: 'reacties optellen en omdraaien', desc: 'Combineer reacties met bekende ΔH° tot de gevraagde reactie.', soort: ['hess'], hbo: true},
  {id: 10, title: 'ΔG° = ΔH° − TΔS°', ex: 'verloopt het vanzelf?', desc: 'Reken ΔG° uit en beslis of de reactie vanzelf verloopt.', soort: ['gibbs'], hbo: true},
  {id: 11, title: 'Alles door elkaar (hbo/wo)', ex: 'hbo/wo', desc: 'Vragen van alle onderdelen.', soort: ['reactiewarmte', 'vorming', 'co2', 'calorimeter', 'rendement', 'hess', 'gibbs'], hbo: true},
];
const levels = () => LEVELS.filter(l => !l.hbo || NIV === 'hbo');
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const GEN = {exoendo: M.genExoEndo, diagram: M.genDiagram, reactiewarmte: M.genReactiewarmte, vorming: M.genVormingswarmte, co2: M.genCO2, calorimeter: M.genCalorimeter, rendement: M.genRendement, hess: M.genHess, gibbs: M.genGibbs};

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <p class="small"><b>Examenstof?</b> Vormingswarmte terugrekenen (onderdeel 4) is alleen vwo-stof.</p>
    <ol class="path">${L.map(l => { const p = PROG[l.id] || {}; return `${l.id === 9 ? '<li class="groep">Verder voor hbo/wo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : l.id}</span>
      <div class="lvtxt"><strong>${l.title}${l.markering ? ` <span class="tag">${l.markering}</span>` : ''}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; nieuweVraag(); }
const sleutelVraag = g => JSON.stringify([g.soort, g.tekst || g.vraag || g.vgl || g.h?.doel, g.k?.t]);
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let g, n = 0;
  do { g = GEN[L.soort[Math.floor(Math.random() * L.soort.length)]](); n++; } while (n < 8 && R.vorige && sleutelVraag(g) === R.vorige);
  R.vorige = sleutelVraag(g);
  Q = bouwVraag(g); Q.g = g; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  if (g.soort === 'diagram') { zetBeeld({rx: null, exo: g.exo, letters: true, verborgen: false, kat: false, weergave: 'diagram'}); caption('Energiediagram', 'Lees het diagram af. Pijl a, pijl b en de niveaus 1, 2 en 3.'); }
  else { zetBeeld({rx: g.rx ? (g.rx) : null, verborgen: true, letters: false, kat: false, weergave: 'diagram'}); caption(g.vgl || g.label[0].toUpperCase() + g.label.slice(1), 'Het diagram verschijnt na je antwoord.'); }
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, marge: 0.02, ...extra});
const efLijst = rx => [...rx.links, ...rx.rechts].filter(([s]) => !ST[s].el).map(([s]) => `<span>Ef(${ST[s].f}) = ${ef5(ST[s].Ef)} J mol⁻¹</span>`).join('') + `<span>elementen: Ef = 0</span>`;
function bouwVraag(g) {
  switch (g.soort) {
    case 'exoendo': return {
      prompt: `<div class="ask">Exotherm of endotherm?</div><div class="mid">${g.tekst}</div>`, resTekst: `${g.tekst} → ${g.antwoord === 'exo' ? 'exotherm' : 'endotherm'}`,
      stappen: [keuze('Wat is het?', 'Komt er energie vrij (exotherm), of is er energie nodig (endotherm)?', 'altijd', ['Exotherm', 'Endotherm'], g.antwoord === 'exo' ? 0 : 1, [g.uitleg, g.uitleg], {uitleg: g.uitleg})],
    };
    case 'diagram': return {
      prompt: `<div class="ask">Bekijk het energiediagram.</div><div class="mid">${g.vraag}</div>`, resTekst: `${g.vraag} → ${g.opties[g.goed]}`,
      stappen: [keuze(g.vraag, 'Eₐ loopt van de beginstoffen naar de top. ΔE loopt van de beginstoffen naar de producten.', 'altijd', g.opties, g.goed, g.opties.map(() => g.uitleg), {uitleg: g.uitleg})],
    };
    case 'reactiewarmte': {
      const per = ST[g.rx.per].f;
      return {
        prompt: `<div class="ask">Bereken de reactiewarmte in J per mol ${per}.</div><div class="mid">${g.vgl}</div><div class="gegeven">${efLijst(g.rx)}</div>`, resTekst: `${g.vgl}: ΔE = ${fmt5(g.perMol)} J per mol ${per}`, rx: g.rx,
        stappen: [
          getal('Σ Ef van de reactieproducten', 'Tel coëfficiënt × Ef op voor alle stoffen rechts van de pijl.', 'full', g.producten, {eenheid: 'J', antwoord: `${fmt5(g.producten)} J`, fout: v => M.isGoed(v, g.rx.rechts.reduce((t, [s]) => t + ST[s].Ef, 0)) ? 'Vermenigvuldig elke Ef met de coëfficiënt.' : 'Kijk de vermenigvuldigingen na.'}),
          getal('Σ Ef van de beginstoffen', 'Elementen hebben Ef = 0.', 'medium', g.beginstoffen, {eenheid: 'J', antwoord: `${fmt5(g.beginstoffen)} J`, fout: v => M.isGoed(v, g.rx.links.reduce((t, [s]) => t + ST[s].Ef, 0)) ? 'Vermenigvuldig elke Ef met de coëfficiënt.' : 'Kijk de vermenigvuldigingen na. Elementen tellen als 0.'}),
          getal(`ΔE per mol ${per}`, `ΔE = Σ producten − Σ beginstoffen.${g.coef > 1 ? ` Deel daarna door ${g.coef}.` : ''}`, 'altijd', g.perMol, {eenheid: 'J mol⁻¹', antwoord: `ΔE = ${fmt5(g.perMol)} J mol⁻¹`,
            fout: v => M.isGoed(v, -g.perMol) ? 'Het teken klopt niet: producten min beginstoffen.' : g.coef > 1 && M.isGoed(v, g.totaal) ? `Dat is ΔE voor ${g.coef} mol ${per}. Deel nog door ${g.coef}.` : 'Gebruik ΔE = Σ producten − Σ beginstoffen.'})],
      };
    }
    case 'vorming': {
      const f = ST[g.rx.per].f, brand = g.rx.links.find(([s]) => s === g.rx.per)[1];
      const prodPerMol = M.som(g.rx.rechts) / brand;
      return {
        prompt: `<div class="ask">De verbrandingswarmte van ${f.replace(/\(.*\)/, '')} is ${fmt5(g.verbranding)} J mol⁻¹. Bereken de vormingswarmte van ${f}.</div><div class="mid">${g.vgl}</div><div class="gegeven"><span>Ef(CO₂(g)) = ${ef5(ST.co2.Ef)}</span><span>Ef(H₂O(l)) = ${ef5(ST.h2o_l.Ef)} J mol⁻¹</span></div>`,
        resTekst: `Ef(${f}) = ${fmt5(g.Ef)} J mol⁻¹`, rx: g.rx,
        stappen: [
          getal(`Σ Ef van de producten per mol ${f.replace(/\(.*\)/, '')}`, brand > 1 ? `De vergelijking geldt voor ${brand} mol brandstof. Reken per 1 mol.` : 'Coëfficiënt × Ef voor CO₂ en H₂O.', 'full', prodPerMol, {eenheid: 'J', antwoord: `${fmt5(prodPerMol)} J`, fout: () => 'Reken coëfficiënt × Ef voor CO₂ en H₂O, per mol brandstof.'}),
          getal(`Ef(${f})`, 'ΔE = Σ producten − (Ef(brandstof) + 0). Los Ef(brandstof) op.', 'altijd', g.Ef, {eenheid: 'J mol⁻¹', antwoord: `${fmt5(g.Ef)} J mol⁻¹`,
            fout: v => M.isGoed(v, -g.Ef) ? 'Let op het teken: Ef(brandstof) = Σ producten − ΔE.' : 'Ef(brandstof) = Σ Ef(producten) − verbrandingswarmte.'})],
      };
    }
    case 'co2': {
      const f = ST[g.rx.per].f.replace(/\(.*\)/, '');
      return {
        prompt: `<div class="ask">De verbrandingswarmte van ${f} is ${fmt5(g.verbranding)} J mol⁻¹. Bereken de specifieke CO₂-emissie in g CO₂ per MJ.</div><div class="mid">${g.vgl}</div><div class="gegeven"><span>M(CO₂) = 44,01 g mol⁻¹</span></div>`,
        resTekst: `${f}: ${komma(g.antwoord, 0)} g CO₂ per MJ`, rx: g.rx,
        stappen: [
          getal(`Hoeveel mol CO₂ ontstaat per mol ${f}?`, 'Gebruik de coëfficiënten.', 'full', g.molCO2, {eenheid: 'mol', marge: 0.001, antwoord: `${komma(g.molCO2, 0)} mol`, fout: () => 'Deel de coëfficiënt van CO₂ door die van de brandstof.'}),
          getal(`Massa CO₂ per mol ${f}`, 'massa = mol × 44,01 g mol⁻¹', 'medium', g.molCO2 * M.M_CO2, {eenheid: 'g', antwoord: `${komma(g.molCO2 * M.M_CO2, 1)} g`, fout: () => 'Vermenigvuldig het aantal mol CO₂ met 44,01.'}),
          getal('Specifieke CO₂-emissie', 'Deel de massa CO₂ door de verbrandingswarmte in MJ (1 MJ = 10⁶ J).', 'altijd', g.antwoord, {eenheid: 'g MJ⁻¹', antwoord: `${komma(g.antwoord, 0)} g CO₂ per MJ`,
            fout: v => M.isGoed(v, g.antwoord * 1e6) || M.isGoed(v, g.antwoord / 1e6) ? 'Reken de verbrandingswarmte eerst om naar MJ.' : 'massa CO₂ per mol / verbrandingswarmte per mol (in MJ).'})],
      };
    }
    case 'calorimeter': {
      const k = g.k, dT = g.T1 - g.T0;
      return {
        prompt: `<div class="ask">In een calorimeter: ${k.t}. Je gebruikt ${komma(g.m)} g ${k.stof} en ${komma(g.mw, 1)} g ${k.opl}. De temperatuur gaat van ${komma(g.T0, 1)} °C naar ${komma(g.T1, 1)} °C. Bereken ΔE in J per mol ${k.stof}.</div><div class="gegeven"><span>c = 4,18 × 10³ J kg⁻¹ K⁻¹</span><span>M(${k.stof}) = ${komma(k.M, 2)} g mol⁻¹</span></div>`,
        resTekst: `${k.t}: ΔE = ${fmt5(g.antwoord)} J mol⁻¹`,
        stappen: [
          getal('Hoeveel warmte is er opgenomen of afgestaan (Q, positief)?', 'Q = c · m · ΔT, met m in kg.', 'full', Math.abs(g.Q), {eenheid: 'J', antwoord: `Q = ${fmt(Math.abs(g.Q), 3)} J`, fout: v => M.isGoed(v, Math.abs(g.Q) * 1000) ? 'De massa moet in kg: deel de grammen door 1000.' : 'Q = 4,18 × 10³ × massa (kg) × temperatuurverschil.'}),
          getal(`Hoeveel mol ${k.stof}?`, 'n = m / M', 'medium', g.n, {eenheid: 'mol', antwoord: `${fmt(g.n, 3)} mol`, fout: () => 'Deel de massa in gram door de molaire massa.'}),
          getal(`ΔE per mol ${k.stof}`, `ΔE = −Q / n bij een temperatuurstijging; +Q / n bij een daling.`, 'altijd', g.antwoord, {eenheid: 'J mol⁻¹', antwoord: `ΔE = ${fmt5(g.antwoord)} J mol⁻¹`,
            fout: v => M.isGoed(v, -g.antwoord) ? `Let op het teken: de temperatuur ${dT > 0 ? 'stijgt, dus er komt energie vrij (ΔE < 0)' : 'daalt, dus er is energie opgenomen (ΔE > 0)'}.` : 'Deel Q door het aantal mol en kies het juiste teken.'})],
      };
    }
    case 'rendement': {
      const f = ST[g.rx.per].f.replace(/\(.*\)/, '');
      if (g.vorm === 'mol') return {
        prompt: `<div class="ask">Een centrale levert ${g.P} MW elektrische energie (${g.P} MJ per seconde). Het rendement is ${Math.round(g.eta * 100)}%. De brandstof is ${f}; verbrandingswarmte ${fmt5(g.verbranding)} J mol⁻¹. Hoeveel mol ${f} wordt er per seconde verbrand?</div>`,
        resTekst: `${g.P} MW bij ${Math.round(g.eta * 100)}% → ${fmt(g.antwoord, 3)} mol/s`,
        stappen: [
          getal('Chemische energie per seconde', 'Theoretisch = nuttig / rendement.', 'full', g.P * 1e6 / g.eta, {eenheid: 'J', antwoord: `${fmt(g.P * 1e6 / g.eta, 3)} J`, fout: v => M.isGoed(v, g.P * 1e6 * g.eta) ? 'Je moet delen door het rendement, niet vermenigvuldigen.' : 'Deel de nuttige energie (in J) door het rendement (als getal, bv. 0,38).'}),
          getal(`mol ${f} per seconde`, 'Deel de chemische energie door de verbrandingswarmte (zonder minteken).', 'altijd', g.antwoord, {eenheid: 'mol', antwoord: `${fmt(g.antwoord, 3)} mol per seconde`, fout: v => M.isGoed(v, g.antwoord * g.eta * g.eta) ? 'Deel door het rendement, niet vermenigvuldigen.' : 'mol = chemische energie per seconde / verbrandingswarmte per mol.'})],
      };
      return {
        prompt: `<div class="ask">Je verbrandt ${komma(g.mol, 1)} mol ${f} (verbrandingswarmte ${fmt5(g.verbranding)} J mol⁻¹). Er komt ${komma(g.nuttig, 2)} MJ nuttige energie uit. Bereken het rendement.</div>`,
        resTekst: `rendement = ${komma(g.antwoord, 0)}%`,
        stappen: [getal('Rendement', 'η = nuttige opbrengst / theoretische opbrengst × 100%. Reken alles in dezelfde eenheid.', 'altijd', g.antwoord, {eenheid: '%', antwoord: `${komma(g.antwoord, 0)}%`, fout: v => M.isGoed(v, g.antwoord / 100) ? 'Vermenigvuldig nog met 100%.' : 'Theoretisch = mol × verbrandingswarmte. Zet nuttig en theoretisch allebei in J of in MJ.'})],
      };
    }
    case 'hess': return {
      prompt: `<div class="ask">Bereken ΔH° van de reactie ${g.h.doel}</div><div class="gegeven">${g.h.delen.map(([v, d]) => `<span>${v}: ΔH° = ${fmt5(d)} J mol⁻¹</span>`).join('')}</div>`,
      resTekst: `${g.h.doel}: ΔH° = ${fmt5(g.antwoord)} J mol⁻¹`,
      stappen: [getal('ΔH° van de gevraagde reactie', 'Tel de reacties op zodat de gevraagde reactie overblijft. Draai je een reactie om, dan wisselt het teken van ΔH°.', 'altijd', g.antwoord, {eenheid: 'J mol⁻¹', antwoord: `${fmt5(g.antwoord)} J mol⁻¹. ${g.h.uitleg}`, fout: v => M.isGoed(v, -g.antwoord) ? 'Het teken klopt niet. Kijk welke reactie je moet omdraaien.' : 'Schrijf de reacties onder elkaar en streep weg wat links en rechts hetzelfde is.'})],
    };
    case 'gibbs': return {
      prompt: `<div class="ask">Bereken ΔG° bij ${g.T} K.</div><div class="mid">${g.vgl}</div><div class="gegeven"><span>ΔH° = ${fmt(g.dH / 1000, 3)} kJ</span><span>ΔS° = ${komma(g.dS, 1)} J K⁻¹</span></div>`,
      resTekst: `${g.vgl} bij ${g.T} K: ΔG° = ${fmt(g.dG / 1000, 3)} kJ`,
      stappen: [getal('ΔG° in kJ', 'ΔG° = ΔH° − T·ΔS°. Let op: ΔS° staat in J, ΔH° in kJ.', 'altijd', g.dG / 1000, {eenheid: 'kJ', antwoord: `ΔG° = ${fmt(g.dG / 1000, 3)} kJ`, fout: v => M.isGoed(v, (g.dH - g.T * g.dS * 1000) / 1000) ? 'Reken ΔS° eerst om naar kJ K⁻¹ (deel door 1000).' : M.isGoed(v, (g.dH + g.T * g.dS) / 1000) ? 'Het is min T·ΔS°.' : 'Gebruik ΔG° = ΔH° − T·ΔS°.'}),
        keuze('Verloopt de reactie bij deze temperatuur vanzelf?', 'Vanzelf als ΔG° < 0.', 'altijd', ['Ja, ΔG° < 0', 'Nee, ΔG° > 0'], g.dG < 0 ? 0 : 1, ['ΔG° is positief: niet vanzelf.', 'ΔG° is negatief: wel vanzelf.'])],
    };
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
  let html = `<div class="qhead"><span>${L.id}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${g.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.eenheid ? `Antwoord (${s.eenheid})` : 'Antwoord'}</label><input id="in${i}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${esc(s.ingevuld || '')}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? (s.toonFout ? 'bad' : 'good') : ''}" id="fb${i}" aria-live="polite">${af ? (s.toonFout ? `<b>Het goede antwoord:</b> ${s.antwoord || M.fmt(s.juist, 3)}. Kijk hoe je daarop komt en ga verder.` : `<b>Goed!</b> ${s.goedTekst || ''}`) : ''}</div>`;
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
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in. Je mag ook −8,90e5 of −8,90 × 10^5 typen.'; return; }
    if (!M.antwoordGoed(v, s.juist, s.marge)) {
      Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
      // na 3 fouten het goede antwoord laten zien, zoals in de referentielabs (analyse/app.js)
      if (s.pogingen >= 3) { s.toonFout = true; s.ingevuld = inp.value; stapGoed(i); return; }
      fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fout ? s.fout(v) : ''} ${s.pogingen === 2 ? 'Nog één poging; daarna zie je het goede antwoord.' : 'Probeer het nog eens.'}`; return;
    }
    s.ingevuld = inp.value; s.goedTekst = s.antwoord || ''; stapGoed(i);
  }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) {
    const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon);
    if (Q.rx) { zetBeeld({rx: Q.rx, verborgen: false, toonWaarde: true}); caption(M.vglTekst(Q.rx), 'Zo ziet het energiediagram eruit.'); speel(); }
    else if (Q.g.soort !== 'diagram') { zetBeeld({rx: null, exo: Q.g.soort === 'calorimeter' ? Q.g.k.exo : true, verborgen: Q.g.soort === 'exoendo' || Q.g.soort === 'hess' || Q.g.soort === 'gibbs' || Q.g.soort === 'rendement'}); }
  }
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
zetBeeld({rx: vrijRx()});
zetNiveau(NIV);
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
