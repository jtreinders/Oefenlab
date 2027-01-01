// Taallab — gedeelde motor voor de kleine grammaticalabs van Engels, Frans en Duits en de spellinglabs van Nederlands (één onderdeel per lab).
// Een lab = een html-bestand met <body data-lab="to-be"> en een databestand <lab>.js met uitleg en zinnen.
// Grammatica: alles = een html-bestand met <body data-labs="to-be,a-an:tatoeba,…"> en een keuzelijst #onderdeel:
// dezelfde motor, met alle onderdelen van de taal. De voortgang per onderdeel is dezelfde als in het kleine lab.
// Oefenvormen: klik (woorden aanklikken), kies (knoppen) en vul (typen). Niets wordt verstuurd; voortgang alleen in localStorage.
import { meng, registreer } from '../nederlands/taallabs/grammatica/mengen.js';
import { maakItem, zinTekst, hoofd, zinSleutel, spreekTekst } from './taallab-zin.js';
import './uitleghulp.js'; // hulpknoppen in Uitleg, alleen voor labs met `hulp` in hun databestand (proef #2233)
const MIX = 'alles-door-elkaar';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vak = document.body.dataset.vak, taal = document.body.dataset.taal || 'en';
// Frans: in getoonde Franse tekst staat een smalle vaste spatie vóór ? ! : (besluit JT 22-12-2026, #1570).
// Alleen bij het tonen: de zinnen in de databestanden en wat de leerling typt blijven zonder die spatie.
if (taal === 'fr') {
  const NNBSP = '\u202F', VOOR = /(^|[^\s\d\u00A0\u202F])([?!:])(?=$|[\s»"”')\]])/g;
  const fixNode = n => {
    const el = n.parentElement;
    if (!el || el.closest('input,textarea,script,style,button.teken') || el.closest('[lang]')?.getAttribute('lang') !== 'fr') return;
    // Leesteken vooraan in een tekstdeel: alleen als er direct ervoor tekst staat (bijvoorbeeld het woord in een eigen span).
    const ervoor = n.previousSibling || el.previousSibling;
    const t = n.data.replace(VOOR, (m, a, b, i) => (i === 0 && a === '' && !(ervoor && /\S$/.test(ervoor.textContent || ''))) ? m : a + NNBSP + b);
    if (t !== n.data) n.data = t;
  };
  const loop = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) fixNode(n); };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 3 ? fixNode(n) : n.nodeType === 1 && loop(n)))).observe(document.body, { childList: true, subtree: true });
  loop(document.body);
}
// Alle onderdelen (alleen op Grammatica: alles). "id:tatoeba" = dat onderdeel heeft ook Tatoeba-zinnen.
const ALLES = (document.body.dataset.labs || '').split(',').filter(Boolean).map(x => { const [id, extra] = x.split(':'); return { id, extra }; });
// Een taal kan twee verzamellabs hebben (onderbouw en bovenbouw). Met <body data-opslag="bovenbouw"> krijgen de keuze en
// 'Alle onderdelen door elkaar' een eigen plek. De voortgang per onderdeel blijft gedeeld met het kleine lab.
const OPSLAG = document.body.dataset.opslag ? `_${document.body.dataset.opslag}` : '';
const sleutelVoor = id => `taallab_${vak}${id === MIX ? OPSLAG : ''}_${id}`;
const KEUZE = `taallab_${vak}${OPSLAG}_alles`;
let labId, LAB, EXTRA, SLEUTEL, STAPPEN;
// Laadt het databestand (naast de pagina) en eventueel <lab>.tatoeba.js, met vertaling en bronvermelding per zin.
let laadNr = 0;
const bronLaadt = new Map();
function laadBron(id, extra) {
  if (!bronLaadt.has(id)) {
    const laden = id === 'context'
      ? import('../nederlands/taallabs/grammatica/context.js').then(m => ({ data: m.maakContext(taal), extra: null }))
      : Promise.all([import(new URL(`${id}.js`, location.href).href), extra ? import(new URL(`${id}.${extra}.js`, location.href).href) : null])
        .then(([d,e]) => ({ data: d.default, extra: e?.default || null }));
    bronLaadt.set(id,laden.catch(fout => { bronLaadt.delete(id); throw fout; }));
  }
  return bronLaadt.get(id);
}
let bronnen = [];
// ---------- voorlezen ----------
// Per lab staat in audio/<lab>.js welke volledige zinnen een voorleesbestand hebben (bronnen/taallab/bouw-audio.mjs).
// Zonder die lijst (bijvoorbeeld een nieuw lab) is er geen luisterknop. Er wordt niets verstuurd: het zijn vaste mp3-bestanden.
const audioLijst = new Map();
function laadAudio(id) {
  if (!audioLijst.has(id)) audioLijst.set(id, import(new URL(`audio/${id}.js`, location.href).href).then(m => new Set(m.default)).catch(() => new Set()));
  return audioLijst.get(id);
}
const geladenAudio = new Map();
async function bereidAudio(ids) { for (const id of ids) if (id !== 'context' && id !== MIX) geladenAudio.set(id, await laadAudio(id)); }
function audioVoor(id, tekst) {
  const sleutel = zinSleutel(spreekTekst(tekst));
  return geladenAudio.get(id)?.has(sleutel) ? new URL(`audio/${id}/${sleutel}.mp3`, location.href).href : null;
}
const speler = typeof Audio === 'function' ? new Audio() : null;
function speelZin(url, knop) {
  if (!speler || !url) return;
  speler.pause(); speler.src = url; speler.currentTime = 0;
  speler.play().catch(() => meld('Het geluid kon niet starten.'));
  knop?.setAttribute('aria-pressed', 'true');
  speler.onended = speler.onpause = () => knop?.setAttribute('aria-pressed', 'false');
}
const stopZin = () => { if (speler && !speler.paused) speler.pause(); };
const luisterKnop = (url, id = 'q-luister') => url ? `<button type="button" class="btn sec" id="${id}" aria-pressed="false" data-url="${esc(url)}">Luister naar de zin</button>` : '';
const mixStappen = [
  { id: 'herkennen', nr: 1, naam: 'Herkennen', kort: 'Klik aan of kies een vorm.', vormen: ['klik','kies'] },
  { id: 'toepassen', nr: 2, naam: 'Toepassen', kort: 'Vul in of zet in de goede volgorde.', vormen: ['vul','orden'] },
  { id: 'mix', nr: 3, naam: 'Alles door elkaar', kort: 'Alle oefenvormen.', vormen: ['klik','kies','vul','orden'] }
];
async function laadLab(id, extra) {
  const nr = ++laadNr;
  const gemengd = id === MIX;
  const bron = gemengd ? { data: { titel: 'Alle onderdelen door elkaar', regels: {} }, extra: null } : await laadBron(id,extra);
  const groep = gemengd ? await Promise.all(ALLES.filter(o => o.id !== MIX).map(async o => {
    const b = await laadBron(o.id,o.extra);
    return { id: o.id, titel: b.data.titel, stappen: maakStappen(b.data,b.extra,o.id) };
  })) : [];
  await bereidAudio(gemengd ? groep.map(g => g.id) : [id]);
  if (nr !== laadNr) return false;
  labId = id; LAB = bron.data; EXTRA = bron.extra; SLEUTEL = sleutelVoor(id);
  bronnen = groep;
  STAPPEN = gemengd ? mixStappen : maakStappen(LAB,EXTRA,id);
  S = leesStaat();
  return true;
}
const RONDE = 10, GEHAALD = 8;
const VORMNAAM = { klik: 'aanklikken', kies: 'kiezen', vul: 'invullen', orden: 'volgorde' };

