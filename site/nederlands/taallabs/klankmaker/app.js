import { $, esc, lab, kieslijst, talen, knop, acties, info, feedback, schud, startTaal } from '../taal.js';
import { teken as tekenMond } from '../uitspraak/mond.js';
import { schema, zetMotor, motorStand, lipProefStand, lipProefMotor } from './stand.js';
import { standen } from './klinkers.js';
import '../../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

// Klinkers met een voorbeeldwoord per taal. Zonder woord komt de klinker in die taal niet (als losse klinker) voor.
const KLINKERS = {
  i: { naam: 'ie', nl: 'fiets', en: 'see', fr: 'si', de: 'Kiel' },
  y: { naam: 'uu', nl: 'muur', fr: 'rue', de: 'Tür' },
  u: { naam: 'oe', nl: 'boek', en: 'food', fr: 'vous', de: 'gut' },
  ɪ: { naam: 'i', nl: 'pit', en: 'sit', de: 'Mitte' },
  e: { naam: 'ee', nl: 'zee', fr: 'été', de: 'See' },
  ø: { naam: 'eu', nl: 'neus', fr: 'peu', de: 'schön' },
  o: { naam: 'oo', nl: 'boom', fr: 'beau', de: 'Boot' },
  ə: { naam: 'stomme e', nl: 'de', en: 'about', fr: 'le', de: 'bitte' },
  ɛ: { naam: 'e', nl: 'bed', en: 'bed', fr: 'fête', de: 'Bett' },
  ɔ: { naam: 'o', nl: 'bot', en: 'thought', fr: 'pomme', de: 'Gott' },
  a: { naam: 'aa', nl: 'maan', fr: 'patte', de: 'Bahn' },
  ɑ: { naam: 'a', nl: 'kat', en: 'father' }
};
const TONEN = [['110', 'Laag (zoals een mannenstem)'], ['160', 'Midden'], ['220', 'Hoog (zoals een vrouwenstem)']];
const SLEUTEL = 'klankmaker_instellingen';

let taal = startTaal(), toon = '160';
try { const b = JSON.parse(localStorage.getItem(SLEUTEL) || '{}'); if (talen[b.taal] && !new URLSearchParams(location.search).get('taal')) taal = b.taal; if (TONEN.some(([t]) => t === b.toon)) toon = b.toon; } catch { /* zonder opslag: standaard */ }
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify({ taal, toon })); } catch { /* zonder opslag werkt het ook */ } };

const neutraal = () => ({ voor: 0.5, hoog: 0.5, rond: 0, neus: false });
const stand = { vrij: neutraal(), oefen: neutraal(), uitleg: neutraal() };
let uitleg = 0, oef = null;

const beschikbaar = () => Object.keys(KLINKERS).filter(k => KLINKERS[k][taal]);
const label = k => taal === 'nl' ? `${KLINKERS[k].naam} (${KLINKERS[k].nl})` : `[${k}] ${KLINKERS[k][taal]}`;
const naarSchuif = k => { const [voor, hoog, r] = schema[k]; return { voor, hoog, rond: r ? 1 : 0, neus: false }; };

// Welke klinker ligt het dichtst bij de stand van de schuifjes?
function lijktOp(s) {
  let beste = null;
  for (const k of beschikbaar()) {
    const [v, h, r] = schema[k];
    const d = Math.hypot(s.voor - v, s.hoog - h, (s.rond - r) * 0.8);
    if (!beste || d < beste.d) beste = { k, d };
  }
  return beste;
}

