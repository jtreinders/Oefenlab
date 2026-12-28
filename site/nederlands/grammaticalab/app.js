// Grammaticalab — bediening. Inhoud staat in uitleg.js, de zinnen in zinnen-<niveau>.js.
import { ONDERWERPEN, PER_ID, VOORBEELDEN, VNSOORT, ROUTE, maakZin, antwoord, woorden, waarom, stappen,
  vraagOnderwerp, vraagLv, vraagMv, subtype } from './uitleg.js';
import { meng, registreer } from '../taallabs/grammatica/mengen.js';
import { UITLEG_NIVEAUS, NIVEAU_BESCHRIJVING, markeerHtml, zonderMarkering, controleVraag } from './uitleg-niveaus.js';
import '../../gedeeld/uitleghulp.js'; // hulpknoppen in Uitleg
import { HULP as UITLEGHULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const APP = 'grammaticalab';
const MIX = 'mix';
const mixOnderwerp = { id: MIX, naam: 'Alle onderdelen door elkaar' };
const onderwerp = id => id === MIX ? mixOnderwerp : PER_ID[id];
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(`${APP}-${k}`) || 'null') ?? f; } catch { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(`${APP}-${k}`, JSON.stringify(v)); return true; } catch { return false; } };
const NIVEAUS = ['1F', '2F', '3F'];
const NIVEAU_UITLEG = { '1F': 'korte zinnen, gewone volgorde', '2F': 'vragen, inversie, meer werkwoorden', '3F': 'lange zinnen' };
const VNKORT = { p: 'pers.', b: 'bez.', r: 'wederk.', g: 'wederkerig', a: 'aanw.', t: 'betr.', v: 'vrag.', o: 'onbep.' };
const RONDE = 10, GEHAALD = 8, HULP = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
const ROLLAB = { pv: 'pv', wg: 'wg', og: 'ond', lv: 'lv', mv: 'mv', zn: 'zn', lw: 'lw', bn: 'bn', vn: 'vn', ww: 'ww', vz: 'vz', tw: 'tw', vg: 'vg' };
const ROLNAAM = { pv: 'persoonsvorm', wg: 'werkwoordelijk gezegde', og: 'onderwerp', lv: 'lijdend voorwerp', mv: 'meewerkend voorwerp',
  zn: 'zelfstandig naamwoord', lw: 'lidwoord', bn: 'bijvoeglijk naamwoord', vn: 'voornaamwoord', ww: 'werkwoord', vz: 'voorzetsel', tw: 'telwoord', vg: 'voegwoord' };

// ---------- toestand ----------
const standaard = () => ({ tab: 'vrij', oefen: { onderwerp: 'zn', niveau: '1F' }, vrij: { onderwerp: 'zn', niveau: '1F', aantal: 10, ongezien: false },
  uitleg: { onderwerp: 'zn', vb: 0, stap: 0, niveau: '1F', open: {}, antw: {} }, voortgang: {}, herhaal: {}, gezien: [], ronde: { oefen: null, vrij: null } });
// Deellab: <body data-onderwerp="zn"> zet één onderwerp vast. Het hele Grammaticalab heeft dat attribuut niet.
const VAST = PER_ID[document.body.dataset.onderwerp] ? document.body.dataset.onderwerp : null;
const STAAT = VAST ? `staat-${VAST}` : 'staat';
let S = Object.assign(standaard(), lees(STAAT, {}));
S.vrij = { ...S.vrij, ongezien: false };   // ongeziene zinnen staan bij elk bezoek eerst uit
for (const k of ['oefen', 'vrij', 'uitleg']) S[k] = Object.assign(standaard()[k], S[k]);
S.ronde = Object.assign({ oefen: null, vrij: null }, S.ronde);
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
if (UitlegHulp.hervat()) S.tab = 'uitleg'; // terug van een hulplink naar een ander lab
if (VAST) {
  for (const k of ['oefen', 'vrij', 'uitleg']) if (S[k].onderwerp !== VAST) S[k] = { ...standaard()[k], onderwerp: VAST };
  for (const k of ['oefen', 'vrij']) if (S.ronde[k] && S.ronde[k].onderwerp !== VAST) S.ronde[k] = null;
  // Voortgang is gedeeld met het hele Grammaticalab: wat daar gehaald is, telt hier ook, en andersom.
  for (const [k, p] of Object.entries(lees('staat', {}).voortgang || {})) if (k.startsWith(VAST + ':')) S.voortgang[k] = voegSamen(S.voortgang[k], p);
} else {
  for (const o of ONDERWERPEN) for (const [k, p] of Object.entries(lees(`staat-${o.id}`, {}).voortgang || {})) if (k.startsWith(o.id + ':')) S.voortgang[k] = voegSamen(S.voortgang[k], p);
}
function voegSamen(a, b) {
  if (!a) return b; if (!b) return a;
  const uit = { best: Math.max(a.best || 0, b.best || 0) };
  if (a.gehaald || b.gehaald) uit.gehaald = true;
  return uit;
}
const mijnOnderwerpen = () => VAST ? [PER_ID[VAST]] : [...ONDERWERPEN,mixOnderwerp];
let opslagWerkt = bewaar('test', 1);
const opslaan = () => { opslagWerkt = bewaar(STAAT, S); };
let demo = null, speel = null;

