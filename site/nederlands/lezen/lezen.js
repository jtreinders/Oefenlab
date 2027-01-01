// Teksten lezen — stappenplan lezen, woorden raden en tekstdoel herkennen (Nederlands, leerjaar 1).
// De teksten komen uit de Tekstenbank (../tekstenbank/data/). De leesgegevens staan in leesgegevens.js.
// Niets wordt verstuurd; voortgang alleen in localStorage (prefix lezen_).
import LEES from './leesgegevens.js';

import { HULP } from './uitleghulp.js';
const { UitlegHulp } = window;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const SPLIT = /(?<=[.!?])\s+(?=[A-Z‘“"'(])/;
const SLEUTEL = 'lezen_staat';
const DOELEN = ['informeren', 'instrueren', 'overtuigen', 'amuseren', 'activeren'];
const DOELNAAM = { informeren: 'informeren', instrueren: 'instrueren', overtuigen: 'overtuigen', amuseren: 'amuseren', activeren: 'tot handelen aanzetten (activeren)' };
const STRATEGIE = ['synoniem', 'omschrijving', 'voorbeeld', 'tegenstelling'];
const STRATTIP = {
  synoniem: 'Een synoniem is een ander woord met dezelfde betekenis. Het staat vaak in dezelfde zin of in de zin ervoor of erna.',
  omschrijving: 'Een omschrijving legt in meer woorden uit wat het woord betekent. Soms staat die tussen haakjes of na een komma.',
  voorbeeld: 'Voorbeelden staan vaak na woorden als <i>zoals</i>, <i>bijvoorbeeld</i> of na een dubbele punt.',
  tegenstelling: 'Na <i>maar</i>, <i>echter</i>, <i>toch</i> of <i>daarentegen</i> staat vaak het tegenovergestelde. Dan weet je wat het woord níet betekent.'
};

// ---------- toestand ----------
let S = { tab: 'vrij', voortgang: {}, vrijTekst: 0 };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (o && typeof o === 'object') S = { ...S, ...o, voortgang: { ...(o.voortgang || {}) } }; } catch { /* zonder opslag werkt het lab ook */ }
if (!['oefen', 'vrij', 'uitleg'].includes(S.tab)) S.tab = 'vrij';
const tabUitUrl = new URLSearchParams(location.search).get('tab');
if (['oefen', 'vrij', 'uitleg'].includes(tabUitUrl)) S.tab = tabUitUrl;
let opslagWerkt = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); opslagWerkt = true; } catch { opslagWerkt = false; } };
function meld(t) { const m = $('#melding'); m.textContent = ''; setTimeout(() => { m.textContent = String(t).replace(/<[^>]+>/g, ''); }, 30); }

// ---------- data ----------
let TEKSTEN = [], WOORD = [], DOEL = [];
async function laad() {
  const [bank, lj] = await Promise.all([fetch('../tekstenbank/data/tekstenbank.json').then(r => r.json()), fetch('../tekstenbank/data/leerjaar-1.json').then(r => r.json())]);
  const perId = Object.fromEntries(bank.teksten.map(t => [t.id, t]));
  for (const a of LEES) {
    const t = perId[a.id];
    if (!t) continue;
    const alineas = t.tekst.split('\n\n').map(x => x.trim().split(SPLIT));
    if (alineas.length !== a.zinnen.length || alineas.some((z, i) => z.length !== a.zinnen[i])) continue;   // tekst veranderd: leesgegevens kloppen niet meer
    TEKSTEN.push({ id: a.id, titel: t.titel, alineas, onderwerp: a.onderwerp, hoofd: a.hoofd, deel: a.alineas.map(x => x.deel), kern: a.alineas.map(x => x.kern), bron: t.auteursvermelding || t.bron || '' });
  }
  WOORD = lj.woordraden || [];
  DOEL = (lj.tekstdoel || []).filter(x => DOELEN.includes(x.antwoord));
}