// ---------- geluid ----------
// Bij voorkeur draait de motor in een AudioWorklet. Zonder (bijvoorbeeld zonder https) valt hij terug op de oude ScriptProcessor.
let audio, synth, speler, knoop, speelt = false, kortTimer = null, laden = null;
async function maakGeluid() {
  // De buislengte in de motor hangt af van de bemonsteringsfrequentie; de klinkers zijn geijkt op 44,1 kHz.
  try { audio = new AudioContext({ sampleRate: 44100 }); } catch { audio = new AudioContext(); }
  if (audio.audioWorklet) {
    try {
      await audio.audioWorklet.addModule(new URL('worklet.js', import.meta.url));
      knoop = new AudioWorkletNode(audio, 'klankmaker', { numberOfInputs: 0, outputChannelCount: [1] });
      return;
    } catch { knoop = null; }
  }
  const [{ Synthesizer }, { AudioPlayer }] = await Promise.all([import('./motor/Synthesizer.js'), import('./motor/AudioPlayer.js')]);
  synth = new Synthesizer(audio.sampleRate);
  synth.glottis.vibratoAmount = 0.005;
  speler = new AudioPlayer(synth, audio);
}
function werkMotorBij(s) {
  const motor = s === stand.uitleg && uitleg === 2 ? lipProefMotor(standen, s.rond) : motorStand(standen, s);
  if (knoop) knoop.port.postMessage({ motor, toon: Number(toon) });
  else if (synth) { zetMotor(synth, motor); synth.glottis.targetFrequency = Number(toon); }
}
async function start(s) {
  if (!window.AudioContext) { $('#melding').textContent = 'Geluid maken werkt niet in deze browser.'; return; }
  speelt = true; zetSpeelknop();
  laden ||= maakGeluid();
  await laden;
  if (!speelt) return;
  werkMotorBij(s);
  if (knoop) { knoop.connect(audio.destination); await audio.resume(); }
  else speler.start();
}
function stop() {
  clearTimeout(kortTimer); kortTimer = null;
  if (speelt) {
    if (knoop) { try { knoop.disconnect(); } catch { /* al los */ } audio.suspend(); }
    else speler?.stop();
  }
  speelt = false;
  zetSpeelknop();
}
// Een klinkerknop laat de klank anderhalve seconde horen, tenzij het geluid al aan staat.
function kort(s) {
  if (speelt && !kortTimer) { werkMotorBij(s); return; }
  clearTimeout(kortTimer); kortTimer = null;
  start(s);
  kortTimer = setTimeout(() => { kortTimer = null; stop(); }, 1500);
}
function zetSpeelknop() {
  const b = $('[data-actie="speel"]');
  if (b) { b.textContent = speelt ? 'Stop modelgeluid' : 'Speel modelgeluid'; b.setAttribute('aria-pressed', String(speelt)); }
}
window.addEventListener('pagehide', stop);

// ---------- beeld ----------
const sx = (v, h) => { const voorX = 70 + (1 - h) * 70; return 320 + (voorX - 320) * v; };
const sy = h => 30 + (1 - h) * 150;
function schemaSvg(s, doel) {
  const lbl = beschikbaar().map(k => {
    const [v, h, rond] = schema[k];
    const tekst = taal === 'nl' && k !== 'ə' ? KLINKERS[k].naam : k;
    // Zoals in het IPA-schema: van een paar staat de ronde klinker rechts, de niet-ronde links.
    const paar = beschikbaar().some(a => a !== k && schema[a][0] === v && schema[a][1] === h);
    const x = sx(v, h) + (paar ? (rond ? 13 : -13) : 0);
    return `<text x="${x.toFixed(1)}" y="${(sy(h) + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${k === doel ? 'var(--vak)' : '#4b4453'}"${schema[k][2] ? ' font-style="italic"' : ''}>${esc(tekst)}</text>`;
  }).join('');
  return `<svg class="km-schema" viewBox="0 0 350 200" role="img" aria-labelledby="km-schema-titel">
    <title id="km-schema-titel">Klinkerschema. De stip staat ${s.voor > 0.6 ? 'voor' : s.voor < 0.4 ? 'achter' : 'midden'} en ${s.hoog > 0.6 ? 'hoog' : s.hoog < 0.4 ? 'laag' : 'halfhoog'}.</title>
    <path d="M${sx(1, 1)} ${sy(1)} L${sx(0, 1)} ${sy(1)} L${sx(0, 0)} ${sy(0)} L${sx(1, 0)} ${sy(0)} Z" fill="#fff" stroke="#c9b8c3" stroke-width="1.5"/>
    <text x="${sx(1, 1)}" y="16" font-size="12" fill="#5b5560" text-anchor="middle">voor</text><text x="${sx(0, 1)}" y="16" font-size="12" fill="#5b5560" text-anchor="middle">achter</text>
    <text x="4" y="${sy(1) + 4}" font-size="12" fill="#5b5560">hoog</text><text x="${sx(1, 0) - 36}" y="${sy(0) + 4}" font-size="12" fill="#5b5560">laag</text>
    ${lbl}
    <circle id="km-punt" cx="${sx(s.voor, s.hoog).toFixed(1)}" cy="${sy(s.hoog).toFixed(1)}" r="9" fill="var(--vak)" fill-opacity=".35" stroke="var(--vak)" stroke-width="2.5"/>
  </svg>`;
}
function werkBeeldBij(s) {
  const c = $('#km-mond');
  if (c) tekenMond(c, s);
  const p = $('#km-punt');
  if (p) { p.setAttribute('cx', sx(s.voor, s.hoog).toFixed(1)); p.setAttribute('cy', sy(s.hoog).toFixed(1)); }
  const l = $('#km-lijkt');
  if (l) { const b = lijktOp(s); l.textContent = b.d < 0.25 ? `Dit klinkt het meest als: ${label(b.k)}` : 'Dit is een tussenklank.'; }
  for (const [id, sch] of Object.entries(SCHUIVEN)) {
    const e = document.getElementById(id), x = sch.naarSchuif(s[sch.sleutel]);
    if (e && Number(e.value) !== x) { e.value = x; e.setAttribute('aria-valuetext', sch.tekst(x)); }
  }
  const n = $('#km-neusbox'); if (n) n.checked = s.neus;
}

