// Cijfers en rekenmodellen voor het lab Randstad, wijk en buurt. Bronnen en vereenvoudigingen staan in het blok Voor de docent.
import { GEBIED } from './gebieden.js';
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/* 1. kaarten van Nederland */
export const DEEL = { noord: ['Noordvleugel', ['CR17', 'CR20', 'CR21', 'CR22', 'CR23', 'CR24']], zuid: ['Zuidvleugel', ['CR25', 'CR26', 'CR27', 'CR28', 'CR29', 'CR30']], rand: ['Randen van het land', ['CR01', 'CR02', 'CR08', 'CR14', 'CR31', 'CR39']] };
export const KAART = { // [naam, plek in GEBIED, eenheid, klassegrenzen, uitleg]
  dicht: ['Inwoners per km²', 3, '', [250, 500, 1000, 1600], 'In de Zuidvleugel wonen de mensen het dichtst op elkaar, vooral rond Den Haag.'],
  groei: ['Groei sinds 2005', 4, '%', [0, 5, 10, 15], 'Flevoland, Groot-Amsterdam en Den Haag groeiden het hardst. Aan de randen kromp de bevolking.'],
  bbp: ['Bbp per inwoner', 5, 'k', [45, 52, 60, 75], 'Groot-Amsterdam steekt overal bovenuit. Ook Utrecht en Eindhoven scoren hoog.'],
  woz: ['Waarde van een huis', 6, 'k', [325, 390, 440, 500], 'Rond Haarlem, het Gooi en Amsterdam zijn huizen het duurst.'],
  oud: ['65-plussers', 7, '%', [17, 20, 23, 25], 'Aan de randen van het land is ruim een kwart 65 jaar of ouder. In de grote steden is dat veel minder.'] };
export const klasse = (k, v) => KAART[k][3].filter(g => v >= g).length;
export function gemiddelde(codes, k) { // gewogen naar inwoners; bij dichtheid inwoners gedeeld door oppervlakte; groei over het totaal
  const R = codes.map(c => GEBIED[c]), i = KAART[k][1], n = R.reduce((s, r) => s + r[2], 0);
  if (k === 'dicht') return n / R.reduce((s, r) => s + r[2] / r[3], 0); if (k === 'groei') { const v = R.reduce((s, r) => s + r[2] / (1 + r[4] / 100), 0); return (n / v - 1) * 100; }
  return R.reduce((s, r) => s + r[2] * r[i], 0) / n;
}

/* 2. voorzieningen en hun drempelwaarde (schets, in inwoners) */
export const VOORZ = [['Kroeg', 600, 3], ['Basisschool', 1000, 4], ['Huisarts', 2200, 6], ['Supermarkt', 3500, 7], ['Bibliotheek', 12000, 12], ['Havo en vwo', 30000, 18], ['Bioscoop', 60000, 25], ['Ziekenhuis', 150000, 40]]; // naam, drempelwaarde, reikwijdte in km
export const klanten = ({ inw, buren }) => inw * (1 + buren * .6);
export const dorp = o => VOORZ.map(([n, d, r]) => { const k = klanten(o), marge = k / d; return { n, d, r, open: marge >= 1, nipt: marge >= 1 && marge < 1.25 }; });

/* 3. steden door de tijd: inwoners x 1000 op 1 januari (CBS), om de vijf jaar vanaf 1950. Plek in kilometers van het rijksdriehoeksnet. */
export const STAD = {
  'Amsterdam': [121, 487, [836, 864, 870, 866, 831, 758, 717, 676, 695, 722, 731, 743, 767, 822, 873, 935]], 'Rotterdam': [92.5, 437, [676, 713, 730, 732, 687, 621, 579, 571, 579, 598, 593, 596, 593, 624, 651, 673]], 'Den Haag': [81, 455, [559, 597, 606, 599, 551, 483, 457, 443, 442, 443, 441, 472, 489, 515, 546, 569]], 'Utrecht': [136.5, 456, [193, 244, 254, 267, 279, 256, 237, 230, 230, 236, 234, 275, 307, 334, 358, 377]] };
