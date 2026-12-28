/* =====================================================================
   Organische naamgeving (havo/vwo) – de app: Vrij proberen, Uitleg, Oefenen
   Naamgeving en nakijken staan in model.js; tekenen in tekening.js.
   ===================================================================== */
import * as M from './model.js';
import * as T from './tekening.js';
import * as S from './stereo.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'naamgeving';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };

/* ---------- beeld ---------- */
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function geenBeeld(tekst) { $('#beeld').hidden = true; $('#leeg').hidden = false; $('#leegtekst').textContent = tekst; }
function toonSvg(html) { $('#leeg').hidden = true; $('#beeld').hidden = false; $('#beeld').innerHTML = html; }
const tekenStof = (spec, r, metKeten, label) => toonSvg(T.svg(spec, {keten: metKeten && r?.ok ? r.keten : null, label: label || (r?.ok ? `structuurformule van ${r.naam}` : 'structuurformule')}));

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const zoek = new URLSearchParams(location.search);
const NIVEAUS = [{id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo', extra: 'alkynen, aldehyden en ketonen, twee soorten groepen en stereo-isomerie'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
const VWO = () => NIV === 'vwo';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  if (t === 'uitleg') gaStap(Math.min(W, walk().length - 1));
  if (t === 'vrij') toonVrij();
  if (t === 'oefen' && !Q) { tekenStof(VOORBEELDEN[0][1], M.benoem(VOORBEELDEN[0][1]), true); caption('Leerpad', 'Kies een onderdeel. Rechts verschijnt bij elke vraag de structuurformule.'); }
  render();
}
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {...lees('instellingen', {}), niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (W >= walk().length) W = 0;
  render();
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { Q = null; R = null; Niveau.bewaar(NIVEAUS, b.dataset.n); zetNiveau(b.dataset.n); if (TAB === 'uitleg') gaStap(W); if (TAB === 'vrij') toonVrij(); });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen: zelf een molecuul bouwen, of een ring kiezen
   ===================================================================== */
const s1 = (n, groepen = [], bindingen = {}) => ({n, groepen, bindingen});
const VOORBEELDEN = [
  ['2-methylbutaan', s1(4, [{p: 2, g: 'me'}])],
  ['3-methylpentaan (langste keten!)', s1(4, [{p: 2, g: 'et'}])],
  ['2-broom-3-chloorbutaan', s1(4, [{p: 2, g: 'Br'}, {p: 3, g: 'Cl'}])],
  ['but-2-een', s1(4, [], {2: 2})],
  ['ethanol', s1(2, [{p: 1, g: 'OH'}])],
  ['propaan-2-ol', s1(3, [{p: 2, g: 'OH'}])],
  ['ethaan-1,2-diol (glycol)', s1(2, [{p: 1, g: 'OH'}, {p: 2, g: 'OH'}])],
  ['propaan-2-amine', s1(3, [{p: 2, g: 'NH2'}])],
  ['ethaanzuur (azijnzuur)', s1(2, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}])],
  ['ethylethanoaat', s1(2, [{p: 1, g: 'O'}, {p: 1, g: 'OEt'}])],
  ['propanon (aceton)', s1(3, [{p: 2, g: 'O'}]), true],
  ['butanal', s1(4, [{p: 1, g: 'O'}]), true],
  ['2-hydroxypropaanzuur (melkzuur)', s1(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'OH'}]), true],
  ['aminoethaanzuur (glycine)', s1(2, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'NH2'}]), true],
  ['ethyn', s1(2, [], {1: 3}), true],
  ['cis-but-2-een', {...s1(4, [], {2: 2}), stereo: {2: 'cis'}}, true],
  ['trans-1,2-dichlooretheen', {...s1(2, [{p: 1, g: 'Cl'}, {p: 2, g: 'Cl'}], {1: 2}), stereo: {1: 'trans'}}, true],
  ['butaan-2-ol (spiegelbeeld)', s1(4, [{p: 2, g: 'OH'}]), true],
  ['2-aminopropaanzuur (alanine)', s1(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'NH2'}]), true],
  ['3-chloorbutaan-2-ol (twee *)', s1(4, [{p: 2, g: 'OH'}, {p: 3, g: 'Cl'}]), true],
];
let V = lees('vrij', null);
if (!V || !V.spec || !(V.spec.n >= 1)) V = {modus: 'bouw', spec: structuredClone(VOORBEELDEN[1][1]), ring: 'mc6'};
const opt = (lijst, gekozen) => lijst.map(([w, t]) => `<option value="${esc(w)}" ${String(w) === String(gekozen) ? 'selected' : ''}>${esc(t)}</option>`).join('');
const GNAAM = Object.fromEntries(M.GROEPEN);
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Bouw een molecuul: kies de lengte van de keten, de bindingen en de groepen. Het lab zoekt de hoofdketen, nummert en geeft de naam, met elke stap erbij. Probeer ook een zijtak op C2: is de keten dan nog de langste?</p></div></details></div>
    <div class="seg" role="group" aria-label="Wat wil je doen?"><button type="button" data-m="bouw" aria-pressed="${V.modus === 'bouw'}">Keten bouwen</button><button type="button" data-m="ring" aria-pressed="${V.modus === 'ring'}">Ringen</button></div>
    <div id="vrijin" style="margin-top:12px"></div></section>
    <section class="card"><h3>Naam en stappenplan</h3><div id="uitw" class="uitwerking" aria-live="polite"></div></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { V.modus = b.dataset.m; bewaar('vrij', V); renderVrij(); });
  V.modus === 'ring' ? vrijRing() : vrijBouw();
}
function vrijBouw() {
  const s = V.spec, n = s.n, bind = s.bindingen || (s.bindingen = {});
  const gsoorten = M.GROEPEN.filter(([g]) => VWO() || true).map(([g, t]) => [g, t]);
  $('#vrijin').innerHTML = `<div class="vrijform">
    <div><label for="vvb">Begin met een voorbeeld</label><select id="vvb"><option value="">kies een voorbeeld…</option>${opt(VOORBEELDEN.filter(x => !x[2] || VWO()).map(([t], i) => [i, t]), '')}</select></div>
    <div class="rij"><div><label for="vn">Aantal C-atomen in de keten</label><select id="vn">${opt(Array.from({length: 10}, (_, i) => [i + 1, String(i + 1)]), n)}</select></div>
      <div><label for="vwis">&nbsp;</label><button type="button" class="btn sec" id="vwis" style="width:100%">Alles wissen</button></div></div>
    ${n > 1 ? `<fieldset class="bindrij"><legend>Bindingen in de keten</legend>${Array.from({length: n - 1}, (_, k) => k + 1).map(i => `<label>C${i}–C${i + 1} <select data-b="${i}">${opt([[1, 'enkel'], [2, 'dubbel'], [3, 'drievoudig']], bind[i] || 1)}</select></label>`).join('')}</fieldset>` : ''}
    ${stereoKeuze(s)}
    <fieldset class="bindrij"><legend>Groep toevoegen</legend>
      <label>groep <select id="vg">${opt(gsoorten, V.laatste || 'me')}</select></label>
      <label>op <select id="vp">${opt(Array.from({length: n}, (_, i) => [i + 1, `C${i + 1}`]), Math.min(V.plek || 1, n))}</select></label>
      <button type="button" class="btn" id="vadd">Voeg toe</button></fieldset>
    ${s.groepen.length ? `<ul class="glijst">${s.groepen.map((x, i) => `<li><span>C${x.p}: ${esc(GNAAM[x.g])}</span><button type="button" class="link" data-del="${i}" aria-label="Verwijder ${esc(GNAAM[x.g])} op C${x.p}">verwijder</button></li>`).join('')}</ul>` : '<p class="small">Nog geen groepen: dit is een onvertakte keten.</p>'}
  </div>`;
  const opslaan = () => { bewaar('vrij', V); vrijBouw(); };
  $('#vvb').onchange = e => { if (e.target.value === '') return; V.spec = structuredClone(VOORBEELDEN[+e.target.value][1]); opslaan(); };
  $('#vn').onchange = e => { const m = +e.target.value; s.n = m; s.groepen = s.groepen.filter(x => x.p <= m); Object.keys(bind).forEach(k => { if (+k >= m) delete bind[k]; }); opslaan(); };
  $('#vwis').onclick = () => { V.spec = {n: s.n, groepen: [], bindingen: {}}; opslaan(); };
  $('#vrijin').querySelectorAll('[data-b]').forEach(x => x.onchange = () => { const v = +x.value; if (v === 1) delete bind[x.dataset.b]; else bind[x.dataset.b] = v; if (v !== 2 && s.stereo) delete s.stereo[x.dataset.b]; opslaan(); });
  $('#vrijin').querySelectorAll('[data-st]').forEach(x => x.onchange = () => { s.stereo ||= {}; if (x.value) s.stereo[x.dataset.st] = x.value; else delete s.stereo[x.dataset.st]; opslaan(); });
  $('#vadd').onclick = () => { V.laatste = $('#vg').value; V.plek = +$('#vp').value; s.groepen.push({p: V.plek, g: V.laatste}); opslaan(); $('#vadd').focus(); };
  $('#vrijin').querySelectorAll('[data-del]').forEach(b => b.onclick = () => { s.groepen.splice(+b.dataset.del, 1); opslaan(); });
  toonBouw();
}
function stereoKeuze(s) {
  if (!VWO()) return '';
  const r = M.benoem(s); if (!r.ok) return '';
  const a = S.analyse(s, r); if (!a.ct.length) return '';
  return `<fieldset class="bindrij"><legend>Ruimtelijke bouw (cis-trans)</legend>${a.ct.map(c => `<label>C${c.i}=C${c.i + 1} <select data-st="${c.i}">${opt([['', 'niet gekozen'], ['cis', 'ketendelen aan dezelfde kant'], ['trans', 'ketendelen aan weerszijden']], (s.stereo || {})[c.i] || '')}</select></label>`).join('')}</fieldset>`;
}
/* het stereo-deel van de uitwerking, en een tweede tekening */
function stereoTekst(a) {
  const st = [];
  st.push(a.ct.length ? `<b>Cis-trans:</b> ja, bij de dubbele binding ${a.ct.map(c => `C${c.i}=C${c.i + 1}`).join(' en ')} (in de getekende keten). Beide C-atomen van de dubbele binding hebben twee verschillende groepen.${a.ct.some(c => !c.wat) ? ' Kies hierboven de ruimtelijke bouw.' : a.ct.length === 1 ? ` Dit is de <b>${a.ct[0].wat}</b>-vorm.` : ''}` : '<b>Cis-trans:</b> nee. ' + (a.r.d.een.length ? 'Een van de C-atomen van de dubbele binding heeft twee dezelfde groepen.' : 'Er is geen C=C.'));
  st.push(a.ch.length ? `<b>Asymmetrische C-atomen</b> (*): ${a.ch.length} (${a.chNummers.join(', ')}). Zo'n C-atoom heeft vier verschillende groepen: er bestaan twee spiegelbeeldisomeren.` : '<b>Asymmetrische C-atomen:</b> geen. Geen enkel C-atoom heeft vier verschillende groepen.');
  st.push(`<b>Stereo-isomeren:</b> maximaal 2<sup>${a.ct.length + a.ch.length}</sup> = ${a.max}.${a.ch.length >= 2 ? ' Is het molecuul symmetrisch, dan kunnen het er minder zijn.' : ''}`);
  return st;
}
function tekenMetStereo(spec, r, a, metKeten = true) {
  const hoofd = T.svg(spec, {keten: metKeten ? r.keten : null, sterren: a?.ch, label: `structuurformule van ${a?.naam || r.naam}`});
  let extra = '', lbl = '';
  if (a?.ct.length && a.ct[0].wat) { extra = S.alkeenSvg(spec, a.ct[0], {label: `ruimtelijke bouw: ${a.ct[0].wat}`}); lbl = `Rond de dubbele binding: ${a.ct[0].wat}`; }
  else if (a?.ch.length) { extra = S.spiegelSvg(spec, a.ch[0], {label: 'asymmetrisch C-atoom en spiegelbeeld'}); lbl = 'Asymmetrisch C-atoom en zijn spiegelbeeld (wig: naar je toe, streepjes: van je af)'; }
  if (!extra) return toonSvg(hoofd);
  toonSvg(`<div class="ng-twee"><div>${hoofd}</div><div style="flex-direction:column">${extra}<span class="lbl">${lbl}</span></div></div>`);
}
function toonBouw() {
  const s = V.spec, r = M.benoem(s), uitw = $('#uitw');
  if (!r.ok) {
    uitw.innerHTML = `<div class="fb hint"><b>Dit kan zo niet.</b> ${esc(r.fout)}</div>`;
    try { tekenStof(s, null, false); } catch (e) { geenBeeld('Deze structuur kan het lab niet tekenen.'); }
    caption('Geen naam', r.fout); return;
  }
  const a = VWO() ? S.analyse(s, r) : null;
  uitw.innerHTML = `<p class="naamgroot">${esc(a ? a.naam : r.naam)}</p><p class="small">Molecuulformule ${r.formule} · stofklasse: ${r.klasse}${VWO() || !['al', 'on'].includes(r.hoofd) ? '' : ' (vwo-stof)'}</p><ol>${r.stappen.map(t => `<li>${t}</li>`).join('')}</ol>${a ? `<h4>Stereo-isomerie</h4><ul>${stereoTekst(a).map(t => `<li>${t}</li>`).join('')}</ul>` : ''}`;
  if (a) tekenMetStereo(s, r, a); else tekenStof(s, r, true);
  caption(esc(r.naam), `De gekleurde band is de hoofdketen; de paarse cijfers zijn de nummers. ${r.formule}.`);
}
function vrijRing() {
  $('#vrijin').innerHTML = `<div class="vrijform"><div><label for="vr">Kies een ringverbinding</label><select id="vr">${opt(M.RINGEN.map(x => [x.id, x.naam]), V.ring)}</select></div></div>`;
  $('#vr').onchange = e => { V.ring = e.target.value; bewaar('vrij', V); toonRing(); };
  toonRing();
}
function toonRing() {
  const g = M.RINGEN.find(x => x.id === V.ring) || M.RINGEN[0];
  $('#uitw').innerHTML = `<p class="naamgroot">${g.naam}</p><p class="small">Molecuulformule ${g.f}</p><ol>
    <li>Een ring van ${g.m} C-atomen heet <b>cyclo</b> + de stam: cyclo${M.STAM[g.m]}${g.een ? 'een' : 'aan'}.</li>
    ${g.sub ? `<li>${g.sub.length === 1 ? 'Met één zijgroep is een nummer niet nodig: de zijgroep zit altijd op C1.' : 'Met twee zijgroepen nummer je zo dat de nummers zo laag mogelijk zijn: begin bij een zijgroep en tel de kortste kant op.'}</li>` : ''}
    ${g.sub?.some(x => x[1] === 'OH') ? '<li>De OH-groep geeft de uitgang -ol. Bij een ring zonder plaatsnummer: cyclohexanol.</li>' : ''}
    <li>Een cycloalkaan heeft de formule CₙH₂ₙ: evenveel H als een alkeen met evenveel C. Het zijn isomeren.</li></ol>`;
  toonSvg(T.ringSvg(g, {label: `ringstructuur van ${g.naam}`}));
  caption(g.naam, `${g.f}. Elk hoekpunt is een C-atoom.`);
}
function toonVrij() { if (V.modus === 'ring') toonRing(); else if ($('#uitw')) toonBouw(); else { const r = M.benoem(V.spec); if (r.ok) VWO() ? tekenMetStereo(V.spec, r, S.analyse(V.spec, r)) : tekenStof(V.spec, r, true); } }