// ---------- werkblad ----------
// Elk schuifje: waarde 0–100 van links naar rechts, en een woord voor schermlezers.
const SCHUIVEN = {
  'km-voor': { sleutel: 'voor', naarWaarde: x => 1 - x / 100, naarSchuif: w => Math.round((1 - w) * 100), tekst: x => x < 34 ? 'voor' : x > 66 ? 'achter' : 'midden' },
  'km-hoog': { sleutel: 'hoog', naarWaarde: x => x / 100, naarSchuif: w => Math.round(w * 100), tekst: x => x < 34 ? 'laag' : x > 66 ? 'hoog' : 'halfhoog' },
  'km-rond': { sleutel: 'rond', naarWaarde: x => x / 100, naarSchuif: w => Math.round(w * 100), tekst: x => x < 34 ? 'gespreid' : x > 66 ? 'rond' : 'half rond' }
};
const schuif = (id, tekst, links, rechts, waarde) => `<div class="km-schuif"><label for="${id}">${tekst}</label>
  <input type="range" id="${id}" min="0" max="100" step="1" value="${SCHUIVEN[id].naarSchuif(waarde)}" aria-valuetext="${SCHUIVEN[id].tekst(SCHUIVEN[id].naarSchuif(waarde))}">
  <div class="km-uiteinden" aria-hidden="true"><span>${links}</span><span>${rechts}</span></div></div>`;
// De schuifjes staan zo dat links/rechts overeenkomt met het klinkerschema en de doorsnede: voor links, achter rechts.
const bediening = s => schuif('km-voor', 'Tong: voor of achter', 'voor', 'achter', s.voor)
  + schuif('km-hoog', 'Tong: hoog of laag', 'laag (mond open)', 'hoog', s.hoog)
  + schuif('km-rond', 'Lippen: gespreid of rond', 'gespreid', 'rond', s.rond)
  + `<label class="km-neus"><input type="checkbox" id="km-neusbox" ${s.neus ? 'checked' : ''}> Lucht ook door je neus</label>`;
const klinkerKnoppen = () => `<div class="km-klinkers" role="group" aria-label="Klinkers">${beschikbaar().map(k => `<button type="button" class="chipbtn" data-actie="klinker:${k}" lang="${taal === 'nl' ? 'nl' : talen[taal][1]}">${esc(label(k))}</button>`).join('')}</div>`;

