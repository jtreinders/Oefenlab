/* =====================================================================
   Analysetechnieken (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Gegevens en rekenwerk in model.js; tekeningen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'analyse';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');
const isVwo = () => NIV === 'vwo';
const K = M.komma;

function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(t) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = t; }
function beeld(svg) { $('#leeg').hidden = true; $('#beeld').hidden = false; $('#beeld').innerHTML = svg; }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'chloor en broom in een massaspectrum, verdunnen en terugtitratie'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { beeld(T.massaspectrum(M.ms('ethanol'), {labels: true})); caption('Leerpad', 'Kies een onderdeel.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {niveau: n});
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
   Vrij proberen
   ===================================================================== */
let V = lees('vrij', null);
if (!V || !V.mode) V = {mode: 'ms', ms: 'ethanol', ir: 'ethanol', ijk: 'ijzer', E: 0.4, tit: 'azijn', Vt: 18};
V = {pc: 'groen', gc: 'nagellak', loop: 1, ...V};
function renderVrij() {
  let f = '';
  if (V.mode === 'ms') f = `<div><label for="vs">Stof</label><select id="vs">${opt(M.MS.map(s => [s.id, s.naam]), V.ms)}</select></div>`;
  if (V.mode === 'ir') f = `<div><label for="vs">Stof</label><select id="vs">${opt(M.IR.map(s => [s.id, `${s.naam} (${s.soort})`]), V.ir)}</select></div>`;
  if (V.mode === 'ijk') { const t = M.ijk(V.ijk) || M.IJK[0], Emax = M.ijkpunten(t).at(-1)[1];
    f = `<div><label for="vs">Bepaling</label><select id="vs">${opt(M.IJK.map(x => [x.id, x.naam]), t.id)}</select></div>
      <div><label for="vE">Extinctie van het monster: <output id="vEo">${K(Math.min(V.E, Emax), 3)}</output></label><input type="range" id="vE" min="0.02" max="${M.rond(Emax, 2)}" step="0.005" value="${Math.min(V.E, Emax)}"></div>`; }
  if (V.mode === 'tit') f = `<div><label for="vs">Bepaling</label><select id="vs">${opt(M.TITRATIES.map(x => [x.id, x.naam]), V.tit)}</select></div>
      <div><label for="vV">Volume ${esc((M.titratie(V.tit) || M.TITRATIES[0]).titrant)} bij het omslagpunt: <output id="vVo">${K(V.Vt, 2)} mL</output></label><input type="range" id="vV" min="5" max="35" step="0.05" value="${V.Vt}"></div>`;
  if (V.mode === 'pc') f = `<div><label for="vs">Mengsel</label><select id="vs">${opt(M.PC_MENGSELS.map(x => [x.id, x.naam]), V.pc)}</select></div>
      <div><label for="vL">Hoe ver is het loopmiddel? <output id="vLo">${Math.round(V.loop * 100)} %</output></label><input type="range" id="vL" min="0.1" max="1" step="0.05" value="${V.loop}"></div>`;
  if (V.mode === 'gc') f = `<div><label for="vs">Mengsel</label><select id="vs">${opt(M.GC_MENGSELS.map(x => [x.id, x.naam]), V.gc)}</select></div>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Bekijk massaspectra en IR-spectra van bekende stoffen. Lees een ijklijn af of bereken een gehalte uit een titratie. Scheid een mengsel met chromatografie. Verander de stof of de meetwaarde en kijk wat er gebeurt.</p></div></details></div>
    <div class="seg an-modus" role="group" aria-label="Welke techniek?">${[['ms', 'Massaspectrum'], ['ir', 'IR'], ['ijk', 'Ijklijn'], ['tit', 'Titratie'], ['pc', 'Chromatografie'], ['gc', 'Gaschromatogram']].map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${V.mode === k}">${n}</button>`).join('')}</div>
    <div class="vrijform" style="margin-top:12px">${f}</div></section>
    <section class="card"><h3>Wat zie je?</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.mode = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  $('#vs').onchange = e => { V[V.mode] = e.target.value; bewaar('vrij', V); renderVrij(); };
  $('#vE')?.addEventListener('input', e => { V.E = +e.target.value; $('#vEo').textContent = K(V.E, 3); bewaar('vrij', V); toonVrij(); });
  $('#vV')?.addEventListener('input', e => { V.Vt = +e.target.value; $('#vVo').textContent = K(V.Vt, 2) + ' mL'; bewaar('vrij', V); toonVrij(); });
  $('#vL')?.addEventListener('input', e => { V.loop = +e.target.value; $('#vLo').textContent = Math.round(V.loop * 100) + ' %'; bewaar('vrij', V); toonVrij(); });
  toonVrij();
}
function titStappen(t, r) {
  const st = [{kop: `n(${t.tf}) = ${K(r.c, t.c[0] < 0.1 ? 4 : 3)} × ${K(r.Vt, 2)}`, waarde: `${K(r.nT, 3)} mmol`}];
  st.push({kop: `molverhouding ${t.stof} : ${t.tf} = ${t.verhouding === 1 ? '1 : 1' : '1 : 2'}${r.verdunning > 1 ? `, × ${r.verdunning} (verdund)` : ''}`, waarde: `${K(r.nS, 3)} mmol`});
  st.push({kop: `massa = ${K(r.nS, 3)} × ${K(t.Mstof, 2)}`, waarde: `${K(r.mg, 1)} mg`});
  if (t.monster === 'mL') st.push({kop: `gehalte = ${K(r.mg, 1)} mg / ${K(r.Vm, 2)} mL`, waarde: `${K(r.gehalte, 1)} g/L`});
  else if (t.monster === 'g') st.push({kop: `massa% = ${K(r.mg / 1000, 3)} g / ${K(r.m, 3)} g × 100 %`, waarde: `${K(r.gehalte, 1)} %`});
  return st;
}
function toonVrij() {
  const st = [];
  if (V.mode === 'ms') {
    const s = M.ms(V.ms) || M.MS[0], b = M.basispiek(s);
    beeld(T.massaspectrum(s, {labels: true}));
    st.push(`<b>Molecuulpiek:</b> m/z = ${s.M}. Het molecuul is één elektron kwijt: ${M.ion(s.pieken.find(p => p[0] === s.M)[2])}. De molecuulmassa is dus ${s.M} u.`);
    st.push(`<b>Basispiek:</b> m/z = ${b[0]} (${M.ion(b[2])}): dit ion komt het meest voor en is op 100 % gezet.`);
    const fr = s.pieken.filter(p => p[0] < s.M - 2 && p[0] !== b[0]).map(p => `${p[0]} (${M.ion(p[2])})`);
    if (fr.length) st.push(`<b>Andere fragmenten:</b> ${fr.join(', ')}.`);
    if (s.halogeen === 'Cl') st.push(`<b>Chloor:</b> een tweede piek 2 hoger, ongeveer 3 : 1. Dat komt door de isotopen ³⁵Cl (75 %) en ³⁷Cl (25 %).`);
    if (s.halogeen === 'Br') st.push(`<b>Broom:</b> twee pieken van ongeveer gelijke hoogte, 2 uit elkaar: ⁷⁹Br en ⁸¹Br komen ongeveer even vaak voor.`);
    if (s.halogeen === 'Cl2') st.push(`<b>Twee chlooratomen:</b> drie pieken (M, M+2, M+4) in de verhouding ongeveer 9 : 6 : 1.`);
    caption(s.naam, 'Massaspectrum (vereenvoudigd)');
  } else if (V.mode === 'ir') {
    const s = M.ir(V.ir) || M.IR[0];
    beeld(T.irspectrum(s, {labels: true}));
    for (const b of s.banden) { const B = M.BANDEN[b]; st.push(`<b>${B.naam}:</b> absorptie tussen ${B.van} en ${B.tot} cm⁻¹${b === 'OH-alc' ? ', breed door waterstofbruggen' : b === 'OH-zuur' ? ', heel breed en over de C–H heen' : ''}.`); }
    st.push(`Een dal betekent: hier wordt infrarood licht geabsorbeerd. Elke soort binding absorbeert bij een eigen golfgetal. Onder 1500 cm⁻¹ ligt het vingerafdrukgebied: uniek per stof, maar lastig te verklaren.`);
    caption(s.naam, `IR-spectrum van een ${s.soort} (vereenvoudigd)`);
  } else if (V.mode === 'ijk') {
    const t = M.ijk(V.ijk) || M.IJK[0], E = Math.min(V.E, M.ijkpunten(t).at(-1)[1]), c = E / t.k;
    beeld(T.ijklijn(t, {E, toon: true}));
    st.push(`<b>Ijklijn:</b> eerst meet je de extinctie van oplossingen waarvan je de concentratie weet. ${esc(t.uitleg)}`);
    st.push(`<b>Lambert-Beer:</b> de extinctie is evenredig met de concentratie (E = k · c, hier k = ${K(t.k, 3)}). Daarom is de ijklijn een rechte lijn door de oorsprong.`);
    st.push(`<b>Monster:</b> E = ${K(E, 3)}, dus c = ${K(E, 3)} / ${K(t.k, 3)} = <b>${K(c, 2)} ${esc(t.eenheid)}</b>.`);
    caption(t.naam, 'Ijklijn: extinctie tegen concentratie');
  } else if (V.mode === 'pc') {
    const m = M.pcMengsel(V.pc) || M.PC_MENGSELS[0], F = 8.0, f = F * V.loop;
    beeld(T.plaat({front: F, voortgang: V.loop, banen: [{label: 'mengsel', stoffen: m.stoffen}, ...m.stoffen.map(id => ({label: id, stoffen: [id]}))]}));
    st.push(`<b>Opbouw:</b> een stip van het mengsel en van elke zuivere kleurstof op de startlijn. Het loopmiddel trekt omhoog door het papier.`);
    st.push(`<b>Scheiden:</b> elke stof gaat met het loopmiddel mee, maar hecht ook aan het papier. Een stof die sterker hecht, blijft achter.`);
    for (const id of [...m.stoffen].sort((a, b) => M.kleurstof(a).rf - M.kleurstof(b).rf)) { const k = M.kleurstof(id), d = k.rf * f; st.push(`<b>${id} (${esc(k.naam)}):</b> vlek op ${K(d, 1)} cm, front op ${K(f, 1)} cm. Rf = ${K(d, 1)} / ${K(f, 1)} = ${K(k.rf, 2)}.`); }
    st.push(`Schuif het loopmiddel verder: de afstanden worden groter, maar de <b>Rf-waarde blijft gelijk</b>. Daarom kun je een stof herkennen aan zijn Rf-waarde (bij hetzelfde loopmiddel).`);
    caption(m.naam, 'Papierchromatografie (voorbeeldwaarden)');
  } else if (V.mode === 'gc') {
    const m = M.gcMengsel(V.gc) || M.GC_MENGSELS[0], tot = m.pieken.reduce((a, p) => a + p[1], 0);
    beeld(T.gaschromatogram(m.pieken, {tijden: true, namen: true}));
    st.push(`<b>Gaschromatografie:</b> het mengsel verdampt en een draaggas blaast het door een lange, dunne kolom. Elke stof komt na een eigen tijd uit de kolom: de <b>retentietijd</b>.`);
    st.push(`<b>Herkennen:</b> vergelijk de retentietijd met die van zuivere stoffen, op dezelfde kolom en bij dezelfde temperatuur.`);
    st.push(`<b>Hoeveel:</b> het oppervlak onder een piek is een maat voor de hoeveelheid stof. Totaal oppervlak: ${tot}.`);
    for (const [id, A] of m.pieken) st.push(`${esc(M.gcStof(id).naam)}: ${K(M.gcStof(id).tr, 1)} min, oppervlak ${A}, dus ${K(A / tot * 100, 1)} %.`);
    caption(m.naam, 'Gaschromatogram (voorbeeldwaarden)');
  } else {
    const t = M.titratie(V.tit) || M.TITRATIES[0];
    const o = {c: t.c[0], Vm: t.Vm?.[0] ?? null, m: t.massa ? 1.000 : null, Vt: V.Vt, verdunning: 1}, r = M.reken(t, o);
    beeld(T.rekenschema(r, titStappen(t, r)));
    st.push(`<b>Reactie:</b> ${t.vergelijking}`);
    st.push(`<b>Gegeven:</b> ${t.monster === 'mL' ? `${K(o.Vm, 2)} mL monster` : t.monster === 'g' ? `${K(o.m, 3)} g tablet` : 'één tablet'}, getitreerd met ${K(o.c, t.c[0] < 0.1 ? 4 : 3)} M ${esc(t.titrant)}.`);
    st.push(`Het rekenschema loopt van het volume uit de buret naar het gehalte. ${t.verhouding !== 1 ? 'Let op de molverhouding: 1 mol CaCO₃ reageert met 2 mol H₃O⁺.' : ''}`);
    caption(t.naam, 'Gehaltebepaling met een titratie');
  }
  $('#uitw').innerHTML = `<ol>${st.map(t => `<li>${t}</li>`).join('')}</ol>`;
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'ms-apparaat', t: 'Een massaspectrometer', b: () => T.massaspectrum(M.ms('ethanol')), p: 'In een <b>massaspectrometer</b> worden moleculen beschoten met elektronen. Een molecuul verliest dan een elektron en wordt een positief ion. Vaak breekt het ion ook in stukken: <b>fragmenten</b>. Het apparaat sorteert de ionen op massa (m/z). Het spectrum laat zien hoeveel van elk ion er is.'},
  {id: 'ms-molecuulpiek', t: 'Molecuulpiek en basispiek', b: () => T.massaspectrum(M.ms('ethanol'), {labels: true, markeer: 46}), p: 'De <b>molecuulpiek</b> is het hele molecuul min één elektron: bij ethanol m/z = 46. Dat is de molecuulmassa. De hoogste piek heet de <b>basispiek</b> en wordt op 100 % gezet. Bij ethanol is dat CH₂OH⁺ bij m/z = 31.'},
  {id: 'ms-fragmenten', t: 'Fragmenten verklaren', b: () => T.massaspectrum(M.ms('propanon'), {labels: true, markeer: 43}), p: 'Het verschil tussen de molecuulpiek en een fragment zegt wat er is afgebroken. Propanon (58) geeft een piek bij 43: 58 − 43 = 15, er is een CH₃ afgesplitst. Over blijft CH₃CO⁺. Isomeren hebben dezelfde molecuulpiek, maar andere fragmenten.'},
  {id: 'ms-halogenen', t: 'Chloor en broom', b: () => T.massaspectrum(M.ms('broomethaan'), {labels: true}), p: 'Chloor heeft twee isotopen, ³⁵Cl en ³⁷Cl (3 : 1). Een stof met één Cl geeft daarom twee pieken, 2 uit elkaar, in de verhouding 3 : 1. Bij broom (⁷⁹Br en ⁸¹Br) zijn die twee pieken bijna even hoog.'},
  {id: 'ir-spectrum', t: 'Infraroodspectroscopie', b: () => T.irspectrum(M.ir('propanon'), {labels: true}), p: 'Bindingen trillen. Infrarood licht met precies de goede energie wordt geabsorbeerd. In een <b>IR-spectrum</b> zie je dan een dal. Elke soort binding heeft een eigen gebied (zie BINAS): C=O rond 1700 cm⁻¹, O–H rond 3300 cm⁻¹. Zo herken je karakteristieke groepen.'},
  {id: 'ir-groepen', t: 'Alcohol, keton of zuur?', b: () => T.irspectrum(M.ir('ethaanzuur'), {labels: true}), p: 'Een alcohol heeft een brede O–H-band en geen C=O. Een keton of ester heeft een scherpe C=O en geen O–H. Een carbonzuur heeft allebei: C=O en een heel brede O–H die over de C–H heen valt.'},
  {id: 'colorimetrie', t: 'Colorimetrie en ijklijn', b: () => T.ijklijn(M.ijk('ijzer'), {E: 0.36, toon: true}), p: 'Een gekleurde oplossing absorbeert licht. Hoe hoger de concentratie, hoe groter de <b>extinctie</b> E (wet van <b>Lambert-Beer</b>). Je meet eerst oplossingen met bekende concentratie: de <b>ijklijn</b>. Daarna meet je het monster en lees je de concentratie af.'},
  {id: 'titratie-gehalte', t: 'Gehalte uit een titratie', b: () => { const t = M.titratie('azijn'), r = M.reken(t, {c: 0.100, Vm: 10.00, Vt: 15.20, verdunning: 1}); return T.rekenschema(r, titStappen(t, r)); }, p: 'Bij een <b>gehaltebepaling</b> titreer je een afgemeten hoeveelheid monster. Uit het volume en de molariteit van de titrant bereken je het aantal mmol. Met de molverhouding vind je het aantal mmol van de stof, met de molaire massa de massa. Deel door het monster: dat is het gehalte.'},
  {id: 'chromatografie', t: 'Chromatografie', praktijkfoto: true, b: () => T.plaat({front: 8, banen: [{label: 'mengsel', stoffen: ['E102', 'E133']}, {label: 'E102', stoffen: ['E102']}, {label: 'E104', stoffen: ['E104']}, {label: 'E133', stoffen: ['E133']}]}), p: 'Met <b>chromatografie</b> scheid je een mengsel en herken je de stoffen. Op de startlijn zet je een stip van het mengsel en stippen van zuivere stoffen (referenties). Het <b>loopmiddel</b> (mobiele fase) trekt omhoog door het papier (stationaire fase). Stoffen die sterk aan het papier hechten, blijven achter. Een vlek van het mengsel op dezelfde hoogte als een referentie: dat is waarschijnlijk dezelfde stof. Let op: E102 en E104 zijn allebei geel, maar liggen op een andere hoogte.'},
  {id: 'rf-waarde', t: 'De Rf-waarde', b: () => T.plaat({front: 7.5, banen: [{label: 'mengsel', stoffen: ['E102', 'E133']}], meet: {baan: 0, stof: 'E102'}}), p: 'De <b>Rf-waarde</b> = afstand van de vlek : afstand van het loopmiddelfront. Meet allebei vanaf de startlijn, tot het midden van de vlek. Hier: 5,4 cm : 7,5 cm = 0,72. Een Rf-waarde ligt altijd tussen 0 en 1. Bij hetzelfde loopmiddel heeft een stof altijd dezelfde Rf-waarde.'},
  {id: 'gc', t: 'Gaschromatografie', b: () => T.gaschromatogram(M.gcMengsel('alcoholen').pieken, {tijden: true, namen: true}), p: 'Bij <b>gaschromatografie</b> (GC) gaat het verdampte mengsel met een draaggas door een kolom. Elke stof komt na een eigen tijd bij de detector: de <b>retentietijd</b>. Je herkent een stof door de retentietijd te vergelijken met die van een zuivere stof, gemeten op dezelfde kolom en bij dezelfde temperatuur.'},
  {id: 'gc-oppervlak', t: 'Piekoppervlak', b: () => T.gaschromatogram(M.gcMengsel('nagellak').pieken, {opp: true, namen: true}), p: 'Het <b>oppervlak onder een piek</b> is een maat voor de hoeveelheid van die stof. Geeft elke stof per gram even veel oppervlak, dan is het massapercentage = oppervlak van de piek : totaal oppervlak × 100 %. Propanon: 620 : 1000 × 100 % = 62 %. Zo niet, dan gebruik je een ijklijn met piekoppervlakken.'},
  {id: 'verdunnen', t: 'Verdunnen', vwo: true, b: () => { const t = M.titratie('azijn'), r = M.reken(t, {c: 0.100, Vm: 10.00, Vt: 15.20, verdunning: 4}); return T.rekenschema(r, titStappen(t, r)); }, p: 'Vaak verdun je eerst: 10,00 mL azijn aanvullen tot 100,0 mL en daarvan 25,00 mL titreren. Je titreert dan een kwart van het monster, dus vermenigvuldig je het aantal mmol met 100,0 / 25,00 = 4.'},
  {id: 'terugtitratie', t: 'Terugtitratie', vwo: true, b: () => { const r = M.maakTerug(); return T.rekenschema({Vt: r.Vb}, [{kop: `toegevoegd H₃O⁺ = ${K(r.cH, 3)} × ${K(r.VH, 2)}`, waarde: `${K(r.nH, 2)} mmol`}, {kop: `over: OH⁻ = ${K(r.cOH, 3)} × ${K(r.Vb, 2)}`, waarde: `${K(r.nRest, 2)} mmol`}, {kop: 'gereageerd met CaCO₃', waarde: `${K(r.nH - r.nRest, 2)} mmol`}, {kop: 'CaCO₃ (1 : 2)', waarde: `${K(r.nCa, 2)} mmol`}]); }, p: 'Lost een stof slecht op of reageert hij traag, dan voeg je eerst een bekende <b>overmaat</b> toe, bijvoorbeeld zoutzuur bij een maagtablet. Daarna titreer je wat er over is. Het verschil heeft met de stof gereageerd.'},
];
const walk = () => WALK.filter(x => !x.vwo || isVwo());
let W = 0;
function gaStap(i) { W = i; const w = walk()[W]; beeld(w.b()); caption(w.t, `${W + 1} van ${walk().length}`); }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.vwo || n === 'vwo')}</h3><p>${w.p}</p>${w.praktijkfoto ? `<figure class="an-praktijkfoto"><img src="beelden/papierchromatografie-inkt.webp" width="1100" height="825" alt="Op chromatografiepapier is de inkt gescheiden in vlekken op verschillende hoogten."><figcaption><b>Uit de praktijk.</b> Inkt gescheiden op papier, met ethanol als loopmiddel. Gebruik het model voor de meetwaarden. Foto: <a href="https://commons.wikimedia.org/wiki/File:Chromatografy_on_paper.jpg">Mariano Avagliano</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> (verkleind).</figcaption></figure>` : ''}</div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Karakteristieke IR-absorpties</h2>
    <table class="an-tabel"><thead><tr><th scope="col">Binding</th><th scope="col">Golfgetal (cm⁻¹)</th></tr></thead><tbody>
    ${Object.values(M.BANDEN).map(B => `<tr><td>${B.naam}</td><td>${B.van}–${B.tot}</td></tr>`).join('')}</tbody></table>
    <p class="small">Afgeronde waarden; gebruik in een toets de tabel in BINAS. Isotopen bij massaspectra oefen je in het <a href="../meetlab.html">Meetlab</a>.</p></section>`;
  const foto = $('#left .an-praktijkfoto img');
  if (foto) foto.addEventListener('error', () => {
    if (!foto.getAttribute('src').startsWith('data:')) foto.src = 'data:image/webp;base64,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';
    else foto.closest('figure')?.remove();
  });
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. Een vwo-stap zet het niveau op vwo. */
function gaNaarStap(id) {
  const stap = WALK.find(x => x.id === id); if (!stap) return;
  if (stap.vwo && !isVwo()) zetNiveau('vwo');
  if (TAB !== 'uitleg') zetTab('uitleg');
  gaStap(walk().indexOf(stap)); renderUitleg();
}
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
const LEVELS = [
  {id: 1, title: 'Molecuulmassa uit een massaspectrum', ex: 'molecuulpiek', desc: 'Lees de molecuulmassa af.', soort: ['mspiek']},
  {id: 2, title: 'Fragmenten', ex: 'm/z 43 = CH₃CO⁺', desc: 'Welk ion hoort bij een piek, en wat is afgesplitst?', soort: ['msfrag', 'msverlies']},
  {id: 3, title: 'Welke stof? (massaspectrum)', ex: 'propanon of propanal', desc: 'Herken de stof aan het spectrum.', soort: ['msstof']},
  {id: 4, title: 'IR: welke binding?', ex: 'dal bij 1720 cm⁻¹', desc: 'Koppel een dal aan een binding.', soort: ['irband']},
  {id: 5, title: 'IR: welke stof?', ex: 'alcohol, keton of zuur', desc: 'Herken de soort stof aan het spectrum.', soort: ['irstof']},
  {id: 6, title: 'Ijklijn', ex: 'E → concentratie', desc: 'Bepaal een concentratie met een ijklijn.', soort: ['ijk']},
  {id: 7, title: 'Gehalte uit een titratie', ex: 'mL → mmol → mg → g/L', desc: 'Bereken een gehalte stap voor stap.', soort: ['tit']},
  {id: 12, title: 'Chromatografie: Rf-waarde', ex: 'Rf = vlek : front', desc: 'Meet een Rf-waarde en herken stoffen in een mengsel.', soort: ['rf', 'rfstof']},
  {id: 13, title: 'Gaschromatografie', ex: 'retentietijd · piekoppervlak', desc: 'Herken een stof aan de retentietijd en bereken een percentage.', soort: ['gcstof', 'gcpct']},
  {id: 8, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen.', soort: ['mspiek', 'msfrag', 'msstof', 'irband', 'irstof', 'ijk', 'tit', 'rf', 'rfstof', 'gcstof', 'gcpct']},
  {id: 9, title: 'Chloor en broom in een massaspectrum', ex: '3 : 1 of 1 : 1', desc: 'Herken halogenen aan de isotopenpieken.', soort: ['mshalo'], vwo: true},
  {id: 10, title: 'Verdunning en terugtitratie', ex: 'factor 4, overmaat', desc: 'Gehaltebepaling met een extra stap.', soort: ['titverd', 'terug'], vwo: true},
  {id: 11, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['mspiek', 'msfrag', 'msstof', 'irband', 'irstof', 'ijk', 'tit', 'rf', 'rfstof', 'gcstof', 'gcpct', 'mshalo', 'titverd', 'terug'], vwo: true},
];
const levels = () => LEVELS.filter(l => !l.vwo || isVwo());
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    ${isVwo() ? '<p class="small"><b>Examenstof?</b> Massaspectrometrie, ijklijn, titratie en chromatografie horen bij het vwo-examen. IR-spectra (onderdeel 4 en 5) staan niet in de examensyllabus: dat is verdieping of schoolexamen.</p>' : '<p class="small"><b>Examenstof?</b> Voor havo horen ijklijn, titratie en chromatografie (onderdeel 6 t/m 9) bij het examen. Massaspectra (1 t/m 3) zijn vwo-stof en IR-spectra (4 en 5) staan in geen examensyllabus: dat is verdieping of schoolexamen.</p>'}
    <ol class="path">${L.map((l, k) => { const p = PROG[l.id] || {}; return `${l.vwo && !L[k - 1].vwo ? '<li class="groep">Verder voor vwo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : k + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser. Rond af zoals gevraagd; een kleine afrondingsafwijking wordt goed gerekend.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: []}; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let q, n = 0;
  do { q = bouwVraag(L.soort[Math.floor(Math.random() * L.soort.length)]); n++; } while (n < 12 && R.gehad.includes(q.sleutel));
  R.gehad.push(q.sleutel);
  Q = q; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  Q.beeld ? Q.beeld(false) : geenBeeld('Bij deze vraag hoort geen beeld.');
  caption(Q.label, Q.cap || 'Gebruik de gegevens uit de vraag.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, tol: 0, ...extra});
const mix = (goed, fout) => { const o = M.hussel([...new Set([goed, ...fout.filter(x => x && x !== goed)])].slice(0, 4)); if (!o.includes(goed)) o[0] = goed; return {o, g: o.indexOf(goed)}; };
const BANDOPT = Object.keys(M.BANDEN);
function bouwVraag(soort) {
  if (soort === 'rf') {
    const paar = M.hussel(M.KLEURSTOFFEN).slice(0, 2).sort((x, y) => x.rf - y.rf), boven = Math.random() < 0.5, k = boven ? paar[1] : paar[0];
    const F = M.tussen(55, 85) / 10, a = M.rond(k.rf * F, 1), r = M.rf(a, F);
    const plaatje = na => beeld(T.plaat({front: F, banen: [{label: 'X', stoffen: paar.map(x => x.id)}], meet: na ? {baan: 0, stof: k.id} : null}));
    const afstand = (juist, wat) => v => Math.abs(v - (juist + 1)) < 0.2 ? 'Meet je vanaf de onderkant van het papier? Meet vanaf de startlijn.' : `Lees de liniaal nog eens af bij ${wat}. Eén streepje is 0,1 cm.`;
    return {sleutel: 'rf' + k.id + F, label: 'Rf-waarde', resTekst: `Rf = ${K(a, 1)} / ${K(F, 1)} = ${K(r, 2)}`, beeld: plaatje, cap: 'Papierchromatogram',
      prompt: `<div class="ask">Een kleurstofmengsel X is gescheiden met papierchromatografie. Er zijn twee vlekken.</div><div class="mid">Bereken de Rf-waarde van de ${boven ? 'bovenste' : 'onderste'} vlek.</div>`,
      stappen: [getal('Afstand van de startlijn tot het midden van de vlek (cm)', 'Lees af op de liniaal. De startlijn staat bij 0.', 'full', a, {label: 'cm', tol: 0.15, fout: afstand(a, 'het midden van de vlek')}),
        getal('Afstand van de startlijn tot het loopmiddelfront (cm)', 'Het front is de gestippelde lijn: zo ver is het loopmiddel gekomen.', 'medium', F, {label: 'cm', tol: 0.15, fout: afstand(F, 'het front')}),
        getal('Rf-waarde (twee decimalen)', 'Rf = afstand van de vlek : afstand van het front.', 'altijd', r, {label: 'Rf', tol: 0.025, fout: v => v > 1 ? 'Een Rf-waarde is altijd kleiner dan 1. Heb je de deling omgedraaid?' : Math.abs(v - (a + 1) / (F + 1)) < 0.02 ? 'Meet allebei de afstanden vanaf de startlijn, niet vanaf de onderkant.' : 'Meet de afstanden opnieuw en deel de vlek door het front.'})],
      extra: [`Vlek: ${K(a, 1)} cm. Front: ${K(F, 1)} cm. Rf = ${K(a, 1)} / ${K(F, 1)} = ${K(r, 2)}.`, `Dit is ${k.id} (${esc(k.naam)}), Rf = ${K(k.rf, 2)} in dit loopmiddel.`]};
  }
  if (soort === 'rfstof') {
    const n = Math.random() < 0.6 ? 2 : 3, inMix = M.hussel(M.KLEURSTOFFEN).slice(0, n), rest = M.KLEURSTOFFEN.filter(k => !inMix.includes(k));
    /* referenties: de stoffen uit het mengsel en lokstoffen, bij voorkeur van dezelfde kleur */
    const lijkt = k => rest.filter(x => x.kleur.slice(0, 3) === k.kleur.slice(0, 3) || Math.abs(x.rf - k.rf) < 0.12);
    const lok = M.hussel([...new Set([...inMix.flatMap(lijkt), ...M.hussel(rest)])]).slice(0, 5 - n);
    const refs = M.hussel([...inMix, ...lok]).sort((a, b) => a.id.localeCompare(b.id)), F = M.tussen(65, 85) / 10;
    const naam = l => l.map(k => k.id).sort().join(' en ').replace(/ en (?=.* en )/g, ', ');
    const fouteCombi = [];
    for (const weg of inMix) for (const erbij of lok) fouteCombi.push(naam([...inMix.filter(k => k !== weg), erbij]));
    if (n === 3) fouteCombi.push(naam(inMix.slice(0, 2)));
    const k = mix(naam(inMix), M.hussel(fouteCombi).slice(0, 3));
    const fb = k.o.map(o => { const los = lok.find(x => o.split(/, | en /).includes(x.id)); return los ? `${los.id} geeft geen vlek op een hoogte waar het mengsel een vlek heeft.` : `Je mist een stof: tel de vlekken van het mengsel.`; });
    return {sleutel: 'rs' + naam(inMix) + F, label: 'welke stoffen', resTekst: `mengsel: ${naam(inMix)}`, beeld: na => beeld(T.plaat({front: F, banen: [{label: 'mengsel', stoffen: inMix.map(x => x.id)}, ...refs.map(x => ({label: x.id, stoffen: [x.id]}))]})), cap: 'Mengsel en referenties',
      prompt: `<div class="ask">Een mengsel van kleurstoffen is naast ${refs.length} zuivere kleurstoffen op hetzelfde papier gezet.</div><div class="mid">Welke kleurstoffen zitten in het mengsel?</div>`,
      stappen: [getal('Hoeveel vlekken heeft het mengsel?', 'Tel de vlekken boven de stip van het mengsel.', 'full', n, {label: 'vlekken'}),
        keuze('Welke kleurstoffen zitten erin?', 'Zoek bij elke vlek van het mengsel een referentie met een vlek op precies dezelfde hoogte. Kleur alleen is niet genoeg.', 'altijd', k.o, k.g, fb)],
      extra: [`Het mengsel heeft ${n} vlekken, op dezelfde hoogte als ${naam(inMix)}.`, `Dezelfde hoogte = dezelfde Rf-waarde: ${inMix.map(x => `${x.id} ${K(x.rf, 2)}`).join(', ')}.`]};
  }
  if (soort === 'gcstof') {
    const tabel = M.hussel(M.GC_STOFFEN).slice(0, 5).sort((a, b) => a.tr - b.tr), mixS = M.hussel(tabel).slice(0, 3), doel = M.kies(mixS);
    const pieken = mixS.map(x => [x.id, M.tussen(15, 70) * 10]);
    const k = mix(doel.naam, tabel.filter(x => x !== doel).map(x => x.naam));
    return {sleutel: 'gs' + doel.id + mixS.map(x => x.id).join(), label: 'retentietijd', resTekst: `${K(doel.tr, 1)} min: ${doel.naam}`, beeld: na => beeld(T.gaschromatogram(pieken, {markeer: doel.id, tijden: na, namen: na})), cap: 'Gaschromatogram',
      prompt: `<div class="ask">Een mengsel is onderzocht met gaschromatografie. Op dezelfde kolom zijn eerder zuivere stoffen gemeten:</div>
        <table class="an-tabel"><thead><tr><th scope="col">Stof</th><th scope="col">Retentietijd (min)</th></tr></thead><tbody>${tabel.map(x => `<tr><td>${esc(x.naam)}</td><td>${K(x.tr, 1)}</td></tr>`).join('')}</tbody></table>
        <div class="mid">Welke stof hoort bij de gemarkeerde piek?</div>`,
      stappen: [getal('Retentietijd van de gemarkeerde piek (min, één decimaal)', 'Ga vanaf de top van de piek recht omlaag naar de tijdas. Eén hokje is 0,5 min.', 'full', doel.tr, {label: 'min', tol: 0.15, fout: () => 'Lees de tijd af recht onder de top van de piek.'}),
        keuze('Welke stof is het?', 'Zoek in de tabel de stof met dezelfde retentietijd.', 'altijd', k.o, k.g, k.o.map(o => { const x = M.GC_STOFFEN.find(y => y.naam === o); return `${o} heeft een retentietijd van ${K(x.tr, 1)} min; de gemarkeerde piek ligt ergens anders.`; }))],
      extra: [`De gemarkeerde piek ligt bij ${K(doel.tr, 1)} min: ${esc(doel.naam)}.`, 'Dit werkt alleen als je op dezelfde kolom en bij dezelfde temperatuur meet.']};
  }
  if (soort === 'gcpct') {
    const mixS = M.hussel(M.GC_STOFFEN).slice(0, 3).sort((a, b) => a.tr - b.tr), pieken = mixS.map(x => [x.id, M.tussen(8, 80) * 10]), doel = M.kies(mixS);
    const tot = pieken.reduce((a, p) => a + p[1], 0), A = pieken.find(p => p[0] === doel.id)[1], pct = M.rond(A / tot * 100, 1);
    const maxAnder = Math.max(...pieken.filter(p => p[0] !== doel.id).map(p => p[1]));
    return {sleutel: 'gp' + pieken.map(p => p.join()).join(), label: 'piekoppervlak', resTekst: `${doel.naam}: ${K(pct, 1)} %`, beeld: na => beeld(T.gaschromatogram(pieken, {markeer: doel.id, opp: true, namen: true})), cap: 'Gaschromatogram',
      prompt: `<div class="ask">Het gaschromatogram van een mengsel heeft drie pieken. Neem aan dat elke stof per gram even veel piekoppervlak geeft.</div>
        <table class="an-tabel"><thead><tr><th scope="col">Stof</th><th scope="col">Piekoppervlak</th></tr></thead><tbody>${pieken.map(([id, a]) => `<tr><td>${esc(M.gcStof(id).naam)}</td><td>${a}</td></tr>`).join('')}</tbody></table>
        <div class="mid">Hoeveel massaprocent ${esc(doel.naam)} zit er in het mengsel?</div>`,
      stappen: [getal('Totaal piekoppervlak', 'Tel de oppervlakken van alle pieken op.', 'full', tot, {label: 'oppervlak'}),
        getal(`Massaprocent ${doel.naam} (één decimaal)`, 'Deel het oppervlak van deze piek door het totaal en vermenigvuldig met 100 %.', 'altijd', pct, {label: '%', tol: 0.15, fout: v => Math.abs(v - A / maxAnder * 100) < 0.2 ? 'Je deelde door één andere piek. Deel door het totale oppervlak.' : Math.abs(v - A / tot) < 0.01 ? 'Vergeet niet te vermenigvuldigen met 100 %.' : 'Reken nog eens: oppervlak van de piek : totaal × 100 %.'})],
      extra: [`Totaal: ${pieken.map(p => p[1]).join(' + ')} = ${tot}.`, `${esc(doel.naam)}: ${A} / ${tot} × 100 % = ${K(pct, 1)} %.`]};
  }
  if (soort === 'mspiek') {
    const s = M.kies(M.MS.filter(x => !x.halogeen || isVwo()));
    return {sleutel: 'mp' + s.id, label: 'massaspectrum', resTekst: `${s.naam}: ${s.M} u`, beeld: na => beeld(T.massaspectrum(s, {verbergNaam: !na, labels: na})), cap: 'Massaspectrum',
      prompt: `<div class="ask">Bekijk het massaspectrum van een onbekende stof.</div><div class="mid">Wat is de molecuulmassa van deze stof?</div>`,
      stappen: [(() => { const k = mix(String(s.M), [String(M.basispiek(s)[0]), String(s.pieken.find(q => q[0] !== s.M && q[0] !== M.basispiek(s)[0])?.[0] ?? '')]); return keuze('Welke m/z hoort bij het hele molecuul?', 'Het molecuulion is het zwaarste ion (bij chloor of broom: de eerste van het paar).', 'full', k.o, k.g, k.o.map(v => +v === M.basispiek(s)[0] ? 'Dit is de basispiek: de hoogste piek, niet per se de zwaarste.' : 'Dit is een fragment: een stuk van het molecuul.')); })(),
        getal('Molecuulmassa (u)', 'De molecuulpiek geeft de molecuulmassa.', 'altijd', s.M, {label: 'u'})],
      extra: [`De molecuulpiek ligt bij m/z = ${s.M}: ${M.ion(M.molecuulpiek(s)[2])}. De stof is ${esc(s.naam)} (${M.mooi(s.formule)}).`]};
  }
  if (soort === 'msfrag') {
    const s = M.kies(M.MS.filter(x => !x.halogeen)), p = M.kies(s.pieken.filter(q => q[0] < s.M - 1));
    const fout = M.hussel(M.FRAGMENTEN.filter(f => M.nominaal(f) !== p[0])).slice(0, 3);
    const k = mix(p[2], fout);
    return {sleutel: 'mf' + s.id + p[0], label: 'fragment', resTekst: `${s.naam}, m/z ${p[0]}: ${M.ionTekst(p[2])}`, beeld: na => beeld(T.massaspectrum(s, {markeer: p[0], labels: na})), cap: s.naam,
      prompt: `<div class="ask">Massaspectrum van ${esc(s.naam)} (${M.mooi(s.formule)}).</div><div class="mid">Welk ion geeft de piek bij m/z = ${p[0]}?</div>`,
      stappen: [keuze(`Ion bij m/z = ${p[0]}`, 'Tel de massa van elk ion: C = 12, H = 1, O = 16.', 'altijd', k.o.map(M.ionTekst), k.g, k.o.map(f => `Dit ion heeft massa ${M.nominaal(f)}, niet ${p[0]}.`))],
      extra: [`m/z = ${p[0]}: ${M.ion(p[2])}.`]};
  }
  if (soort === 'msverlies') {
    const opties = [];
    for (const s of M.MS.filter(x => !x.halogeen)) for (const p of s.pieken) { const d = s.M - p[0]; if (M.VERLIES[d] && d > 1) opties.push([s, p, d]); }
    const [s, p, d] = M.kies(opties), goed = M.VERLIES[d];
    const k = mix(goed, M.hussel(Object.values(M.VERLIES).filter(v => v !== goed && v !== 'H')).slice(0, 3));
    return {sleutel: 'mv' + s.id + p[0], label: 'fragment', resTekst: `${s.naam}: ${s.M} − ${p[0]} = ${d}: ${goed}`, beeld: na => beeld(T.massaspectrum(s, {markeer: p[0], labels: na})), cap: s.naam,
      prompt: `<div class="ask">Massaspectrum van ${esc(s.naam)} (${M.mooi(s.formule)}), molecuulpiek bij m/z = ${s.M}.</div><div class="mid">Welk deeltje is afgesplitst bij de piek m/z = ${p[0]}?</div>`,
      stappen: [getal('Massaverschil', 'Molecuulpiek min de piek.', 'medium', d, {label: 'u'}), keuze('Afgesplitst deeltje', `Welk deeltje heeft massa ${d}?`, 'altijd', k.o, k.g, k.o.map(() => `Reken de massa van dit deeltje uit; die moet ${d} zijn.`))],
      extra: [`${s.M} − ${p[0]} = ${d}: ${goed} is afgesplitst. Over blijft ${M.ion(p[2])}.`]};
  }
  if (soort === 'msstof') {
    const s = M.kies(M.MS.filter(x => !x.halogeen)), zelfde = M.MS.filter(x => x.M === s.M && x.id !== s.id && !x.halogeen);
    const rest = M.hussel(M.MS.filter(x => x.id !== s.id && !zelfde.includes(x) && !x.halogeen));
    const k = mix(s.naam, [...zelfde, ...rest].slice(0, 3).map(x => x.naam));
    return {sleutel: 'ms' + s.id, label: 'welke stof', resTekst: `${s.naam}`, beeld: na => beeld(T.massaspectrum(s, {verbergNaam: !na, labels: na})), cap: 'Onbekende stof',
      prompt: `<div class="ask">Een onbekende stof geeft dit massaspectrum.</div><div class="mid">Welke stof is het?</div>`,
      stappen: [getal('Molecuulmassa', 'Lees de molecuulpiek af.', 'full', s.M, {label: 'u'}), keuze('Welke stof?', zelfde.length ? 'Er zijn meer stoffen met deze molecuulmassa. Kijk naar de fragmenten: welk ion kan alleen uit deze stof ontstaan?' : 'Welke stof heeft deze molecuulmassa?', 'altijd', k.o, k.g, k.o.map(n => { const x = M.MS.find(y => y.naam === n); return x && x.M === s.M ? `${n} heeft ook massa ${s.M}, maar geeft andere fragmenten.` : `${n} heeft molecuulmassa ${x ? x.M : '?'}.`; }))],
      extra: [`Molecuulpiek ${s.M}, basispiek ${M.basispiek(s)[0]} (${M.ion(M.basispiek(s)[2])}): ${esc(s.naam)}.`]};
  }
  if (soort === 'mshalo') {
    const s = M.kies(M.MS.filter(x => x.halogeen || Math.random() < 0.15)), goed = s.halogeen === 'Cl' ? 'één chlooratoom' : s.halogeen === 'Br' ? 'één broomatoom' : s.halogeen === 'Cl2' ? 'twee chlooratomen' : 'geen chloor of broom';
    const k = mix(goed, ['één chlooratoom', 'één broomatoom', 'twee chlooratomen', 'geen chloor of broom']);
    return {sleutel: 'mh' + s.id, label: 'isotopenpieken', resTekst: `${s.naam}: ${goed}`, beeld: na => beeld(T.massaspectrum(s, {verbergNaam: !na, labels: na})), cap: 'Onbekende stof',
      prompt: `<div class="ask">Bekijk de zwaarste pieken van dit massaspectrum.</div><div class="mid">Wat zit er in het molecuul?</div>`,
      stappen: [keuze('Halogeen', '³⁵Cl : ³⁷Cl ≈ 3 : 1; ⁷⁹Br : ⁸¹Br ≈ 1 : 1. Twee Cl-atomen: drie pieken 9 : 6 : 1.', 'altijd', k.o, k.g, k.o.map(() => 'Vergelijk de hoogte van de pieken die 2 uit elkaar liggen.'))],
      extra: [`${esc(s.naam)} (${M.mooi(s.formule)}): ${goed}.`]};
  }
  if (soort === 'irband') {
    const s = M.kies(M.IR), b = M.kies(s.banden.filter(x => x !== 'CO-e')), B = M.BANDEN[b], goed = B.naam;
    const k = mix(goed, M.hussel(BANDOPT.filter(x => x !== b)).slice(0, 3).map(x => M.BANDEN[x].naam));
    return {sleutel: 'ib' + s.id + b, label: 'IR-band', resTekst: `${s.naam}: ${goed}`, beeld: na => beeld(T.irspectrum(s, {markeer: b, labels: na, verbergNaam: !na})), cap: 'IR-spectrum',
      prompt: `<div class="ask">In het IR-spectrum is een gebied gemarkeerd rond ${B.midden} cm⁻¹.</div><div class="mid">Welke binding absorbeert hier?</div>`,
      stappen: [keuze('Binding', 'Zoek het golfgetal op in de tabel met karakteristieke absorpties (BINAS).', 'altijd', k.o, k.g, k.o.map(n => { const x = Object.values(M.BANDEN).find(y => y.naam === n); return `${n} absorbeert tussen ${x.van} en ${x.tot} cm⁻¹.`; }))],
      extra: [`${goed}: ${B.van}–${B.tot} cm⁻¹. De stof is ${esc(s.naam)}.`]};
  }
  if (soort === 'irstof') {
    const s = M.kies(M.IR), k = mix(s.soort, M.hussel(M.IR.filter(x => x.soort !== s.soort && !(s.soort === 'keton' && x.soort === 'ester') && !(s.soort === 'ester' && x.soort === 'keton'))).slice(0, 3).map(x => x.soort));
    return {sleutel: 'is' + s.id, label: 'welke stof', resTekst: `${s.naam}: ${s.soort}`, beeld: na => beeld(T.irspectrum(s, {labels: na, verbergNaam: !na})), cap: 'IR-spectrum',
      prompt: `<div class="ask">Dit is het IR-spectrum van een onbekende stof.</div><div class="mid">Tot welke soort stoffen hoort hij?</div>`,
      stappen: [keuze('Is er een C=O-band (1680–1750 cm⁻¹)?', 'Kijk of er een diep, smal dal rond 1700 cm⁻¹ is.', 'full', ['ja', 'nee'], s.banden.includes('CO-d') ? 0 : 1),
        keuze('Is er een O–H- of N–H-band (boven 3200 cm⁻¹ of heel breed vanaf 2500)?', 'Een breed dal links van de C–H-pieken.', 'medium', ['ja', 'nee'], s.banden.some(b => ['OH-alc', 'OH-zuur', 'NH'].includes(b)) ? 0 : 1),
        keuze('Soort stof', 'Combineer: C=O zonder O–H = keton of ester; C=O met brede O–H = carbonzuur; O–H zonder C=O = alcohol.', 'altijd', k.o, k.g, k.o.map(() => 'Controleer welke banden er wel en niet zijn.'))],
      extra: [`${esc(s.naam)}: ${s.banden.map(b => M.BANDEN[b].naam).join(', ')}.`]};
  }
  if (soort === 'ijk') {
    const t = M.kies(M.IJK), P = M.ijkpunten(t), c = M.rond((0.5 + Math.random() * 4) * t.stap, 2), E = M.rond(c * t.k, 3), cj = M.rond(E / t.k, 2);
    const vwoVerd = isVwo() && Math.random() < 0.5, f = vwoVerd ? M.kies([5, 10]) : 1;
    const st = [getal(`Concentratie in de meetoplossing (${t.eenheid}, twee decimalen)`, `Ga vanaf E = ${K(E, 3)} horizontaal naar de lijn en dan omlaag. Of reken: c = E / ${K(t.k, 3)}.`, 'altijd', cj, {label: t.eenheid, tol: Math.max(0.03, cj * 0.04)})];
    if (vwoVerd) st.push(getal(`Concentratie in het oorspronkelijke monster (${t.eenheid}, één decimaal)`, `Het monster is ${f} keer verdund.`, 'altijd', M.rond(cj * f, 1), {label: t.eenheid, tol: Math.max(0.15, cj * f * 0.04)}));
    return {sleutel: 'ij' + t.id + E, label: 'ijklijn', resTekst: `${t.naam}: ${K(cj * f, 2)} ${t.eenheid}`, beeld: na => beeld(T.ijklijn(t, {E, toon: na})), cap: t.naam,
      prompt: `<div class="ask">Bepaling van ${esc(t.naam)}. De ijklijn staat rechts. Het monster${vwoVerd ? `, ${f} keer verdund,` : ''} heeft een extinctie van ${K(E, 3)}.</div><div class="mid">Wat is de concentratie ${esc(t.stof)}?</div>`,
      stappen: st, extra: [`c = ${K(E, 3)} / ${K(t.k, 3)} = ${K(cj, 2)} ${esc(t.eenheid)}${vwoVerd ? `; × ${f} = ${K(cj * f, 2)} ${esc(t.eenheid)}` : ''}.`]};
  }
  if (soort === 'tit' || soort === 'titverd') {
    const t = soort === 'titverd' ? M.titratie(M.kies(['azijn', 'ammonia'])) : M.kies(M.TITRATIES), verd = soort === 'titverd' ? 4 : 1;
    const r = M.maakTitratie(t, verd), dec = t.c[0] < 0.1 ? 4 : 3;
    const nT = M.rond(r.c * r.Vt, 3), nS = M.rond(nT * t.verhouding * verd, 3), mg = M.rond(nS * t.Mstof, 1);
    const geh = t.monster === 'mL' ? M.rond(mg / r.Vm, 1) : t.monster === 'g' ? M.rond(mg / 1000 / r.m * 100, 1) : M.rond(mg, 0);
    const eenh = t.monster === 'mL' ? 'g/L' : t.monster === 'g' ? '%' : 'mg';
    const mon = t.monster === 'mL' ? (verd > 1 ? `${K(r.Vm, 2)} mL ${t.id === 'azijn' ? 'azijn' : 'schoonmaakmiddel'} wordt in een maatkolf aangevuld tot 100,0 mL. Daarvan wordt 25,00 mL getitreerd` : `${K(r.Vm, 2)} mL wordt getitreerd`) : t.monster === 'g' ? `een tablet van ${K(r.m, 3)} g wordt in water gebracht en getitreerd` : 'één tablet wordt opgelost en getitreerd';
    const st = [getal(`Aantal mmol ${t.tf} (drie decimalen)`, `mmol = M × mL = ${K(r.c, dec)} × ${K(r.Vt, 2)}.`, 'full', nT, {label: 'mmol', tol: 0.002}),
      getal(`Aantal mmol ${t.stof}${verd > 1 ? ' in het hele monster' : ''} (drie decimalen)`, `Molverhouding ${t.stof} : ${t.tf} = ${t.verhouding === 1 ? '1 : 1' : '1 : 2'}.${verd > 1 ? ' Je titreerde een kwart van het verdunde monster: × 4.' : ''}`, 'medium', nS, {label: 'mmol', tol: Math.max(0.003, nS * 0.002)}),
      getal(`Massa ${t.stof} in mg (één decimaal)`, `mg = mmol × ${K(t.Mstof, 2)} mg/mmol.`, 'full', mg, {label: 'mg', tol: Math.max(0.2, mg * 0.003)})];
    if (t.monster !== 'tablet') st.push(getal(`Gehalte in ${eenh} (één decimaal)`, t.monster === 'mL' ? `mg per mL is hetzelfde als g per L: deel door ${K(r.Vm, 2)} mL.` : `Reken mg om naar g en deel door de massa van de tablet × 100 %.`, 'altijd', geh, {label: eenh, tol: Math.max(0.15, geh * 0.004)}));
    else st[2].toon = 'altijd';
    return {sleutel: 't' + t.id + r.Vt, label: 'gehaltebepaling', resTekst: `${t.naam}: ${K(geh, 1)} ${eenh}`, beeld: na => beeld(T.rekenschema({...r, nT, nS, mg, gehalte: geh}, titStappen(t, {...r, nT, nS, mg, gehalte: geh}), {tot: na ? 9 : 0})), cap: t.naam,
      prompt: `<div class="ask">Bepaling van ${esc(t.naam)}: ${mon} met ${K(r.c, dec)} M ${esc(t.titrant)}. Bij het omslagpunt is ${K(r.Vt, 2)} mL toegevoegd.<br>${t.vergelijking}</div><div class="mid">${t.monster === 'tablet' ? `Hoeveel mg ${esc(t.stof)} zit er in de tablet?` : t.monster === 'g' ? `Wat is het massapercentage ${esc(t.stof)} in de tablet?` : `Hoeveel gram ${esc(t.stof)} zit er in een liter?`}</div>`,
      stappen: st, extra: titStappen(t, {...r, nT, nS, mg, gehalte: geh}).map(s => `${s.kop} = ${s.waarde}`)};
  }
  // terugtitratie
  const r = M.maakTerug(), nR = M.rond(r.nRest, 2), nCa = M.rond((r.nH - nR) / 2, 2), pct = M.rond(nCa * 100.09 / 1000 / r.m * 100, 1);
  const stappen = [{kop: `toegevoegd H₃O⁺ = ${K(r.cH, 3)} × ${K(r.VH, 2)}`, waarde: `${K(r.nH, 2)} mmol`}, {kop: `over: OH⁻ = ${K(r.cOH, 3)} × ${K(r.Vb, 2)}`, waarde: `${K(nR, 2)} mmol`}, {kop: 'gereageerd met CaCO₃', waarde: `${K(r.nH - nR, 2)} mmol`}, {kop: 'CaCO₃ (1 : 2)', waarde: `${K(nCa, 2)} mmol`}, {kop: `massa% = ${K(nCa * 100.09 / 1000, 3)} g / ${K(r.m, 3)} g`, waarde: `${K(pct, 1)} %`}];
  return {sleutel: 'tt' + r.Vb, label: 'terugtitratie', resTekst: `maagtablet: ${K(pct, 1)} %`, beeld: na => beeld(T.rekenschema({Vt: r.Vb}, stappen, {tot: na ? 9 : 0})), cap: 'Terugtitratie',
    prompt: `<div class="ask">Een maagtablet van ${K(r.m, 3)} g wordt opgelost in ${K(r.VH, 2)} mL ${K(r.cH, 3)} M zoutzuur (overmaat). Het zoutzuur dat over is, wordt getitreerd met ${K(r.cOH, 3)} M natronloog: ${K(r.Vb, 2)} mL.<br>CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O</div><div class="mid">Wat is het massapercentage CaCO₃ in de tablet?</div>`,
    stappen: [getal('mmol H₃O⁺ toegevoegd (twee decimalen)', 'M × mL.', 'full', M.rond(r.nH, 2), {label: 'mmol', tol: 0.01}),
      getal('mmol H₃O⁺ over, = mmol OH⁻ (twee decimalen)', 'Het zuur dat over is, reageert 1 : 1 met OH⁻.', 'full', nR, {label: 'mmol', tol: 0.02}),
      getal('mmol CaCO₃ (twee decimalen)', 'Het verschil heeft gereageerd met CaCO₃, in de verhouding 2 : 1.', 'medium', nCa, {label: 'mmol', tol: 0.02}),
      getal('Massapercentage CaCO₃ (één decimaal)', 'mmol × 100,09 = mg; omrekenen naar g en delen door de massa van de tablet.', 'altijd', pct, {label: '%', tol: 0.3})],
    extra: stappen.map(s => `${s.kop} = ${s.waarde}`)};
}

function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level), klaar = Q.stap >= Q.stappen.length;
  let html = `<div class="qhead"><span>${LEVELS.indexOf(L) + 1}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${Q.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices${s.grid ? ' svgkeuze' : ''}">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}${s.grid ? ` aria-label="Mogelijkheid ${k + 1}"` : ''}>${s.grid ? o : esc(o)}</button>`).join('')}</div>`;
    else if (s.soort === 'getal') html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Antwoord'}</label><input id="in${i}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${String(s.juist).replace('.', ',')}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Antwoord'}</label><input id="in${i}" class="naamin" autocomplete="off" autocapitalize="characters" spellcheck="false" ${af ? `disabled value="${esc(s.ingevuld || s.antwoordNaam)}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? (s.toonFout ? 'bad' : 'good') : ''}" id="fb${i}" aria-live="polite">${af ? (s.toonFout ? `<b>Het goede antwoord:</b> ${esc(s.antwoordNaam)}.` : `<b>Goed.</b> ${s.goedTekst || ''}`) : ''}</div>`;
    if (i === Q.stappen.length - 1) html += `<div id="nextwrap"></div>`;
    html += `</section>`;
  });
  if (klaar && Q.extra) html += `<section class="card"><h3>Uitwerking</h3><ul class="uitwerking">${Q.extra.map(t => `<li>${t}</li>`).join('')}</ul></section>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; zetTab('oefen'); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = +b.dataset.k, s = Q.stappen[i];
    if (k === s.goed) { s.goedTekst = s.uitleg || ''; stapGoed(i); }
    else { Q.fout = true; (s.fouteKeuzes ||= []).push(k); b.classList.add('no'); b.disabled = true; const fb = $('#fb' + i); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fouten[k] || 'Kies een ander antwoord.')}`; }
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); controleer(+f.dataset.f); }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
function controleer(i) {
  const s = Q.stappen[i], inp = $('#in' + i), fb = $('#fb' + i), tekst = inp.value.trim();
  if (s.soort === 'getal') {
    const v = parseFloat(tekst.replace(/\s/g, '').replace(',', '.'));
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>Geen getal.</b> Typ een getal, bijvoorbeeld 51,1.'; return; }
    if (Math.abs(v - s.juist) > (s.tol || 0) + 1e-9) {
      Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
      if (s.pogingen >= 3) { s.toonFout = true; s.antwoordNaam = String(s.juist).replace('.', ','); stapGoed(i); return; }
      fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(s.fout?.(v) || 'Reken nog eens na en let op de afronding.')}${s.pogingen === 2 ? ' Nog één poging; daarna zie je het goede antwoord.' : ''}`; return;
    }
    s.goedTekst = ''; stapGoed(i); return;
  }
  if (!tekst) { fb.className = 'fb hint'; fb.innerHTML = '<b>Leeg.</b> Typ een naam.'; return; }
  const c = s.check(tekst);
  if (c.goed) { s.ingevuld = tekst; stapGoed(i); return; }
  Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
  if (s.pogingen >= 3) { s.toonFout = true; s.ingevuld = tekst; stapGoed(i); return; }
  fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(c.melding)}${s.pogingen === 2 ? ' Nog één poging; daarna zie je het goede antwoord.' : ''}`;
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
zetNiveau(NIV);
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