// ---------- zinnen laden (per niveau, pas als het nodig is) ----------
const bank = {};
async function laad(niveau) {
  if (!bank[niveau]) bank[niveau] = import(`./zinnen-${niveau}.js`).then(m => m.default);
  return bank[niveau];
}
function bevat(r, doel) { return (' ' + r.k + ' ').includes(' ' + doel + ' '); }
function schud(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function kies(recs, doel, aantal, metOngezien, gezien) {
  let pool = recs.filter(r => bevat(r, doel) && (r.n || metOngezien));
  const vers = pool.filter(r => !gezien.has(r.t));
  if (vers.length >= aantal) pool = vers;
  schud(pool);
  if (doel === 'lv' || doel === 'mv') {
    // Een eerlijke mix: meestal wél een voorwerp, soms niet.
    const sleutel = doel === 'lv' ? 'l' : 'm';
    const met = pool.filter(r => r[sleutel]?.length), zonder = pool.filter(r => !r[sleutel]?.length);
    const nMet = Math.min(met.length, Math.ceil(aantal * 0.65));
    pool = schud([...met.slice(0, nMet), ...zonder.slice(0, aantal - nMet), ...met.slice(nMet)]);
  }
  return pool.slice(0,aantal);
}
function kiesZinnen(recs, doel, aantal, metOngezien, niveau, modus) {
  const gezien = new Set(S.gezien);
  let zinnen;
  if (doel === MIX) {
    const historie = modus === 'oefen' ? (S.herhaal[niveau] || {}) : {};
    // Een zin mag in verschillende categorieën zitten. Gebruik die in deze ronde één keer.
    zinnen = meng(ONDERWERPEN,aantal,historie,bron => kies(recs,bron.id,aantal,metOngezien,gezien),schud,
      r => r.t).map(({bron,item}) => ({ ...item, mixDoel: bron.id }));
  } else zinnen = kies(recs,doel,aantal,metOngezien,gezien);
  S.gezien = [...S.gezien, ...zinnen.map(r => r.t)].slice(-400);
  return zinnen;
}

// ---------- het beeld: de zin ----------
function tekenZin(s, { klikbaar = false, keuze = new Set(), markeer = {}, ok = new Set(), fout = new Set(), zone = new Set(), soorten = false, slot = false } = {}) {
  if (!s) { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de zin.</span></div>'; return; }
  const rollen = Object.keys(markeer);
  const punt = i => s.p[i + 1] === '.' ? `<span class="leesteken" aria-hidden="true">${esc(s.t[i + 1])}</span>` : '';
  const html = s.t.map((w, i) => {
    if (s.p[i] === '.') return '';
    const r = rollen.filter(x => markeer[x]?.includes(i));
    const hoofd = r.at(-1);
    const lab = r.map(x => ROLLAB[x]).join(' + ') + (soorten && s.y[i] && r.includes('vn') ? ` · ${VNKORT[s.y[i]]}` : '') + (soorten && r.includes('zn') && subtype(s, i) ? ` · ${subtype(s, i)}` : '');
    const merk = fout.has(i) ? '<span class="x">✗</span>' : ok.has(i) ? '<span class="v">✓</span>' : '';
    const cls = ['tok', ok.has(i) ? 'ok' : '', fout.has(i) ? 'no' : '', zone.has(i) ? 'hintzone' : ''].filter(Boolean).join(' ');
    const rol = hoofd && !ok.has(i) && !fout.has(i) ? ` data-rol="${hoofd}"` : '';
    const label = `<span class="lab"${hoofd ? ` data-rol="${hoofd}"` : ''}>${merk}${esc(lab)}</span>`;
    const naam = `${w}${lab ? `, ${r.map(x => ROLNAAM[x]).join(' en ')}` : ''}${ok.has(i) ? ', goed' : ''}${fout.has(i) ? ', fout gekozen' : ''}`;
    return klikbaar
      ? `<span class="tokw"><span class="tokrij"><button type="button" class="${cls}" data-i="${i}" aria-pressed="${keuze.has(i)}" aria-label="${esc(naam)}"${rol} ${slot ? 'disabled' : ''}>${esc(w)}</button>${punt(i)}</span>${label}</span>`
      : `<span class="tokw"><span class="tokrij"><span class="${cls}"${rol}>${esc(w)}</span>${punt(i)}</span>${label}</span>`;
  }).join('');
  $('#stage').innerHTML = `<div class="zin" role="group" aria-label="${klikbaar ? 'Klik de woorden aan' : 'Voorbeeldzin'}">${html}</div>`;
  $('#legenda').innerHTML = rollen.filter(x => markeer[x]?.length).map(x => `<span data-rol="${x}"><i class="sw"></i>${ROLLAB[x]} = ${ROLNAAM[x]}</span>`).join('');
}
function bijschrift(titel, tekst, s) {
  const bron = s?.b ? (s.b.startsWith('t') ? `Zin: Tatoeba #${esc(s.b.slice(1).split('~')[0])} · ${esc(s.b.split('~')[1] || '')}` : `Zin: UD ${s.b === 'a' ? 'Alpino' : 'LassySmall'}`) : '';
  $('#caption').innerHTML = `${titel ? `<div class="f">${titel}</div>` : ''}${tekst ? `<div class="hand">${tekst}</div>` : ''}${bron ? `<span class="bron">${bron}</span>` : ''}`;
}
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = t.replace(/<[^>]+>/g, ''); }, 30); }

