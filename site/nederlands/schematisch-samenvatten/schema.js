// Schematisch samenvatten — een tekst samenvatten in een schema: onderwerp, deelonderwerpen en steekwoorden (Nederlands, leerjaar 1).
// De teksten komen uit de Tekstenbank (../tekstenbank/data/); onderwerp en deelonderwerpen uit ../lezen/leesgegevens.js (Teksten lezen),
// de steekwoorden uit steekwoorden.js. Niets wordt verstuurd; voortgang alleen in localStorage.
import LEES from '../lezen/leesgegevens.js';
import STEEK from './steekwoorden.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const UitlegHulp = window.UitlegHulp;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const kies = a => a[Math.floor(Math.random() * a.length)];
const SPLIT = /(?<=[.!?])\s+(?=[A-Z‘“"'(])/;   // zelfde zinsgrens als Teksten lezen
const SLEUTEL = 'schemalab_staat';
const HINT = {
  deel: 'Lees de gemarkeerde alinea nog een keer. Waar gaat die alinea over? Het deelonderwerp past bij de hele alinea, niet bij één zin.',
  volgorde: 'In een schema volg je de tekst. Lees de alinea\'s van boven naar beneden en zoek bij elke alinea het deelonderwerp.',
  steek: 'Steekwoorden zijn een paar belangrijke woorden, geen hele zin. Ze moeten ook echt bij deze alinea horen.'
};

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrij: { i: 0 } };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, vrij: { ...S.vrij, ...(o.vrij || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- data ----------
let TEKSTEN = [];
async function laad() {
  const bank = await fetch('../tekstenbank/data/tekstenbank.json').then(r => r.json());
  const perId = Object.fromEntries(bank.teksten.map(t => [t.id, t]));
  for (const a of LEES) {
    const t = perId[a.id], steek = STEEK[a.id];
    if (!t || !steek) continue;
    const alineas = t.tekst.split('\n\n').map(x => x.trim().split(SPLIT));
    if (alineas.length !== a.zinnen.length || alineas.some((z, i) => z.length !== a.zinnen[i]) || steek.length !== alineas.length) continue;   // tekst veranderd
    TEKSTEN.push({ id: a.id, titel: t.titel, alineas, onderwerp: a.onderwerp[0], deel: a.alineas.map(x => x.deel), kern: a.alineas.map(x => x.kern), steek, bron: t.auteursvermelding || t.bron || '' });
  }
}

// ---------- de tekst (rechts) ----------
function tekenTekst(t, v = {}) {
  const html = t.alineas.map((zinnen, a) => `<p class="alinea ${v.markeer === a ? 'mark' : ''}"><span class="anr" aria-hidden="true">${a + 1}</span><span class="sr-only">Alinea ${a + 1}. </span>${zinnen.map(z => `<span class="zin">${esc(z)}</span>`).join(' ')}</p>`).join('');
  $('#stage').innerHTML = `<h2 class="leestitel">${esc(t.titel)}</h2>${html}<p class="bronregel">${esc(t.bron)}</p>`;
  $('#caption').innerHTML = v.caption ? `<div class="f">${v.caption[0]}</div><div class="hand">${v.caption[1]}</div>` : '';
}
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de tekst.</span></div>'; $('#caption').innerHTML = ''; }

// ---------- het schema (links) ----------
// vak: per alinea { deel, steek, html (vervangt de inhoud), cls }
function schemaHtml(t, vak = []) {
  return `<div class="schema" role="group" aria-label="Schema van de tekst"><div class="sch-onderwerp"><small>Onderwerp</small>${esc(t.onderwerp)}</div>
    <ol class="sch-delen" style="--n:${vak.some(b => b.html?.includes('<select')) ? 2 : t.alineas.length}">${t.alineas.map((_, a) => { const b = vak[a] || {}; return `<li class="${b.cls || ''}"><span class="nr">Alinea ${a + 1}</span>${b.html ?? `${b.deel !== null ? `<span class="deel">${esc(b.deel ?? t.deel[a])}</span>` : ''}${b.steek ? `<span class="steek">${esc(b.steek)}</span>` : ''}`}</li>`; }).join('')}</ol></div>`;
}
// woordweb: onderwerp in het midden, deelonderwerpen eromheen
function regels(t, max) { const w = String(t).split(' '), uit = ['']; for (const x of w) { if ((uit.at(-1) + ' ' + x).trim().length > max && uit.at(-1)) uit.push(x); else uit[uit.length - 1] = (uit.at(-1) + ' ' + x).trim(); } return uit; }
function woordwebSvg(t, metSteek) {
  const n = t.deel.length, smal = n === 4 && window.innerWidth < 600;   // smal scherm: twee vakken boven en twee onder, zodat de letters leesbaar blijven
  const W = smal ? 340 : 560, H = smal ? 600 : 380, cx = W / 2, cy = H / 2;
  const knopen = t.deel.map((d, i) => { const hoek = -Math.PI / 2 + (i + .5) * 2 * Math.PI / n;
    const [x, y] = smal ? [[255, 95], [255, 505], [85, 505], [85, 95]][i] : [cx + Math.cos(hoek) * 190, cy + Math.sin(hoek) * 125];
    return { x, y, d, s: t.steek[i] }; });
  const blok = (x, y, kop, onder, br) => {
    const k = regels(kop, smal ? 16 : 20), o = metSteek && onder ? regels(onder, smal ? 20 : 24) : [], h = 14 + (k.length) * 18 + o.length * 15;
    return `<rect x="${x - br / 2}" y="${y - h / 2}" width="${br}" height="${h}" rx="10" fill="#fff" stroke="#9f1239" stroke-width="1.5"/>`
      + k.map((r, j) => `<text x="${x}" y="${y - h / 2 + 22 + j * 18}" text-anchor="middle" font-weight="700" font-size="14">${esc(r)}</text>`).join('')
      + o.map((r, j) => `<text x="${x}" y="${y - h / 2 + 24 + k.length * 18 + j * 15}" text-anchor="middle" font-size="12" fill="#3f4a5a">${esc(r)}</text>`).join('');
  };
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Woordweb: ${esc(t.onderwerp)} in het midden, met ${n} deelonderwerpen eromheen" font-family="Atkinson Hyperlegible, sans-serif" fill="#16233b">
    ${knopen.map(k => `<line x1="${cx}" y1="${cy}" x2="${k.x}" y2="${k.y}" stroke="#c9d3e0" stroke-width="2"/>`).join('')}
    <ellipse cx="${cx}" cy="${cy}" rx="92" ry="36" fill="#fde7ea" stroke="#9f1239" stroke-width="2"/>
    ${regels(t.onderwerp, 18).map((r, j, a) => `<text x="${cx}" y="${cy + 5 + (j - (a.length - 1) / 2) * 17}" text-anchor="middle" font-weight="700" font-size="15">${esc(r)}</text>`).join('')}
    ${knopen.map(k => blok(k.x, k.y, k.d, k.s, smal ? 160 : metSteek ? 190 : 170)).join('')}</svg>`;
}

// ---------- vragen ----------
function anderen(t, a, veld) { return schud(t[veld].filter((_, i) => i !== a)); }
function vraagDeel(t) {
  const a = Math.floor(Math.random() * t.alineas.length), goed = t.deel[a];
  return { t, stap: 'deel', soort: 'Deelonderwerp', markeer: a, opties: schud([goed, ...anderen(t, a, 'deel').slice(0, 2)]), goed, check: x => x === goed,
    vak: t.alineas.map((_, i) => i === a ? { html: '<span class="deel">?</span>', cls: 'vraag' } : {}),
    vraag: `Welk deelonderwerp hoort in het vak van <b>alinea ${a + 1}</b>?`,
    uitleg: `Alinea ${a + 1} gaat over: <i>${esc(goed)}</i>. De andere twee horen bij andere alinea's.` };
}
function vraagVolgorde(t) {
  return { t, stap: 'volgorde', soort: 'Volgorde', volgorde: true, opties: schud(t.deel.map((d, i) => ({ d, i }))), goed: t.deel,
    vak: t.alineas.map(() => ({ deel: null })),
    vraag: 'Zet de deelonderwerpen in de volgorde van de tekst. Klik ze aan van boven naar beneden.',
    uitleg: `De volgorde van de tekst is: ${t.deel.map((d, i) => `${i + 1}. <i>${esc(d)}</i>`).join(', ')}.` };
}
function vraagSteek(t) {
  const a = Math.floor(Math.random() * t.alineas.length), goed = t.steek[a];
  const zin = t.alineas[a][t.kern[a][0]], ander = t.steek[kies(t.alineas.map((_, i) => i).filter(i => i !== a))];
  return { t, stap: 'steek', soort: 'Steekwoorden', markeer: a, opties: schud([goed, zin, ander]), goed, check: x => x === goed, zin, ander,
    vak: t.alineas.map((_, i) => i === a ? { steek: '?', cls: 'vraag' } : {}),
    vraag: `Welke <b>steekwoorden</b> passen onder het deelonderwerp van alinea ${a + 1}?`,
    uitleg: `<i>${esc(goed)}</i>: een paar belangrijke woorden uit alinea ${a + 1}. De hele zin is te lang voor een schema, en de andere steekwoorden horen bij een andere alinea.` };
}
const STAPPEN = [
  { id: 'deel', naam: 'Deelonderwerpen', kort: 'Welk deelonderwerp hoort bij deze alinea?', ex: 'Hoe mist ontstaat · Wat de radar niet ziet', ronde: 10, gehaald: 8, maak: vraagDeel },
  { id: 'volgorde', naam: 'Volgorde', kort: 'Zet de deelonderwerpen in de volgorde van de tekst.', ex: '1 → 2 → 3 → 4', ronde: 10, gehaald: 8, maak: vraagVolgorde },
  { id: 'steek', naam: 'Steekwoorden', kort: 'Kies de steekwoorden die in het vak passen: kort én bij deze alinea.', ex: 'heldere nacht · lucht koelt af', ronde: 10, gehaald: 8, maak: vraagSteek }
];
let R = { oefen: null };
function startOefen(id) { const st = STAPPEN.find(s => s.id === id); R.oefen = { stap: st, vragen: schud(TEKSTEN).slice(0, st.ronde).map(st.maak), i: 0, res: [] }; nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus(); }
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, fouteOpties: [], rij: [], fb: null }; }
function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  q.poging++;
  const juist = v.volgorde ? q.rij.every((i, n) => i === n) : v.check(keuze);
  if (juist) { q.goed = true; q.gekozen = keuze; q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` }; }
  else {
    q.fout = true;
    if (!v.volgorde) q.fouteOpties = [...q.fouteOpties, keuze];
    const extra = v.stap === 'steek' && keuze === v.zin ? ' Dit is een hele zin uit de tekst. In een schema schrijf je alleen steekwoorden.' : v.stap === 'steek' && keuze === v.ander ? ' Deze steekwoorden horen bij een andere alinea.' : '';
    if (q.poging < 2) { q.hint = true; q.gekozen = null; if (v.volgorde) q.rij = []; q.fb = { soort: 'bad', html: `<b>Niet goed.</b>${extra} Kijk naar de hint en probeer het nog een keer.` }; }
    else { q.goed = false; q.fb = { soort: 'bad', html: `<b>Niet goed.</b>${extra} ${v.uitleg}` }; }
  }
  render(); ($('#q-verder') || $('[data-opt]:not(:disabled)'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  r.res.push({ schoon: !r.q.fout && r.q.goed === true }); r.i++;
  if (r.i >= r.vragen.length) {
    const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
    p.best = Math.max(p.best || 0, schoon); if (schoon >= r.stap.gehaald) p.gehaald = true; S.voortgang[r.stap.id] = p;
    r.klaar = true; render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); $('#left .prompt')?.focus();
}
function renderVraag(r) {
  const v = r.vragen[r.i], q = r.q, klaar = q.goed !== null, t = v.t;
  tekenTekst(t, { markeer: v.markeer, caption: [esc(t.titel), v.markeer !== undefined ? `Kijk naar alinea ${v.markeer + 1}.` : 'Lees de hele tekst.'] });
  // het schema: na afloop met het goede antwoord ingevuld
  let vak = v.vak;
  if (klaar) vak = t.alineas.map((_, i) => ({ deel: t.deel[i], steek: v.stap === 'steek' && i === v.markeer ? t.steek[i] : '', cls: i === v.markeer || v.volgorde ? 'goed' : '' }));
  else if (v.volgorde) vak = t.alineas.map((_, i) => q.rij[i] !== undefined ? { deel: t.deel[q.rij[i]] } : { html: '<span class="deel">?</span>', cls: i === q.rij.length ? 'vraag' : '' });
  let invoer;
  if (v.volgorde) {
    invoer = `<div class="volgorde" role="group" aria-label="Deelonderwerpen">${v.opties.map(o => { const plek = q.rij.indexOf(o.i); return `<button type="button" class="btn sec" data-vo="${o.i}" ${klaar || plek >= 0 ? 'disabled' : ''}><span class="vnr" aria-hidden="true">${plek >= 0 ? plek + 1 : ''}</span>${esc(o.d)}${plek >= 0 ? `<span class="sr-only"> (plek ${plek + 1})</span>` : ''}</button>`; }).join('')}</div>`;
  } else {
    invoer = `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => { const fout = q.fouteOpties.includes(o); return `<button type="button" class="choice ${klaar && o === v.goed ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
  }
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`
    : `${v.volgorde ? `<button type="button" class="btn" id="q-check" ${q.rij.length < t.deel.length ? 'disabled' : ''}>Controleer</button><button type="button" class="btn sec" id="q-wis" ${q.rij.length ? '' : 'disabled'}>Opnieuw</button>` : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}</span><span class="tag">${esc(v.soort)}</span><span class="grow"></span><button type="button" class="link" id="q-stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.vraag}</div></div>
    ${schemaHtml(t, vak)}${invoer}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${HINT[v.stap]}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  $$('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  $$('[data-vo]').forEach(b => b.onclick = () => { q.rij = [...q.rij, +b.dataset.vo]; q.fb = null; render(); ($('[data-vo]:not(:disabled)') || $('#q-check'))?.focus(); });
  $('#q-check') && ($('#q-check').onclick = () => controleer(r, null));
  $('#q-wis') && ($('#q-wis').onclick = () => { q.rij = []; render(); $('[data-vo]')?.focus(); });
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint = true; render(); meld(HINT[v.stap]); });
  $('#q-verder') && ($('#q-verder').onclick = () => verder(r));
  $('#q-stop').onclick = () => { R.oefen = null; render(); };
}
function renderResultaat(r) {
  const schoon = r.res.filter(x => x.schoon).length, st = r.stap, gehaald = schoon >= st.gehaald, volgende = STAPPEN[STAPPEN.indexOf(st) + 1];
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${esc(st.naam)}</p>
    <div class="sumgrid"><div><b>${schoon}</b>zonder fout</div><div><b>${r.res.length - schoon}</b>met een fout</div></div>
    ${gehaald ? `<div class="fb good"><b>Gehaald!</b> ${volgende ? `Ga door met: ${esc(volgende.naam.toLowerCase())}.` : 'Je hebt alle onderdelen gedaan. Maak nu zelf een schema bij Vrij proberen.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${st.gehaald} van de ${st.ronde} vragen zonder fout nodig. Bekijk de uitleg en probeer het nog een keer.</div>`}
    <div class="actions">${gehaald && volgende ? `<button type="button" class="btn" id="r-volgende">${esc(volgende.naam)} →</button>` : ''}<button type="button" class="btn ${gehaald && volgende ? 'sec' : ''}" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">Naar het overzicht</button></div></section>`;
  $('#r-volgende') && ($('#r-volgende').onclick = () => startOefen(volgende.id));
  $('#r-opnieuw').onclick = () => startOefen(st.id); $('#r-terug').onclick = () => { R.oefen = null; render(); };
}
function renderOefen() {
  const r = R.oefen;
  if (r?.klaar) return renderResultaat(r);
  if (r) return renderVraag(r);
  leegBeeld();
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen met korte informatieve teksten. Werk van boven naar beneden. Bij een fout krijg je één nieuwe poging met een hint.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  $$('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}

// ---------- Vrij proberen: zelf een schema maken ----------
let VT = { deel: {}, steek: {}, oordeel: null, voorbeeld: false, web: false };
function nieuwVrij() { VT = { deel: {}, steek: {}, oordeel: null, voorbeeld: false, web: false }; }
function renderVrij() {
  const L = TEKSTEN, i = Math.min(S.vrij.i || 0, L.length - 1), t = L[i];
  tekenTekst(t, { caption: ['Vrij proberen', 'Lees de tekst en maak links je schema.'] });
  const opties = [...t.deel].sort((x, y) => x.localeCompare(y, 'nl'));
  const vak = t.alineas.map((_, a) => {
    const ok = VT.oordeel?.[a];
    return { cls: ok === true ? 'goed' : '', html: `<label class="sr-only" for="vd${a}">Deelonderwerp alinea ${a + 1}</label><select id="vd${a}" data-vd="${a}"><option value="">Kies het deelonderwerp</option>${opties.map(o => `<option ${VT.deel[a] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>${ok === false ? '<span class="small" style="color:var(--bad)">✗ Past niet bij deze alinea.</span>' : ok ? '<span class="small" style="color:var(--good)">✓ Klopt.</span>' : ''}
      <label class="sr-only" for="vs${a}">Jouw steekwoorden bij alinea ${a + 1}</label><input id="vs${a}" data-vs="${a}" maxlength="80" placeholder="jouw steekwoorden" value="${esc(VT.steek[a] || '')}">` };
  });
  const alleGoed = VT.oordeel && Object.values(VT.oordeel).every(Boolean);
  const voorbeeld = VT.voorbeeld ? `<section class="card"><h2>Voorbeeldschema</h2><p class="small">Jouw steekwoorden mogen anders zijn. Staat de belangrijkste informatie erin, en is het geen hele zin? Dan is het goed.</p>
      <div class="weergave" role="group" aria-label="Weergave"><button type="button" class="btn sec" id="v-boom" aria-pressed="${!VT.web}">Als boom</button><button type="button" class="btn sec" id="v-web" aria-pressed="${VT.web}">Als woordweb</button></div>
      ${VT.web ? `<div class="woordweb">${woordwebSvg(t, true)}</div>` : schemaHtml(t, t.alineas.map((_, a) => ({ steek: t.steek[a] })))}</section>` : '';
  $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Maak een schema bij de tekst. Het onderwerp staat al bovenaan. Kies per alinea het deelonderwerp en schrijf er een paar steekwoorden onder.</p>
    <div class="pick kiezer"><div class="picklabel"><label for="vitem">Tekst</label> <span>(${L.length})</span></div><div class="pickrow"><select id="vitem">${L.map((y, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${esc(y.titel)}</option>`).join('')}</select></div></div>
    ${schemaHtml(t, vak)}
    <div class="actions"><button type="button" class="btn" id="v-check">Controleer de deelonderwerpen</button><button type="button" class="btn sec" id="v-voorbeeld" aria-pressed="${VT.voorbeeld}">Toon voorbeeldschema</button><button type="button" class="btn sec" id="v-volgende">Volgende tekst →</button></div>
    <div class="fb ${VT.oordeel ? (alleGoed ? 'good' : 'bad') : ''}" id="v-fb">${VT.oordeel ? (alleGoed ? '<b>Alle deelonderwerpen kloppen!</b> Vergelijk je steekwoorden met het voorbeeldschema.' : '<b>Nog niet alles klopt.</b> Lees de alinea\'s met een ✗ nog een keer.') : ''}</div></section>${voorbeeld}`;
  $('#vitem').onchange = e => { S.vrij.i = +e.target.value; nieuwVrij(); render(); $('#vitem')?.focus(); };
  $$('[data-vd]').forEach(s => s.onchange = () => { VT.deel[+s.dataset.vd] = s.value; VT.oordeel = null; render(); $(`#vd${s.dataset.vd}`)?.focus(); });
  $$('[data-vs]').forEach(s => s.oninput = () => { VT.steek[+s.dataset.vs] = s.value; });
  $('#v-check').onclick = () => {
    VT.oordeel = Object.fromEntries(t.alineas.map((_, a) => [a, VT.deel[a] === t.deel[a]]));
    const ok = Object.values(VT.oordeel).every(Boolean); render(); $('#v-check')?.focus(); meld(ok ? 'Alle deelonderwerpen kloppen.' : 'Nog niet alles klopt.');
  };
  $('#v-voorbeeld').onclick = () => { VT.voorbeeld = !VT.voorbeeld; render(); $('#v-voorbeeld')?.focus(); };
  $('#v-boom') && ($('#v-boom').onclick = () => { VT.web = false; render(); $('#v-boom')?.focus(); });
  $('#v-web') && ($('#v-web').onclick = () => { VT.web = true; render(); $('#v-web')?.focus(); });
  $('#v-volgende').onclick = () => { S.vrij.i = (i + 1) % L.length; nieuwVrij(); render(); $('#v-volgende')?.focus(); };
}

// ---------- Uitleg ----------
const vind = id => TEKSTEN.find(t => t.id === id) || TEKSTEN[0];
const MIST = 'NL-a6e06defd37888';
const DIAS = [
  { id: 'waarom', kop: 'Waarom een schema?', tekst: 'Een <b>schematische samenvatting</b> is een samenvatting in vakjes en lijnen. Je ziet in één oogopslag waar een tekst over gaat en hoe hij is opgebouwd. Daardoor kun je de stof makkelijker leren en onthouden. Een schema maak je meestal bij een <b>informatieve tekst</b>: een tekst die je iets uitlegt.',
    links: t => schemaHtml(t, t.alineas.map((_, a) => ({ steek: t.steek[a] }))) },
  { id: 'onderwerp', kop: 'Bovenaan: het onderwerp', tekst: 'Bovenaan het schema staat het <b>onderwerp</b>: waar gaat de hele tekst over? Kort, in een paar woorden. Kijk daarvoor naar de titel, de eerste alinea en het slot. Bij deze tekst is het onderwerp <i>mist</i>.',
    links: t => schemaHtml(t, t.alineas.map(() => ({ deel: null }))) },
  { id: 'delen', kop: 'Eronder: de deelonderwerpen', tekst: 'Elke alinea gaat over een stukje van het onderwerp: het <b>deelonderwerp</b>. Je zet de deelonderwerpen onder het onderwerp, in de volgorde van de tekst. Meestal krijgt elke alinea één vak. Vraag je per alinea af: waar gaat <i>deze</i> alinea over?',
    links: t => schemaHtml(t), markeer: 1 },
  { id: 'steek', kop: 'In de vakken: steekwoorden', tekst: 'Onder elk deelonderwerp schrijf je de belangrijkste informatie, in <b>steekwoorden</b>: een paar woorden, geen hele zin. Vaak vind je ze in de kernzin. Laat bijzaken en voorbeelden weg. Dus niet <i>Mist kan in een heldere nacht ontstaan doordat de bodem warmte verliest</i>, maar: <i>heldere nacht · lucht koelt af · waterdamp wordt druppels</i>.',
    links: t => schemaHtml(t, t.alineas.map((_, a) => ({ steek: a === 1 ? t.steek[a] : '' }))), markeer: 1 },
  { id: 'woordweb', kop: 'Een woordweb', tekst: 'Je kunt dezelfde informatie ook als <b>woordweb</b> tekenen: het onderwerp in het midden, de deelonderwerpen eromheen, met lijnen ertussen. Een woordweb is ook handig vóórdat je zelf schrijft: je zet dan alles wat je over een onderwerp weet rondom het midden en kiest daarna de volgorde.',
    links: t => `<div class="woordweb">${woordwebSvg(t, false)}</div>` },
  { id: 'stappen', kop: 'Zo maak je een schema', tekst: '<ol><li>Lees de tekst globaal. Schrijf het <b>onderwerp</b> bovenaan.</li><li>Zoek per alinea het <b>deelonderwerp</b>. Zet die vakken in de volgorde van de tekst.</li><li>Lees elke alinea precies. Schrijf onder elk deelonderwerp een paar <b>steekwoorden</b>.</li><li>Controleer: kun je met alleen je schema vertellen waar de tekst over gaat?</li></ol>',
    links: t => schemaHtml(t, t.alineas.map((_, a) => ({ steek: t.steek[a] }))) }
]; // einde DIAS
let UITLEG = 0;
const naarStap = id => { const i = DIAS.findIndex(d => d.id === id); if (i >= 0) { UITLEG = i; S.tab = 'uitleg'; render(); } };
function renderUitleg() {
  const D = DIAS, k = Math.min(UITLEG, D.length - 1), d = D[k], t = vind(MIST);
  tekenTekst(t, { markeer: d.markeer, caption: ['Voorbeeld', esc(t.titel)] });
  $('#left').innerHTML = `<section class="card walk"><h2>Uitleg</h2><div class="wprog">${k + 1} van ${D.length}<span class="wdots">${D.map((_, i) => `<button type="button" aria-label="Uitleg ${i + 1}: ${esc(D[i].kop)}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${esc(d.kop)}</h3><div>${d.tekst}</div></div>${d.links(t)}${UitlegHulp.html(d.id, HULP, { titel: d.kop, laatste: k === D.length - 1 })}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === D.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card"><h2>Klaar met de uitleg?</h2><p>Oefen eerst met deelonderwerpen, volgorde en steekwoorden. Maak daarna zelf een schema bij Vrij proberen.</p>
      <div class="actions"><button type="button" class="btn" id="u-oefen">Ga oefenen →</button></div></section>`;
  const ga = i => { UITLEG = Math.max(0, Math.min(D.length - 1, i)); render(); };
  $('#w-vor').onclick = () => { ga(k - 1); $('#w-vor')?.focus(); };
  $('#w-vol').onclick = () => { ga(k + 1); ($('#w-vol')?.disabled ? $('#w-vor') : $('#w-vol'))?.focus(); };
  $$('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#u-oefen').onclick = () => kiesTab('oefen');
  UitlegHulp.koppel({ gaNaar: naarStap });
}

// ---------- algemeen ----------
function render() {
  $$('nav.tabs button').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === S.tab)); b.tabIndex = b.dataset.tab === S.tab ? 0 : -1; });
  if (!TEKSTEN.length) return;
  ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[S.tab]();
  const r = R.oefen;
  $('#score').textContent = S.tab === 'oefen' && r && !r.klaar && r.res.length ? `${r.res.filter(x => x.schoon).length} van ${r.res.length} foutloos` : '';
  bewaar();
}
function kiesTab(t) { S.tab = t; render(); }
$$('nav.tabs button').forEach((b, i, alle) => {
  b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const nb = alle[(i + n + alle.length) % alle.length]; nb.focus(); kiesTab(nb.dataset.tab); };
});
let wisMoment = 0;
$('#wis-voortgang').onclick = () => {
  const nu = Date.now(), st = $('#docent-status');
  if (nu - wisMoment > 5000) { wisMoment = nu; st.textContent = 'Je voortgang wissen? Klik nog een keer om te bevestigen.'; return; }
  try { localStorage.removeItem(SLEUTEL); } catch { /* geen opslag */ }
  wisMoment = 0; S = { tab: S.tab, voortgang: {}, vrij: { i: 0 } }; R = { oefen: null }; nieuwVrij(); render(); st.textContent = 'Voortgang gewist.';
};
const terug = UitlegHulp.hervat();
if (terug) { const i = DIAS.findIndex(d => d.id === terug); if (i >= 0) { UITLEG = i; S.tab = 'uitleg'; } }
laad().then(render).catch(() => { $('#left').innerHTML = '<section class="card"><div class="fb bad"><b>De teksten konden niet worden geladen.</b> Open deze pagina via de website, niet als los bestand.</div></section>'; });