// ---------- zinnen ontleden ----------
const maakStappen = (lab, extra, id) => lab.stappen.map((s, i) => {
  const st = { ...s, nr: i + 1, labId: id, titel: lab.titel, regels: lab.regels };
  st.items = s.zinnen.map((z, k) => maakItem(s, z, k));
  for (const [z, nl, nr, maker, nlNr] of extra?.[s.id] || []) st.items.push({ ...maakItem(s, z, `t${nr}`), nl, bron: { nr, maker, nlNr } });
  return st;
});
const bronRegel = b => `Zin: Tatoeba nr. ${b.nr}${b.maker ? ` (${esc(b.maker)})` : ''}, vertaling nr. ${b.nlNr}. Licentie CC BY 2.0 FR.`;
const norm = t => t.trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ');
// Stap met exact: true (bijvoorbeeld hoofdletters oefenen): hoofdletters tellen wel mee.
const normExact = t => t.trim().replace(/[’`´]/g, "'").replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ');
const TEKENS = { fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ô', 'ë', 'ï', 'œ'], de: ['ä', 'ö', 'ü', 'ß'] }[taal] || [];
const schud = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- toestand ----------
let S;
function leesStaat() {
  let st = { tab: 'vrij', voortgang: {}, gezien: [], uitleg: 0, herhaal: {}, mixGezien: [] };
  try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') st = { ...st, ...o, voortgang: { ...(o.voortgang || {}) }, gezien: Array.isArray(o.gezien) ? o.gezien : [] }; } catch { /* zonder opslag werkt het lab ook */ }
  if (!st.herhaal || typeof st.herhaal !== 'object') st.herhaal = {};
  if (!Array.isArray(st.mixGezien)) st.mixGezien = [];
  if (!['oefen', 'vrij', 'uitleg'].includes(st.tab)) st.tab = 'vrij';
  return st;
}
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
const URLP = new URLSearchParams(location.search), tabUitUrl = URLP.get('tab');
let R = { oefen: null, vrij: null };
const rondes = new Map();          // lopende ronde per werkvorm (niet bewaard)

function kiesItems(stap, aantal) {
  const gezien = new Set(S.gezien), vers = stap.items.filter(i => !gezien.has(i.id));
  const pool = schud([...(vers.length >= aantal ? vers : stap.items)]).slice(0, aantal);
  S.gezien = [...S.gezien, ...pool.map(i => i.id)].slice(-150);
  return pool;
}
function gemengdeZinnen(vormen, aantal, adaptief) {
  const gezien = new Set(S.mixGezien);
  const lijst = meng(bronnen,aantal,adaptief ? S.herhaal : {},bron => {
    return schud(bron.stappen.filter(s => vormen.includes(s.vorm)).flatMap(stap => stap.items.map(item => ({
      stap, item, sleutel: `${bron.id}:${item.id}`
    })))).sort((a,b) => Number(gezien.has(a.sleutel)) - Number(gezien.has(b.sleutel)));
  },schud).map(b => b.item);
  S.mixGezien = [...S.mixGezien,...lijst.map(b => b.sleutel)].slice(-240);
  return lijst;
}
function nieuweVraag(r) {
  r.q = { item: r.items[r.i], keuze: [], tekst: '', poging: 0, hint: r.lijst && r.modus === 'oefen' && r.hulp === 0 ? 1 : 0, goed: null, fout: false, fb: null, volg: [] };
  // Keuzes die per zin in het bestand staan, worden elke keer gehusseld: anders staat het goede antwoord steeds op dezelfde plek.
  // Vaste keuzes per stap (zoals vergelijking / metafoor / personificatie) houden hun volgorde.
  if (r.q.item.eigenOpties && r.q.item.opties) r.q.opties = schud([...r.q.item.opties]);
  const st = r.q.item.stukken;
  if (st) { let p; do { p = schud(st.map((_, i) => i)); } while (st.length > 1 && p.every((v, i) => v === i)); r.q.pool = p; }
}
function startOefen(nr) {
  const stap = STAPPEN[nr - 1];
  const lijst = labId === MIX ? gemengdeZinnen(stap.vormen,RONDE,true) : null;
  const items = lijst ? lijst.map(x => x.item) : kiesItems(stap,RONDE);
  R.oefen = { modus: 'oefen', stap, items, lijst, i: 0, res: [], hints: 0, hulp: 0, reeks: 0 };
  nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus();
}
function startVrij() {
  const lijst = labId === MIX ? gemengdeZinnen(mixStappen[2].vormen,bronnen.length,false)
    : schud(STAPPEN.flatMap(stap => kiesItems(stap,4).map(item => ({ item, stap }))));
  R.vrij = { modus: 'vrij', lijst, i: 0, res: [], hints: 0, items: lijst.map(x => x.item) };
  nieuweVraag(R.vrij);
}
const grens = lengte => Math.ceil(lengte * GEHAALD / RONDE);

// ---------- het beeld: de zin ----------
function tekenZin(item, stap, q) {
  if (!item) { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de zin.</span></div>'; $('#caption').innerHTML = ''; return; }
  const klaar = q.goed !== null, toon = klaar, keuze = new Set(q.keuze);
  if (stap.vorm === 'orden') {
    const punt = `<span class="leesteken" aria-hidden="true">${esc(item.eind)}</span>`;
    const rij = klaar ? item.antwoord[0][0].split(' ').map(w => `<span class="tokw"><span class="tokrij"><span class="tok ok">${esc(w)}</span></span><span class="lab"></span></span>`).join('') + punt
      : q.volg.length ? q.volg.map(i => `<span class="tokw"><span class="tokrij"><button type="button" class="tok" data-weg="${i}" aria-label="${esc(item.stukken[i])}: haal weg">${esc(item.stukken[i])}</button></span><span class="lab"></span></span>`).join('') + punt
      : '<span class="leeg">Klik hieronder de woorden aan, in de goede volgorde.</span>';
    $('#stage').innerHTML = `<div class="zin" lang="${taal}" role="group" aria-label="Jouw zin">${rij}</div>`;
    $('#caption').innerHTML = klaar && stap.regels?.[item.regel] ? `<div class="f">Regel</div><div class="hand">${stap.regels?.[item.regel]}</div>` : '';
    return;
  }
  const html = item.woorden.map((x, i) => {
    const na = x.na ? `<span class="leesteken" aria-hidden="true">${esc(x.na)}</span>` : '';
    if (x.gat) {
      const inhoud = toon ? esc(hoofd(item.antwoord[0][x.gi], i, x)) : (stap.vorm === 'vul' && q.tekst && item.gaten === 1 ? esc(q.tekst) : '&nbsp;');
      return `<span class="tokw"><span class="tokrij">${x.voor ? `<span class="vast">${esc(x.voor)}</span>` : ''}<span class="tok gat ${toon ? 'ok' : ''}">${inhoud}</span>${x.achter ? `<span class="vast">${esc(x.achter)}</span>` : ''}${na}</span><span class="lab">${toon ? '<span class="v">✓</span>' : ''}</span></span>`;
    }
    if (stap.vorm === 'klik') {
      const isDoel = item.doel.includes(i), fout = (q.foutKeuze || []).includes(i) || (klaar && !q.goed && keuze.has(i) && !isDoel);
      const cls = ['tok', toon && isDoel ? 'ok' : '', fout ? 'no' : ''].filter(Boolean).join(' ');
      return `<span class="tokw"><span class="tokrij"><button type="button" class="${cls}" data-i="${i}" aria-pressed="${keuze.has(i)}" ${klaar ? 'disabled' : ''}>${esc(x.w)}</button>${na}</span><span class="lab">${toon && isDoel ? '<span class="v">✓</span>' : fout ? '<span class="x">✗</span>' : ''}</span></span>`;
    }
    return `<span class="tokw"><span class="tokrij"><span class="tok">${esc(x.w)}</span>${na}</span><span class="lab"></span></span>`;
  }).join('');
  $('#stage').innerHTML = `<div class="zin" lang="${taal}" role="group" aria-label="De zin">${html}</div>`;
  // Een stap kan bij elke zin een beeld geven, bijvoorbeeld een klok: beeld: item => svg-tekst (alleen eigen inhoud, geen invoer).
  const beeld = stap.beeld?.(item);
  $('#caption').innerHTML = (beeld ? `<div class="vraagbeeld">${beeld}</div>` : '') + (klaar && stap.regels?.[item.regel] ? `<div class="f">Regel</div><div class="hand">${stap.regels?.[item.regel]}</div>` : '');
}
// Beslisboom in Uitleg (optioneel): LAB.uitleg.boom = { titel, start, knopen: { id: { vraag, uitleg?, opties: [[tekst, naar], …] } of { eind } } }.
let boomPad = null;
function renderBoom(b) {
  if (!boomPad || !b.knopen[boomPad[0]?.id]) boomPad = [{ id: b.start }];
  const stappen = boomPad.map((p, i) => {
    const k = b.knopen[p.id], laatste = i === boomPad.length - 1;
    if (k.eind) return `<li class="boom-eind"><span class="boom-mk" aria-hidden="true">✓</span><div tabindex="-1" class="boom-nu">${k.eind}</div></li>`;
    if (!laatste) return `<li class="boom-klaar"><span class="boom-mk" aria-hidden="true">${i + 1}</span><div><span>${k.vraag}</span> <b>${esc(p.keuze)}</b></div></li>`;
    return `<li class="boom-vraag"><span class="boom-mk" aria-hidden="true">${i + 1}</span><div><p class="boom-nu" tabindex="-1"><b>${k.vraag}</b></p>${k.uitleg ? `<p class="small">${k.uitleg}</p>` : ''}<div class="opts" role="group" aria-label="Kies een antwoord">${k.opties.map(([t], j) => `<button type="button" class="opt" data-boom="${j}">${esc(t)}</button>`).join('')}</div></div></li>`;
  }).join('');
  return `<section class="card naslag boom"><h2>${esc(b.titel || 'Loop het schema door')}</h2><p class="small">Kies bij elke vraag een antwoord. Zo kom je stap voor stap bij de goede vorm.</p><ol class="boomlijst">${stappen}</ol>${boomPad.length > 1 ? '<div class="actions"><button type="button" class="btn sec" id="boom-terug">← Stap terug</button><button type="button" class="btn sec" id="boom-opnieuw">Opnieuw</button></div>' : ''}</section>`;
}
function bindBoom(b) {
  const naar = () => { render(); [...document.querySelectorAll('.boom .boom-nu')].pop()?.focus(); };
  document.querySelectorAll('[data-boom]').forEach(k => k.onclick = () => { const nu = boomPad[boomPad.length - 1], [t, doel] = b.knopen[nu.id].opties[+k.dataset.boom]; nu.keuze = t; boomPad.push({ id: doel }); naar(); });
  $('#boom-terug') && ($('#boom-terug').onclick = () => { boomPad.pop(); delete boomPad[boomPad.length - 1].keuze; naar(); });
  $('#boom-opnieuw') && ($('#boom-opnieuw').onclick = () => { boomPad = null; naar(); });
}
const toonAntwoord = a => a.join(' … ');
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = t.replace(/<[^>]+>/g, ''); }, 30); }

// ---------- vraag ----------
const isGoed = (item, o) => item.antwoord.some(a => a.join('+') === o);
function hints(item, stap) { return [stap.hint, stap.regels?.[item.regel]].filter(Boolean); }
function renderVraag(r) {
  const q = r.q, item = q.item, stap = r.lijst?.[r.i]?.stap || r.stap, klaar = q.goed !== null, oef = r.modus === 'oefen';
  tekenZin(item, stap, q);
  const h = hints(item, stap), toonHint = q.hint ? `<div class="fb hint"><b>Hint.</b> ${h.slice(0, q.hint).join(' ')}</div>` : '';
  const laatste = oef && r.i === r.items.length - 1;
  let invoer = '';
  if (stap.vorm === 'kies') invoer = `<div class="opts" role="group" aria-label="Kies">${(q.opties || item.opties).map(o => `<button type="button" class="opt ${klaar && isGoed(item, o) ? 'ok' : ''} ${q.gekozen === o && !isGoed(item, o) ? 'no' : ''}" data-opt="${esc(o)}" lang="${taal}" ${klaar || (q.fouteOpties || []).includes(o) ? 'disabled' : ''}>${esc(o.replace('+', ' … '))}</button>`).join('')}</div>`;
  if (stap.vorm === 'vul') invoer = `<form id="q-form" class="inrow" autocomplete="off"><label class="sr-only" for="q-in">Jouw antwoord</label><input id="q-in" lang="${taal}" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(q.tekst)}" ${klaar ? 'disabled' : ''}>${klaar ? '' : '<button class="btn" id="q-check">Controleer</button>'}</form>${item.gaten > 1 && !klaar ? '<p class="small">Typ de twee woorden achter elkaar, met een spatie ertussen.</p>' : ''}${TEKENS.length && !klaar ? `<div class="tekens" role="group" aria-label="Bijzondere tekens">${TEKENS.map(c => `<button type="button" class="teken" data-teken="${c}" lang="${taal}" aria-label="Teken ${c}">${c}</button>`).join('')}</div>` : ''}`;
  if (stap.vorm === 'orden') invoer = klaar ? '' : `<div class="opts blokjes" role="group" aria-label="Woorden om te plaatsen">${q.pool.filter(i => !q.volg.includes(i)).map(i => `<button type="button" class="opt" data-stuk="${i}" lang="${taal}">${esc(item.stukken[i])}</button>`).join('') || '<span class="small">Alle woorden staan in de zin. Klik in de zin op een woord om het terug te zetten.</span>'}</div>`;
  if (stap.vorm === 'klik') invoer = `<p class="keuzeregel">Jouw keuze: <b lang="${taal}">${esc(q.keuze.map(i => item.woorden[i].w).join(', ')) || '–'}</b></p>`;
  // Na het antwoord: de goede zin beluisteren (als er een voorleesbestand is).
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende zin →'}</button>${luisterKnop(audioVoor(stap.labId || labId, zinTekst(item, true)))}`
    : `${stap.vorm === 'klik' || stap.vorm === 'orden' ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${stap.vorm === 'orden' && q.volg.length ? '<button type="button" class="btn sec" id="q-leeg">Opnieuw</button>' : ''}${q.hint < h.length ? `<button type="button" class="btn sec hintbtn" id="q-hint">${q.hint ? 'Meer hulp' : 'Hint'}</button>` : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${oef ? `${r.stap.nr}. ${esc(r.stap.naam)} · zin ${r.i + 1} van ${r.items.length}` : `Vrij proberen · zin ${r.res.length + 1}`}</span><span class="tag">${VORMNAAM[stap.vorm]}</span>${r.lijst && oef ? `<span class="tag">${['Met hulp','Minder hulp','Zelfstandig'][r.hulp]}</span>` : ''}<span class="grow"></span>${oef ? '<button type="button" class="link" id="q-stop">Stoppen</button>' : ''}</div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="ask">${esc(stap.titel)}</div><div class="big vraagtekst">${item.vraag ? esc(item.vraag) : stap.vraag}</div></div>${item.nl ? (q.vert ? `<p class="vertaling" id="q-vertaling" tabindex="-1"><span class="vlabel">Nederlands:</span> ${esc(item.nl)}</p>` : '<p class="vertknop"><button type="button" class="btn sec" id="q-vert">Toon de vertaling</button></p>') : ''}
    ${invoer}${toonHint}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div><div class="actions">${knoppen}</div>${klaar && item.bron ? `<p class="bronregel">${bronRegel(item.bron)}</p>` : ''}</section>`;
  document.querySelectorAll('#stage button.tok').forEach(b => b.onclick = () => { const i = +b.dataset.i, k = q.keuze.indexOf(i); if (k >= 0) q.keuze.splice(k, 1); else q.keuze.push(i); q.foutKeuze = []; render(); document.querySelector(`#stage button[data-i="${i}"]`)?.focus(); });
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, stap, b.dataset.opt));
  if ($('#q-form')) { $('#q-form').onsubmit = e => { e.preventDefault(); q.tekst = $('#q-in').value; controleer(r, stap, q.tekst); }; $('#q-in').oninput = e => { q.tekst = e.target.value; }; }
  else if ($('#q-check')) $('#q-check').onclick = () => controleer(r, stap, stap.vorm === 'orden' ? q.volg : q.keuze);
  document.querySelectorAll('[data-stuk]').forEach(b => b.onclick = () => { q.volg.push(+b.dataset.stuk); q.fb = null; render(); (document.querySelector('[data-stuk]') || $('#q-check'))?.focus(); });
  document.querySelectorAll('[data-weg]').forEach(b => b.onclick = () => { q.volg = q.volg.filter(i => i !== +b.dataset.weg); q.fb = null; render(); (document.querySelector('[data-stuk]') || $('#q-check'))?.focus(); });
  $('#q-leeg') && ($('#q-leeg').onclick = () => { q.volg = []; q.fb = null; render(); document.querySelector('[data-stuk]')?.focus(); });
  document.querySelectorAll('[data-teken]').forEach(b => b.onclick = () => {
    const el = $('#q-in'), a = el.selectionStart ?? el.value.length, e = el.selectionEnd ?? a;
    el.value = el.value.slice(0, a) + b.dataset.teken + el.value.slice(e); q.tekst = el.value; el.focus(); el.setSelectionRange(a + 1, a + 1);
  });
  $('#q-vert') && ($('#q-vert').onclick = () => { q.vert = true; render(); $('#q-vertaling')?.focus(); meld(`Nederlands: ${esc(item.nl)}`); });
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint++; r.hints++; render(); ($('#q-hint') || $('#q-in') || $('#q-check'))?.focus(); meld(h[q.hint - 1]); });
  $('#q-verder') && ($('#q-verder').onclick = () => { stopZin(); verder(r); });
  $('#q-luister') && ($('#q-luister').onclick = e => speelZin(e.currentTarget.dataset.url, e.currentTarget));
  $('#q-stop') && ($('#q-stop').onclick = () => { R.oefen = null; render(); });
}
function controleer(r, stap, invoer) {
  const q = r.q, item = q.item, h = hints(item, stap);
  let goed, wat = '';
  if (stap.vorm === 'orden') {
    if (invoer.length < item.stukken.length) { q.fb = { soort: 'info', html: 'Gebruik eerst alle woorden.' }; render(); document.querySelector('[data-stuk]')?.focus(); return; }
    goed = item.antwoord.some(a => a[0] === invoer.map(i => item.stukken[i]).join(' '));
    wat = 'De volgorde klopt nog niet.';
  } else if (stap.vorm === 'klik') {
    if (!invoer.length) { q.fb = { soort: 'info', html: 'Klik eerst een woord aan in de zin.' }; render(); document.querySelector('#stage button.tok:not(:disabled)')?.focus(); meld(q.fb.html); return; }
    const mist = item.doel.filter(i => !invoer.includes(i)), teveel = invoer.filter(i => !item.doel.includes(i));
    goed = !mist.length && !teveel.length; q.foutKeuze = teveel;
    wat = [mist.length ? `Je mist ${mist.length} ${mist.length === 1 ? 'woord' : 'woorden'}.` : '', teveel.length ? `Dit hoort er niet bij: <span lang="${taal}">${esc(teveel.map(i => item.woorden[i].w).join(', '))}</span>.` : ''].join(' ');
  } else if (stap.vorm === 'kies') {
    goed = isGoed(item, invoer); q.gekozen = invoer; if (!goed) q.fouteOpties = [...(q.fouteOpties || []), invoer];
    wat = `Je koos <span lang="${taal}">${esc(invoer.replace('+', ' … '))}</span>. Dat past hier niet.`; // geen zin die met een kleine letter begint (#1634)
  } else {
    if (!norm(invoer)) { q.fb = { soort: 'info', html: 'Typ eerst je antwoord.' }; render(); $('#q-in')?.focus(); return; }
    const nm = stap.exact ? normExact : norm;
    goed = item.antwoord.some(a => nm(a.join(' ')) === nm(invoer));
    wat = `Jij typte: <b lang="${taal}">${esc(invoer.trim())}</b>.`;
  }
  q.poging++;
  const regel = stap.regels?.[item.regel] || '';
  if (goed) { q.goed = true; q.fb = { soort: 'good', html: `<b>Goed!</b> ${regel}` }; }
  else if (q.poging < 2 && !(stap.vorm === 'kies' && item.opties.length <= 2)) {
    q.fout = true; q.hint = Math.max(q.hint, 1);
    q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${wat} Kijk naar de hint en probeer het nog een keer.${stap.vorm === 'orden' ? ' Klik in de zin op een woord om het terug te zetten.' : ''}` };
  } else {
    q.fout = true; q.goed = false;
    q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${wat} Goed is: <b lang="${taal}">${esc(stap.vorm === 'klik' ? item.doel.map(i => item.woorden[i].w).join(', ') : toonAntwoord(item.antwoord[0]) + (item.eind || ''))}</b>. ${regel}` };
  }
  render(); ($('#q-verder') || $('#q-in') || document.querySelector('[data-weg]') || $('#q-check') || document.querySelector('[data-opt]:not(:disabled)'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  const q = r.q; r.res.push({ zin: zinTekst(q.item, true), schoon: !q.fout });
  if (r.lijst && r.modus === 'oefen') {
    registreer(S.herhaal,r.lijst[r.i].stap.labId,!q.fout);
    r.reeks = q.fout ? 0 : r.reeks + 1;
    if (q.fout) r.hulp = Math.max(0,r.hulp-1);
    else if (r.reeks >= (r.hulp === 0 ? 2 : 3)) { r.hulp = Math.min(2,r.hulp+1); r.reeks = 0; }
  }
  r.i++;
  if (r.modus === 'vrij') { if (r.i >= r.lijst.length) { const res = r.res, hn = r.hints; startVrij(); R.vrij.res = res; R.vrij.hints = hn; } else nieuweVraag(r); render(); $('#left .prompt')?.focus(); return; }
  if (r.i >= r.items.length) {
    const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
    p.best = Math.max(p.best, schoon); if (schoon >= grens(r.items.length)) p.gehaald = true; S.voortgang[r.stap.id] = p; r.klaar = true;
    render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); $('#left .prompt')?.focus();
}

// ---------- werkvormen ----------
function renderOefen() {
  const r = R.oefen;
  if (r && r.klaar) {
    const schoon = r.res.filter(x => x.schoon).length; tekenZin(null);
    const volgende = STAPPEN[r.stap.nr];
    $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${r.stap.nr}. ${esc(r.stap.naam)}</p>
      <div class="sumgrid"><div><b>${schoon}</b>zonder fout</div><div><b>${r.res.length - schoon}</b>met een fout</div><div><b>${r.hints}</b>hints</div></div>
      ${schoon >= grens(r.items.length) ? `<div class="fb good"><b>Gehaald!</b> ${volgende ? `Ga door met stap ${volgende.nr}: ${esc(volgende.naam.toLowerCase())}.` : 'Je hebt alle stappen van dit lab gedaan.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${grens(r.items.length)} van de ${r.items.length} zinnen zonder fout nodig. Bekijk de uitleg en oefen deze stap nog een keer.</div>`}
      <ul class="reslist" lang="${taal}">${r.res.map(x => `<li><span class="mk ${x.schoon ? 'ok' : 'no'}">${x.schoon ? '✓' : '✗'}</span>${esc(x.zin)}</li>`).join('')}</ul>
      <div class="actions">${schoon >= grens(r.items.length) && volgende ? `<button type="button" class="btn" id="r-volgende">Stap ${volgende.nr} →</button>` : ''}<button type="button" class="btn ${schoon >= grens(r.items.length) && volgende ? 'sec' : ''}" id="r-opnieuw">Nog een ronde</button><button type="button" class="btn sec" id="r-terug">Naar het overzicht</button></div></section>`;
    $('#r-volgende') && ($('#r-volgende').onclick = () => startOefen(volgende.nr));
    $('#r-opnieuw').onclick = () => startOefen(r.stap.nr); $('#r-terug').onclick = () => { R.oefen = null; render(); };
    return;
  }
  if (r) return renderVraag(r);
  tekenZin(null);
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  const lengte = labId === 'context' ? STAPPEN[0].items.length : RONDE;
  const adaptief = labId === MIX ? '<p>Na een fout geeft de volgende vraag meer hulp. Onderdelen die je lastig vindt, krijgen voorrang in de volgende ronde.</p>' : '';
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>${STAPPEN.length === 3 ? 'Drie' : STAPPEN.length} stappen, van makkelijk naar moeilijk. Een ronde is ${lengte} zinnen. Met ${grens(lengte)} zinnen zonder fout heb je de stap gehaald.</p>${adaptief}
    <ol class="path">${STAPPEN.map(s => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : s.nr}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex" lang="${taal}">${s.items ? esc(zinTekst(s.items[0], false)) : ''}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.nr}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${lengte}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(+b.dataset.start));
}
function renderVrij() { if (!R.vrij) startVrij(); renderVraag(R.vrij); }
function renderUitleg() {
  if (labId === MIX) {
    tekenZin(null);
    const links = bronnen.map(b => `<li><a href="?onderdeel=${b.id}&amp;tab=uitleg">${esc(b.titel)}</a></li>`).join('');
    $('#left').innerHTML = `<section class="card"><h2>Alle onderdelen door elkaar</h2>
      <p>Herken eerst wat de vraag vraagt. Zoek dan de regel voor tijd, woordsoort, zinsdeel of woordvolgorde.</p>
      <p>Bekijk de uitleg van het onderdeel dat je wilt herhalen.</p><ul>${links}</ul></section>`;
    return;
  }
  const u = LAB.uitleg, vb = u.voorbeelden, k = Math.min(S.uitleg, vb.length - 1), v = vb[k];
  const hulp = (id, o) => LAB.hulp && id ? UitlegHulp.html(id, LAB.hulp, o) : '';
  const item = maakItem({ id: 'vb' }, v.zin, k);
  tekenZin(item, { vorm: 'klik' }, { keuze: [], goed: true });
  $('#caption').innerHTML = `<div class="f">Voorbeeld ${k + 1}</div><div class="hand">${v.tekst}</div>`;
  $('#left').innerHTML = `<section class="card"><h2>Uitleg</h2><h3>${esc(LAB.titel)}</h3><p>${u.wat}</p>
      ${u.tabel ? `<div class="tabelrol" tabindex="0" role="region" aria-label="Tabel met vormen"><table class="taaltabel" lang="${taal}"><tbody>${u.tabel.map(rij => `<tr>${rij.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${hulp('wat', { groep: 'wat' })}</section>${u.interactief ? `<section class="card" id="interactief"><h2>${esc(u.interactief.titel)}</h2>${u.interactief.html()}</section>` : ''}
    <section class="card walk"><h2>Voorbeelden</h2><div class="wprog">Voorbeeld ${k + 1} van ${vb.length}<span class="wdots">${vb.map((_, i) => `<button type="button" aria-label="Voorbeeld ${i + 1}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><p class="vbzin" lang="${taal}">${esc(item.woorden.map(x => x.w + x.na).join(' '))}</p><p>${v.tekst}</p></div>${hulp(v.id, { groep: 'voorbeeld', titel: `Voorbeeld ${k + 1}` })}
      ${luisterKnop(audioVoor(labId, zinTekst(item, true)), 'w-luister') ? `<div class="actions">${luisterKnop(audioVoor(labId, zinTekst(item, true)), 'w-luister')}</div>` : ''}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === vb.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card naslag"><h2>Zo doe je het</h2><ol>${u.stappen.map(x => `<li>${x}</li>`).join('')}</ol><h3>Let op</h3><ul>${u.letop.map(x => `<li>${x}</li>`).join('')}</ul>${hulp('zo-doe-je-het', { groep: 'naslag', laatste: true })}
      <div class="actions"><button type="button" class="btn" id="u-oefen">Ga oefenen →</button></div></section>${u.boom ? renderBoom(u.boom) : ''}${EXTRA ? `<section class="card naslag"><h2>Bron van de zinnen</h2><p>De meeste zinnen zijn voor Oefenlab geschreven. Bij sommige zinnen staat de knop <b>Toon de vertaling</b>. Die zinnen komen van Tatoeba (tatoeba.org), licentie CC BY 2.0 FR. Na je antwoord zie je het nummer van de zin en de naam van de maker. In de zin is alleen een woord weggelaten of gemarkeerd.</p></section>` : ''}`;
  const ga = i => { S.uitleg = Math.max(0, Math.min(vb.length - 1, i)); render(); };
  $('#w-vor').onclick = () => { ga(k - 1); $('#w-vor')?.focus(); }; $('#w-vol').onclick = () => { ga(k + 1); ($('#w-vol')?.disabled ? $('#w-vor') : $('#w-vol'))?.focus(); };
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#w-luister') && ($('#w-luister').onclick = e => speelZin(e.currentTarget.dataset.url, e.currentTarget));
  $('#u-oefen').onclick = () => kiesTab('oefen');
  if (u.boom) bindBoom(u.boom);
  if (u.interactief) u.interactief.start($('#interactief')); // eigen proefje van een lab: { titel, html(), start(el) }
  if (LAB.hulp) UitlegHulp.koppel();
}
function render() {
  document.querySelectorAll('nav.tabs button').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === S.tab)); b.tabIndex = b.dataset.tab === S.tab ? 0 : -1; });
  ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[S.tab]();
  const r = R[S.tab];
  $('#score').textContent = S.tab === 'oefen' && r && !r.klaar && r.res?.length ? `${r.res.filter(x => x.schoon).length} van ${r.res.length} foutloos` : '';
  bewaar();
}
function kiesTab(t) { if (!S) return; /* het lab laadt nog */ stopZin(); S.tab = t; render(); }
document.querySelectorAll('nav.tabs button').forEach((b, i, alle) => {
  b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const nb = alle[(i + n + alle.length) % alle.length]; nb.focus(); kiesTab(nb.dataset.tab); };
});
$('#wis-voortgang').onclick = () => {
  const nu = Date.now(), st = $('#docent-status');
  if (!(render.wis && nu - render.wis < 5000)) { render.wis = nu; st.textContent = 'Je voortgang wissen? Klik nog een keer om te bevestigen.'; return; }
  // Op Grammatica: alles wis je de voortgang van alle onderdelen (die is gedeeld met de kleine labs).
  for (const { id } of ALLES) try { localStorage.removeItem(sleutelVoor(id)); } catch { /* geen opslag */ }
  rondes.clear(); render.wis = 0; S = { tab: S.tab, voortgang: {}, gezien: [], uitleg: 0, herhaal: {}, mixGezien: [] }; R = { oefen: null, vrij: null }; render(); st.textContent = 'Voortgang gewist.';
};
const docentAantal = () => {
  $('#docent-aantal').textContent = labId === MIX
    ? String(bronnen.reduce((n,b) => n + b.stappen.reduce((t,s) => t + s.items.length,0),0))
    : STAPPEN.map(s => `${s.naam.toLowerCase()} ${s.items.length}`).join(', ');
};

// ---------- Grammatica: alles: onderdeel kiezen ----------
async function kiesOnderdeel(id, focus) {
  const o = ALLES.find(x => x.id === id) || ALLES[0];
  rondes.set(labId,R);
  try {
    if (!await laadLab(o.id, o.extra)) return;
    UitlegHulp.sluit(); // hulp van het vorige onderdeel klapt niet open bij het nieuwe
  } catch {
    $('#onderdeel').value = labId;
    meld('Het onderdeel kon niet laden. Probeer het opnieuw.');
    return;
  }
  S.tab = $('nav.tabs [aria-selected=true]').dataset.tab; R = rondes.get(o.id) || { oefen: null, vrij: null }; boomPad = null;
  try { localStorage.setItem(KEUZE, JSON.stringify({ lab: o.id })); } catch { /* geen opslag */ }
  try { const u = new URL(location.href); u.searchParams.set('onderdeel', o.id); u.searchParams.delete('tab'); history.replaceState(null, '', u); } catch { /* bijvoorbeeld file:// */ }
  $('#onderdeel').value = o.id;
  const i = ALLES.indexOf(o);
  $('#onderdeel-vorig').disabled = i === 0; $('#onderdeel-volgend').disabled = i === ALLES.length - 1;
  docentAantal(); render(); meld(`Onderdeel: ${LAB.titel}`);
  if (focus) $(focus)?.focus();
}
if (ALLES.length) {
  let start = URLP.get('onderdeel');
  if (!ALLES.some(x => x.id === start)) { try { start = JSON.parse(localStorage.getItem(KEUZE) || 'null')?.lab; } catch { start = null; } }
  const o = ALLES.find(x => x.id === start) || ALLES[0];
  await laadLab(o.id, o.extra);
  if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
  if (LAB.hulp && UitlegHulp.hervat()) S.tab = 'uitleg'; // terug van een hulplink naar een ander lab
  $('#onderdeel').value = o.id;
  $('#onderdeel').onchange = e => kiesOnderdeel(e.target.value);
  const stap = n => { const i = ALLES.findIndex(x => x.id === labId) + n; if (ALLES[i]) kiesOnderdeel(ALLES[i].id, n < 0 ? (i === 0 ? '#onderdeel' : '#onderdeel-vorig') : (i === ALLES.length - 1 ? '#onderdeel' : '#onderdeel-volgend')); };
  $('#onderdeel-vorig').onclick = () => stap(-1); $('#onderdeel-volgend').onclick = () => stap(1);
  const i = ALLES.indexOf(o); $('#onderdeel-vorig').disabled = i === 0; $('#onderdeel-volgend').disabled = i === ALLES.length - 1;
} else {
  await laadLab(document.body.dataset.lab, document.body.dataset.extra);
  if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
  if (LAB.hulp && UitlegHulp.hervat()) S.tab = 'uitleg'; // terug van een hulplink naar een ander lab
}
docentAantal();
render();
