/* Rekenkern van het lab Nieuws en nepnieuws: hoe verspreidt een bericht zich in een netwerk?
 * Puur rekenwerk: geen DOM en geen opslag. Alles hangt aan een seed, zodat een run te herhalen is.
 *
 * Model (vereenvoudigd, alleen om het mechanisme te laten zien)
 *  - 150 verzonnen accounts in 5 groepen. Binnen een groep zijn veel verbindingen, tussen groepen weinig.
 *  - Een bericht heeft: waar of onwaar, emotie (0–1), bron (betrouwbaar, onbekend, anoniem) en groepen waar het
 *    goed bij past.
 *  - Wie een bericht ziet, deelt het met een kans die groter is bij meer emotie en als het bij zijn groep past.
 *  - Een deel van de mensen controleert de bron. Een onwaar bericht van een onbetrouwbare bron delen zij niet.
 *  - Platformregels: de feed (op tijd of op meeste reacties), een label na een factcheck, een vraag om eerst te
 *    lezen, en een grens aan doorsturen.
 */
export const N = 150;
export const RONDES = 12;

export function rng(seed) {
  let h = 2166136261 >>> 0;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const GROEPEN = [
  { id: 'klas', naam: 'Klasgenoten', kleur: '#86198f' },
  { id: 'sport', naam: 'Sportclub', kleur: '#c2410c' },
  { id: 'gamers', naam: 'Gamers', kleur: '#1d4ed8' },
  { id: 'buurt', naam: 'Buurtapp', kleur: '#15803d' },
  { id: 'ouders', naam: 'Ouders van school', kleur: '#a16207' },
];

/* Verzonnen berichten in de verzonnen gemeente Lindedam. */
export const BERICHTEN = [
  { id: 'citroen', titel: 'Wondermiddel', tekst: 'ZO SIMPEL!! Drink elke ochtend citroenwater en je wordt NOOIT meer ziek. Artsen willen niet dat je dit weet. Deel voordat het verwijderd wordt!',
    waar: false, emotie: 0.85, bron: 'anoniem', afzender: 'Een account zonder naam en zonder foto', past: { ouders: 1.5, buurt: 1.3 }, waarom: "Geen afzender, schreeuwerige taal en 'deel voordat het verwijderd wordt'. Artsen en betrouwbare media zeggen niets van dit wondermiddel." },
  { id: 'sporthal', titel: 'Sporthallen dicht', tekst: 'Ik hoorde van iemand bij de gemeente dat ALLE sporthallen in Lindedam morgen dichtgaan. Geen trainingen meer!!',
    waar: false, emotie: 0.9, bron: 'onbekend', afzender: 'Een doorgestuurd bericht van "een vriend van een vriend"', past: { sport: 1.7, klas: 1.1 }, waarom: "'Ik hoorde van iemand' is geen bron. De gemeente zou dit zelf bekendmaken." },
  { id: 'game', titel: 'Gevaarlijke game', tekst: 'Pas op: de nieuwe game Blokkenrace wist je hele telefoon als je hem installeert. Mijn neef is alles kwijt.',
    waar: false, emotie: 0.75, bron: 'anoniem', afzender: 'Een account dat een week bestaat', past: { gamers: 1.7, klas: 1.2 }, waarom: "Een nieuw account en een verhaal over 'mijn neef' zijn geen bewijs. Kijk bij de makers van de game of bij nieuwsmedia." },
  { id: 'bieb', titel: 'Bibliotheek op zondag', tekst: 'Vanaf 1 maart is de bibliotheek van Lindedam ook op zondag open, van 12.00 tot 17.00 uur.',
    waar: true, emotie: 0.15, bron: 'betrouwbaar', afzender: 'De website van de gemeente Lindedam', past: { ouders: 1.1, buurt: 1.1 }, waarom: 'De gemeente is de afzender, en er staan een datum en tijden bij. Dat kun je nakijken.' },
  { id: 'slaap', titel: 'Beter slapen', tekst: 'Onderzoek van de universiteit: jongeren die hun telefoon buiten de slaapkamer leggen, slapen gemiddeld een halfuur langer.',
    waar: true, emotie: 0.4, bron: 'betrouwbaar', afzender: 'Een nieuwsredactie, met een link naar het onderzoek', past: { ouders: 1.5, klas: 1.0 }, waarom: 'Een nieuwsredactie met een link naar het onderzoek: je kunt zelf nakijken waar het vandaan komt.' },
  { id: 'brand', titel: 'Brand bij het station', tekst: 'Grote brand in een loods bij station Lindedam. Veel rook: houd ramen en deuren dicht in de wijk Noord.',
    waar: true, emotie: 0.8, bron: 'betrouwbaar', afzender: 'De veiligheidsregio (officieel account)', past: { buurt: 1.6, ouders: 1.3 }, waarom: 'Het officiële account van de veiligheidsregio. Dit is een betrouwbare waarschuwing.' },
  { id: 'wifi', titel: 'Hoofdpijn van wifi', tekst: 'Mijn buurvrouw krijgt hoofdpijn als ze bij de nieuwe wifi-paal op het plein staat!! De gemeente verzwijgt het. Zeg het voort!',
    waar: false, emotie: 0.8, bron: 'onbekend', afzender: 'Een buurtbewoner in de buurtapp, zonder bron', past: { buurt: 1.6, ouders: 1.3 },
    waarom: 'Eén verhaal van een buurvrouw is geen bewijs, en "de gemeente verzwijgt het" kun je niet controleren.' },
  { id: 'schoolvrij', titel: 'Vrijdag geen school', tekst: 'OFFICIEEL!!! Vrijdag zijn alle scholen in Lindedam dicht vanwege storm. Stuur door naar je hele klas!',
    waar: false, emotie: 0.85, bron: 'anoniem', afzender: 'Een screenshot van een website met een vreemde naam', past: { klas: 1.8, ouders: 1.2 },
    waarom: 'Een screenshot is makkelijk na te maken. Je school of de gemeente zou dit zelf melden.' },
  { id: 'munten', titel: 'Gratis munten', tekst: 'Klik hier en krijg 10.000 gratis munten in Blokkenrace! Alleen vandaag! Log in met je account.',
    waar: false, emotie: 0.7, bron: 'anoniem', afzender: 'Een account dat zich voordoet als de makers van de game', past: { gamers: 1.8, klas: 1.3 },
    waarom: 'Haast ("alleen vandaag") en de vraag om in te loggen zijn signalen van oplichting. De echte makers vragen dat niet zo.' },
  { id: 'wolf', titel: 'Wolf bij school', tekst: 'Wolf gezien op het schoolplein van basisschool De Linde!! Houd je kinderen binnen! (met foto)',
    waar: false, emotie: 0.95, bron: 'onbekend', afzender: 'Een doorgestuurd bericht met een foto van internet', past: { ouders: 1.7, buurt: 1.4 },
    waarom: 'De foto blijkt van een andere plek te komen. Zoek de foto op en kijk of de gemeente of politie iets meldt.' },
  { id: 'kantine', titel: 'Kantine moet dicht', tekst: 'Door een nieuwe wet moeten alle sportkantines in Nederland volgend jaar sluiten. Teken de petitie!',
    waar: false, emotie: 0.65, bron: 'onbekend', afzender: 'Een onbekende website met een petitie', past: { sport: 1.6, ouders: 1.1 },
    waarom: 'Er staat niet welke wet het is. Een nieuwe wet kun je opzoeken; betrouwbare media zouden erover schrijven.' },
  { id: 'snoep', titel: 'Snoep maakt slim', tekst: 'Wetenschappers ontdekken: suiker maakt je slimmer! Eet meer snoep voor je toets.',
    waar: false, emotie: 0.6, bron: 'anoniem', afzender: 'Een website vol advertenties, zonder namen van onderzoekers', past: { klas: 1.4, gamers: 1.2 },
    waarom: '"Wetenschappers" zonder namen of link naar een onderzoek is geen bron. De website verdient geld aan klikken.' },
  { id: 'zwembad', titel: 'Zwembad dicht', tekst: 'Zwembad De Golf is van 1 tot en met 14 juli dicht voor onderhoud. Daarna zijn de openingstijden weer zoals altijd.',
    waar: true, emotie: 0.3, bron: 'betrouwbaar', afzender: 'De website van de gemeente Lindedam', past: { sport: 1.4, ouders: 1.2 },
    waarom: 'De gemeente is de afzender en er staan precieze data bij.' },
  { id: 'weg', titel: 'Weg afgesloten', tekst: 'Vanaf maandag is de Stationsweg twee weken afgesloten voor auto\'s. Fietsers en voetgangers kunnen er wel langs.',
    waar: true, emotie: 0.25, bron: 'betrouwbaar', afzender: 'De gemeente Lindedam (officieel account)', past: { buurt: 1.4, ouders: 1.1 },
    waarom: 'Een officieel account van de gemeente, met een duidelijke plaats en tijd.' },
  { id: 'kampioen', titel: 'Kampioen!', tekst: 'Het eerste team is kampioen geworden! Zaterdag om 16.00 uur is er feest in de kantine.',
    waar: true, emotie: 0.7, bron: 'betrouwbaar', afzender: 'De sportclub (officieel account)', past: { sport: 1.8, klas: 1.1 },
    waarom: 'De sportclub meldt het zelf, en de uitslag kun je nakijken.' },
  { id: 'pakket', titel: 'Let op: nep-sms', tekst: 'Let op: oplichters sturen sms\'jes namens een pakketdienst. Klik niet op de link en verwijder het bericht.',
    waar: true, emotie: 0.6, bron: 'betrouwbaar', afzender: 'De politie (officieel account)', past: { ouders: 1.5, buurt: 1.3 },
    waarom: 'Het officiële account van de politie, en het advies is te controleren bij andere bronnen.' },
  { id: 'update', titel: 'Nieuwe update', tekst: 'De nieuwe update van Blokkenrace komt donderdag. Je voortgang blijft bewaard.',
    waar: true, emotie: 0.45, bron: 'betrouwbaar', afzender: 'De makers van Blokkenrace (officieel account met vinkje)', past: { gamers: 1.7, klas: 1.1 },
    waarom: 'Het officiële account van de makers. Het bericht vraagt je nergens op te klikken of in te loggen.' },
  { id: 'hitte', titel: 'Warme dag', tekst: 'Morgen wordt het 33 graden. Drink genoeg water en zoek in de middag de schaduw op.',
    waar: true, emotie: 0.5, bron: 'betrouwbaar', afzender: 'Het weerbericht van een nieuwsredactie', past: { ouders: 1.2, buurt: 1.2 },
    waarom: 'Een nieuwsredactie, en andere weerberichten zeggen hetzelfde.' },
];

/** Het netwerk: posities en verbindingen. Elke seed hetzelfde netwerk, zodat de speler kan vergelijken. */
export function maakNetwerk(seed = 'lindedam') {
  const r = rng('net:' + seed), per = N / GROEPEN.length, knopen = [];
  GROEPEN.forEach((g, gi) => {
    const hoek = -Math.PI / 2 + gi * 2 * Math.PI / GROEPEN.length, cx = 200 + 118 * Math.cos(hoek), cy = 192 + 118 * Math.sin(hoek);
    for (let i = 0; i < per; i++) {
      const a = r() * 2 * Math.PI, d = 50 * Math.sqrt(r());
      knopen.push({ i: knopen.length, g: gi, x: cx + d * Math.cos(a), y: cy + d * Math.sin(a), buren: new Set() });
    }
  });
  const verbind = (a, b) => { if (a !== b) { knopen[a].buren.add(b); knopen[b].buren.add(a); } };
  knopen.forEach(k => {
    const zelf = knopen.filter(x => x.g === k.g && x !== k);
    for (let j = 0; j < 3; j++) verbind(k.i, zelf[Math.floor(r() * zelf.length)].i);
    if (r() < 0.25) { const ander = knopen.filter(x => x.g !== k.g); verbind(k.i, ander[Math.floor(r() * ander.length)].i); }
  });
  return knopen.map(k => ({ ...k, buren: [...k.buren] }));
}

export const STANDAARD = { feed: 'tijd', label: false, lees: false, limiet: false };

/** Kans dat iemand uit groep gi het bericht deelt (voordat bronnen gecontroleerd worden). */
export function deelkans(b, gi, regels, ronde = 0) {
  let p = 0.13 * (0.35 + 1.3 * b.emotie) * (b.past[GROEPEN[gi].id] || 1);
  if (regels.feed === 'reacties') p *= 0.75 + 0.8 * b.emotie;
  if (regels.lees) p *= 0.85;
  if (regels.label && !b.waar && ronde >= 3) p *= 0.5;
  return Math.min(0.95, p);
}
/** Kans dat iemand de bron controleert. Een vraag om eerst te lezen maakt mensen kritischer. */
export const controleKans = regels => (regels.lees ? 0.45 : 0.22);

/**
 * Simuleer de verspreiding. Geeft per ronde wie het zag en wie het deelde.
 * status per knoop: 0 niet gezien, 1 gezien, 2 gedeeld, 3 gecontroleerd en niet gedeeld.
 */
export function simuleer(net, b, regels = STANDAARD, seed = 1) {
  const r = rng('sim:' + seed + ':' + b.id);
  const status = new Array(net.length).fill(0), rondes = [];
  const groep = Math.max(0, GROEPEN.findIndex(g => g.id === Object.entries(b.past).sort((x, y) => y[1] - x[1])[0][0]));
  const start = net.filter(k => k.g === groep).slice(0, 2).map(k => k.i);
  start.forEach(i => { status[i] = 2; });
  let nieuw = start.slice(), gedeeldTot = start.length;
  for (let ronde = 1; ronde <= RONDES && nieuw.length; ronde++) {
    const gezien = [];
    nieuw.forEach(i => {
      let buren = net[i].buren.filter(j => status[j] === 0);
      if (regels.limiet && buren.length > 5) buren = buren.sort(() => r() - 0.5).slice(0, 5);
      buren.forEach(j => { status[j] = 1; gezien.push(j); });
    });
    // Feed op meeste reacties: het platform laat een populair bericht ook zien aan mensen die de afzender niet volgen.
    if (regels.feed === 'reacties') {
      const extra = Math.floor(gedeeldTot * 0.25 * b.emotie);
      for (let e = 0; e < extra; e++) { const j = Math.floor(r() * net.length); if (status[j] === 0) { status[j] = 1; gezien.push(j); } }
    }
    const volgende = [];
    gezien.forEach(j => {
      if (r() >= deelkans(b, net[j].g, regels, ronde)) return;
      if (!b.waar && b.bron !== 'betrouwbaar' && r() < controleKans(regels)) { status[j] = 3; return; }
      status[j] = 2; volgende.push(j);
    });
    gedeeldTot += volgende.length;
    nieuw = volgende;
    rondes.push({ status: status.slice(), gezien: status.filter(s => s > 0).length, gedeeld: status.filter(s => s === 2).length, gecontroleerd: status.filter(s => s === 3).length });
  }
  if (!rondes.length) rondes.push({ status: status.slice(), gezien: start.length, gedeeld: start.length, gecontroleerd: 0 });
  return { rondes, eind: rondes.at(-1) };
}

/** Gemiddeld bereik (aantal mensen dat het bericht zag) over meerdere runs. */
export function gemiddeld(net, b, regels = STANDAARD, n = 40) {
  let z = 0, d = 0;
  for (let s = 1; s <= n; s++) { const e = simuleer(net, b, regels, s).eind; z += e.gezien; d += e.gedeeld; }
  return { gezien: z / n, gedeeld: d / n };
}

/* Broncontrole (voor Oefenen). */
export const AFZENDERS = [
  { t: 'De website van de gemeente', betr: true, waarom: 'Je weet wie het zegt, en de gemeente kun je erop aanspreken.' },
  { t: 'Een nieuwsredactie met namen van de journalisten', betr: true, waarom: 'Een redactie controleert berichten en zet fouten recht.' },
  { t: 'Een wetenschapper van een universiteit, met een link naar het onderzoek', betr: true, waarom: 'Je kunt het onderzoek zelf nakijken.' },
  { t: 'De officiële account van de politie', betr: true, waarom: 'Je weet wie het zegt, en het is hun vak.' },
  { t: 'Een account zonder naam en zonder foto', betr: false, waarom: 'Je weet niet wie erachter zit.' },
  { t: 'Een doorgestuurd bericht van "een vriend van een vriend"', betr: false, waarom: 'Niemand weet waar het vandaan komt.' },
  { t: 'Een account dat een week bestaat en alleen dit soort berichten deelt', betr: false, waarom: 'Een nieuw account met één onderwerp kan nep zijn.' },
  { t: 'Een website met een naam die lijkt op een bekende krant, maar net anders gespeld', betr: false, waarom: 'Nepsites doen zich voor als een echte krant.' },
];
export const SIGNALEN = [
  { t: 'Veel hoofdletters en uitroeptekens', sig: true },
  { t: '"Deel dit voordat het verwijderd wordt!"', sig: true },
  { t: '"Dit willen ze niet dat je weet"', sig: true },
  { t: 'Geen datum en geen afzender', sig: true },
  { t: 'Een foto die op een andere plek gemaakt blijkt te zijn', sig: true },
  { t: 'De naam van de journalist staat erbij', sig: false },
  { t: 'Er staat een link naar de oorspronkelijke bron', sig: false },
  { t: 'Andere nieuwsmedia melden hetzelfde', sig: false },
  { t: 'Er staat een datum bij', sig: false },
];