// ---------- tabbladen ----------
function kiesTab(t) { S.tab = t; stopSpeel(); render(); }
document.querySelectorAll('nav.tabs button').forEach((b, i, alle) => {
  b.addEventListener('click', () => kiesTab(b.dataset.tab));
  b.addEventListener('keydown', e => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return;
    e.preventDefault(); const nb = alle[(i + n + alle.length) % alle.length]; nb.focus(); kiesTab(nb.dataset.tab);
  });
});
function render() {
  const focusId = document.activeElement?.id;
  document.querySelectorAll('nav.tabs button').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === S.tab)); b.tabIndex = b.dataset.tab === S.tab ? 0 : -1; });
  const R = S.ronde[S.tab];
  document.body.classList.toggle('vraag-actief', !!(R && !R.klaar && S.tab !== 'uitleg'));
  ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[S.tab]();
  scoreRegel();
  opslaan();
  if (focusId && document.getElementById(focusId) && document.activeElement === document.body) document.getElementById(focusId).focus();
}
// Keuzelijst: eerst het menu sluiten (blur), dan pas opnieuw tekenen. Anders blijft op een iPhone het menu open staan.
function kiesUit(e, zet) {
  const id = e.target.id;
  zet(); e.target.blur();
  setTimeout(() => { render(); const nw = document.getElementById(id); if (nw && !matchMedia('(pointer: coarse)').matches) nw.focus(); }, 0);
}
function scoreRegel() {
  const R = S.ronde[S.tab];
  $('#score').textContent = R && !R.klaar && S.tab !== 'uitleg' && (R.modus === 'oefen' || R.onderwerp !== MIX) && R.res.length
    ? (R.modus === 'oefen' ? `${R.res.filter(x => x.schoon).length} van ${R.res.length} foutloos` : `${R.res.filter(x => x.goed).length} van ${R.res.length} goed`) : '';
}
const opties = (sel, gemengd = true) => {
  const groepen = [...new Set(ONDERWERPEN.map(o => o.groep))];
  const mix = gemengd ? `<option value="${MIX}" ${sel === MIX ? 'selected' : ''}>${mixOnderwerp.naam}</option>` : '';
  return mix + groepen.map(g => `<optgroup label="${g}">${ONDERWERPEN.filter(o => o.groep === g).map(o => `<option value="${o.id}" ${o.id === sel ? 'selected' : ''}>${o.naam}</option>`).join('')}</optgroup>`).join('');
};
const nivKnoppen = (id, sel) => `<span class="seg nivseg" role="group" aria-label="Niveau" id="${id}">${NIVEAUS.map(n => `<button type="button" data-niv="${n}" aria-pressed="${n === sel}">${n}</button>`).join('')}</span>`;

