/* Papieren brug – rekenkern. Geen DOM; getest in bronnen/techniek-onderbouw/tests/papieren-brug.test.mjs.

   Model: een vel A4 (80 g/m², 210 mm breed, 0,1 mm dik) ligt als brug op twee steunen. De last hangt in het midden.
   1. De doorsnede is een lijst platte stroken. Daaruit volgen zwaartelijn en traagheidsmoment I.
   2. In het midden is het buigend moment M = F · L / 4. De spanning is M · afstand / I.
   3. Dun papier knikt voordat het kapotgedrukt wordt. De knikspanning van een strook is k · 0,9 · E · (t / b)², met k = 4 voor
      een strook die aan twee kanten vastzit en k = 0,43 voor een strook met een vrije rand. Een buis: 0,18 · E · t / r.
      Een vlakke strook houdt na het knikken nog wat over: √(knikspanning · druksterkte). Een buis klapt meteen dicht.
      De twee onderste, losse randen van de harmonica worden getrokken en knikken dus niet.
   Dat is een ruwe schatting voor het vergelijken van profielen. Vouwfouten, plakband, vocht en indrukken bij de steunen zitten er niet in. */
import {keuze, getal, kies, schud, komma} from '../onderbouw/vraag.js';

export const PAPIER = {breed: 210, lang: 297, t: .1, E: 3000, druk: 10, gram: 80};
const G = 9.81;

/** Punten van de doorsnede in mm; y omhoog. Elke strook is [x1, y1, x2, y2, vrij]. */
export const PROFIELEN = {
  plat: {naam: 'Plat vel', kort: 'een plat vel', delen: () => [[0, 0, 210, 0, 1]]},
  goot: {naam: 'Goot', kort: 'een goot met opstaande randen', delen: () => [[0, 20, 0, 0, 1], [0, 0, 170, 0, 0], [170, 0, 170, 20, 1]]},
  zigzag: {naam: 'Harmonica', kort: 'een harmonica', delen: () => { const b = 15, h = b * Math.sin(Math.PI / 3), d = b / 2; return Array.from({length: 14}, (_, i) => [i * d, i % 2 ? h : 0, (i + 1) * d, i % 2 ? 0 : h, 0]); }},
  driehoek: {naam: 'Driehoekige koker', kort: 'een driehoekige koker', delen: () => { const z = 65, h = z * Math.sin(Math.PI / 3); return [[0, 0, z, 0, 0], [z, 0, z / 2, h, 0], [z / 2, h, 0, 0, 0]]; }},
  vierkant: {naam: 'Vierkante koker', kort: 'een vierkante koker', delen: () => { const z = 48; return [[0, 0, z, 0, 0], [z, 0, z, z, 0], [z, z, 0, z, 0], [0, z, 0, 0, 0]]; }},
  buis: {naam: 'Ronde buis', kort: 'een ronde buis', delen: () => { const r = 31, n = 36; return Array.from({length: n}, (_, i) => { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI; return [r + r * Math.cos(a), r + r * Math.sin(a), r + r * Math.cos(b), r + r * Math.sin(b), 0]; }); }, r: 31}
};
export const VOLGORDE = ['plat', 'goot', 'zigzag', 'driehoek', 'vierkant', 'buis'];