const UITLEG = [
  ['Tong voor of achter', 'Zeg <i>ie</i> en daarna <i>oe</i>. Voel wat je tong doet. Bij <i>ie</i> ligt de tong voor in je mond, vlak achter je tanden. Bij <i>oe</i> trekt de tong naar achteren. Je mond werkt als een buis: waar de tong de buis nauw maakt, bepaalt welke tonen sterk klinken.', ['i', 'u']],
  ['Tong hoog of laag', 'Zeg <i>ie</i> en daarna <i>aa</i>. Bij <i>aa</i> zakt je tong en gaat je mond verder open. Een lage tong maakt de laagste toon van de klank (de eerste formant) hoger. Daarom klinkt <i>aa</i> zo anders dan <i>ie</i>.', ['i', 'a']],
  ['Lippen gespreid of rond', 'Zeg <i>ie</i> hardop. Houd je tong op dezelfde plaats, hoog en voor in je mond. Rond nu alleen je lippen en luister hoe de klank in de richting van <i>uu</i> verandert. De opening wordt kleiner en het spraakkanaal verandert van vorm.', ['i', 'y']]
];
const HULP_IDS = ['tong-voor', 'tong-hoog', 'lippen']; // hulp bij de drie stappen hierboven

function nieuweRonde() {
  const lijst = schud(beschikbaar()).slice(0, 6);
  oef = { lijst, i: 0, goed: 0, uitslag: null, hint: false, eerste: true };
  stand.oefen = neutraal();
}
function controleer() {
  const s = stand.oefen, k = oef.lijst[oef.i], [v, h, r] = schema[k];
  const dv = s.voor - v, dh = s.hoog - h, rondGoed = (s.rond >= 0.5) === !!r;
  const tips = [];
  if (Math.abs(dh) > 0.15) tips.push(dh < 0 ? 'Zet je tong hoger.' : 'Zet je tong lager.');
  if (Math.abs(dv) > 0.15 && h > 0.2) tips.push(dv < 0 ? 'Zet je tong verder naar voren.' : 'Zet je tong verder naar achteren.');
  if (!rondGoed) tips.push(r ? 'Maak je lippen rond.' : 'Spreid je lippen.');
  if (s.neus) tips.push('Sluit je neus af: een klinker gaat door je mond.');
  const goed = Math.hypot(dv, dh) <= 0.2 && rondGoed && !s.neus;
  if (goed && oef.eerste && !oef.hint) oef.goed++;
  oef.eerste = false;
  oef.uitslag = goed ? feedback('good', `<b>✓ Goed.</b> Dit is ${esc(label(k))}. Luister nog eens en vergelijk met je eigen stem.`)
    : feedback('bad', `<b>✗ Nog niet.</b> ${tips.join(' ')}`);
  oef.klaar = goed;
}