// ---------- Oefenen ----------
function renderOefen() {
  const R = S.ronde.oefen;
  if (demo) return renderDemo();
  if (R && R.klaar) return renderResultaat(R);
  if (R) return renderVraag(R);
  const o = onderwerp(S.oefen.onderwerp), vg = S.voortgang;
  tekenZin(null); bijschrift('', VAST ? 'Kies een niveau. Bekijk eerst een voorbeeld, of begin meteen.' : 'Kies een onderwerp en een niveau. Bekijk eerst een voorbeeld, of begin meteen.');
  $('#legenda').innerHTML = '';
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2>
    <p>Je oefent tien zinnen. ${o.id === MIX ? 'Onderwerpen die je lastig vindt, krijgen voorrang in de volgende mixronde. ' : ''}Je begint met veel hulp: je zoekt het antwoord in kleine stappen. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <div class="pick keuze">${VAST ? '' : `<label for="o-ond">Onderwerp<select id="o-ond">${opties(o.id)}</select></label>`}
      <div><span class="picklabel">Niveau</span> <span class="small">(${NIVEAU_UITLEG[S.oefen.niveau]})</span><br>${nivKnoppen('o-niv', S.oefen.niveau)}</div></div>
    <div class="actions">${o.id === MIX ? '' : '<button type="button" class="btn sec" id="o-demo">▶ Eerst voordoen</button>'}<button type="button" class="btn" id="o-start">Start oefenen</button></div>
    <p class="small" id="o-info"></p></section>
    <section class="card"><h2>Jouw voortgang</h2>
    <table class="voortgang"><thead><tr><th>Onderwerp</th>${NIVEAUS.map(n => `<th class="c">${n}</th>`).join('')}</tr></thead><tbody>
    ${mijnOnderwerpen().map(x => `<tr><td>${x.naam}</td>${NIVEAUS.map(n => { const p = vg[`${x.id}:${n}`]; return `<td class="c">${p?.gehaald ? '<span class="ok">✓ gehaald</span>' : p ? `${p.best} van ${RONDE}` : '–'}</td>`; }).join('')}</tr>`).join('')}
    </tbody></table><p class="small">Gehaald = 8 van de 10 zinnen zonder fout. Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets. Je voortgang verdwijnt als je de pagina sluit.</b>'}</p></section>`;
  $('#o-ond') && ($('#o-ond').onchange = e => kiesUit(e, () => { S.oefen.onderwerp = e.target.value; }));
  $('#o-niv').querySelectorAll('button').forEach(b => b.onclick = () => { S.oefen.niveau = b.dataset.niv; render(); $(`#o-niv [data-niv="${b.dataset.niv}"]`)?.focus(); });
  $('#o-start').onclick = () => start('oefen');
  if ($('#o-demo')) $('#o-demo').onclick = () => startDemo();
}
async function start(modus) {
  const c = { ...S[modus] };
  const info = t => { const el = $(modus === 'oefen' ? '#o-info' : '#v-info'); if (el) el.textContent = t; };
  info('Zinnen laden…');
  const recs = await laad(c.niveau);
  if (c.niveau !== S[modus].niveau || c.onderwerp !== S[modus].onderwerp || S.ronde[modus]) return;
  const aantal = modus === 'oefen' ? RONDE : (c.aantal || 400);
  const zinnen = kiesZinnen(recs,c.onderwerp,aantal,modus === 'vrij' && c.ongezien,c.niveau,modus);
  if (!zinnen.length) { info('Er zijn nu geen zinnen voor deze keuze.'); return; }
  S.ronde[modus] = { modus, onderwerp: c.onderwerp, niveau: c.niveau, zinnen, i: 0, hulp: 0, reeks: 0, res: [], hints: 0, onbeperkt: modus === 'vrij' && !c.aantal };
  nieuweZin(S.ronde[modus]);
  render();
  $('#left .prompt')?.focus();
}
function route(R) {
  const doel = R.zinnen[R.i].mixDoel || R.onderwerp;
  const volledig = ROUTE[doel];
  if (R.modus === 'vrij' || R.hulp === 2) return [doel];
  if (R.hulp === 1) return volledig.slice(-2);
  return volledig;
}
function nieuweZin(R) {
  const s = maakZin(R.zinnen[R.i]);
  R.q = { stap: 0, route: route(R), keuze: [], poging: 0, fout: false, hint: R.modus === 'oefen' && R.hulp === 0 ? 1 : 0, toon: false, goed: null, klaar: [] };
  R.q.s = R.zinnen[R.i];
  return s;
}
function renderVraag(R) {
  const q = R.q, s = maakZin(q.s), doel = q.route[q.stap], o = PER_ID[doel], hoofd = onderwerp(R.onderwerp);
  const ans = antwoord(s, doel), keuze = new Set(q.keuze);
  const klaarMark = {}; for (const d of q.klaar) klaarMark[d === 'pv' ? 'pv' : d] = antwoord(s, d);
  // hint 2: laat de tussenstappen zien (zinsdelen) of het gebied (woordsoorten)
  const zone = new Set();
  if (q.hint >= 2 && !q.toon) {
    if (['lw', 'bn'].includes(doel)) antwoord(s, 'zn').forEach(i => zone.add(i));
    if (doel === 'pv' || doel === 'wg') s.p.forEach((x, i) => x === 'w' && zone.add(i));
    for (const d of ROUTE[doel === 'og' ? 'og' : doel].slice(0, -1)) if (!q.klaar.includes(d)) klaarMark[d] = antwoord(s, d);
  }
  const beantwoord = q.goed !== null;
  const markeer = beantwoord ? { ...klaarMark, ...(q.goed || q.toon ? { [doel]: ans } : {}) } : klaarMark;
  const fout = new Set(beantwoord && !q.goed ? q.keuze.filter(i => !ans.includes(i)) : (q.poging && !beantwoord ? q.foutKeuze || [] : []));
  tekenZin(s, { klikbaar: true, keuze, markeer, ok: new Set(q.toon || q.goed ? ans : []), fout, zone, slot: beantwoord, soorten: ['vn', 'zn'].includes(doel) && beantwoord });
  bijschrift(o.naam, beantwoord ? waarom(s, doel) : '', s);
  const stapTekst = q.route.length > 1 ? `Stap ${q.stap + 1} van ${q.route.length} · ` : '';
  const dots = R.modus === 'oefen' ? `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k >= R.hulp ? 'on' : ''}"></i>`).join('')} ${HULP[R.hulp]}</span>` : '';
  const totaal = R.onbeperkt ? '' : ` van ${R.zinnen.length}`;
  const hintTeksten = hintsVoor(s,doel,R.niveau);
  const toonHint = q.hint > 0 ? `<div class="fb hint"><b>Hint.</b> ${hintTeksten.slice(0, q.hint).join(' ')}</div>` : '';
  const magHint = !beantwoord && q.hint < hintTeksten.length && !(R.modus === 'oefen' && R.hulp === 2);
  const leegKnop = ['lv', 'mv'].includes(doel) && !beantwoord ? `<button type="button" class="btn sec" id="q-geen">Er is geen ${o.naam.toLowerCase()}</button>` : '';
  const laatsteStap = q.stap === q.route.length - 1, laatsteZin = !R.onbeperkt && R.i === R.zinnen.length - 1;
  const volgende = beantwoord ? `<button type="button" class="btn" id="q-verder">${!laatsteStap ? 'Volgende stap →' : laatsteZin ? 'Bekijk je resultaat' : 'Volgende zin →'}</button>` : '';
  const stappenLijst = q.route.length > 1 ? `<ol class="stappenlijst">${q.route.map((d, k) => `<li class="${k < q.stap || (k === q.stap && beantwoord) ? 'done' : ''} ${k === q.stap ? 'nu' : ''}"><span class="num">${k < q.stap || (k === q.stap && beantwoord) ? '✓' : k + 1}</span>${PER_ID[d].naam}${k < q.stap ? `: <b>${esc(woorden(s, antwoord(s, d)) || 'geen')}</b>` : ''}</li>`).join('')}</ol>` : '';
  $('#left').innerHTML = `<div class="qhead"><span>${hoofd.naam} · ${R.niveau} · zin ${R.i + 1}${totaal}</span>${dots}${s.n ? '' : '<span class="tag" title="Deze zin is automatisch gecontroleerd, maar niet één voor één nagekeken.">nog niet nagekeken</span>'}<span class="grow"></span><button type="button" class="link" id="q-stop">${VAST && R.modus === 'vrij' ? 'Ander niveau of stoppen' : 'Stoppen'}</button></div>
    <section class="card step">
      <div class="prompt" tabindex="-1"><div class="ask">${stapTekst}${o.naam}</div><div class="big vraagtekst">${o.vraag}</div>${o.geen && !beantwoord ? `<div class="small">${o.geen}</div>` : ''}</div>
      ${stappenLijst}
      <p class="keuzeregel">Jouw keuze: <b>${esc(woorden(s, q.keuze)) || '–'}</b></p>
      ${toonHint}
      <div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
      <div class="actions">${beantwoord ? volgende : `<button type="button" class="btn" id="q-check">Controleer</button>${magHint ? `<button type="button" class="btn sec hintbtn" id="q-hint">${q.hint ? 'Meer hulp' : 'Hint'}</button>` : ''}${leegKnop}${q.keuze.length ? '<button type="button" class="btn sec" id="q-wis">Opnieuw</button>' : ''}`}</div>
      <details class="melden"><summary>Zin klopt niet?</summary>
        <label>Wat klopt er niet?<select id="m-reden"><option>Het antwoord klopt niet</option><option>De zin is raar of onduidelijk</option><option>De zin is niet geschikt voor school</option></select></label>
        <label>Opmerking (mag leeg blijven; geen namen)<textarea id="m-tekst" rows="2" maxlength="300"></textarea></label>
        <div class="actions"><button type="button" class="btn sec" id="m-stuur">Meld en sla deze zin over</button></div></details>
    </section>`;
  // bediening
  document.querySelectorAll('#stage button.tok').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, k = q.keuze.indexOf(i);
    if (k >= 0) q.keuze.splice(k, 1); else q.keuze.push(i);
    q.foutKeuze = []; render(); document.querySelector(`#stage button[data-i="${i}"]`)?.focus();
  });
  $('#q-stop').onclick = () => { R.klaar = R.res.length > 0; if (!R.klaar) S.ronde[R.modus] = null; render(); };
  $('#q-check') && ($('#q-check').onclick = () => controleer(R, q.keuze));
  $('#q-geen') && ($('#q-geen').onclick = () => controleer(R, []));
  $('#q-wis') && ($('#q-wis').onclick = () => { q.keuze = []; q.foutKeuze = []; render(); $('#q-check')?.focus(); });
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint++; R.hints++; q.hintGebruikt = true; render(); $('#q-hint')?.focus() || $('#q-check')?.focus(); meld(hintTeksten[q.hint - 1]); });
  $('#q-verder') && ($('#q-verder').onclick = () => verder(R));
  $('#m-stuur').onclick = () => {
    const lijst = lees('meldingen', []);
    lijst.push({ zin: s.t.join(' ').replace(/ ([.?!])$/, '$1'), bron: s.b, onderwerp: doel, niveau: R.niveau, reden: $('#m-reden').value, opmerking: $('#m-tekst').value.slice(0, 300), datum: new Date().toISOString().slice(0, 10) });
    bewaar('meldingen', lijst);
    R.zinnen.splice(R.i, 1);
    if (R.i >= R.zinnen.length) { R.klaar = true; render(); return; }
    nieuweZin(R); render(); meld('Bedankt. Je melding staat in deze browser. Hier is een andere zin.');
  };
}
function hintsVoor(s, doel, niveau) {
  const o = PER_ID[doel], h = [...o.hint];
  if (doel === 'og') h[0] = `Vraag: <i>${esc(vraagOnderwerp(s))}</i>`;
  if (doel === 'lv') h[0] = `Vraag: <i>${esc(vraagLv(s))}</i>`;
  if (doel === 'mv') h[0] = `Wie krijgt iets? Vraag: <i>${esc(vraagMv(s))}</i>`;
  h[1] = ['lv', 'mv', 'og', 'wg'].includes(doel) ? `${h[1]} In het beeld zie je de stappen die je al nodig hebt.` : ['lw', 'bn'].includes(doel) ? `${h[1]} De zelfstandige naamwoorden zijn gestippeld omlijnd.` : ['pv'].includes(doel) ? `${h[1]} De werkwoorden zijn gestippeld omlijnd.` : h[1];
  if (niveau === '1F' && ['zn','lw','bn','vn','ww','vz','tw','vg'].includes(doel)) h[0] = o.hint[0] + ' Lees de zin hardop en bekijk de woorden één voor één.';
  if (niveau === '3F' && ['og','lv','mv'].includes(doel)) h[1] += ' Woorden die bij elkaar horen, vormen samen één zinsdeel.';
  const n = antwoord(s, doel).length;
  h.push(n ? `Het antwoord bestaat uit ${n} ${n === 1 ? 'woord' : 'woorden'}.` : `In deze zin is er geen ${o.naam.toLowerCase()}.`);
  return h;
}
function controleer(R, keuze) {
  const q = R.q, s = maakZin(q.s), doel = q.route[q.stap], ans = antwoord(s, doel);
  const mist = ans.filter(i => !keuze.includes(i)), teveel = keuze.filter(i => !ans.includes(i));
  q.poging++;
  if (!mist.length && !teveel.length) {
    q.goed = true; q.keuze = [...keuze];
    q.fb = { soort: 'good', html: `<b>Goed!</b> ${waarom(s, doel)}` };
  } else {
    q.fout = true;
    const wat = [mist.length ? `Je mist ${mist.length} ${mist.length === 1 ? 'woord' : 'woorden'}.` : '', teveel.length ? `Je koos ${teveel.length} ${teveel.length === 1 ? 'woord' : 'woorden'} te veel${teveel.length ? `: ${esc(woorden(s, teveel))}` : ''}.` : ''].join(' ');
    const mistNaam = doel === 'zn' ? mist.filter(i => s.p[i] === 'e') : [];
    const naamTip = mistNaam.length ? ` ${esc(woorden(s, mistNaam))}: ${mistNaam.length === 1 ? 'een eigennaam is' : 'eigennamen zijn'} ook ${mistNaam.length === 1 ? 'een zelfstandig naamwoord' : 'zelfstandige naamwoorden'}.` : '';
    const leegFout = !keuze.length && ans.length ? `Er is wel een ${PER_ID[doel].naam.toLowerCase()}.` : (!ans.length && keuze.length ? `Er is in deze zin geen ${PER_ID[doel].naam.toLowerCase()}.` : '');
    if (q.poging < 2) {
      q.foutKeuze = teveel; q.hint = Math.max(q.hint, 1);
      q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${leegFout || wat}${naamTip} Kijk naar de hint en probeer het nog een keer.` };
    } else {
      q.goed = false; q.toon = true; q.keuze = [...keuze];
      q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${leegFout || wat}${naamTip} Het goede antwoord staat nu in de zin. ${waarom(s, doel)}` };
    }
  }
  render();
  (document.getElementById('q-verder') || document.getElementById('q-check'))?.focus();
  meld(q.fb.html);
}
function verder(R) {
  const q = R.q;
  if (q.stap < q.route.length - 1) {
    q.klaar.push(q.route[q.stap]); q.stap++; q.keuze = []; q.foutKeuze = []; q.poging = 0; q.goed = null; q.toon = false; q.fb = null;
    if (R.modus === 'oefen' && R.hulp === 0) q.hint = 1; else q.hint = 0;
    render(); $('#left .prompt')?.focus(); return;
  }
  const s = maakZin(q.s), schoon = !q.fout;
  R.res.push({ zin: s.t.join(' ').replace(/ ([.?!])$/, '$1'), goed: !!(q.goed), schoon, hulp: R.hulp });
  let bericht = '';
  if (R.modus === 'oefen') {
    if (q.s.mixDoel) registreer(S.herhaal[R.niveau] ||= {},q.s.mixDoel,schoon);
    if (schoon) { R.reeks++; if (R.hulp < 2 && R.reeks >= (R.hulp === 0 ? 2 : 3)) { R.hulp++; R.reeks = 0; bericht = `Goed bezig! Bij de volgende zin krijg je minder hulp: ${HULP[R.hulp]}.`; } }
    else { R.reeks = 0; if (R.hulp > 0) { R.hulp--; bericht = `Bij de volgende zin krijg je weer meer hulp: ${HULP[R.hulp]}.`; } }
  }
  R.i++;
  if (R.onbeperkt && R.i >= R.zinnen.length - 2) {
    laad(R.niveau).then(recs => {
      if (S.ronde[R.modus] !== R || R.klaar || R.i < R.zinnen.length - 2) return;
      R.zinnen.push(...kiesZinnen(recs,R.onderwerp,30,S.vrij.ongezien,R.niveau,R.modus));
      opslaan();
    });
  }
  if (R.i >= R.zinnen.length) { R.klaar = true; bewaarRonde(R); R.bewaard = true; render(); $('#left h2')?.focus(); return; }
  nieuweZin(R); render();
  if (bericht) { const f = $('#q-fb'); f.className = 'fb info'; f.textContent = bericht; meld(bericht); }
  $('#left .prompt')?.focus();
}
function bewaarRonde(R) {
  if (R.modus !== 'oefen') return;
  const k = `${R.onderwerp}:${R.niveau}`, p = S.voortgang[k] || { best: 0 };
  const schoon = R.res.filter(x => x.schoon).length;
  p.best = Math.max(p.best, schoon); if (schoon >= GEHAALD) p.gehaald = true;
  S.voortgang[k] = p;
}
function renderResultaat(R) {
  if (!R.bewaard) { bewaarRonde(R); R.bewaard = true; }
  const schoon = R.res.filter(x => x.schoon).length, goed = R.res.filter(x => x.goed).length;
  tekenZin(null); bijschrift('', ''); $('#legenda').innerHTML = '';
  const oef = R.modus === 'oefen';
  if (!oef && R.onderwerp === MIX) {
    $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Ronde afgerond</h2><p>Probeer andere onderwerpen of wissel van niveau.</p>
      <div class="actions"><button type="button" class="btn" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">Ander onderwerp kiezen</button></div></section>`;
    $('#r-opnieuw').onclick = () => { S.ronde.vrij = null; start('vrij'); };
    $('#r-terug').onclick = () => { S.ronde.vrij = null; render(); };
    return;
  }
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2>
    <p>${onderwerp(R.onderwerp).naam} · ${R.niveau}</p>
    <div class="sumgrid"><div><b>${oef ? schoon : goed}</b>${oef ? 'zonder fout' : 'goed'}</div><div><b>${R.res.length - (oef ? schoon : goed)}</b>${oef ? 'met een fout' : 'niet goed'}</div><div><b>${R.hints}</b>hints</div></div>
    ${oef ? (schoon >= GEHAALD ? `<div class="fb good"><b>Gehaald!</b> ${VAST ? 'Kies een hoger niveau, of oefen een ander onderdeel.' : 'Kies een volgend onderwerp of een hoger niveau.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${GEHAALD} van de ${RONDE} zinnen zonder fout nodig. Oefen dit onderwerp nog een keer.</div>`) : ''}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${(oef ? r.schoon : r.goed) ? 'ok' : 'no'}">${(oef ? r.schoon : r.goed) ? '✓' : '✗'}</span>${esc(r.zin)}</li>`).join('')}</ul>
    <div class="actions"><button type="button" class="btn" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">${VAST ? 'Ander niveau kiezen' : 'Ander onderwerp kiezen'}</button></div></section>`;
  $('#r-opnieuw').onclick = () => { S.ronde[R.modus] = null; start(R.modus); };
  $('#r-terug').onclick = () => { S.ronde[R.modus] = null; render(); };
}