/** Eigenschappen van een doorsnede van `vellen` op elkaar geplakte vellen. */
export function doorsnede(id, vellen = 1) {
  const t = PAPIER.t * vellen, S = PROFIELEN[id].delen().map(([x1, y1, x2, y2, vrij]) => ({x1, y1, x2, y2, vrij, l: Math.hypot(x2 - x1, y2 - y1)}));
  const A = S.reduce((a, s) => a + s.l * t, 0), y0 = S.reduce((a, s) => a + s.l * t * (s.y1 + s.y2) / 2, 0) / A;
  const I = S.reduce((a, s) => { const d = (s.y1 + s.y2) / 2 - y0, h = s.y2 - s.y1; return a + s.l * t * (h * h / 12 + d * d) + Math.abs(s.x2 - s.x1) * t ** 3 / 12; }, 0);
  const ys = S.flatMap(s => [s.y1, s.y2]);
  return {S, t, A, y0, I, onder: Math.min(...ys) - t / 2, boven: Math.max(...ys) + t / 2};
}
/** Hoogste last in gram voor een overspanning L (mm), plus wat het eerst misgaat: 'slap', 'knik' of 'druk'. */
export function draagkracht(id, {vellen = 1, L = 200} = {}) {
  const D = doorsnede(id, vellen), {E, druk} = PAPIER, q = PAPIER.gram * vellen * 1e-9 * PAPIER.breed * G;   // eigen gewicht in N per mm
  const zak = 5 * q * L ** 4 / (384 * E * D.I); if (zak > L / 10 || D.boven - D.onder < 2) return {gram: 0, reden: 'slap', D};
  let M = Infinity, reden = '';
  for (const s of D.S) {
    const c = Math.max(s.y1, s.y2) + D.t / 2 - D.y0; if (c <= D.t) continue;   // deze strook wordt getrokken
    const knik = PROFIELEN[id].r ? .18 * E * D.t / PROFIELEN[id].r : (s.vrij ? .43 : 4) * .9 * E * (D.t / s.l) ** 2, sterk = knik >= druk ? druk : PROFIELEN[id].r ? knik : Math.sqrt(knik * druk), m = sterk * D.I / c;
    if (m < M) { M = m; reden = knik < druk ? 'knik' : 'druk'; }
  }
  const trek = 3 * druk * D.I / (D.y0 - D.onder); if (trek < M) { M = trek; reden = 'trek'; }   // papier is op trek ongeveer drie keer zo sterk als op druk
  return {gram: Math.max(0, (M - q * L * L / 8) * 4 / L / G * 1000), reden, D};
}
/** Afronden op twee cijfers: meer weet het model niet. */
export const ruw = g => { if (g < 1) return 0; const p = 10 ** (Math.floor(Math.log10(g)) - 1); return Math.round(g / p) * p; };
export const LASTEN = [0, 10, 20, 30, 50, 75, 100, 150, 200, 250, 300, 400, 500, 600, 750, 1000, 1250, 1500, 2000, 2500, 3000, 4000, 5000, 6000];
export const gewicht = g => g >= 1000 ? komma(g / 1000, 2) + ' kg' : g + ' gram';
export const REDEN = {slap: 'Het vel zakt al door onder zijn eigen gewicht. Er is geen hoogte.', knik: 'De bovenkant wordt samengedrukt en knikt weg. Zo bezwijkt bijna elke papieren brug.', druk: 'De bovenkant wordt in elkaar gedrukt.', trek: 'De onderkant scheurt.'};

/** Uitkomst van drie metingen. */
export function meetreeks(m) { const v = m.filter(x => Number.isFinite(x) && x >= 0); if (!v.length) return null; return {n: v.length, gem: v.reduce((a, b) => a + b, 0) / v.length, min: Math.min(...v), max: Math.max(...v)}; }

/* ---------- ontwerpcyclus ---------- */
export const FASEN = [
  {id: 'probleem', t: 'Probleem verkennen', d: 'Wat moet de brug kunnen? Voor wie, en met welk materiaal?'},
  {id: 'eisen', t: 'Eisen opschrijven', d: 'Zet in een lijst waaraan de brug moet voldoen. Een goede eis kun je meten.'},
  {id: 'schetsen', t: 'Schetsen', d: 'Teken minstens drie verschillende ideeën.'},
  {id: 'kiezen', t: 'Kiezen', d: 'Vergelijk je ideeën met de eisen. Kies het beste idee.'},
  {id: 'maken', t: 'Prototype maken', d: 'Bouw je eerste brug.'},
  {id: 'testen', t: 'Testen', d: 'Belast de brug en meet. Doe dat drie keer.'},
  {id: 'verbeteren', t: 'Verbeteren en evalueren', d: 'Verander één ding, test opnieuw en schrijf op wat je leerde.'}
];
export const ONDERDELEN = [
  {id: 'cyclus', titel: 'De stappen van ontwerpen', desc: 'Van probleem naar verbeterde brug.', ex: 'probleem → eisen → schets → test'},
  {id: 'eisen', titel: 'Programma van eisen', desc: 'Is het een eis of een wens? Kun je het meten?', ex: 'draagt 200 gram bij 20 cm'},
  {id: 'profiel', titel: 'Profielen vergelijken', desc: 'Welke vorm houdt het meest?', ex: 'zelfde papier, andere vouw'},
  {id: 'krachten', titel: 'Druk en trek', desc: 'Wat gebeurt er boven en onder in de brug?', ex: 'boven druk, onder trek'},
  {id: 'testen', titel: 'Eerlijk testen', desc: 'Verander één ding tegelijk en meet drie keer.', ex: 'gemiddelde van drie metingen'},
  {id: 'verbeteren', titel: 'Verbeteren en beoordelen', desc: 'Kies de beste verbetering bij de storing.', ex: 'waar knikte de brug?', vanaf: 'vanaf tl/havo'}
];

