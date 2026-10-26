/* =====================================================================
   BOERENLAB – rekenhart (zonder schermcode)
   Alle getallen staan in SCENARIO. Een tweede scenario (boer in
   Nederland) kan later dezelfde motor gebruiken met andere waarden.
   ===================================================================== */
(function (root) {
'use strict';

/* ---------- hulpjes ---------- */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r0 = v => Math.round(v);

/* ---------- het scenario ---------- */
const SCENARIO = {
  id: 'sahel',
  naam: 'Boerenlab',
  ondertitel: 'Boer in de Sahel',
  plaats: 'een dorp in het noorden van Burkina Faso',
  familienaam: 'Sawadogo',
  jaren: 25,
  startgeld: 50,
  startvoorraad: 150,
  startbodem: 0.7,
  velden: 12,              // akkers van elk ongeveer een kwart hectare
  tuinvelden: 4,           // moestuin, alleen met waterput
  maxSchuld: 600,

  familie: [
    { naam: 'Amadou', m: true,  leeftijd: 38, gezondheid: 92, opleiding: 2, taak: 'boer' },
    { naam: 'Mariam', m: false, leeftijd: 34, gezondheid: 90, opleiding: 0, taak: 'boer' },
    { naam: 'Issa',   m: true,  leeftijd: 13, gezondheid: 88, opleiding: 3, taak: 'boer' },
    { naam: 'Awa',    m: false, leeftijd: 10, gezondheid: 90, opleiding: 2, taak: 'boer' },
    { naam: 'Ali',    m: true,  leeftijd: 6,  gezondheid: 85, opleiding: 0, taak: 'thuis' }
  ],

  /* regen: 0 zeer droog, 1 droog, 2 normaal, 3 nat, 4 zeer nat */
  regen: {
    namen: ['zeer droog', 'droog', 'normaal', 'nat', 'zeer nat'],
    mm: [230, 360, 520, 680, 880],
    kans: [0.10, 0.22, 0.43, 0.17, 0.08],
    kansLater: [0.16, 0.27, 0.37, 0.12, 0.08],   // vanaf jaar 11: het klimaat wordt grilliger
    graanprijs: [0.42, 0.31, 0.22, 0.18, 0.24]   // € per kg direct na de oogst
  },
  magerFactor: 1.7,       // graan kopen in de magere maanden is duurder
  magerFactorWeg: 1.4,

  gewassen: {
    gierst:  { naam: 'Gierst',  soort: 'voedsel', zaad: 0,  kg: 170, regen: [0.45, 0.75, 1, 1.05, 0.8], bodem: -0.06, werk: 1,
               uitleg: 'Graan om zelf te eten. Kan goed tegen droogte, maar de opbrengst is niet hoog. Het zaad bewaar je zelf van vorig jaar, dus het kost niets.' },
    sorghum: { naam: 'Sorghum', soort: 'voedsel', zaad: 0,  kg: 190, regen: [0.35, 0.7, 1, 1.15, 0.8], bodem: -0.06, werk: 1,
               uitleg: 'Graan om zelf te eten. Iets meer opbrengst dan gierst, iets minder bestand tegen droogte. Eigen zaad, kost niets.' },
    mais:    { naam: 'Maïs',    soort: 'voedsel', zaad: 7,  kg: 300, regen: [0.08, 0.45, 1, 1.25, 0.7], bodem: -0.13, werk: 1,
               uitleg: 'Veel graan als het genoeg regent. In een droog jaar mislukt bijna alles. Put de bodem snel uit.' },
    pinda:   { naam: 'Pinda',   soort: 'verkoop', zaad: 6,  kg: 110, prijs: 'pinda', regen: [0.3, 0.65, 1, 1.1, 0.6], bodem: +0.08, werk: 1,
               uitleg: 'Om te verkopen. Pindaplanten maken de bodem vruchtbaarder (ze halen stikstof uit de lucht).' },
    katoen:  { naam: 'Katoen',  soort: 'verkoop', zaad: 12, kg: 150, prijs: 'katoen', regen: [0.3, 0.7, 1, 1.1, 0.6], bodem: -0.12, werk: 1,
               uitleg: 'Om te verkopen. Brengt geld op, maar de prijs hangt af van de wereldmarkt. Zaad en kunstmest zijn duur.' },
    groente: { naam: 'Groente', soort: 'verkoop', zaad: 10, kg: 220, prijs: 'groente', regen: [0.85, 0.95, 1, 1, 0.6], bodem: -0.05, werk: 1.5, tuin: true,
               uitleg: 'Uien en tomaten voor de markt. Alleen in de moestuin bij een waterput. Veel werk.' }
  },
  prijzen: { pinda: 0.40, katoen: 0.50, groente: 0.20, katoenMin: 0.28, katoenMax: 0.70, katoenCoop: 0.42 },

  dieren: {
    kip:  { naam: 'Kip',  koop: 5,   verkoop: 4,   voedsel: 4,  geld: 1,  jong: 0.25, max: 30, sterfte: [0.15, 0.05, 0, 0, 0.05],
            uitleg: 'Eieren om te eten en te verkopen. Goedkoop, maar levert weinig op.' },
    geit: { naam: 'Geit', koop: 35,  verkoop: 30,  voedsel: 20, geld: 0,  jong: 0.35, max: 15, sterfte: [0.25, 0.10, 0, 0, 0.05],
            uitleg: 'Melk en mest. Krijgt jongen. Een geit is als een spaarpot: verkoop er een als je geld nodig hebt.' },
    koe:  { naam: 'Koe',  koop: 300, verkoop: 260, voedsel: 90, geld: 15, jong: 0.25, max: 6,  sterfte: [0.30, 0.12, 0, 0, 0.05],
            uitleg: 'Veel melk en mest. Duur, en in een droog jaar is er weinig gras en water.' }
  },
  /* in een droog jaar wil iedereen vee verkopen: de prijs zakt */
  veeprijsRegen: [0.5, 0.75, 1, 1, 0.9],

  /* eenmalige aankopen en jaarlijkse aankopen */
  spullen: {
    hakken:    { groep: 'werktuig', naam: 'Betere hakken',     prijs: 15,  uitleg: 'Iedereen werkt sneller: werkkracht +10%.' },
    kar:       { groep: 'werktuig', naam: 'Ezel met kar',      prijs: 120, uitleg: 'Werkkracht +1,5. Je brengt je oogst zelf naar de markt: verkoopprijs +5%.' },
    ploeg:     { groep: 'werktuig', naam: 'Ossenploeg',        prijs: 400, uitleg: 'Twee ossen en een ploeg. Werkkracht +5.' },
    zaaigoed:  { groep: 'werktuig', naam: 'Verbeterd zaaigoed', prijs: 25, perJaar: true, uitleg: 'Alleen dit jaar. Gierst, sorghum en maïs geven 20% meer.' },
    kunstmest: { groep: 'werktuig', naam: 'Kunstmest',         prijs: 30,  perJaar: true, uitleg: 'Alleen dit jaar. Alle akkers geven 25% meer. Helpt niet als het droog is.' },
    verzekering:{ groep: 'werktuig', naam: 'Weerverzekering',  prijs: 12,  perJaar: true, uitleg: 'Alleen dit jaar. Is het (zeer) droog, dan krijg je €120 uitbetaald.' },

    schuur:    { groep: 'erf', naam: 'Graanschuur',            prijs: 60,  uitleg: 'Bewaar tot 2000 kg graan. Zonder schuur kun je maar 200 kg bewaren en eten ratten en vocht een vijfde op.' },
    put:       { groep: 'erf', naam: 'Waterput',               prijs: 250, uitleg: 'Schoon water: minder ziek. Vee overleeft droogte beter. Je kunt een moestuin aanleggen.' },
    compost:   { groep: 'erf', naam: 'Composthoop',            prijs: 20,  uitleg: 'Plantenresten en mest worden compost. De bodem wordt elk jaar wat beter.' },
    zai:       { groep: 'erf', naam: 'Zaï-putjes en stenen wallen', prijs: 40, uitleg: 'Kuiltjes en lage stenen muurtjes houden regenwater vast. In droge jaren groeit er meer.' },

    telefoon:  { groep: 'dorp', naam: 'Telefoonmast',          prijs: 60,  uitleg: 'Je hoort het weerbericht en de prijzen op de markt. Verkoopprijs +10%.' },
    weg:       { groep: 'dorp', naam: 'Weg naar de stad',      prijs: 120, uitleg: 'Handelaars komen vaker. Graan kopen wordt goedkoper, verkopen levert 5% meer op.' },
    coop:      { groep: 'dorp', naam: 'Coöperatie',            prijs: 50,  uitleg: 'Boeren verkopen samen. Vaste minimumprijs voor katoen en een lening met lage rente (10%).' },
    veearts:   { groep: 'dorp', naam: 'Veearts',               prijs: 40,  uitleg: 'Vaccinaties: veeziektes doen geen schade meer en er sterft minder vee bij droogte.' },
    school:    { groep: 'dorp', naam: 'Dorpsschool',           prijs: 150, uitleg: 'School dichtbij: schoolgeld €6 in plaats van €15. Kinderen helpen na school mee op het land.' },
    kliniek:   { groep: 'dorp', naam: 'Gezondheidspost',       prijs: 200, uitleg: 'Minder ziekte in het dorp. Medicijnen kosten de helft.' }
  },

  schoolgeld: 15, schoolgeldDorp: 6,
  leefkosten: 8,                // per persoon per jaar: zout, zeep, kleding, olie
  medicijnPerPunt: 1.2,
  renteHandelaar: 0.25, renteCoop: 0.10, lening: 100,
  verzekeringUitkering: 120
};

/* ---------- gebeurtenissen ---------- */
/* auto: gebeurt gewoon. keuze: de speler beslist aan het begin van het jaar */
const AUTO = [
  { id: 'rustig', gewicht: 5, titel: 'Een rustig jaar',
    tekst: 'Er gebeurde niets bijzonders in het dorp.' },
  { id: 'sprinkhanen', gewicht: 1.2, vanaf: 4, titel: 'Sprinkhanen',
    tekst: 'Een zwerm woestijnsprinkhanen trok over het dorp. Ze hebben ongeveer de helft van alles op de akkers opgegeten.',
    oogst: 0.5 },
  { id: 'malaria', gewicht: 1.5, regenMin: 2, titel: 'Veel malaria',
    tekst: 'Na de regen waren er veel muggen. Veel mensen in het dorp kregen malaria.',
    ziek: 15 },
  { id: 'veeziekte', gewicht: 1, titel: 'Veeziekte',
    tekst: 'Een besmettelijke ziekte ging rond onder het vee. Zonder vaccinatie gaat ongeveer een derde van de dieren dood.',
    vee: 0.33 },
  { id: 'katoenlaag', gewicht: 1.2, titel: 'Katoenprijs zakt',
    tekst: 'Rijke landen geven hun eigen katoenboeren subsidie. Daardoor ligt de wereldmarkt vol goedkoop katoen, en krijg jij minder voor je katoen.',
    katoen: 0.6 },
  { id: 'pindahoog', gewicht: 1, titel: 'Pinda\'s gevraagd',
    tekst: 'Fabrieken in de hoofdstad willen veel pindaolie maken. Pinda\'s brengen dit jaar extra veel op.',
    pinda: 1.4 },
  { id: 'dieven', gewicht: 0.8, titel: 'Dieven',
    tekst: 'Op een nacht zijn er geiten gestolen uit de kraal.',
    dieven: true },
  { id: 'oom', gewicht: 0.8, titel: 'Geld van een oom',
    tekst: 'Een oom die in Frankrijk werkt, stuurt wat geld naar de familie. Zulk geld heet een remittance.',
    geld: 40 },
  { id: 'hulp', gewicht: 0, titel: 'Voedselhulp',
    tekst: 'Hulporganisaties delen gratis graan uit in de regio. Je familie krijgt 100 kg. Maar wie graan wil verkopen, krijgt er nu heel weinig voor.',
    hulp: true }
];

const KEUZES = [
  { id: 'jatropha', titel: 'Grond verhuren',
    tekst: 'Een buitenlands bedrijf wil jatropha verbouwen. Daar maken ze biobrandstof van voor auto\'s in Europa. Ze willen 3 van je akkers 10 jaar huren en betalen €40 per jaar.',
    ja: 'Verhuren', nee: 'Niet doen', kan: s => !s.verhuurd && s.jaar <= 15 },
  { id: 'goud', titel: 'Werken in de goudmijn',
    tekst: 'In de heuvels is goud gevonden. Er worden werkers gezocht. Het verdient goed (€120), maar het werk is gevaarlijk en ongezond. Stuur je {naam} dit jaar naar de mijn?',
    ja: 'Ja, ga maar', nee: 'Nee', kan: s => !!kandidaat(s, 15, 99, ['boer']) },
  { id: 'voorschot', titel: 'Voorschot van een opkoper',
    tekst: 'Een opkoper biedt je nu €50. Na de oogst wil hij er 250 kg graan voor terug. Zelf graan kopen in de magere maanden kost meestal meer.',
    ja: 'Aannemen', nee: 'Afslaan', kan: s => true },
  { id: 'bruiloft', titel: 'Een bruiloft in de familie',
    tekst: 'Je neef gaat trouwen. De familie rekent erop dat je €25 meebetaalt aan het feest. Familie helpt elkaar, ook als het slecht gaat.',
    ja: 'Meebetalen (€25)', nee: 'Niet meebetalen', kan: s => s.geld >= 25 },
  { id: 'proef', titel: 'Proef met nieuwe gierst',
    tekst: 'Een landbouworganisatie zoekt boeren voor een proef met gierst die beter tegen droogte kan. Je krijgt het zaad gratis. Doe je mee?',
    ja: 'Meedoen', nee: 'Niet meedoen', kan: s => true },
  { id: 'plukken', titel: 'Katoen plukken',
    tekst: 'Een grote katoenplantage zoekt kinderen om te plukken. {naam} kan €30 verdienen, maar gaat dan dit jaar niet naar school.',
    ja: 'Laten plukken', nee: 'Naar school blijven gaan', kan: s => !!kandidaat(s, 9, 15, ['school']) },
  { id: 'buren', titel: 'Buren in nood',
    tekst: 'Bij de buren is de oogst mislukt. Ze vragen of ze 100 kg graan mogen lenen. Ze zeggen dat ze het later terugbetalen.',
    ja: 'Graan lenen', nee: 'Niet lenen', kan: s => s.voorraad >= 150 }
];

function kandidaat(s, min, max, taken) {
  return s.familie.find(p => p.levend && p.leeftijd >= min && p.leeftijd <= max && taken.includes(p.taak));
}

/* ---------- nieuw spel ---------- */
function nieuwSpel(seed, SC) {
  SC = SC || SCENARIO;
  seed = seed || (Date.now() % 2147483647);
  const s = {
    v: 1, seed, jaar: 1, klaar: false, einde: null,
    geld: SC.startgeld, schuld: 0, voorraad: SC.startvoorraad,
    velden: [], tuin: [],
    dieren: { kip: 4, geit: 2, koe: 0 },
    bezit: {}, ditJaar: {},
    familie: SC.familie.map((p, i) => Object.assign({ id: i, levend: true, weg: false, schoolBetaald: false }, p)),
    verhuurd: 0, verhuurJaren: 0,
    prijzen: { katoen: SC.prijzen.katoen, pinda: SC.prijzen.pinda },
    gunst: false, burenSchuld: 0,
    vlag: {}, keuzeGehad: {},
    geschiedenis: [],
    keuze: null, verwachting: null, regen: null,
    rs: seed | 0
  };
  for (let i = 0; i < SC.velden; i++) s.velden.push({ gewas: null, bodem: SC.startbodem + ((i * 37) % 11 - 5) / 100 });
  for (let i = 0; i < SC.tuinvelden; i++) s.tuin.push({ gewas: null, bodem: 0.8 });
  startJaar(s, SC, true);
  return s;
}

function toeval(s) {                     // mulberry32, toestand in het spel (zodat opslaan werkt)
  let a = (s.rs = (s.rs + 0x6D2B79F5) | 0);
  a = Math.imul(a ^ (a >>> 15), a | 1);
  a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
  return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
}

/* ---------- begin van een jaar: regen bepalen (geheim), keuze, prijzen ---------- */
function startJaar(s, SC, eerste) {
  const kans = s.jaar > 10 ? SC.regen.kansLater : SC.regen.kans;
  let r = toeval(s), regen = 0;
  for (let i = 0; i < kans.length; i++) { if (r < kans[i]) { regen = i; break; } r -= kans[i]; regen = i; }
  s.regen = regen;
  /* weerbericht (met telefoonmast): 70% klopt, anders één stap ernaast */
  if (toeval(s) < 0.7) s.verwachting = regen;
  else s.verwachting = clamp(regen + (toeval(s) < 0.5 ? -1 : 1), 0, 4);

  if (!eerste) {
    s.prijzen.katoen = clamp(s.prijzen.katoen * (0.82 + toeval(s) * 0.36), SC.prijzen.katoenMin, SC.prijzen.katoenMax);
    s.prijzen.pinda = SC.prijzen.pinda * (0.85 + toeval(s) * 0.3);
  }
  /* keuze voor dit jaar */
  s.keuze = null;
  if (!eerste && toeval(s) < 0.55) {
    const opties = KEUZES.filter(k => k.kan(s) && !(s.keuzeGehad[k.id] && s.jaar - s.keuzeGehad[k.id] < 6));
    if (opties.length) {
      const k = opties[Math.floor(toeval(s) * opties.length)];
      const p = k.id === 'goud' ? kandidaat(s, 15, 99, ['boer']) : k.id === 'plukken' ? kandidaat(s, 9, 15, ['school']) : null;
      s.keuze = { id: k.id, persoon: p ? p.id : null };
    }
  }
}

/* ---------- werkkracht ---------- */
function werkkrachtPersoon(p, s) {
  if (!p.levend || p.weg) return 0;
  let w = 0;
  if (p.taak === 'boer') w = p.leeftijd >= 16 ? 3.5 : p.leeftijd >= 12 ? 2.5 : p.leeftijd >= 8 ? 1.2 : 0;
  else if (p.taak === 'school') w = p.leeftijd >= 10 ? (s.bezit.school ? 1 : 0.5) : 0;
  else w = 0;
  w *= 0.4 + 0.6 * clamp(p.gezondheid, 0, 100) / 100;
  w *= 1 + 0.02 * Math.min(p.opleiding, 10);
  return w;
}
function werkkracht(s) {
  let w = s.familie.reduce((t, p) => t + werkkrachtPersoon(p, s), 0);
  if (s.bezit.hakken) w *= 1.1;
  if (s.bezit.kar) w += 1.5;
  if (s.bezit.ploeg) w += 5;
  return Math.round(w * 10) / 10;
}
function werkNodig(s, SC) {
  SC = SC || SCENARIO;
  let n = 0;
  for (const v of s.velden.concat(s.tuin)) if (v.gewas && v.gewas !== 'jatropha') n += SC.gewassen[v.gewas].werk;
  return n;
}

/* ---------- voedsel ---------- */
function eters(s) { return s.familie.filter(p => p.levend && !p.weg && p.taak !== 'stad'); }
function voedselNodig(s) { return eters(s).reduce((t, p) => t + (p.leeftijd >= 12 ? 200 : 140), 0); }
function verkoopBonus(s) { return 1 + (s.bezit.telefoon ? 0.1 : 0) + (s.bezit.kar ? 0.05 : 0) + (s.bezit.weg ? 0.05 : 0); }
function veePrijs(s, SC, soort) {
  SC = SC || SCENARIO;
  /* prijs volgt het weer van vorig jaar (dan wil iedereen verkopen) */
  const laatste = s.geschiedenis.length ? s.geschiedenis[s.geschiedenis.length - 1].regen : 2;
  return r0(SC.dieren[soort].verkoop * SC.veeprijsRegen[laatste] * (s.bezit.telefoon ? 1.1 : 1));
}
function schoolgeld(s, SC) { SC = SC || SCENARIO; return s.bezit.school ? SC.schoolgeldDorp : SC.schoolgeld; }
function medicijnPrijs(s, p, SC) { SC = SC || SCENARIO; return Math.ceil((100 - p.gezondheid) * SC.medicijnPerPunt * (s.bezit.kliniek ? 0.5 : 1)); }
function rente(s, SC) { SC = SC || SCENARIO; return s.bezit.coop ? SC.renteCoop : SC.renteHandelaar; }

/* ---------- het jaar uitrekenen ---------- */
function oogstJaar(s, SC) {
  SC = SC || SCENARIO;
  const R = { jaar: s.jaar, regen: s.regen, mm: r0(SC.regen.mm[s.regen] * (0.92 + toeval(s) * 0.16)),
              velden: [], gewassen: {}, dieren: {}, geld: [], voedsel: {}, familie: [], meldingen: [], gebeurtenis: null };
  const regen = s.regen;

  /* automatische gebeurtenis */
  let ev;
  if (regen === 0 && toeval(s) < 0.6) ev = AUTO.find(e => e.id === 'hulp');
  else {
    const kan = AUTO.filter(e => e.gewicht > 0 && (!e.vanaf || s.jaar >= e.vanaf) && (e.regenMin == null || regen >= e.regenMin) &&
                                !(e.id === 'dieven' && s.dieren.geit < 2));
    const tot = kan.reduce((t, e) => t + e.gewicht, 0);
    let r = toeval(s) * tot; ev = kan[0];
    for (const e of kan) { if (r < e.gewicht) { ev = e; break; } r -= e.gewicht; }
  }
  R.gebeurtenis = { id: ev.id, titel: ev.titel, tekst: ev.tekst };

  /* werkkracht */
  const wk = werkkracht(s), nodig = werkNodig(s, SC);
  const werkF = nodig > 0 ? Math.min(1, wk / nodig) : 1;
  R.werk = { kracht: wk, nodig, factor: werkF };

  /* opbrengst per veld */
  let graanKg = 0, geldGewas = 0;
  const graanPrijsBasis = SC.regen.graanprijs[regen] * (0.9 + toeval(s) * 0.2) * (ev.hulp ? 0.6 : 1);
  const bonus = verkoopBonus(s);
  let katoenPrijs = s.prijzen.katoen * (ev.katoen || 1);
  if (s.bezit.coop) katoenPrijs = Math.max(katoenPrijs, SC.prijzen.katoenCoop);
  const pindaPrijs = s.prijzen.pinda * (ev.pinda || 1);
  const prijsVan = { katoen: katoenPrijs, pinda: pindaPrijs, groente: SC.prijzen.groente };
  R.prijzen = { graan: graanPrijsBasis, katoen: katoenPrijs, pinda: pindaPrijs, groente: SC.prijzen.groente, bonus };

  const alle = s.velden.map((v, i) => ({ v, i, tuin: false })).concat(s.tuin.map((v, i) => ({ v, i, tuin: true })));
  for (const { v, i, tuin } of alle) {
    if (!v.gewas || v.gewas === 'jatropha') { R.velden.push({ tuin, i, kg: 0 }); continue; }
    const g = SC.gewassen[v.gewas];
    let rf = g.regen[regen];
    if (!tuin && s.bezit.zai && regen <= 1) rf += 0.15;
    if (s.ditJaar.kunstmest) rf *= regen <= 0 ? 1.05 : 1.25;
    if (s.ditJaar.zaaigoed && g.soort === 'voedsel') rf *= 1.2;
    if (s.vlag.proef && v.gewas === 'gierst') rf *= 1.3;
    let kg = g.kg * rf * (0.4 + 0.6 * v.bodem) * werkF * (ev.oogst || 1) * (0.9 + toeval(s) * 0.2);
    kg = Math.max(0, r0(kg));
    R.velden.push({ tuin, i, kg, gewas: v.gewas });
    const t = R.gewassen[v.gewas] || (R.gewassen[v.gewas] = { velden: 0, kg: 0, geld: 0 });
    t.velden++; t.kg += kg;
    if (g.soort === 'voedsel') graanKg += kg;
    else { const e = kg * prijsVan[g.prijs] * bonus; t.geld += e; geldGewas += e; }
  }
  for (const k in R.gewassen) R.gewassen[k].geld = r0(R.gewassen[k].geld);
  geldGewas = r0(geldGewas);
  if (geldGewas) R.geld.push(['Verkoop van gewassen', geldGewas]);

  /* bodem bijwerken */
  const mest = Math.min(0.05, s.dieren.geit * 0.004 + s.dieren.koe * 0.02 + s.dieren.kip * 0.001);
  let bodemVoor = 0, bodemNa = 0;
  for (const { v, tuin } of alle) {
    if (v.gewas === 'jatropha') continue;
    bodemVoor += v.bodem;
    let d = v.gewas ? SC.gewassen[v.gewas].bodem : 0.10;
    if (!tuin) d += mest + (s.bezit.compost ? 0.03 : 0) + (s.bezit.zai ? 0.02 : 0);
    else d += s.bezit.compost ? 0.03 : 0;
    v.bodem = clamp(v.bodem + d, 0.15, 1);
    bodemNa += v.bodem;
  }
  R.bodem = { voor: bodemVoor, na: bodemNa };

  /* vee */
  let veeVoedsel = 0, veeGeld = 0;
  for (const soort of ['kip', 'geit', 'koe']) {
    const d = SC.dieren[soort]; let n = s.dieren[soort];
    const info = { begin: n, dood: 0, jong: 0, gestolen: 0 };
    let sterf = d.sterfte[regen];
    if (s.bezit.put) sterf *= 0.5;
    if (s.bezit.veearts) sterf *= 0.5;
    if (ev.vee && !s.bezit.veearts) sterf = 1 - (1 - sterf) * (1 - ev.vee);
    for (let k = 0; k < n; k++) if (toeval(s) < sterf) info.dood++;
    n -= info.dood;
    if (ev.dieven && soort === 'geit' && n > 1) { info.gestolen = Math.max(1, Math.floor(n / 3)); n -= info.gestolen; }
    veeVoedsel += n * d.voedsel; veeGeld += n * d.geld;
    const ruimte = d.max - n;
    if (soort === 'kip') info.jong = Math.min(ruimte, Math.floor(n * d.jong));
    else for (let k = 0; k < n && info.jong < ruimte; k++) if (toeval(s) < d.jong * (regen <= 0 ? 0.3 : 1)) info.jong++;
    n += info.jong;
    s.dieren[soort] = n; info.eind = n;
    R.dieren[soort] = info;
  }
  veeVoedsel = r0(veeVoedsel);
  if (veeGeld) R.geld.push(['Melk en eieren verkocht', veeGeld]);

  /* voedselbalans */
  const nodigKg = voedselNodig(s);
  const V = R.voedsel;
  V.nodig = nodigKg; V.oogst = graanKg; V.vee = veeVoedsel; V.voorraadBegin = s.voorraad;
  let beschikbaar = s.voorraad + graanKg + veeVoedsel;
  if (ev.hulp) { V.hulp = 100; beschikbaar += 100; }
  if (s.vlag.voorschot) { V.opkoper = Math.min(250, beschikbaar); beschikbaar -= V.opkoper; }
  if (s.vlag.buren) { V.buren = 100; }
  if (s.burenSchuld && s.jaar >= s.burenSchuld) { V.burenTerug = 100; beschikbaar += 100; s.burenSchuld = 0; }

  const magerPrijs = graanPrijsBasis * (s.bezit.weg ? SC.magerFactorWeg : SC.magerFactor);
  R.prijzen.mager = magerPrijs;
  let honger = 0;
  if (beschikbaar >= nodigKg) {
    let over = beschikbaar - nodigKg;
    const cap = s.bezit.schuur ? 2000 : 200;
    const verlies = s.bezit.schuur ? 0.05 : 0.2;
    const bewaar = Math.min(over, cap);
    const verkoop = over - bewaar;
    V.bewaard = r0(bewaar * (1 - verlies)); V.bedorven = r0(bewaar * verlies);
    V.verkocht = r0(verkoop);
    s.voorraad = V.bewaard;
    if (verkoop > 0) { const e = r0(verkoop * graanPrijsBasis * bonus); V.verkoopGeld = e; R.geld.push(['Graan verkocht (' + r0(verkoop) + ' kg)', e]); }
  } else {
    const tekort = nodigKg - beschikbaar;
    s.voorraad = 0; V.bewaard = 0;
    let kosten = r0(tekort * magerPrijs);
    V.tekort = r0(tekort); V.magerPrijs = magerPrijs; V.kosten = kosten;
  }

  /* overige inkomsten */
  if (ev.geld) R.geld.push(['Geld van oom', ev.geld]);
  if (s.ditJaar.verzekering && regen <= 1) R.geld.push(['Uitkering weerverzekering', SC.verzekeringUitkering]);
  if (s.verhuurd && s.verhuurJaren > 0) R.geld.push(['Huur van het jatropha-bedrijf', 40]);
  if (s.gunst && regen <= 1) { R.geld.push(['Familie helpt je (bruiloft)', 60]); s.gunst = false; }
  for (const p of s.familie) {
    if (!p.levend) continue;
    if (p.taak === 'stad') {
      const e = 50 + 20 * Math.min(p.opleiding, 8);
      R.geld.push([p.naam + ' stuurt geld uit de stad', e]);
    }
    if (p.taak === 'mijn') R.geld.push([p.naam + ' verdiende in de goudmijn', 120]);
    if (p.taak === 'plukken') R.geld.push([p.naam + ' plukte katoen', 30]);
  }

  /* kosten */
  const kostenLeven = eters(s).length * SC.leefkosten;
  R.geld.push(['Zout, zeep, olie en kleding', -kostenLeven]);
  if (s.schuld > 0) {
    const rt = r0(s.schuld * rente(s, SC));
    R.geld.push(['Rente over je schuld (' + r0(rente(s, SC) * 100) + '%)', -rt]);
  }

  /* geld verrekenen */
  let saldo = s.geld + R.geld.reduce((t, g) => t + g[1], 0);
  if (V.tekort) {
    let kosten = V.kosten;
    let gekochtKg;
    if (saldo < kosten) {
      /* eerst vee verkopen (tegen de prijs van dit jaar: in een droog jaar is die laag) */
      const verkocht = {};
      for (const soort of ['geit', 'kip', 'koe']) {
        const pr = r0(SC.dieren[soort].verkoop * SC.veeprijsRegen[regen] * (s.bezit.telefoon ? 1.1 : 1));
        while (saldo < kosten && s.dieren[soort] > 0) { s.dieren[soort]--; saldo += pr; verkocht[soort] = (verkocht[soort] || 0) + 1; }
        if (verkocht[soort]) { R.geld.push([verkocht[soort] + '× ' + SC.dieren[soort].naam.toLowerCase() + ' verkocht om eten te kopen', verkocht[soort] * pr]); R.dieren[soort].noodverkoop = verkocht[soort]; R.dieren[soort].eind = s.dieren[soort]; }
      }
      V.veeVerkocht = verkocht;
    }
    if (saldo >= kosten) { saldo -= kosten; gekochtKg = V.tekort; }
    else {
      /* lenen bij de handelaar om eten te kopen */
      const ruimte = Math.max(0, SC.maxSchuld - s.schuld);
      const tekortGeld = kosten - Math.max(0, saldo);
      const leen = Math.min(ruimte, tekortGeld);
      if (leen > 0) { s.schuld += leen; V.geleend = leen; }
      const betaalbaar = Math.max(0, saldo) + leen;
      gekochtKg = Math.min(V.tekort, betaalbaar / magerPrijs);
      saldo = Math.max(0, saldo) + leen - r0(gekochtKg * magerPrijs);
      kosten = r0(gekochtKg * magerPrijs);
    }
    V.gekocht = r0(gekochtKg);
    R.geld.push(['Graan gekocht in de magere maanden (' + V.gekocht + ' kg)', -r0(gekochtKg * magerPrijs)]);
    honger = Math.max(0, V.tekort - gekochtKg) / nodigKg;
    V.honger = honger;
  }
  if (saldo < 0) {             /* rood staan: handelaar leent bij */
    const leen = -saldo; s.schuld += leen; saldo = 0;
    R.meldingen.push('Je kwam ' + SC_euro(leen) + ' tekort. Dat heb je geleend bij de handelaar.');
  }
  s.geld = r0(saldo);
  R.geldEind = s.geld; R.schuld = s.schuld;

  /* gezondheid en familie */
  for (const p of s.familie) {
    if (!p.levend || p.weg) continue;
    const voor = p.gezondheid;
    let d = -Math.floor(toeval(s) * (s.bezit.kliniek ? 6 : 10));
    if (s.bezit.put) d += 2;
    if (ev.ziek && p.taak !== 'stad') d -= s.bezit.kliniek ? Math.round(ev.ziek / 2) : ev.ziek;
    if (p.taak !== 'stad') {
      if (honger > 0.02) d -= r0(honger * (p.leeftijd < 12 ? 70 : 55));
      else d += 6;
    } else if (toeval(s) < 0.15) { d -= 15; R.meldingen.push(p.naam + ' werd ziek in de stad.'); }
    if (p.taak === 'mijn') d -= 30;
    if (p.taak === 'plukken') d -= 5;
    p.gezondheid = clamp(p.gezondheid + d, 0, 100);
    if (p.taak === 'school') p.opleiding++;
    const regel = { id: p.id, naam: p.naam, voor, na: p.gezondheid };
    if (p.gezondheid <= 0) { p.levend = false; regel.overleden = true; }
    R.familie.push(regel);
  }

  /* bijhouden */
  s.geschiedenis.push({ jaar: s.jaar, regen, geld: s.geld, schuld: s.schuld, voorraad: s.voorraad,
    gezondheid: gemGezondheid(s), bodem: gemBodem(s), honger: r0(honger * 100) });
  return R;
}
function SC_euro(n) { return '€' + r0(n); }
function gemGezondheid(s) { const l = s.familie.filter(p => p.levend && !p.weg); return l.length ? r0(l.reduce((t, p) => t + p.gezondheid, 0) / l.length) : 0; }
function gemBodem(s) { const v = s.velden.filter(v => v.gewas !== 'jatropha'); return v.length ? v.reduce((t, x) => t + x.bodem, 0) / v.length : 0; }

/* ---------- na het verslag: volgend jaar ---------- */
function volgendJaar(s, SC) {
  SC = SC || SCENARIO;
  /* tijdelijke taken terug naar normaal */
  for (const p of s.familie) {
    if (!p.levend) continue;
    p.leeftijd++;
    if (p.taak === 'mijn') p.taak = 'boer';
    if (p.taak === 'plukken') p.taak = 'school';
    p.schoolBetaald = false;
    if (p.taak === 'school' && p.leeftijd > 17) p.taak = 'boer';
    if (p.taak === 'thuis' && p.leeftijd >= 8) p.taak = 'boer';
  }
  /* schoolgeld voor wie op school blijft: opnieuw betalen */
  for (const p of s.familie) {
    if (p.levend && p.taak === 'school') {
      if (s.geld >= schoolgeld(s, SC)) { s.geld -= schoolgeld(s, SC); p.schoolBetaald = true; }
      else p.taak = p.leeftijd >= 8 ? 'boer' : 'thuis';
    }
  }
  for (const v of s.velden) if (v.gewas !== 'jatropha') v.gewas = null;
  for (const v of s.tuin) v.gewas = null;
  if (s.verhuurd) {
    s.verhuurJaren--;
    if (s.verhuurJaren <= 0) {
      for (const v of s.velden) if (v.gewas === 'jatropha') { v.gewas = null; v.bodem = Math.max(0.3, v.bodem - 0.15); }
      s.verhuurd = 0;
    }
  }
  s.ditJaar = {}; s.vlag = {};
  s.jaar++;
  /* einde? */
  const opBoerderij = s.familie.filter(p => p.levend && p.taak !== 'stad');
  const werkers = opBoerderij.filter(p => p.leeftijd >= 12);
  if (s.jaar > SC.jaren) { s.klaar = true; s.einde = 'tijd'; return; }
  if (!werkers.length) { s.klaar = true; s.einde = opBoerderij.length ? 'kinderen' : 'leeg'; return; }
  if (s.schuld >= SC.maxSchuld) { s.klaar = true; s.einde = 'schuld'; return; }
  startJaar(s, SC, false);
}

/* ---------- keuzes verwerken ---------- */
function beslis(s, ja, SC) {
  SC = SC || SCENARIO;
  const k = s.keuze; if (!k) return;
  s.keuzeGehad[k.id] = s.jaar;
  const p = k.persoon != null ? s.familie[k.persoon] : null;
  if (ja) {
    switch (k.id) {
      case 'jatropha': {
        let n = 0;
        for (let i = s.velden.length - 1; i >= 0 && n < 3; i--) {
          if (s.velden[i].gewas) s.geld += SC.gewassen[s.velden[i].gewas].zaad;
          s.velden[i].gewas = 'jatropha'; n++;
        }
        s.verhuurd = 3; s.verhuurJaren = 10; break;
      }
      case 'goud': if (p) p.taak = 'mijn'; break;
      case 'voorschot': s.geld += 50; s.vlag.voorschot = true; break;
      case 'bruiloft': s.geld -= 25; s.gunst = true; break;
      case 'proef': s.vlag.proef = true; break;
      case 'plukken': if (p) { p.taak = 'plukken'; if (p.schoolBetaald) { s.geld += schoolgeld(s, SC); p.schoolBetaald = false; } } break;
      case 'buren': s.voorraad -= 100; s.vlag.buren = true; s.burenSchuld = s.jaar + 2; break;
    }
  }
  s.keuze = null;
}

/* ---------- acties van de speler (geven een foutmelding terug of null) ---------- */
function plant(s, tuin, i, gewas, SC) {
  SC = SC || SCENARIO;
  const v = (tuin ? s.tuin : s.velden)[i];
  if (!v || v.gewas === 'jatropha') return 'Dit veld is verhuurd.';
  if (tuin && !s.bezit.put) return 'Voor de moestuin heb je eerst een waterput nodig.';
  if (gewas) {
    const g = SC.gewassen[gewas];
    if (g.tuin && !tuin) return 'Groente kan alleen in de moestuin bij de put.';
    if (!g.tuin && tuin) return 'In de moestuin kun je alleen groente telen.';
  }
  if (v.gewas) { s.geld += SC.gewassen[v.gewas].zaad; v.gewas = null; }   // weghalen = zaad terug
  if (gewas) {
    const prijs = SC.gewassen[gewas].zaad;
    if (s.geld < prijs) return 'Je hebt niet genoeg geld voor zaad.';
    s.geld -= prijs; v.gewas = gewas;
  }
  return null;
}
function koopDier(s, soort, SC) {
  SC = SC || SCENARIO; const d = SC.dieren[soort];
  if (s.dieren[soort] >= d.max) return 'Er is geen plek meer in de kraal.';
  if (s.geld < d.koop) return 'Je hebt niet genoeg geld.';
  s.geld -= d.koop; s.dieren[soort]++; return null;
}
function verkoopDier(s, soort, SC) {
  if (s.dieren[soort] <= 0) return 'Je hebt geen ' + soort + 'en.';
  s.geld += veePrijs(s, SC, soort); s.dieren[soort]--; return null;
}
function koop(s, id, SC) {
  SC = SC || SCENARIO; const it = SC.spullen[id];
  if (it.perJaar) {
    if (s.ditJaar[id]) { s.ditJaar[id] = false; s.geld += it.prijs; return null; }
    if (s.geld < it.prijs) return 'Je hebt niet genoeg geld.';
    s.geld -= it.prijs; s.ditJaar[id] = true; return null;
  }
  if (s.bezit[id]) return 'Dat heb je al.';
  if (s.geld < it.prijs) return 'Je hebt niet genoeg geld.';
  s.geld -= it.prijs; s.bezit[id] = s.jaar;
  if (id === 'school') for (const p of s.familie) if (p.schoolBetaald) s.geld += SC.schoolgeld - SC.schoolgeldDorp;
  return null;
}
function zetTaak(s, id, taak, SC) {
  SC = SC || SCENARIO;
  const p = s.familie[id]; if (!p || !p.levend) return 'Niet mogelijk.';
  if (p.taak === 'mijn' || p.taak === 'plukken') return p.naam + ' is dit jaar al weg om te werken.';
  if (!taakMag(p, taak)) return 'Dat kan niet op deze leeftijd.';
  if (p.taak === taak) return null;
  if (p.taak === 'school' && p.schoolBetaald) { s.geld += schoolgeld(s, SC); p.schoolBetaald = false; }
  if (taak === 'school') {
    if (s.geld < schoolgeld(s, SC)) return 'Je hebt niet genoeg geld voor het schoolgeld.';
    s.geld -= schoolgeld(s, SC); p.schoolBetaald = true;
  }
  p.taak = taak; return null;
}
function taakOpties(p) {
  const a = p.leeftijd;
  if (a < 6) return ['thuis'];
  if (a < 8) return ['thuis', 'school'];
  if (a < 15) return ['boer', 'school'];
  if (a <= 17) return ['boer', 'school', 'stad'];
  return ['boer', 'stad'];
}
function taakMag(p, t) { return taakOpties(p).includes(t); }
function medicijn(s, id, SC) {
  const p = s.familie[id]; const prijs = medicijnPrijs(s, p, SC);
  if (prijs <= 0) return 'Al helemaal gezond.';
  if (s.geld < prijs) return 'Je hebt niet genoeg geld voor medicijnen.';
  s.geld -= prijs; p.gezondheid = 100; return null;
}
function leen(s, SC) {
  SC = SC || SCENARIO;
  if (s.schuld + SC.lening > SC.maxSchuld - 100) return 'Niemand wil je nog meer geld lenen.';
  s.schuld += SC.lening; s.geld += SC.lening; return null;
}
function los(s, bedrag) {
  bedrag = Math.min(bedrag, s.schuld, s.geld);
  if (bedrag <= 0) return 'Je hebt geen geld om af te lossen.';
  s.schuld -= bedrag; s.geld -= bedrag; return null;
}

/* ---------- eindscore ---------- */
function score(s, SC) {
  SC = SC || SCENARIO;
  const vee = ['kip', 'geit', 'koe'].reduce((t, k) => t + s.dieren[k] * SC.dieren[k].verkoop, 0);
  const spullen = Object.keys(s.bezit).filter(k => SC.spullen[k].groep !== 'dorp').reduce((t, k) => t + SC.spullen[k].prijs * 0.5, 0);
  const levend = s.familie.filter(p => p.levend);
  return {
    bezit: r0(s.geld - s.schuld + vee + spullen + s.voorraad * 0.25),
    opleiding: s.familie.reduce((t, p) => t + p.opleiding, 0),
    gezondheid: gemGezondheid(s),
    bodem: r0(gemBodem(s) * 100),
    levend: levend.length, totaal: s.familie.length,
    dorp: Object.keys(s.bezit).filter(k => SC.spullen[k].groep === 'dorp').length
  };
}

const API = { SCENARIO, AUTO, KEUZES, nieuwSpel, startJaar, oogstJaar, volgendJaar, beslis, plant, koopDier, verkoopDier,
  koop, zetTaak, taakOpties, medicijn, leen, los, werkkracht, werkkrachtPersoon, werkNodig, voedselNodig, veePrijs,
  schoolgeld, medicijnPrijs, rente, verkoopBonus, score, gemBodem, gemGezondheid, kandidaat, eters };
if (typeof module !== 'undefined') module.exports = API; else root.BOER = API;
})(this);