// ---------- het beeld ----------
function tekenLang(t, v = {}) {
  const modus = v.modus || [], kern = v.kern || {}, fout = v.fout || {};
  const html = t.alineas.map((zinnen, a) => {
    const m = modus[a] || 'normaal', klik = v.klik === a && !v.klaar;
    const zin = (z, i) => {
      const cls = ['zin', v.rand && m !== 'verborgen' && (i === 0 || i === zinnen.length - 1) ? 'rand' : '', (kern[a] || []).includes(i) ? 'kern' : '', (fout[a] || []).includes(i) ? 'fout' : ''].filter(Boolean).join(' ');
      return klik ? `<button type="button" class="${cls}" data-zin="${i}" aria-pressed="${v.gekozen === i}">${esc(z)}</button>` : `<span class="${cls}">${esc(z)}</span>`;
    };
    return `<p class="alinea ${m} ${klik ? 'klikbaar' : ''}" ${m === 'verborgen' ? 'aria-hidden="true"' : ''}><span class="anr" aria-hidden="true">${a + 1}</span><span class="sr-only">Alinea ${a + 1}. </span>${zinnen.map(zin).join(' ')}${v.deel && v.deel[a] ? `<span class="deel">${esc(v.deel[a])}</span>` : ''}</p>`;
  }).join('');
  $('#stage').innerHTML = `<h2 class="leestitel">${v.titelMarkeren ? `<mark>${esc(t.titel)}</mark>` : esc(t.titel)}</h2>${html}<p class="bronregel">${esc(t.bron)}</p>`;
  $('#caption').innerHTML = v.caption ? `<div class="f">${v.caption[0]}</div><div class="hand">${v.caption[1]}</div>` : '';
}
function markeerIn(tekst, stukken) {
  // stukken: [[tekst, klasse]] — markeert het eerste voorkomen, zonder html in te voegen in de tekst zelf
  let delen = [{ t: tekst }];
  for (const [s, cls] of stukken) {
    if (!s) continue;
    const nieuw = [];
    let gedaan = false;
    for (const d of delen) {
      const i = d.c || gedaan ? -1 : d.t.indexOf(s);
      if (i < 0) { nieuw.push(d); continue; }
      gedaan = true;
      nieuw.push({ t: d.t.slice(0, i) }, { t: s, c: cls }, { t: d.t.slice(i + s.length) });
    }
    delen = nieuw;
  }
  return delen.map(d => d.c ? `<mark class="${d.c}">${esc(d.t)}</mark>` : esc(d.t)).join('');
}
function tekenKort(item, v = {}) {
  const stukken = [];
  if (v.doelwoord) stukken.push([v.doelwoord, 'doel']);
  if (v.aanwijzing) stukken.push([v.aanwijzing, 'hint']);
  $('#stage').innerHTML = `<h2 class="leestitel">${esc(item.titel)}</h2><p class="kort">${markeerIn(item.tekst, stukken)}</p><p class="bronregel">Oefentekst uit de Tekstenbank (leerjaar 1).</p>`;
  $('#caption').innerHTML = v.caption ? `<div class="f">${v.caption[0]}</div><div class="hand">${v.caption[1]}</div>` : '';
}