/* ---------- vragen ---------- */
const EISEN = [ // [tekst, soort, reden]
  ['De brug overspant een gat van 20 cm.', 'eis', 'Dit moet, en je kunt het nameten met een liniaal.'], ['De brug draagt minstens 200 gram.', 'eis', 'Dit moet, en je kunt het testen met gewichtjes.'],
  ['De brug is gemaakt van één vel A4.', 'eis', 'Dit moet, en je kunt het tellen.'], ['De brug blijft een halve minuut heel.', 'eis', 'Dit moet, en je kunt het meten met een stopwatch.'],
  ['Je gebruikt hoogstens 10 cm plakband.', 'eis', 'Dit moet, en je kunt het afmeten.'], ['Een speelgoedauto van 6 cm breed kan eroverheen.', 'eis', 'Dit moet, en je kunt het proberen.'],
  ['Het zou leuk zijn als de brug een kleur heeft.', 'wens', 'Leuk, maar de brug werkt ook zonder.'], ['Liefst ziet de brug eruit als een echte brug.', 'wens', 'Dit is mooi meegenomen. Zonder dit werkt de brug ook.'],
  ['Als het kan, houden we papier over.', 'wens', '“Als het kan” laat zien dat het niet hoeft.'], ['Het is fijn als de brug snel te bouwen is.', 'wens', 'Handig, maar niet nodig om te slagen.']
];
const VAAG = [
  ['De brug is sterk.', 'De brug draagt 200 gram zonder te breken.', ['De brug is heel sterk.', 'De brug mag niet slap zijn.']],
  ['De brug is lang genoeg.', 'De brug overspant 20 cm.', ['De brug is niet te kort.', 'De brug is zo lang mogelijk.']],
  ['De brug is licht.', 'De brug weegt hoogstens 5 gram.', ['De brug voelt licht aan.', 'De brug is niet zwaar.']],
  ['De brug is stevig genoeg.', 'De brug zakt met 100 gram hoogstens 1 cm door.', ['De brug zakt bijna niet door.', 'De brug voelt stevig.']],
  ['De brug is breed genoeg.', 'Over de brug past een auto van 6 cm breed.', ['De brug is lekker breed.', 'De brug mag niet smal zijn.']],
  ['De brug blijft lang heel.', 'De brug houdt 200 gram minstens 30 seconden.', ['De brug gaat niet snel stuk.', 'De brug houdt het best lang vol.']]
];
const vet = t => `<b>${t}</b>`;
export function maakVraag(ond, r = Math.random, stand = 'veel', opt = () => '') {
  const K = (v, o, h, e) => keuze(v, o, h, e, r);
  if (ond === 'cyclus') {
    const n = {veel: 4, minder: 5, geen: 7}[stand];
    if (r() < .4) { const b = Math.floor(r() * (FASEN.length - n + 1)), rij = FASEN.slice(b, b + n); return {tag: 'volgorde', prompt: 'In welke volgorde werk je?', sleutel: 'v' + b + n, beeld: {scene: 'cyclus', aan: -1, tot: -1}, stappen: [{soort: 'volgorde', vraag: 'Klik de stappen aan in de goede volgorde.', items: rij.map(x => x.t), hint: 'Eerst weten wat het moet kunnen, dan bedenken, dan maken, dan testen.', toon: {aan: 'alles', tot: 99}}], samen: rij.map(x => x.t.toLowerCase()).join(' → ') + '.'}; }
    const S = kies([
      ['Sam telt hoeveel gram op de brug kan staan voordat hij doorzakt.', 'testen'], ['Noor tekent vier manieren om het papier te vouwen.', 'schetsen'], ['Yara schrijft op: “De brug draagt minstens 200 gram.”', 'eisen'], ['Bram vouwt en plakt zijn eerste brug.', 'maken'],
      ['Milan vouwt een extra rand, omdat de bovenkant wegknikte.', 'verbeteren'], ['Lina legt haar schetsen naast de lijst met eisen en neemt idee 2.', 'kiezen'], ['De klas bespreekt: hoe groot is het gat en welk papier mag je gebruiken?', 'probleem'],
      ['Emre doet dezelfde proef drie keer en schrijft de getallen op.', 'testen'], ['Sofie schrijft op wat goed ging en wat ze anders zou doen.', 'verbeteren'], ['Daan maakt een snelle tekening met maten erbij.', 'schetsen'], ['Mila schrijft op dat de brug van één vel papier moet zijn.', 'eisen']], r);
    const i = FASEN.findIndex(x => x.id === S[1]), F = FASEN[i], fout = schud(FASEN.filter(x => x !== F), r).slice(0, 2);
    return {tag: 'stap herkennen', prompt: S[0], sleutel: S[0], beeld: {scene: 'cyclus', aan: -1}, stappen: [K('Bij welke stap hoort dit?', [F.t, ...fout.map(x => [x.t, `Bij “${x.t.toLowerCase()}” hoort: ${x.d.split('.')[0].toLowerCase()}.`])], 'Let op het werkwoord. Wat doet deze leerling?', {toon: {aan: i, tot: stand === 'veel' ? 99 : i}}),
      ...(i < 6 && stand !== 'veel' ? [K('Wat komt hierna?', [FASEN[i + 1].t, ...schud(FASEN.filter((x, j) => Math.abs(j - i - .5) > 1), r).slice(0, 2).map(x => [x.t, 'Vraag je af: wat heb je nu, en wat heb je nog nodig?'])], 'Bedenk wat er na deze stap nog ontbreekt.', {toon: {aan: i + 1, tot: 99}})] : [])], samen: `${vet(F.t)}: ${F.d}`};
  }
  if (ond === 'eisen') {
    if (r() < .5) { const [t, s, u] = kies(EISEN, r); return {tag: 'eis of wens', prompt: `“${t}”`, sleutel: t, beeld: {scene: 'eisen'}, stappen: [K('Is dit een eis of een wens?', s === 'eis' ? ['Een eis', ['Een wens', 'Zonder dit is de opdracht niet gehaald. Dan is het een eis.']] : ['Een wens', ['Een eis', 'De brug kan ook slagen zonder dit. Dan is het een wens.']], 'Vraag je af: is de opdracht mislukt als dit niet lukt?'), ...(s === 'eis' ? [K('Hoe controleer je deze eis?', [/20 cm|plakband/.test(t) ? 'Meten met een liniaal' : /gram/.test(t) ? 'Gewichtjes erop zetten' : /minuut/.test(t) ? 'De tijd opnemen' : /auto/.test(t) ? 'De auto eroverheen rijden' : 'Het aantal vellen tellen', ['Vragen of iemand hem mooi vindt', 'Dat is een mening. Een eis controleer je met een meting of een proef.'], ['Dat kun je niet controleren', 'Er staat precies wat er moet. Dat kun je dus nagaan.']], 'Een goede eis kun je nameten, tellen of uitproberen.')] : [])], samen: `${s === 'eis' ? 'Een eis' : 'Een wens'}. ${u}`}; }
    const [v, g, f] = kies(VAAG, r); return {tag: 'meetbaar maken', prompt: `In de lijst met eisen staat: “${v}” Dat is te vaag.`, sleutel: v, beeld: {scene: 'eisen', vaag: v}, stappen: [K('Welke eis kun je echt meten?', [g, ...f.map(x => [x, 'Daar kan iedereen iets anders bij denken. Er staat geen getal in.'])], 'Zoek de zin met een getal en een eenheid.', {toon: {goed: g}})], samen: `“${g}” Nu weet iedereen wanneer de brug geslaagd is.`};
  }
  if (ond === 'profiel') {
    const L = 200, F = id => draagkracht(id, {L}).gram, s = r();
    if (s < .5) { let ids; do ids = schud(VOLGORDE, r).slice(0, stand === 'veel' ? 2 : 3).sort((a, b) => F(b) - F(a)); while (ids.some((x, i) => i && F(ids[i - 1]) < 1.6 * F(x))); const w = ids[0]; return {tag: 'zelfde papier', prompt: 'Elke vorm is gemaakt van één vel A4. Het gat is 20 cm breed.', sleutel: ids.join(), kop: 'Welke vorm draagt het meest?', beeld: {scene: 'vergelijk', ids: schud(ids, r), dicht: true}, stappen: [K('Welke vorm houdt het meeste gewicht?', ids.map((x, i) => ({t: PROFIELEN[x].naam, svg: opt(x), fout: i ? `${PROFIELEN[x].naam}: ongeveer ${gewicht(ruw(F(x)))}. ${x === 'plat' ? 'Een plat vel heeft geen hoogte.' : x === 'goot' ? 'De bovenranden staan los en knikken snel weg.' : 'Een andere vorm knikt minder snel.'}` : ''})), 'Kijk naar de hoogte van de vorm. Kijk ook of er losse randen zijn die kunnen wegknikken.', {toon: {dicht: false}})], samen: `${PROFIELEN[w].naam} wint. ${w === 'buis' ? 'Een ronde wand knikt minder snel dan een vlakke wand.' : w === 'plat' ? '' : 'Er zit papier hoog boven en laag onder, en de wanden steunen elkaar.'} Het model schat: ${ids.map(x => `${PROFIELEN[x].naam.toLowerCase()} ${gewicht(ruw(F(x)))}`).join(', ')}.`}; }
    const V = kies([
      {q: 'Waarom draagt een gevouwen vel meer dan een plat vel?', g: 'Het papier heeft nu hoogte.', f: [['Er is meer papier.', 'Het is nog steeds één vel.'], ['Papier wordt sterker door vouwen.', 'Bij de vouw wordt het papier juist een beetje zwakker. De vorm maakt het verschil.']], b: ['plat', 'zigzag'], s: 'Meer hoogte betekent: minder doorbuigen. Dat zie je ook bij een liniaal op zijn kant.'},
      {q: 'Een goot en een vierkante koker zijn van hetzelfde vel. Waarom wint de koker?', g: 'De wanden zitten rondom aan elkaar vast.', f: [['De koker is zwaarder.', 'Beide zijn van één vel. Ze wegen evenveel.'], ['De koker is breder.', 'De koker is juist smaller. Kijk naar de losse randen van de goot.']], b: ['goot', 'vierkant'], s: 'Een losse rand knikt snel opzij. Bij een koker houden de wanden elkaar vast.'},
      {q: 'Het gat wordt breder: van 15 cm naar 25 cm. De brug blijft hetzelfde. Wat gebeurt er?', g: 'De brug draagt minder.', f: [['De brug draagt meer.', 'Een langere brug buigt juist makkelijker door.'], ['Dat maakt niet uit.', 'Vergelijk een korte en een lange liniaal. De lange buigt veel makkelijker.']], b: ['zigzag', 'zigzag'], LL: [150, 250], s: 'Hoe langer de overspanning, hoe groter het buigen in het midden.'},
      {q: 'Je plakt twee vellen op elkaar en vouwt daar een koker van. Wat verwacht je?', g: 'Meer dan twee keer zo sterk.', f: [['Precies even sterk.', 'De wand is nu twee keer zo dik.'], ['Zwakker, want hij is zwaarder.', 'Het papier weegt maar een paar gram extra. De dikkere wand helpt veel meer.']], b: ['vierkant', 'vierkant'], VV: [1, 2], s: 'Een dikkere wand is niet alleen sterker, hij knikt ook veel later.'}], r);
    return {tag: 'verklaren', prompt: V.q, sleutel: V.q, beeld: {scene: 'vergelijk', ids: V.b, LL: V.LL, VV: V.VV, dicht: true}, stappen: [K('Kies de beste uitleg.', [V.g, ...V.f], 'Kijk naar de twee doorsneden. Wat is er anders, en wat is gelijk?', {toon: {dicht: false}})], samen: V.s};
  }
  if (ond === 'krachten') {
    const id = kies(['vierkant', 'driehoek', 'buis', 'zigzag'], r), V = kies([
      {q: 'Je zet een gewicht op het midden van de brug. De brug buigt een beetje door.', s: [K('Wat gebeurt er met het papier aan de <b>bovenkant</b>?', ['Het wordt samengedrukt.', ['Het wordt uitgerekt.', 'Buig een gum. Waar zie je rimpels, boven of onder?'], ['Er gebeurt niets.', 'Kijk naar de pijlen in het beeld.']], 'Buig een gum door. De bovenkant wordt korter.', {toon: {druk: true}}), K('En aan de <b>onderkant</b>?', ['Het wordt uitgerekt.', ['Het wordt samengedrukt.', 'Dat gebeurt boven. Onder gebeurt het omgekeerde.']], 'De onderkant wordt langer.', {toon: {trek: true}})], u: 'Boven druk, onder trek. Dat geldt voor elke brug die in het midden doorbuigt.'},
      {q: 'Een papieren brug bezwijkt meestal niet doordat hij scheurt.', s: [K('Wat gaat er het eerst mis?', ['De bovenkant knikt weg.', ['De onderkant scheurt.', 'Papier is op trek best sterk. Trek maar eens aan een strook.'], ['Het papier smelt.', 'Er is geen warmte. Kijk naar de druk in de bovenkant.']], 'Duw een strook papier in de lengte in elkaar. Wat gebeurt er?', {toon: {druk: true, knik: true}})], u: 'Dun papier dat je samendrukt, klapt opzij. Dat heet knikken.'},
      {q: 'Je wilt de brug sterker maken met één extra strook papier.', s: [K('Waar helpt die strook het meest?', ['Tegen de bovenkant, in het midden.', ['Halverwege de hoogte.', 'Halverwege wordt het papier bijna niet gedrukt of getrokken.'], ['Bij de uiteinden.', 'Bij de steunen buigt de brug het minst.']], 'Waar begint het knikken?', {toon: {druk: true, knik: true}})], u: 'Versterk de plek die het eerst knikt: boven in het midden.'},
      {q: 'Halverwege de hoogte van de brug zit een laag die niet korter en niet langer wordt.', s: [K('Hoe heet die laag?', ['De neutrale lijn', ['De druklijn', 'Druk zit bovenin.'], ['De maatlijn', 'Een maatlijn hoort bij een technische tekening.']], 'Neutraal betekent: niet het een en niet het ander.', {toon: {druk: true, trek: true, neutraal: true}})], u: 'Papier vlak bij de neutrale lijn doet weinig mee. Daarom zijn balken vaak hol.'},
      {q: 'Je draait een liniaal: eerst plat, dan op zijn kant. Je drukt in het midden.', s: [K('Wanneer buigt hij het minst?', ['Op zijn kant', ['Plat', 'Probeer het met je eigen liniaal. Plat buigt hij juist makkelijk.'], ['Dat is gelijk', 'Het is dezelfde liniaal, maar de hoogte is anders.']], 'Op welke manier is hij het hoogst?', {})], u: 'Hoogte telt zwaarder dan breedte. Daarom vouw je papier omhoog.'}], r);
    return {tag: 'krachten', prompt: V.q, sleutel: V.q + (V.q.includes('halverwege') ? '' : id), beeld: {scene: 'krachten', id}, stappen: V.s, samen: V.u};
  }
  if (ond === 'testen') {
    const s = r();
    if (s < .5) { const b = 10 * (12 + Math.floor(r() * 20)), d = 10 * kies([1, 2, 3], r), m = schud([b - d, b, b + d], r), eis = 10 * kies([Math.floor(b / 10) - 3, Math.floor(b / 10) + 3], r), som = m.reduce((a, q) => a + q, 0);
      return {tag: 'gemiddelde', prompt: `Je test je brug drie keer: <b>${m.join(' g, ')} g</b>. De eis is ${eis} gram.`, sleutel: m.join(), beeld: {scene: 'meting', m, eis}, stappen: [getal('Hoeveel gram houdt de brug gemiddeld?', b, 'gram', 'Tel de drie metingen op en deel door 3.', {toon: {gem: b}, fouten: [[som, 'Dat is alles bij elkaar. Deel nog door 3.'], [som / 2, 'Je hebt door 2 gedeeld. Er zijn 3 metingen.']]}), K('Haalt de brug de eis?', b >= eis ? ['Ja', ['Nee', `Vergelijk ${b} met ${eis}.`]] : ['Nee', ['Ja', `Vergelijk ${b} met ${eis}.`]], 'Vergelijk het gemiddelde met de eis.')], samen: `(${m.join(' + ')}) : 3 = ${b} gram. De eis is ${eis} gram.`}; }
    if (s < .8) { const T = kies([
      ['Proef 1: harmonica, gat van 20 cm. Proef 2: koker, gat van 15 cm.', 'De breedte van het gat', 'De vorm', 'Je wilt weten welke vorm sterker is. Dan moet het gat even breed blijven.'],
      ['Proef 1: koker van dun papier. Proef 2: buis van dik papier.', 'De dikte van het papier', 'De vorm', 'Je wilt weten welke vorm sterker is. Gebruik dan twee keer hetzelfde papier.'],
      ['Proef 1: harmonica, last in het midden. Proef 2: goot, last bij de steun.', 'De plek van de last', 'De vorm', 'Bij de steun houdt een brug veel meer. Zet de last elke keer in het midden.'],
      ['Proef 1: een nieuwe koker. Proef 2: een buis die al een keer is ingezakt.', 'Of de brug al gebruikt is', 'De vorm', 'Een brug met een kreuk is zwakker. Maak voor elke test een nieuwe.']], r);
      return {tag: 'eerlijke test', prompt: `Je wilt weten welke <b>vorm</b> het sterkst is. ${T[0]}`, sleutel: T[0], beeld: {scene: 'oneerlijk', w: T[1]}, stappen: [K('Wat had gelijk moeten blijven?', [T[1], [T[2], 'De vorm wil je juist vergelijken. Die mag verschillen.'], ['Het tijdstip van de test', 'Het tijdstip heeft weinig invloed op de brug.']], 'Zoek de twee verschillen. Eén daarvan wil je onderzoeken.', {toon: {klaar: true}})], samen: T[3]}; }
    const T = kies([['Waarom test je drie keer?', 'Eén meting kan toeval zijn.', [['Dan wordt de brug sterker.', 'Van testen wordt een brug niet sterker.'], ['Dan ben je eerder klaar.', 'Het kost juist meer tijd.']], 'Liggen de drie uitkomsten dicht bij elkaar, dan kun je er beter op vertrouwen.'], ['Hoe zet je het gewicht op de brug?', 'Voorzichtig, steeds een beetje erbij', [['In één keer alles', 'Dan weet je niet bij welk gewicht de brug bezweek.'], ['Van een hoogte laten vallen', 'Vallen geeft een veel grotere klap dan het gewicht zelf.']], 'Zo weet je precies bij welk gewicht de brug bezwijkt.'], ['Jouw metingen zijn 180, 190 en 60 gram. Wat doe je?', 'Uitzoeken wat er bij 60 gram anders was', [['De 60 gewoon weglaten', 'Dat mag niet zomaar. Eerst moet je een reden vinden, zoals een kreuk.'], ['Alleen de hoogste opschrijven', 'Dan houd je jezelf voor de gek.']], 'Een rare meting vertelt vaak iets: een kreuk, een scheve last of een andere vouw.']], r);
    return {tag: 'goed meten', prompt: T[0], sleutel: T[0], beeld: {scene: 'meting', m: T[0].includes('180') ? [180, 190, 60] : [170, 190, 180]}, stappen: [K('Kies het beste antwoord.', [T[1], ...T[2]], 'Denk aan wat je later wilt kunnen zeggen over je brug.')], samen: T[3]};
  }
  // verbeteren
  if (r() < .35) { const a = 50 * (2 + Math.floor(r() * 5)), n = kies([2, 3, 4], r), g = kies([5, 10], r); return {tag: 'draagkracht per gram', prompt: `Brug A weegt ${g} gram en draagt <b>${a * n} gram</b>. Brug B weegt ${2 * g} gram en draagt <b>${a * n + 50} gram</b>.`, sleutel: 'v' + a + n + g, beeld: {scene: 'pergram', A: [g, a * n], B: [2 * g, a * n + 50]}, stappen: [getal('Hoeveel gram draagt brug A per gram brug?', a * n / g, 'gram', 'Deel de last door het gewicht van de brug.', {fouten: [[a * n * g, 'Je hebt vermenigvuldigd. Deel de last door het gewicht van de brug.']]}), K('Welke brug gebruikt het papier het best?', ['Brug A', ['Brug B', 'Brug B draagt iets meer, maar kost twee keer zoveel papier.']], `Brug B draagt ${komma((a * n + 50) / 2 / g, 1)} gram per gram brug.`, {toon: {klaar: true}})], samen: `Brug A draagt ${a * n / g} gram per gram. Brug B draagt er ${komma((a * n + 50) / 2 / g, 1)}. Een goed ontwerp haalt veel uit weinig materiaal.`}; }
  const T = kies([
    {w: 'knik', id: 'vierkant', q: 'Je koker bezwijkt. In het midden is de bovenkant naar binnen geknikt.', g: 'De bovenkant in het midden versterken met een extra strook', f: [['De onderkant dubbel maken', 'De onderkant was nog heel. Versterk wat het eerst misgaat.'], ['De brug langer maken', 'Dan draagt hij juist minder.']], u: 'Begin bij de plek die het eerst bezweek.'},
    {w: 'open', id: 'vierkant', q: 'Je koker springt open bij de plakrand. Het papier zelf is nog heel.', g: 'De plakrand breder maken en over de hele lengte plakken', f: [['Dikker papier nemen', 'Het papier was sterk genoeg. De verbinding niet.'], ['Een gat in de koker maken', 'Daar wordt hij zwakker van.']], u: 'Niet het papier maar de verbinding was de zwakste schakel.'},
    {w: 'uit', id: 'zigzag', q: 'Je harmonica wordt onder de last steeds breder en platter.', g: 'Een strook papier onder de vouwen plakken', f: [['De vouwen platter maken', 'Dan verlies je hoogte en wordt de brug slapper.'], ['De last op de rand zetten', 'Dan kantelt de brug.']], u: 'De strook houdt de vouwen bij elkaar, zodat de hoogte blijft.'},
    {w: 'steun', id: 'buis', q: 'Je buis deukt in op de plek waar hij op het boek rust.', g: 'De uiteinden versterken, bijvoorbeeld met een extra ring papier', f: [['Het midden versterken', 'Het midden was nog heel. De steun is hier de zwakke plek.'], ['De buis dunner maken', 'Dan deukt hij nog sneller in.']], u: 'Bij de steunen drukt al het gewicht op een klein stukje papier.'},
    {w: 'twee', id: 'zigzag', q: 'Je verbeterde brug houdt meer. Maar je veranderde de vouw én het papier.', g: 'Je weet niet welke verandering heeft geholpen.', f: [['Beide veranderingen hielpen even veel.', 'Dat weet je niet. Je hebt ze niet apart getest.'], ['De vouw hielp, het papier niet.', 'Dat kan, maar je hebt het niet getest.']], u: 'Verander per test één ding. Dan weet je wat werkt.', k: 'Wat kun je nu zeggen?'},
    {w: 'eis', id: 'goot', q: 'De eis is 200 gram. Je brug houdt 190, 210 en 185 gram.', g: 'De brug haalt de eis nog niet: gemiddeld is het 195 gram.', f: [['De eis is gehaald, want één keer lukte het.', 'Eén keer is niet genoeg. Kijk naar het gemiddelde.'], ['De eis moet lager.', 'De eis stond al vast. Pas de brug aan, niet de eis.']], u: 'Bij het evalueren leg je je metingen eerlijk naast de eisen.', k: 'Wat schrijf je in je evaluatie?'}], r);
  return {tag: 'storing → verbetering', prompt: T.q, sleutel: T.q, beeld: {scene: 'storing', w: T.w, id: T.id}, stappen: [K(T.k || 'Wat is de beste verbetering?', [T.g, ...T.f], 'Kijk eerst wat er het eerst misging. Pak dat aan.', {toon: {klaar: true}})], samen: T.u};
}