// ---------- Voordoen (Oefenen) en Stap voor stap (Uitleg) ----------
async function startDemo() {
  if ($('#o-info')) $('#o-info').textContent = 'Voorbeeld laden…';
  const recs = await laad(S.oefen.niveau);
  const r = schud(recs.filter(x => x.n && bevat(x, S.oefen.onderwerp) && (!['lv', 'mv'].includes(S.oefen.onderwerp) || (S.oefen.onderwerp === 'lv' ? x.l?.length : x.m?.length))))[0]
    || recs.find(x => x.n && bevat(x, S.oefen.onderwerp));
  demo = { s: r, stap: 0 };
  render();
}
function walkHtml(st, k, extra = '') {
  return `<div class="wprog">Stap ${k + 1} van ${st.length}<span class="wdots">${st.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3><span class="num">${k + 1}</span>${st[k].titel}</h3><p>${st[k].tekst}</p></div>
    <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === st.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="w-speel">${speel ? '⏸ Pauzeren' : '▶ Speel alles af'}</button>${extra}</div>`;
}
function bindWalk(st, getK, setK) {
  const ga = i => { setK(Math.max(0, Math.min(st.length - 1, i))); render(); };
  $('#w-vor').onclick = () => { stopSpeel(); ga(getK() - 1); $('#w-vor')?.focus(); };
  $('#w-vol').onclick = () => { stopSpeel(); ga(getK() + 1); ($('#w-vol')?.disabled ? $('#w-vor') : $('#w-vol'))?.focus(); };
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopSpeel(); ga(+b.dataset.w); });
  $('#w-speel').onclick = () => {
    if (speel) { stopSpeel(); render(); $('#w-speel')?.focus(); return; }
    if (getK() >= st.length - 1) setK(0);
    const snel = matchMedia('(prefers-reduced-motion: reduce)').matches ? 5000 : 3800;
    const door = () => { speel = setTimeout(() => { if (getK() < st.length - 1) { setK(getK() + 1); render(); door(); } else { stopSpeel(); render(); } }, snel); };
    speel = 1; render(); door(); $('#w-speel')?.focus();
  };
}
function stopSpeel() { if (speel && speel !== 1) clearTimeout(speel); speel = null; }
function renderDemo() {
  const s = maakZin(demo.s), st = stappen(s, S.oefen.onderwerp), k = Math.min(demo.stap, st.length - 1);
  tekenZin(s, { markeer: st[k].markeer, soorten: st[k].soorten }); bijschrift(st[k].titel, '', s);
  $('#left').innerHTML = `<section class="card walk"><h2>Zo pak je het aan</h2><p class="small">${PER_ID[S.oefen.onderwerp].naam} · ${S.oefen.niveau}. Kijk mee in de zin.</p>
    ${walkHtml(st, k, '<button type="button" class="btn sec" id="d-ander">Andere zin</button>')}
    <div class="actions"><button type="button" class="btn" id="d-start">Start oefenen</button><button type="button" class="link" id="d-terug">Terug</button></div></section>`;
  bindWalk(st, () => demo.stap, v => { demo.stap = v; });
  $('#d-ander').onclick = () => { stopSpeel(); startDemo(); };
  $('#d-start').onclick = () => { stopSpeel(); demo = null; start('oefen'); };
  $('#d-terug').onclick = () => { stopSpeel(); demo = null; render(); };
}

