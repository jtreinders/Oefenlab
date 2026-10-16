/* =====================================================================
   BOERENLAB – Boer in Groningen: rekenhart (zonder schermcode)
   Gemengd bedrijf op de klei: akkerbouw + melkvee.
   Bedragen in euro's, percelen van 5 hectare.
   ===================================================================== */
(function (root) {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r0 = v => Math.round(v);
const HA = 5;                                  // hectare per perceel

const SC = {
  id: 'groningen',
  naam: 'Boerenlab',
  ondertitel: 'Boer in Groningen',
  plaats: 'een wierdedorp op de klei in Noord-Groningen',
  familienaam: 'Huizinga',
  jaren: 25,
  startBank: 60000,
  startSchuld: 1100000,
  grondprijs: 75000,            // per hectare
  gebouwenWaarde: 800000,
  kredietlimiet: 150000,        // zo ver mag je rood staan
  rente: 0.045,
  aflossing: 0.03,              // deel van de schuld per jaar
  vasteKosten: 110000,          // machines, onderhoud, energie, verzekeringen, loonwerk
  prive: 48000,                 // huishoudgeld van het gezin
  loonFte: 52000,               // personeel per voltijdbaan
  percelen: 12, buurPercelen: 4,

  weer: {
    namen: ['normaal', 'droog voorjaar', 'natte herfst', 'hagel', 'extreem nat'],
    kort: ['normaal', 'droog', 'nat najaar', 'hagel', 'extreem nat'],
    kans: [0.46, 0.20, 0.16, 0.08, 0.10],
    kansLater: [0.37, 0.26, 0.18, 0.08, 0.11]
  },

  gewassen: {
    tarwe:   { naam: 'Wintertarwe',     soort: 'akker', t: 9,  prijs: 210, kosten: 950,  weer: [1, 0.86, 0.95, 0.7, 0.82], bodem: +0.01, werk: 0.004, rust: true,
               uitleg: 'Veilig gewas met een lage opbrengst. Als rustgewas goed voor de bodem en tegen ziektes in aardappelen.' },
    biet:    { naam: 'Suikerbieten',    soort: 'akker', t: 85, prijs: 42,  kosten: 1900, weer: [1, 0.8, 0.85, 0.85, 0.75], bodem: -0.03, werk: 0.008,
               uitleg: 'Je teelt op contract voor de coöperatie Suiker Unie. De prijs schommelt weinig.' },
    poot:    { naam: 'Pootaardappelen', soort: 'akker', t: 38, prijs: 290, kosten: 6800, weer: [1, 0.75, 0.8, 0.6, 0.55], bodem: -0.04, werk: 0.012, wissel: true,
               uitleg: 'Het paradepaardje van de Groninger klei. Veel geld als de prijs goed is, maar duur om te telen. Hooguit één keer in de drie jaar op hetzelfde perceel.' },
    ui:      { naam: 'Zaaiuien',        soort: 'akker', t: 60, prijs: 130, kosten: 3600, weer: [1, 0.7, 0.8, 0.7, 0.6],  bodem: -0.03, werk: 0.012, wissel: true,
               uitleg: 'Voor de export. De prijs kan verdubbelen of halveren. Niet twee jaar achter elkaar op hetzelfde perceel.' },
    gras:    { naam: 'Grasland',        soort: 'voer',  voer: 1.7, kosten: 500,  weer: [1, 0.75, 1, 0.95, 0.9], bodem: +0.04, werk: 0.003,
               uitleg: 'Voer voor de koeien: één hectare voedt ongeveer 1,7 koe. Goed voor de bodem en telt mee voor weidegang.' },
    mais:    { naam: 'Snijmaïs',        soort: 'voer',  voer: 2.6, kosten: 1100, weer: [1, 0.8, 0.9, 0.75, 0.7], bodem: -0.04, werk: 0.004,
               uitleg: 'Veel voer per hectare (2,6 koe), maar de bodem gaat erop achteruit.' },
    bloem:   { naam: 'Bloemrand',       soort: 'natuur', subsidie: 1800, kosten: 300, weer: [1, 1, 1, 1, 1], bodem: +0.05, werk: 0.001,
               uitleg: 'Bloemen voor bijen en vlinders. Je krijgt subsidie (€1.800 per hectare) en natuurpunten voor de eco-regeling.' }
  },

  koe: { melk: 9500, prijs: 0.46, krachtvoer: 0.09, kosten: 350, mest: 26, nh3: 10, nh3Vloer: 6, koop: 1800, verkoop: 1300, voerTekort: 1000, voerOver: 400 },
  startKoeien: 65, stalPlaatsen: 75,

  investeringen: {
    robot:      { naam: 'Melkrobots',               prijs: 250000, uitleg: 'Twee robots melken de koeien. Halveert het werk aan de koeien en geeft 5% meer melk.' },
    vloer:      { naam: 'Emissiearme stalvloer',    prijs: 130000, uitleg: 'Mest en urine worden snel gescheiden. De stal stoot 40% minder ammoniak (stikstof) uit.' },
    stal:       { naam: 'Stal uitbreiden',          prijs: 550000, uitleg: 'Plek voor 40 extra koeien. Je hebt wel een vergunning nodig, en die krijg je niet altijd.' },
    vergister:  { naam: 'Mestvergister',            prijs: 320000, uitleg: 'Maakt biogas van mest. Levert stroom op en de helft minder mest om af te voeren.' },
    zon:        { naam: 'Zonnepanelen op het dak',  prijs: 70000,  uitleg: 'Eigen stroom: elk jaar ongeveer €9.000 voordeel. Hoge energieprijzen raken je minder.' },
    beregening: { naam: 'Beregening',               prijs: 90000,  uitleg: 'Pomp en haspels om te beregenen. Een droog voorjaar kost veel minder oogst.' },
    drainage:   { naam: 'Drainage',                 prijs: 60000,  uitleg: 'Buizen onder de grond voeren water af. Een natte herfst richt minder schade aan.' },
    precisie:   { naam: 'Precisielandbouw (GPS)',   prijs: 80000,  uitleg: 'Trekker met GPS en sensoren: 15% minder kosten voor mest en middelen, minder ziekte, extra natuurpunten.' },
    loods:      { naam: 'Bewaarloods met koeling',  prijs: 220000, uitleg: 'Aardappelen en uien bewaren en later verkopen. Je krijgt gemiddeld 12% meer en zakt minder diep bij lage prijzen.' }
  },
  perJaar: {
    verzekering: { naam: 'Brede weersverzekering', perHa: 50, uitleg: 'Dit jaar verzekerd: bij weerschade op je akkers krijg je 60% van het verlies terug.' },
    contract:    { naam: 'Contract pootaardappelen', uitleg: 'Vaste prijs van €280 per ton, wat de markt ook doet.' }
  },

  /* regels die tijdens het spel kunnen komen */
  regels: {
    derogatie:  { titel: 'Derogatie stopt',          kort: 'minder mest op eigen land',
                  aankondiging: 'De EU stopt met de uitzondering (derogatie) waardoor Nederlandse boeren extra mest op grasland mochten uitrijden.',
                  effect: 'Je mag minder mest op je eigen land kwijt, en mest afvoeren wordt duurder.' },
    stikstof:   { titel: 'Stikstofnorm bij natuur',  kort: 'max. 600 kg ammoniak per jaar',
                  aankondiging: 'Je bedrijf ligt dicht bij het Lauwersmeer, een beschermd Natura 2000-gebied. De provincie gaat de uitstoot van ammoniak (stikstof) begrenzen.',
                  effect: 'Je mag nog maar 600 kg ammoniak per jaar uitstoten. Zit je erboven, dan krijg je elk jaar een boete van €40.000.' },
    vergunning: { titel: 'Vergunningstop',           kort: 'geen nieuwe stallen',
                  aankondiging: 'Omdat de natuur al te veel stikstof krijgt, geeft de provincie voorlopig geen vergunningen meer voor grotere stallen.',
                  effect: 'Je kunt je stal niet uitbreiden zolang deze regel geldt (6 jaar).' },
    buffer:     { titel: 'Bufferstroken',            kort: 'stroken langs sloten',
                  aankondiging: 'Om het slootwater schoner te maken, mag je straks een strook langs elke sloot niet meer bemesten of bespuiten.',
                  effect: 'Je akkers leveren 3% minder op. Je krijgt wel natuurpunten.' },
    middelen:   { titel: 'Middel tegen phytophthora verboden', kort: 'meer kans op aardappelziekte',
                  aankondiging: 'Een veelgebruikt middel tegen de aardappelziekte phytophthora wordt verboden, omdat het schadelijk is voor waterleven.',
                  effect: 'Aardappelen en uien geven 8% minder en lopen meer risico in natte jaren, tenzij je precisielandbouw hebt.' },
    glb:        { titel: 'Nieuw EU-landbouwbeleid',  kort: 'minder basispremie, meer voor groen',
                  aankondiging: 'Brussel verandert de landbouwsubsidie (GLB). De vaste premie per hectare gaat omlaag, groene maatregelen leveren meer op.',
                  effect: 'Basispremie €120 per hectare in plaats van €180. De eco-regeling betaalt anderhalf keer zoveel.' },
    kunstmest:  { titel: 'Lagere kunstmestnorm',     kort: 'minder kunstmest',
                  aankondiging: 'Om het grondwater te beschermen mag je straks minder kunstmest gebruiken.',
                  effect: 'Je akkers geven 4% minder, tenzij je een mestvergister hebt (digestaat vervangt kunstmest).' }
  }
};

/* ---------- gebeurtenissen ---------- */
const AUTO = [
  { id: 'rustig', gewicht: 4, titel: 'Een rustig jaar', tekst: 'Er gebeurde niets bijzonders. Gewoon hard werken.' },
  { id: 'aardappelhoog', gewicht: 1.1, titel: 'Aardappelprijs schiet omhoog', tekst: 'In heel Europa was de oogst slecht. Pootaardappelen zijn dit jaar veel geld waard.', poot: 1.8 },
  { id: 'aardappellaag', gewicht: 1.1, titel: 'Aardappelprijs stort in', tekst: 'Overal in Europa was de oogst groot. Er zijn te veel aardappelen en de prijs is heel laag.', poot: 0.45 },
  { id: 'uienexport', gewicht: 0.8, titel: 'Handelsconflict', tekst: 'Een groot exportland in Afrika sluit de grens voor Nederlandse uien. De uienprijs zakt ver weg.', ui: 0.4 },
  { id: 'melkhoog', gewicht: 1, titel: 'Goede melkprijs', tekst: 'China en het Midden-Oosten kopen veel melkpoeder. De zuivelfabriek betaalt meer voor je melk.', melk: 0.08 },
  { id: 'melklaag', gewicht: 1, titel: 'Melkprijs zakt', tekst: 'Er wordt wereldwijd te veel melk gemaakt. De melkprijs gaat flink omlaag.', melk: -0.10 },
  { id: 'phytophthora', gewicht: 1.2, weerMin: 2, titel: 'Phytophthora', tekst: 'Het was vochtig en warm: de aardappelziekte phytophthora sloeg toe. Aardappelvelden werden bruin.', ziek: 0.6 },
  { id: 'blauwtong', gewicht: 0.8, titel: 'Blauwtong', tekst: 'Knutten (kleine muggen) verspreiden het blauwtongvirus. Koeien geven minder melk en een paar gaan dood.', blauwtong: true },
  { id: 'beving', gewicht: 0.8, titel: 'Aardbevingsschade', tekst: 'Door een aardbeving door de gaswinning zitten er scheuren in je schuur. Je moet de reparatie (€45.000) voorschieten. Over twee jaar krijg je het vergoed.', beving: 45000 },
  { id: 'energie', gewicht: 0.8, titel: 'Energie wordt duur', tekst: 'De prijs van stroom en diesel stijgt hard. Dat kost je dit jaar €25.000 extra.', energie: 25000 },
  { id: 'rente', gewicht: 0.6, titel: 'Rente stijgt', tekst: 'De Europese Centrale Bank verhoogt de rente. Je betaalt de komende 3 jaar 1,5% meer rente over je lening.', rente: true },
  { id: 'kabinet', gewicht: 0, titel: 'Nieuw kabinet', tekst: '', kabinet: true }
];
const KEUZES = [
  { id: 'zonnepark', titel: 'Een zonnepark op je land?', tekst: 'Een energiebedrijf wil op 2 percelen (10 hectare) een zonnepark bouwen. Je krijgt 25 jaar lang €24.000 per jaar, maar op dat land kun je dan niets meer verbouwen.',
    ja: 'Verhuren', nee: 'Niet doen', kan: s => !s.vlag.zonnepark && s.jaar <= 15 },
  { id: 'buurman', titel: 'De buurman stopt', tekst: 'Je buurman heeft geen opvolger en verkoopt 2 percelen (10 hectare) voor €800.000. Grond komt bijna nooit te koop. Je moet er wel voor lenen bij de bank.',
    ja: 'Kopen (€800.000)', nee: 'Niet kopen', kan: s => s.buurVrij > 0 && solvabel(s, 800000) },
  { id: 'bio', titel: 'Overstappen op biologisch?', tekst: 'Je kunt biologisch gaan boeren: geen kunstmest en geen chemische middelen. De eerste 2 jaar krijg je minder oogst voor gewone prijzen. Daarna verdien je veel meer per kilo, maar de oogst blijft lager.',
    ja: 'Overstappen', nee: 'Gangbaar blijven', kan: s => !s.bezit.bio },
  { id: 'uitkoop', titel: 'Uitkoopregeling', tekst: 'Omdat je bedrijf veel stikstof uitstoot vlak bij een natuurgebied, biedt de overheid aan je bedrijf op te kopen. Je krijgt de waarde van je bedrijf plus 20% extra. Dan stopt het spel.',
    ja: 'Aannemen en stoppen', nee: 'Doorgaan', kan: s => (s.regel.stikstof && s.regel.stikstof.status !== 'weg') && uitstoot(s) > 600 },
  { id: 'camping', titel: 'Een minicamping', tekst: 'Ina wil een minicamping met 15 plekken in de boomgaard beginnen. Dat levert zo\'n €18.000 per jaar op, maar kost haar wel tijd.',
    ja: 'Beginnen (€20.000)', nee: 'Niet doen', kan: s => !s.bezit.camping && s.bank > 20000 },
  { id: 'nz', titel: 'Een jaar naar Nieuw-Zeeland', tekst: '{naam} wil een jaar werken op een grote melkveeboerderij in Nieuw-Zeeland. Leerzaam, maar dit jaar mis je een paar handen.',
    ja: 'Laten gaan', nee: 'Liever niet', kan: s => !!kind(s, 18, 26) },
  { id: 'windmolen', titel: 'Een windmolen', tekst: 'Een windbedrijf wil een grote windmolen op je land zetten. Je krijgt 15 jaar lang €35.000 per jaar. Een deel van het dorp is fel tegen.',
    ja: 'Akkoord', nee: 'Weigeren', kan: s => !s.vlag.windmolen && s.jaar <= 18 },
  { id: 'weidegang', titel: 'Weidegangpremie', tekst: 'De zuivelfabriek betaalt extra (1,5 cent per liter) als je koeien minstens 120 dagen per jaar buiten lopen. Daar heb je wel genoeg grasland voor nodig (1 hectare per 4 koeien).',
    ja: 'Meedoen', nee: 'Niet meedoen', kan: s => !s.bezit.weidegang },
  { id: 'has', titel: 'Studeren aan de HAS', tekst: '{naam} wil een hbo-opleiding landbouw gaan doen. Dat kost €8.000 per jaar, maar daarna weet je kind veel meer van modern boeren.',
    ja: 'Goed idee', nee: 'Liever niet', kan: s => !!kind(s, 17, 22, true) }
];
function kind(s, min, max, school) {
  return s.familie.find(p => p.kind && p.leeftijd >= min && p.leeftijd <= max && (!school || p.taak === 'school'));
}

/* ---------- hulpfuncties ---------- */
function toeval(s) {
  let a = (s.rs = (s.rs + 0x6D2B79F5) | 0);
  a = Math.imul(a ^ (a >>> 15), a | 1);
  a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
  return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
}
function hectares(s) { return s.velden.filter(v => v.eigen).length * HA; }
function bezitWaarde(s) {
  return hectares(s) * SC.grondprijs + SC.gebouwenWaarde +
    Object.keys(s.bezit).filter(k => SC.investeringen[k]).reduce((t, k) => t + SC.investeringen[k].prijs * 0.6, 0) +
    s.koeien * SC.koe.verkoop;
}
function solvabel(s, extra) { return (s.schuld + (extra || 0)) / bezitWaarde(s) < 0.6; }
function stal(s) { return SC.stalPlaatsen + (s.bezit.stal ? 40 : 0); }
function uitstoot(s) { return r0(s.koeien * (s.bezit.vloer ? SC.koe.nh3Vloer : SC.koe.nh3) * (s.bezit.bio ? 0.9 : 1)); }
function regelActief(s, id) { const r = s.regel[id]; return !!(r && r.status === 'actief'); }
function renteNu(s) { return SC.rente + (s.renteExtra > 0 ? 0.015 : 0); }

/* ---------- nieuw spel ---------- */
function nieuwSpel(seed) {
  seed = seed || (Date.now() % 2147483647);
  const s = {
    v: 1, scenario: 'groningen', seed, rs: seed | 0, jaar: 1, klaar: false, einde: null,
    bank: SC.startBank, schuld: SC.startSchuld, koeien: SC.startKoeien,
    velden: [], bezit: {}, ditJaar: { personeel: 0 }, vlag: {}, keuzeGehad: {},
    familie: [
      { id: 0, naam: 'Henk',  m: true,  leeftijd: 52, taak: 'boer',   opleiding: 3, motivatie: 80 },
      { id: 1, naam: 'Ina',   m: false, leeftijd: 50, taak: 'boer',   opleiding: 4, motivatie: 70, deeltijd: 0.6 },
      { id: 2, naam: 'Ruben', m: true,  leeftijd: 19, taak: 'school', opleiding: 2, motivatie: 60, kind: true },
      { id: 3, naam: 'Lotte', m: false, leeftijd: 16, taak: 'school', opleiding: 0, motivatie: 45, kind: true }
    ],
    buurVrij: 2, regel: {}, regelPlan: [], prijzen: { poot: SC.gewassen.poot.prijs, ui: SC.gewassen.ui.prijs, melk: SC.koe.prijs },
    renteExtra: 0, terugTegoed: [], geschiedenis: [], keuze: null, weer: null, verwachting: null,
    lening: 0
  };
  /* 12 eigen percelen (vruchtwisseling al bezig) en 4 van de buurman */
  const start = ['gras', 'gras', 'poot', 'tarwe', 'gras', 'gras', 'mais', 'biet', 'poot', 'gras', 'tarwe', 'ui'];
  for (let i = 0; i < SC.percelen + SC.buurPercelen; i++) {
    const eigen = i < SC.percelen;
    s.velden.push({ eigen, gewas: null, vorig: eigen ? [start[i]] : [], bodem: eigen ? 0.62 + ((i * 37) % 13) / 100 : 0.55, zon: false });
  }
  /* regels inplannen: stikstof en derogatie altijd, plus 3 andere */
  const rest = ['vergunning', 'buffer', 'middelen', 'glb', 'kunstmest'];
  const extra = [];
  while (extra.length < 3) { const r = rest[Math.floor(toeval(s) * rest.length)]; if (!extra.includes(r)) extra.push(r); }
  const lijst = ['derogatie', 'stikstof'].concat(extra);
  for (let i = lijst.length - 1; i > 0; i--) { const j = Math.floor(toeval(s) * (i + 1)); [lijst[i], lijst[j]] = [lijst[j], lijst[i]]; }
  if (lijst.indexOf('derogatie') > 1) { lijst.splice(lijst.indexOf('derogatie'), 1); lijst.unshift('derogatie'); }
  let jaar = 2;
  for (const id of lijst) {
    s.regelPlan.push({ id, aankondiging: jaar, ingang: jaar + (id === 'vergunning' ? 0 : 2 + Math.floor(toeval(s) * 2)) });
    jaar += 3 + Math.floor(toeval(s) * 3);
  }
  startJaar(s, true);
  return s;
}

/* ---------- begin van het jaar ---------- */
function startJaar(s, eerste) {
  const kans = s.jaar > 10 ? SC.weer.kansLater : SC.weer.kans;
  let r = toeval(s), w = 0;
  for (let i = 0; i < kans.length; i++) { if (r < kans[i]) { w = i; break; } r -= kans[i]; w = i; }
  s.weer = w;
  s.verwachting = toeval(s) < 0.6 ? w : Math.floor(toeval(s) * 5);
  if (!eerste) {
    s.prijzen.poot = clamp(SC.gewassen.poot.prijs * Math.exp((toeval(s) - 0.5) * 0.9), 120, 600);
    s.prijzen.ui = clamp(SC.gewassen.ui.prijs * Math.exp((toeval(s) - 0.5) * 1.1), 40, 320);
    s.prijzen.melk = clamp(s.prijzen.melk + (toeval(s) - 0.5) * 0.08 + (SC.koe.prijs - s.prijzen.melk) * 0.3, 0.34, 0.60);
  }
  /* regels: aankondigen en laten ingaan */
  s.nieuws = [];
  for (const p of s.regelPlan) {
    const r = s.regel[p.id];
    if (r && r.status === 'weg') continue;
    if (s.jaar === p.aankondiging && !r) { s.regel[p.id] = { status: p.ingang <= s.jaar ? 'actief' : 'aangekondigd', ingang: p.ingang }; s.nieuws.push({ id: p.id, soort: p.ingang <= s.jaar ? 'nu' : 'komt' }); }
    else if (r && r.status === 'aangekondigd' && s.jaar >= r.ingang) { r.status = 'actief'; s.nieuws.push({ id: p.id, soort: 'nu' }); }
  }
  if (regelActief(s, 'vergunning') && s.jaar >= s.regel.vergunning.ingang + 6) { s.regel.vergunning.status = 'weg'; s.nieuws.push({ id: 'vergunning', soort: 'weg' }); }
  /* keuze */
  s.keuze = null;
  if (!eerste && toeval(s) < 0.55) {
    const opties = KEUZES.filter(k => k.kan(s) && !(s.keuzeGehad[k.id] && s.jaar - s.keuzeGehad[k.id] < 6));
    /* uitkoop komt vaker als je boven de norm zit */
    const uk = opties.find(k => k.id === 'uitkoop');
    const k = uk && toeval(s) < 0.4 ? uk : opties[Math.floor(toeval(s) * opties.length)];
    if (k) {
      const p = k.id === 'nz' ? kind(s, 18, 26) : k.id === 'has' ? kind(s, 17, 22, true) : null;
      s.keuze = { id: k.id, persoon: p ? p.id : null };
    }
  }
}

/* ---------- werk ---------- */
const TAKEN = { boer: 'Op de boerderij', school: 'School / studie', buiten: 'Baan buiten de deur', weg: 'Buitenland', rust: 'Met pensioen', camping: 'Boerderij + camping' };
function fte(p, s) {
  if (p.weg) return 0;
  let f = 0;
  if (p.taak === 'boer') f = p.leeftijd >= 67 ? 0.4 : p.leeftijd >= 18 ? (p.deeltijd || 1) : 0.4;
  else if (p.taak === 'school') f = p.leeftijd >= 18 ? 0.3 : 0.15;
  if (p.id === 1 && s.bezit.camping && p.taak === 'boer') f -= 0.3;
  return Math.max(0, f);
}
function werkNodig(s) {
  let n = s.koeien / (s.bezit.robot ? 110 : 55);
  if (s.bezit.weidegang) n += 0.1;
  for (const v of s.velden) if (v.eigen && v.gewas && SC.gewassen[v.gewas]) n += SC.gewassen[v.gewas].werk * HA;
  return Math.round(n * 100) / 100;
}
function werkFamilie(s) { return Math.round(s.familie.reduce((t, p) => t + fte(p, s), 0) * 100) / 100; }
function werkdruk(s) { const n = werkNodig(s), h = werkFamilie(s) + s.ditJaar.personeel; return h > 0 ? n / h : 9; }

/* ---------- voer, mest, natuur ---------- */
function voer(s, factorPer) {
  let v = 0;
  s.velden.forEach((x, i) => { if (x.eigen && x.gewas && SC.gewassen[x.gewas].soort === 'voer') v += SC.gewassen[x.gewas].voer * HA * (factorPer ? factorPer[i] : 1); });
  return v;
}
function graslandHa(s) { return s.velden.filter(v => v.eigen && v.gewas === 'gras').length * HA; }
function mestRuimte(s) {
  const gras = graslandHa(s), bouw = hectares(s) - gras - s.velden.filter(v => v.zon).length * HA;
  const derog = !regelActief(s, 'derogatie');
  return r0(gras * (derog ? 42 : 30) + bouw * 24);
}
function mestProductie(s) { return r0(s.koeien * SC.koe.mest * (s.bezit.vergister ? 0.5 : 1)); }
function mestPrijs(s) { return regelActief(s, 'derogatie') ? 26 : 18; }
function natuurPunten(s) {
  const ha = hectares(s) || 1;
  let p = 0;
  p += s.velden.filter(v => v.eigen && v.gewas === 'bloem').length * HA / ha * 120;
  p += graslandHa(s) / ha * 30;
  p += s.velden.filter(v => v.eigen && v.gewas === 'tarwe').length * HA / ha * 25;
  if (s.bezit.precisie) p += 12;
  if (s.bezit.bio) p += 30;
  if (regelActief(s, 'buffer')) p += 10;
  return r0(clamp(p, 0, 100));
}
function ecoNiveau(p) { return p >= 55 ? 'goud' : p >= 35 ? 'zilver' : p >= 15 ? 'brons' : 'geen'; }
const ECO_PER_HA = { geen: 0, brons: 60, zilver: 100, goud: 150 };

/* ---------- het jaar uitrekenen ---------- */
function oogstJaar(s) {
  const W = s.weer;
  const R = { jaar: s.jaar, weer: W, velden: [], gewassen: {}, geld: [], meldingen: [], gebeurtenis: null, regels: [] };

  /* gebeurtenis */
  const pending = Object.entries(s.regel).filter(([k, r]) => r.status === 'aangekondigd');
  let ev;
  const kan = AUTO.filter(e => (e.gewicht > 0 || (e.kabinet && pending.length)) && (e.weerMin == null || (W >= e.weerMin && W !== 3)));
  const gw = e => e.kabinet ? 0.9 : e.gewicht;
  const tot = kan.reduce((t, e) => t + gw(e), 0);
  let r = toeval(s) * tot; ev = kan[0];
  for (const e of kan) { if (r < gw(e)) { ev = e; break; } r -= gw(e); }
  R.gebeurtenis = { id: ev.id, titel: ev.titel, tekst: ev.tekst };
  if (ev.kabinet) {
    const [id, reg] = pending[Math.floor(toeval(s) * pending.length)];
    if (toeval(s) < 0.5) { reg.status = 'weg'; R.gebeurtenis.tekst = `Er is een nieuw kabinet. Het schrapt de geplande regel "${SC.regels[id].titel}". Wie zich er al op had voorbereid, heeft er nu weinig aan.`; }
    else { reg.ingang += 3; R.gebeurtenis.tekst = `Er is een nieuw kabinet. De regel "${SC.regels[id].titel}" gaat 3 jaar later in (jaar ${reg.ingang}). Boeren weten nog steeds niet goed waar ze aan toe zijn.`; }
  }
  if (ev.rente) s.renteExtra = 3;

  /* werkdruk */
  const nodig = werkNodig(s), fam = werkFamilie(s), pers = s.ditJaar.personeel || 0;
  const druk = nodig / Math.max(0.1, fam + pers);
  const overwerk = Math.max(0, druk - 1);
  const werkF = 1 - Math.min(0.35, overwerk * 0.6);
  R.werk = { nodig, familie: fam, personeel: pers, druk, factor: werkF };

  /* akkers */
  const bonusBodem = v => 0.75 + 0.25 * v.bodem;
  const weerFactor = [];
  let akkerOpbrengst = 0, akkerKosten = 0, weerVerlies = 0, subsidieBloem = 0;
  const bio = s.bezit.bio, bioOvergang = bio && s.jaar - s.bezit.bio < 2;
  const pootPrijsMarkt = s.prijzen.poot * (ev.poot || 1);
  let pootPrijs = s.ditJaar.contract ? 280 : pootPrijsMarkt;
  let uiPrijs = s.prijzen.ui * (ev.ui || 1);
  if (s.bezit.loods) { if (!s.ditJaar.contract) pootPrijs = Math.max(pootPrijs * 1.12, SC.gewassen.poot.prijs * 0.7); uiPrijs = Math.max(uiPrijs * 1.12, SC.gewassen.ui.prijs * 0.6); }
  const prijsBio = bio && !bioOvergang ? 1.6 : 1;
  R.prijzen = { poot: pootPrijs, pootMarkt: pootPrijsMarkt, ui: uiPrijs, tarwe: SC.gewassen.tarwe.prijs, biet: SC.gewassen.biet.prijs, melk: s.prijzen.melk + (ev.melk || 0) };

  s.velden.forEach((v, i) => {
    weerFactor[i] = 1;
    if (!v.eigen || !v.gewas || v.zon) { R.velden.push({ i, gewas: v.zon ? 'zon' : null }); return; }
    const g = SC.gewassen[v.gewas];
    let wf = g.weer[W];
    if (W === 1 && s.bezit.beregening) wf = 1 - (1 - wf) * 0.4;
    if ((W === 2 || W === 4) && s.bezit.drainage) wf = 1 - (1 - wf) * 0.5;
    weerFactor[i] = wf;
    let f = wf * bonusBodem(v) * werkF;
    let ziek = false;
    if (g.wissel) {
      const terug = v.gewas === 'poot' ? 2 : 1;
      if (v.vorig.slice(-terug).includes(v.gewas) || (v.gewas === 'poot' && v.vorig.slice(-2).includes('poot'))) { f *= 0.7; ziek = true; }
    }
    if (ev.ziek && v.gewas === 'poot') f *= s.bezit.precisie ? (1 + ev.ziek) / 2 : ev.ziek;
    if (regelActief(s, 'middelen') && g.wissel && !s.bezit.precisie) f *= 0.92;
    if (g.soort === 'akker') {
      if (regelActief(s, 'buffer')) f *= 0.97;
      if (regelActief(s, 'kunstmest') && !s.bezit.vergister && !bio) f *= 0.96;
      if (bio) f *= 0.8;
    }
    f *= 0.92 + toeval(s) * 0.16;
    const kostenMul = (s.bezit.precisie ? 0.85 : 1) * (bio ? 0.75 : 1);
    const kosten = g.kosten * HA * kostenMul;
    akkerKosten += kosten;
    const rec = { i, gewas: v.gewas, ziek, factor: f };
    if (g.soort === 'akker') {
      const ton = g.t * HA * f;
      const prijs = (v.gewas === 'poot' ? pootPrijs : v.gewas === 'ui' ? uiPrijs : g.prijs * (0.92 + toeval(s) * 0.16)) * prijsBio;
      const euro = ton * prijs;
      rec.ton = r0(ton); rec.euro = r0(euro);
      akkerOpbrengst += euro;
      weerVerlies += g.t * HA * (1 - wf) * bonusBodem(v) * prijs;
      const t = R.gewassen[v.gewas] || (R.gewassen[v.gewas] = { percelen: 0, ton: 0, euro: 0, kosten: 0 });
      t.percelen++; t.ton += ton; t.euro += euro; t.kosten += kosten;
    } else if (g.soort === 'natuur') {
      const sub = (g.subsidie) * HA; subsidieBloem += sub;
      const t = R.gewassen[v.gewas] || (R.gewassen[v.gewas] = { percelen: 0, ton: 0, euro: 0, kosten: 0 });
      t.percelen++; t.euro += sub; t.kosten += kosten;
    } else {
      const t = R.gewassen[v.gewas] || (R.gewassen[v.gewas] = { percelen: 0, ton: 0, euro: 0, kosten: 0, voer: 0 });
      t.percelen++; t.kosten += kosten; t.voer = (t.voer || 0) + g.voer * HA * f;
      weerFactor[i] = f;
    }
    R.velden.push(rec);
  });
  for (const k in R.gewassen) { const t = R.gewassen[k]; t.ton = r0(t.ton); t.euro = r0(t.euro); t.kosten = r0(t.kosten); if (t.voer != null) t.voer = r0(t.voer); }
  R.geld.push(['Verkoop akkerbouw', r0(akkerOpbrengst)]);
  if (subsidieBloem) R.geld.push(['Subsidie bloemranden', r0(subsidieBloem)]);
  R.geld.push(['Zaad, pootgoed, mest en middelen', -r0(akkerKosten)]);
  if (s.ditJaar.verzekering) {
    const akkerHa = s.velden.filter(v => v.eigen && v.gewas && SC.gewassen[v.gewas].soort === 'akker').length * HA;
    R.geld.push(['Premie weersverzekering', -r0(akkerHa * SC.perJaar.verzekering.perHa)]);
    if (weerVerlies > 5000) R.geld.push(['Uitkering weersverzekering', r0(weerVerlies * 0.6)]);
  }

  /* koeien */
  const K = SC.koe;
  const begin = s.koeien;
  let dood = 0;
  if (ev.blauwtong) dood = Math.round(s.koeien * 0.03);
  s.koeien -= dood;
  const melkPerKoe = K.melk * (s.bezit.robot ? 1.05 : 1) * (ev.blauwtong ? 0.92 : 1) * werkF * (bio ? 0.85 : 1);
  const melkKg = s.koeien * melkPerKoe;
  const melkPrijs = R.prijzen.melk + (bio && !bioOvergang ? 0.10 : 0) + (s.bezit.weidegang ? 0.015 : 0);
  R.koeien = { begin, dood, eind: s.koeien, melk: r0(melkKg), prijs: melkPrijs };
  R.geld.push(['Melk (' + Math.round(melkKg / 1000).toLocaleString('nl-NL') + ' ton à €' + melkPrijs.toFixed(2).replace('.', ',') + ')', r0(melkKg * melkPrijs)]);
  R.geld.push(['Krachtvoer', -r0(melkKg * K.krachtvoer)]);
  R.geld.push(['Veearts, inseminatie, jongvee', -r0(s.koeien * K.kosten)]);
  const voerProd = voer(s, weerFactor);
  const voerBalans = voerProd - s.koeien;
  R.voer = { productie: r0(voerProd), nodig: s.koeien };
  if (voerBalans < 0) R.geld.push(['Voer bijkopen (tekort voor ' + r0(-voerBalans) + ' koeien)', -r0(-voerBalans * K.voerTekort)]);
  else if (voerBalans > 2) R.geld.push(['Voer verkocht (over)', r0(voerBalans * K.voerOver)]);
  if (s.bezit.weidegang && graslandHa(s) < s.koeien / 4) { R.meldingen.push('Je had te weinig grasland voor weidegang. Dit jaar geen weidegangpremie.'); R.geld.splice(R.geld.findIndex(g => g[0].startsWith('Melk')), 1, ['Melk (' + Math.round(melkKg / 1000).toLocaleString('nl-NL') + ' ton à €' + (melkPrijs - 0.015).toFixed(2).replace('.', ',') + ')', r0(melkKg * (melkPrijs - 0.015))]); }

  /* mest en stikstof */
  const mestP = mestProductie(s), mestR = mestRuimte(s);
  R.mest = { productie: mestP, ruimte: mestR, prijs: mestPrijs(s) };
  if (mestP > mestR) R.geld.push(['Mest afvoeren (' + (mestP - mestR).toLocaleString('nl-NL') + ' m³)', -r0((mestP - mestR) * mestPrijs(s))]);
  const nh3 = uitstoot(s);
  R.stikstof = { uitstoot: nh3, norm: regelActief(s, 'stikstof') ? 600 : null };
  if (regelActief(s, 'stikstof') && nh3 > 600) R.geld.push(['Boete stikstof (te veel ammoniak)', -40000]);

  /* subsidie */
  const ha = hectares(s);
  const glbNieuw = regelActief(s, 'glb');
  const nat = natuurPunten(s), niveau = ecoNiveau(nat);
  R.natuur = { punten: nat, niveau };
  R.geld.push(['EU-subsidie: basispremie', r0(ha * (glbNieuw ? 120 : 180))]);
  if (ECO_PER_HA[niveau]) R.geld.push(['EU-subsidie: eco-regeling ' + niveau, r0(ha * ECO_PER_HA[niveau] * (glbNieuw ? 1.5 : 1))]);

  /* overige inkomsten */
  if (s.bezit.vergister) R.geld.push(['Stroom uit de mestvergister', 30000]);
  if (s.bezit.zon) R.geld.push(['Zonnepanelen (eigen stroom)', 9000]);
  if (s.vlag.zonnepark) R.geld.push(['Huur zonnepark', 24000]);
  if (s.vlag.windmolen && s.jaar - s.vlag.windmolen < 15) R.geld.push(['Huur windmolen', 35000]);
  if (s.bezit.camping) R.geld.push(['Minicamping', r0(14000 + toeval(s) * 8000)]);
  for (const t of s.terugTegoed.filter(t => t.jaar === s.jaar)) R.geld.push(['Vergoeding aardbevingsschade', t.bedrag]);
  s.terugTegoed = s.terugTegoed.filter(t => t.jaar !== s.jaar);
  for (const p of s.familie) {
    if (p.taak === 'buiten') R.geld.push([p.naam + ': baan buiten de deur', p.kind ? 10000 : 32000]);
    if (p.taak === 'school' && p.has) R.geld.push(['Collegegeld HAS (' + p.naam + ')', -8000]);
  }

  /* vaste lasten */
  R.geld.push(['Machines, onderhoud, energie, loonwerk', -SC.vasteKosten]);
  if (ev.energie) R.geld.push(['Extra energiekosten', -(s.bezit.zon ? ev.energie / 2 : ev.energie)]);
  if (ev.beving) { R.geld.push(['Reparatie schuur (voorgeschoten)', -ev.beving]); s.terugTegoed.push({ jaar: s.jaar + 2, bedrag: ev.beving }); }
  if (pers) R.geld.push(['Personeel (' + String(pers).replace('.', ',') + ' fte)', -r0(pers * SC.loonFte)]);
  const rt = renteNu(s);
  R.geld.push(['Rente bank (' + (rt * 100).toFixed(1).replace('.', ',') + '%)', -r0(s.schuld * rt)]);
  const afl = r0(s.schuld * SC.aflossing);
  R.geld.push(['Aflossing lening', -afl]);
  R.geld.push(['Huishoudgeld gezin', -SC.prive]);
  s.schuld -= afl;
  if (s.renteExtra > 0) s.renteExtra--;

  /* verrekenen */
  const voor = s.bank;
  const saldo = R.geld.reduce((t, g) => t + g[1], 0);
  s.bank = r0(s.bank + saldo);
  R.resultaat = r0(saldo + afl);          // winst: aflossing is geen kostenpost
  R.saldo = r0(saldo);
  R.bankVoor = voor;
  if (s.bank < -SC.kredietlimiet) {
    /* bank grijpt in: een perceel verkopen */
    const perc = [...s.velden].reverse().find(v => v.eigen && !v.zon);
    const opbr = HA * SC.grondprijs;
    if (perc) { perc.eigen = false; perc.gewas = null; perc.verkocht = true; s.bank += opbr; R.meldingen.push('Je stond te ver rood. De bank eiste dat je 5 hectare grond verkocht (€' + opbr.toLocaleString('nl-NL') + ').'); R.verkocht = true; }
  }
  R.bank = s.bank; R.schuld = s.schuld;

  /* familie: motivatie */
  const goedJaar = R.resultaat > 60000, slechtJaar = R.resultaat < 0;
  for (const p of s.familie) {
    if (p.weg) { p.motivatie = clamp(p.motivatie + 15, 0, 100); p.opleiding++; continue; }
    if (!p.kind) continue;
    let d = 0;
    if (p.taak === 'boer') d += 5;
    if (p.taak === 'school') { d += p.has ? 4 : 1; p.opleiding++; }
    if (p.taak === 'buiten') d -= 4;
    if (druk > 1.1) d -= 8;
    if (goedJaar) d += 3;
    if (slechtJaar) d -= 4;
    if (s.bank < 0) d -= 3;
    if (Object.keys(s.bezit).some(k => ['robot', 'precisie', 'vergister'].includes(k) && s.bezit[k] === s.jaar)) d += 6;
    if (ev.kabinet || (s.nieuws || []).length) d -= 2;
    p.motivatie = clamp(p.motivatie + d, 0, 100);
    R.familie = R.familie || [];
  }

  /* bodem bijwerken en vruchtwisseling bijhouden */
  let bv = 0, bn = 0, n = 0;
  for (const v of s.velden) {
    if (!v.eigen || v.zon) continue;
    n++; bv += v.bodem;
    const d = v.gewas ? SC.gewassen[v.gewas].bodem : 0.04;
    v.bodem = clamp(v.bodem + d + (s.bezit.vergister ? 0 : 0.005), 0.2, 1);
    bn += v.bodem;
    v.vorig.push(v.gewas || 'braak'); if (v.vorig.length > 3) v.vorig.shift();
  }
  R.bodem = { voor: n ? bv / n : 0, na: n ? bn / n : 0 };
  R.werkdruk = druk;

  s.geschiedenis.push({ jaar: s.jaar, weer: W, bank: s.bank, schuld: s.schuld, resultaat: R.resultaat, koeien: s.koeien,
    natuur: nat, nh3, druk: Math.round(druk * 100), bodem: R.bodem.na });
  return R;
}

/* ---------- volgend jaar ---------- */
function volgendJaar(s) {
  for (const p of s.familie) {
    p.leeftijd++;
    if (p.weg) { p.weg = false; }
    if (p.taak === 'school' && !p.has && p.leeftijd >= 21 && p.opleiding >= 4) p.taak = 'boer';
    if (p.taak === 'school' && p.has && p.opleiding >= 8) { p.taak = 'boer'; p.has = false; }
    if (!p.kind && p.leeftijd >= 67 && p.taak === 'boer') p.rustig = true;
  }
  for (const v of s.velden) if (!v.zon) { /* vorig gewas blijft staan als voorstel */ v.vorigGewas = v.gewas; v.gewas = null; }
  s.ditJaar = { personeel: s.ditJaar.personeel || 0 };
  s.jaar++;
  if (s.jaar > SC.jaren) { s.klaar = true; s.einde = 'tijd'; return; }
  if (s.velden.filter(v => v.eigen && !v.zon).length < 6) { s.klaar = true; s.einde = 'bank'; return; }
  startJaar(s, false);
}

/* ---------- keuzes ---------- */
function beslis(s, ja) {
  const k = s.keuze; if (!k) return;
  s.keuzeGehad[k.id] = s.jaar;
  const p = k.persoon != null ? s.familie[k.persoon] : null;
  if (ja) switch (k.id) {
    case 'zonnepark': {
      let n = 0;
      for (let i = SC.percelen - 1; i >= 0 && n < 2; i--) { const v = s.velden[i]; if (v.eigen && !v.zon) { v.zon = true; v.gewas = null; n++; } }
      s.vlag.zonnepark = s.jaar; break;
    }
    case 'buurman': {
      let n = 0;
      for (const v of s.velden) if (!v.eigen && !v.verkocht && n < 2) { v.eigen = true; n++; }
      s.buurVrij -= 1; s.schuld += 800000; break;
    }
    case 'bio': s.bezit.bio = s.jaar; break;
    case 'uitkoop': s.klaar = true; s.einde = 'uitkoop'; s.uitkoop = r0((bezitWaarde(s) - s.schuld + s.bank) * 1.2); break;
    case 'camping': s.bezit.camping = s.jaar; s.bank -= 20000; break;
    case 'nz': if (p) p.weg = true; break;
    case 'windmolen': s.vlag.windmolen = s.jaar; break;
    case 'weidegang': s.bezit.weidegang = s.jaar; break;
    case 'has': if (p) p.has = true; break;
  }
  s.keuze = null;
}

/* ---------- acties ---------- */
function plant(s, i, gewas) {
  const v = s.velden[i];
  if (!v) return 'Onbekend perceel.';
  if (v.zon) return 'Hier staat het zonnepark.';
  if (!v.eigen) return v.verkocht ? 'Dit perceel heb je moeten verkopen.' : 'Dit land is van de buurman.';
  v.gewas = gewas || null;
  return null;
}
function wisselWaarschuwing(s, i, gewas) {
  const v = s.velden[i], g = SC.gewassen[gewas];
  if (!g || !g.wissel) return '';
  if (gewas === 'poot' && v.vorig.slice(-2).includes('poot')) return 'Hier stonden de laatste 2 jaar al aardappelen: kans op ziekte en aaltjes (30% minder).';
  if (gewas === 'ui' && v.vorig.slice(-1).includes('ui')) return 'Hier stonden vorig jaar al uien: kans op ziekte (30% minder).';
  return '';
}
function investeer(s, id) {
  const it = SC.investeringen[id];
  if (s.bezit[id]) return 'Dat heb je al.';
  if (id === 'stal') {
    if (regelActief(s, 'vergunning')) return 'Je krijgt geen vergunning: er geldt een vergunningstop.';
    if ((regelActief(s, 'stikstof') || (s.regel.stikstof && s.regel.stikstof.status === 'aangekondigd')) && !s.bezit.vloer)
      return 'Voor een vergunning moet je eerst een emissiearme stalvloer hebben.';
  }
  if (s.bank - it.prijs < -SC.kredietlimiet) return 'Daar heb je niet genoeg geld voor. Vraag eerst een lening aan bij de bank.';
  s.bank -= it.prijs; s.bezit[id] = s.jaar; return null;
}
function koopKoe(s, n) {
  if (s.koeien + n > stal(s)) return 'Je stal is vol (' + stal(s) + ' plaatsen).';
  if (s.bank - n * SC.koe.koop < -SC.kredietlimiet) return 'Daar heb je niet genoeg geld voor.';
  s.koeien += n; s.bank -= n * SC.koe.koop; return null;
}
function verkoopKoe(s, n) {
  n = Math.min(n, s.koeien); if (!n) return 'Je hebt geen koeien meer.';
  s.koeien -= n; s.bank += n * SC.koe.verkoop; return null;
}
function lening(s, bedrag) {
  if (!solvabel(s, bedrag)) return 'De bank zegt nee: je schuld is al te hoog vergeleken met wat je bezit.';
  s.schuld += bedrag; s.bank += bedrag; return null;
}
function aflossen(s, bedrag) {
  bedrag = Math.min(bedrag, s.schuld, Math.max(0, s.bank));
  if (bedrag <= 0) return 'Je hebt geen geld op de bank om af te lossen.';
  s.schuld -= bedrag; s.bank -= bedrag; return null;
}
function zetTaak(s, id, taak) {
  const p = s.familie[id];
  if (!taakOpties(p).includes(taak)) return 'Dat kan niet.';
  if (p.weg) return p.naam + ' is dit jaar in het buitenland.';
  p.taak = taak; if (taak !== 'school') p.has = false; return null;
}
function taakOpties(p) {
  if (!p.kind) return p.leeftijd >= 67 ? ['boer', 'rust'] : ['boer', 'buiten'];
  if (p.leeftijd < 18) return ['school', 'boer'];
  return ['boer', 'school', 'buiten'];
}
function zetPerJaar(s, id, aan) { s.ditJaar[id] = !!aan; return null; }
function zetPersoneel(s, fte) { s.ditJaar.personeel = clamp(fte, 0, 3); return null; }

/* ---------- eindscore ---------- */
function opvolger(s) {
  const k = s.familie.filter(p => p.kind).sort((a, b) => b.motivatie - a.motivatie)[0];
  return k && k.motivatie >= 60 && k.opleiding >= 3 ? k : null;
}
function score(s) {
  const h = s.geschiedenis;
  const gem = f => h.length ? r0(h.reduce((t, x) => t + f(x), 0) / h.length) : 0;
  return {
    vermogen: s.einde === 'uitkoop' ? s.uitkoop : r0(bezitWaarde(s) - s.schuld + s.bank),
    resultaat: gem(x => x.resultaat),
    slechtste: h.length ? Math.min(...h.map(x => x.resultaat)) : 0,
    natuur: gem(x => x.natuur), nh3: h.length ? h[h.length - 1].nh3 : 0,
    druk: gem(x => x.druk), opvolger: opvolger(s), hectare: hectares(s), koeien: s.koeien
  };
}

const API = { SCENARIO: SC, HA, AUTO, KEUZES, TAKEN, nieuwSpel, oogstJaar, volgendJaar, beslis, plant, wisselWaarschuwing, investeer, koopKoe, verkoopKoe,
  lening, aflossen, zetTaak, taakOpties, zetPerJaar, zetPersoneel, werkNodig, werkFamilie, werkdruk, fte, voer, mestRuimte, mestProductie, mestPrijs,
  uitstoot, natuurPunten, ecoNiveau, regelActief, hectares, bezitWaarde, solvabel, stal, renteNu, score, opvolger, graslandHa };
if (typeof module !== 'undefined') module.exports = API; else root.BOER_GR = API;
})(this);
