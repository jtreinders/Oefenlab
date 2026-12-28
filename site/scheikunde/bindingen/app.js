/* =====================================================================
   Bindingen en roosters – de app (Vrij proberen, Uitleg, Oefenen)
   Gegevens en vragen staan in model.js; het 3D-beeld in beeld.js.
   ===================================================================== */
import * as M from './model.js';
import * as B from './beeld.js';
import * as L from './lewis.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'bindingen';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const graden = v => v == null ? '–' : typeof v === 'number' ? `${String(v).replace('-', '−')} °C` : `${v} °C`;
const {komma} = M;
const groot = t => t[0].toUpperCase() + t.slice(1);
const naamVan = id => M.lewis(id) ? `${groot(M.lewis(id).naam)} (${M.lewis(id).f})` : M.mol(id) ? `${groot(M.mol(id).naam)} (${M.mol(id).f})` : M.stof(id).naam;
const ALLE = [...M.STOFFEN.map(s => ({...s, kind: 'rooster'})), ...M.MOLECULEN.map(m => ({...m, kind: 'molecuul', naam: naamVan(m.id)})), ...M.LEWIS.map(d => ({...d, kind: 'lewis', naam: naamVan(d.id)}))];

/* =====================================================================
   Beeld: stof, toestand, verschuiven, eenheidscel
   ===================================================================== */