// ---------- Vrij proberen ----------
function renderVrij() {
  const R = S.ronde.vrij;
  if (R && R.klaar) return renderResultaat(R);
  if (R) return renderVraag(R);
  const c = S.vrij;
  tekenZin(null); bijschrift('', VAST ? 'Kies een niveau. Je krijgt zinnen die je zelf ontleedt.' : 'Kies een onderwerp. Je krijgt zinnen die je zelf ontleedt.'); $('#legenda').innerHTML = '';
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Je krijgt telkens een nieuwe zin. Klik de woorden aan en controleer. Lukt het niet? Vraag een hint: elke hint helpt een stap verder.</p></div></details></div>
    <p>Hier krijg je geen beoordeling. ${VAST ? 'Kies een niveau' : 'Kies een onderwerp'} en oefen zo veel zinnen als je wilt.</p>
    <div class="pick keuze">${VAST ? '' : `<label for="v-ond">Onderwerp<select id="v-ond">${opties(c.onderwerp)}</select></label>`}
      <div><span class="picklabel">Niveau</span> <span class="small">(${NIVEAU_UITLEG[c.niveau]})</span><br>${nivKnoppen('v-niv', c.niveau)}</div>
      <label for="v-aantal">Aantal zinnen<select id="v-aantal">${[5, 10, 20, 0].map(n => `<option value="${n}" ${n === c.aantal ? 'selected' : ''}>${n || 'Onbeperkt'}</option>`).join('')}</select></label>
      <label class="check"><input type="checkbox" id="v-ongezien" ${c.ongezien ? 'checked' : ''}><span>Ook nieuwe zinnen die nog niet zijn nagekeken<br><span class="small">Daarin kan af en toe een fout zitten. Meld die dan.</span></span></label></div>
    <div class="actions"><button type="button" class="btn" id="v-start">Start</button></div>
    <p class="small" id="v-info"></p></section>`;
  $('#v-ond') && ($('#v-ond').onchange = e => kiesUit(e, () => { c.onderwerp = e.target.value; }));
  $('#v-niv').querySelectorAll('button').forEach(b => b.onclick = () => { c.niveau = b.dataset.niv; render(); $(`#v-niv [data-niv="${b.dataset.niv}"]`)?.focus(); });
  $('#v-aantal').onchange = e => { c.aantal = +e.target.value; opslaan(); };
  $('#v-ongezien').onchange = e => { c.ongezien = e.target.checked; opslaan(); };
  $('#v-start').onclick = () => start('vrij');
}

