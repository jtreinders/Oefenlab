// Rijm en vorm in gedichten — eindrijm, rijmschema, beginrijm en vorm herkennen in echte oude gedichten (Nederlands, leerjaar 1).
// De gedichten komen uit de Tekstenbank (publiek domein); data.js wordt gebouwd met bronnen/gedichtenlab/bouw_rijm.py.
// Niets wordt verstuurd; voortgang alleen in localStorage.
import DATA from './data.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const UitlegHulp = window.UitlegHulp;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const kies = a => a[Math.floor(Math.random() * a.length)];
const SLEUTEL = 'rijmlab_staat';
const LETTERS = ['', 'a', 'b', 'c', 'd'];
const canoniek = s => { const m = {}; return [...s].map(c => c === '' || c === '·' ? '·' : (m[c] ??= 'abcdefgh'[Object.keys(m).length])).join(''); };
const SOORT = { aabb: 'gepaard rijm', abab: 'gekruist rijm', abba: 'omarmend rijm' };
const BEGRIP = {
  versregel: 'Eén regel van een gedicht. Ook: dichtregel.',
  strofe: 'Een groepje versregels. Tussen twee strofen staat een witregel.',
  eindrijm: 'De laatste woorden van twee regels rijmen: de laatste klinker en wat erna komt klinken hetzelfde.',
  beginrijm: 'Woorden dicht bij elkaar beginnen met dezelfde klank: <i>lief lonkt de lucht</i>. Ook: alliteratie.',
  'gepaard rijm': 'Twee regels na elkaar rijmen: aabb.',
  'gekruist rijm': 'De regels rijmen om en om: abab.',
  'omarmend rijm': 'Regel 1 en 4 rijmen, en daartussen regel 2 en 3: abba.',
  kwatrijn: 'Een strofe van vier regels.',
  terzet: 'Een strofe van drie regels.',
  sonnet: 'Een gedicht van veertien regels: twee strofen van vier en twee van drie (4 + 4 + 3 + 3).'
};
const HINT = {
  rijm: 'Lees alleen het <b>laatste woord</b> van elke regel hardop. Welk woord klinkt aan het eind hetzelfde als het laatste woord van de gemarkeerde regel? Let op de klank, niet op de letters.',
  schema: 'Geef het laatste woord van regel 1 de letter a. Rijmt een volgend woord daarop, dan krijgt het ook a; anders b. Rijmen 1 en 2 samen? Gepaard. 1 en 3? Gekruist. 1 en 4? Omarmend.',
  vorm: 'Tel goed: een strofe herken je aan het wit eromheen. Beginrijm zie je aan het begin van woorden, eindrijm aan het eind van de regel.'
};

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrij: { i: 0 }, origineel: false };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, vrij: { ...S.vrij, ...(o.vrij || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- het gedicht ----------
const regelsVan = st => S.origineel ? st.origineel : st.modern;
// het laatste woord van een regel (voor het rijm), met de plek in de regel
function laatsteWoord(r) {
  const m = [...r.matchAll(/[\p{L}'’]+(?:-[\p{L}]+)*/gu)].pop();
  return m ? { w: m[0].replace(/^['’]+/, ''), i: m.index + (m[0].length - m[0].replace(/^['’]+/, '').length) } : null;
}
const eindwoord = (st, n) => laatsteWoord(st.modern[n])?.w || '';
// beginrijm: woorden in de regel die met dezelfde medeklinker beginnen als minstens twee andere woorden
function beginletters(r) {
  const woorden = [...r.matchAll(/[\p{L}]+/gu)].filter(m => m[0].length > 2 && !/^(den|der|het|een|van|met|als|wat|die|dat|zijn|door|aan)$/i.test(m[0]));
  const tel = {}; woorden.forEach(m => { const l = m[0][0].toLowerCase(); if (!'aeiouy'.includes(l)) tel[l] = (tel[l] || 0) + 1; });
  const l = Object.keys(tel).sort((x, y) => tel[y] - tel[x])[0];
  return l && tel[l] >= 2 ? woorden.filter(m => m[0][0].toLowerCase() === l).map(m => m.index) : [];
}
function regelHtml(r, st, n, v) {
  let t = r.replace(/^\s+/, m => ' '.repeat(m.length));
  const delen = [];   // [index, lengte, open, sluit]
  if (v.letters) { const lw = laatsteWoord(t); if (lw) delen.push([lw.i, lw.w.length, `<span class="rw rw-${st.schema[n]}">`, '</span>']); }
  if (v.beginrijm && st.beginrijm.includes(n)) for (const i of beginletters(t)) delen.push([i, 1, '<b class="bl">', '</b>']);
  delen.sort((a, b) => a[0] - b[0]);
  let uit = '', p = 0;
  for (const [i, len, o, s] of delen) { if (i < p) continue; uit += esc(t.slice(p, i)) + o + esc(t.slice(i, i + len)) + s; p = i + len; }
  return uit + esc(t.slice(p));
}
// v: { toon:[strofe-indexen], markeer:{k:[n]}, klik:bool, gekozen:'k-n', goed:['k-n'], fout:['k-n'], letters:bool, beginrijm:bool,
//      invoer:{k:[letters]}, oordeel:{k:true/false}, extra:html, caption:[,] }
function tekenGedicht(g, v = {}) {
  const toon = v.toon || g.strofen.map((_, k) => k);
  const strofen = toon.map(k => {
    const st = g.strofen[k], regels = regelsVan(st);
    const li = regels.map((r, n) => {
      const sl = `${k}-${n}`;
      const cls = [v.goed?.includes(sl) ? 'goed' : v.fout?.includes(sl) ? 'fout' : v.markeer?.[k]?.includes(n) ? 'mark' : '', v.beginrijm && st.beginrijm.includes(n) ? 'br' : ''];
      const tekst = regelHtml(r, st, n, v);
      const inhoud = v.klik && !v.markeer?.[k]?.includes(n) ? `<button type="button" class="regel" data-regel="${sl}" aria-pressed="${v.gekozen === sl}" aria-label="Regel ${n + 1}: ${esc(r.trim())}">${tekst}</button>` : tekst;
      let letter = '';
      if (v.invoer) { const l = v.invoer[k]?.[n] || ''; letter = `<button type="button" class="rl ${l ? 'rl-' + l : 'leeg'}" data-letter="${sl}" aria-label="Rijmletter regel ${n + 1}: ${l || 'nog geen'}">${l || '·'}</button>`; }
      else if (v.letters) letter = `<span class="rl rl-${st.schema[n]}"><span class="sr-only">rijmletter </span>${st.schema[n]}</span>`;
      return letter ? `<li class="metletter ${cls.join(' ')}"><span class="rt">${inhoud}</span>${letter}</li>` : `<li class="${cls.join(' ')}">${inhoud}</li>`;
    }).join('');
    const oordeel = v.oordeel && k in v.oordeel ? `<p class="strofecheck ${v.oordeel[k] ? 'goed' : 'fout'}">${v.oordeel[k] ? '✓ Deze strofe klopt.' : '✗ Deze strofe klopt nog niet.'}</p>` : '';
    return `<ol class="strofe" aria-label="Strofe ${k + 1}">${li}</ol>${oordeel}`;
  }).join('');
  const woorden = g.woorden.length ? `<dl class="woordenlijst" aria-label="Moeilijke woorden">${g.woorden.map(([w, u]) => `<div><dt>${esc(w)}</dt>: <dd>${esc(u)}</dd></div>`).join('')}</dl>` : '';
  const deel = g.heel && toon.length === g.strofen.length ? '' : `<p class="small">${toon.length === 1 ? `Strofe ${g.strofen[toon[0]].nr + 1}` : 'Een deel'} uit dit gedicht.</p>`;
  $('#stage').innerHTML = `<div class="spellingknop"><button type="button" class="btn sec" id="spelling" aria-pressed="${S.origineel}">Originele spelling</button></div>
    <h2 class="leestitel">${esc(g.titel)}</h2><p class="dichter">${esc(g.auteur)}</p>${deel}
    <div class="gedicht-strofen">${strofen}</div>${woorden}${v.extra || ''}
    <p class="bronregel">Uit: ${esc(g.auteur)}, <i>${esc(g.bundel)}</i> (${esc(g.editie)}). Publiek domein, via <a href="${esc(g.url)}" rel="noopener">${esc(g.bron)}</a>. ${S.origineel ? 'Originele spelling.' : 'Spelling gemoderniseerd door Oefenlab; de woorden zijn niet veranderd.'}</p>`;
  $('#spelling').onclick = () => { S.origineel = !S.origineel; render(); $('#spelling')?.focus(); meld(S.origineel ? 'Originele spelling' : 'Moderne spelling'); };
  $('#caption').innerHTML = v.caption ? `<div class="f">${v.caption[0]}</div><div class="hand">${v.caption[1]}</div>` : '';
}

// ---------- vragen ----------
const vind = id => DATA.find(g => g.id === id);
const alleStrofen = () => DATA.flatMap(g => g.strofen.map((st, k) => ({ g, st, k })));
function cijferOpties(goed) { const rest = schud([goed - 1, goed + 1, goed + 2, goed - 2].filter(x => x > 0)).slice(0, 2); return schud([goed, ...rest].map(String)); }

function vraagRijm({ g, st, k }) {
  const kandidaten = [...st.schema].map((l, n) => n).filter(n => [...st.schema].filter(x => x === st.schema[n]).length >= 2);
  const n = kies(kandidaten), goed = kandidaten.filter(m => m !== n && st.schema[m] === st.schema[n]).map(m => `${k}-${m}`);
  const partners = goed.map(s => eindwoord(st, +s.split('-')[1]));
  return { g, stap: 'rijm', soort: 'Eindrijm', klik: true, toon: [k], markeer: { [k]: [n] },
    vraag: `Klik de regel aan die <b>rijmt</b> op regel ${n + 1}.`, check: x => goed.includes(x), goedRegels: goed,
    uitleg: `<i>${esc(eindwoord(st, n))}</i> rijmt op <i>${partners.map(esc).join('</i> en <i>')}</i>: het eind van die woorden klinkt hetzelfde.` };
}
function vraagSchema({ g, st, k }) {
  const opties = schud(Object.entries(SOORT).map(([s, naam]) => `${naam} (${s})`)), goed = `${SOORT[st.schema]} (${st.schema})`;
  const paren = [...new Set(st.schema)].map(l => [...st.schema].map((x, n) => x === l ? n : -1).filter(n => n >= 0)).filter(p => p.length > 1);
  return { g, stap: 'schema', soort: 'Rijmschema', toon: [k], opties, check: x => x === goed, goed, toonLetters: true,
    vraag: 'Welk rijmschema heeft deze strofe?',
    uitleg: `${paren.map(p => `regel ${p.map(n => n + 1).join(' en ')} (<i>${p.map(n => esc(eindwoord(st, n))).join(' – ')}</i>)`).join(' en ')} rijmen. Dat is <b>${st.schema}</b>: ${SOORT[st.schema]}.` };
}
function vraagBeginrijm({ g, st, k }) {
  const goed = st.beginrijm.map(n => `${k}-${n}`);
  return { g, stap: 'vorm', soort: 'Beginrijm', klik: true, toon: [k], check: x => goed.includes(x), goedRegels: goed, toonBegin: true,
    vraag: `Klik ${goed.length > 1 ? 'een' : 'de'} regel aan met <b>beginrijm</b>.`,
    uitleg: `In ${goed.length > 1 ? 'deze regels' : 'die regel'} beginnen een paar woorden met dezelfde klank. Dat is beginrijm (alliteratie). ${goed.length > 1 ? 'Beide regels waren goed.' : ''}` };
}
function vraagWelkRijm({ g, st, k }) {
  const begin = Math.random() < .5 && st.beginrijm.length;
  if (begin) {
    const n = st.beginrijm[0];
    return { g, stap: 'vorm', soort: 'Soort rijm', toon: [k], markeer: { [k]: [n] }, opties: schud(['beginrijm', 'eindrijm', 'geen rijm']), goed: 'beginrijm', check: x => x === 'beginrijm', toonBegin: true,
      vraag: 'Welk rijm zie je <b>binnen</b> de gemarkeerde regel?', uitleg: 'In de regel beginnen woorden met dezelfde klank: beginrijm. Eindrijm gaat over twee verschillende regels.' };
  }
  const l = [...st.schema].find(x => [...st.schema].filter(y => y === x).length > 1), pr = [...st.schema].map((x, n) => x === l ? n : -1).filter(n => n >= 0).slice(0, 2);
  return { g, stap: 'vorm', soort: 'Soort rijm', toon: [k], markeer: { [k]: pr }, opties: schud(['beginrijm', 'eindrijm', 'geen rijm']), goed: 'eindrijm', check: x => x === 'eindrijm', toonLetters: true,
    vraag: 'Welk rijm zie je tussen de twee gemarkeerde regels?', uitleg: `<i>${esc(eindwoord(st, pr[0]))}</i> en <i>${esc(eindwoord(st, pr[1]))}</i> staan aan het eind van de regels en rijmen: eindrijm.` };
}
function vraagStrofen(g) {
  const n = g.strofen.length;
  return { g, stap: 'vorm', soort: 'Strofen tellen', opties: cijferOpties(n), goed: String(n), check: x => x === String(n),
    vraag: 'Uit hoeveel <b>strofen</b> bestaat dit gedicht?', uitleg: `Tussen de strofen staat steeds een witregel. Dit gedicht heeft ${n} strofen.` };
}
function vraagRegels(g) {
  const n = g.strofen.reduce((s, st) => s + st.modern.length, 0);
  return { g, stap: 'vorm', soort: 'Versregels tellen', opties: cijferOpties(n), goed: String(n), check: x => x === String(n),
    vraag: 'Hoeveel <b>versregels</b> heeft dit hele gedicht?', uitleg: `${g.strofen.map(st => st.modern.length).join(' + ')} = ${n} versregels.` };
}
function vraagVormnaam(g) {
  if (g.id === 'sonnet') {
    const terzet = Math.random() < .5;
    return terzet
      ? { g, stap: 'vorm', soort: 'Vorm', markeer: { 2: [0, 1, 2] }, opties: schud(['terzet', 'kwatrijn', 'sonnet']), goed: 'terzet', check: x => x === 'terzet',
          vraag: 'Hoe heet de gemarkeerde strofe van drie regels?', uitleg: `Een strofe van drie regels heet een <b>terzet</b>. ${BEGRIP.sonnet}` }
      : { g, stap: 'vorm', soort: 'Vorm', opties: schud(['sonnet', 'kwatrijn', 'terzet']), goed: 'sonnet', check: x => x === 'sonnet',
          vraag: 'Welke vaste vorm heeft dit gedicht?', uitleg: `Tel: 4 + 4 + 3 + 3 = 14 regels. ${BEGRIP.sonnet}` };
  }
  return { g, stap: 'vorm', soort: 'Vorm', opties: schud(['kwatrijn', 'terzet', 'sonnet']), goed: 'kwatrijn', check: x => x === 'kwatrijn',
    vraag: 'Dit hele gedicht is één strofe. Hoe heet een strofe van vier regels?', uitleg: `${BEGRIP.kwatrijn} Een terzet heeft drie regels, een sonnet veertien.` };
}
const STAPPEN = [
  { id: 'rijm', naam: 'Eindrijm', kort: 'Klik de regel die rijmt op de gemarkeerde regel.', ex: 'maneschijn – gordijn · wacht – nacht', ronde: 10, gehaald: 8 },
  { id: 'schema', naam: 'Rijmschema', kort: 'Gepaard (aabb), gekruist (abab) of omarmend (abba)?', ex: 'aabb · abab · abba', ronde: 10, gehaald: 8 },
  { id: 'vorm', naam: 'Beginrijm en vorm', kort: 'Beginrijm vinden, strofen en regels tellen, kwatrijn en sonnet.', ex: 'lief lonkt de lucht · 4 + 4 + 3 + 3', ronde: 10, gehaald: 8 }
];
function eenPerGedicht(lijst, n = 10) {
  const uit = [], gezien = new Set();
  for (const x of schud(lijst)) if (!gezien.has(x.g.id)) { gezien.add(x.g.id); uit.push(x); }
  for (const x of schud(lijst)) if (uit.length < n && !uit.includes(x)) uit.push(x);
  return uit.slice(0, n);
}
function vragenVoor(stap) {
  const st = alleStrofen();
  if (stap === 'rijm') return eenPerGedicht(st.filter(x => [...x.st.schema].some(l => x.st.schema.split(l).length > 2))).map(vraagRijm);
  if (stap === 'schema') return eenPerGedicht(st.filter(x => SOORT[x.st.schema])).map(vraagSchema);
  const heel = DATA.filter(g => g.heel);
  const maak = [
    ...schud(st.filter(x => x.st.beginrijm.length)).slice(0, 3).map(vraagBeginrijm),
    ...schud(st.filter(x => x.st.beginrijm.length && SOORT[x.st.schema])).slice(0, 2).map(vraagWelkRijm),
    ...schud(heel.filter(g => g.strofen.length > 1)).slice(0, 2).map(vraagStrofen),
    ...schud(heel).slice(0, 1).map(vraagRegels),
    ...schud(heel.filter(g => g.strofen.length === 1 && g.strofen[0].modern.length === 4)).slice(0, 1).map(vraagVormnaam),
    vraagVormnaam(vind('sonnet'))
  ];
  return schud(maak).slice(0, 10);
}
let R = { oefen: null };
function startOefen(id) { const st = STAPPEN.find(s => s.id === id); R.oefen = { stap: st, vragen: vragenVoor(id), i: 0, res: [] }; nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus(); }
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, fouteOpties: [], foutRegels: [], fb: null }; }
function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  if (keuze === null || keuze === undefined) { q.fb = { soort: 'info', html: v.klik ? 'Klik eerst een regel aan in het gedicht.' : 'Kies eerst een antwoord.' }; render(); return; }
  q.poging++;
  if (v.check(keuze)) { q.goed = true; q.gekozen = keuze; q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` }; }
  else {
    q.fout = true;
    if (v.klik) q.foutRegels = [...q.foutRegels, keuze]; else q.fouteOpties = [...q.fouteOpties, keuze];
    if (q.poging < 2) { q.hint = true; q.gekozen = null; q.fb = { soort: 'bad', html: '<b>Niet goed.</b> Kijk naar de hint en probeer het nog een keer.' }; }
    else { q.goed = false; q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.uitleg}` }; }
  }
  render(); ($('#q-verder') || $('[data-opt]:not(:disabled)') || $('#stage button.regel'))?.focus(); meld(q.fb.html);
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
  const v = r.vragen[r.i], q = r.q, klaar = q.goed !== null;
  tekenGedicht(v.g, { toon: v.toon, markeer: v.markeer, klik: v.klik && !klaar, gekozen: q.gekozen,
    goed: klaar && v.klik ? v.goedRegels : [], fout: v.klik ? q.foutRegels : [], letters: klaar && (v.toonLetters || v.stap === 'rijm'), beginrijm: klaar && v.toonBegin,
    caption: [esc(v.g.titel), v.klik ? (klaar ? 'De goede regel is groen.' : 'Klik een regel aan in het gedicht.') : v.markeer ? 'Let op de gemarkeerde regels.' : 'Lees het gedicht.'] });
  const invoer = v.opties
    ? `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => { const fout = q.fouteOpties.includes(o); return `<button type="button" class="choice ${klaar && o === v.goed ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`
    : `<p class="small">Jouw keuze: ${q.gekozen ? `regel ${+q.gekozen.split('-')[1] + 1}` : '–'}</p>`;
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`
    : `${v.klik ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}</span><span class="tag">${esc(v.soort)}</span><span class="grow"></span><button type="button" class="link" id="q-stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.vraag}</div></div>
    ${invoer}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${HINT[v.stap]}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  $$('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  $$('#stage button.regel').forEach(b => b.onclick = () => { q.gekozen = b.dataset.regel; q.fb = null; render(); $(`#stage button.regel[data-regel="${q.gekozen}"]`)?.focus(); });
  $('#q-check') && ($('#q-check').onclick = () => controleer(r, q.gekozen));
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint = true; render(); meld(HINT[v.stap]); });
  $('#q-verder') && ($('#q-verder').onclick = () => verder(r));
  $('#q-stop').onclick = () => { R.oefen = null; render(); };
}
function renderResultaat(r) {
  const schoon = r.res.filter(x => x.schoon).length, st = r.stap, gehaald = schoon >= st.gehaald, volgende = STAPPEN[STAPPEN.indexOf(st) + 1];
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${esc(st.naam)}</p>
    <div class="sumgrid"><div><b>${schoon}</b>zonder fout</div><div><b>${r.res.length - schoon}</b>met een fout</div></div>
    ${gehaald ? `<div class="fb good"><b>Gehaald!</b> ${volgende ? `Ga door met: ${esc(volgende.naam.toLowerCase())}.` : 'Je hebt alle onderdelen gedaan.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${st.gehaald} van de ${st.ronde} vragen zonder fout nodig. Bekijk de uitleg en probeer het nog een keer.</div>`}
    <div class="actions">${gehaald && volgende ? `<button type="button" class="btn" id="r-volgende">${esc(volgende.naam)} →</button>` : ''}<button type="button" class="btn ${gehaald && volgende ? 'sec' : ''}" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">Naar het overzicht</button></div></section>`;
  $('#r-volgende') && ($('#r-volgende').onclick = () => startOefen(volgende.id));
  $('#r-opnieuw').onclick = () => startOefen(st.id); $('#r-terug').onclick = () => { R.oefen = null; render(); };
}
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt het gedicht.</span></div>'; $('#caption').innerHTML = ''; }
function renderOefen() {
  const r = R.oefen;
  if (r?.klaar) return renderResultaat(r);
  if (r) return renderVraag(r);
  leegBeeld();
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen met echte oude gedichten. Werk van boven naar beneden. Bij een fout krijg je één nieuwe poging met een hint.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  $$('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}

// ---------- Vrij proberen: zelf rijmletters zetten ----------
let VT = { invoer: {}, oordeel: null, toon: false, begin: false };
function nieuwVrij() { VT = { invoer: {}, oordeel: null, toon: false, begin: false }; }
function renderVrij() {
  const L = DATA, i = Math.min(S.vrij.i || 0, L.length - 1), g = L[i];
  const metBegin = g.strofen.some(st => st.beginrijm.length);
  const extra = VT.toon ? `<div class="betekenis">${g.strofen.map((st, k) => `<p>${g.strofen.length > 1 ? `Strofe ${k + 1}: ` : ''}<b>${st.schema}</b>${SOORT[st.schema] ? ` (${SOORT[st.schema]})` : ''}</p>`).join('')}${g.id === 'sonnet' ? `<p>${BEGRIP.sonnet}</p>` : ''}</div>` : '';
  tekenGedicht(g, { invoer: VT.toon ? null : VT.invoer, letters: VT.toon, oordeel: VT.toon ? null : VT.oordeel, beginrijm: VT.begin, extra,
    caption: ['Vrij proberen', VT.toon ? 'Rijmwoorden met dezelfde letter rijmen.' : 'Tik op de bolletjes om een rijmletter te kiezen.'] });
  $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Geef elke regel een <b>rijmletter</b>. Tik op het bolletje achter de regel: a, b, c, d. Regels die rijmen krijgen dezelfde letter. Controleer daarna.</p>
    <div class="pick kiezer"><div class="picklabel"><label for="vitem">Gedicht</label> <span>(${L.length})</span></div><div class="pickrow"><select id="vitem">${L.map((y, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${esc(y.auteur)}: ${esc(y.titel.slice(0, 40))}</option>`).join('')}</select></div></div>
    <div class="actions"><button type="button" class="btn" id="v-check" ${VT.toon ? 'disabled' : ''}>Controleer</button><button type="button" class="btn sec" id="v-toon" aria-pressed="${VT.toon}">Toon het rijm</button>${metBegin ? `<button type="button" class="btn sec" id="v-begin" aria-pressed="${VT.begin}">Toon beginrijm</button>` : ''}<button type="button" class="btn sec" id="v-volgende">Volgend gedicht →</button></div>
    <div class="fb ${VT.oordeel ? (Object.values(VT.oordeel).every(Boolean) ? 'good' : 'bad') : ''}" id="v-fb">${VT.oordeel ? (Object.values(VT.oordeel).every(Boolean) ? '<b>Alles klopt!</b> Kies een ander gedicht of zet <i>Toon het rijm</i> aan.' : '<b>Nog niet alles klopt.</b> Kijk bij de strofen met een ✗. Lees de laatste woorden hardop.') : ''}</div></section>`;
  $('#vitem').onchange = e => { S.vrij.i = +e.target.value; nieuwVrij(); render(); $('#vitem')?.focus(); };
  $$('#stage button.rl').forEach(b => b.onclick = () => {
    const [k, n] = b.dataset.letter.split('-').map(Number), rij = VT.invoer[k] ||= g.strofen[k].modern.map(() => '');
    rij[n] = LETTERS[(LETTERS.indexOf(rij[n]) + 1) % LETTERS.length]; VT.oordeel = null; render(); $(`#stage button.rl[data-letter="${k}-${n}"]`)?.focus();
  });
  $('#v-check').onclick = () => {
    VT.oordeel = Object.fromEntries(g.strofen.map((st, k) => [k, canoniek(st.schema.split('').map((_, n) => VT.invoer[k]?.[n] || '·')) === canoniek(st.schema)]));
    const ok = Object.values(VT.oordeel).every(Boolean); render(); $('#v-check')?.focus(); meld(ok ? 'Alles klopt.' : 'Nog niet alles klopt.');
  };
  $('#v-toon').onclick = () => { VT.toon = !VT.toon; render(); $('#v-toon')?.focus(); };
  $('#v-begin') && ($('#v-begin').onclick = () => { VT.begin = !VT.begin; render(); $('#v-begin')?.focus(); });
  $('#v-volgende').onclick = () => { S.vrij.i = (i + 1) % L.length; nieuwVrij(); render(); $('#v-volgende')?.focus(); };
}

// ---------- Uitleg ----------
const tabel = namen => `<table class="begrippen">${namen.map(b => `<tr><th>${b}</th><td>${BEGRIP[b]}</td></tr>`).join('')}</table>`;
const DIAS = [
  { id: 'regels', kop: 'Versregel en strofe', tekst: `Een gedicht bestaat uit <b>versregels</b>. Een groepje regels heet een <b>strofe</b>. Tussen twee strofen staat een witregel. Dit gedicht heeft drie strofen van vier regels.${tabel(['versregel', 'strofe'])}`,
    beeld: () => tekenGedicht(vind('maneschijn'), { caption: ['Drie strofen', 'Elke strofe heeft vier versregels.'] }) },
  { id: 'eindrijm', kop: 'Eindrijm', tekst: 'Kijk naar het <b>laatste woord</b> van elke regel. <i>Maneschijn</i> en <i>gordijn</i> rijmen: de laatste klinker en wat erna komt klinken hetzelfde (<i>-ijn</i>). Ook <i>wacht</i> en <i>nacht</i> rijmen. Dat heet <b>eindrijm</b>. Het gaat om de klank: <i>licht</i> rijmt ook op het oude <i>digt</i>.',
    beeld: () => tekenGedicht(vind('maneschijn'), { toon: [0], letters: true, caption: ['Eindrijm', 'Rijmwoorden zijn gekleurd.'] }) },
  { id: 'schema', kop: 'Het rijmschema', tekst: 'Met letters laat je zien welke regels rijmen. Het eerste rijmwoord krijgt de letter <b>a</b>. Rijmt een volgend woord daarop, dan krijgt het ook a. Een nieuwe klank krijgt b, dan c. Zo krijg je het <b>rijmschema</b>, bijvoorbeeld <b>abab</b>.',
    beeld: () => tekenGedicht(vind('slapen'), { letters: true, caption: ['Rijmschema abab', 'slaapt – gaapt, leeft – heeft'] }) },
  { id: 'soorten', kop: 'Gepaard, gekruist en omarmend', tekst: `Drie rijmschema's komen veel voor.${tabel(['gepaard rijm', 'gekruist rijm', 'omarmend rijm'])}<div class="schemakaart"><div><code>aabb</code> wezen, gelezen, wijn, zijn</div><div><code>abab</code> slaapt, leeft, gaapt, heeft</div><div><code>abba</code> zin, gaan, verstaan, gewin</div></div>`,
    beeld: () => tekenGedicht(vind('zin'), { letters: true, caption: ['Omarmend rijm', 'Regel 2 en 3 staan tussen regel 1 en 4 in.'] }) },
  { id: 'beginrijm', kop: 'Beginrijm', tekst: `Rijm kan ook aan het <b>begin</b> van woorden zitten. <i>Lief lonkt de lucht</i>: drie woorden beginnen met een l. Dat heet <b>beginrijm</b> of <b>alliteratie</b>. Het staat vaak binnen één regel. Dichters gebruiken het om een regel mooi te laten klinken.`,
    beeld: () => tekenGedicht(vind('lief-lonkt'), { beginrijm: true, caption: ['Beginrijm', 'Lief lonkt de lucht'] }) },
  { id: 'vorm', kop: 'Vaste vormen', tekst: `Sommige vormen hebben een naam.${tabel(['kwatrijn', 'terzet', 'sonnet'])}Tel de regels per strofe. Dit gedicht heeft 4 + 4 + 3 + 3 = 14 regels: een sonnet. De dichter schreef het over sonnetten.`,
    beeld: () => tekenGedicht(vind('sonnet'), { letters: true, caption: ['Een sonnet', '4 + 4 + 3 + 3 = 14 regels'] }) },
  { id: 'oud', kop: 'Oude gedichten lezen', tekst: 'Deze gedichten zijn meer dan honderd jaar oud. Daarom staan ze in <b>moderne spelling</b>: <i>zoo</i> wordt <i>zo</i>, <i>oogen</i> wordt <i>ogen</i>. De woorden zelf zijn niet veranderd. Met de knop <b>Originele spelling</b> zie je hoe de dichter het schreef. Moeilijke woorden staan onder het gedicht.',
    beeld: () => tekenGedicht(vind('luilekkerland'), { caption: ['Oude spelling', 'Probeer de knop Originele spelling.'] }) }
]; // einde DIAS
let UITLEG = 0;
const naarStap = id => { const i = DIAS.findIndex(d => d.id === id); if (i >= 0) { UITLEG = i; S.tab = 'uitleg'; render(); } };
function renderUitleg() {
  const D = DIAS, k = Math.min(UITLEG, D.length - 1), d = D[k];
  d.beeld();
  $('#left').innerHTML = `<section class="card walk"><h2>Uitleg</h2><div class="wprog">${k + 1} van ${D.length}<span class="wdots">${D.map((_, i) => `<button type="button" aria-label="Uitleg ${i + 1}: ${esc(D[i].kop)}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${esc(d.kop)}</h3><div>${d.tekst}</div></div>${UitlegHulp.html(d.id, HULP, { titel: d.kop, laatste: k === D.length - 1 })}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === D.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card"><h2>Zo doe je het</h2><ol><li>Lees het gedicht hardop. Kijk bij de moeilijke woorden.</li><li>Kijk naar het laatste woord van elke regel en geef rijmletters: a, b, c.</li><li>Kijk naar de vorm: hoeveel strofen, hoeveel regels per strofe? Hoor je beginrijm?</li></ol>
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
  wisMoment = 0; S = { tab: S.tab, voortgang: {}, vrij: { i: 0 }, origineel: false }; R = { oefen: null }; nieuwVrij(); render(); st.textContent = 'Voortgang gewist.';
};
const terug = UitlegHulp.hervat();
if (terug) { const i = DIAS.findIndex(d => d.id === terug); if (i >= 0) { UITLEG = i; S.tab = 'uitleg'; } }
render();
