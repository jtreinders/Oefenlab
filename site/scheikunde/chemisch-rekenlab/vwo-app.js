/* =====================================================================
   Chemisch rekenen (havo/vwo en hbo/wo) – de app: Vrij proberen, Uitleg, Oefenen
   Rekenwerk en vragen staan in vwo-model.js; tekenen in vwo-schema.js.
   ===================================================================== */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './vwo-uitleghulp.js';
import * as M from './vwo-model.js';
import * as T from './vwo-schema.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'chemrekenvwo';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const {sig, komma} = M;
const mm = s => komma(M.molmassa(s), 2);           // molaire massa met twee decimalen
const naam = s => `${s.naam} (${s.f})`;
const am = e => M.AM[e].toPrecision(4).replace('.', ',');   // atoommassa zoals in de tabel: 1,008 · 12,01 · 16,00 · 126,9

/* ---------- beeld ---------- */
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(tekst) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = tekst; }
function toonSchema(o) { $('#leeg').hidden = true; $('#beeld').hidden = false; T.schema($('#beeld'), o); }
function toonReactie(o) { $('#leeg').hidden = true; $('#beeld').hidden = false; T.reactieBeeld($('#beeld'), o); }

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo/vwo', extra: 'rekenen met mol, molariteit, verdunnen en rendement'}, {id: 'hbo', naam: 'hbo/wo', extra: 'rekenen met mol, molariteit en rendement, en de ideale gaswet'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
Niveau.paginas([{id: 'vmbo', naam: 'vmbo', pagina: 'index.html'}]);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { toonSchema({}); caption('Leerpad', 'Kies een onderdeel. Het schema laat zien welke stappen je zet.'); }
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
   Vrij proberen: omrekenen of rekenen aan een reactie
   ===================================================================== */