// ---------- vragen maken ----------
// Een vraag: { ask, vraag, opties?, goed (tekst of indexen), klik? (alinea), hint, uitleg, beeld(klaar, vraagstaat) }
function vragenStappenplan(t) {
  const deelDoor = (a) => ({ vraag: `Waar gaat <b>alinea ${a + 1}</b> vooral over? Lees de eerste en de laatste zin van elke alinea.`, ask: 'Stap 2 · Globaal lezen', opties: schud(t.deel), goed: LEESDEEL(t, a),
    hint: 'De eerste en de laatste zin van een alinea vertellen meestal waar de alinea over gaat.', uitleg: `Alinea ${a + 1} gaat over: <b>${esc(LEESDEEL(t, a))}</b>.`,
    beeld: klaar => tekenLang(t, { rand: true, modus: t.alineas.map((_, i) => i === a ? 'normaal' : 'dim'), deel: klaar ? t.alineas.map((_, i) => i === a ? LEESDEEL(t, i) : '') : null, caption: ['Globaal lezen', 'Lees van elke alinea de eerste en de laatste zin.'] }) });
  const k = 1 + Math.floor(Math.random() * 2);
  return [
    { ask: 'Stap 1 · Oriënterend lezen', vraag: 'Lees de titel en de eerste alinea. <b>Wat is het onderwerp van de tekst?</b>', opties: schud(t.onderwerp), goed: t.onderwerp[0],
      hint: 'Het onderwerp is waar de hele tekst over gaat, in een paar woorden. Kijk naar de titel en de eerste alinea.', uitleg: `Het onderwerp is: <b>${esc(t.onderwerp[0])}</b>.`,
      beeld: klaar => tekenLang(t, { modus: t.alineas.map((_, i) => i === 0 || klaar ? 'normaal' : 'verborgen'), caption: ['Oriënterend lezen', 'Lees alleen de titel en de eerste alinea.'] }) },
    deelDoor(1), deelDoor(2),
    { ask: 'Stap 3 · Precies lezen', vraag: `Klik in de tekst de <b>kernzin van alinea ${k + 1}</b> aan: de zin die zegt waar de alinea vooral over gaat.`, klik: k, _kern: LEESKERN(t, k),
      hint: 'De kernzin staat vaak aan het begin of aan het eind van de alinea. De andere zinnen geven er meer uitleg of een voorbeeld bij.', uitleg: `De kernzin van alinea ${k + 1} is: <i>${esc(t.alineas[k][LEESKERN(t, k)[0]])}</i>`,
      beeld: (klaar, q) => tekenLang(t, { klik: k, klaar, gekozen: q?.gekozen, kern: klaar ? { [k]: LEESKERN(t, k) } : {}, fout: q?.fouteZinnen ? { [k]: q.fouteZinnen } : {}, modus: t.alineas.map((_, i) => i === k ? 'normaal' : 'dim'), caption: ['Precies lezen', `Klik een zin in alinea ${k + 1} aan.`] }) },
    { ask: 'Stap 4 · Afronding', vraag: '<b>Wat is de hoofdgedachte van de tekst?</b> Dat is het belangrijkste wat de tekst over het onderwerp zegt.', opties: schud(t.hoofd), goed: t.hoofd[0],
      hint: 'De hoofdgedachte past bij álle alinea’s samen. Een zin die klopt, maar alleen over één alinea gaat, is te smal. Een zin die de tekst tegenspreekt, is het ook niet.', uitleg: `De hoofdgedachte is: <b>${esc(t.hoofd[0])}</b><br>De zin <i>${esc(t.hoofd[1])}</i> klopt wel, maar gaat alleen over één alinea.<br>De zin <i>${esc(t.hoofd[2])}</i> spreekt de tekst tegen.`,
      beeld: () => tekenLang(t, { deel: t.alineas.map((_, i) => LEESDEEL(t, i)), caption: ['Afronding', 'Bij elke alinea staat nu het deelonderwerp.'] }) }
  ];
}
const LEESDEEL = (t, i) => t.deel[i];
const LEESKERN = (t, i) => t.kern[i];

function vragenWoord(w) {
  return [
    { ask: 'Woorden raden', vraag: `Wat betekent <b>${esc(w.doelwoord)}</b> in deze tekst?`, opties: schud([w.betekenis, ...w.afleiders]), goed: w.betekenis,
      hint: 'Lees de zinnen rond het woord. Staat er een ander woord, een uitleg, een voorbeeld of een tegenstelling?', uitleg: `${esc(w.doelwoord)} betekent hier: <b>${esc(w.betekenis)}</b>. ${esc(w.uitleg)}`,
      beeld: klaar => tekenKort(w, { doelwoord: w.doelwoord, aanwijzing: klaar ? w.aanwijzing : '', caption: ['Woorden raden', klaar ? 'Geel: hier staat de hint in de tekst.' : 'Het onbekende woord is gemarkeerd.'] }) },
    { ask: 'Woorden raden', vraag: `Hoe kun je de betekenis van <b>${esc(w.doelwoord)}</b> ontdekken? Welke <b>woordraadstrategie</b> past?`, opties: STRATEGIE, goed: w.strategie,
      hint: 'Kijk naar het gele stuk tekst. Is het een ander woord met dezelfde betekenis, een uitleg in meer woorden, een voorbeeld of juist het tegenovergestelde?', uitleg: `Hier helpt een <b>${w.strategie}</b>. ${STRATTIP[w.strategie]}`,
      beeld: () => tekenKort(w, { doelwoord: w.doelwoord, aanwijzing: w.aanwijzing, caption: ['Woorden raden', 'Geel: hier vind je de betekenis.'] }) }
  ];
}
function vraagDoel(d) {
  return { ask: 'Tekstdoel', vraag: 'Wat wil de schrijver vooral bereiken met deze tekst?', opties: DOELEN.map(x => DOELNAAM[x]), goed: DOELNAAM[d.antwoord],
    hint: 'Informeren: je leert iets. Instrueren: je leert hoe je iets doet. Overtuigen: je moet de mening overnemen. Amuseren: je vermaakt je. Tot handelen aanzetten: je moet iets gaan doen.', uitleg: `Het tekstdoel is <b>${DOELNAAM[d.antwoord]}</b>. ${esc(d.feedback || '')}`,
    beeld: klaar => tekenKort(d, { aanwijzing: klaar ? d.aanwijzing : '', caption: ['Tekstdoel', klaar ? 'Geel: dit stuk laat het doel zien.' : 'Lees de tekst. Wat wil de schrijver?'] }) };
}

