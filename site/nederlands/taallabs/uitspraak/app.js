import { $, esc, lab, kieslijst, talen, knop, acties, info, feedback, audioPlus, schud, startTaal } from '../taal.js';
import { voorbeelden } from './voorbeelden.js';
import { mond } from './mond.js';
import { analyseer, tekenSignaal } from './signaal.js';
import { recorder } from './opnemen.js';
import '../../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const s = {
  taal: 'nl', soort: 'Klanken en minimale paren', item: 'a', kant: 0,
  oud: null, uitleg: 0, ronde: {}, analyse: null, meetNr: 0, toestemming: false
};
const items = () => voorbeelden[s.taal].filter(v => v.soort === s.soort);
const item = () => items().find(v => v.id === s.item);
const rondeId = () => `${s.taal}:${s.soort}`;
const audioId = (v, i) => `${s.taal}-${v.id}-${i}`;
const fmt = n => n.toLocaleString('nl-NL',{maximumFractionDigits:2});
let verwerkOpname = () => {};
s.taal = startTaal();
if (!item()) s.item = items()[0].id;
const mic = recorder(opname => verwerkOpname(opname));

function opnameBediening() {
  const o = mic.toestand;
  let bediening = '';
  if (o.fase === 'gereed') bediening = s.toestemming
    ? acties(knop('opname-start','Toestaan en opnemen',true),knop('opname-nee','Zonder microfoon'))
    : acties(knop('opname-vraag','Ik wil mezelf opnemen'));
  if (['opname','toestemming'].includes(o.fase)) bediening = acties(knop('opname-stop',o.fase === 'opname' ? 'Stop opname' : 'Annuleer aanvraag',true));
  if (o.url) bediening = `<audio controls src="${esc(o.url)}" aria-label="Speel je opname af"></audio>
    ${acties(knop('analyse-opname','Toon mijn geluid'),knop('opname-wis','Wis opname'))}`;
  return `<details class="card" id="opname" ${s.toestemming || o.fase === 'klaar' || ['opname','toestemming','verwerken'].includes(o.fase) || o.bericht ? 'open' : ''}>
    <summary>Jezelf horen</summary><p>Spreek hardop en vergelijk met het voorbeeld. Je kunt ook zonder microfoon oefenen.</p>
    ${s.toestemming ? '<p>Sta de microfoon toe voor één opname van maximaal 15 seconden. De opname blijft in deze pagina.</p>' : ''}
    ${o.fase === 'onbeschikbaar' ? '<p>Deze browser biedt hier geen opnamefunctie.</p>' : ''}${bediening}
    <p role="status">${esc(o.bericht)}</p></details>`;
}