export const KERN = {
  'Almere': [143, 487, [0, 0, 0, 0, 0, 0, 0, 40, 71, 105, 143, 175, 188, 197, 212, 230]], 'Zoetermeer': [94, 452.5, [6, 7, 8, 11, 17, 41, 64, 80, 96, 105, 110, 116, 122, 124, 125, 130]], 'Nieuwegein': [133, 448, [0, 0, 0, 0, 0, 20, 37, 55, 59, 58, 63, 61, 61, 61, 63, 67]], 'Houten': [140, 448.5, [3, 3, 3, 6, 7, 8, 9, 16, 26, 31, 33, 44, 48, 49, 50, 51]],
  'Purmerend': [125, 502, [7, 7, 10, 14, 23, 31, 33, 49, 59, 65, 70, 77, 79, 80, 81, 96]], 'Capelle': [100, 438, [8, 9, 11, 16, 26, 34, 42, 54, 58, 60, 64, 65, 65, 66, 67, 69]], 'Haarlemmermeer': [106, 479, [37, 40, 43, 49, 59, 69, 78, 85, 96, 104, 111, 132, 143, 144, 156, 165]] };
export const op = (r, jaar) => { const u = klem((jaar - 1950) / 5, 0, 15), i = Math.min(14, Math.floor(u)); return r[i] + (r[i + 1] - r[i]) * (u - i); };
export const som = (S, jaar) => Object.values(S).reduce((s, [, , r]) => s + op(r, jaar), 0);
export const BELEID = [[1950, 'Wederopbouw', 'Er is woningnood. Steden bouwen flatwijken aan hun rand.'], [1960, 'Spreiden', 'Het Rijk wil de Randstad ontlasten. Diensten en bedrijven verhuizen naar de randen van het land.'], [1972, 'Groeikernen', 'Gezinnen trekken de stad uit. Het Rijk wijst groeikernen aan, zodat het platteland open blijft.'], [1988, 'Compacte stad en Vinex', 'De steden zijn leeggelopen. Nu wordt er in en tegen de stad gebouwd.'], [2008, 'Minder Rijk, meer regio', 'Provincies en gemeenten beslissen meer zelf. Steden groeien hard en huizen worden schaars.'], [2020, 'Het Rijk weer aan zet', 'Er is te weinig ruimte voor alle plannen. Het Rijk maakt opnieuw keuzes voor heel Nederland.']];
export const beleid = j => BELEID.filter(b => j >= b[0]).at(-1);

/* 4. verdeel de polder: 6 kolommen, 4 rijen. Links ligt de stad, rechts een natuurgebied, onder is het laag en nat. */
export const KOL = 6, RIJ = 4, STATION = 7; // vak 7 = rij 1, kolom 1
export const NUT = { gras: ['Boerenland', 'B', '#a9cf83'], wonen: ['Woningen', 'W', '#d98a6a'], werk: ['Bedrijven', 'K', '#8b98a6'], stroom: ['Zon en wind', 'Z', '#f2c94c'], natuur: ['Natuur', 'N', '#3f8a4f'] };
const rij = i => Math.floor(i / KOL), kol = i => i % KOL, naast = i => [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([a, b]) => [rij(i) + a, kol(i) + b]).filter(([a, b]) => a >= 0 && a < RIJ && b >= 0 && b < KOL).map(([a, b]) => a * KOL + b), ver = i => Math.abs(rij(i) - rij(STATION)) + Math.abs(kol(i) - kol(STATION));
export const OPGAVE = { wonen: 6, werk: 2, stroom: 3 };
export function oordeel(v) {
  const van = n => v.map((x, i) => x === n ? i : -1).filter(i => i >= 0), W = van('wonen'), K = van('werk'), Z = van('stroom'), N = van('natuur'), B = van('gras'), c = x => Math.round(klem(x, 0, 100));
  const bij = (L, n) => L.reduce((s, i) => s + naast(i).filter(j => v[j] === n).length, 0), rand = i => kol(i) === KOL - 1;
  return {
    zoeker: c(W.length * 11 + W.filter(i => ver(i) <= 2).length * 5), boer: c(B.length * 9 - Z.length * 0 - (B.filter(i => !naast(i).some(j => v[j] === 'gras')).length) * 6),
    natuur: c(28 + N.length * 13 + N.filter(rand).length * 7 - [...W, ...K].filter(rand).length * 22 - Z.filter(rand).length * 9), buur: c(62 + bij(W, 'natuur') * 6 - bij(W, 'werk') * 14 - bij(W, 'stroom') * 11 - W.filter(i => rij(i) === RIJ - 1).length * 12),
    baas: c(K.length * 24 + K.filter(i => rij(i) === 0).length * 12 + Math.min(W.length, 6) * 3)
  };
}
export const PARTIJ = { zoeker: 'Woningzoeker', boer: 'Boer', natuur: 'Natuurgroep', buur: 'Omwonende', baas: 'Ondernemer' };
export const af = v => Object.entries(OPGAVE).every(([k, n]) => v.filter(x => x === k).length >= n);

