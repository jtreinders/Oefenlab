// Taal herkennen — letterlijk en figuurlijk, formeel en informeel, feit, mening en argument (Nederlands, leerjaar 1).
// Het materiaal komt uit de Tekstenbank (../tekstenbank/data/leerjaar-1.json, sleutel taal_herkennen).
// Niets wordt verstuurd; voortgang alleen in localStorage.

import { HULP } from './uitleghulp.js';
const { UitlegHulp } = window;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const kies = a => a[Math.floor(Math.random() * a.length)];
const SPLIT = /(?<=[.!?])\s+(?=[A-Z‘“"'(])/;
const SLEUTEL = 'taalherkennen_staat';

const SOORTNAAM = { aanhef: 'aanhef', aanspreekvorm: 'aanspreekvorm', afsluiting: 'afsluiting', woordkeuze: 'woordkeuze', zinsbouw: 'zinsbouw', leesteken: 'leesteken' };
const SOORTVRAAG = {
  aanhef: 'de <b>aanhef</b>: hoe de schrijver begint',
  aanspreekvorm: 'de <b>aanspreekvorm</b>: hoe de schrijver de lezer aanspreekt (<i>u</i> of <i>je</i>)',
  afsluiting: 'de <b>afsluiting</b>: hoe de schrijver eindigt',
  woordkeuze: 'een <b>woord of woordgroep</b> dat laat zien hoe formeel of informeel de tekst is',
  zinsbouw: 'een stuk met een <b>zinsbouw</b> die past bij het register',
  leesteken: 'een <b>leesteken</b> dat bij het register past'
};
const SOORTHINT = {
  aanhef: 'De aanhef staat helemaal aan het begin, vaak met een komma erachter: <i>Geachte …</i>, <i>Beste …</i> of <i>Hoi</i>.',
  aanspreekvorm: 'Zoek het woord waarmee de schrijver de lezer aanspreekt. Formeel is dat <i>u</i>, informeel <i>je</i> of <i>jij</i>.',
  afsluiting: 'De afsluiting staat aan het eind: <i>Met vriendelijke groet</i>, <i>Groetjes</i>, <i>Alvast bedankt</i>.',
  woordkeuze: 'Vergelijk met de andere versie. Welke woorden zijn anders gekozen? Formeel klinkt deftiger, informeel zoals je praat.',
  zinsbouw: 'Kijk hoe de zin in elkaar zit: lang en volledig of kort en los.',
  leesteken: 'Een uitroepteken of veel uitroeptekens past bij informeel schrijven.'
};
const ROLNAAM = { standpunt: 'standpunt', argument: 'argument', toelichting: 'toelichting', feit: 'feit', mening: 'losse mening' };
const ROLVRAAG = {
  standpunt: 'Klik het <b>standpunt</b> aan: de zin die zegt wat de schrijver vindt of wil.',
  argument: 'Klik een <b>argument</b> aan: een zin die uitlegt <i>waarom</i> de schrijver dat vindt.',
  feit: 'Klik het <b>feit</b> aan: een controleerbare zin die in deze tekst als feit wordt gegeven.',
  mening: 'Klik de <b>mening die geen argument is</b> aan: de schrijver vindt iets, maar het helpt het standpunt niet.'
};
const ROLHINT = {
  standpunt: 'Het standpunt staat vaak aan het begin of aan het eind. Er staan vaak woorden in als <i>moet</i>, <i>moeten</i> of <i>daarom vind ik</i>.',
  argument: 'Een argument geeft een reden. Je kunt er vaak <i>want</i> of <i>omdat</i> voor zetten. Woorden als <i>ten eerste</i> en <i>bovendien</i> helpen ook. Een zin met <i>dus</i> na een feit kan ook een argument zijn: uit het feit volgt een reden voor het standpunt.',
  feit: 'Zoek een controleerbare bewering, bijvoorbeeld over een tijd, een getal, een plaats of een regel. Een bewering die klopt, is een feit. In dit oefenbetoog is de beschreven situatie het uitgangspunt.',
  mening: 'Zoek een zin waarin de schrijver iets vindt (mooi, lelijk, ouderwets), maar die niets met het standpunt te maken heeft.'
};

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrij: { soort: 'betoog', i: 0 } };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) }, vrij: { ...S.vrij, ...(o.vrij || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- data ----------
let FIG = [], LETT = [], PAREN = [], BETOGEN = [], ZINNEN = [];
const lijst = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
function bereik(tekst, stuk) { const b = tekst.indexOf(stuk); return b < 0 || tekst.indexOf(stuk, b + 1) >= 0 ? null : [b, b + stuk.length]; }
async function laad() {
  const lj = await fetch('../tekstenbank/data/leerjaar-1.json').then(r => r.json());
  const th = lj.taal_herkennen;
  FIG = th.items.filter(r => (r.type === 'spreekwoord' || r.type === 'uitdrukking') && r.afleiders?.length === 3 && bereik(r.tekst, r.doelfrase_in_tekst));
  LETT = (th.letterlijke_zinnen || []).filter(r => bereik(r.tekst, r.doelfrase_in_tekst));
  const perPaar = {};
  for (const r of th.items.filter(r => (r.type === 'formeel' || r.type === 'informeel') && r.markeringen)) {
    const m = Object.entries(r.markeringen).flatMap(([soort, v]) => lijst(v).map(stuk => ({ soort, stuk, bereik: bereik(r.tekst, stuk) })));
    if (m.some(x => !x.bereik)) continue;
    (perPaar[r.paar_id] ||= {})[r.type] = { ...r, kenmerken: m };
  }
  PAREN = Object.values(perPaar).filter(p => p.formeel && p.informeel);
  for (const r of th.items.filter(r => r.type === 'betoog')) {
    const zinnen = r.tekst.split('\n\n').map(a => a.trim().split(SPLIT));
    const rol = {};
    rol[r.standpunt] = 'standpunt'; r.argumenten.forEach(a => { rol[a] = 'argument'; }); rol[r.feit] = 'feit';
    lijst(r.mening_geen_argument).forEach(m => { rol[m] = 'mening'; });
    lijst(r.toelichting).forEach(z => { rol[z] = 'toelichting'; });   // legt een argument verder uit (#1523)
    const plat = zinnen.flat();
    if (Object.keys(rol).some(z => plat.filter(y => y === z).length !== 1)) continue;   // tekst en markering passen niet
    BETOGEN.push({ ...r, zinnen, rol });
  }
  ZINNEN = (th.feit_of_mening || []).filter(r => r.antwoord === 'feit' || (r.antwoord === 'mening' && r.signaalwoord && bereik(r.tekst, r.signaalwoord)));
}
const bronregel = r => {
  const n = r.rechten?.naamsvermelding;
  return n && n !== 'Oefenlab' ? `Vindplaats: ${esc(n)}. De voorbeeldsituatie is nieuw geschreven.` : 'Oefentekst uit de Tekstenbank (Oefenlab).';
};

// ---------- het beeld ----------
function caption(c) { $('#caption').innerHTML = c ? `<div class="f">${c[0]}</div><div class="hand">${c[1]}</div>` : ''; }
function markeer(tekst, stukken) {
  // stukken: [{bereik:[b,e], cls, label}] — niet overlappend
  let uit = '', pos = 0;
  for (const s of [...stukken].sort((a, b) => a.bereik[0] - b.bereik[0])) {
    if (s.bereik[0] < pos) continue;
    uit += esc(tekst.slice(pos, s.bereik[0])) + `<mark class="${s.cls}">${esc(tekst.slice(...s.bereik))}${s.label ? `<sup>${esc(s.label)}</sup>` : ''}</mark>`;
    pos = s.bereik[1];
  }
  return uit + esc(tekst.slice(pos));
}
function woordknoppen(tekst, gekozen) {
  let uit = '', pos = 0;
  for (const m of tekst.matchAll(/\S+/g)) {
    uit += esc(tekst.slice(pos, m.index)) + `<button type="button" class="woord" data-b="${m.index}" data-e="${m.index + m[0].length}" aria-pressed="${gekozen === m.index}">${esc(m[0])}</button>`;
    pos = m.index + m[0].length;
  }
  return uit + esc(tekst.slice(pos));
}
function tekenFig(r, v = {}) {
  const b = bereik(r.tekst, r.doelfrase_in_tekst);
  $('#stage').innerHTML = `<p class="kort">${markeer(r.tekst, [{ bereik: b, cls: 'doel' }])}</p>
    ${v.betekenis ? `<div class="betekenis"><b>${esc(r.lemma || r.doelfrase_in_tekst)}</b><br>${esc(r.opdracht?.modelantwoord || r.uitleg || '')}</div>` : ''}
    <p class="bronregel">${bronregel(r)}</p>`;
  caption(v.caption);
}
function tekenBrief(p, v = {}) {
  // v.volgorde: ['formeel','informeel'] of omgekeerd; v.alleen: 'formeel'|'informeel'; v.toon: true (alle kenmerken); v.klik: type dat klikbaar is
  const volg = v.alleen ? [v.alleen] : (v.volgorde || ['formeel', 'informeel']);
  $('#stage').innerHTML = volg.map((t, i) => {
    const r = p[t];
    const lab = v.alleen ? '' : `<p class="brieflabel">Tekst ${'AB'[i]}${v.toon ? ` · ${t}` : ''}</p>`;
    const inhoud = v.klik === t ? woordknoppen(r.tekst, v.gekozen) : v.toon || v.toonIn === t ? markeer(r.tekst, r.kenmerken.filter(k => !v.soort || k.soort === v.soort || v.toon).map(k => ({ bereik: k.bereik, cls: 'kenmerk', label: SOORTNAAM[k.soort] }))) : esc(r.tekst);
    return `${lab}<div class="brief ${v.klik === t ? 'klikbaar' : ''}">${inhoud}</div>`;
  }).join('') + '<p class="bronregel">Oefentekst uit de Tekstenbank (Oefenlab).</p>';
  caption(v.caption);
}
function tekenBetoog(r, v = {}) {
  // v.toon: {rol:true}; v.klik: true; v.gekozen: zin; v.fout: [zinnen]
  const html = r.zinnen.map(zinnen => `<p class="alinea" style="padding-left:8px">${zinnen.map(z => {
    const rol = r.rol[z], toon = rol && v.toon?.[rol], fout = v.fout?.includes(z);
    const cls = ['zin', toon ? 'rol-' + rol : '', fout ? 'fout' : ''].filter(Boolean).join(' ');
    const label = toon ? `<span class="rollabel">${ROLNAAM[rol]}</span>` : '';
    return v.klik ? `<button type="button" class="${cls}" data-zin="${esc(z)}" aria-pressed="${v.gekozen === z}">${esc(z)}</button>${label}` : `<span class="${cls}">${esc(z)}</span>${label}`;
  }).join(' ')}</p>`).join('');
  $('#stage').innerHTML = `<h2 class="leestitel">${esc(r.titel)}</h2>${html}<p class="bronregel">Oefentekst uit de Tekstenbank (Oefenlab).</p>`;
  caption(v.caption);
}
function tekenZin(r, v = {}) {
  const b = v.toon && r.antwoord === 'mening' ? bereik(r.tekst, r.signaalwoord) : null;
  $('#stage').innerHTML = `<p class="zinkaart">${b ? markeer(r.tekst, [{ bereik: b, cls: 'kenmerk', label: 'mening' }]) : esc(r.tekst)}</p><p class="bronregel">Oefenzin uit de Tekstenbank (Oefenlab).</p>`;
  caption(v.caption);
}

// ---------- vragen ----------
// Een vraag: { ask, vraag, opties? , goed (tekst) | check(keuze)->bool, klik?: 'woord'|'zin', hint, uitleg, beeld(klaar, q) }
function vraagBetekenis(r) {
  const goed = r.opdracht.modelantwoord;
  return { ask: r.type === 'spreekwoord' ? 'Spreekwoord' : 'Uitdrukking', vraag: `Wat betekent <b>${esc(r.doelfrase_in_tekst)}</b> in deze situatie?`,
    opties: schud([goed, ...r.afleiders.map(a => a.tekst)]), goed,
    hint: 'Het is een vaste uitdrukking. Wat bedoelt de spreker echt? De letterlijke betekenis is het meestal niet.',
    uitleg: `<b>${esc(r.lemma)}</b>: ${esc(goed)} ${esc(r.opdracht.feedback || '')}`,
    beeld: klaar => tekenFig(r, { betekenis: klaar, caption: ['Letterlijk of figuurlijk', klaar ? 'Hieronder staat de betekenis.' : 'De vaste uitdrukking is gemarkeerd.'] }) };
}
function vraagLF(r, letterlijk) {
  const lemma = letterlijk ? FIG.find(x => x.id === r.lemma_id) : r;
  return { ask: 'Letterlijk of figuurlijk', vraag: `Is <b>${esc(r.doelfrase_in_tekst)}</b> hier letterlijk of figuurlijk bedoeld?`, opties: ['letterlijk', 'figuurlijk'], goed: letterlijk ? 'letterlijk' : 'figuurlijk',
    hint: 'Letterlijk: het gebeurt echt zo, met echte appels, handen of vuren. Figuurlijk: de woorden zijn een beeld voor iets anders.',
    uitleg: letterlijk ? `Letterlijk. ${esc(r.uitleg)}${lemma ? ` Figuurlijk betekent <i>${esc(lemma.lemma.toLowerCase())}</i>: ${esc(lemma.opdracht.modelantwoord)}` : ''}` : `Figuurlijk. Het betekent hier: ${esc(r.opdracht.modelantwoord)}`,
    beeld: () => tekenFig(r, { caption: ['Letterlijk of figuurlijk', 'Gebeurt het echt zo, of is het een beeld?'] }) };
}
function vragenRegister(p) {
  const vlg = schud(['formeel', 'informeel']);
  const welk = kies(['formeel', 'informeel']);
  const soorten = [...new Set(p[welk].kenmerken.map(k => k.soort))];
  const soort = soorten.includes('aanhef') && Math.random() < .3 ? 'aanhef' : kies(soorten);
  const goedeBereiken = p[welk].kenmerken.filter(k => k.soort === soort).map(k => k.bereik);
  return [
    { ask: 'Formeel of informeel', vraag: 'Twee berichten over dezelfde situatie. <b>Welke tekst is formeel?</b>', opties: ['Tekst A', 'Tekst B'], goed: 'Tekst ' + 'AB'[vlg.indexOf('formeel')],
      hint: 'Formeel schrijf je aan iemand die je niet goed kent of die ouder is: met <i>u</i>, een nette aanhef en een nette afsluiting.',
      uitleg: `Tekst ${'AB'[vlg.indexOf('formeel')]} is formeel. Kijk naar de gemarkeerde stukken: die verschillen per tekst.`,
      beeld: klaar => tekenBrief(p, { volgorde: vlg, toon: klaar, caption: ['Formeel of informeel', `Situatie: ${p.formeel.situatie.toLowerCase()}`] }) },
    { ask: 'Kenmerken', vraag: `Klik in de ${welk}e tekst op ${SOORTVRAAG[soort]}.`, klik: 'woord',
      check: k => goedeBereiken.some(([b, e]) => k.b < e && k.e > b),
      hint: SOORTHINT[soort],
      uitleg: `${SOORTNAAM[soort][0].toUpperCase() + SOORTNAAM[soort].slice(1)}: ${goedeBereiken.map(([b, e]) => `<b>${esc(p[welk].tekst.slice(b, e))}</b>`).join(' en ')}.`,
      beeld: (klaar, q) => tekenBrief(p, klaar ? { alleen: welk, toon: true, caption: ['Kenmerken', `Alle kenmerken van de ${welk}e tekst.`] } : { alleen: welk, klik: welk, gekozen: q?.gekozen?.b, caption: ['Kenmerken', 'Klik op een woord in de tekst.'] }) }
  ];
}
function vraagZin(r) {
  // De interne sleutel 'feit' blijft staan voor alle controleerbare beweringen in de Tekstenbank.
  const onwaar = r.antwoord === 'feit' && r.waar === false;
  const uitleg = r.antwoord === 'mening'
    ? `Een mening. Let op het woord <b>${esc(r.signaalwoord)}</b>.`
    : onwaar ? 'Een onjuiste feitelijke bewering.'
    : r.controlebron ? 'Een juiste feitelijke bewering: een feit.'
    : 'Een feitelijke bewering. Je kunt in de beschreven situatie nagaan of de zin klopt.';
  return { ask: 'Feitelijke bewering of mening', vraag: 'Is dit een <b>feitelijke bewering</b> of een <b>mening</b>?', opties: ['feit', 'mening'], optieLabels: { feit: 'Feitelijke bewering', mening: 'Mening' }, goed: r.antwoord,
    hint: 'Een feitelijke bewering kun je controleren: meten, tellen, opzoeken. Ze kan waar of onwaar zijn. Als de bewering klopt, is het een feit. Een mening is wat iemand ergens van vindt.',
    uitleg: `${uitleg} ${esc(r.uitleg)}${onwaar ? ' Deze bewering is wel controleerbaar, maar klopt niet. Het is dus geen feit en ook geen mening.' : ''}`,
    beeld: klaar => tekenZin(r, { toon: klaar, caption: ['Feitelijke bewering of mening', 'Kun je het controleren, of vindt iemand iets?'] }) };
}
function vraagBetoog(r, rol) {
  // Een toelichting legt een argument verder uit; bij 'klik een argument' telt die ook goed (#1523).
  const goed = Object.keys(r.rol).filter(z => r.rol[z] === rol || (rol === 'argument' && r.rol[z] === 'toelichting'));
  const toonAlles = { standpunt: true, argument: true, toelichting: true, feit: true, mening: true };
  return { ask: 'Betoog', vraag: ROLVRAAG[rol], klik: 'zin', check: z => goed.includes(z), hint: ROLHINT[rol],
    uitleg: `${ROLNAAM[rol][0].toUpperCase() + ROLNAAM[rol].slice(1)}: <i>${esc(goed[0])}</i>${goed.length > 1 ? ` Ook goed: ${goed.slice(1).map(z => `<i>${esc(z)}</i>${r.rol[z] === 'toelichting' ? ' (toelichting bij een argument)' : ''}`).join(' ')}` : ''}`,
    beeld: (klaar, q) => tekenBetoog(r, { klik: !klaar, gekozen: q?.gekozen, fout: q?.fout_keuzes, toon: klaar ? toonAlles : null, caption: ['Feit, mening en argument', klaar ? 'Alle rollen in deze tekst.' : 'Klik een zin aan in de tekst.'] }) };
}

// ---------- Oefenen ----------
const STAPPEN = [
  { id: 'fig', naam: 'Letterlijk of figuurlijk', kort: 'Wat betekent een spreekwoord of uitdrukking? En is een woordgroep letterlijk of figuurlijk bedoeld?', ex: 'spreekwoord · uitdrukking · letterlijk · figuurlijk', ronde: 10, gehaald: 8,
    maak: () => {
      const fig = schud(FIG), a = fig.slice(0, 6).map(vraagBetekenis);
      const b = schud([...schud(LETT).slice(0, 2).map(r => vraagLF(r, true)), ...fig.slice(6, 8).map(r => vraagLF(r, false))]);
      return [...a.slice(0, 3), ...b.slice(0, 2), ...a.slice(3), ...b.slice(2)];
    } },
  { id: 'register', naam: 'Formeel of informeel', kort: 'Vergelijk twee berichten en klik aan waaraan je het register ziet.', ex: 'aanhef · u of je · afsluiting · woordkeuze', ronde: 8, gehaald: 6,
    maak: () => schud(PAREN).slice(0, 4).flatMap(vragenRegister) },
  { id: 'feit', naam: 'Feit, mening en argument', kort: 'Feitelijke bewering of mening? En wat is in een betoog het standpunt, een argument en het feit?', ex: 'feitelijke bewering · feit · mening · argument', ronde: 10, gehaald: 8,
    maak: () => {
      const metMening = BETOGEN.filter(x => Object.values(x.rol).includes('mening'));
      const b = kies(metMening.length && Math.random() < .7 ? metMening : BETOGEN);
      const rollen = ['standpunt', 'argument', 'feit', ...(Object.values(b.rol).includes('mening') ? ['mening'] : [])];
      const fz = schud(ZINNEN.filter(r => r.antwoord === 'feit')), mz = schud(ZINNEN.filter(r => r.antwoord === 'mening'));
      const n = 10 - rollen.length, zin = schud([...fz.slice(0, Math.ceil(n / 2)), ...mz.slice(0, Math.floor(n / 2))]).map(vraagZin);
      return [...zin, ...rollen.map(r => vraagBetoog(b, r))];
    } }
];
let R = { oefen: null };
function startOefen(id) {
  const st = STAPPEN.find(s => s.id === id);
  R.oefen = { stap: st, vragen: st.maak(), i: 0, res: [] };
  nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus();
}
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, fouteOpties: [], fout_keuzes: [], fb: null }; }
function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  if (keuze === null || keuze === undefined) { q.fb = { soort: 'info', html: v.klik === 'woord' ? 'Klik eerst een woord aan in de tekst.' : v.klik ? 'Klik eerst een zin aan in de tekst.' : 'Kies eerst een antwoord.' }; render(); return; }
  q.poging++;
  const goed = v.check ? v.check(keuze) : keuze === v.goed;
  if (goed) q.goed = true, q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` };
  else {
    q.fout = true;
    if (v.klik === 'zin') q.fout_keuzes = [...q.fout_keuzes, keuze]; else if (!v.klik) q.fouteOpties = [...q.fouteOpties, keuze];
    if (q.poging < 2) { q.hint = true; q.gekozen = null; q.fb = { soort: 'bad', html: '<b>Niet goed.</b> Kijk naar de hint en probeer het nog een keer.' }; }
    else { q.goed = false; q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.uitleg}` }; }
  }
  render(); ($('#q-verder') || $('[data-opt]:not(:disabled)') || $('#stage button'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  r.res.push({ schoon: !r.q.fout && r.q.goed === true });
  r.i++;
  if (r.i >= r.vragen.length) {
    const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
    p.best = Math.max(p.best || 0, schoon); if (schoon >= r.stap.gehaald) p.gehaald = true; S.voortgang[r.stap.id] = p;
    r.klaar = true; render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); $('#left .prompt')?.focus();
}
function renderVraag(r) {
  const v = r.vragen[r.i], q = r.q, klaar = q.goed !== null;
  v.beeld(klaar, q);
  const keuzeTekst = v.klik === 'woord' ? (q.gekozen ? `<b>${esc(q.gekozen.w)}</b>` : '–') : v.klik === 'zin' ? (q.gekozen ? `<i>${esc(q.gekozen)}</i>` : '–') : '';
  const opts = v.opties ? `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => {
    const fout = q.fouteOpties.includes(o);
    return `<button type="button" class="choice ${klaar && o === v.goed ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(v.optieLabels?.[o] ?? o)}</button>`;
  }).join('')}</div>` : `<p class="small">Jouw keuze: ${keuzeTekst}</p>`;
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>`
    : `${v.klik ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}</span><span class="tag">${v.ask}</span><span class="grow"></span><button type="button" class="link" id="q-stop">Stoppen</button></div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.vraag}</div></div>
    ${opts}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${v.hint}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  document.querySelectorAll('#stage button.woord').forEach(b => b.onclick = () => { q.gekozen = { b: +b.dataset.b, e: +b.dataset.e, w: b.textContent }; q.fb = null; render(); document.querySelector(`#stage button.woord[data-b="${q.gekozen.b}"]`)?.focus(); });
  document.querySelectorAll('#stage button.zin').forEach(b => b.onclick = () => { q.gekozen = b.dataset.zin; q.fb = null; render(); [...document.querySelectorAll('#stage button.zin')].find(x => x.dataset.zin === q.gekozen)?.focus(); });
  $('#q-check') && ($('#q-check').onclick = () => controleer(r, q.gekozen));
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint = true; render(); meld(v.hint); });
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
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de tekst.</span></div>'; caption(null); }
function renderOefen() {
  const r = R.oefen;
  if (r?.klaar) return renderResultaat(r);
  if (r) return renderVraag(r);
  leegBeeld();
  const eerste = STAPPEN.find(s => !S.voortgang[s.id]?.gehaald);
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen. Je krijgt bij elke vraag één nieuwe poging met een hint als je een fout maakt.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}

