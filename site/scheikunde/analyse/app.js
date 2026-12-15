/* =====================================================================
   Analysetechnieken (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Gegevens en rekenwerk in model.js; tekeningen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';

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
let NIV = zoek.get('niveau') === 'vwo' ? 'vwo' : zoek.get('niveau') === 'havo' ? 'havo' : lees('instellingen', {}).niveau === 'vwo' ? 'vwo' : 'havo';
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
  if (W >= walk().length) W = 0;
  render();
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { Q = null; R = null; zetNiveau(b.dataset.n); if (TAB === 'uitleg') gaStap(W); });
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
  {t: 'Een massaspectrometer', b: () => T.massaspectrum(M.ms('ethanol')), p: 'In een <b>massaspectrometer</b> worden moleculen beschoten met elektronen. Een molecuul verliest dan een elektron en wordt een positief ion. Vaak breekt het ion ook in stukken: <b>fragmenten</b>. Het apparaat sorteert de ionen op massa (m/z). Het spectrum laat zien hoeveel van elk ion er is.'},
  {t: 'Molecuulpiek en basispiek', b: () => T.massaspectrum(M.ms('ethanol'), {labels: true, markeer: 46}), p: 'De <b>molecuulpiek</b> is het hele molecuul min één elektron: bij ethanol m/z = 46. Dat is de molecuulmassa. De hoogste piek heet de <b>basispiek</b> en wordt op 100 % gezet. Bij ethanol is dat CH₂OH⁺ bij m/z = 31.'},
  {t: 'Fragmenten verklaren', b: () => T.massaspectrum(M.ms('propanon'), {labels: true, markeer: 43}), p: 'Het verschil tussen de molecuulpiek en een fragment zegt wat er is afgebroken. Propanon (58) geeft een piek bij 43: 58 − 43 = 15, er is een CH₃ afgesplitst. Over blijft CH₃CO⁺. Isomeren hebben dezelfde molecuulpiek, maar andere fragmenten.'},
  {t: 'Chloor en broom', b: () => T.massaspectrum(M.ms('broomethaan'), {labels: true}), p: 'Chloor heeft twee isotopen, ³⁵Cl en ³⁷Cl (3 : 1). Een stof met één Cl geeft daarom twee pieken, 2 uit elkaar, in de verhouding 3 : 1. Bij broom (⁷⁹Br en ⁸¹Br) zijn die twee pieken bijna even hoog.'},
  {t: 'Infraroodspectroscopie', b: () => T.irspectrum(M.ir('propanon'), {labels: true}), p: 'Bindingen trillen. Infrarood licht met precies de goede energie wordt geabsorbeerd. In een <b>IR-spectrum</b> zie je dan een dal. Elke soort binding heeft een eigen gebied (zie BINAS): C=O rond 1700 cm⁻¹, O–H rond 3300 cm⁻¹. Zo herken je karakteristieke groepen.'},
  {t: 'Alcohol, keton of zuur?', b: () => T.irspectrum(M.ir('ethaanzuur'), {labels: true}), p: 'Een alcohol heeft een brede O–H-band en geen C=O. Een keton of ester heeft een scherpe C=O en geen O–H. Een carbonzuur heeft allebei: C=O en een heel brede O–H die over de C–H heen valt.'},
  {t: 'Colorimetrie en ijklijn', b: () => T.ijklijn(M.ijk('ijzer'), {E: 0.36, toon: true}), p: 'Een gekleurde oplossing absorbeert licht. Hoe hoger de concentratie, hoe groter de <b>extinctie</b> E (wet van <b>Lambert-Beer</b>). Je meet eerst oplossingen met bekende concentratie: de <b>ijklijn</b>. Daarna meet je het monster en lees je de concentratie af.'},
  {t: 'Gehalte uit een titratie', b: () => { const t = M.titratie('azijn'), r = M.reken(t, {c: 0.100, Vm: 10.00, Vt: 15.20, verdunning: 1}); return T.rekenschema(r, titStappen(t, r)); }, p: 'Bij een <b>gehaltebepaling</b> titreer je een afgemeten hoeveelheid monster. Uit het volume en de molariteit van de titrant bereken je het aantal mmol. Met de molverhouding vind je het aantal mmol van de stof, met de molaire massa de massa. Deel door het monster: dat is het gehalte.'},
  {t: 'Chromatografie', b: () => T.plaat({front: 8, banen: [{label: 'mengsel', stoffen: ['E102', 'E133']}, {label: 'E102', stoffen: ['E102']}, {label: 'E104', stoffen: ['E104']}, {label: 'E133', stoffen: ['E133']}]}), p: 'Met <b>chromatografie</b> scheid je een mengsel en herken je de stoffen. Op de startlijn zet je een stip van het mengsel en stippen van zuivere stoffen (referenties). Het <b>loopmiddel</b> (mobiele fase) trekt omhoog door het papier (stationaire fase). Stoffen die sterk aan het papier hechten, blijven achter. Een vlek van het mengsel op dezelfde hoogte als een referentie: dat is waarschijnlijk dezelfde stof. Let op: E102 en E104 zijn allebei geel, maar liggen op een andere hoogte.'},
  {t: 'De Rf-waarde', b: () => T.plaat({front: 7.5, banen: [{label: 'mengsel', stoffen: ['E102', 'E133']}], meet: {baan: 0, stof: 'E102'}}), p: 'De <b>Rf-waarde</b> = afstand van de vlek : afstand van het loopmiddelfront. Meet allebei vanaf de startlijn, tot het midden van de vlek. Hier: 5,4 cm : 7,5 cm = 0,72. Een Rf-waarde ligt altijd tussen 0 en 1. Bij hetzelfde loopmiddel heeft een stof altijd dezelfde Rf-waarde.'},
  {t: 'Gaschromatografie', b: () => T.gaschromatogram(M.gcMengsel('alcoholen').pieken, {tijden: true, namen: true}), p: 'Bij <b>gaschromatografie</b> (GC) gaat het verdampte mengsel met een draaggas door een kolom. Elke stof komt na een eigen tijd bij de detector: de <b>retentietijd</b>. Je herkent een stof door de retentietijd te vergelijken met die van een zuivere stof, gemeten op dezelfde kolom en bij dezelfde temperatuur.'},
  {t: 'Piekoppervlak', b: () => T.gaschromatogram(M.gcMengsel('nagellak').pieken, {opp: true, namen: true}), p: 'Het <b>oppervlak onder een piek</b> is een maat voor de hoeveelheid van die stof. Geeft elke stof per gram even veel oppervlak, dan is het massapercentage = oppervlak van de piek : totaal oppervlak × 100 %. Propanon: 620 : 1000 × 100 % = 62 %. Zo niet, dan gebruik je een ijklijn met piekoppervlakken.'},
  {t: 'Verdunnen', vwo: true, b: () => { const t = M.titratie('azijn'), r = M.reken(t, {c: 0.100, Vm: 10.00, Vt: 15.20, verdunning: 4}); return T.rekenschema(r, titStappen(t, r)); }, p: 'Vaak verdun je eerst: 10,00 mL azijn aanvullen tot 100,0 mL en daarvan 25,00 mL titreren. Je titreert dan een kwart van het monster, dus vermenigvuldig je het aantal mmol met 100,0 / 25,00 = 4.'},
  {t: 'Terugtitratie', vwo: true, b: () => { const r = M.maakTerug(); return T.rekenschema({Vt: r.Vb}, [{kop: `toegevoegd H₃O⁺ = ${K(r.cH, 3)} × ${K(r.VH, 2)}`, waarde: `${K(r.nH, 2)} mmol`}, {kop: `over: OH⁻ = ${K(r.cOH, 3)} × ${K(r.Vb, 2)}`, waarde: `${K(r.nRest, 2)} mmol`}, {kop: 'gereageerd met CaCO₃', waarde: `${K(r.nH - r.nRest, 2)} mmol`}, {kop: 'CaCO₃ (1 : 2)', waarde: `${K(r.nCa, 2)} mmol`}]); }, p: 'Lost een stof slecht op of reageert hij traag, dan voeg je eerst een bekende <b>overmaat</b> toe, bijvoorbeeld zoutzuur bij een maagtablet. Daarna titreer je wat er over is. Het verschil heeft met de stof gereageerd.'},
];
const walk = () => WALK.filter(x => !x.vwo || isVwo());
let W = 0;
function gaStap(i) { W = i; const w = walk()[W]; beeld(w.b()); caption(w.t, `${W + 1} van ${walk().length}`); }
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}</h3><p>${w.p}</p></div>
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Karakteristieke IR-absorpties</h2>
    <table class="an-tabel"><thead><tr><th scope="col">Binding</th><th scope="col">Golfgetal (cm⁻¹)</th></tr></thead><tbody>
    ${Object.values(M.BANDEN).map(B => `<tr><td>${B.naam}</td><td>${B.van}–${B.tot}</td></tr>`).join('')}</tbody></table>
    <p class="small">Afgeronde waarden; gebruik in een toets de tabel in BINAS. Isotopen bij massaspectra oefen je in het <a href="../meetlab.html">Meetlab</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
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
zetNiveau(NIV); zetTab(TAB);