// ---------- Uitleg ----------
// Uitleg per niveau: twee eigen voorbeelden met ontleding en een controlevraag. Niveau, geopende voorbeelden en antwoorden blijven bewaard.
function niveauKaart(o) {
  const u = S.uitleg, L = UITLEG_NIVEAUS[o.id], n = L.niveaus[u.niveau] || L.niveaus['1F'], sl = `${o.id}:${u.niveau}`;
  const open = u.open[sl] || [], keuze = u.antw[sl], res = keuze === undefined ? null : controleVraag(o.id, u.niveau, keuze);
  return `<section class="card niveaukaart"><h2>Uitleg op niveau</h2>
    <div><span class="picklabel">Niveau</span> <span class="small">(${NIVEAU_BESCHRIJVING[u.niveau]}; geen leerjaar)</span><br>${nivKnoppen('un-niv', u.niveau)}</div>
    <h3>Voorbeelden</h3><p class="small">Open een voorbeeld om de markering en de reden te zien.</p>
    <ul class="vbnlijst">${n.voorbeelden.map((t, i) => `<li><details class="uitklap" data-vbn="${i}" ${open.includes(i) ? 'open' : ''}><summary>Bekijk de ontleding: ${esc(zonderMarkering(t))}</summary><p>${markeerHtml(t, esc)}</p><p>${esc(n.reden)}</p></details></li>`).join('')}</ul>
    <h3>Veelgemaakte fouten</h3><p>${esc(L.fouten)}</p>
    <h3>Let ook hierop</h3><p>${esc(L.let_op)}</p>
    <h3>Controleer jezelf</h3><p>${esc(n.vraag)}</p>
    <div class="actions">${n.opties.map((x, i) => `<button type="button" class="btn sec" data-un-keuze="${i}" aria-pressed="${keuze === i}">${esc(x)}</button>`).join('')}</div>
    <div class="fb ${res ? (res.goed ? 'good' : 'bad') : ''}" id="un-fb" role="status" aria-live="polite">${res ? `<b>${res.goed ? '✓ Goed.' : '✗ Nog niet goed.'}</b> ${esc(res.feedback)}` : ''}</div></section>`;
}
function renderUitleg() {
  const u = S.uitleg, o = PER_ID[u.onderwerp], vb = VOORBEELDEN[o.id];
  const s = maakZin(vb[Math.min(u.vb, vb.length - 1)]), st = stappen(s, o.id), k = Math.min(u.stap, st.length - 1);
  tekenZin(s, { markeer: st[k].markeer, soorten: st[k].soorten }); bijschrift(st[k].titel, '');
  const hulp = (id, opt) => UitlegHulp.html(id, UITLEGHULP[o.id], opt);
  $('#left').innerHTML = `<section class="card"><h2>Uitleg</h2>
      ${VAST ? '' : `<div class="pick keuze"><label for="u-ond">Welk onderwerp wil je uitgelegd krijgen?<select id="u-ond">${opties(o.id,false)}</select></label></div>`}
      <span class="tag" style="justify-self:start">${o.soort === 'woordsoort' ? 'Woordsoort: je benoemt losse woorden' : 'Zinsdeel: je benoemt een woord of een groep woorden'}</span>
      <h3>${o.naam}</h3><p>${o.def}</p>${hulp('wat', { groep: 'wat' })}</section>
    <section class="card walk"><h2>Stap voor stap</h2>
      <div class="wex" role="group" aria-label="Kies een voorbeeld">${vb.map((x, i) => `<button type="button" class="chipbtn" data-vb="${i}" aria-pressed="${i === u.vb}">Voorbeeld ${i + 1}</button>`).join('')}</div>
      ${walkHtml(st, k)}</section>
    ${niveauKaart(o)}
    <section class="card naslag"><h2>Zo herken je het</h2><ol>${o.stappen.map(x => `<li>${x}</li>`).join('')}</ol>
      <h3>Let op</h3><ul>${o.letop.map(x => `<li>${x}</li>`).join('')}</ul>${hulp('herken', { groep: 'herken', laatste: true })}
      <div class="actions"><button type="button" class="btn" id="u-oefen">Oefen ${o.naam.toLowerCase()} →</button></div></section>`;
  $('#un-niv').querySelectorAll('button').forEach(b => b.onclick = () => { u.niveau = b.dataset.niv; render(); $(`#un-niv [data-niv="${u.niveau}"]`)?.focus(); });
  document.querySelectorAll('details[data-vbn]').forEach(d => d.addEventListener('toggle', () => {
    const sl = `${o.id}:${u.niveau}`, i = +d.dataset.vbn, lijst = new Set(u.open[sl] || []);
    if (d.open) lijst.add(i); else lijst.delete(i);
    u.open[sl] = [...lijst]; opslaan();
  }));
  document.querySelectorAll('[data-un-keuze]').forEach(b => b.onclick = () => { u.antw[`${o.id}:${u.niveau}`] = +b.dataset.unKeuze; render(); $(`[data-un-keuze="${b.dataset.unKeuze}"]`)?.focus(); meld($('#un-fb').textContent); });
  $('#u-ond') && ($('#u-ond').onchange = e => kiesUit(e, () => { stopSpeel(); UitlegHulp.sluit(); S.uitleg = { ...S.uitleg, onderwerp: e.target.value, vb: 0, stap: 0 }; }));
  document.querySelectorAll('[data-vb]').forEach(b => b.onclick = () => { stopSpeel(); u.vb = +b.dataset.vb; u.stap = 0; render(); $(`[data-vb="${u.vb}"]`)?.focus(); });
  UitlegHulp.koppel();
  bindWalk(st, () => u.stap, v => { u.stap = v; });
  $('#u-oefen').onclick = () => { S.oefen.onderwerp = o.id; S.ronde.oefen = null; demo = null; kiesTab('oefen'); };
}
document.addEventListener('keydown', e => {
  if (e.target.closest('input,select,textarea,nav.tabs')) return;
  if ((S.tab === 'uitleg' || demo) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const b = $(e.key === 'ArrowRight' ? '#w-vol' : '#w-vor'); if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }
});