/* 5. wijken met cijfers van het CBS (2024) */
export const MAAT = { kind: ['Jonger dan 15', '%', 0, 30], oud: ['65 of ouder', '%', 0, 30], alleen: ['Alleenwonend', '%', 0, 70], een: ['Eengezinswoning', '%', 0, 100], koop: ['Koopwoning', '%', 0, 100], corp: ['Sociale huur', '%', 0, 80], woz: ['Waarde van huis', 'k', 0, 1000], ink: ['Inkomen per inwoner', 'k', 0, 70], auto: ['Auto’s per huishouden', '', 0, 1.5] };
export const WIJK = { // naam, plaats, type, cijfers
  gracht: ['Grachtengordel-West', 'Amsterdam', 'historische binnenstad', { kind: 6, oud: 17, alleen: 62, een: 8, koop: 42, corp: 10, woz: 909, ink: 65.8, auto: .3, dicht: 14804 }], wittevrouwen: ['Wittevrouwen', 'Utrecht', 'wijk van rond 1900, sterk in trek', { kind: 13, oud: 10, alleen: 60, een: 55, koop: 62, corp: 12, woz: 547, ink: 45.7, auto: .4, dicht: 18158 }],
  spangen: ['Spangen', 'Rotterdam', 'arbeiderswijk van rond 1920', { kind: 19, oud: 10, alleen: 43, een: 5, koop: 27, corp: 62, woz: 276, ink: 25.5, auto: .6, dicht: 16675 }], overvecht: ['Overvecht', 'Utrecht', 'flatwijk uit de jaren zestig', { kind: 18, oud: 14, alleen: 52, een: 21, koop: 21, corp: 61, woz: 293, ink: 26.2, auto: .6, dicht: 4310 }],
  stedenwijk: ['Stedenwijk', 'Almere', 'groeikern, rond 1980', { kind: 17, oud: 18, alleen: 40, een: 72, koop: 51, corp: 40, woz: 314, ink: 27.1, auto: .8, dicht: 6697 }], nesselande: ['Nesselande', 'Rotterdam', 'Vinex-wijk', { kind: 21, oud: 12, alleen: 22, een: 69, koop: 75, corp: 18, woz: 578, ink: 43.8, auto: 1.1, dicht: 4576 }],
  aerdenhout: ['Aerdenhout', 'Bloemendaal', 'villawijk', { kind: 19, oud: 26, alleen: 24, een: 84, koop: 85, corp: 4, woz: 1386, ink: 67.4, auto: 1.4, dicht: 850 }], kamerik: ['Kamerik', 'Woerden', 'dorp in het Groene Hart', { kind: 17, oud: 21, alleen: 29, een: 86, koop: 68, corp: 24, woz: 447, ink: 36.7, auto: 1.1, dicht: 145 }], vrieheide: ['Vrieheide-De Stack', 'Heerlen', 'naoorlogse wijk in een krimpgebied', { kind: 15, oud: 17, alleen: 43, een: 73, koop: 47, corp: 37, woz: 163, ink: 25.1, auto: 1, dicht: 2239 }] };
export const NL = { kind: 15, oud: 20, alleen: 40, een: 63, koop: 57, corp: 28, woz: 378, ink: 34.9, auto: .9, dicht: 533 };
export const RAAD = [['nesselande', 'gracht', 'overvecht'], ['spangen', 'aerdenhout', 'nesselande'], ['kamerik', 'wittevrouwen', 'overvecht'], ['gracht', 'spangen', 'kamerik'], ['aerdenhout', 'nesselande', 'stedenwijk'], ['overvecht', 'wittevrouwen', 'kamerik'], ['wittevrouwen', 'spangen', 'stedenwijk']]; // eerste = goede antwoord