lab({
  geenAudio: true,
  hulp: HULP,
  docent: `<p>De Klankmaker laat zien en horen hoe de stand van tong en lippen een klinker maakt. Het geluid komt uit een natuurkundig model van het spraakkanaal: een buis waarin geluidsgolven heen en weer kaatsen (digitale golfgeleider). Per klinker is de stand van het model zo gekozen dat de eerste twee formanten (F1 en F2) dicht bij die van Nederlandse mannenstemmen liggen. De klank blijft kunstmatig. Gebruik het lab om te ontdekken hoe klinkers ontstaan, en Uitspraak om echte uitspraak te oefenen.</p>
  <p>Het schema volgt de gewone indeling van het klinkerschema (IPA): voor links, achter rechts, hoog boven, laag onder. Schuin gedrukte klinkers zijn rond. Toonhoogte en de klinkerstand zijn los van elkaar: een hogere stem verandert de klinker niet.</p>
  <ul><li><a href="https://dood.al/pinktrombone/">Pink Trombone</a> · klankmodel door Neil Thapen (2017), MIT-licentie; bewerkte versie <a href="https://github.com/chdh/pink-trombone-mod">pink-trombone-mod</a> (Christian d'Heureuse). De licentietekst staat in <code>motor/LICENSE.md</code>.</li>
  <li>Pols, Tromp &amp; Plomp (1973) en Van Nierop, Pols &amp; Plomp (1973) · formanten van Nederlandse klinkers (mannelijke sprekers), afgerond.</li>
  <li><a href="https://www.internationalphoneticassociation.org/content/ipa-chart">International Phonetic Association · IPA-klinkerschema</a></li></ul>`,
  kies(id, waarde) {
    stop();
    if (id === 'taal') { taal = waarde; if (oef) nieuweRonde(); }
    if (id === 'toon') toon = waarde;
    bewaar();
  },
  tabwissel() { stop(); },
  teken(ctx) {
    const s = stand[ctx.tab];
    if (ctx.tab === 'oefen' && !oef) nieuweRonde();
    const doel = ctx.tab === 'oefen' && !oef.klaar ? null : null;
    const instellingen = kieslijst('taal', 'Voorbeeldwoorden', Object.entries(talen).map(([k, [naam]]) => [k, naam]), taal)
      + kieslijst('toon', 'Toonhoogte', TONEN, toon);
    const beeld = `<div class="km-beelden"><svg id="km-mond" class="taal-canvas" viewBox="0 0 530 350" width="530" height="350" role="img" aria-label="Doorsnede van de mond met tong en lippen in de gekozen stand"></svg>
      ${schemaSvg(s, doel)}
      ${acties(`<button type="button" class="btn" data-actie="speel" aria-pressed="${speelt}">${speelt ? 'Stop modelgeluid' : 'Speel modelgeluid'}</button>`)}</div>`;
    let werkblad;
    if (ctx.tab === 'uitleg') {
      const [kop, tekst, paar] = UITLEG[uitleg];
      werkblad = `<section class="card"><h2 tabindex="-1">Stap ${uitleg + 1} van 3 · ${kop}</h2><p>${tekst}</p>
        ${uitleg === 2 ? `<p><b>Jouw eigen stem:</b> spreek beide klanken hardop uit. Je wordt niet opgenomen.</p>
          <p><b>Modelgeluid:</b> vergelijk A en B. De tong blijft exact hoog en voor, met de neus dicht en gelijke toonhoogte. Alleen de lipopening wisselt.</p>
          <div class="km-klinkers" role="group" aria-label="Vergelijk lipvorm">
            ${[0,1].map(r=>`<button type="button" class="chipbtn" data-actie="lipproef:${r}" aria-pressed="${s.rond === r}">${r?'B · rond (richting uu)':'A · gespreid (ie)'}</button>`).join('')}
          </div><p id="lipproef-stand" role="status">Tong: hoog en voor (vast). Lippen: ${s.rond?'rond':'gespreid'}.</p>
          <p>Vergelijk het kunstmatige modelgeluid met je eigen uitspraak. Het geluid hoeft niet precies als een gesproken klinker te klinken.</p>`
          : `<div class="km-klinkers" role="group" aria-label="Modelvoorbeelden">${paar.map(k => `<button type="button" class="chipbtn" data-actie="klinker:${k}">Laat ${esc(KLINKERS[k].naam)} horen</button>`).join('')}</div>`}
        ${acties(knop('vorige', '← Vorige'), knop('volgende', 'Volgende →', true))}</section>`;
    } else if (ctx.tab === 'oefen') {
      if (oef.i >= oef.lijst.length) {
        werkblad = `<section class="card"><h2 tabindex="-1">Ronde klaar</h2><p>Je maakte ${oef.goed} van de ${oef.lijst.length} klinkers in één keer goed, zonder hint.</p>
          ${acties(knop('nieuw', 'Nieuwe ronde', true))}</section>`;
      } else {
        const k = oef.lijst[oef.i];
        werkblad = `<section class="card"><div class="kop"><h2 tabindex="-1">Maak de klank ${esc(label(k))}</h2>${info('<p>Zeg het woord zelf hardop. Voel waar je tong zit en of je lippen rond zijn. Zet de schuifjes zo en luister.</p>')}</div>
          <p>Klinker ${oef.i + 1} van ${oef.lijst.length}</p>
          ${bediening(s)}
          ${oef.hint ? feedback('hint', `<b>! Hint.</b> ${schema[k][1] > 0.6 ? 'Je tong staat hoog.' : schema[k][1] < 0.4 ? 'Je tong staat laag en je mond is open.' : 'Je tong staat halfhoog.'} ${schema[k][0] > 0.6 ? 'De tong ligt voor.' : schema[k][0] < 0.4 ? 'De tong ligt achter.' : ''} ${schema[k][2] ? 'Je lippen zijn rond.' : 'Je lippen zijn niet rond.'}`) : ''}
          ${oef.klaar ? '' : acties(knop('controleer', 'Controleer', true), knop('hint', 'Hint'))}
          ${oef.uitslag || ''}
          ${oef.klaar ? acties(knop('volgende-klinker', oef.i === oef.lijst.length - 1 ? 'Bekijk je resultaat' : 'Volgende klinker →', true)) : ''}</section>`;
      }
    } else {
      werkblad = `<section class="card"><div class="kop"><h2 tabindex="-1">Maak zelf een klinker</h2>${info('<p>Druk op Speel modelgeluid en verschuif de schuifjes. Je hoort de klank meteen veranderen. Of kies een klinker om de stand te zien.</p>')}</div>
        ${bediening(s)}
        <p id="km-lijkt" class="km-lijkt" role="status"></p>
        <h3>Kies een klinker</h3>${klinkerKnoppen()}</section>`;
    }
    return { instellingen, beeld, werkblad, hulp: HULP_IDS[uitleg], stappen: ctx.tab === 'uitleg' ? { index: uitleg, aantal: 3 } : null };
  },
  naTekenen(ctx) {
    const s = stand[ctx.tab];
    werkBeeldBij(s);
    const wijzig = () => { werkBeeldBij(s); werkMotorBij(s); if (ctx.tab === 'oefen' && oef?.uitslag && !oef.klaar) { oef.uitslag = null; } };
    for (const [id, sch] of Object.entries(SCHUIVEN)) {
      const e = document.getElementById(id);
      if (e) e.oninput = () => { s[sch.sleutel] = sch.naarWaarde(Number(e.value)); e.setAttribute('aria-valuetext', sch.tekst(Number(e.value))); wijzig(); };
    }
    const n = $('#km-neusbox');
    if (n) n.onchange = () => { s.neus = n.checked; wijzig(); };
  },
  actie(actie, ctx) {
    const s = stand[ctx.tab];
    if (actie === 'speel') { if (speelt) stop(); else start(s); return; }
    if (actie.startsWith('klinker:')) {
      Object.assign(s, naarSchuif(actie.slice(8)));
      werkBeeldBij(s); kort(s);
      ctx.meld(`${label(actie.slice(8))}: ${s.hoog > 0.6 ? 'tong hoog' : s.hoog < 0.4 ? 'tong laag' : 'tong halfhoog'}, ${s.voor > 0.6 ? 'voor' : s.voor < 0.4 ? 'achter' : 'midden'}, lippen ${s.rond ? 'rond' : 'gespreid'}.`);
      return;
    }
    if (actie.startsWith('lipproef:') && ctx.tab === 'uitleg' && uitleg === 2) {
      Object.assign(s, lipProefStand(actie === 'lipproef:1'));
      werkBeeldBij(s); kort(s);
      document.querySelectorAll('[data-actie^="lipproef:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.actie===actie)));
      const status = $('#lipproef-stand');
      if (status) status.textContent = 'Tong: hoog en voor (vast). Lippen: '+(s.rond?'rond.':'gespreid.');
      return;
    }
    const uitlegStand = () => uitleg === 2 ? lipProefStand() : neutraal();
    if (actie.startsWith('uitleg-stap:')) { stop(); uitleg = Number(actie.split(':')[1]); stand.uitleg = uitlegStand(); return ctx.teken(); }
    if (actie === 'vorige' || actie === 'volgende') { stop(); uitleg = (uitleg + (actie === 'vorige' ? 2 : 1)) % 3; stand.uitleg = uitlegStand(); return ctx.teken('volgende'); }
    if (actie === 'controleer') { controleer(); kort(s); ctx.meld(oef.klaar ? 'Goed.' : 'Nog niet goed. Lees de tip.'); return ctx.teken(oef.klaar ? 'volgende-klinker' : 'controleer'); }
    if (actie === 'hint') { oef.hint = true; return ctx.teken('controleer'); }
    if (actie === 'volgende-klinker') { stop(); oef.i++; oef.uitslag = null; oef.hint = false; oef.klaar = false; oef.eerste = true; stand.oefen = neutraal(); return ctx.teken(); }
    if (actie === 'nieuw') { stop(); nieuweRonde(); return ctx.teken(); }
    ctx.teken();
  }
});