// ---------- Vrij proberen ----------
const VRIJ = {
  betoog: { naam: 'Betogen', lijst: () => BETOGEN, label: r => r.titel },
  register: { naam: 'Formeel en informeel', lijst: () => PAREN, label: p => p.formeel.situatie },
  fig: { naam: 'Spreekwoorden en uitdrukkingen', lijst: () => FIG, label: r => r.lemma }
};
let VT = { toon: {} };
function renderVrij() {
  if (!VRIJ[S.vrij.soort]) S.vrij.soort = 'betoog';
  const sd = VRIJ[S.vrij.soort], L = sd.lijst(), i = Math.min(S.vrij.i || 0, L.length - 1), x = L[i];
  const kiezer = `<section class="card"><h2>Vrij proberen</h2><p>Kies wat je wilt bekijken en zet de markeringen aan en uit.</p>
    <div class="pick kiezer"><div class="picklabel"><label for="vsoort">Soort</label></div><div class="pickrow"><select id="vsoort">${Object.entries(VRIJ).map(([k, d]) => `<option value="${k}" ${k === S.vrij.soort ? 'selected' : ''}>${d.naam}</option>`).join('')}</select></div></div>
    <div class="pick kiezer"><div class="picklabel"><label for="vitem">Kies</label> <span>(${L.length})</span></div><div class="pickrow"><select id="vitem">${L.map((y, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${esc(sd.label(y))}</option>`).join('')}</select></div></div>`;
  let knoppen = '', uitleg = '';
  if (S.vrij.soort === 'betoog') {
    const rollen = ['standpunt', 'argument', 'toelichting', 'feit', 'mening'].filter(rl => Object.values(x.rol).includes(rl));
    knoppen = rollen.map(rl => `<button type="button" class="btn sec" data-toon="${rl}" aria-pressed="${!!VT.toon[rl]}">${rl === 'mening' ? 'Losse mening' : ROLNAAM[rl][0].toUpperCase() + ROLNAAM[rl].slice(1) + (rl === 'argument' ? 'en' : '')}</button>`).join('');
    uitleg = '<p class="small">Een toelichting geeft extra uitleg of een voorbeeld bij een argument.</p>';
    tekenBetoog(x, { toon: VT.toon, caption: ['Betoog', 'Zet een rol aan om de zinnen te zien.'] });
  } else if (S.vrij.soort === 'register') {
    knoppen = `<button type="button" class="btn sec" data-toon="kenmerken" aria-pressed="${!!VT.toon.kenmerken}">Kenmerken</button>`;
    tekenBrief(x, { toon: !!VT.toon.kenmerken, caption: ['Formeel en informeel', 'Tekst A is formeel, tekst B informeel.'] });
    if (!VT.toon.kenmerken) $('#stage').querySelectorAll('.brieflabel').forEach((e, j) => { e.textContent = `Tekst ${'AB'[j]} · ${j ? 'informeel' : 'formeel'}`; });
  } else {
    const lett = LETT.find(y => y.lemma_id === x.id);
    knoppen = `<button type="button" class="btn sec" data-toon="betekenis" aria-pressed="${!!VT.toon.betekenis}">Betekenis</button>${lett ? `<button type="button" class="btn sec" data-toon="letterlijk" aria-pressed="${!!VT.toon.letterlijk}">Letterlijk gebruikt</button>` : ''}`;
    tekenFig(x, { betekenis: !!VT.toon.betekenis, caption: [x.type === 'spreekwoord' ? 'Spreekwoord' : 'Uitdrukking', 'Figuurlijk gebruikt in een situatie.'] });
    if (VT.toon.letterlijk && lett) $('#stage .bronregel').insertAdjacentHTML('beforebegin', `<p class="brieflabel">Letterlijk gebruikt</p><p class="kort">${markeer(lett.tekst, [{ bereik: bereik(lett.tekst, lett.doelfrase_in_tekst), cls: 'kenmerk', label: 'letterlijk' }])}</p>`);
  }
  $('#left').innerHTML = `${kiezer}<div class="toggles" role="group" aria-label="Markeringen">${knoppen}</div>${uitleg}
    <div class="actions"><button type="button" class="btn" id="v-volgende">Volgende →</button></div></section>`;
  $('#vsoort').onchange = e => { S.vrij = { soort: e.target.value, i: 0 }; VT.toon = {}; render(); $('#vsoort')?.focus(); };
  $('#vitem').onchange = e => { S.vrij.i = +e.target.value; VT.toon = {}; render(); $('#vitem')?.focus(); };
  document.querySelectorAll('[data-toon]').forEach(b => b.onclick = () => { VT.toon[b.dataset.toon] = !VT.toon[b.dataset.toon]; render(); document.querySelector(`[data-toon="${b.dataset.toon}"]`)?.focus(); });
  $('#v-volgende').onclick = () => { S.vrij.i = (i + 1) % L.length; VT.toon = {}; render(); $('#v-volgende')?.focus(); };
}

// ---------- Uitleg ----------
function dias() {
  const f = FIG.find(x => LETT.some(y => y.lemma_id === x.id)) || FIG[0], l = LETT.find(y => y.lemma_id === f.id);
  const sw = FIG.find(x => x.type === 'spreekwoord'), ud = FIG.find(x => x.type === 'uitdrukking');
  const p = PAREN[0], z1 = ZINNEN.find(r => r.antwoord === 'mening'), z2 = ZINNEN.find(r => r.antwoord === 'feit' && r.waar === false) || ZINNEN.find(r => r.antwoord === 'feit');
  const b = BETOGEN.find(x => Object.values(x.rol).includes('mening')) || BETOGEN[0];
  const alle = { standpunt: true, argument: true, feit: true, mening: true };
  return [
    { uid: 'th-figuurlijk', kop: 'Figuurlijk taalgebruik', tekst: `Bij <b>figuurlijk</b> taalgebruik betekenen de woorden iets anders dan er staat. De woorden zijn een beeld. <i>${esc(f.lemma)}</i> betekent: ${esc(f.opdracht.modelantwoord)}`, beeld: () => tekenFig(f, { betekenis: true, caption: ['Figuurlijk', 'De woorden zijn een beeld.'] }) },
    ...(l ? [{ uid: 'th-letterlijk', kop: 'Letterlijk taalgebruik', tekst: `Bij <b>letterlijk</b> taalgebruik betekenen de woorden precies wat er staat. Dezelfde woorden kunnen dus letterlijk én figuurlijk bedoeld zijn. Kijk naar de situatie: gebeurt het echt zo? ${esc(l.uitleg)}`, beeld: () => tekenFig(l, { caption: ['Letterlijk', 'Hier gebeurt het echt.'] }) }] : []),
    { uid: 'th-spreekwoord', kop: 'Spreekwoord of uitdrukking', tekst: `Een <b>spreekwoord</b> is een vaste, hele zin met een les of wijsheid, zoals <i>${esc(sw.lemma)}</i>. Een <b>uitdrukking</b> is een vaste woordgroep die je in je eigen zin verwerkt, zoals <i>${esc(ud.lemma.toLowerCase())}</i>. Beide zijn figuurlijk.`, beeld: () => tekenFig(ud, { betekenis: true, caption: ['Uitdrukking', 'Een vaste woordgroep in een zin.'] }) },
    { uid: 'th-formeel', kop: 'Formeel en informeel', tekst: 'Je past je taal aan aan de lezer. <b>Formeel</b> schrijf je aan iemand die je niet goed kent, een volwassene of een instantie: een nette aanhef (<i>Geachte</i>, <i>Beste</i>), <i>u</i>, volledige zinnen en een nette afsluiting. <b>Informeel</b> schrijf je aan vrienden en familie: <i>Hoi</i>, <i>je</i>, korte zinnen en <i>Groetjes</i>.', beeld: () => tekenBrief(p, { toon: true, caption: ['Formeel en informeel', 'Tekst A is formeel, tekst B informeel.'] }) },
    { uid: 'th-feit', kop: 'Feitelijke bewering of mening', tekst: `Een <b>feitelijke bewering</b> kun je controleren: meten, tellen of opzoeken. Ze kan waar of onwaar zijn. Klopt de bewering, dan is het een <b>feit</b>. Een <b>mening</b> is wat iemand ergens van vindt. Signaalwoorden zijn bijvoorbeeld <i>ik vind</i>, <i>mooi</i>, <i>saai</i>, <i>beste</i> en <i>moet</i>. Hier: <b>${esc(z1.signaalwoord)}</b>.`, beeld: () => tekenZin(z1, { toon: true, caption: ['Mening', 'Het signaalwoord is gemarkeerd.'] }) },
    { uid: 'th-onjuist', kop: 'Een onjuiste feitelijke bewering', tekst: `${esc(z2.tekst)} ${esc(z2.uitleg)} Je kunt deze zin controleren, maar hij klopt niet. Het is geen feit en ook geen mening.`, beeld: () => tekenZin(z2, { caption: ['Onjuiste feitelijke bewering', 'Controleerbaar, maar niet waar.'] }) },
    { uid: 'th-betoog', kop: 'Standpunt en argumenten', tekst: 'In een <b>betoog</b> wil de schrijver je overtuigen. Het <b>standpunt</b> is wat de schrijver vindt of wil. <b>Argumenten</b> zijn de redenen: je kunt er <i>want</i> voor zetten. Een <b>feit</b> kan een argument ondersteunen. Soms staat er ook een <b>mening die geen argument is</b>: de schrijver vindt iets, maar het helpt het standpunt niet.', beeld: () => tekenBetoog(b, { toon: alle, caption: ['Betoog', 'Alle rollen gemarkeerd.'] }) }
  ];
}
let UITLEG = 0;
// Komt de leerling terug uit een ander lab, dan gaat de uitleg verder bij dezelfde stap.
function hervatUitleg() {
  const terug = UitlegHulp.hervat();
  const i = dias().findIndex(d => d.uid === terug);
  if (i >= 0) { UITLEG = i; S.tab = 'uitleg'; }
}
function renderUitleg() {
  const D = dias(), k = Math.min(UITLEG, D.length - 1), d = D[k];
  d.beeld();
  $('#left').innerHTML = `<section class="card walk"><h2>Uitleg</h2><div class="wprog">${k + 1} van ${D.length}<span class="wdots">${D.map((_, i) => `<button type="button" aria-label="Uitleg ${i + 1}: ${esc(D[i].kop)}" class="${i < k ? 'done' : ''} ${i === k ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep" aria-live="polite"><h3>${esc(d.kop)}</h3><p>${d.tekst}</p></div>
      ${UitlegHulp.html(d.uid, HULP, { titel: esc(d.kop), laatste: k === D.length - 1 })}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === D.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card"><h2>Zo herken je het</h2><ul><li><b>Figuurlijk:</b> de woorden zijn een beeld. Vraag je af: gebeurt het echt zo?</li><li><b>Formeel:</b> <i>u</i>, nette aanhef en afsluiting. <b>Informeel:</b> <i>je</i>, <i>Hoi</i>, <i>Groetjes</i>.</li><li><b>Feitelijke bewering:</b> te controleren. <b>Feit:</b> de bewering klopt. <b>Mening:</b> iemand vindt iets.</li><li><b>Standpunt:</b> wat de schrijver wil. <b>Argument:</b> waarom.</li></ul>
      <div class="actions"><button type="button" class="btn" id="u-oefen">Ga oefenen →</button></div></section>`;
  const ga = i => { UITLEG = Math.max(0, Math.min(D.length - 1, i)); render(); };
  UitlegHulp.koppel({ gaNaar: id => ga(D.findIndex(x => x.uid === id)) });
  $('#w-vor').onclick = () => { ga(k - 1); $('#w-vor')?.focus(); };
  $('#w-vol').onclick = () => { ga(k + 1); ($('#w-vol')?.disabled ? $('#w-vor') : $('#w-vol'))?.focus(); };
  document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => ga(+b.dataset.w));
  $('#u-oefen').onclick = () => kiesTab('oefen');
}