// ---------- Oefenen ----------
const STAPPEN = [
  { id: 'woord', naam: 'Woorden raden', kort: 'Ontdek de betekenis van een onbekend woord met een woordraadstrategie.', ex: 'synoniem · omschrijving · voorbeeld · tegenstelling', ronde: 10, gehaald: 8,
    maak: () => schud(WOORD).slice(0, 5).flatMap(vragenWoord) },
  { id: 'doel', naam: 'Tekstdoel herkennen', kort: 'Wat wil de schrijver bereiken?', ex: 'informeren · instrueren · overtuigen · amuseren · activeren', ronde: 6, gehaald: 5,
    maak: () => { const per = DOELEN.map(d => schud(DOEL.filter(x => x.antwoord === d))[0]).filter(Boolean); return schud([...per, ...schud(DOEL.filter(x => !per.includes(x))).slice(0, 6 - per.length)]).slice(0, 6).map(vraagDoel); } },
  { id: 'plan', naam: 'Stappenplan lezen', kort: 'Onderwerp, deelonderwerpen, kernzin en hoofdgedachte in twee teksten.', ex: 'oriënterend · globaal · precies · afronding', ronde: 10, gehaald: 8,
    maak: () => schud(TEKSTEN).slice(0, 2).flatMap(vragenStappenplan) }
];
let R = { oefen: null, vrij: null };
function startOefen(id) {
  const st = STAPPEN.find(s => s.id === id);
  R.oefen = { modus: 'oefen', stap: st, vragen: st.maak(), i: 0, res: [] };
  nieuweVraag(R.oefen); render(); $('#left .prompt')?.focus();
}
function startVrij() {
  const t = TEKSTEN[Math.min(S.vrijTekst || 0, TEKSTEN.length - 1)];
  R.vrij = { modus: 'vrij', tekst: t, vragen: vragenStappenplan(t), i: 0, res: [] };
  nieuweVraag(R.vrij);
}
function nieuweVraag(r) { r.q = { poging: 0, hint: false, goed: null, fout: false, gekozen: null, fouteOpties: [], fouteZinnen: [], fb: null }; }