/* =====================================================================
   Uitleg
   ===================================================================== */
const WALK = [
  {id: 'a-structuur', t: 'Structuurformules', s: s1(2), p: 'Een <b>structuurformule</b> laat alle atomen en bindingen zien. Een C-atoom heeft altijd vier bindingen, een H-atoom één, een O-atoom twee, een N-atoom drie en een halogeenatoom (F, Cl, Br, I) één. Een streepje is één gemeenschappelijk elektronenpaar. Rechts: ethaan, C₂H₆.'},
  {id: 'a-alkanen', t: 'Alkanen: de stam', s: s1(6), p: 'Alkanen hebben alleen enkele bindingen: C<sub>n</sub>H<sub>2n+2</sub>. De naam is de <b>stam</b> plus <b>-aan</b>. Stammen: 1 meth, 2 eth, 3 prop, 4 but, 5 pent, 6 hex, 7 hept, 8 oct, 9 non, 10 dec. Rechts: hexaan, C₆H₁₄.'},
  {id: 'a-vertakt', t: 'Vertakte alkanen', s: s1(4, [{p: 2, g: 'me'}]), p: 'Bij een vertakte keten zoek je eerst de <b>hoofdketen</b>: de langste keten. De rest zijn <b>zijgroepen</b>: methyl (–CH₃), ethyl (–C₂H₅), propyl (–C₃H₇). Nummer de hoofdketen zo dat de zijgroep een zo laag mogelijk nummer krijgt. Rechts: 2-methylbutaan. Het nummer mag hier ook weg: op C1 wordt de keten langer en C3 is van de andere kant ook C2. Dus methylbutaan is ook goed.'},
  {id: 'a-langste', t: 'De langste keten', s: s1(4, [{p: 2, g: 'et'}]), p: 'Pas op: de langste keten loopt niet altijd recht. Hier lijkt het butaan met een ethylgroep. Maar via de zijtak is de keten vijf C-atomen lang. De naam is dus 3-methylpentaan, niet 2-ethylbutaan. Tel altijd alle routes.'},
  {id: 'a-meer', t: 'Meer zijgroepen', s: s1(6, [{p: 2, g: 'me'}, {p: 3, g: 'et'}]), p: 'Komt een zijgroep vaker voor, gebruik dan <b>di-</b>, <b>tri-</b> of <b>tetra-</b>: 2,3-dimethylbutaan. Verschillende zijgroepen zet je op <b>alfabetische volgorde</b>; di- en tri- tellen daarbij niet mee. Nummer zo dat de nummers bij het eerste verschil zo laag mogelijk zijn. Rechts: 3-ethyl-2-methylhexaan.'},
  {id: 'a-alkenen', t: 'Alkenen', s: s1(4, [], {2: 2}), p: 'Een <b>alkeen</b> heeft een dubbele binding C=C: C<sub>n</sub>H<sub>2n</sub>. De uitgang wordt <b>-een</b>, met het nummer van het eerste C-atoom van de dubbele binding: but-2-een. De dubbele binding krijgt een zo laag mogelijk nummer en zit in de hoofdketen. Twee dubbele bindingen: buta-1,3-dieen.'},
  {id: 'a-alkynen', t: 'Alkynen', vwo: true, s: s1(3, [], {1: 3}), p: 'Een <b>alkyn</b> heeft een drievoudige binding C≡C: C<sub>n</sub>H<sub>2n−2</sub>. De uitgang is <b>-yn</b>: propyn, but-2-yn. Ethyn is de stof in een lasbrander.'},
  {id: 'a-halogeen', t: 'Halogeenalkanen', s: s1(4, [{p: 2, g: 'Br'}, {p: 3, g: 'Cl'}]), p: 'Halogeenatomen zijn altijd <b>voorvoegsels</b>: fluor, chloor, broom, jood. Ze tellen mee bij de nummering en de alfabetische volgorde, net als methyl en ethyl. Rechts: 2-broom-3-chloorbutaan. Van beide kanten krijg je 2 en 3; dan krijgt broom (alfabetisch eerst) het laagste nummer.'},
  {id: 'k-groepen', t: 'Karakteristieke groepen', s: s1(3, [{p: 2, g: 'OH'}]), p: 'Een <b>karakteristieke groep</b> geeft een stof zijn eigenschappen. Sommige groepen geven de naam een <b>uitgang</b>: –OH wordt -ol, –NH₂ wordt -amine, –COOH wordt -zuur en een ester -oaat. De hoofdketen is de langste keten waarin de karakteristieke groep zit. Die groep krijgt een zo laag mogelijk nummer.'},
  {id: 'k-alkanolen', t: 'Alkanolen', s: s1(3, [{p: 1, g: 'OH'}]), p: 'Een <b>alkanol</b> heeft een OH-groep. De naam: stam + aan + plaatsnummer + ol: propaan-1-ol en propaan-2-ol zijn verschillende stoffen. Je ziet ook de oudere schrijfwijze met het nummer vooraan, zoals 2-propanol; die telt ook goed. Zonder plaatsnummer: methanol, ethanol. Twee of drie OH-groepen: ethaan-1,2-diol, propaan-1,2,3-triol (glycerol).'},
  {id: 'k-amines', t: 'Amines', s: s1(3, [{p: 2, g: 'NH2'}]), p: 'Een <b>amine</b> heeft een NH₂-groep. De uitgang is <b>-amine</b>: methaanamine, propaan-2-amine. Amines zijn zwakke basen en ruiken vaak naar vis.'},
  {id: 'k-zuren', t: 'Alkaanzuren', s: s1(4, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}]), p: 'Een <b>alkaanzuur</b> heeft een carboxylgroep –COOH. Het C-atoom van die groep hoort bij de hoofdketen en is altijd C1; je schrijft het nummer niet. De uitgang is <b>-zuur</b>: butaanzuur. Azijnzuur heet ethaanzuur. Een methylgroep op C2: 2-methylbutaanzuur.'},
  {id: 'k-esters', t: 'Esters', s: s1(2, [{p: 1, g: 'O'}, {p: 1, g: 'OEt'}]), p: 'Een <b>ester</b> ontstaat uit een alkanol en een alkaanzuur. De naam heeft twee delen: eerst de alkylgroep aan de O (van het alkanol), dan het zuurdeel met <b>-oaat</b>. Uit ethanol en ethaanzuur ontstaat ethylethanoaat. Het C-atoom met de =O hoort bij het zuurdeel en is C1.'},
  {id: 'k-aldehyden', t: 'Aldehyden en ketonen', vwo: true, s: s1(3, [{p: 2, g: 'O'}]), p: 'Een C=O aan het eind van de keten is een <b>aldehyde</b>: uitgang <b>-al</b>, zonder nummer (propanal). Een C=O midden in de keten is een <b>keton</b>: uitgang <b>-on</b> (propanon, pentaan-2-on). Propanon heet ook aceton.'},
  {id: 'k-twee', t: 'Twee soorten groepen', vwo: true, s: s1(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'OH'}]), p: 'Heeft een molecuul twee soorten karakteristieke groepen, dan geeft alleen de <b>belangrijkste</b> de uitgang. Volgorde: zuur, ester, aldehyde, keton, alkanol, amine. De andere groep wordt een voorvoegsel: hydroxy (–OH), amino (–NH₂) of oxo (=O). Rechts: 2-hydroxypropaanzuur (melkzuur). Glycine is aminoethaanzuur.'},
  {id: 's-cistrans', t: 'Cis-trans-isomerie', vwo: true, st: () => ({spec: {...s1(4, [], {2: 2}), stereo: {2: 'cis'}}, ct: true}), p: 'Om een dubbele binding kan een molecuul niet draaien. Zitten aan <b>beide</b> C-atomen van de dubbele binding twee <b>verschillende</b> groepen, dan zijn er twee vormen: <b>cis</b> (de delen van de hoofdketen aan dezelfde kant) en <b>trans</b> (aan weerszijden). Rechts: cis-but-2-een. But-1-een heeft geen cis-trans-isomerie: C1 heeft twee H-atomen.'},
  {id: 's-spiegel', t: 'Spiegelbeeldisomerie', vwo: true, st: () => ({spec: s1(4, [{p: 2, g: 'OH'}]), ch: true}), p: 'Een C-atoom met vier <b>verschillende</b> groepen heet een <b>asymmetrisch C-atoom</b> (aangegeven met *). Het molecuul en zijn spiegelbeeld passen niet op elkaar, zoals je linker- en rechterhand: het zijn twee <b>spiegelbeeldisomeren</b>. Rechts: butaan-2-ol. Op C2 zitten H, OH, CH₃ en C₂H₅. Bij propaan-2-ol zitten twee CH₃-groepen op C2: geen asymmetrisch C-atoom.'},
  {id: 's-aantal', t: 'Hoeveel stereo-isomeren?', vwo: true, st: () => ({spec: s1(4, [{p: 2, g: 'OH'}, {p: 3, g: 'Cl'}]), ch: true}), p: 'Cis-trans-isomerie en spiegelbeeldisomerie heten samen <b>stereo-isomerie</b>: dezelfde structuurformule, een andere ruimtelijke bouw. Elke dubbele binding met cis-trans en elk asymmetrisch C-atoom verdubbelt het aantal mogelijkheden: <b>maximaal 2<sup>n</sup></b>. Rechts: 3-chloorbutaan-2-ol, met twee asymmetrische C-atomen: maximaal 4 stereo-isomeren. Is een molecuul symmetrisch, dan kunnen het er minder zijn.'},
  {id: 'r-cyclo', t: 'Cycloalkanen', ring: 'mc6', p: 'Een ring van C-atomen krijgt het voorvoegsel <b>cyclo</b>: cyclohexaan, C₆H₁₂. Een cycloalkaan heeft twee H-atomen minder dan het alkaan met evenveel C. Rechts: methylcyclohexaan. Met één zijgroep is geen nummer nodig.'},
  {id: 'r-isomeren', t: 'Isomeren', s: s1(3, [{p: 2, g: 'me'}]), p: '<b>Isomeren</b> hebben dezelfde molecuulformule maar een andere structuurformule. Butaan en methylpropaan zijn allebei C₄H₁₀. Ook propaan-1-ol en propaan-2-ol zijn isomeren, en propaanzuur en methylethanoaat (C₃H₆O₂). Isomeren hebben andere namen en andere eigenschappen.',
   pVwo: '<b>Structuurisomeren</b> hebben dezelfde molecuulformule maar een andere structuurformule. Butaan en methylpropaan zijn allebei C₄H₁₀. Ook propaan-1-ol en propaan-2-ol zijn structuurisomeren, en propaanzuur en methylethanoaat (C₃H₆O₂). Structuurisomeren hebben andere namen en andere eigenschappen. Stereo-isomeren zijn ook isomeren, maar die hebben juist dezelfde structuurformule.'},
];
const walk = () => WALK.filter(x => !x.vwo || VWO());
let W = 0;
function gaStap(i) {
  W = i; const w = walk()[W];
  if (w.ring) { const g = M.RINGEN.find(x => x.id === w.ring); toonSvg(T.ringSvg(g, {label: g.naam})); caption(g.naam, w.t); return; }
  if (w.st) { const {spec} = w.st(), r = M.benoem(spec), a = S.analyse(spec, r); tekenMetStereo(spec, r, a); caption(esc(a.naam), `${w.t}. ${r.formule}`); return; }
  const r = M.benoem(w.s); tekenStof(w.s, r, true);
  caption(r.ok ? esc(r.naam) : w.t, `${w.t}. ${r.ok ? r.formule : ''}`);
}
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.vwo || n === 'vwo')}</h3><p>${VWO() && w.pVwo || w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
  <section class="card uitleg"><h2>Stappenplan</h2>
    <ol><li><b>Hoofdgroep:</b> welke karakteristieke groep geeft de uitgang? ${VWO() ? 'Volgorde: ‑zuur, ‑oaat, ‑al, ‑on, ‑ol, ‑amine.' : 'Volgorde: ‑zuur, ‑oaat, ‑ol, ‑amine.'} Geen? Dan ‑aan, ‑een${VWO() ? ' of ‑yn' : ''}.</li>
    <li><b>Hoofdketen:</b> de langste keten met de hoofdgroep (en de dubbele binding). Die geeft de stam.</li>
    <li><b>Nummeren:</b> zo laag mogelijk voor de hoofdgroep, dan de dubbele binding, dan de zijgroepen.</li>
    <li><b>Voorvoegsels:</b> zijgroepen, halogenen${VWO() ? ' en de andere groepen (hydroxy, amino, oxo)' : ''} op alfabetische volgorde, met nummers en di-, tri-.</li>
    <li><b>Naam:</b> voorvoegsels + stam + uitgang. Getallen scheid je met komma's, getallen en letters met een streepje.</li></ol>
    <p class="small">Alkanen en alkenen voor het vmbo staan in het lab <a href="../koolstof/">Aardolie en kunststoffen</a>.</p></section>`;
  $('#wvor').onclick = () => { gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { gaStap(+b.dataset.w); renderUitleg(); });
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(id) {
  const stap = WALK.find(x => x.id === id); if (!stap) return;
  if (stap.vwo && !VWO()) zetNiveau('vwo');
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
  {id: 1, title: 'Stofklassen herkennen', ex: 'alkaan, alkanol, ester …', desc: 'Welke karakteristieke groep zie je?', soort: ['klasse']},
  {id: 2, title: 'Alkanen', ex: '2,3-dimethylpentaan', desc: 'Hoofdketen, zijgroepen en nummers.', soort: ['n:alkaan']},
  {id: 3, title: 'Van naam naar structuur', ex: 'kies de juiste structuur', desc: 'Welke structuurformule hoort bij de naam?', soort: ['s:alkaan', 's:alkeen', 's:halogeen', 's:alkanol']},
  {id: 4, title: 'Alkenen', vwoEx: 'alkenen en alkynen', ex: 'but-2-een', desc: 'De dubbele binding krijgt een nummer.', soort: ['n:alkeen']},
  {id: 5, title: 'Halogeenalkanen', ex: '2-broom-3-chloorbutaan', desc: 'Halogenen als voorvoegsel, op alfabet.', soort: ['n:halogeen']},
  {id: 6, title: 'Alkanolen en amines', ex: 'propaan-2-ol', desc: 'De uitgangen -ol en -amine.', soort: ['n:alkanol', 'n:alkanol', 'n:amine']},
  {id: 7, title: 'Alkaanzuren en esters', ex: 'ethylethanoaat', desc: 'De uitgangen -zuur en -oaat.', soort: ['n:zuur', 'n:ester']},
  {id: 8, title: 'Cycloalkanen', ex: 'methylcyclohexaan', desc: 'Ringen van C-atomen.', soort: ['ring']},
  {id: 9, title: 'Isomeren', ex: 'zelfde molecuulformule', desc: 'Welke stof is een isomeer?', soort: ['isomeer']},
  {id: 10, title: 'Alles door elkaar', ex: 'havo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['klasse', 'n:alkaan', 's:alkanol', 'n:alkeen', 'n:halogeen', 'n:alkanol', 'n:amine', 'n:zuur', 'n:ester', 'ring', 'isomeer']},
  {id: 11, title: 'Aldehyden en ketonen', ex: 'propanal, propanon', desc: 'C=O aan het eind of in de keten.', soort: ['n:aldehyde', 'n:keton'], vwo: true},
  {id: 12, title: 'Twee soorten groepen', ex: '2-hydroxypropaanzuur', desc: 'De belangrijkste groep geeft de uitgang.', soort: ['n:twee'], vwo: true},
  {id: 14, title: 'Stereo-isomerie', ex: 'cis-trans en spiegelbeeld', desc: 'Cis of trans, asymmetrische C-atomen en het aantal stereo-isomeren.', soort: ['st:ct', 'st:ch', 'st:max', 'st:naam'], vwo: true},
  {id: 13, title: 'Alles door elkaar (vwo)', ex: 'vwo', desc: 'Vragen van alle onderdelen.', soort: ['n:alkaan', 'n:alkeen', 'n:halogeen', 'n:alkanol', 'n:zuur', 'n:ester', 'n:aldehyde', 'n:keton', 'n:twee', 's:twee', 'isomeer', 'st:ct', 'st:ch', 'st:max', 'st:naam'], vwo: true},
];
const levels = () => LEVELS.filter(l => !l.vwo || VWO());
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <ol class="path">${L.map((l, k) => { const p = PROG[l.id] || {}; return `${l.vwo && !L[k - 1].vwo ? '<li class="groep">Verder voor vwo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : k + 1}</span>
      <div class="lvtxt"><strong>${l.title}${l.vwoEx && VWO() ? ' en alkynen' : ''}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: []}; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let q, n = 0;
  do { q = bouwVraag(L.soort[Math.floor(Math.random() * L.soort.length)]); n++; } while (n < 10 && (!q || R.gehad.includes(q.sleutel)));
  if (!q) q = bouwVraag('n:alkaan');
  R.gehad.push(q.sleutel);
  Q = q; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  Q.beeld ? Q.beeld(false) : geenBeeld('Kies links de juiste structuur.');
  caption(Q.label, Q.cap || 'Gebruik het stappenplan: hoofdgroep, hoofdketen, nummeren, voorvoegsels.');
  render();
}
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const UITGANGEN = r => {
  const al = VWO() ? ['-aan', '-een', '-yn', '-ol', '-amine', '-zuur', '-oaat', '-al', '-on'] : ['-aan', '-een', '-ol', '-amine', '-zuur', '-oaat'];
  const goed = r.hoofd ? '-' + {zuur: 'zuur', ester: 'oaat', al: 'al', on: 'on', ol: 'ol', amine: 'amine'}[r.hoofd] : r.d.yn.length ? '-yn' : r.d.een.length ? '-een' : '-aan';
  const rest = M.hussel(al.filter(x => x !== goed)).slice(0, 3), opties = [goed, ...rest].sort((a, b) => al.indexOf(a) - al.indexOf(b));
  return {opties, goed: opties.indexOf(goed)};
};
const KLASSEN = () => VWO() ? ['alkaan', 'alkeen', 'alkyn', 'halogeenalkaan', 'alkanol', 'amine', 'alkaanzuur', 'ester', 'aldehyde (alkanal)', 'keton (alkanon)'] : ['alkaan', 'alkeen', 'halogeenalkaan', 'alkanol', 'amine', 'alkaanzuur', 'ester'];
const KLASUITLEG = {alkaan: 'Alleen C, H en enkele bindingen.', alkeen: 'Er zit een C=C in.', alkyn: 'Er zit een C≡C in.', halogeenalkaan: 'Een halogeenatoom (F, Cl, Br, I) aan een alkaan.', alkanol: 'Een OH-groep aan een C-atoom (geen C=O ernaast).', amine: 'Een NH₂-groep.', alkaanzuur: 'Een C-atoom met =O én –OH: de carboxylgroep.', ester: 'Een C-atoom met =O én –O–C.', 'aldehyde (alkanal)': 'Een C=O aan het eind van de keten.', 'keton (alkanon)': 'Een C=O midden in de keten.'};
function naamVraag(r, label) {
  const u = UITGANGEN(r);
  return {sleutel: r.naam, label, resTekst: r.naam,
    beeld: na => tekenStof(r.spec, r, na),
    cap: 'Geef de systematische naam van deze stof.',
    prompt: `<div class="ask">Geef de systematische naam van de stof in het beeld.</div><div class="mid">${r.formule}</div>`,
    na: r,
    stappen: [
      keuze('Op welke uitgang eindigt de naam?', 'Zoek de belangrijkste karakteristieke groep. Geen groep met een uitgang? Kijk dan naar de bindingen in de keten.', 'full', u.opties, u.goed, u.opties.map(() => `Kijk naar de groepen: ${r.hoofd ? 'er zit een groep met een eigen uitgang in' : 'halogenen en alkylgroepen zijn voorvoegsels'}.`)),
      {titel: 'Hoeveel C-atomen heeft de hoofdketen?', hint: `Zoek de langste keten${r.hoofd ? ' waarin de hoofdgroep zit' : ''}${r.d.uns.length ? ' en de meervoudige binding' : ''}. Tel ook door de zijtakken heen.`, toon: 'medium', soort: 'getal', juist: r.n, goedTekst0: `Stam: ${M.STAM[r.n]}-.`},
      {titel: 'Naam', hint: 'Voorvoegsels op alfabet, met nummers en di-, tri-; dan de stam en de uitgang.', toon: 'altijd', soort: 'naam', r},
    ]};
}
function structuurVraag(r, label) {
  const af = M.afleiders(r, 3);
  const opties = M.hussel([r, ...af]), goed = opties.indexOf(r);
  const svgs = opties.map(x => `<span class="optsvg">${T.svg(x.spec, {klein: true, label: `structuur ${opties.indexOf(x) + 1}`})}</span>`);
  return {sleutel: 's' + r.naam, label, resTekst: r.naam,
    beeld: na => na ? tekenStof(r.spec, r, true) : geenBeeld('Kies links de structuurformule die bij de naam hoort.'),
    prompt: `<div class="ask">Welke structuurformule hoort bij deze naam?</div><div class="mid">${esc(r.naam)}</div>`,
    stappen: [keuze('Kies de juiste structuur', `Lees de naam van achter naar voor: de uitgang, de stam (${M.STAM[r.n]} = ${r.n} C), dan de voorvoegsels met hun nummers.`, 'altijd', svgs, goed,
      opties.map(x => x === r ? '' : `Deze structuur heet ${esc(x.naam)}.`), {grid: true, uitleg: r.stappen.at(-1).replace(/<[^>]+>/g, '')})]};
}
function bouwVraag(soort) {
  const vwo = VWO();
  if (soort.startsWith('n:') || soort.startsWith('s:')) {
    const g = soort.slice(2), r = M.GEN[g](g === 'alkeen' || g === 'halogeen' ? vwo : undefined);
    const label = {alkaan: 'alkaan', alkeen: r.d.yn.length ? 'alkyn' : 'alkeen', halogeen: 'halogeenverbinding', alkanol: 'alkanol', amine: 'amine', zuur: 'alkaanzuur', ester: 'ester', aldehyde: 'aldehyde', keton: 'keton', twee: 'twee soorten groepen'}[g];
    return soort[0] === 'n' ? naamVraag(r, label) : structuurVraag(r, label);
  }
  if (soort === 'klasse') {
    const lijst = KLASSEN(), k = lijst[Math.floor(Math.random() * lijst.length)];
    const gen = {alkaan: () => M.GEN.alkaan(), alkeen: () => M.GEN.alkeen(false), alkyn: () => M.benoem({n: 2 + Math.floor(Math.random() * 4), bindingen: {1: 3}, groepen: []}), halogeenalkaan: () => M.GEN.halogeen(false), alkanol: M.GEN.alkanol, amine: M.GEN.amine, alkaanzuur: M.GEN.zuur, ester: M.GEN.ester, 'aldehyde (alkanal)': M.GEN.aldehyde, 'keton (alkanon)': M.GEN.keton}[k];
    let r; for (let t = 0; t < 20; t++) { r = gen(); if (r.klasse === k || (k === 'halogeenalkaan' && r.klasse === 'halogeenalkaan') || (k === 'alkyn' && r.klasse === 'alkyn')) break; }
    const opties = M.hussel(lijst.filter(x => x !== k)).slice(0, 3).concat(k).sort((a, b) => lijst.indexOf(a) - lijst.indexOf(b));
    return {sleutel: 'k' + r.naam, label: 'stofklasse', resTekst: `${r.naam}: ${k}`, beeld: na => tekenStof(r.spec, r, na),
      prompt: `<div class="ask">Tot welke stofklasse hoort de stof in het beeld?</div>`,
      stappen: [keuze('Stofklasse', 'Zoek de karakteristieke groep: C=C, OH, NH₂, COOH, COO, halogeen' + (vwo ? ', C=O' : '') + '.', 'altijd', opties, opties.indexOf(k), opties.map(x => KLASUITLEG[x] ? `${x}: ${KLASUITLEG[x]}` : ''), {uitleg: `${KLASUITLEG[k]} De stof heet ${r.naam}.`})]};
  }
  if (soort === 'ring') {
    const g = M.RINGEN[Math.floor(Math.random() * M.RINGEN.length)];
    const fout = M.hussel(M.RINGEN.filter(x => x.naam !== g.naam)).sort((a, b) => (Math.abs(a.m - g.m) + ((a.sub || []).length !== (g.sub || []).length)) - (Math.abs(b.m - g.m) + ((b.sub || []).length !== (g.sub || []).length))).slice(0, 2).map(x => x.naam).concat(g.naam.startsWith('cyclo') ? g.naam.replace('cyclo', '') : g.naam.replace('cyclo', '')).filter((x, k, a) => x !== g.naam && a.indexOf(x) === k).slice(0, 3);
    const opties = M.hussel([g.naam, ...fout]);
    return {sleutel: 'r' + g.id, label: 'cycloalkaan', resTekst: g.naam, beeld: () => toonSvg(T.ringSvg(g, {label: 'ringstructuur'})),
      prompt: `<div class="ask">Hoe heet de ringverbinding in het beeld?</div>`,
      stappen: [keuze('Naam', 'Tel de C-atomen in de ring: cyclo + stam. Zijgroepen ervoor; bij twee zijgroepen zo laag mogelijk nummeren.', 'altijd', opties, opties.indexOf(g.naam), opties.map(() => `Tel de C-atomen in de ring (${g.m}) en kijk naar de zijgroepen.`), {uitleg: `${g.naam}, ${g.f}.`})]};
  }
  if (soort.startsWith('st:')) return stereoVraag(soort.slice(3));
  if (soort === 'isomeer') {
    const gens = vwo ? ['alkaan', 'alkanol', 'zuur', 'ester', 'aldehyde', 'keton', 'alkeen'] : ['alkaan', 'alkanol', 'zuur', 'ester', 'alkeen'];
    let r, iso;
    for (let t = 0; t < 30 && !iso; t++) { r = M.GEN[gens[Math.floor(Math.random() * gens.length)]](); if (r.n >= 3 || r.hoofd === 'ester') iso = M.isomeer(r, gens); }
    const fout = [];
    for (let t = 0; t < 200 && fout.length < 3; t++) { const q = M.GEN[gens[Math.floor(Math.random() * gens.length)]](); if (q.formule !== r.formule && Math.abs(M.formule(q.spec).tel.C - M.formule(r.spec).tel.C) <= 1 && !fout.some(x => x.naam === q.naam)) fout.push(q); }
    const opties = M.hussel([iso, ...fout]);
    return {sleutel: 'i' + r.naam, label: 'isomeren', resTekst: `${r.naam} en ${iso.naam}`, beeld: na => tekenStof(r.spec, r, na),
      prompt: `<div class="ask">Welke stof is een isomeer van ${esc(r.naam)}?</div><div class="mid">${esc(r.naam)}: ${r.formule}</div>`,
      stappen: [keuze('Kies de isomeer', 'Isomeren hebben dezelfde molecuulformule. Tel C, H en O in elke naam.', 'altijd', opties.map(x => esc(x.naam)), opties.indexOf(iso), opties.map(x => `${esc(x.naam)} is ${x.formule}, niet ${r.formule}.`), {uitleg: `${iso.naam} is ook ${r.formule}.`})]};
  }
}
/* ---------- stereo-isomerie (vwo) ---------- */
const STEREO_VAST = [
  s1(4, [], {2: 2}), s1(5, [], {2: 2}), s1(2, [{p: 1, g: 'Cl'}, {p: 2, g: 'Cl'}], {1: 2}), s1(4, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 4, g: 'O'}, {p: 4, g: 'OH'}], {2: 2}),
  s1(4, [{p: 2, g: 'me'}], {2: 2}), s1(4, [], {1: 2}), s1(3, [{p: 1, g: 'Cl'}], {1: 2}), s1(4, [{p: 1, g: 'OH'}], {2: 2}), s1(5, [{p: 3, g: 'me'}], {2: 2}),
  s1(4, [{p: 2, g: 'OH'}]), s1(3, [{p: 2, g: 'OH'}]), s1(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'OH'}]), s1(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'NH2'}]),
  s1(4, [{p: 2, g: 'Cl'}]), s1(4, [{p: 2, g: 'OH'}, {p: 3, g: 'Cl'}]), s1(6, [{p: 3, g: 'me'}]), s1(4, [{p: 2, g: 'me'}]), s1(5, [{p: 3, g: 'OH'}]), s1(5, [{p: 2, g: 'Br'}, {p: 3, g: 'Br'}]),
  s1(4, [{p: 2, g: 'NH2'}]), s1(5, [{p: 2, g: 'OH'}], {3: 2}), s1(3, [{p: 2, g: 'Cl'}, {p: 1, g: 'F'}]),
];
function stereoStof(filter) {
  for (let t = 0; t < 60; t++) {
    let spec;
    if (Math.random() < .65) spec = structuredClone(STEREO_VAST[Math.floor(Math.random() * STEREO_VAST.length)]);
    else spec = structuredClone(M.GEN[['alkeen', 'halogeen', 'alkanol', 'zuur', 'twee', 'amine'][Math.floor(Math.random() * 6)]](true).spec);
    const r = M.benoem(spec); if (!r.ok || r.twijfel) continue;
    const a0 = S.analyse(spec, r);
    if (a0.ct.length) { spec.stereo = {}; a0.ct.forEach(c => { spec.stereo[c.i] = Math.random() < .5 ? 'cis' : 'trans'; }); }
    const a = S.analyse(spec, r);
    if (filter(a)) return {spec, r, a};
  }
  return null;
}
function stereoVraag(wat) {
  const ja = Math.random() < .55;
  if (wat === 'ct') {
    const x = stereoStof(a => (a.ct.length > 0) === ja && a.r.d.een.length > 0 && a.ct.length <= 1); if (!x) return null;
    const {spec, r, a} = x;
    return {sleutel: 'ct' + r.naam, label: 'cis-trans', resTekst: `${a.naam}: ${a.ct.length ? 'wel' : 'geen'} cis-trans`, beeld: na => na ? tekenMetStereo(spec, r, a) : tekenStof(spec, r, false), extra: stereoTekst(a), cap: 'Kijk naar elk C-atoom: welke groepen zitten eraan? En kan het molecuul om de dubbele binding draaien?',
      prompt: `<div class="ask">Heeft deze stof cis-trans-isomerie?</div><div class="mid">${esc(r.naam)}</div>`,
      stappen: [keuze('Cis-trans-isomerie?', 'Kijk naar beide C-atomen van de dubbele binding. Heeft elk van die C-atomen twee verschillende groepen?', 'altijd', ['ja', 'nee'], a.ct.length ? 0 : 1,
        [a.ct.length ? '' : 'Eén C-atoom van de dubbele binding heeft twee dezelfde groepen (bijvoorbeeld twee H-atomen).', a.ct.length ? 'Beide C-atomen van de dubbele binding hebben twee verschillende groepen.' : ''])]};
  }
  if (wat === 'ch') {
    const x = stereoStof(a => (a.ch.length > 0) === ja && !a.ct.length); if (!x) return null;
    const {spec, r, a} = x;
    return {sleutel: 'ch' + r.naam, label: 'asymmetrisch C', resTekst: `${r.naam}: ${a.ch.length} asymmetrisch`, beeld: na => na ? tekenMetStereo(spec, r, a) : tekenStof(spec, r, false), extra: stereoTekst(a), cap: 'Kijk naar elk C-atoom: welke groepen zitten eraan? En kan het molecuul om de dubbele binding draaien?',
      prompt: `<div class="ask">Hoeveel asymmetrische C-atomen heeft een molecuul van deze stof?</div><div class="mid">${esc(r.naam)}</div>`,
      stappen: [{titel: 'Aantal asymmetrische C-atomen', hint: 'Zoek C-atomen met vier verschillende groepen. Een C-atoom met twee H-atomen of een dubbele binding valt meteen af.', toon: 'altijd', soort: 'getal', juist: a.ch.length, label: 'Aantal', goedTekst0: a.ch.length ? `${a.chNummers.join(' en ')}.` : 'Geen enkel C-atoom heeft vier verschillende groepen.'}]};
  }
  if (wat === 'max') {
    const x = stereoStof(a => a.ct.length + a.ch.length >= 1 && a.ct.length + a.ch.length <= 3); if (!x) return null;
    const {spec, r, a} = x;
    return {sleutel: 'mx' + r.naam, label: 'stereo-isomeren', resTekst: `${r.naam}: maximaal ${a.max}`, beeld: na => na ? tekenMetStereo(spec, r, a) : tekenStof(spec, r, false), extra: stereoTekst(a), cap: 'Kijk naar elk C-atoom: welke groepen zitten eraan? En kan het molecuul om de dubbele binding draaien?',
      prompt: `<div class="ask">Hoeveel stereo-isomeren zijn er maximaal van deze stof?</div><div class="mid">${esc(r.naam)}</div>`,
      stappen: [
        {titel: 'Aantal asymmetrische C-atomen', hint: 'Vier verschillende groepen aan één C-atoom.', toon: 'full', soort: 'getal', juist: a.ch.length, label: 'Aantal'},
        keuze('Is er een dubbele binding met cis-trans-isomerie?', 'Twee verschillende groepen aan beide C-atomen van de C=C.', 'medium', ['ja', 'nee'], a.ct.length ? 0 : 1, ['Kijk naar beide C-atomen van de dubbele binding.', 'Kijk naar beide C-atomen van de dubbele binding.']),
        {titel: 'Maximaal aantal stereo-isomeren', hint: 'Elk asymmetrisch C-atoom en elke cis-trans-binding verdubbelt het aantal: 2ⁿ.', toon: 'altijd', soort: 'getal', juist: a.max, label: 'Aantal', fout: v => v === a.ct.length + a.ch.length ? 'Dat is n. Het aantal is 2ⁿ.' : v === 2 * (a.ct.length + a.ch.length) && a.max !== v ? 'Niet 2 × n, maar 2ⁿ.' : ''}]};
  }
  // st:naam – cis of trans in de naam
  const x = stereoStof(a => a.ct.length === 1 && ['cis', 'trans'].includes(a.ct[0].wat) && !a.ch.length); if (!x) return null;
  const {spec, r, a} = x;
  return {sleutel: 'nm' + a.naam, label: 'cis of trans', resTekst: a.naam, beeld: () => toonSvg(S.alkeenSvg(spec, a.ct[0], {label: 'ruimtelijke bouw rond de dubbele binding'})), extra: stereoTekst(a), naNaam: a.naam,
    cap: 'De ruimtelijke bouw rond de dubbele binding.',
    prompt: `<div class="ask">Geef de volledige naam van deze stof, met cis- of trans-.</div><div class="mid">${r.formule}</div>`,
    stappen: [
      keuze('Cis of trans?', 'Volg de hoofdketen: liggen de twee ketendelen aan dezelfde kant van de C=C (cis) of aan weerszijden (trans)? Zonder keten: kijk naar de groepen die geen H zijn.', 'medium', ['cis', 'trans'], a.ct[0].wat === 'cis' ? 0 : 1, ['Kijk nog eens naar de ligging.', 'Kijk nog eens naar de ligging.']),
      {titel: 'Naam', hint: 'Eerst de naam zonder cis/trans, dan cis- of trans- ervoor.', toon: 'altijd', soort: 'naam', r, antwoordNaam: a.naam, check: t => S.controleerStereoNaam(t, a)}]};
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level), klaar = Q.stap >= Q.stappen.length;
  let html = `<div class="qhead"><span>${levels().indexOf(L) + 1}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${Q.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices${s.grid ? ' svgkeuze' : ''}">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}${s.grid ? ` aria-label="Structuur ${k + 1}"` : ''}>${o}</button>`).join('')}</div>`;
    else if (s.soort === 'getal') html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.label || 'Aantal C-atomen'}</label><input id="in${i}" inputmode="numeric" autocomplete="off" ${af ? `disabled value="${s.juist}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">Naam van de stof</label><input id="in${i}" class="naamin" autocomplete="off" autocapitalize="off" spellcheck="false" ${af ? `disabled value="${esc(s.ingevuld || s.antwoordNaam || s.r.naam)}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? (s.toonFout ? 'bad' : 'good') : ''}" id="fb${i}" aria-live="polite">${af ? (s.toonFout ? `<b>Het goede antwoord:</b> ${esc(s.antwoordNaam || s.r.naam)}.` : `<b>Goed.</b> ${s.goedTekst || ''}`) : ''}</div>`;
    if (i === Q.stappen.length - 1) html += `<div id="nextwrap"></div>`;
    html += `</section>`;
  });
  if (klaar && (Q.na || Q.extra)) html += `<section class="card"><h3>Uitwerking</h3><ol class="uitwerking">${[...(Q.na ? Q.na.stappen : []), ...(Q.extra || [])].map(t => `<li>${t}</li>`).join('')}</ol></section>`;
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; zetTab('oefen'); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = +b.dataset.k, s = Q.stappen[i];
    if (k === s.goed) { s.goedTekst = s.uitleg || ''; stapGoed(i); }
    else { Q.fout = true; (s.fouteKeuzes ||= []).push(k); b.classList.add('no'); b.disabled = true; const fb = $('#fb' + i); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fouten[k] || 'Kies een ander antwoord.'}`; }
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); controleer(+f.dataset.f); }));
  if (!klaar && Q.focus) ($('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`))?.focus();
  if (klaar) eindVraag();
}
function controleer(i) {
  const s = Q.stappen[i], inp = $('#in' + i), fb = $('#fb' + i), tekst = inp.value.trim();
  if (s.soort === 'getal') {
    const v = parseInt(tekst, 10);
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>Geen getal.</b> Typ het aantal C-atomen.'; return; }
    if (v !== s.juist) { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fout?.(v) || (s.label ? 'Tel nog eens.' : v < s.juist ? 'Er is een langere keten. Probeer ook de routes door de zijtakken.' : 'Zo lang is de keten niet. Tel de C-atomen op één doorlopende route.')}`; return; }
    s.goedTekst = s.goedTekst0 || ''; stapGoed(i); return;
  }
  const c = s.check ? s.check(tekst) : M.controleerNaam(tekst, s.r);
  if (c.goed) { s.ingevuld = tekst; const nm = s.antwoordNaam || s.r.naam; s.goedTekst = normaalGelijk(tekst, nm) ? '' : c.ouder ? `Dat is de oudere naam. De naam ${esc(nm)} heeft de voorkeur.` : `De naam ${esc(nm)} is ook goed.`; stapGoed(i); return; }
  if (!tekst) { fb.className = 'fb hint'; fb.innerHTML = '<b>Leeg.</b> Typ een naam.'; return; }
  Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
  if (s.pogingen >= 3) { s.toonFout = true; s.ingevuld = tekst; stapGoed(i); return; }
  fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(c.melding)}${s.pogingen === 2 ? ' Nog één poging; daarna zie je het goede antwoord.' : ''}`;
}
const normaalGelijk = (a, b) => M.normaal(a) === M.normaal(b);
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) { const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon); Q.beeld?.(true); if (Q.na) caption(esc(Q.naNaam || Q.na.naam), `${Q.na.formule}. De gekleurde band is de hoofdketen, met de nummers.`); }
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