const EENHEID = {V: [['mL', 1e-3], ['L', 1], ['m³', 1e3]], m: [['mg', 1e-3], ['g', 1], ['kg', 1e3]], n: [['mmol', 1e-3], ['mol', 1]], N: [['deeltjes', 1]], c: [['mol L⁻¹', 1]]};
const WAT = {V: 'volume V', m: 'massa m', n: 'chemische hoeveelheid n', N: 'aantal deeltjes N', c: 'molariteit [A]'};
let V = lees('vrij', {modus: 'om', stof: 'ethanol', wat: 'n', waarde: '2,0', eenheid: 'mol', doel: 'V', vopl: '', reactie: 'octaan', gegeven: 'octaan', massa: '1,00', meenheid: 'kg', tweede: false, massa2: ''});
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies wat je weet en wat je wilt weten. Het lab rekent het uit, stap voor stap, en laat in het schema zien welke weg je neemt. Bij een reactie zie je per stof hoeveel mol er reageert of ontstaat.</p></div></details></div>
    <div class="seg" role="group" aria-label="Wat wil je doen?"><button type="button" data-m="om" aria-pressed="${V.modus === 'om'}">Omrekenen</button><button type="button" data-m="re" aria-pressed="${V.modus === 're'}">Rekenen aan een reactie</button></div>
    <div id="vrijin" style="margin-top:12px"></div></section>
    <section class="card"><h3>Uitwerking</h3><ol class="uitwerking" id="uitw"></ol><div class="fb" id="vfb" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.modus = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  V.modus === 'om' ? vrijOmrekenen() : vrijReactie();
}
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${w === gekozen ? 'selected' : ''}>${esc(t)}</option>`).join('');
function vrijOmrekenen() {
  const groep = f => M.STOFFEN.filter(s => s.fase === f).map(s => `<option value="${s.id}" ${s.id === V.stof ? 'selected' : ''}>${esc(naam(s))}</option>`).join('');
  if (!EENHEID[V.wat].some(e => e[0] === V.eenheid)) V.eenheid = EENHEID[V.wat][0][0];
  $('#vrijin').innerHTML = `<div class="vrijform">
    <div><label for="vstof">Stof</label><select id="vstof"><optgroup label="Vaste stoffen">${groep('s')}</optgroup><optgroup label="Vloeistoffen">${groep('l')}</optgroup><optgroup label="Gassen">${groep('g')}</optgroup></select></div>
    <div class="rij"><div><label for="vwat">Je weet</label><select id="vwat">${opt(Object.entries(WAT), V.wat)}</select></div>
      <div><label for="vdoel">Je wilt weten</label><select id="vdoel">${opt(Object.entries(WAT).filter(([k]) => k !== V.wat), V.doel)}</select></div></div>
    <div class="rij"><div><label for="vwaarde">Waarde</label><input id="vwaarde" inputmode="decimal" autocomplete="off" value="${esc(V.waarde)}"></div>
      <div><label for="veenh">Eenheid</label><select id="veenh">${opt(EENHEID[V.wat].map(([e]) => [e, e]), V.eenheid)}</select></div></div>
    <div><label for="vvopl">Volume van de oplossing in mL (voor de molariteit)</label><input id="vvopl" inputmode="decimal" autocomplete="off" value="${esc(V.vopl)}" placeholder="bijvoorbeeld 500"></div>
  </div>`;
  const lees2 = () => {
    V.stof = $('#vstof').value; const wasWat = V.wat; V.wat = $('#vwat').value; V.doel = $('#vdoel').value; V.waarde = $('#vwaarde').value; V.eenheid = $('#veenh').value; V.vopl = $('#vvopl').value;
    if (V.doel === V.wat) V.doel = V.wat === 'n' ? 'm' : 'n';
    bewaar('vrij', V); if (wasWat !== V.wat || !$('#vdoel').querySelector(`[value="${V.doel}"]`)) vrijOmrekenen(); else rekenOm();
  };
  $('#vrijin').querySelectorAll('select,input').forEach(e => e.addEventListener(e.tagName === 'INPUT' ? 'input' : 'change', lees2));
  rekenOm();
}
function fmtV(L, n) { return L < 1 ? `${sig(L * 1000, n)} mL` : `${sig(L, n)} L`; }
function rekenOm() {
  const s = M.stof(V.stof), w = M.leesGetal(V.waarde), sf = M.sigCijfers(V.waarde), uitw = $('#uitw'), fb = $('#vfb');
  const vopl = M.leesGetal(V.vopl) / 1000;
  if (!Number.isFinite(w) || w <= 0) { uitw.innerHTML = ''; fb.className = 'fb hint'; fb.textContent = 'Vul een positief getal in. Een komma mag; 6,02·10²³ mag ook als 6,02e23.'; toonSchema({stof: naam(s)}); return; }
  if ((V.wat === 'c' || V.doel === 'c') && !(vopl > 0)) { uitw.innerHTML = ''; fb.className = 'fb hint'; fb.textContent = 'Voor de molariteit heb je het volume van de oplossing nodig.'; toonSchema({stof: naam(s)}); return; }
  fb.className = 'fb'; fb.textContent = '';
  const factor = (EENHEID[V.wat].find(e => e[0] === V.eenheid) || [0, 1])[1], basis = w * factor;   // V in L, m in g, n in mol
  const r = M.omrekenen(s, V.wat, basis, vopl), pad = M.route(V.wat, V.doel), n = Math.min(sf, 3), stappen = [];
  const rho = M.rhoTekst(s), Mt = `${mm(s)} g mol⁻¹`;
  const zin = {
    'V>m': () => `m = ρ × V = ${rho} × ${s.fase === 'g' ? `${sig(r.V, n)} L` : `${sig(r.V * 1000, n)} mL`} = ${sig(r.m, n)} g`,
    'm>V': () => `V = m : ρ = ${sig(r.m, n)} g : ${rho} = ${s.fase === 'g' ? `${sig(r.V, n)} L` : `${sig(r.V * 1000, n)} mL`}`,
    'm>n': () => `n = m : M = ${sig(r.m, n)} g : ${Mt} = ${sig(r.n, n)} mol`,
    'n>m': () => `m = n × M = ${sig(r.n, n)} mol × ${Mt} = ${sig(r.m, n)} g`,
    'n>N': () => `N = n × Nₐ = ${sig(r.n, n)} mol × 6,02·10²³ mol⁻¹ = ${sig(r.N, n)} ${M.deeltjeNaam(s)}`,
    'N>n': () => `n = N : Nₐ = ${sig(r.N, n)} : 6,02·10²³ mol⁻¹ = ${sig(r.n, n)} mol`,
    'n>c': () => `[${s.f}] = n : V(oplossing) = ${sig(r.n, n)} mol : ${sig(vopl, 4)} L = ${sig(r.c, n)} mol L⁻¹`,
    'c>n': () => `n = [${s.f}] × V(oplossing) = ${sig(r.c, n)} mol L⁻¹ × ${sig(vopl, 4)} L = ${sig(r.n, n)} mol`,
  };
  for (let i = 0; i + 1 < pad.length; i++) stappen.push(zin[pad[i] + '>' + pad[i + 1]]());
  if (V.doel === 'N' && !s.atomair) stappen.push(`Elk${s.zout ? 'e formule-eenheid' : ' molecuul'} ${s.f} bestaat uit ${M.atomenPer(s)} atomen: ${sig(r.atomen, n)} atomen.`);
  uitw.innerHTML = stappen.map(t => `<li>${esc(t)}</li>`).join('') + `<li>Afronden: de gegeven waarde heeft ${sf} significant${sf === 1 ? ' cijfer' : 'e cijfers'}${n < sf ? ` (Nₐ en ρ hebben er minder: ${n})` : ''}.</li>`;
  const waarden = {V: fmtV(r.V, n), m: `${sig(r.m, n)} g`, n: `${sig(r.n, n)} mol`, N: sig(r.N, n), c: r.c != null ? `${sig(r.c, n)} M` : ''};
  const toon = {}; pad.forEach(k => toon[k] = waarden[k]);
  toonSchema({pad, waarden: toon, stof: naam(s), notities: [`M = ${Mt}`, `ρ = ${rho}`]});
  caption(naam(s), `Van ${WAT[V.wat]} naar ${WAT[V.doel]}: ${pad.length - 1} stap${pad.length > 2 ? 'pen' : ''}.`);
}
function vrijReactie() {
  const r = M.reactie(V.reactie) || M.REACTIES[0]; V.reactie = r.id;
  if (!M.alleStoffen(r).some(x => x[1] === V.gegeven)) V.gegeven = r.links[0][1];
  const twee = r.links.length === 2;
  $('#vrijin').innerHTML = `<div class="vrijform">
    <div><label for="vrea">Reactie</label><select id="vrea">${opt(M.REACTIES.map(x => [x.id, `${x.naam}: ${T.vergelijking(x)}`]), r.id)}</select></div>
    <div class="rij"><div><label for="vgeg">Gegeven stof</label><select id="vgeg">${opt(M.alleStoffen(r).map(([, id]) => [id, naam(M.stof(id))]), V.gegeven)}</select></div>
      <div><label for="vmas">Massa</label><input id="vmas" inputmode="decimal" autocomplete="off" value="${esc(V.massa)}"></div></div>
    <div><label for="vme">Eenheid</label><select id="vme">${opt([['g', 'g'], ['kg', 'kg']], V.meenheid)}</select></div>
    ${twee ? `<label class="vink"><input type="checkbox" id="vtwee" ${V.tweede ? 'checked' : ''}> Ik weet ook de massa van ${M.stof(r.links[1][1]).f} (overmaat of ondermaat)</label>
    ${V.tweede ? `<div><label for="vmas2">Massa ${M.stof(r.links[1][1]).f} (zelfde eenheid)</label><input id="vmas2" inputmode="decimal" autocomplete="off" value="${esc(V.massa2)}"></div>` : ''}` : ''}
  </div>`;
  const lees2 = e => {
    const oud = V.reactie; V.reactie = $('#vrea').value; V.gegeven = $('#vgeg').value; V.massa = $('#vmas').value; V.meenheid = $('#vme').value;
    if ($('#vtwee')) V.tweede = $('#vtwee').checked; if ($('#vmas2')) V.massa2 = $('#vmas2').value;
    if (V.tweede) V.gegeven = M.reactie(V.reactie).links[0][1];
    bewaar('vrij', V); if (oud !== V.reactie || e.target.id === 'vtwee' || e.target.id === 'vgeg') vrijReactie(); else rekenReactie();
  };
  $('#vrijin').querySelectorAll('select,input').forEach(e => e.addEventListener(e.tagName === 'INPUT' && e.type !== 'checkbox' ? 'input' : 'change', lees2));
  rekenReactie();
}
function rekenReactie() {
  const r = M.reactie(V.reactie), f = V.meenheid === 'kg' ? 1000 : 1, w = M.leesGetal(V.massa), sf = Math.min(M.sigCijfers(V.massa), 4), uitw = $('#uitw'), fb = $('#vfb'), e = V.meenheid;
  if (!(w > 0)) { uitw.innerHTML = ''; fb.className = 'fb hint'; fb.textContent = 'Vul een positieve massa in.'; toonReactie({r}); return; }
  fb.className = 'fb'; fb.textContent = '';
  const st = [`<b>Stap 1.</b> De reactievergelijking: ${esc(T.vergelijking(r))}`];
  if (V.tweede && r.links.length === 2) {
    const w2 = M.leesGetal(V.massa2); if (!(w2 > 0)) { uitw.innerHTML = st.join(''); fb.className = 'fb hint'; fb.textContent = 'Vul ook de tweede massa in.'; toonReactie({r}); return; }
    const n2 = Math.min(sf, M.sigCijfers(V.massa2)), o = M.overmaat(r, w * f, w2 * f), [[ca, a], [cb, b]] = r.links, na = w * f / M.molmassa(M.stof(a)), nb = w2 * f / M.molmassa(M.stof(b));
    st.push(`<b>Stap 2.</b> n(${M.stof(a).f}) = ${sig(w * f, n2)} g : ${mm(M.stof(a))} g mol⁻¹ = ${sig(na, n2)} mol; n(${M.stof(b).f}) = ${sig(nb, n2)} mol.`);
    st.push(`<b>Stap 3.</b> Molverhouding ${M.stof(a).f} : ${M.stof(b).f} = ${ca} : ${cb}. Voor ${sig(na, n2)} mol ${M.stof(a).f} is ${sig(na * cb / ca, n2)} mol ${M.stof(b).f} nodig. ${M.stof(o.beperkend).f} is beperkend (ondermaat); ${M.stof(o.over).f} is in overmaat.`);
    st.push(`<b>Stap 4.</b> Over: ${sig(o.nOver, n2)} mol ${M.stof(o.over).f} = ${sig(o.mOver / f, n2)} ${e}. Ontstaat: ${o.producten.map(p => `${sig(p.m / f, n2)} ${e} ${M.stof(p.id).f}`).join(', ')}.`);
    st.push(`<b>Stap 5.</b> Afronden op ${n2} significante cijfers.`);
    const n = {}, over = {}; r.links.forEach(([c, id]) => n[id] = o.x * c); over[o.over] = o.nOver; o.producten.forEach(p => n[p.id] = p.n);
    toonReactie({r, n, over}); caption(r.naam, `${M.stof(o.beperkend).f} raakt op. Het gestreepte deel van ${M.stof(o.over).f} blijft over.`);
  } else {
    const uit = M.doorrekenen(r, V.gegeven, w * f), g = uit.find(x => x.id === V.gegeven), sg = M.stof(V.gegeven);
    st.push(`<b>Stap 2.</b> n(${sg.f}) = ${sig(w * f, sf)} g : ${mm(sg)} g mol⁻¹ = ${sig(g.n, sf)} mol.`);
    st.push(`<b>Stap 3.</b> Met de molverhouding: ${uit.filter(x => x.id !== V.gegeven).map(x => `n(${M.stof(x.id).f}) = ${x.c}/${g.c} × ${sig(g.n, sf)} = ${sig(x.n, sf)} mol`).join('; ')}.`);
    st.push(`<b>Stap 4.</b> Massa: ${uit.filter(x => x.id !== V.gegeven).map(x => `${sig(x.m / f, sf)} ${e} ${M.stof(x.id).f}`).join(', ')}.`);
    const links = uit.filter(x => r.links.some(l => l[1] === x.id)).reduce((t, x) => t + x.m, 0), rechts = uit.filter(x => r.rechts.some(l => l[1] === x.id)).reduce((t, x) => t + x.m, 0);
    st.push(`<b>Stap 5.</b> Afronden op ${sf} significante cijfers. Controle met behoud van massa: links ${sig(links / f, sf)} ${e}, rechts ${sig(rechts / f, sf)} ${e}.`);
    const n = {}; uit.forEach(x => n[x.id] = x.n);
    toonReactie({r, n, gegeven: V.gegeven}); caption(r.naam, 'De staven zijn de chemische hoeveelheden. Ze staan in dezelfde verhouding als de coëfficiënten.');
  }
  uitw.innerHTML = st.map(t => `<li>${t}</li>`).join('');
}

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'cv-mol', t: 'De mol', schema: {pad: ['n', 'N'], waarden: {n: '1,00 mol', N: '6,02·10²³'}}, p: 'Atomen en moleculen zijn zo klein dat je ze niet kunt tellen. Daarom tel je in <b>mol</b>. De <b>chemische hoeveelheid n</b> is het aantal deeltjes, uitgedrukt in mol. 1,00 mol is 6,02·10²³ deeltjes: het <b>getal van Avogadro</b> Nₐ. Een mol zegt niets over de massa, alleen over het aantal.'},
  {id: 'cv-molmassa', t: 'Molaire massa', schema: {pad: ['m', 'n'], waarden: {m: '16,04 g', n: '1,000 mol'}, stof: 'methaan (CH₄)'}, p: 'De <b>molaire massa M</b> is de massa van 1 mol deeltjes, in g mol⁻¹. Je telt de atoommassa’s op. Methaan, CH₄: 12,01 + 4 × 1,008 = 16,04 g mol⁻¹. Het getal is hetzelfde als de molecuulmassa in u.'},
  {id: 'cv-massa-mol', t: 'Van massa naar mol', schema: {pad: ['m', 'n'], waarden: {m: '10,0 g', n: '0,623 mol'}, stof: 'methaan (CH₄)'}, p: 'n = m : M. Hoeveel mol is 10,0 g methaan? n = 10,0 g : 16,04 g mol⁻¹ = 0,623 mol. Andersom: m = n × M. Schrijf steeds de eenheid erbij; dan zie je of je deelt of vermenigvuldigt.'},
  {id: 'cv-deeltjes', t: 'Aantal deeltjes', schema: {pad: ['n', 'N'], waarden: {n: '4,0 mol', N: '2,4·10²⁴'}, stof: 'broom (Br₂)'}, p: 'N = n × Nₐ. In 4,0 mol broom zitten 4,0 × 6,02·10²³ = 2,4·10²⁴ Br₂-moleculen. Elk molecuul heeft twee atomen: 4,8·10²⁴ broomatomen. Let goed op of er naar moleculen of naar atomen wordt gevraagd.'},
  {id: 'cv-dichtheid', t: 'Dichtheid', schema: {pad: ['n', 'm', 'V'], waarden: {n: '2,0 mol', m: '92 g', V: '1,2·10² mL'}, stof: 'ethanol (C₂H₆O)'}, p: 'Bij vloeistoffen en gassen ken je vaak het volume. Met de <b>dichtheid</b> ρ = m : V reken je volume om naar massa. 2,0 mol ethanol: m = 2,0 × 46,07 = 92 g. ρ = 0,80 g mL⁻¹, dus V = 92 : 0,80 = 1,2·10² mL. Zo ontstaat het <b>rekenschema</b>: volume ⇄ massa ⇄ mol ⇄ deeltjes.'},
  {id: 'cv-significant', t: 'Significante cijfers', p: 'Een meetwaarde is zo nauwkeurig als het meetinstrument. Het aantal <b>significante cijfers</b> tel je vanaf het eerste cijfer dat geen 0 is; nullen aan het eind tellen mee. 0,002 30 m heeft er drie. 50,0 mL (maatcilinder) heeft er drie, 50,00 mL (pipet) vier. Een telwaarde, zoals 3 metingen of 2 atomen in een molecuul, telt niet mee.', geen: 'Bij deze stap hoort geen schema.'},
  {id: 'cv-afronden', t: 'Afronden en notatie', p: 'Vermenigvuldigen en delen: rond af op het kleinste aantal significante cijfers van de meetwaarden. Optellen en aftrekken: rond af op het kleinste aantal decimalen. Rond alleen het eindantwoord af, niet de tussenantwoorden. Kan het niet zonder twijfel, gebruik dan de <b>wetenschappelijke notatie</b>: 115 mL met twee cijfers is 1,2·10² mL.', geen: 'Bij deze stap hoort geen schema.'},
  {id: 'cv-gehaltes', t: 'Gehaltes', p: 'Het gehalte zegt hoeveel van een stof in een mengsel zit. Massapercentage = m(stof) : m(mengsel) × 100 %. Volumepercentage: hetzelfde met volumes. Bij kleine gehaltes: massa-ppm (× 10⁶) en massa-ppb (× 10⁹). Gebruik voor de stof en het mengsel dezelfde eenheid. 1 mg per kg is 1 ppm.', geen: 'Bij deze stap hoort geen schema.'},
  {id: 'cv-molariteit', t: 'Molariteit', schema: {pad: ['m', 'n', 'c'], waarden: {m: '23,5 g', n: '0,391 mol', c: '0,783 M'}, stof: 'azijnzuur (C₂H₄O₂) in 500 mL'}, p: 'De <b>molariteit</b> is het aantal mol per liter oplossing: [A] = n : V. Eenheid mol L⁻¹, ook geschreven als M. 23,5 g azijnzuur in 500 mL: n = 23,5 : 60,05 = 0,391 mol; [A] = 0,391 : 0,500 = 0,783 M. Het rekenschema krijgt zo een vierde stap.'},
  {id: 'cv-behoud', t: 'Behoud van massa', reactie: {id: 'elektrolyse', gegeven: 'h2o', m: 53.4}, p: 'Bij een reactie gaan geen atomen verloren. De massa van de beginstoffen is dus gelijk aan de massa van de reactieproducten: de <b>wet van behoud van massa</b>. Uit 53,4 g water ontstaat 5,98 g waterstof, dus 53,4 − 5,98 = 47,4 g zuurstof.'},
  {id: 'cv-molverhouding', t: 'Molverhouding', reactie: {id: 'glucose', gegeven: 'glucose', m: 180}, p: 'De coëfficiënten in de reactievergelijking geven de <b>molverhouding</b>. Bij de verbranding van glucose is die 1 : 6 : 6 : 6. Verbrand je 2 mol glucose, dan is 12 mol zuurstof nodig en ontstaan 12 mol CO₂ en 12 mol water. Voor massa’s reken je eerst om naar mol.'},
  {id: 'cv-stappenplan', t: 'Het stappenplan', reactie: {id: 'octaan', gegeven: 'octaan', m: 1000}, p: '1. Geef de kloppende reactievergelijking. 2. Reken de gegeven stof om naar mol. 3. Reken met de molverhouding de gevraagde stof in mol uit. 4. Reken om naar de gevraagde grootheid. 5. Rond af. Voorbeeld: 1,00 kg octaan is 8,75 mol; nodig is 25/2 × 8,75 = 109 mol O₂ = 3,50 kg.'},
  {id: 'cv-overmaat', t: 'Overmaat en ondermaat', reactie: {id: 'nh3', overmaat: [100000, 50000]}, p: 'Vaak doe je van één stof meer dan nodig. Die stof is in <b>overmaat</b>; een deel blijft over. De andere stof is in <b>ondermaat</b> en bepaalt hoeveel product ontstaat. 100,0 kg N₂ en 50,0 kg H₂: N₂ is 3,57·10³ mol en heeft 1,07·10⁴ mol H₂ nodig. Er is 2,48·10⁴ mol H₂: waterstof is in overmaat.'},
  {id: 'cv-gaswet', t: 'De ideale gaswet', hbo: true, p: 'Voor een gas geldt pV = nRT, met p in Pa, V in m³, n in mol, T in K en R = 8,314 J mol⁻¹ K⁻¹. Bij 298 K en 1,013·10⁵ Pa neemt 1 mol gas 24,5 L in: het <b>molair volume</b>. De dichtheid van een gas hangt dus sterk af van druk en temperatuur.', geen: 'Bij deze stap hoort geen schema.'},
  {id: 'cv-verdunnen', t: 'Verdunnen', p: 'Bij verdunnen blijft de chemische hoeveelheid van de opgeloste stof gelijk: c₁ × V₁ = c₂ × V₂. 10,0 mL van 2,00 M aanvullen tot 250,0 mL geeft 2,00 × 10,0 : 250,0 = 0,0800 M.', geen: 'Bij deze stap hoort geen schema.'},
  {id: 'cv-rendement', t: 'Rendement', reactie: {id: 'kalk', gegeven: 'caco3', m: 100}, p: 'In de praktijk ontstaat minder product dan je uitrekent. Het <b>rendement</b> = werkelijke opbrengst : theoretische opbrengst × 100 %. Uit 100 g CaCO₃ ontstaat theoretisch 56,0 g CaO. Haal je er 50,4 g uit, dan is het rendement 90,0 %.'},
];
const walk = () => WALK.filter(x => !x.hbo || NIV === 'hbo');
let W = 0;
function gaStap(i) {
  W = i; const w = walk()[W];
  if (w.schema) toonSchema({...w.schema, stof: w.schema.stof});
  else if (w.reactie) {
    const r = M.reactie(w.reactie.id);
    if (w.reactie.overmaat) { const o = M.overmaat(r, ...w.reactie.overmaat), n = {}, over = {}; r.links.forEach(([c, id]) => n[id] = o.x * c); over[o.over] = o.nOver; o.producten.forEach(p => n[p.id] = p.n); toonReactie({r, n, over}); }
    else { const n = {}; M.doorrekenen(r, w.reactie.gegeven, w.reactie.m).forEach(x => n[x.id] = x.n); toonReactie({r, n, gegeven: w.reactie.gegeven}); }
  } else geenBeeld(w.geen || '');
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.hbo || n === 'hbo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Het rekenschema</h2>
    <ul><li>volume → massa: × ρ; massa → mol: : M; mol → deeltjes: × Nₐ</li><li>mol → molariteit: : V(oplossing)</li><li>terug: de omgekeerde bewerking</li></ul>
    <p class="small">Werk altijd met eenheden. Klopt de eenheid van je antwoord, dan heb je meestal goed gerekend.</p></section>`;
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
  {id: 1, title: 'Molaire massa', ex: 'M = som van de atoommassa’s', desc: 'Bereken de molaire massa uit de formule.', soort: ['molmassa']},
  {id: 2, title: 'Massa en mol', ex: 'n = m : M', desc: 'Reken massa om naar chemische hoeveelheid en terug.', soort: ['massamol']},
  {id: 3, title: 'Mol en deeltjes', ex: 'N = n × Nₐ', desc: 'Moleculen of atomen tellen met het getal van Avogadro.', soort: ['deeltjes']},
  {id: 4, title: 'Dichtheid', ex: 'volume ⇄ massa ⇄ mol', desc: 'Gebruik de dichtheid om een volume om te rekenen.', soort: ['dichtheid']},
  {id: 5, title: 'Significante cijfers', ex: 'tellen en afronden', desc: 'Tel significante cijfers en rond een uitkomst goed af.', soort: ['sig']},
  {id: 6, title: 'Gehaltes', ex: 'massa%, volume%, ppm, ppb', desc: 'Bereken het gehalte van een stof in een mengsel.', soort: ['gehalte']},
  {id: 7, title: 'Molariteit', ex: '[A] = n : V', desc: 'Concentratie in mol per liter.', soort: ['molariteit']},
  {id: 8, title: 'Rekenen aan reacties', ex: 'het stappenplan', desc: 'Van de massa van de ene stof naar de massa van de andere.', soort: ['reactie']},
  {id: 9, title: 'Overmaat en ondermaat', ex: 'welke stof raakt op?', desc: 'Bepaal welke stof beperkend is en hoeveel er overblijft.', soort: ['overmaat']},
  {id: 12, title: 'Verdunnen', ex: 'c₁V₁ = c₂V₂', desc: 'De concentratie na verdunnen.', soort: ['verdunnen']},
  {id: 13, title: 'Rendement', ex: 'werkelijk : theoretisch', desc: 'Bereken het rendement van een reactie.', soort: ['rendement']},
  {id: 10, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['massamol', 'deeltjes', 'dichtheid', 'sig', 'gehalte', 'molariteit', 'reactie', 'overmaat', 'verdunnen', 'rendement']},
  {id: 11, title: 'Ideale gaswet', ex: 'pV = nRT', desc: 'Volume of chemische hoeveelheid van een gas.', soort: ['gaswet'], hbo: true},
  {id: 14, title: 'Alles door elkaar (hbo/wo)', ex: 'hbo/wo', desc: 'Vragen van alle onderdelen.', soort: ['dichtheid', 'molariteit', 'reactie', 'overmaat', 'gaswet', 'verdunnen', 'rendement'], hbo: true},
];
const levels = () => LEVELS.filter(l => !l.hbo || NIV === 'hbo');
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const GEN = {molmassa: M.genMolmassa, massamol: M.genMassaMol, deeltjes: M.genDeeltjes, dichtheid: M.genDichtheid, sig: M.genSig, gehalte: M.genGehalte, molariteit: M.genMolariteit, reactie: M.genReactie, overmaat: M.genOvermaat, gaswet: M.genGaswet, verdunnen: M.genVerdunnen, rendement: M.genRendement};

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map((l, k) => { const p = PROG[l.id] || {}; return `${l.hbo && !L[k - 1].hbo ? '<li class="groep">Verder voor hbo/wo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : k + 1}</span>
      <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: []}; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let g, n = 0, sl;
  do { g = GEN[L.soort[Math.floor(Math.random() * L.soort.length)]](); sl = JSON.stringify([g.soort, g.s?.id, g.r?.id, g.gegeven, g.gevraagd, g.type, g.richting, g.w]); n++; } while (n < 8 && R.gehad.includes(sl));
  R.gehad.push(sl);
  Q = bouwVraag(g); Q.g = g; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  Q.beeld ? Q.beeld(false) : geenBeeld('Bij deze vraag hoort geen schema.');
  caption(g.label[0].toUpperCase() + g.label.slice(1), Q.cap || 'Schrijf de eenheden erbij en rond pas aan het eind af.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, ...extra});
const geg = lijst => `<div class="gegeven">${lijst.map(t => `<span>${t}</span>`).join('')}</div>`;
const NAT = 'Nₐ = 6,02·10²³ mol⁻¹';
function bouwVraag(g) {
  switch (g.soort) {
    case 'molmassa': {
      const s = g.s, delen = Object.entries(s.el);
      return {prompt: `<div class="ask">Bereken de molaire massa in g mol⁻¹.</div><div class="mid">${naam(s)}</div>${geg(delen.map(([e]) => `${e}: ${am(e)} u`))}`,
        resTekst: `M(${s.f}) = ${mm(s)} g mol⁻¹`,
        beeld: na => toonSchema({pad: ['m', 'n'], stof: naam(s), notities: [na ? `M = ${mm(s)} g mol⁻¹` : 'M = ? g mol⁻¹']}),
        stappen: [getal(`Hoeveel atomen ${delen[0][0]} zitten er in ${s.f}?`, 'Kijk naar het kleine getal achter het symbool. Geen getal betekent 1.', 'full', delen[0][1], {marge: 0, exact: true}),
          getal('Molaire massa', `Tel de atoommassa’s op: ${delen.map(([e, n]) => `${n} × ${e}`).join(' + ')}.`, 'altijd', g.antwoord, {eenheid: 'g mol⁻¹', marge: .002,
            fout: v => Math.abs(v - delen.reduce((t, [e]) => t + M.AM[e], 0)) < .05 ? 'Vermenigvuldig elke atoommassa met het aantal atomen.' : '', antwoord: `${delen.map(([e, n]) => `${n} × ${am(e)}`).join(' + ')} = ${mm(s)} g mol⁻¹.`})]};
    }
    case 'massamol': {
      const s = g.s, Mt = `${mm(s)} g mol⁻¹`, heen = g.richting === 'm→n';
      return {prompt: `<div class="ask">${heen ? `Hoeveel mol is ${g.m.t} g ${s.naam}?` : `Hoeveel gram is ${g.n.t} mol ${s.naam}?`}</div><div class="mid">${s.f}</div>${geg([`M(${s.f}) = ${Mt}`])}`,
        resTekst: heen ? `${g.m.t} g ${s.f} = ${sig(g.antwoord, g.sf)} mol` : `${g.n.t} mol ${s.f} = ${sig(g.antwoord, g.sf)} g`,
        beeld: na => toonSchema({pad: heen ? ['m', 'n'] : ['n', 'm'], stof: naam(s), waarden: heen ? {m: `${g.m.t} g`, n: na ? `${sig(g.antwoord, g.sf)} mol` : undefined} : {n: `${g.n.t} mol`, m: na ? `${sig(g.antwoord, g.sf)} g` : undefined}, notities: [`M = ${Mt}`]}),
        stappen: [keuze('Welke bewerking hoort erbij?', 'Kijk naar de eenheden: g en g mol⁻¹. Wat moet je doen om mol over te houden?', 'full', ['vermenigvuldigen met M', 'delen door M'], heen ? 1 : 0, ['Dan krijg je g² mol⁻¹. Dat is geen mol.', 'Dan krijg je mol² g⁻¹… Kijk nog eens naar de eenheden.']),
          getal(heen ? 'Chemische hoeveelheid' : 'Massa', heen ? 'n = m : M' : 'm = n × M', 'altijd', g.antwoord, {eenheid: heen ? 'mol' : 'g', sf: g.sf, fout: v => M.isGoed(v, heen ? g.m.v * M.molmassa(s) : g.n.v / M.molmassa(s), .01) ? 'Je hebt de omgekeerde bewerking gedaan.' : '',
            antwoord: heen ? `n = ${g.m.t} : ${mm(s)} = ${sig(g.antwoord, g.sf)} mol.` : `m = ${g.n.t} × ${mm(s)} = ${sig(g.antwoord, g.sf)} g.`})]};
    }
    case 'deeltjes': {
      const s = g.s, atomen = g.richting === 'atomen', terug = g.richting === 'N→n', dn = M.deeltjeNaam(s);
      const vraag = terug ? `Hoeveel mol is ${g.N.t} ${dn} ${s.naam}?` : atomen ? `Hoeveel ${g.element}-atomen zitten er in ${g.n.t} mol ${s.naam}?` : `Hoeveel ${dn} zitten er in ${g.n.t} mol ${s.naam}?`;
      const st = [];
      if (atomen) st.push(getal(`Aantal ${s.f}-${dn}`, 'N = n × Nₐ', 'medium', g.n.v * M.NA, {eenheid: dn}), getal(`Aantal ${g.element}-atomen`, `Elk${s.zout ? 'e formule-eenheid' : ' molecuul'} ${s.f} heeft ${g.per} ${g.element}-atom${g.per > 1 ? 'en' : ''}.`, 'altijd', g.antwoord, {eenheid: 'atomen', sf: g.sf, fout: v => M.isGoed(v, g.n.v * M.NA) && g.per > 1 ? `Vermenigvuldig nog met ${g.per}: elk molecuul heeft ${g.per} ${g.element}-atomen.` : '', antwoord: `${g.n.t} × 6,02·10²³ × ${g.per} = ${sig(g.antwoord, g.sf)} atomen.`}));
      else st.push(getal(terug ? 'Chemische hoeveelheid' : `Aantal ${dn}`, terug ? 'n = N : Nₐ' : 'N = n × Nₐ', 'altijd', g.antwoord, {eenheid: terug ? 'mol' : dn, sf: g.sf, antwoord: terug ? `n = ${g.N.t} : 6,02·10²³ = ${sig(g.antwoord, g.sf)} mol.` : `N = ${g.n.t} × 6,02·10²³ = ${sig(g.antwoord, g.sf)}.`}));
      return {prompt: `<div class="ask">${vraag}</div><div class="mid">${s.f}</div>${geg([NAT])}`, resTekst: `${vraag.replace('?', '')}: ${sig(g.antwoord, g.sf)}`,
        beeld: na => toonSchema({pad: terug ? ['N', 'n'] : ['n', 'N'], stof: naam(s), waarden: terug ? {N: g.N.t, n: na ? `${sig(g.antwoord, g.sf)} mol` : undefined} : {n: `${g.n.t} mol`, N: na ? sig(atomen ? g.n.v * M.NA : g.antwoord, g.sf) : undefined}}), stappen: st};
    }
    case 'dichtheid': {
      const s = g.s, heen = g.richting === 'V→n', rho = M.rhoTekst(s), Mt = `${mm(s)} g mol⁻¹`;
      return {prompt: `<div class="ask">${heen ? `Hoeveel mol is ${g.V.t} ${g.eenheid} ${s.naam}?` : `Hoeveel ${g.eenheid} is ${g.n.t} mol ${s.naam}?`}</div><div class="mid">${s.f} (${M.fase(s)})</div>${geg([`ρ = ${rho}`, `M = ${Mt}`])}`,
        resTekst: heen ? `${g.V.t} ${g.eenheid} ${s.f} = ${sig(g.antwoord, g.sf)} mol` : `${g.n.t} mol ${s.f} = ${sig(g.antwoord, g.sf)} ${g.eenheid}`,
        beeld: na => toonSchema({pad: heen ? ['V', 'm', 'n'] : ['n', 'm', 'V'], stof: naam(s), waarden: heen ? {V: `${g.V.t} ${g.eenheid}`, m: na ? `${sig(g.m, g.sf)} g` : undefined, n: na ? `${sig(g.antwoord, g.sf)} mol` : undefined} : {n: `${g.n.t} mol`, m: na ? `${sig(g.m, g.sf)} g` : undefined, V: na ? `${sig(g.antwoord, g.sf)} ${g.eenheid}` : undefined}, notities: [`ρ = ${rho}`, `M = ${Mt}`]}),
        stappen: [getal('Massa', heen ? `m = ρ × V. Let op: ρ staat in g per ${g.eenheid}.` : 'm = n × M', 'medium', g.m, {eenheid: 'g'}),
          getal(heen ? 'Chemische hoeveelheid' : 'Volume', heen ? 'n = m : M' : `V = m : ρ (in ${g.eenheid})`, 'altijd', g.antwoord, {eenheid: heen ? 'mol' : g.eenheid, sf: g.sf,
            antwoord: heen ? `m = ${sig(g.rhoPer, M.rhoSf(s))} × ${g.V.t} = ${sig(g.m, g.sf + 1)} g; n = ${sig(g.m, g.sf + 1)} : ${mm(s)} = ${sig(g.antwoord, g.sf)} mol.` : `m = ${g.n.t} × ${mm(s)} = ${sig(g.m, g.sf + 1)} g; V = ${sig(g.m, g.sf + 1)} : ${sig(g.rhoPer, M.rhoSf(s))} = ${sig(g.antwoord, g.sf)} ${g.eenheid}.`})]};
    }
    case 'sig': {
      if (g.type === 'tel') return {prompt: `<div class="ask">Hoeveel significante cijfers heeft deze meetwaarde?</div><div class="mid">${g.w}</div>`, resTekst: `${g.w}: ${g.antwoord} significante cijfers`,
        stappen: [getal('Aantal significante cijfers', 'Begin te tellen bij het eerste cijfer dat geen 0 is. Nullen aan het eind tellen mee. Bij de wetenschappelijke notatie tel je alleen de cijfers vóór ·10.', 'altijd', g.antwoord, {marge: 0, exact: true, antwoord: ''})]};
      if (g.type === 'keer') return {prompt: `<div class="ask">Reken uit en rond af op het juiste aantal significante cijfers.</div><div class="mid">${g.a.t} ${g.deel ? ':' : '×'} ${g.b.t}</div>`, resTekst: `${g.a.t} ${g.deel ? ':' : '×'} ${g.b.t} = ${g.antwoord}`,
        stappen: [getal('Op hoeveel significante cijfers rond je af?', 'Bij vermenigvuldigen en delen: het kleinste aantal significante cijfers van de meetwaarden.', 'full', g.sf, {marge: 0, exact: true}),
          getal('Uitkomst', `${g.deel ? 'Deel' : 'Vermenigvuldig'} en rond af op ${g.sf} significante cijfers.`, 'altijd', g.waarde, {sf: g.sf, streng: true, marge: 0, antwoord: `${M.sig(g.x, 6)} → ${g.antwoord}.`})]};
      return {prompt: `<div class="ask">Tel op en rond af op het juiste aantal decimalen.</div><div class="mid">${g.a} + ${g.b}</div>`, resTekst: `${g.a} + ${g.b} = ${g.antwoord}`,
        stappen: [getal('Op hoeveel decimalen rond je af?', 'Bij optellen en aftrekken: het kleinste aantal decimalen (cijfers achter de komma).', 'full', g.d, {marge: 0, exact: true}),
          getal('Uitkomst', `Tel op en rond af op ${g.d} decimal${g.d === 1 ? 'e' : 'en'}.`, 'altijd', g.waarde, {decimalen: g.d, marge: 0, antwoord: `${String(g.x.toFixed(4)).replace('.', ',')} → ${g.antwoord}.`})]};
    }
    case 'gehalte': {
      const t = g.type;
      const P = {
        'massa%': [`Bereken het massapercentage.`, [`m(stof) = ${g.mStof?.t} g`, `m(mengsel) = ${g.mMeng?.t} g`], '%', 'massa% = m(stof) : m(mengsel) × 100 %'],
        'volume%': [`Bereken het volumepercentage.`, [`V(stof) = ${g.vStof?.t} mL`, `V(mengsel) = ${g.vMeng?.t} mL`], '%', 'volume% = V(stof) : V(mengsel) × 100 %'],
        'ppm': [`Bereken het gehalte in massa-ppm.`, [`m(stof) = ${g.mStof?.t} mg`, `m(mengsel) = ${g.mMeng?.t} kg`], 'ppm', 'Reken eerst beide massa’s om naar dezelfde eenheid. massa-ppm = m(stof) : m(mengsel) × 10⁶'],
        'ppb': [`Bereken het gehalte in massa-ppb.`, [`m(stof) = ${g.mStof?.t} µg`, `m(mengsel) = ${g.mMeng?.t} kg`], 'ppb', 'Reken eerst beide massa’s om naar dezelfde eenheid. massa-ppb = m(stof) : m(mengsel) × 10⁹'],
        'terug': [`Hoeveel gram ethanol zit er in ${g.V?.t} mL bier met ${g.perc?.t} volume% ethanol?`, [`ρ(ethanol) = 0,80 g mL⁻¹`], 'g', 'Bereken eerst het volume ethanol, dan met de dichtheid de massa.'],
      }[t];
      const st = [];
      if (t === 'ppm' || t === 'ppb') st.push(getal(`Massa van de stof in kg`, t === 'ppm' ? '1 mg = 10⁻⁶ kg' : '1 µg = 10⁻⁹ kg', 'full', g.mStof.v * (t === 'ppm' ? 1e-6 : 1e-9), {eenheid: 'kg'}));
      if (t === 'terug') st.push(getal('Volume ethanol', 'V(ethanol) = volume% : 100 × V(bier)', 'medium', g.vStof, {eenheid: 'mL'}));
      st.push(getal('Gehalte', P[3], 'altijd', g.antwoord, {eenheid: P[2], sf: g.sf, fout: v => (t === 'ppm' && M.isGoed(v, g.antwoord * 1e6)) || (t === 'ppb' && M.isGoed(v, g.antwoord * 1e9)) ? 'Reken eerst de massa’s om naar dezelfde eenheid.' : M.isGoed(v, g.antwoord / 100) ? 'Vergeet niet × 100 %.' : '', antwoord: `${sig(g.antwoord, g.sf)} ${P[2]}.`}));
      return {prompt: `<div class="ask">${P[0]}</div>${geg(P[1])}`, resTekst: `${P[0].replace('?', '')}: ${sig(g.antwoord, g.sf)} ${P[2]}`, stappen: st};
    }
    case 'molariteit': {
      const s = g.s, heen = g.richting === 'm→c', Mt = `${mm(s)} g mol⁻¹`, VL = sig(g.V.v / 1000, 4);
      return {prompt: `<div class="ask">${heen ? `${g.m.t} g ${s.naam} wordt opgelost tot ${g.V.t} mL oplossing. Bereken [${s.f}].` : `Hoeveel gram ${s.naam} heb je nodig voor ${g.V.t} mL van een ${g.c.t} M oplossing?`}</div><div class="mid">${s.f}</div>${geg([`M = ${Mt}`])}`,
        resTekst: heen ? `[${s.f}] = ${sig(g.antwoord, g.sf)} M` : `${sig(g.antwoord, g.sf)} g ${s.f}`,
        beeld: na => toonSchema({pad: heen ? ['m', 'n', 'c'] : ['c', 'n', 'm'], stof: `${naam(s)} in ${g.V.t} mL`, waarden: heen ? {m: `${g.m.t} g`, n: na ? `${sig(g.m.v / M.molmassa(s), 4)} mol` : undefined, c: na ? `${sig(g.antwoord, g.sf)} M` : undefined} : {c: `${g.c.t} M`, n: na ? `${sig(g.c.v * g.V.v / 1000, 4)} mol` : undefined, m: na ? `${sig(g.antwoord, g.sf)} g` : undefined}, notities: [`M = ${Mt}`, `V(oplossing) = ${VL} L`]}),
        stappen: [getal('Chemische hoeveelheid', heen ? 'n = m : M' : 'n = [A] × V, met V in liter', 'medium', heen ? g.m.v / M.molmassa(s) : g.c.v * g.V.v / 1000, {eenheid: 'mol'}),
          getal(heen ? 'Molariteit' : 'Massa', heen ? '[A] = n : V, met V in liter' : 'm = n × M', 'altijd', g.antwoord, {eenheid: heen ? 'mol L⁻¹' : 'g', sf: g.sf, fout: v => heen && M.isGoed(v, g.antwoord / 1000) ? 'Reken het volume om naar liter.' : !heen && M.isGoed(v, g.antwoord * 1000) ? 'Reken het volume om naar liter.' : '', antwoord: `${sig(g.antwoord, g.sf)} ${heen ? 'M' : 'g'}.`})]};
    }
    case 'reactie': {
      const r = g.r, sG = M.stof(g.gegeven), sV = M.stof(g.gevraagd), cG = M.coef(r, g.gegeven), cV = M.coef(r, g.gevraagd);
      return {prompt: `<div class="ask">${g.m.t} g ${sG.naam} ${r.links.some(x => x[1] === g.gegeven) ? 'reageert' : 'ontstaat'}. Hoeveel gram ${sV.naam} ${r.links.some(x => x[1] === g.gevraagd) ? 'reageert er' : 'ontstaat er'}?</div><div class="mid">${T.vergelijking(r)}</div>${geg([`M(${sG.f}) = ${mm(sG)} g mol⁻¹`, `M(${sV.f}) = ${mm(sV)} g mol⁻¹`])}`,
        resTekst: `${g.m.t} g ${sG.f} → ${sig(g.antwoord, g.sf)} g ${sV.f}`,
        beeld: na => { const n = {}; if (na) M.doorrekenen(r, g.gegeven, g.m.v).forEach(x => n[x.id] = x.n); else n[g.gegeven] = g.nG; toonReactie({r, n, gegeven: g.gegeven, gevraagd: g.gevraagd, label_n: na ? undefined : {[g.gegeven]: `${g.m.t} g`}}); },
        stappen: [getal(`Stap 2: n(${sG.f})`, 'n = m : M', 'medium', g.nG, {eenheid: 'mol'}),
          getal(`Stap 3: n(${sV.f})`, `Molverhouding ${sG.f} : ${sV.f} = ${cG} : ${cV}. Dus n(${sV.f}) = ${cV}/${cG} × n(${sG.f}).`, 'medium', g.nV, {eenheid: 'mol', fout: v => M.isGoed(v, g.nG * cG / cV) ? 'Je hebt de molverhouding omgedraaid.' : M.isGoed(v, g.nG) && cG !== cV ? 'Gebruik de molverhouding uit de vergelijking.' : ''}),
          getal(`Stap 4: m(${sV.f})`, 'm = n × M', 'altijd', g.antwoord, {eenheid: 'g', sf: g.sf, fout: v => M.isGoed(v, g.m.v * cV / cG) ? 'Je hebt de molverhouding op de massa’s toegepast. Reken eerst om naar mol.' : M.isGoed(v, g.nG * M.molmassa(sV)) && cG !== cV ? 'Vergeet de molverhouding niet.' : '',
            antwoord: `n(${sG.f}) = ${sig(g.nG, 4)} mol; n(${sV.f}) = ${cV}/${cG} × ${sig(g.nG, 4)} = ${sig(g.nV, 4)} mol; m = ${sig(g.nV, 4)} × ${mm(sV)} = ${sig(g.antwoord, g.sf)} g.`})]};
    }
    case 'overmaat': {
      const r = g.r, A = M.stof(g.a), B = M.stof(g.b), o = g.o, [[ca], [cb]] = r.links, na = g.mA.v / M.molmassa(A), nb = g.mB.v / M.molmassa(B);
      return {prompt: `<div class="ask">${g.mA.t} g ${A.naam} en ${g.mB.t} g ${B.naam} reageren. Welke stof is in overmaat, en hoeveel gram blijft daarvan over?</div><div class="mid">${T.vergelijking(r)}</div>${geg([`M(${A.f}) = ${mm(A)} g mol⁻¹`, `M(${B.f}) = ${mm(B)} g mol⁻¹`])}`,
        resTekst: `${M.stof(o.over).f} in overmaat; ${sig(o.mOver, 3)} g over`,
        beeld: na2 => { const n = {}, over = {}; if (na2) { r.links.forEach(([c, id]) => n[id] = o.x * c); over[o.over] = o.nOver; o.producten.forEach(p => n[p.id] = p.n); } else { n[g.a] = na; n[g.b] = nb; } toonReactie({r, n, over, label_n: na2 ? undefined : {[g.a]: `${g.mA.t} g`, [g.b]: `${g.mB.t} g`}}); },
        stappen: [getal(`n(${A.f})`, 'n = m : M', 'full', na, {eenheid: 'mol'}), getal(`n(${B.f})`, 'n = m : M', 'full', nb, {eenheid: 'mol'}),
          keuze('Welke stof is in overmaat?', `Molverhouding ${A.f} : ${B.f} = ${ca} : ${cb}. Bereken hoeveel mol ${B.f} nodig is voor alle ${A.f}.`, 'altijd', [`${A.f}`, `${B.f}`], o.over === g.a ? 0 : 1, ['Vergelijk in mol, met de molverhouding, niet in gram.', 'Vergelijk in mol, met de molverhouding, niet in gram.']),
          getal(`Massa ${M.stof(o.over).f} die overblijft`, `Trek af wat er reageert: n(over) = n(${M.stof(o.over).f}) − de hoeveelheid die nodig is voor alle ${M.stof(o.beperkend).f}. Reken dan om naar gram.`, 'altijd', o.mOver, {eenheid: 'g', sf: 3, antwoord: `Er blijft ${sig(o.nOver, 4)} mol over: ${sig(o.mOver, 3)} g ${M.stof(o.over).f}.`})]};
    }
    case 'gaswet': {
      const s = g.s, heen = g.richting === 'n→V';
      return {prompt: `<div class="ask">${heen ? `Welk volume (in L) neemt ${g.n.t} mol ${s.naam} in?` : `Hoeveel mol ${s.naam} zit er in ${g.V.t} L?`}</div><div class="mid">${s.f}</div>${geg([`T = ${g.T.t} K`, `p = ${g.p.t} Pa`, 'R = 8,314 J mol⁻¹ K⁻¹'])}`,
        resTekst: heen ? `V = ${sig(g.antwoord, 3)} L` : `n = ${sig(g.antwoord, 3)} mol`,
        stappen: [getal(heen ? 'Volume' : 'Chemische hoeveelheid', heen ? 'V = nRT : p geeft m³; × 1000 voor liter.' : 'n = pV : RT, met V in m³ (1 L = 10⁻³ m³).', 'altijd', g.antwoord, {eenheid: heen ? 'L' : 'mol', sf: 3, fout: v => M.isGoed(v, heen ? g.antwoord / 1000 : g.antwoord * 1000) ? 'Let op de eenheid: 1 m³ = 1000 L.' : '', antwoord: `${sig(g.antwoord, 3)} ${heen ? 'L' : 'mol'}.`})]};
    }
    case 'verdunnen': return {prompt: `<div class="ask">${g.V1.t} mL van een ${g.c1.t} M oplossing wordt aangevuld tot ${g.V2.t} mL. Wat is de nieuwe molariteit?</div>`, resTekst: `c₂ = ${sig(g.antwoord, 3)} M`,
      stappen: [getal('Nieuwe molariteit', 'c₁ × V₁ = c₂ × V₂: het aantal mol verandert niet.', 'altijd', g.antwoord, {eenheid: 'M', sf: 3, fout: v => M.isGoed(v, g.c1.v * g.V2.v / g.V1.v) ? 'Andersom: na verdunnen is de concentratie kleiner.' : '', antwoord: `c₂ = ${g.c1.t} × ${g.V1.t} : ${g.V2.t} = ${sig(g.antwoord, 3)} M.`})]};
    case 'rendement': {
      const r = g.r, sG = M.stof(g.gegeven), sP = M.stof(g.product);
      return {prompt: `<div class="ask">Uit ${g.m.t} g ${sG.naam} ontstaat ${g.werk.t} g ${sP.naam}. Bereken het rendement.</div><div class="mid">${T.vergelijking(r)}</div>${geg([`M(${sG.f}) = ${mm(sG)} g mol⁻¹`, `M(${sP.f}) = ${mm(sP)} g mol⁻¹`])}`,
        resTekst: `rendement ${sig(g.antwoord, 3)} %`,
        beeld: () => { const n = {}; M.doorrekenen(r, g.gegeven, g.m.v).forEach(x => n[x.id] = x.n); toonReactie({r, n, gegeven: g.gegeven, gevraagd: g.product}); },
        stappen: [getal(`Theoretische massa ${sP.f}`, 'Reken met het stappenplan uit hoeveel er maximaal kan ontstaan.', 'medium', g.theor, {eenheid: 'g'}),
          getal('Rendement', 'rendement = werkelijke opbrengst : theoretische opbrengst × 100 %', 'altijd', g.antwoord, {eenheid: '%', sf: 3, fout: v => M.isGoed(v, g.antwoord / 100) ? 'Vergeet niet × 100 %.' : '', antwoord: `${g.werk.t} : ${sig(g.theor, 4)} × 100 % = ${sig(g.antwoord, 3)} %.`})]};
    }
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
  else if (s.decimalen != null) goed = Math.abs(v - s.juist) < 1e-9;
  else if (s.streng) goed = Math.abs(v - s.juist) <= Math.abs(s.juist) * 1e-9;
  else goed = s.marge != null && s.marge < .01 ? M.isGoed(v, s.juist, s.marge) : M.klopt1(tekst, s.juist);
  if (!goed) {
    Q.fout = true; fb.className = 'fb bad';
    // goed gerekend, maar niet (goed) afgerond?
    let extra = s.fout ? s.fout(v) : '';
    if (!extra && s.streng && M.isGoed(v, s.juist, .06)) extra = `De waarde is bijna goed. Rond af op ${s.sf} significante cijfers: gebruik zo nodig de wetenschappelijke notatie.`;
    if (!extra && s.decimalen != null && Math.abs(v - s.juist) < 1) extra = `Rond af op ${s.decimalen} decimal${s.decimalen === 1 ? 'e' : 'en'}.`;
    if (!extra && s.sf && M.isGoed(v, s.juist, .06)) extra = `Bijna. Je antwoord wijkt iets af. Rond pas aan het eind af, op ${s.sf} significante cijfers.`;
    fb.innerHTML = `<b>Niet goed.</b> ${extra || 'Kijk naar de eenheden en de formule in de hint.'} Probeer het nog eens.`; return;
  }
  if (s.streng && M.sigCijfers(tekst) !== s.sf) { Q.fout = true; fb.className = 'fb hint'; fb.innerHTML = `<b>Bijna.</b> De waarde klopt, maar het aantal significante cijfers niet: je geeft er ${M.sigCijfers(tekst)}, het moeten er ${s.sf} zijn.`; return; }
  if (s.decimalen != null && Math.max(0, M.decimalen(tekst)) !== s.decimalen) { Q.fout = true; fb.className = 'fb hint'; fb.innerHTML = `<b>Bijna.</b> De waarde klopt, maar schrijf ${s.decimalen} decimal${s.decimalen === 1 ? 'e' : 'en'}.`; return; }
  s.ingevuld = tekst;
  const sfNoot = s.sf && !s.streng && M.sigCijfers(tekst) !== s.sf ? ` Let op: geef je eindantwoord in ${s.sf} significante cijfers: ${sig(s.juist, s.sf)}.` : '';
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
if (TAB === 'oefen' && zoek.get('onderdeel') && LEVELS.some(l => l.id === +zoek.get('onderdeel'))) { TAB = 'oefen'; zetTab('oefen'); startRonde(+zoek.get('onderdeel')); }
else zetTab(TAB);