/* 7. straat in het donker: prijs, effect op gevoel, factor op meldingen */
export const DING = { lamp: ['Lampen repareren', 1, 14, .85], struik: ['Struiken laag snoeien', 1, 12, .96], raam: ['Woningen aan de straat', 3, 20, .8], vuil: ['Rommel opruimen', 1, 9, .93], camera: ['Camera ophangen', 2, 5, .93], buurt: ['Speeltuin en buurtfeest', 2, 14, .9] };
export const GELD = 6, WANDEL = { meisje: ['Meisje van 16', 24], man: ['Man van 35', 48], oma: ['Vrouw van 80', 28] };
export const straat = (k, wie) => ({ gevoel: Math.round(klem(WANDEL[wie][1] + k.reduce((s, d) => s + DING[d][2], 0) * (wie === 'man' ? .7 : 1), 0, 100)), meldingen: Math.round(40 * k.reduce((s, d) => s * DING[d][3], 1)), kosten: k.reduce((s, d) => s + DING[d][1], 0) });

/* 8. slopen en nieuw bouwen: 60 huishoudens, inkomen x 1000 euro */
export const LOON = [24, 38, 64], BEGIN = [42, 14, 4];
export function vernieuw({ sloop, bouw, hulp }) { // sloop in procenten; bouw: huur | mix | duur
  const weg = Math.round(60 * sloop / 100), wegLaag = Math.min(BEGIN[0], Math.round(weg * .8)), wegMid = weg - wegLaag, goed = bouw === 'huur' ? 1 : bouw === 'mix' ? .4 : 0, terug = Math.round(weg * goed * .8), nieuwLaag = Math.round(weg * goed) - terug, nieuwRijk = weg - terug - nieuwLaag;
  const terugLaag = Math.min(wegLaag, terug), blijfLaag = BEGIN[0] - wegLaag + terugLaag, blijfMid = BEGIN[1] - wegMid + (terug - terugLaag), stap = hulp === 'ja' ? Math.round(blijfLaag * .3) : 0, oud = [blijfLaag - stap, blijfMid + stap, BEGIN[2]], nieuw = [nieuwLaag, Math.round(nieuwRijk * .4), nieuwRijk - Math.round(nieuwRijk * .4)];
  const gem = a => a.reduce((s, n, i) => s + n * LOON[i], 0) / a.reduce((s, n) => s + n, 0), wijk = oud.map((n, i) => n + nieuw[i]), vertrek = weg - terug; return { oud, nieuw, wijk, vertrek, vertrekLaag: wegLaag - terugLaag, gemWijk: gem(wijk), gemOud: gem(oud), gemBegin: gem(BEGIN), nieuwRijk };
}

/* 9. een gebied tot leven brengen: mensen op straat per uur en per gebouw */
export const SOORT = { leeg: ['Leeg', '#c7ccd3', () => 0], wonen: ['Woningen', '#d98a6a', u => u >= 7 && u < 9 ? 9 : u >= 9 && u < 16 ? 3 : u >= 16 && u < 22 ? 7 : u >= 22 || u < 1 ? 2 : u === 6 ? 4 : 0], kantoor: ['Kantoren', '#8b98a6', u => u === 8 || u === 17 ? 14 : u === 12 ? 10 : u > 8 && u < 17 ? 2 : u === 18 ? 5 : 0], school: ['School', '#6fa7d6', u => u === 8 || u === 15 ? 16 : u === 12 ? 8 : u > 8 && u < 15 ? 2 : 0], horeca: ['Cafés', '#c4568a', u => u >= 12 && u < 17 ? 4 : u >= 17 && u < 23 ? 11 : u >= 23 || u < 1 ? 8 : 0], winkel: ['Winkels', '#f2c94c', u => u >= 10 && u < 18 ? 8 : u === 18 ? 4 : 0], park: ['Park', '#5aa552', u => u >= 7 && u < 10 ? 3 : u >= 10 && u < 20 ? 5 : u === 20 ? 2 : 0] };
export const druk = (g, u) => g.reduce((s, k) => s + SOORT[k][2](u), 0);
export const levend = g => { const D = [...Array(24)].map((_, u) => druk(g, u)); return { D, uren: D.filter((d, u) => u >= 7 && u < 23 && d >= 15).length, top: Math.max(...D), stil: D.slice(18, 23).filter(d => d < 15).length }; };
export const FUNCTIES = Object.keys(SOORT).slice(1), startgebied = () => Array(6).fill('leeg');