const BE = {id: 'nacl', f: 0, verborgen: false};
B.start($('#stage'));
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function zetBeeld(o = {}) {
  if (o.id || 'verborgen' in o) { BE.lewis = false; lewisModus(false); }
  else if (BE.lewis) return;
  const nieuw = o.id && o.id !== BE.id;
  Object.assign(BE, o);
  $('#leeg').hidden = !BE.verborgen; $('#leeg').innerHTML = `<div><b>?</b>${o.melding || 'Het beeld verschijnt na je antwoord.'}</div>`;
  if (NIV !== 'hbo') { $('#cel').setAttribute('aria-pressed', 'false'); B.zetCel(false); } $('#stage').classList.toggle('leegbeeld', BE.verborgen);
  if (nieuw || o.opnieuw) { B.toon(BE.id); BE.f = o.f || 0; }
  B.fase(BE.f);
  const s = M.stof(BE.id), m = M.mol(BE.id), mm = !!m && !BE.verborgen;
  $('#stage').setAttribute('aria-label', BE.verborgen ? 'Het beeld verschijnt na je antwoord.' : m ? `${naamVan(m.id)}: ${M.vormNaam(m)}${$('#lad').getAttribute('aria-pressed') === 'true' ? '. ' + M.dipoolUitleg(m) : ''}` : `${s.naam}: ${s.rooster}, ${['vaste toestand', 'vloeibaar', 'gas'][BE.f]}.`);
  const bezig = TAB === 'oefen' && Q && Q.stap < Q.stappen.length;   // tijdens een vraag geen δ-knop: die verraadt het antwoord
  $('#lad').hidden = !mm || !!bezig; $('#paren').hidden = !mm || !m.vp;
  document.querySelectorAll('#fase button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.f === BE.f)));
  $('#schuif').hidden = BE.verborgen || !B.kanSchuiven(); $('#schuif').textContent = B.isVerschoven() ? 'Zet terug' : 'Verschuif een laag';
  $('#cel').hidden = BE.verborgen || !B.heeftCel() || NIV !== 'hbo';
  $('#fase').hidden = BE.verborgen || !!m;
  legenda();
}
/* ---------- lewisstructuren in het beeldvak ---------- */
let LS = null, mesoInt = null;
function lewisModus(aan) {
  $('#stage').classList.toggle('lewismodus', aan); $('#lewis').hidden = !aan;
  if (aan) { ['#fase', '#schuif', '#cel', '#lad', '#paren', '#links', '#rechts'].forEach(k => $(k).hidden = true); $('#leeg').hidden = true; $('#stage').classList.remove('leegbeeld'); }
  else { $('#links').hidden = $('#rechts').hidden = false; clearInterval(mesoInt); }
}
function zetLewis(st) { LS = st; BE.lewis = true; lewisModus(true); tekenLewis(); }
function tekenLewis(focus) {
  const s = LS, opt = {toonLading: s.lading, markeer: s.markeer, toonOktet: s.toonOktet};
  if (s.interactief) {
    opt.klikAtoom = i => { s.lp[i] = (s.lp[i] + 1) % 5; tekenLewis(`[data-a="${i}"]`); };
    opt.klikBinding = k => { s.ord[k] = s.ord[k] % 3 + 1; tekenLewis(`[data-b="${k}"]`); };
  }
  const c = L.teken($('#lewis'), s.d, s.ord, s.lp, opt);
  if (focus) $('#lewis').querySelector(focus)?.focus();
  $('#stage').setAttribute('aria-label', `Lewisstructuur van ${s.d.f}${s.interactief ? '. Gebruik Tab om een binding of atoom te kiezen en Enter om het te veranderen.' : ''}`);
  $('#legenda').innerHTML = '<span><b aria-hidden="true">••</b>&nbsp;vrij elektronenpaar</span><span><i class="lijn"></i>gedeeld elektronenpaar (binding)</span>' + (s.lading ? '<span>omcirkeld: formele lading</span>' : '') + (s.interactief ? '<span>klik op een binding of een atoom</span>' : '');
  s.naTekenen?.(c);
  return c;
}
const LAD = x => x === 0 ? '0' : `${x > 0 ? '+' : '−'}${Math.abs(x)}`;
const atoomNaam = (d, i) => { const t = d.atomen[i][0], zelfde = d.atomen.filter(a => a[0] === t).length; return M.SYMBOOL[t] + (zelfde > 1 ? ` (${d.atomen.slice(0, i + 1).filter(a => a[0] === t).length})` : ''); };
function lewisTelling(d, c, metLading = true) {
  const zwaar = d.atomen.map((x, i) => i).filter(i => d.atomen[i][0] !== 'h'), hOk = d.atomen.every(([t], i) => t !== 'h' || c.oktet[i]);
  return `<p>Valentie-elektronen geplaatst: <b>${c.geplaatst} van ${c.nodig}</b>${d.lading ? ` (atomen samen ${c.nodig + d.lading}, lading ${LAD(d.lading)})` : ''}.</p>
    <table class="lstat"><thead><tr><th>Atoom</th><th>Elektronen eromheen</th><th>Oktet</th>${metLading ? '<th>Formele lading</th>' : ''}</tr></thead><tbody>
    ${zwaar.map(i => `<tr><td>${atoomNaam(d, i)}</td><td>${c.rond[i]}</td><td>${c.oktet[i] ? '✓' : '✗'}</td>${metLading ? `<td>${LAD(c.fc[i])}</td>` : ''}</tr>`).join('')}
    ${d.atomen.some(([t]) => t === 'h') ? `<tr><td>H</td><td>2 nodig</td><td>${hOk ? '✓' : '✗'}</td>${metLading ? '<td>–</td>' : ''}</tr>` : ''}</tbody></table>`;
}
/* oordeel over een getekende structuur */
function lewisOordeel(d, ord, lp) {
  const c = M.lewisCheck(d, ord, lp), sym = i => atoomNaam(d, i);
  if (c.geplaatst !== c.nodig) {
    const extra = c.geplaatst > c.nodig ? 'Te veel elektronen: maak een binding dubbel en haal twee vrije paren weg, of haal een vrij paar weg.' : 'Te weinig elektronen: voeg vrije paren toe.';
    return {ok: false, html: `Je hebt <b>${c.geplaatst}</b> elektronen geplaatst; het deeltje heeft er <b>${c.nodig}</b>${d.lading ? ` (de lading ${LAD(d.lading)} telt mee)` : ''}. ${extra}`};
  }
  const geen = c.oktet.map((x, i) => x ? null : i).filter(x => x !== null);
  if (geen.length) return {ok: false, html: `Het aantal elektronen klopt, maar niet elk atoom heeft een oktet: ${geen.map(i => `${sym(i)} heeft ${c.rond[i]}`).join(', ')}. Verschuif een vrij paar naar een binding (dubbel maken) of andersom.`};
  const lad = c.fc.map((x, i) => x ? `${sym(i)}: ${LAD(x)}` : null).filter(Boolean);
  const ladTekst = lad.length ? `Formele ladingen: ${lad.join(', ')}; samen ${LAD(c.somFc)}, gelijk aan de lading van het deeltje.` : 'Er zijn geen formele ladingen.';
  if (!M.isStabielst(d, c.fc)) {
    const b = M.stabielste(d)[0], mijn = M.lewisScore(d, c.fc);
    const waarom = mijn[0] > b.score[0] ? `Deze structuur heeft ${mijn[0]} formele ladingen; het kan met ${b.score[0]}.` : 'De minlading zit niet op het atoom met de grootste elektronegativiteit.';
    return {ok: false, geldig: true, html: `Elk atoom heeft een oktet en het aantal elektronen klopt. ${ladTekst} Maar dit is niet de stabielste structuur: ${waarom}`};
  }
  const n = M.stabielste(d).length;
  return {ok: true, html: `Elk atoom heeft een oktet en het aantal elektronen klopt. ${ladTekst}${n > 1 ? ` Er zijn ${n} even stabiele grensstructuren: mesomerie.` : ''}`};
}
function legenda() {
  if (BE.verborgen) { $('#legenda').innerHTML = ''; return; }
  const i = B.inhoud();
  $('#legenda').innerHTML = i.soorten.map(t => `<span><i class="dot" style="background:${M.DEELTJES[t].kleur}"></i>${esc(M.DEELTJES[t].naam)}</span>`).join('')
    + (i.elektronen ? `<span><i class="dot" style="background:${M.DEELTJES.e.kleur}"></i>vrij elektron</span>` : '')
    + (i.banden ? '<span><i class="lijn"></i>atoombinding</span>' : '') + (i.bruggen ? '<span><i class="lijn brug"></i>waterstofbrug</span>' : '')
    + (i.paren ? '<span><i class="vp"></i>vrij elektronenpaar</span>' : '') + (i.ladingen ? '<span><span class="dplus">δ+</span> / <span class="dmin">δ−</span> partiële lading</span>' : '')
    + (i.pijl ? '<span><i class="lijn pijl"></i>dipool: van δ+ naar δ−</span>' : '');
}
function faseTekst(s, f) {
  const net = s.soort.startsWith('atoomrooster'), mol = s.soort === 'moleculaire stof', met = s.soort === 'metaal' || s.soort === 'legering';
  if (f === 0) return `Vaste stof: ${s.rooster}. Tussen de deeltjes: ${s.tussen}.${s.binnen !== '–' ? ` In de moleculen: ${s.binnen}.` : ''}`;
  if (f === 1) {
    if (met) return `Gesmolten metaal (smeltpunt ${graden(s.smelt)}). De atoomresten bewegen langs elkaar, maar de vrije elektronen blijven: vloeibaar metaal geleidt stroom.`;
    if (s.soort === 'zout') return `Gesmolten zout (smeltpunt ${graden(s.smelt)}). Het ionrooster is kapot: de ionen bewegen vrij. Daarom geleidt een gesmolten zout stroom.`;
    if (net) return `Pas bij heel hoge temperatuur (smeltpunt ${graden(s.smelt)}) breken de atoombindingen zelf. Daarom is het smeltpunt zo hoog.`;
    return `Vloeistof: de ${s.tussen.replace(/ \(.*\)/, '')} tussen de moleculen is deels verbroken. De moleculen blijven heel.${s.hbrug ? ' Waterstofbruggen worden steeds verbroken en opnieuw gevormd.' : ''}${s.id === 'co2' ? ' Let op: bij normale druk sublimeert CO₂; vloeibaar CO₂ bestaat alleen onder hoge druk.' : ''}`;
  }
  if (met) return 'Metaaldamp: losse metaalatomen, ver uit elkaar. Dat gebeurt pas bij een heel hoge temperatuur.';
  if (s.soort === 'zout') return `Gas, pas boven het kookpunt (${graden(s.kook)}): de ionen zitten los van het rooster.`;
  if (net) return 'Losse atomen: alle atoombindingen zijn verbroken. Dat kost heel veel energie.';
  return `Gas${mol && typeof s.kook === 'number' ? ` (kookpunt ${graden(s.kook)})` : ''}: alle bindingen tussen de moleculen zijn verbroken. De atoombindingen in de moleculen niet: de moleculen blijven heel.`;
}
document.querySelectorAll('#fase button').forEach(b => b.onclick = () => {
  zetBeeld({f: +b.dataset.f});
  caption(naamVan(BE.id), faseTekst(M.stof(BE.id), BE.f));
  if (TAB === 'vrij') $('#vfb') && ($('#vfb').className = 'fb', $('#vfb').textContent = '');
});
const SCHUIF_TEKST = {
  heel: 'De bovenste lagen schuiven één atoomafstand op. Het rooster blijft heel: de vrije elektronen houden de atoomresten in elke positie bij elkaar. Een metaal is vervormbaar.',
  stroef: 'De grotere zinkatomen verstoren het rooster. De lagen schuiven moeilijker: er is meer kracht nodig. Een legering is harder dan het zuivere metaal.',
  breekt: 'Na één ionafstand komen ionen met dezelfde lading tegenover elkaar. Die stoten elkaar af: het rooster breekt. Een zout is bros.',
};
function doeSchuif() {
  const r = B.schuif(); BE.f = 0; zetBeeld({});
  if (r === 'terug') { caption(naamVan(BE.id), 'Het rooster staat weer in de beginstand.'); return r; }
  if (r) caption('Een laag verschuiven', SCHUIF_TEKST[r]);
  return r;
}
$('#schuif').onclick = () => { const r = doeSchuif(); if (TAB === 'vrij') schuifFeedback(r); };
function zetLad(aan) { $('#lad').setAttribute('aria-pressed', String(aan)); B.zetLadingen(aan); zetBeeld({}); }
$('#lad').onclick = () => { zetLad($('#lad').getAttribute('aria-pressed') !== 'true'); if (TAB === 'vrij' && M.mol(BE.id)) toonDipool(); };
$('#paren').onclick = () => { const aan = $('#paren').getAttribute('aria-pressed') !== 'true'; $('#paren').setAttribute('aria-pressed', String(aan)); B.zetParen(aan); zetBeeld({}); };
$('#cel').onclick = () => { const aan = $('#cel').getAttribute('aria-pressed') !== 'true'; $('#cel').setAttribute('aria-pressed', String(aan)); B.zetCel(aan); };
let gepauzeerd = false;
$('#pauze').onclick = () => { gepauzeerd = !gepauzeerd; B.pauze(gepauzeerd); $('#pauze').setAttribute('aria-pressed', String(gepauzeerd)); $('#pauze').textContent = gepauzeerd ? 'Verder' : 'Pauzeren'; };
$('#links').onclick = () => B.draai(-.35); $('#rechts').onclick = () => B.draai(.35);

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo/vwo'}, {id: 'hbo', naam: 'hbo/wo', extra: 'de eenheidscel, dichtheid uit de eenheidscel en roosterenergie'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  if (t !== TAB) stopSpeel();
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'vrij') vrijBeeld();
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'oefen' && !Q) { zetBeeld({id: 'nacl', verborgen: false, f: 0, opnieuw: true}); caption('Leerpad', 'Kies een onderdeel. Bij sommige vragen verschijnt het rooster pas na je antwoord.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {...lees('instellingen', {}), niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0;
  zetBeeld({}); render();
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
const startStof = ALLE.some(x => x.id === zoek.get('stof')) ? zoek.get('stof') : 'nacl';
let V = {i: ALLE.findIndex(s => s.id === startStof), voorspel: ''};
function vrijBeeld() {
  const x = ALLE[V.i];
  if (x.kind === 'lewis') {
    zetLewis({d: x, ...L.leeg(x), interactief: true, lading: V.lewisLading === true, toonOktet: true, naTekenen: c => { if ($('#lstat')) $('#lstat').innerHTML = lewisTelling(x, c, LS.lading); }});
    caption(x.naam, 'Elke binding staat op enkel. Klik op een binding of een atoom om de lewisstructuur af te maken.'); return;
  }
  if (x.kind === 'molecuul') { zetBeeld({id: x.id, verborgen: false, f: 0, opnieuw: true}); zetLad(false); caption(x.naam, 'Voorspel: is dit een dipoolmolecuul? Klik dan op δ+ en δ−.'); }
  else { zetBeeld({id: x.id, verborgen: false, f: 0, opnieuw: true}); caption(x.naam, faseTekst(x, 0)); }
}
const keuzeLijst = () => `<optgroup label="Roosters">${ALLE.map((x, i) => x.kind === 'rooster' ? `<option value="${i}" ${i === V.i ? 'selected' : ''}>${esc(x.naam)}</option>` : '').join('')}</optgroup>
  <optgroup label="Losse moleculen (polariteit en bouw)">${ALLE.map((x, i) => x.kind === 'molecuul' ? `<option value="${i}" ${i === V.i ? 'selected' : ''}>${esc(x.naam)}</option>` : '').join('')}</optgroup>
  <optgroup label="Lewisstructuren tekenen (vwo)">${ALLE.map((x, i) => x.kind === 'lewis' ? `<option value="${i}" ${i === V.i ? 'selected' : ''}>${esc(x.naam)}</option>` : '').join('')}</optgroup>`;
function renderVrij() {
  const x = ALLE[V.i];
  if (x.kind === 'lewis' && (!BE.lewis || LS?.d.id !== x.id)) vrijBeeld();
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een stof of een los molecuul. Draai het beeld met je muis of vinger, of met ⟲ en ⟳. Bij roosters kies je vast, vloeibaar of gas en kun je bij metalen en zouten een laag verschuiven. Bij moleculen zie je de ruimtelijke bouw, de vrije elektronenparen en de partiële ladingen.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Kies iets en bekijk het.</p>
    <div class="pick"><div class="picklabel">Kies een stof of molecuul <span>(${ALLE.length})</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige">←</button>
        <select id="vkies" aria-label="Stof of molecuul">${keuzeLijst()}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgende">→</button></div></div>
    <div class="formule">${x.kind === 'rooster' ? x.formule : x.f}</div>
    ${x.kind === 'lewis' ? vrijLewis(x) : x.kind === 'molecuul' ? vrijMolecuul(x) : vrijRooster(x)}`;
  const kies = i => { V = {i, voorspel: ''}; vrijBeeld(); renderVrij(); };
  $('#vkies').onchange = e => kies(+e.target.value);
  $('#vvor').onclick = () => kies((V.i - 1 + ALLE.length) % ALLE.length);
  $('#vvol').onclick = () => kies((V.i + 1) % ALLE.length);
  if ($('#vpred')) $('#vpred').onchange = e => V.voorspel = e.target.value;
  if ($('#vschuif')) $('#vschuif').onclick = () => schuifFeedback(doeSchuif());
  if ($('#vdip')) $('#vdip').onclick = () => { zetLad(true); toonDipool(); };
  if (x.kind === 'lewis') {
    $('#lstat').innerHTML = lewisTelling(x, M.lewisCheck(x, LS.ord, LS.lp), LS.lading);
    const fb = (cls, h) => { $('#vfb').className = 'fb ' + cls; $('#vfb').innerHTML = h; };
    $('#lvul').onclick = () => { LS.lp = L.vulAan(x, LS.ord); tekenLewis(); fb('info', 'Elk atoom is aangevuld met vrije paren tot een oktet. Kijk of het aantal elektronen klopt.'); };
    $('#lnul').onclick = () => { Object.assign(LS, L.leeg(x)); tekenLewis(); fb('', ''); };
    $('#llad').onclick = () => { LS.lading = V.lewisLading = !LS.lading; $('#llad').setAttribute('aria-pressed', String(LS.lading)); tekenLewis(); };
    $('#lcheck').onclick = () => { const o = lewisOordeel(x, LS.ord, LS.lp); fb(o.ok ? 'good' : o.geldig ? 'hint' : 'bad', `<b>${o.ok ? 'Goed.' : o.geldig ? 'Bijna.' : 'Nog niet goed.'}</b> ${o.html}`); };
    let k = 0;
    $('#lbest').onclick = () => {
      const b = M.stabielste(x), s = b[k % b.length]; k++;
      LS.ord = [...s.ord]; LS.lp = [...s.lp]; LS.lading = true; $('#llad').setAttribute('aria-pressed', 'true'); tekenLewis();
      fb('info', `Een stabielste structuur${b.length > 1 ? ` (grensstructuur ${(k - 1) % b.length + 1} van ${b.length}; klik nog eens voor de volgende)` : ''}. ${lewisOordeel(x, s.ord, s.lp).html}`);
    };
  }
}
function vrijLewis(d) {
  return `<p class="small">Het skelet staat er al; elke binding is enkel. Klik op een <b>binding</b>: enkel, dubbel, drievoudig. Klik op een <b>atoom</b>: een vrij elektronenpaar erbij (na vier weer nul). Met het toetsenbord: Tab en Enter. Een rode stippelrand betekent: nog geen oktet.</p>
    <div class="actions"><button type="button" class="btn" id="lcheck">Controleer</button><button type="button" class="btn sec" id="lvul">Vul aan tot oktet</button><button type="button" class="btn sec" id="lnul">Begin opnieuw</button></div>
    <div class="actions"><button type="button" class="btn sec" id="llad" aria-pressed="${!!LS?.lading}">Formele ladingen tonen</button><button type="button" class="btn sec" id="lbest">Toon de stabielste structuur</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
  </section>
  <section class="card"><h3>Telling</h3><div id="lstat"></div>
    <p class="small">Formele lading = valentie-elektronen − 2 × vrije paren − aantal bindingen. Een binding telt voor één elektron, een vrij paar voor twee.</p></section>`;
}
function vrijRooster(s) {
  const hbo = NIV === 'hbo', cel = M.CEL[s.id], d = M.DICHT.find(x => x.f === {cu: 'Cu', fe: 'Fe', nacl: 'NaCl', mgo: 'MgO'}[s.id]);
  const rij = (k, v) => `<tr><td>${k}</td><td>${v}</td></tr>`;
  return `${s.schuif ? `<label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"><option value="">Wat gebeurt er als je een laag verschuift?</option><option value="heel" ${V.voorspel === 'heel' ? 'selected' : ''}>Het rooster blijft heel</option><option value="breekt" ${V.voorspel === 'breekt' ? 'selected' : ''}>Het rooster breekt</option></select>
    <div class="actions"><button type="button" class="btn" id="vschuif">${B.isVerschoven() ? 'Zet terug' : 'Verschuif een laag'}</button></div>` : '<p class="small">Bij deze stof kun je geen laag verschuiven: het is geen metaal en geen zout. Kies vast, vloeibaar of gas onder het beeld.</p>'}
    <div class="fb" id="vfb" aria-live="polite"></div>
  </section>
  <section class="card"><h3>Eigenschappen</h3>
    <table class="eig"><tbody>
      ${rij('Soort stof', s.soort)}${rij('Rooster', s.rooster)}${rij('Binding in de deeltjes', s.binnen)}${rij('Binding tussen de deeltjes', s.tussen)}
      ${rij('Smeltpunt', graden(s.smelt))}${s.kook != null ? rij('Kookpunt', graden(s.kook)) : ''}
      ${rij('Geleidt als vaste stof', s.geleidVast)}${rij('Geleidt als vloeistof', s.geleidVloeibaar)}${rij('Vervormbaar', s.vervormbaar)}${rij('In water', s.water)}
      ${hbo && cel ? rij('Eenheidscel', `${cel.cel}; Z = ${cel.Z}, coördinatiegetal ${cel.CN}`) : ''}
      ${hbo && d ? rij('Dichtheid uit de cel', `ρ = Z·M / (N<sub>A</sub>·a³) = ${komma(M.dichtheid(d))} g cm⁻³ (a = ${komma(d.a, 1)} pm)`) : ''}
    </tbody></table></section>`;
}
const en = x => (+x).toFixed(1).replace('.', ',');
function vrijMolecuul(m) {
  const n = M.omringingsgetal(m), sym = t => M.SYMBOOL[t], c = sym(m.c), soorten = [...new Set(m.lig.map(l => l[0] + l[2]))];
  const rij = (k, v) => `<tr><td>${k}</td><td>${v}</td></tr>`;
  return `<label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"><option value="">Is ${m.f} een dipoolmolecuul?</option><option value="ja" ${V.voorspel === 'ja' ? 'selected' : ''}>Ja, een dipoolmolecuul</option><option value="nee" ${V.voorspel === 'nee' ? 'selected' : ''}>Nee, geen dipoolmolecuul</option></select>
    <div class="actions"><button type="button" class="btn" id="vdip">Toon δ+ en δ−</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
  </section>
  <section class="card"><h3>Ruimtelijke bouw</h3>
    <table class="eig"><tbody>
      ${rij('Centraal atoom', c)}${rij('Gebonden atomen', m.lig.length)}${rij('Vrije elektronenparen', m.vp)}
      ${rij('Omringingsgetal', `${m.lig.length} + ${m.vp} = <b>${n}</b>`)}${rij('Rangschikking', `${M.BOUW[n]} (ideale hoek ${M.IDEAAL[n]}°)`)}
      ${rij('Vorm van het molecuul', M.vormNaam(m))}${rij('Bindingshoek', `${m.hoek}°`)}
    </tbody></table>
    ${m.lig.some(l => l[2] > 1) ? '<p class="small">Een dubbele of drievoudige binding telt als één elektronengroep.</p>' : ''}</section>
  <section class="card"><h3>Polaire bindingen?</h3>
    <table class="polar"><thead><tr><th>Binding</th><th>EN</th><th>EN</th><th>ΔEN</th><th>Soort</th></tr></thead><tbody>
      ${soorten.map(k => { const t = k.slice(0, -1), o = +k.slice(-1); return `<tr><td>${c}${['', '–', '=', '≡'][o]}${sym(t)}</td><td>${en(M.EN[m.c])}</td><td>${en(M.EN[t])}</td><td>${en(M.dEN(m.c, t))}</td><td>${M.bindingType(m.c, t).replace(' atoombinding', '')}</td></tr>`; }).join('')}
    </tbody></table>
    <p class="small">Vuistregel: ΔEN ≤ 0,4 apolair; groter dan 0,4 polair. Het atoom met de grootste EN krijgt δ−.</p></section>`;
}
function toonDipool() {
  const m = M.mol(BE.id), fb = $('#vfb'); if (!m) return;
  const ja = M.polariteit(m).dipool;
  let t = M.dipoolUitleg(m);
  if (V.voorspel) t += (V.voorspel === 'ja') === ja ? ' Je voorspelling klopt.' : ' Je voorspelling klopte niet.';
  caption(naamVan(m.id), M.dipoolUitleg(m));
  if (fb) { fb.className = 'fb info'; fb.textContent = t; } V.voorspel = ''; if ($('#vpred')) $('#vpred').value = '';
}
function schuifFeedback(r) {
  const fb = $('#vfb'); if (!fb) return;
  if ($('#vschuif')) $('#vschuif').textContent = B.isVerschoven() ? 'Zet terug' : 'Verschuif een laag';
  if (!r || r === 'terug') { fb.className = 'fb'; fb.textContent = ''; return; }
  let t = SCHUIF_TEKST[r];
  if (V.voorspel) t += (V.voorspel === 'breekt') === (r === 'breekt') ? ' Je voorspelling klopt.' : ' Je voorspelling klopte niet.';
  fb.className = 'fb info'; fb.textContent = t; V.voorspel = ''; if ($('#vpred')) $('#vpred').value = '';
}

/* =====================================================================
   Uitleg: stap voor stap
   ===================================================================== */
const WALK = [
  {uid: 's-soorten', t: 'Drie soorten stoffen', id: 'cu', p: 'Er zijn drie soorten stoffen. <b>Metalen</b> bestaan alleen uit metaalatomen. <b>Zouten</b> bestaan uit ionen: meestal metaal plus niet-metaal. <b>Moleculaire stoffen</b> bestaan uit moleculen van niet-metaalatomen. Elke soort heeft zijn eigen binding.'},
  {uid: 's-atoombinding', t: 'De atoombinding', id: 'co2', p: 'In een molecuul houden atomen elkaar vast met een <b>gemeenschappelijk elektronenpaar</b>: de atoombinding. Het aantal bindingen dat een atoom vormt, is de <b>covalentie</b>: H 1, O 2, N 3, C 4. In CO₂ zit C met twee dubbele bindingen aan twee O-atomen.'},
  {uid: 'l-structuur', t: 'Lewisstructuur (vwo)', lewis: 'l-h2o2', p: 'In een <b>lewisstructuur</b> teken je alle valentie-elektronen. Een gedeeld elektronenpaar is een streepje; een <b>vrij (niet-bindend) elektronenpaar</b> zijn twee puntjes. Volgens de <b>oktetregel</b> heeft elk atoom acht elektronen om zich heen (vier paren); H heeft genoeg aan twee. Bindende en vrije paren tellen allebei mee.'},
  {uid: 'l-stappenplan', t: 'Stappenplan (vwo)', lewis: 'l-ch2o', p: '1. Teken de structuurformule en geef elk atoom zo veel mogelijk zijn eigen covalentie. 2. Vul aan met vrije elektronenparen, tot elk atoom een oktet heeft. 3. Bepaal de formele ladingen en controleer: samen geven ze de lading van het deeltje. Methanal: C=O, en geen formele ladingen.'},
  {uid: 'l-formeel', t: 'Formele lading (vwo)', lewis: 'l-oh', p: 'Een atoom krijgt een <b>formele lading</b> als het aantal elektronen op het atoom afwijkt van zijn aantal valentie-elektronen. Een binding telt voor één elektron, een vrij paar voor twee. In OH⁻ heeft O 3 vrije paren en 1 binding: 3 × 2 + 1 = 7 elektronen. O heeft 6 valentie-elektronen. Formele lading: 6 − 7 = −1. Je tekent hem omcirkeld.'},
  {uid: 'l-molecuul', t: 'Formele ladingen in een molecuul (vwo)', lewis: 'l-co', p: 'Ook een neutraal molecuul kan formele ladingen hebben. In CO heeft elk atoom een oktet met een drievoudige binding. C: 1 vrij paar en 3 bindingen = 5 elektronen; C heeft er 4, dus −1. O: ook 5; O heeft er 6, dus +1. Samen 0. Een formele lading is iets anders dan een partiële lading (δ).'},
  {uid: 'l-stabielst', t: 'De stabielste structuur (vwo)', lewis: 'l-scn', p: 'Vaak kun je meer lewisstructuren tekenen. De stabielste heeft zo min mogelijk formele ladingen, en een minlading zit op het atoom met de grootste elektronegativiteit. Bij SCN⁻ kan de minlading op S of op N zitten. N (3,0) trekt harder dan S (2,6): de structuur met de minlading op N is het stabielst.'},
  {uid: 'l-mesomerie', t: 'Mesomerie (vwo)', lewis: 'l-co3', meso: true, p: 'Van het carbonaation kun je drie even stabiele lewisstructuren tekenen: de dubbele binding kan bij elk O-atoom zitten. Dat heet <b>mesomerie</b>; de structuren heten <b>grensstructuren</b>. Het echte deeltje is een soort gemiddelde: de drie C–O-bindingen zijn even lang. Mesomerie maakt een deeltje stabieler.'},
  {uid: 'r-en', t: 'Elektronegativiteit (vwo)', id: 'h2o', lad: true, p: 'Niet elk atoom trekt even hard aan een gedeeld elektronenpaar. De <b>elektronegativiteit</b> (EN) geeft aan hoe hard: H 2,1, C 2,5, N 3,0, O 3,5, F 4,0. Is het verschil <b>ΔEN</b> groter dan 0,4, dan is de binding <b>polair</b>: het atoom met de grootste EN krijgt een partiële negatieve lading δ−, het andere δ+. Een O–H-binding (ΔEN = 1,4) is polair; C–H (0,4) is apolair.'},
  {uid: 'r-bouw', t: 'Ruimtelijke bouw (vwo)', id: 'ch4', p: 'Elektronenparen rond een atoom stoten elkaar af en gaan zo ver mogelijk uit elkaar (VSEPR). Tel de gebonden atomen en de vrije elektronenparen: dat is het <b>omringingsgetal</b>. 2: lineair (180°). 3: vlakke driehoek (120°). 4: tetraëder (109,5°). Een dubbele of drievoudige binding telt als één. Methaan: omringingsgetal 4, een tetraëder.'},
  {uid: 'r-vrij', t: 'Vrije elektronenparen (vwo)', id: 'nh3', p: 'Vrije elektronenparen tellen mee voor het omringingsgetal, maar je ziet ze niet in de vorm van het molecuul. NH₃ heeft 3 H-atomen en 1 vrij paar: omringingsgetal 4, een tetraëder, maar het molecuul zelf is een <b>piramide</b>. H₂O heeft 2 vrije paren: het molecuul is <b>gebogen</b>. Vrije paren duwen iets harder, daarom is de hoek kleiner dan 109,5°.'},
  {uid: 'r-dipool', t: 'Dipoolmoleculen (vwo)', id: 'h2o', lad: true, p: 'In water liggen de δ+ op de H-atomen aan de ene kant en de δ− op het O-atoom aan de andere kant. Water is een <b>dipoolmolecuul</b>. De paarse pijl wijst van de δ+-kant naar de δ−-kant. Dipoolmoleculen trekken elkaar extra aan: de <b>dipool-dipoolbinding</b>. Daarom hebben ze een hoger kookpunt dan apolaire moleculen van dezelfde grootte.'},
  {uid: 'r-geen-dipool', t: 'Polair, maar geen dipool (vwo)', id: 'co2m', lad: true, p: 'CO₂ heeft twee polaire C=O-bindingen. Maar het molecuul is lineair: de twee δ− liggen precies tegenover elkaar, en het midden van de δ− valt samen met de δ+ op C. CO₂ is <b>geen dipoolmolecuul</b>. Je hebt dus twee dingen nodig: polaire bindingen én een ruimtelijke bouw met een δ+-kant en een δ−-kant. Vergelijk BF₃ en CCl₄ met NH₃ en CHCl₃ bij Vrij proberen.'},
  {uid: 'm-rooster', t: 'Het molecuulrooster', id: 'i2', p: 'In een moleculaire vaste stof liggen de moleculen netjes gestapeld: een <b>molecuulrooster</b>. Tussen de moleculen werkt de <b>vanderwaalsbinding</b>. Die is zwak. Hoe groter de molecuulmassa en het contactoppervlak, hoe sterker hij is.'},
  {uid: 'm-smelten', t: 'Smelten en koken', id: 'i2', f: 2, p: 'Bij smelten en koken van een moleculaire stof worden alleen de <b>bindingen tussen de moleculen</b> verbroken. De moleculen zelf blijven heel: de atoombindingen blijven. Daarom hebben moleculaire stoffen meestal een laag smelt- en kookpunt.'},
  {uid: 'm-hbrug', t: 'De waterstofbrug', id: 'ijs', p: 'Een O-atoom trekt harder aan de elektronen dan een H-atoom. Water is een <b>dipool</b>: O is een beetje negatief (δ−), H een beetje positief (δ+). Een H van het ene molecuul trekt een O van het andere aan: een <b>waterstofbrug</b>. Die kan alleen bij een OH- of NH-groep.'},
  {uid: 'm-ijs', t: 'IJs en water', id: 'ijs', f: 1, p: 'In ijs heeft elk watermolecuul vier waterstofbruggen. Daardoor is ijs een open rooster en drijft het op water. Bij smelten worden een deel van de waterstofbruggen verbroken. Water kookt pas bij 100 °C; H₂S, zonder waterstofbruggen, al bij −60 °C.'},
  {uid: 'm-hydrofiel', t: 'Hydrofiel en hydrofoob', id: 'ijs', p: 'Stoffen die waterstofbruggen met water kunnen vormen (met OH- of NH-groepen) lossen goed op in water: ze zijn <b>hydrofiel</b>. Stoffen zonder zulke groepen, zoals olie en jood, zijn <b>hydrofoob</b>: ze lossen slecht op in water.'},
  {uid: 't-binding', t: 'De metaalbinding', id: 'cu', p: 'In een metaal staan de atomen hun <b>valentie-elektronen</b> af. Er blijft een rooster van <b>positieve atoomresten</b> over, met daartussen <b>vrij bewegende elektronen</b>. De aantrekking tussen die twee is de metaalbinding. Door de vrije elektronen geleiden metalen stroom en warmte.'},
  {uid: 't-vervorm', t: 'Metalen zijn vervormbaar', id: 'cu', schuif: true, p: 'Als je op een metaal slaat, schuiven de lagen atoomresten langs elkaar. De vrije elektronen houden de atoomresten in elke positie bij elkaar. Het metaal buigt, maar breekt niet.'},
  {uid: 't-legering', t: 'Legeringen', id: 'messing', schuif: true, p: 'Een <b>legering</b> is een mengsel van metalen, zoals messing (koper en zink). De andere atomen hebben een andere grootte en verstoren het rooster. De lagen schuiven moeilijker: een legering is <b>harder</b> dan het zuivere metaal.'},
  {uid: 'z-binding', t: 'De ionbinding', id: 'nacl', p: 'Een zout bestaat uit positieve en negatieve ionen in een <b>ionrooster</b>. De aantrekking tussen tegengestelde ladingen is de <b>ionbinding</b>. Die is sterk. Hoe groter de ladingen en hoe kleiner de afstand, hoe sterker. MgO (2+ en 2−) smelt bij 2852 °C, NaCl bij 801 °C.'},
  {uid: 'z-bros', t: 'Zouten zijn bros', id: 'nacl', schuif: true, p: 'Schuif je een laag in een ionrooster één ion op, dan komen ionen met <b>dezelfde lading</b> tegenover elkaar. Die stoten elkaar af en het kristal breekt. Een zout is daarom bros.'},
  {uid: 'z-geleiden', t: 'Geleiden zouten?', id: 'nacl', f: 1, p: 'Een vast zout geleidt geen stroom: de ionen zitten vast. Gesmolten of opgelost in water bewegen de ionen wel vrij. Dan geleidt het zout. Een oplossing van suiker geleidt niet: suiker bestaat uit moleculen, niet uit ionen.'},
  {uid: 'n-atoomrooster', t: 'Atoomroosters', id: 'diamant', p: 'In diamant zit elk C-atoom met vier atoombindingen vast aan vier andere C-atomen. Het hele kristal is één netwerk: een <b>atoomrooster</b>. Om het te smelten, moet je atoombindingen verbreken. Diamant is daarom heel hard en heeft een heel hoog smeltpunt. Zand (SiO₂) is ook zo’n netwerk.'},
  {uid: 'n-overzicht', t: 'Overzicht', id: 'sio2', tabel: true, p: 'Welke binding verbreek je? Bij smelten en koken van een moleculaire stof: de bindingen tussen de moleculen. Bij een zout: de ionbinding. Bij een metaal: (een deel van) de metaalbinding. Bij een atoomrooster: atoombindingen. Bij een reactie verbreek je bindingen in de beginstoffen zelf: atoombindingen, ionbindingen of (bij een metaal) de metaalbinding.'},
  {uid: 'h-cel', t: 'De eenheidscel', hbo: true, id: 'cu', cel: true, p: 'Een kristal is opgebouwd uit steeds dezelfde bouwsteen: de <b>eenheidscel</b>. Koper heeft een kubisch vlakgecentreerde cel (fcc). Een atoom op een hoekpunt telt voor ⅛, op een vlak voor ½. Per cel: 8 × ⅛ + 6 × ½ = <b>Z = 4</b> atomen. Elk atoom heeft 12 naaste buren: het <b>coördinatiegetal</b>.'},
  {uid: 'h-dichtheid', t: 'Dichtheid uit de eenheidscel', hbo: true, id: 'nacl', cel: true, p: 'Met Z, de molaire massa M en de ribbe a reken je de dichtheid uit: <b>ρ = Z·M / (N<sub>A</sub>·a³)</b>. NaCl: Z = 4, M = 58,44 g mol⁻¹, a = 564,0 pm = 5,640 × 10⁻⁸ cm. Dat geeft ρ = 2,16 g cm⁻³.'},
  {uid: 'h-rooster', t: 'Roosterenergie', hbo: true, id: 'mgo', p: 'De <b>roosterenergie</b> is de energie die nodig is om een mol zout te splitsen in losse ionen (gas). Volgens de wet van Coulomb is die ongeveer evenredig met <b>q₊·q₋ / (r₊ + r₋)</b>. Daarom: MgO (3,8 × 10⁶ J mol⁻¹) ≫ NaCl (7,9 × 10⁵ J mol⁻¹).'},
];
const walk = () => WALK.filter(x => !x.hbo || NIV === 'hbo');
let W = 0, speelInt = null, stapTimer = null;
function gaStap(i) {
  W = i; const w = walk()[W];
  clearTimeout(stapTimer); clearInterval(mesoInt);
  if (w.lewis) {
    const d = M.lewis(w.lewis), b = M.stabielste(d); let k = 0;
    zetLewis({d, ord: [...b[0].ord], lp: [...b[0].lp], lading: true});
    caption(w.t, w.p.replace(/<[^>]+>/g, ''));
    if (w.meso && b.length > 1 && !B.minder()) mesoInt = setInterval(() => { if (gepauzeerd) return; k = (k + 1) % b.length; Object.assign(LS, {ord: [...b[k].ord], lp: [...b[k].lp]}); tekenLewis(); }, 2500);
    return;
  }
  zetBeeld({id: w.id, verborgen: false, f: 0, opnieuw: true});
  if (w.cel) { $('#cel').setAttribute('aria-pressed', 'true'); B.zetCel(true); }
  if (M.mol(w.id)) zetLad(!!w.lad);
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
  if (w.f) stapTimer = setTimeout(() => zetBeeld({f: w.f}), 900);
  if (w.schuif) stapTimer = setTimeout(() => doeSchuif(), 900);
}
function stopSpeel() { clearInterval(speelInt); speelInt = null; }
const BINDTABEL = `<table class="bindtabel"><thead><tr><th>Binding</th><th>Tussen welke deeltjes</th><th>Sterkte</th></tr></thead><tbody>
  <tr><td>atoombinding</td><td>atomen in een molecuul of netwerk (gemeenschappelijk elektronenpaar)</td><td>sterk</td></tr>
  <tr><td>vanderwaalsbinding</td><td>moleculen</td><td>zwak; sterker bij grotere massa en groter oppervlak</td></tr>
  <tr><td>dipool-dipoolbinding</td><td>dipoolmoleculen (vwo)</td><td>zwak; iets sterker dan vanderwaals bij gelijke massa</td></tr>
  <tr><td>waterstofbrug</td><td>moleculen met OH- of NH-groepen</td><td>sterker dan vanderwaals, zwakker dan atoombinding</td></tr>
  <tr><td>metaalbinding</td><td>positieve atoomresten en vrije elektronen</td><td>sterk</td></tr>
  <tr><td>ionbinding</td><td>positieve en negatieve ionen</td><td>sterk; sterker bij grotere lading en kleinere afstand</td></tr></tbody></table>`;
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.hbo || n === 'hbo')}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.uid, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speelInt ? '■ Stoppen' : '▶ Speel alles af'}</button></div></section>
  <section class="card uitleg"><h2>Bindingen op een rij</h2><div class="tabelvak">${BINDTABEL}</div></section>
  <section class="card uitleg"><h2>Herkennen aan de formule</h2>
    <ul><li>Alleen metaalatomen (Fe, Cu, Al): <b>metaal</b>, metaalbinding.</li><li>Metaal en niet-metaal (NaCl, CaO, CuSO₄), of het ammoniumion: <b>zout</b>, ionbinding.</li><li>Alleen niet-metaal (H₂O, CO₂, C₂H₅OH): <b>moleculaire stof</b>, atoombindingen in de moleculen en vanderwaalsbinding (en soms waterstofbruggen) ertussen.</li></ul></section>`;
  $('#wvor').onclick = () => { stopSpeel(); gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { stopSpeel(); gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopSpeel(); gaStap(+b.dataset.w); renderUitleg(); });
  $('#wspeel').onclick = () => {
    if (speelInt) { stopSpeel(); renderUitleg(); return; }
    gaStap(0); speelInt = setInterval(() => { if (gepauzeerd || TAB !== 'uitleg') return; if (W < walk().length - 1) { gaStap(W + 1); renderUitleg(); } else { stopSpeel(); renderUitleg(); } }, 10000);
    renderUitleg();
  };
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Opent een leerling hulp terwijl alles afspeelt, dan stopt het afspelen: anders verdwijnt de hulp bij de volgende stap. */
$('#left').addEventListener('click', e => { if (speelInt && e.target.closest('.uh-knop')) { stopSpeel(); $('#wspeel').textContent = '▶ Speel alles af'; } });
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  const stap = WALK.find(x => x.uid === id); if (!stap) return;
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
  {id: 1, title: 'Soort stof', ex: 'metaal, zout of moleculaire stof', desc: 'Herken aan de formule wat voor stof het is.', soort: ['soort']},
  {id: 2, title: 'Welke binding?', ex: 'atoom, vanderwaals, waterstofbrug, metaal, ion', desc: 'Kies de binding die bij de deeltjes hoort.', soort: ['binding']},
  {id: 3, title: 'Waterstofbruggen', ex: 'OH- of NH-groep?', desc: 'Kunnen deze moleculen onderling waterstofbruggen vormen?', soort: ['hbrug']},
  {id: 4, title: 'Smelt- en kookpunt', ex: 'vergelijken en verklaren', desc: 'Welke stof smelt of kookt hoger, en waarom?', soort: ['vergelijk']},
  {id: 5, title: 'Eigenschappen', ex: 'geleiden, vervormen, oplossen', desc: 'Verklaar eigenschappen met de bouw van de stof.', soort: ['eigenschap']},
  {id: 6, title: 'Bindingen verbreken', ex: 'smelten, oplossen, reageren', desc: 'Welke bindingen worden verbroken, en welke vergelijking hoort erbij?', soort: ['verbreken']},
  {id: 12, title: 'Polaire binding', ex: 'ΔEN en δ+ / δ−', desc: 'Is de binding apolair, polair of een ionbinding?', soort: ['polair']},
  {id: 13, title: 'Ruimtelijke bouw (vwo)', ex: 'omringingsgetal', desc: 'Voorspel de bouw van een molecuul met de VSEPR-methode.', soort: ['bouw']},
  {id: 14, title: 'Dipoolmolecuul? (vwo)', ex: 'polair en niet symmetrisch', desc: 'Is het molecuul een dipool?', soort: ['dipool']},
  {id: 15, title: 'Valentie-elektronen (vwo)', ex: 'ook bij ionen', desc: 'Hoeveel valentie-elektronen heeft een molecuul of ion?', soort: ['valentie']},
  {id: 16, title: 'Formele lading (vwo)', ex: 'valentie − elektronen op het atoom', desc: 'Bepaal de formele lading van een atoom in een lewisstructuur.', soort: ['formeel']},
  {id: 17, title: 'Lewisstructuur tekenen (vwo)', ex: 'oktet en formele lading', desc: 'Maak de lewisstructuur af: bindingen en vrije elektronenparen.', soort: ['tekenen']},
  {id: 18, title: 'Stabielste structuur (vwo)', ex: 'formele ladingen en EN', desc: 'Welke lewisstructuur is het stabielst?', soort: ['grens']},
  {id: 7, title: 'Alles door elkaar', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['soort', 'binding', 'hbrug', 'vergelijk', 'eigenschap', 'verbreken', 'polair', 'bouw', 'dipool', 'valentie', 'formeel', 'grens']},
  {id: 8, title: 'Eenheidscel', ex: 'Z en coördinatiegetal', desc: 'Tel de deeltjes per cel en de naaste buren.', soort: ['cel'], hbo: true},
  {id: 9, title: 'Dichtheid uit de cel', ex: 'ρ = Z·M / (N_A·a³)', desc: 'Reken de dichtheid uit met de ribbe van de eenheidscel.', soort: ['dichtheid'], hbo: true},
  {id: 10, title: 'Roosterenergie', ex: 'q₊·q₋ / (r₊ + r₋)', desc: 'Welk zout heeft de sterkste ionbinding?', soort: ['roosterenergie'], hbo: true},
  {id: 11, title: 'Alles door elkaar (hbo/wo)', ex: 'hbo/wo', desc: 'Vragen van alle onderdelen.', soort: ['vergelijk', 'eigenschap', 'verbreken', 'dipool', 'cel', 'dichtheid', 'roosterenergie'], hbo: true},
];
const levels = () => LEVELS.filter(l => !l.hbo || NIV === 'hbo');
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;
const GEN = {soort: M.genSoort, binding: M.genWelkeBinding, hbrug: M.genHbrug, vergelijk: M.genVergelijk, eigenschap: M.genEigenschap, verbreken: M.genVerbreken, cel: M.genCel, dichtheid: M.genDichtheid, roosterenergie: M.genRooster, polair: M.genPolair, bouw: M.genBouw, dipool: M.genDipool, valentie: M.genValentie, formeel: M.genFormeel, tekenen: M.genTekenen, grens: M.genGrens};

/* welk rooster past bij een vraag (op trefwoord); null = geen beeld */
const BEELDEN = [[/legering|messing/i, 'messing'], [/diamant/i, 'diamant'], [/SiO₂|zand/i, 'sio2'], [/MgO|Mg²⁺|magnesiumoxide/i, 'mgo'], [/keukenzout|natriumchloride|NaCl|calciumchloride|zout|ion/i, 'nacl'],
  [/koper|Cu\b|metaal|natrium \(Na\)/i, 'cu'], [/ijzer|Fe\b/i, 'fe'], [/jood|I₂/i, 'i2'], [/water|H₂O|ijs|ethanol|methanol|OH/i, 'ijs'], [/CO₂|methaan|propaan|molecu/i, 'co2']];
const beeldVoor = t => (BEELDEN.find(([r]) => r.test(t)) || [])[1] || null;
const SOORT_BEELD = {Fe: 'fe', Cu: 'cu', NaCl: 'nacl', MgO: 'mgo', 'I₂': 'i2', 'CO₂': 'co2', 'H₂O': 'ijs'}, KLASSE_BEELD = {metaal: 'cu', zout: 'nacl', 'moleculaire stof': 'i2'};
const PROCES_BEELD = {'IJs smelt.': 'ijs', 'Jood sublimeert.': 'i2', 'Keukenzout lost op in water.': 'nacl', 'Keukenzout smelt.': 'nacl', 'Koper smelt.': 'cu', 'Water wordt ontleed met elektrolyse.': 'ijs'};
const CEL_BEELD = {fcc: 'cu', bcc: 'fe', steenzout: 'nacl'};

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
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; nieuweVraag(); }
const sleutel = g => JSON.stringify([g.soort, g.formule, g.vraag, g.naam, [g.A, g.B].sort().join(), g.tekst, g.t, g.c?.naam, g.wat, g.d?.stof, g.keus?.map(z => z[0]).join(), g.m?.id, g.a && g.a + g.b, g.d?.id, g.i]);
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let g, n = 0;
  do { g = GEN[L.soort[Math.floor(Math.random() * L.soort.length)]](); n++; } while (n < 10 && (R.gehad ||= []).includes(sleutel(g)));
  R.gehad.push(sleutel(g));
  Q = bouwVraag(g); Q.g = g; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  if (Q.lewis) { zetLewis(Q.lewis); caption(Q.g.d.f, Q.lewis.interactief ? 'Elke binding staat op enkel. Maak de structuur af.' : 'Het gemarkeerde atoom heeft een gele achtergrond.'); }
  else if (Q.beeldTijdens) { zetBeeld({id: Q.beeldTijdens, verborgen: false, f: 0, opnieuw: true}); if (M.mol(Q.beeldTijdens)) zetLad(!!Q.ladTijdens); if (Q.cel) { $('#cel').setAttribute('aria-pressed', 'true'); B.zetCel(true); } caption(Q.capTitel || naamVan(Q.beeldTijdens), Q.capTijdens || 'Draai het rooster om het goed te bekijken.'); }
  else { const na = (!!Q.beeldNa || !!Q.lewisNa) && !Q.geenBeeld; zetBeeld({verborgen: true, melding: Q.g.soort === 'grens' ? 'Vergelijk de twee structuren links.' : na ? '' : Q.lewisNa ? 'De lewisstructuur verschijnt na je antwoord.' : 'Bij deze vraag hoort geen 3D-beeld.'}); caption(g.label[0].toUpperCase() + g.label.slice(1), na ? 'Het rooster verschijnt na je antwoord.' : 'Denk aan de deeltjes en de bindingen ertussen.'); }
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, marge: 0.02, ...extra});
const SOORTEN = ['metaal', 'zout', 'moleculaire stof'], ATOMEN = ['alleen metaalatomen', 'metaal- en niet-metaalatomen', 'alleen niet-metaalatomen'];
const WAAR = ['binnen een molecuul', 'tussen moleculen', 'tussen atoomresten in een metaal', 'tussen ionen in een zout', 'in een atoomrooster (netwerk)'];
function waarIdx(g) { return {atoombinding: /diamant/.test(g.vraag) ? 4 : 0, vanderwaalsbinding: 1, waterstofbrug: 1, metaalbinding: 2, ionbinding: 3}[g.goed]; }
function bouwVraag(g) {
  switch (g.soort) {
    case 'soort': {
      const s = SOORTEN.indexOf(g.antwoord), st = [];
      if (g.formule !== 'NH₄Cl') st.push(keuze('Welke atomen zitten erin?', 'Metalen staan links en in het midden van het periodiek systeem. H, C, N, O, S, P en de halogenen zijn niet-metalen.', 'full', ATOMEN, s, ATOMEN.map(() => 'Kijk per atoomsoort: is het een metaal of een niet-metaal?')));
      st.push(keuze('Wat voor soort stof is het?', 'Alleen metaal: metaal. Metaal en niet-metaal: zout. Alleen niet-metaal: moleculaire stof.', 'altijd', SOORTEN, s, SOORTEN.map(() => 'Kijk welke atoomsoorten in de formule staan.'), {uitleg: g.uitleg}));
      return {prompt: `<div class="ask">Wat voor soort stof is dit?</div><div class="mid">${g.formule}</div>`, resTekst: `${g.formule} → ${g.antwoord}`, stappen: st,
        beeldNa: SOORT_BEELD[g.formule] || KLASSE_BEELD[g.antwoord], capNa: `Zo ziet ${SOORT_BEELD[g.formule] ? M.stof(SOORT_BEELD[g.formule]).naam.toLowerCase() : `een ${g.antwoord} eruit (voorbeeld: ${M.stof(KLASSE_BEELD[g.antwoord]).naam.toLowerCase()})`} eruit.`.replace(' eruit) eruit', ') eruit')};
    }
    case 'binding': {
      const w = waarIdx(g), opt = g.opties, goed = opt.indexOf(g.goed);
      return {prompt: `<div class="ask">Welke binding?</div><div class="mid">${g.vraag}</div>`, resTekst: `${g.vraag} → ${g.goed}`, beeldNa: beeldVoor(g.vraag),
        stappen: [keuze('Waar zit deze binding?', 'Binnen of tussen de deeltjes? En wat zijn de deeltjes: moleculen, atoomresten of ionen?', 'full', WAAR, w, WAAR.map(() => 'Lees de vraag nog eens: gaat het om de binding binnen een deeltje of tussen de deeltjes?')),
          keuze('Welke binding is het?', 'Binnen een molecuul: atoombinding. Tussen moleculen: vanderwaalsbinding, en waterstofbruggen bij OH of NH. Metaal: metaalbinding. Zout: ionbinding.', 'altijd', opt, goed,
            opt.map(o => ({atoombinding: 'Een atoombinding zit binnen een molecuul of in een netwerk.', vanderwaalsbinding: 'De vanderwaalsbinding werkt tussen moleculen.', waterstofbrug: 'Een waterstofbrug werkt tussen moleculen met een OH- of NH-groep.', metaalbinding: 'De metaalbinding zit alleen in metalen.', ionbinding: 'De ionbinding zit alleen tussen ionen in een zout.'}[o])), {uitleg: ''})]};
    }
    case 'hbrug': return {
      prompt: `<div class="ask">Vormen deze moleculen onderling waterstofbruggen?</div><div class="mid">${g.naam} · ${g.formule}</div>`, resTekst: `${g.naam} → ${g.antwoord ? 'wel' : 'geen'} waterstofbruggen`, beeldNa: g.antwoord ? 'ijs' : 'co2',
      capNa: g.antwoord ? 'Voorbeeld: in ijs zie je de waterstofbruggen als stippellijnen.' : 'Voorbeeld: tussen CO₂-moleculen zit alleen vanderwaalsbinding.',
      stappen: [keuze('Heeft het molecuul een O–H- of N–H-binding?', 'Zoek een H-atoom dat direct aan O of N vastzit. H aan C telt niet.', 'full', ['Ja', 'Nee'], g.antwoord ? 0 : 1, ['Kijk goed: zit er een H direct aan O of N?', 'Kijk goed: zit er een H direct aan O of N?']),
        keuze('Waterstofbruggen tussen deze moleculen?', 'Een waterstofbrug vormt zich tussen een H aan O of N (δ+) en een O of N van een ander molecuul (δ−).', 'altijd', ['Ja', 'Nee'], g.antwoord ? 0 : 1, [g.uitleg, g.uitleg], {uitleg: g.uitleg})],
    };
    case 'vergelijk': {
      const hi = g.hoger === g.A ? 0 : 1, r = g.redenen.indexOf(g.reden);
      return {prompt: `<div class="ask">Welke stof heeft het hoogste ${g.wat}?</div><div class="mid">${g.A} of ${g.B}</div>`, resTekst: `Hoogste ${g.wat}: ${g.hoger}`, beeldNa: beeldVoor(g.A + ' ' + g.B) || 'co2',
        capNa: `${g.A}: ${graden(g.VA)} · ${g.B}: ${graden(g.VB)}`,
        stappen: [keuze('Welke heeft het hoogste ' + g.wat + '?', 'Welke deeltjes zijn het, en welke bindingen zitten ertussen? Bij moleculen: waterstofbruggen? Hoe groot is de molecuulmassa?', 'altijd', [g.A, g.B], hi, ['Vergelijk de bindingen tussen de deeltjes.', 'Vergelijk de bindingen tussen de deeltjes.']),
          keuze('Waarom?', 'Bij smelten en koken worden de bindingen tussen de deeltjes verbroken, niet de atoombindingen in de moleculen.', 'medium', g.redenen, r,
            g.redenen.map(x => x === M.REDEN_AFLEIDERS[0] ? 'Bij smelten en koken blijven de moleculen heel. Het gaat om de bindingen tussen de deeltjes.' : 'Dat klopt niet. Kijk naar de bindingen tussen de deeltjes.'), {uitleg: `${g.A}: ${graden(g.VA)}; ${g.B}: ${graden(g.VB)}.`})]};
    }
    case 'eigenschap': {
      const id = beeldVoor(g.tekst) || 'nacl';
      return {prompt: `<div class="ask">Juist of onjuist?</div><div class="mid">${g.tekst}</div>`, resTekst: `${g.tekst} → ${g.juist ? 'juist' : 'onjuist'}`, beeldTijdens: id, capTijdens: 'Bekijk het rooster. Probeer ook vloeibaar, of een laag verschuiven.',
        stappen: [keuze('Juist of onjuist?', 'Denk aan de deeltjes: kunnen er geladen deeltjes vrij bewegen? Wat gebeurt er bij verschuiven? Welke binding wordt verbroken?', 'altijd', ['Juist', 'Onjuist'], g.juist ? 0 : 1, [g.uitleg, g.uitleg], {uitleg: g.uitleg})]};
    }
    case 'verbreken': {
      const id = PROCES_BEELD[g.t] ?? null, fEind = /smelt|lost op/.test(g.t) ? 1 : /verdamp|sublim/.test(g.t) ? 2 : 0;
      return {prompt: `<div class="ask">Welke bindingen worden verbroken?</div><div class="mid">${g.t}</div>`, resTekst: `${g.t} → ${M.VERBREKEN[g.goed]}`, beeldTijdens: id, faseNa: fEind,
        stappen: [keuze('Welke bindingen worden verbroken?', 'Blijven de moleculen heel (smelten, verdampen, oplossen)? Dan alleen de bindingen tussen de moleculen. Bij een reactie ontstaan nieuwe stoffen: dan breken bindingen in de beginstoffen zelf. Bij een moleculaire stof zijn dat atoombindingen.', 'altijd', M.VERBREKEN, g.goed,
            M.VERBREKEN.map((_, k) => k === 0 ? 'Er ontstaat geen nieuwe stof: de moleculen blijven heel.' : k === 1 ? 'Kijk wat voor stof het is. Is het wel een moleculaire stof, en blijven de moleculen heel?' : k === 2 ? 'Metaalbinding zit alleen in metalen.' : 'Ionbinding zit alleen in zouten.')),
          keuze('Welke vergelijking hoort erbij?', 'Kijk naar de toestanden en of de deeltjes heel blijven.', 'medium', g.vglOpties, g.vglOpties.indexOf(g.vgl), g.vglOpties.map(() => 'Deze vergelijking klopt niet bij het proces. Blijven de deeltjes heel?'), {uitleg: g.vgl})]};
    }
    case 'polair': {
      const A = M.SYMBOOL[g.a], Bs = M.SYMBOOL[g.b], typen = ['apolaire atoombinding', 'polaire atoombinding', 'ionbinding'], st = [];
      st.push(getal('Bereken ΔEN', 'ΔEN = de grootste EN min de kleinste EN.', 'full', g.d, {marge: .001, fout: v => Math.abs(v + g.d) < .01 ? 'ΔEN is altijd positief: neem de grootste min de kleinste.' : '', antwoord: `ΔEN = ${en(g.d)}.`}));
      st.push(keuze('Wat voor binding is het?', 'ΔEN ≤ 0,4: apolair. Groter: polair. Alleen tussen een metaal en een niet-metaal met ΔEN ≥ 1,7: ionbinding.', 'altijd', typen, typen.indexOf(g.type),
        typen.map(t => t === 'ionbinding' ? 'Een ionbinding zit alleen tussen een metaal en een niet-metaal. Tussen twee niet-metalen is het altijd een atoombinding.' : t.startsWith('apolair') ? `ΔEN = ${en(g.d)}. Is dat 0,4 of minder?` : `ΔEN = ${en(g.d)}. Vergelijk met de grenzen 0,4 en 1,7, en kijk of er een metaal bij is.`), {uitleg: `ΔEN = ${en(g.d)}: ${g.type}.`}));
      if (g.negatief) st.push(keuze('Welk atoom krijgt δ−?', 'Het atoom met de grootste elektronegativiteit trekt het elektronenpaar naar zich toe.', 'medium', [A, Bs], g.negatief === g.a ? 0 : 1, ['Kijk welk atoom de grootste EN heeft.', 'Kijk welk atoom de grootste EN heeft.'], {uitleg: `${M.SYMBOOL[g.negatief]} heeft de grootste EN en krijgt δ−.`}));
      return {prompt: `<div class="ask">Wat voor binding zit er tussen deze atomen?</div><div class="mid">${A} en ${Bs}</div>
        <div class="gegeven"><span>EN(${A}) = ${en(M.EN[g.a])}</span><span>EN(${Bs}) = ${en(M.EN[g.b])}</span><span>ΔEN ≤ 0,4 apolair · groter polair · metaal + niet-metaal en ΔEN ≥ 1,7: ion</span></div>`,
        resTekst: `${A}–${Bs}: ΔEN = ${en(g.d)}, ${g.type}`, stappen: st, geenBeeld: true};
    }
    case 'bouw': {
      const m = g.m, c = M.SYMBOOL[m.c], vorm = ['lineair', 'vlakke driehoek', 'tetraëder'], hoeken = ['180°', '120°', '109,5°'], k = g.n - 2;
      const bindingen = m.lig.map(l => ['', 'enkele', 'dubbele', 'drievoudige'][l[2]] + ' binding naar ' + M.SYMBOOL[l[0]]);
      const tel = Object.entries(bindingen.reduce((o, b) => (o[b] = (o[b] || 0) + 1, o), {})).map(([b, n]) => `${n} × ${b}`).join(', ');
      return {prompt: `<div class="ask">Voorspel de ruimtelijke bouw.</div><div class="mid">${m.f} (${m.naam})</div><div class="gegeven"><span>centraal atoom: ${c}</span><span>${tel}</span></div>`,
        resTekst: `${m.f}: omringingsgetal ${g.n}, ${vorm[k]}`, beeldNa: m.id, ladNa: false, capNa: `Omringingsgetal ${g.n}: ${M.BOUW[g.n]}. Vorm van het molecuul: ${M.vormNaam(m)}; hoek ${m.hoek}°.`,
        stappen: [getal(`Hoeveel vrije elektronenparen heeft ${c}?`, `${c} heeft ${M.VALENTIE[m.c]} valentie-elektronen. Elke binding gebruikt er één per streepje (dubbel: 2, drievoudig: 3). Wat overblijft, deel je door 2.`, 'full', m.vp, {marge: 0, antwoord: `(${M.VALENTIE[m.c]} − ${m.lig.reduce((t, l) => t + l[2], 0)}) / 2 = ${m.vp}.`, fout: v => v === M.VALENTIE[m.c] - m.lig.reduce((t, l) => t + l[2], 0) ? 'Dat is het aantal elektronen. Deel nog door 2.' : ''}),
          getal('Wat is het omringingsgetal?', 'Omringingsgetal = aantal gebonden atomen + aantal vrije elektronenparen. Een dubbele of drievoudige binding telt als één.', 'medium', g.n, {marge: 0, antwoord: `${m.lig.length} + ${m.vp} = ${g.n}.`,
            fout: v => v === m.lig.reduce((t, l) => t + l[2], 0) + m.vp ? 'Een dubbele of drievoudige binding telt als één.' : v === m.lig.length ? 'Tel de vrije elektronenparen ook mee.' : ''}),
          keuze('Welke rangschikking hoort erbij?', '2: lineair. 3: vlakke driehoek. 4: tetraëder.', 'altijd', vorm, k, vorm.map(() => `Bepaal eerst het omringingsgetal: ${m.lig.length} gebonden atomen + ${m.vp} vrije paren.`)),
          keuze('Welke ideale bindingshoek hoort daarbij?', 'Lineair 180°, vlakke driehoek 120°, tetraëder 109,5°.', 'medium', hoeken, k, hoeken.map(() => 'Kijk naar de rangschikking die je net hebt gekozen.'), {uitleg: m.vp ? `Door de vrije elektronenparen is de echte hoek iets kleiner: ${m.hoek}°.` : ''})]};
    }
    case 'dipool': {
      const m = g.m, at = [...new Set([m.c, ...m.lig.map(l => l[0])])];
      const st = [keuze('Zijn er polaire bindingen?', 'Bereken ΔEN voor elke soort binding. Groter dan 0,4: polair.', 'full', ['Ja', 'Nee'], g.polaire ? 0 : 1, ['Reken ΔEN nog eens uit.', 'Reken ΔEN nog eens uit.'])];
      if (g.polaire) st.push(keuze('Valt het midden van de δ+ en de δ− samen?', 'Kijk naar de bouw. Is het molecuul symmetrisch (alle liganden gelijk, geen vrije paren), dan heffen de bindingsdipolen elkaar op.', 'medium', ['Ja, de bouw is symmetrisch', 'Nee, er is een δ+-kant en een δ−-kant'], g.dipool ? 1 : 0, ['Draai het molecuul. Zijn alle uiteinden gelijk, zonder vrije paren?', 'Draai het molecuul. Zijn alle uiteinden gelijk, zonder vrije paren?']));
      st.push(keuze('Is het een dipoolmolecuul?', 'Je hebt polaire bindingen nodig én een bouw met een δ+-kant en een δ−-kant.', 'altijd', ['Ja', 'Nee'], g.dipool ? 0 : 1, [M.dipoolUitleg(m), M.dipoolUitleg(m)], {uitleg: M.dipoolUitleg(m)}));
      return {prompt: `<div class="ask">Is dit een dipoolmolecuul?</div><div class="mid">${m.f} (${m.naam})</div><div class="gegeven">${at.map(t => `<span>EN(${M.SYMBOOL[t]}) = ${en(M.EN[t])}</span>`).join('')}</div>`,
        resTekst: `${m.f}: ${g.dipool ? 'wel' : 'geen'} dipoolmolecuul`, beeldTijdens: m.id, ladTijdens: false, ladNa: true, capTitel: naamVan(m.id), capTijdens: `Omringingsgetal ${M.omringingsgetal(m)}: ${M.vormNaam(m)}. Draai het molecuul.`, stappen: st};
    }
    case 'valentie': {
      const d = g.d, tel = {}; d.atomen.forEach(([t]) => tel[t] = (tel[t] || 0) + 1);
      const som = Object.entries(tel).reduce((s, [t, n]) => s + n * M.VAL[t], 0), uitsom = Object.entries(tel).map(([t, n]) => `${n} × ${M.VAL[t]} (${M.SYMBOOL[t]})`).join(' + ');
      const st = [];
      if (d.lading) st.push(getal('Valentie-elektronen van de atomen samen (zonder lading)', 'Het aantal valentie-elektronen van een atoom = het aantal elektronen in de buitenste schil. H 1, C 4, N 5, O 6, S 6, Cl en Br 7.', 'full', som, {marge: 0, antwoord: `${uitsom} = ${som}.`}));
      st.push(getal('Hoeveel valentie-elektronen heeft het deeltje?', d.lading ? `Een negatieve lading betekent extra elektronen, een positieve lading minder. Lading ${LAD(d.lading)}.` : 'Tel de valentie-elektronen van alle atomen op. H 1, C 4, N 5, O 6, S 6, Cl en Br 7.', 'altijd', g.antwoord,
        {marge: 0, antwoord: `${uitsom}${d.lading ? ` ${d.lading < 0 ? '+' : '−'} ${Math.abs(d.lading)}` : ''} = ${g.antwoord}.`, fout: v => d.lading && v === som ? 'Vergeet de lading niet.' : d.lading && v === som + d.lading ? 'Andersom: een negatieve lading betekent extra elektronen.' : ''}));
      const b = M.stabielste(d)[0];
      return {prompt: `<div class="ask">Hoeveel valentie-elektronen heeft dit deeltje?</div><div class="mid">${d.f} (${d.naam})</div>`, resTekst: `${d.f}: ${g.antwoord} valentie-elektronen`, stappen: st, geenBeeld: true,
        lewisNa: {d, ord: [...b.ord], lp: [...b.lp], lading: true}, capNa: `De lewisstructuur van ${d.f}: ${g.antwoord} elektronen = ${g.antwoord / 2} paren.`};
    }
    case 'formeel': {
      const d = g.d, s = g.s, i = g.i, nb = s.ord.reduce((t, o, k) => t + (d.bindingen[k].includes(i) ? o : 0), 0), e = 2 * s.lp[i] + nb, t = d.atomen[i][0];
      return {prompt: `<div class="ask">Wat is de formele lading van het gemarkeerde atoom?</div><div class="mid">${M.SYMBOOL[t]} in ${d.f}</div><div class="gegeven"><span>Typ bijvoorbeeld +1, −1 of 0.</span></div>`,
        resTekst: `${M.SYMBOOL[t]} in ${d.f}: formele lading ${LAD(g.antwoord)}`, lewis: {d, ord: [...s.ord], lp: [...s.lp], lading: false, markeer: i}, lewisNa: {d, ord: [...s.ord], lp: [...s.lp], lading: true}, capNa: 'De formele ladingen staan nu omcirkeld in de structuur.',
        stappen: [getal('Hoeveel elektronen tellen voor dit atoom?', 'Een binding telt voor één elektron, een vrij paar voor twee. Een dubbele binding telt dus voor twee.', 'medium', e, {marge: 0, antwoord: `${s.lp[i]} × 2 + ${nb} = ${e}.`, fout: v => v === 2 * s.lp[i] + 2 * nb ? 'Een binding telt hier maar voor één elektron.' : ''}),
          getal('Formele lading', `Formele lading = valentie-elektronen (${M.SYMBOOL[t]}: ${M.VAL[t]}) − elektronen op het atoom.`, 'altijd', g.antwoord, {marge: 0, antwoord: `${M.VAL[t]} − ${e} = ${LAD(g.antwoord)}.`, fout: v => v === -g.antwoord && v ? 'Het teken klopt niet: valentie-elektronen min de elektronen op het atoom.' : ''})]};
    }
    case 'tekenen': {
      const d = g.d;
      return {prompt: `<div class="ask">Maak de lewisstructuur af.</div><div class="mid">${d.f} (${d.naam})</div>${d.lading ? `<div class="gegeven"><span>lading van het deeltje: ${LAD(d.lading)}</span></div>` : ''}`,
        resTekst: `Lewisstructuur van ${d.f}`, lewis: {d, ...L.leeg(d), interactief: true, lading: false, toonOktet: R.support !== 'none'},
        stappen: [{titel: 'Teken de bindingen en de vrije elektronenparen', hint: 'Stappenplan: 1. geef elk atoom zo veel mogelijk zijn covalentie (dubbele of drievoudige bindingen). 2. Vul aan tot een oktet (H: twee). 3. Controleer de formele ladingen: samen zijn ze de lading van het deeltje.', toon: 'altijd', soort: 'lewis'}]};
    }
    case 'grens': {
      const d = g.d, mini = st => { const div = document.createElement('div'); L.teken(div, d, st.ord, st.lp, {toonLading: true, label: 'lewisstructuur'}); return `<span class="lewis-mini">${div.innerHTML}</span>`; };
      const goed = g.goed ? g.B : g.A, slecht = g.goed ? g.A : g.B, reden = slecht.score[0] > goed.score[0] ? 0 : 1, redenen = ['Deze structuur heeft minder formele ladingen.', 'Hier zit de minlading op het atoom met de grootste elektronegativiteit.', 'Deze structuur heeft meer dubbele bindingen.'];
      return {prompt: `<div class="ask">Welke lewisstructuur is het stabielst?</div><div class="mid">${d.f} (${d.naam})</div><div class="gegeven">${[...new Set(d.atomen.map(a => a[0]))].filter(t => t !== 'h').map(t => `<span>EN(${M.SYMBOOL[t]}) = ${en(M.EN[t])}</span>`).join('')}</div>`,
        resTekst: `${d.f}: stabielste structuur gekozen`, geenBeeld: true, lewisNa: {d, ord: [...goed.ord], lp: [...goed.lp], lading: true}, capNa: 'De stabielste structuur.',
        stappen: [keuze('Kies de stabielste structuur', 'Eerst: zo min mogelijk formele ladingen. Daarna: een minlading op het atoom met de grootste EN.', 'altijd', [`Structuur A${mini(g.A)}`, `Structuur B${mini(g.B)}`], g.goed, ['Tel de formele ladingen in beide structuren.', 'Tel de formele ladingen in beide structuren.']),
          keuze('Waarom?', 'Vergelijk eerst het aantal formele ladingen.', 'medium', redenen, reden, redenen.map((_, k) => k === 2 ? 'Het aantal bindingen is geen regel voor stabiliteit.' : 'Tel de formele ladingen in beide structuren nog eens.'))]};
    }
    case 'cel': {
      const c = g.c, wat = g.wat === 'Z' ? `Hoeveel ${c.eenheid || 'atomen'} horen bij één eenheidscel?` : 'Wat is het coördinatiegetal (aantal naaste buren)?';
      return {prompt: `<div class="ask">${wat}</div><div class="mid">${c.naam} (bijvoorbeeld ${c.vb})</div>`, resTekst: `${c.naam}: ${g.wat === 'Z' ? 'Z' : 'coördinatiegetal'} = ${g.antwoord}`,
        beeldTijdens: CEL_BEELD[{'kubisch vlakgecentreerd (fcc)': 'fcc', 'kubisch ruimtelijk gecentreerd (bcc)': 'bcc', steenzoutstructuur: 'steenzout'}[c.naam]] || null, cel: true,
        capTijdens: 'De paarse kubus is één eenheidscel. Draai het rooster om goed te tellen.', capTitel: c.naam,
        stappen: [getal(g.wat === 'Z' ? 'Tel de deeltjes per cel' : 'Tel de naaste buren', g.wat === 'Z' ? 'Hoekpunt telt voor ⅛, ribbe voor ¼, vlak voor ½, binnenin voor 1. Bij NaCl tel je de Na⁺-ionen (of de Cl⁻-ionen).' : 'Kies één deeltje en tel de deeltjes die het dichtst bij liggen, op dezelfde afstand.', 'altijd', g.antwoord,
          {marge: 0, fout: v => g.wat === 'Z' && v === 8 ? 'Een hoekpunt hoort bij 8 cellen: het telt maar voor ⅛.' : g.wat === 'Z' && v === 14 ? 'Hoekpunten tellen voor ⅛ en vlakken voor ½.' : '', antwoord: g.wat === 'Z' ? {fcc: '8 × ⅛ + 6 × ½ = 4.', bcc: '8 × ⅛ + 1 = 2.'}[c.naam.match(/fcc|bcc/)?.[0]] || '' : ''})]};
    }
    case 'dichtheid': {
      const d = g.d, V = (d.a * 1e-10) ** 3;
      return {prompt: `<div class="ask">Bereken de dichtheid in g cm⁻³.</div><div class="mid">${d.stof} (${d.f}), ${d.cel === 'steenzout' ? 'steenzoutstructuur' : d.cel}</div>
        <div class="gegeven"><span>Z = ${d.Z}</span><span>M = ${komma(d.M)} g mol⁻¹</span><span>a = ${komma(d.a, 1)} pm</span><span>N<sub>A</sub> = 6,022 × 10²³ mol⁻¹</span><span>1 pm = 10⁻¹⁰ cm</span></div>`,
        resTekst: `${d.stof}: ρ = ${komma(g.antwoord)} g cm⁻³`, beeldTijdens: CEL_BEELD[d.cel] || null, cel: true,
        capTitel: `${d.cel === 'steenzout' ? 'Steenzoutstructuur' : d.cel + '-rooster'} (voorbeeld: ${M.stof(CEL_BEELD[d.cel]).naam.toLowerCase()})`, capTijdens: 'De paarse kubus is één eenheidscel.',
        stappen: [getal('Volume van de cel (in cm³)', `a = ${komma(d.a, 1)} pm = ${komma(d.a / 100, 3)} × 10⁻⁸ cm. Het volume is a³. Typ bijvoorbeeld 4,72e-23.`, 'full', V, {eenheid: 'cm³', fout: v => Math.abs(v / V - 1e30) < 1e29 || Math.abs(v / V - 1e-30) < 1e-31 ? 'Reken a eerst om naar cm.' : ''}),
          getal('Dichtheid', 'ρ = Z · M / (N_A · a³), met a³ in cm³.', 'altijd', g.antwoord, {eenheid: 'g cm⁻³', fout: v => M.isGoed(v, g.antwoord / d.Z) ? 'Vergeet Z niet: er zitten meer deeltjes in één cel.' : M.isGoed(v, g.antwoord * 1e30, .05) || M.isGoed(v, g.antwoord * 1e-30, .05) ? 'Reken a om naar cm: 1 pm = 10⁻¹⁰ cm.' : '', antwoord: `ρ = ${d.Z} × ${komma(d.M)} / (6,022 × 10²³ × ${M.komma(V * 1e23, 3)} × 10⁻²³) = ${komma(g.antwoord)} g cm⁻³.`})]};
    }
    case 'roosterenergie': {
      const ionen = [...new Set(g.keus.flatMap(([, k, a]) => [k, a]))];
      return {prompt: `<div class="ask">Welk zout heeft de grootste roosterenergie?</div><div class="mid">${g.keus.map(z => z[0]).join(' · ')}</div>
        <div class="gegeven">${ionen.map(i => `<span>r(${i}) = ${M.IONEN[i][1]} pm</span>`).join('')}</div>`,
        resTekst: `Grootste roosterenergie: ${g.keus[g.goed][0]}`, beeldNa: g.keus[g.goed][0] === 'MgO' ? 'mgo' : 'nacl',
        stappen: [keuze('Welk zout?', 'De ionbinding is sterker bij grotere ladingen (q₊·q₋) en een kleinere afstand (r₊ + r₋). Kijk eerst naar de ladingen.', 'altijd', g.keus.map(z => z[0]), g.goed,
          g.keus.map(z => `${z[0]}: q₊·q₋ = ${M.IONEN[z[1]][0] * M.IONEN[z[2]][0]}, r₊ + r₋ = ${M.IONEN[z[1]][1] + M.IONEN[z[2]][1]} pm. Vergelijk met de andere zouten.`),
          {uitleg: g.keus.map(z => `${z[0]}: ${M.IONEN[z[1]][0] * M.IONEN[z[2]][0]} / ${M.IONEN[z[1]][1] + M.IONEN[z[2]][1]}`).join(' · ')})]};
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
    else if (s.soort === 'lewis') html += af ? '' : `<div class="actions"><button type="button" class="btn" id="lchk">Controleer</button>${R.support !== 'none' ? '<button type="button" class="btn sec" id="lvul">Vul aan tot oktet</button>' : ''}<button type="button" class="btn sec" id="lnul">Begin opnieuw</button></div>${R.support === 'full' ? '<div id="lstat"></div>' : ''}<p class="small">Klik in het beeld op een binding (enkel, dubbel, drievoudig) of een atoom (vrij paar erbij). Met het toetsenbord: Tab en Enter.</p>`;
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
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in. Gebruik een komma, of typ bijvoorbeeld 4,72e-23.'; return; }
    if (!M.antwoordGoed(v, s.juist, s.marge)) { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fout ? s.fout(v) : ''} Probeer het nog eens.`; return; }
    s.ingevuld = inp.value; s.goedTekst = s.antwoord || ''; stapGoed(i);
  }));
  if ($('#lchk')) {
    const i = Q.stappen.findIndex(s => s.soort === 'lewis'), s = Q.stappen[i], d = Q.g.d, fb = $('#fb' + i);
    LS.naTekenen = c => { if ($('#lstat')) $('#lstat').innerHTML = lewisTelling(d, c, LS.lading); };
    LS.naTekenen(M.lewisCheck(d, LS.ord, LS.lp));
    $('#lchk').onclick = () => {
      const o = lewisOordeel(d, LS.ord, LS.lp);
      if (o.ok) { s.goedTekst = o.html; LS.interactief = false; LS.lading = true; stapGoed(i); return; }
      Q.fout = true; fb.className = 'fb ' + (o.geldig ? 'hint' : 'bad'); fb.innerHTML = `<b>${o.geldig ? 'Bijna.' : 'Nog niet goed.'}</b> ${o.html}`;
    };
    if ($('#lvul')) $('#lvul').onclick = () => { LS.lp = L.vulAan(d, LS.ord); tekenLewis(); };
    $('#lnul').onclick = () => { Object.assign(LS, L.leeg(d)); tekenLewis(); fb.className = 'fb'; fb.textContent = ''; };
  }
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) {
    const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon);
    if (Q.lewisNa) { zetLewis(Q.lewisNa); caption(Q.g.d.f, Q.capNa || ''); }
    else if (Q.lewis) { LS.interactief = false; LS.lading = true; LS.toonOktet = false; tekenLewis(); caption(Q.g.d.f, 'Klaar. De formele ladingen staan omcirkeld.'); }
    else if (Q.beeldNa) { zetBeeld({id: Q.beeldNa, verborgen: false, f: 0, opnieuw: true}); if (M.mol(Q.beeldNa)) zetLad(Q.ladNa !== false); caption(naamVan(Q.beeldNa), Q.capNa || faseTekst(M.stof(Q.beeldNa), 0)); }
    else if (Q.ladNa) { zetLad(true); caption(naamVan(BE.id), M.dipoolUitleg(M.mol(BE.id))); }
    else if (Q.beeldTijdens && Q.faseNa) { zetBeeld({f: Q.faseNa}); caption(naamVan(BE.id), faseTekst(M.stof(BE.id), Q.faseNa)); }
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
zetBeeld({id: M.lewis(startStof) ? 'nacl' : startStof, opnieuw: true});
zetNiveau(NIV);
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