async function meten(ctx, bron, naam) {
  const nr = ++s.meetNr;
  s.analyse = { naam, bericht: 'Geluid analyseren…' };
  ctx.teken('meting');
  let audioContext;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) throw new Error('Geen Web Audio');
    audioContext = new Context();
    const data = typeof bron === 'string' ? await (await fetch(bron)).arrayBuffer() : await bron.arrayBuffer();
    const decoded = await audioContext.decodeAudioData(data);
    if (nr !== s.meetNr) return;
    s.analyse = { naam, ...analyseer(decoded.getChannelData(0),decoded.sampleRate) };
  } catch {
    if (nr !== s.meetNr) return;
    s.analyse = { naam, bericht: 'De browser kan dit geluid niet analyseren. Je kunt het wel afspelen.' };
  } finally { audioContext?.close().catch(() => {}); }
  if (nr === s.meetNr) ctx.teken('meting');
}
function wisAnalyse() { s.meetNr++; s.analyse = null; }
function maakRonde() {
  return { i: 0, goed: 0, vragen: schud(items().flatMap(v => [0,1].map(kant => ({ v, kant, keuze: null, hint: false })))) };
}
function delen(v) {
  return `<p class="taal-ritme">${v.delen.map(d => /[A-ZÀ-Ü]{2}/.test(d) ? `<strong>${esc(d)}</strong>` : `<span>${esc(d)}</span>`).join(' ')}</p>`;
}
// Per klankpaar één aandachtspunt; de volledige modeluitleg blijft rechts staan.
const kijkpunt = {
  nl: {a:'Let op de stand van je tong bij de klinker.',oe:'Let op de tong: achterin of voorin? Houd de lippen rond.',p:'Let op de stem. Voel met je hand op je keel of die trilt.'},
  en: {i:'Let op de hoogte van de tong.',th:'Let op de tongpunt: bij de tanden of bij de tandrand?',v:'Let op de lippen: bij de boventanden of rond?'},
  de: {u:'Let op de tong: achterin of voorin?',o:'Let op de tong: achterin of voorin?',i:'Let op de hoogte van de tong.'},
  fr: {u:'Let op de tong: achterin of voorin?',e:'Let op hoe ver de mond open is.',n:'Let op de lucht: alleen door de mond of ook door de neus?'}
};
function klankroute(v, stap) {
  const [a,b] = v.kanten;
  const titel = ['Luister naar A en B','Kijk naar één verschil','Zeg na en luister opnieuw'][stap];
  const tekst = [
    'Luister naar beide woorden. Probeer het verschil te horen.',
    kijkpunt[s.taal][v.id],
    'Zeg A en B hardop na. Luister daarna nog een keer naar beide voorbeelden. Je hoeft jezelf niet op te nemen.'
  ][stap];
  return `<h3>${titel}</h3><p>${tekst}</p>
    ${acties(knop(`audio:${audioId(v,0)}:1`,`Luister A: ${a.tekst}`),knop(`audio:${audioId(v,1)}:1`,`Luister B: ${b.tekst}`),knop('audio-stop','Stop audio'))}
    ${stap===1?`<p><b>A:</b> ${a.uitleg}<br><b>B:</b> ${b.uitleg}</p>`:stap===2?`<details><summary>Meer uitleg over het verschil</summary><p>${v.tip}</p></details>`:''}
    <p class="small">Synthetische voorbeeldspraak, geen automatische beoordeling.</p>`;
}
lab({
  hulp: HULP,
  docent: `<p>De doorsnede vereenvoudigt de stand van lippen, tong en zacht gehemelte. De animatie vertaalt twee posities naar een vloeiende overgang. De positie en snelheid zijn schematisch. Voor luistervragen gebruiken we synthetische voorbeeldspraak. Bij zinsritme kun je soms dezelfde tekst met verschillende nadruk inspreken.</p>
  <p>Het spectrogram toont relatieve energie per frequentie en tijd. De punten geven een schatting van 70 tot 450 Hz op hoorbaar periodieke delen. De kolommen geven de relatieve sterkte binnen de clip. Ruis, korte klanken en zachte passages kunnen gaten of verkeerde schattingen geven. De grafiek geeft geen uitspraakoordeel.</p>
  <p><b>Onderzoek.</b> Meet beide woorden van een minimaal paar. Noteer de duur en vergelijk waar de meeste energie zit. Neem daarna dezelfde zin op als mededeling en als vraag. Volg in beide gevallen de richting van de punten aan het einde van de grafiek.</p>
  <ul><li><a href="https://www.internationalphoneticassociation.org/content/ipa-chart">International Phonetic Association · IPA</a></li><li><a href="https://www.fon.hum.uva.nl/praat/manual/Sound__To_Pitch__ac____.html">Praat · autocorrelatie en toonhoogte</a></li><li><a href="https://espeak-ng.github.io/espeak-ng/">eSpeak NG · synthetische voorbeeldspraak</a></li><li><a href="https://github.com/rhasspy/piper">Piper · stemmen Pim, Ronnie, Nathalie, Thorsten en Kerstin (CC0); Cori, Alba en Siwis (CC-BY 4.0); Jessica (UPMC, CC-BY-SA 4.0)</a></li></ul>`,
  kies(id, waarde) {
    if (id === 'taal') s.taal = waarde;
    if (id === 'soort') s.soort = waarde;
    s.item = id === 'voorbeeld' ? waarde : items()[0].id;
    s.kant = 0; s.oud = null; s.uitleg = 0; wisAnalyse();
  },
  tabwissel() { mic.stop(); wisAnalyse(); },
  teken(ctx) {
    const gekozen = item(), r = s.ronde[rondeId()], q = r?.vragen[r.i];
    const oefenen = ctx.tab === 'oefen';
    const v = oefenen && q ? q.v : gekozen;
    const kant = oefenen && q ? q.kant : ctx.tab === 'uitleg' ? s.uitleg % 2 : s.kant;
    const voorbeeld = v.kanten[kant], opgelost = q?.keuze !== null && q?.keuze !== undefined;
    const toon = !oefenen || (q && opgelost);
    const instellingen = kieslijst('taal','Taal',Object.entries(talen).map(([k,[naam]]) => [k,naam]),s.taal)
      + kieslijst('soort','Onderdeel',[...new Set(voorbeelden[s.taal].map(v=>v.soort))].map(k=>[k,k]),s.soort)
      + (!oefenen ? kieslijst('voorbeeld','Kies een voorbeeld',items().map(v=>[v.id,v.titel]),gekozen.id) : '');
    const model = voorbeeld.stand
      ? `<svg class="taal-canvas" id="mond" viewBox="0 0 530 350" width="530" height="350" role="img" aria-label="${esc(voorbeeld.uitleg)}"></svg>
        <p><a href="../klankmaker/index.html${s.taal === 'nl' ? '' : `?taal=${s.taal}`}">Probeer het zelf in de Klankmaker</a></p>`
      : delen(voorbeeld);
    const meting = s.analyse ? `<div class="taal-paneel" id="meting" tabindex="-1"><h3>${esc(s.analyse.naam)}</h3>
      ${s.analyse.bericht ? `<p role="status">${s.analyse.bericht}</p>` : `<canvas id="grafiek" class="taal-canvas" width="520" height="267" role="img" aria-label="Spectrogram, toonhoogte en sterkte over ${fmt(s.analyse.duur)} seconden"></canvas>
      <p>Duur: <b>${fmt(s.analyse.duur)} s</b>. Lichte kleuren tonen meer energie. Paarse punten tonen geschatte toonhoogte.</p>`}</div>` : '';
    const afspelen = !oefenen || q ? audioPlus(audioId(v,kant),'Luister') : '';
    const beeld = `<div class="taal-paneel">
      ${toon ? `<h2 lang="${s.taal}">${esc(voorbeeld.tekst)} ${voorbeeld.ipa && ctx.tab !== 'uitleg' ? `<small>${voorbeeld.ipa}</small>` : ''}</h2>${model}<p aria-live="polite">${voorbeeld.uitleg}</p>${voorbeeld.ipa && ctx.tab === 'uitleg' ? `<details><summary>Klankteken (IPA) · verdieping</summary><p>${esc(voorbeeld.ipa)}</p></details>` : ''}` :
        `<h2>${q ? 'Luister naar de voorbeeldspraak' : s.soort}</h2>`}
      ${afspelen}
      ${toon ? acties(knop('analyse','Toon het voorbeeldgeluid')) : ''}</div>${meting}`;
    let werkblad = '';
    if (ctx.tab === 'vrij') werkblad = `<section class="card"><div class="kop"><h2 tabindex="-1">${v.titel}</h2>${info('<p>Kies een voorbeeld en wissel tussen de twee modellen. Luister, kijk en zeg na.</p>')}</div>
      <p>Hier zijn geen opgaven en geen score.</p><p>${v.tip}</p>
      <div class="taal-keuzes" lang="${s.taal}">${v.kanten.map((v,i)=>`<button type="button" class="btn sec" data-actie="kant:${i}" aria-pressed="${s.kant === i}">${esc(v.tekst)}${v.ipa ? ` · ${v.ipa}` : ` · ${i+1}`}</button>`).join('')}</div></section>`;
    if (ctx.tab === 'uitleg') werkblad = `<section class="card"><h2 tabindex="-1">Stap ${s.uitleg+1} van 3</h2>${voorbeeld.stand?klankroute(v,s.uitleg):`<p>${[voorbeeld.uitleg,voorbeeld.uitleg,v.tip][s.uitleg]}</p>`}
      ${acties(knop('vorige','← Vorige'),knop('volgende','Volgende →',true),knop('oefen','Naar oefenen'))}</section>`;
    if (oefenen && !r) werkblad = `<section class="card"><h2 tabindex="-1">Leerpad · ${s.soort}</h2><p>${s.soort.startsWith('Klanken') ? 'Luister naar zes woorden en kies het woord dat je hoort.' : 'Luister en zeg na. Vergelijk je eigen nadruk of melodie met de uitleg.'}</p>
      ${acties(knop('start','Start',true))}</section>`;
    if (oefenen && r && !q) werkblad = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p>${s.soort.startsWith('Klanken') ? `${r.goed} van ${r.vragen.length} woorden zonder fout.` : `Je hebt ${r.vragen.length} voorbeelden nagezegd en vergeleken.`}</p>
      ${acties(knop('start','Nog een ronde',true),knop('stop','Naar het leerpad'))}</section>`;
    if (oefenen && q) {
      const klank = !!voorbeeld.stand;
      const vraag = klank ? 'Welk woord hoor je?' : 'Zeg de zin na en vergelijk';
      werkblad = `<section class="card"><div class="pinhead"><b>Voorbeeld ${r.i+1} van ${r.vragen.length}</b>${knop('stop','Stoppen')}</div><h2 tabindex="-1">${vraag}</h2>
      ${klank ? `<div class="taal-keuzes" lang="${s.taal}">${v.kanten.map((a,i)=>opgelost ? `<p>${i===kant?'✓ ':''}${esc(a.tekst)}</p>` : knop(`antwoord:${i}`,a.tekst)).join('')}</div>
         ${q.hint && !opgelost ? feedback('hint','Luister nog een keer langzaam en let op de klank in het woord.') : ''}
         ${opgelost ? feedback(q.keuze === kant ? 'good' : 'bad',`<b>${q.keuze === kant ? 'Goed!' : 'Niet goed.'}</b> Je hoort <span lang="${s.taal}">${esc(voorbeeld.tekst)}</span>. ${voorbeeld.uitleg}`) : acties(knop('hint','Hint'))}`
      : `<p lang="${s.taal}">${esc(voorbeeld.tekst)}</p><p>Spreek de zin hardop. Open daarna de vergelijking en zeg de zin nog eens.</p>
         ${opgelost ? feedback('info',voorbeeld.uitleg) : acties(knop('vergelijk','Toon de vergelijking',true))}`}
      ${opgelost ? acties(knop('verder',r.i === r.vragen.length-1 ? 'Bekijk je resultaat' : 'Volgende vraag →',true)) : ''}</section>`;
    }
    return { instellingen, stemtaal: s.taal, beeld, werkblad: werkblad + opnameBediening(), hulp: s.soort.split(' ')[0].toLowerCase(), stappen: { index: s.uitleg, aantal: 3 } };
  },
  naTekenen(ctx) {
    verwerkOpname = o => { ctx.meld(o.bericht); ctx.teken(o.fase === 'opname' || o.fase === 'toestemming' ? 'opname-stop' : o.fase === 'klaar' ? 'analyse-opname' : 'opname-vraag'); };
    const canvas = $('#mond'), q = s.ronde[rondeId()]?.vragen[s.ronde[rondeId()].i];
    if (canvas) {
      const voorbeeld = ctx.tab === 'oefen' ? q.v.kanten[q.kant] : item().kanten[ctx.tab === 'uitleg' ? s.uitleg%2 : s.kant];
      const klok = window.OefenlabAnimatie;
      const van = s.oud;
      mond(canvas,van,voorbeeld.stand,klok);
      if (klok) klok.restart = () => mond(canvas,van,voorbeeld.stand,klok);
    }
    s.oud = null;
    if ($('#grafiek')) tekenSignaal($('#grafiek'),s.analyse);
    const audio = $('#opname audio');
    if (audio) audio.onplay = ctx.stopAudio;
  },
  actie(actie,ctx) {
    const r = s.ronde[rondeId()], q = r?.vragen[r.i];
    if (actie.startsWith('kant:')) {
      ctx.stopAudio(); wisAnalyse();
      s.oud = item().kanten[s.kant].stand;
      s.kant = Number(actie.split(':')[1]);
    }
    if (actie === 'volgende' || actie === 'vorige' || actie.startsWith('uitleg-stap:')) {
      ctx.stopAudio(); wisAnalyse();
      s.oud = item().kanten[s.uitleg%2].stand;
      s.uitleg = actie.startsWith('uitleg-stap:') ? Number(actie.split(':')[1]) : (s.uitleg + (actie === 'volgende' ? 1 : 2)) % 3;
      if (actie.startsWith('uitleg-stap:')) return ctx.teken('uitleg-afspelen');
    }
    if (actie === 'oefen') return ctx.zetTab('oefen');
    if (actie === 'start') s.ronde[rondeId()] = maakRonde();
    if (actie === 'stop' || actie === 'verder') {
      ctx.stopAudio(); wisAnalyse();
      if (actie === 'stop') delete s.ronde[rondeId()];
      else r.i++;
    }
    if (actie === 'hint') q.hint = true;
    if (actie === 'vergelijk') q.keuze = q.kant;
    if (actie.startsWith('antwoord:')) {
      q.keuze = Number(actie.split(':')[1]);
      if (q.keuze === q.kant) r.goed++;
      ctx.meld(q.keuze === q.kant ? 'Goed!' : `Je hoort ${q.v.kanten[q.kant].tekst}.`);
    }
    if (actie === 'opname-vraag' || actie === 'opname-nee') s.toestemming = actie === 'opname-vraag';
    if (actie === 'opname-start') { s.toestemming = false; ctx.stopAudio(); return mic.start(); }
    if (actie === 'opname-stop') return mic.stop();
    if (actie === 'opname-wis') { wisAnalyse(); return mic.wis(); }
    if (actie === 'analyse' || actie === 'analyse-opname') {
      const eigen = actie === 'analyse-opname';
      if (eigen) return meten(ctx,mic.toestand.blob,'Jouw opname');
      const oefen = ctx.tab === 'oefen', v = oefen ? q.v : item();
      const kant = oefen ? q.kant : ctx.tab === 'uitleg' ? s.uitleg%2 : s.kant;
      return meten(ctx,`audio/${audioId(v,kant)}.mp3`,'Voorbeeldgeluid');
    }
    ctx.teken(actie === 'opname-vraag' ? 'opname-start' : actie === 'vergelijk' || actie.startsWith('antwoord:') ? 'verder' : actie);
  }
});