// ---------- algemeen ----------
function render() {
  document.querySelectorAll('nav.tabs button').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.tab === S.tab)); b.tabIndex = b.dataset.tab === S.tab ? 0 : -1; });
  ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[S.tab]();
  const r = R.oefen;
  $('#score').textContent = S.tab === 'oefen' && r && !r.klaar && r.res.length ? `${r.res.filter(x => x.schoon).length} van ${r.res.length} foutloos` : '';
  bewaar();
}
function kiesTab(t) { S.tab = t; render(); }
document.querySelectorAll('nav.tabs button').forEach((b, i, alle) => {
  b.onclick = () => kiesTab(b.dataset.tab);
  b.onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const nb = alle[(i + n + alle.length) % alle.length]; nb.focus(); kiesTab(nb.dataset.tab); };
});
let wisMoment = 0;
$('#wis-voortgang').onclick = () => {
  const nu = Date.now(), st = $('#docent-status');
  if (nu - wisMoment > 5000) { wisMoment = nu; st.textContent = 'Je voortgang wissen? Klik nog een keer om te bevestigen.'; return; }
  try { localStorage.removeItem(SLEUTEL); } catch { /* geen opslag */ }
  wisMoment = 0; S = { tab: S.tab, voortgang: {}, vrij: { soort: 'betoog', i: 0 } }; R = { oefen: null }; render(); st.textContent = 'Voortgang gewist.';
};

try {
  await laad();
  if (!FIG.length || !PAREN.length || !BETOGEN.length || !ZINNEN.length) throw new Error('geen materiaal');
  hervatUitleg();
  render();
} catch {
  $('#left').innerHTML = '<section class="card"><div class="fb bad"><b>Het oefenmateriaal kon niet worden geladen.</b> Open deze pagina via de website (niet als los bestand) en probeer het opnieuw.</div></section>';
}