function controleer(r, keuze) {
  const v = r.vragen[r.i], q = r.q;
  const goedSet = v.klik !== undefined ? v._kern : [v.goed];
  if (keuze === null || keuze === undefined) { q.fb = { soort: 'info', html: v.klik !== undefined ? 'Klik eerst een zin aan in de tekst.' : 'Kies eerst een antwoord.' }; render(); return; }
  q.poging++;
  if (goedSet.includes(keuze)) {
    q.goed = true; q.fb = { soort: 'good', html: `<b>Goed!</b> ${v.uitleg}` };
  } else if (q.poging < 2) {
    q.fout = true; q.hint = true;
    if (v.klik !== undefined) q.fouteZinnen = [...q.fouteZinnen, keuze]; else q.fouteOpties = [...q.fouteOpties, keuze];
    q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.klik !== undefined ? 'Dat is niet de kernzin.' : 'Dat antwoord past niet.'} Kijk naar de hint en probeer het nog een keer.` };
  } else {
    q.fout = true; q.goed = false;
    if (v.klik !== undefined) q.fouteZinnen = [...q.fouteZinnen, keuze];
    q.fb = { soort: 'bad', html: `<b>Niet goed.</b> ${v.uitleg}` };
  }
  render(); ($('#q-verder') || $('[data-opt]:not(:disabled)') || $('#stage button.zin'))?.focus(); meld(q.fb.html);
}
function verder(r) {
  r.res.push({ schoon: !r.q.fout && r.q.goed === true, tekst: r.vragen[r.i].ask });
  r.i++;
  if (r.i >= r.vragen.length) {
    if (r.modus === 'oefen') {
      const schoon = r.res.filter(x => x.schoon).length, p = S.voortgang[r.stap.id] || { best: 0 };
      p.best = Math.max(p.best || 0, schoon); if (schoon >= r.stap.gehaald) p.gehaald = true; S.voortgang[r.stap.id] = p;
    }
    r.klaar = true; render(); $('#left h2')?.focus(); return;
  }
  nieuweVraag(r); render(); $('#left .prompt')?.focus();
}

function renderVraag(r) {
  const v = r.vragen[r.i], q = r.q, klaar = q.goed !== null, oef = r.modus === 'oefen';
  v.beeld(klaar, q);
  const opts = v.opties ? `<div class="choices" role="group" aria-label="Kies een antwoord">${v.opties.map((o, i) => {
    const isGoed = o === v.goed, fout = q.fouteOpties.includes(o);
    return `<button type="button" class="choice ${klaar && isGoed ? 'ok' : ''} ${fout ? 'no' : ''}" data-opt="${i}" ${klaar || fout ? 'disabled' : ''}>${esc(o)}</button>`;
  }).join('')}</div>` : `<p class="small">Jouw keuze: <b>${q.gekozen !== null && q.gekozen !== undefined ? 'zin ' + (q.gekozen + 1) + ' van alinea ' + (v.klik + 1) : '–'}</b></p>`;
  const laatste = r.i === r.vragen.length - 1;
  const knoppen = klaar ? `<button type="button" class="btn" id="q-verder">${laatste ? (oef ? 'Bekijk je resultaat' : 'Klaar') : 'Volgende vraag →'}</button>`
    : `${v.klik !== undefined ? '<button type="button" class="btn" id="q-check">Controleer</button>' : ''}${!q.hint ? '<button type="button" class="btn sec hintbtn" id="q-hint">Hint</button>' : ''}${!oef ? '<button type="button" class="btn sec" id="q-toon">Toon het antwoord</button>' : ''}`;
  $('#left').innerHTML = `<div class="qhead"><span>${oef ? `${esc(r.stap.naam)} · vraag ${r.i + 1} van ${r.vragen.length}` : `Vrij proberen · vraag ${r.i + 1} van ${r.vragen.length}`}</span><span class="tag">${v.ask}</span><span class="grow"></span>${oef ? '<button type="button" class="link" id="q-stop">Stoppen</button>' : ''}</div>
    <section class="card step"><div class="prompt" tabindex="-1"><div class="big vraagtekst">${v.vraag}</div></div>
    ${opts}${q.hint ? `<div class="fb hint"><b>Hint.</b> ${v.hint}</div>` : ''}<div class="fb ${q.fb?.soort || ''}" id="q-fb">${q.fb?.html || ''}</div>
    <div class="actions">${knoppen}</div></section>`;
  document.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => controleer(r, v.opties[+b.dataset.opt]));
  document.querySelectorAll('#stage button.zin').forEach(b => b.onclick = () => { q.gekozen = +b.dataset.zin; q.fb = null; render(); document.querySelector(`#stage button.zin[data-zin="${q.gekozen}"]`)?.focus(); });
  $('#q-check') && ($('#q-check').onclick = () => controleer(r, q.gekozen));
  $('#q-hint') && ($('#q-hint').onclick = () => { q.hint = true; render(); meld(v.hint); });
  $('#q-toon') && ($('#q-toon').onclick = () => { q.goed = false; q.fout = true; q.fb = { soort: 'info', html: v.uitleg }; render(); $('#q-verder')?.focus(); });
  $('#q-verder') && ($('#q-verder').onclick = () => verder(r));
  $('#q-stop') && ($('#q-stop').onclick = () => { R.oefen = null; render(); });
}
function renderResultaat(r) {
  const schoon = r.res.filter(x => x.schoon).length, st = r.stap, gehaald = schoon >= st.gehaald, i = STAPPEN.indexOf(st), volgende = STAPPEN[i + 1];
  $('#left').innerHTML = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${esc(st.naam)}</p>
    <div class="sumgrid"><div><b>${schoon}</b>zonder fout</div><div><b>${r.res.length - schoon}</b>met een fout</div></div>
    ${gehaald ? `<div class="fb good"><b>Gehaald!</b> ${volgende ? `Ga door met: ${esc(volgende.naam.toLowerCase())}.` : 'Je hebt alle stappen gedaan.'}</div>` : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${st.gehaald} van de ${st.ronde} vragen zonder fout nodig. Bekijk de uitleg en probeer het nog een keer.</div>`}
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
  $('#left').innerHTML = `<section class="card"><h2>Oefenen</h2><p>Drie onderdelen. Je krijgt bij elke vraag één nieuwe poging met een hint als je een fout maakt.</p>
    <ol class="path">${STAPPEN.map((s, i) => { const p = S.voortgang[s.id]; return `<li class="${s === eerste ? 'next' : ''} ${p?.gehaald ? 'mastered' : ''}"><span class="lvnum">${p?.gehaald ? '✓' : i + 1}</span><span class="lvtxt"><b>${esc(s.naam)}</b><span>${s.kort}</span><span class="ex">${s.ex}</span></span><span class="lvact"><button type="button" class="btn sec" data-start="${s.id}">Start</button><span class="small">${p?.gehaald ? 'gehaald' : p ? `beste: ${p.best} van ${s.ronde}` : 'nog niet gedaan'}</span></span></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft in deze browser.${opslagWerkt ? '' : ' <b>Let op: deze browser bewaart niets.</b>'}</p></section>`;
  document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startOefen(b.dataset.start));
}
function leegBeeld() { $('#stage').innerHTML = '<div class="stage-msg"><span><b>?</b>Hier verschijnt de tekst.</span></div>'; $('#caption').innerHTML = ''; }

// ---------- Vrij proberen ----------
function renderVrij() {
  if (!R.vrij) startVrij();
  const r = R.vrij;
  const kiezer = `<div class="pick kiezer"><div class="picklabel"><label for="tekstkeuze">Kies een tekst</label> <span>(${TEKSTEN.length} teksten)</span></div>
    <div class="pickrow"><select id="tekstkeuze">${TEKSTEN.map((t, i) => `<option value="${i}" ${t === r.tekst ? 'selected' : ''}>${esc(t.titel)}</option>`).join('')}</select></div></div>`;
  if (r.klaar) {
    tekenLang(r.tekst, { deel: r.tekst.alineas.map((_, i) => LEESDEEL(r.tekst, i)), kern: Object.fromEntries(r.tekst.alineas.map((_, i) => [i, LEESKERN(r.tekst, i)])), caption: ['Klaar', 'Groen: de kernzinnen. Bij elke alinea staat het deelonderwerp.'] });
    $('#left').innerHTML = `${kiezer}<section class="card"><h2 tabindex="-1">Klaar met deze tekst</h2><p>Rechts zie je alle kernzinnen en deelonderwerpen.</p><p><b>Hoofdgedachte:</b> ${esc(r.tekst.hoofd[0])}</p>
      <div class="actions"><button type="button" class="btn" id="v-volgende">Volgende tekst →</button><button type="button" class="btn sec" id="v-opnieuw">Deze tekst opnieuw</button></div></section>`;
    $('#v-volgende').onclick = () => { S.vrijTekst = (TEKSTEN.indexOf(r.tekst) + 1) % TEKSTEN.length; startVrij(); render(); };
    $('#v-opnieuw').onclick = () => { startVrij(); render(); };
  } else {
    renderVraag(r);
    $('#left').insertAdjacentHTML('afterbegin', kiezer);
  }
  $('#tekstkeuze').onchange = e => { S.vrijTekst = +e.target.value; startVrij(); render(); $('#tekstkeuze')?.focus(); };
}

// ---------- Uitleg ----------
// Ongescoorde, fictieve voorbeeldtekst: dezelfde twee alinea's bij alle vier stappen.
function miniVoorbeeld() {
  const fragment = {
    titel: 'Op de fiets naar school',
    alineas: [
      ['Een veilige route maakt fietsen naar school makkelijker.', 'Op een vrijliggend fietspad hoef je niet tussen de auto’s te rijden.'],
      ['Ook een goede fietsenstalling maakt fietsen naar school makkelijker.', 'In een overdekte stalling staat je fiets droog.']
    ],
    bron: 'Kort bedacht uitlegvoorbeeld (geen bericht over een echte school).'
  };
  return [
    { uid: 'lz-onderwerp', kop: 'Voorbeeld · Onderwerp', tekst: 'Het <b>onderwerp</b> is waar de hele tekst over gaat: <b>fietsen naar school</b>. De titel geeft een aanwijzing. Het onderwerp schrijf je in een paar woorden, nog niet als een hele boodschap.', beeld: () => tekenLang(fragment, { titelMarkeren: true, caption: ['Onderwerp', 'De titel wijst op fietsen naar school; beide alinea’s gaan daarover.'] }) },
    { uid: 'lz-kern', kop: 'Voorbeeld · Kernzin', tekst: 'De <b>kernzin</b> is de belangrijkste zin van één alinea. In alinea 1 staat die vooraan. De zin over het vrijliggende fietspad geeft een voorbeeld. Een kernzin hoeft niet voor de hele tekst te gelden.', beeld: () => tekenLang(fragment, { kern: {0: [0]}, caption: ['Kernzin alinea 1', esc(fragment.alineas[0][0]) + ' De tweede zin werkt dit uit.'] }) },
    { uid: 'lz-hoofd', kop: 'Voorbeeld · Hoofdgedachte en bewijs', tekst: 'De <b>hoofdgedachte</b> zegt in één zin wat de hele tekst over het onderwerp vertelt: <b>Een veilige route én een goede stalling maken fietsen naar school makkelijker.</b> Zoek bewijs in beide alinea’s. Alinea 1 ondersteunt de veilige route.', beeld: () => tekenLang(fragment, { kern: {0: [0]}, caption: ['Tekstbewijs 1 van 2', 'De gemarkeerde zin gaat over de veilige route, maar nog niet over de stalling.'] }) },
    { uid: 'lz-controle', kop: 'Voorbeeld · Controleer je hoofdgedachte', tekst: 'Alinea 2 ondersteunt de goede stalling. Samen onderbouwen beide alinea’s de hoofdgedachte. Alleen “een veilige route maakt fietsen makkelijker” is wel waar volgens de tekst, maar als hoofdgedachte te beperkt.', extra: '<details><summary>Zelfcheck: is “Je fiets staat droog” de hoofdgedachte?</summary><p>Nee. Dat is een detail uit alinea 2. Het zegt niets over de veilige route in alinea 1.</p></details>', beeld: () => tekenLang(fragment, { kern: {1: [0]}, caption: ['Tekstbewijs 2 van 2', 'De gemarkeerde zin gaat over de stalling; samen met alinea 1 ondersteunt dit de hoofdgedachte.'] }) }
  ];
}
function dias() {
  const t = TEKSTEN[0], w = STRATEGIE.map(s => WOORD.find(x => x.strategie === s)).filter(Boolean), d = DOELEN.map(x => DOEL.find(y => y.antwoord === x)).filter(Boolean);
  const kern = Object.fromEntries(t.alineas.map((_, i) => [i, LEESKERN(t, i)]));
  return [
    { uid: 'lz-plan', kop: 'Het stappenplan lezen', tekst: 'Met het stappenplan begrijp je een tekst beter. Je leest in vier stappen, steeds preciezer: <b>oriënterend</b>, <b>globaal</b>, <b>precies</b> en tot slot de <b>afronding</b>.', beeld: () => tekenLang(t, { caption: ['Voorbeeldtekst', 'Deze tekst gebruiken we in de volgende stappen.'] }) },
    { uid: 'lz-orient', kop: 'Stap 1 · Oriënterend lezen', tekst: `Lees de titel en de eerste alinea. Kijk zo nodig naar tussenkopjes en plaatjes, als die er zijn. Vraag je af: <i>waarover gaat deze tekst?</i> Het antwoord in een paar woorden is het <b>onderwerp</b>. Hier: <b>${esc(t.onderwerp[0])}</b>.`, beeld: () => tekenLang(t, { modus: t.alineas.map((_, i) => i ? 'verborgen' : 'normaal'), caption: ['Oriënterend lezen', 'Alleen de titel en de eerste alinea.'] }) },
    { uid: 'lz-globaal', kop: 'Stap 2 · Globaal lezen', tekst: 'Lees van elke alinea de eerste en de laatste zin. De eerste alinea is meestal de <b>inleiding</b>, de laatste het <b>slot</b>. De alinea’s daartussen zijn het <b>middenstuk</b>. Elke alinea heeft een eigen <b>deelonderwerp</b>.', beeld: () => tekenLang(t, { rand: true, modus: t.alineas.map(() => 'dim'), deel: t.alineas.map((_, i) => LEESDEEL(t, i)), caption: ['Globaal lezen', 'Gemarkeerd: de eerste en de laatste zin van elke alinea.'] }) },
    { uid: 'lz-precies', kop: 'Stap 3 · Precies lezen', tekst: 'Lees de hele tekst. Zoek per alinea de <b>kernzin</b>: de zin die zegt waar de alinea vooral over gaat. Die staat vaak aan het begin of aan het eind. Onderstreep woorden die je niet kent en gebruik een woordraadstrategie.', beeld: () => tekenLang(t, { kern, caption: ['Precies lezen', 'Groen: de kernzin van elke alinea.'] }) },
    { uid: 'lz-afronding', kop: 'Stap 4 · Afronding', tekst: `Schrijf in één zin op wat het belangrijkste is dat de tekst over het onderwerp zegt. Dat is de <b>hoofdgedachte</b>. Hier: <i>${esc(t.hoofd[0])}</i> Bepaal ook het <b>tekstdoel</b> en de tekstsoort.`, beeld: () => tekenLang(t, { kern, deel: t.alineas.map((_, i) => LEESDEEL(t, i)), caption: ['Afronding', 'De hoofdgedachte past bij alle alinea’s samen.'] }) },
    ...miniVoorbeeld(),
    ...w.map(x => ({ uid: `lz-raad-${x.strategie}`, kop: `Woorden raden · ${x.strategie}`, tekst: `${STRATTIP[x.strategie]} In deze tekst: <b>${esc(x.doelwoord)}</b> betekent <b>${esc(x.betekenis)}</b>. ${esc(x.uitleg)}`, beeld: () => tekenKort(x, { doelwoord: x.doelwoord, aanwijzing: x.aanwijzing, caption: ['Woorden raden', `Strategie: ${x.strategie}`] }) })),
    ...d.map(x => ({ uid: `lz-doel-${x.antwoord}`, kop: `Tekstdoel · ${DOELNAAM[x.antwoord]}`, tekst: `${{ informeren: 'De schrijver wil dat je iets te weten komt.', instrueren: 'De schrijver wil dat je leert hoe je iets moet doen, zoals bij spelregels of een stappenplan.', overtuigen: 'De schrijver wil dat je zijn mening overneemt. Er staan argumenten in.', amuseren: 'De schrijver wil dat je je vermaakt: een grappig of spannend verhaal.', activeren: 'De schrijver wil dat je iets gaat doen, zoals bij een advertentie of oproep.' }[x.antwoord]} ${esc(x.feedback || '')}`, beeld: () => tekenKort(x, { aanwijzing: x.aanwijzing, caption: ['Tekstdoel', DOELNAAM[x.antwoord]] }) }))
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
      <div class="wstep" aria-live="polite"><h3>${esc(d.kop)}</h3><p>${d.tekst}</p>${d.extra || ''}</div>
      ${UitlegHulp.html(d.uid, HULP, { titel: esc(d.kop), laatste: k === D.length - 1 })}
      <div class="actions"><button type="button" class="btn sec" id="w-vor" ${k === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="w-vol" ${k === D.length - 1 ? 'disabled' : ''}>Volgende →</button></div></section>
    <section class="card"><h2>Zo doe je het</h2><ol><li><b>Oriënterend lezen:</b> titel, eerste alinea en eventuele tussenkopjes en plaatjes → het onderwerp.</li><li><b>Globaal lezen:</b> eerste en laatste zin van elke alinea → de deelonderwerpen.</li><li><b>Precies lezen:</b> de hele tekst, kernzinnen en moeilijke woorden.</li><li><b>Afronding:</b> de hoofdgedachte in één zin, het tekstdoel en de tekstsoort.</li></ol>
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
$('#wis-voortgang').onclick = () => {
  const nu = Date.now(), st = $('#docent-status');
  if (!(render.wis && nu - render.wis < 5000)) { render.wis = nu; st.textContent = 'Je voortgang wissen? Klik nog een keer om te bevestigen.'; return; }
  try { localStorage.removeItem(SLEUTEL); } catch { /* geen opslag */ }
  render.wis = 0; S = { tab: S.tab, voortgang: {}, vrijTekst: 0 }; R = { oefen: null, vrij: null }; render(); st.textContent = 'Voortgang gewist.';
};

$('#left').setAttribute('aria-busy', 'true'); // de teksten laden nog; gedeeld/startkeuze.js wacht hierop
try {
  await laad();
  if (!TEKSTEN.length) throw new Error('geen teksten');
  hervatUitleg();
  render();
} catch {
  $('#left').innerHTML = '<section class="card"><div class="fb bad"><b>De teksten konden niet worden geladen.</b> Open deze pagina via de website (niet als los bestand) en probeer het opnieuw.</div></section>';
} finally { $('#left').removeAttribute('aria-busy'); }