// ---------- Voor de docent ----------
$('#export-meldingen').onclick = () => {
  const lijst = lees('meldingen', []);
  if (!lijst.length) { $('#docent-status').textContent = 'Er zijn geen meldingen in deze browser.'; return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(lijst, null, 2)], { type: 'application/json' }));
  a.download = 'grammaticalab-meldingen.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  $('#docent-status').textContent = `${lijst.length} melding(en) geëxporteerd.`;
};
$('#wis-meldingen').onclick = () => { if (confirmVraag('Alle meldingen in deze browser wissen?')) { bewaar('meldingen', []); $('#docent-status').textContent = 'Meldingen gewist.'; } };
$('#wis-voortgang').onclick = () => { if (confirmVraag('Je voortgang en lopende rondes wissen?')) { wisGedeeld(); S = standaard(); if (VAST) for (const k of ['oefen', 'vrij', 'uitleg']) S[k].onderwerp = VAST; demo = null; render(); $('#docent-status').textContent = 'Voortgang gewist.'; } };
// Voortgang staat ook bij de deellabs (of, vanuit een deellab, bij het hele lab). Wis die mee, anders komt ze terug.
function wisGedeeld() {
  const leeg = (sleutel, begin) => { const st = lees(sleutel, null); if (!st?.voortgang) return;
    for (const k of Object.keys(st.voortgang)) if (!begin || k.startsWith(begin)) delete st.voortgang[k];
    bewaar(sleutel, st); };
  if (VAST) leeg('staat', VAST + ':'); else for (const o of ONDERWERPEN) leeg(`staat-${o.id}`, '');
}
function confirmVraag(t) {
  // Geen pop-up: tweemaal klikken binnen vijf seconden bevestigt.
  const nu = Date.now();
  if (confirmVraag.t && nu - confirmVraag.t < 5000 && confirmVraag.v === t) { confirmVraag.t = 0; return true; }
  confirmVraag.t = nu; confirmVraag.v = t; $('#docent-status').textContent = `${t} Klik nog een keer om te bevestigen.`; return false;
}

render();
// Deellab: Vrij proberen begint meteen met een zin op het laatst gekozen niveau. Via "Ander niveau of stoppen" kom je bij de keuzes.
if (VAST && S.tab === 'vrij' && !S.ronde.vrij && !tabUitUrl) start('vrij');
