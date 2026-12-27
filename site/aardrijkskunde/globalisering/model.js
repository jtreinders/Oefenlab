// Rekenmodellen van het lab Globalisering. Getallen met een bron staan in de docentuitleg; verzonnen getallen heten in het lab ook zo.
/* 1. Reistijd Amsterdam–Jakarta in dagen */
export const REIS = [
  { jaar: 1650, naam: 'zeilschip', dagen: 240, tijd: 'ongeveer 8 maanden' },
  { jaar: 1910, naam: 'stoomschip', dagen: 35, tijd: '4 tot 6 weken' },
  { jaar: 1930, naam: 'propellervliegtuig', dagen: 10, tijd: 'ongeveer 10 dagen' },
  { jaar: 2026, naam: 'straalvliegtuig', dagen: 16 / 24, tijd: 'ongeveer 16 uur' }
];
export const LOOP = { km: 12, uur: 12 / 4 }; // dorp zonder weg: 12 km te voet, 4 km per uur, in elk jaar gelijk
export const krimp = i => REIS[i].dagen / REIS[0].dagen;
/* 2. Container van 40 voet: waarde per stuk in euro en aantal stuks (afgerond, verzonnen voorbeeld) */
export const WAAR = {
  shirt: { naam: 'T-shirts', stuk: 'T-shirt', waarde: 6, aantal: 35000 }, fiets: { naam: 'fietsen', stuk: 'fiets', waarde: 300, aantal: 250 },
  tv: { naam: 'televisies', stuk: 'televisie', waarde: 400, aantal: 300 }, steen: { naam: 'bakstenen', stuk: 'baksteen', waarde: .5, aantal: 13000 }
};
export const vracht = (w, tarief) => { const per = tarief / WAAR[w].aantal; return { per, deel: per / WAAR[w].waarde }; };
/* 3. Van Shenzhen naar Rotterdam. Afstand en tijd over zee: UNCTAD (2024). Prijzen per kilo zijn afgeronde voorbeelden. */
export const ROUTE = {
  suez: { naam: 'Schip door het Suezkanaal', kort: 'Suez', dagen: 31, km: 18500, prijs: .2 }, kaap: { naam: 'Schip om de Kaap', kort: 'de Kaap', dagen: 41, km: 24100, prijs: .28 },
  trein: { naam: 'Trein door Azië', kort: 'trein', dagen: 16, km: 11500, prijs: .8 }, vlieg: { naam: 'Vliegtuig', kort: 'vliegtuig', dagen: 3, km: 9500, prijs: 4 }
};
export const LADING = {
  jas: { naam: 'Winterjassen, nodig over 10 weken', max: 70, waarde: 30 }, mobiel: { naam: 'Nieuwe telefoons, nodig over 3 weken', max: 21, waarde: 900 },
  onderdeel: { naam: 'Machineonderdeel, de fabriek ligt stil', max: 5, waarde: 200 }, zand: { naam: 'Speelzand, nodig over 10 weken', max: 70, waarde: .1 }
};
export function keur(lading, route, dicht) { const l = LADING[lading], r = ROUTE[route]; if (route === 'suez' && dicht) return 'dicht'; if (r.dagen > l.max) return 'laat'; if (r.prijs > l.waarde * .25) return 'duur';
  const beter = Object.entries(ROUTE).some(([k, x]) => !(k === 'suez' && dicht) && x.dagen <= l.max && x.prijs < r.prijs); return beter ? 'kan' : 'goed'; }
/* 4. Waar maak je een product? Drie verzonnen landen, kosten per product in euro */
export const LAND = { centrum: { naam: 'Centria', soort: 'centrum', loon: 30, prod: 1, vervoer: 0, extra: 0 }, semi: { naam: 'Semia', soort: 'semiperiferie', loon: 6, prod: .8, vervoer: 1, extra: 0 }, peri: { naam: 'Perifa', soort: 'periferie', loon: 2, prod: .55, vervoer: 1.4, extra: 8 } };
export function kosten(k, { uren, loonSemi = 6, vervoer = 2, heffing = 0, robot = 0 }) {
  const l = LAND[k], u = uren * (1 - robot / 100), loon = (k === 'semi' ? loonSemi : l.loon) * u / l.prod, machine = robot / 100 * uren * 5, v = l.vervoer * vervoer, h = k === 'centrum' ? 0 : (loon + machine + l.extra) * heffing / 100;
  return { loon, machine, vervoer: v, extra: l.extra, heffing: h, totaal: loon + machine + v + l.extra + h };
}
export const goedkoopst = o => Object.keys(LAND).reduce((a, b) => kosten(b, o).totaal < kosten(a, o).totaal - 1e-9 ? b : a);
/* 5. Ruilvoet: prijsindex export gedeeld door prijsindex import */
export const ruilvoet = (koffie, tractor) => 100 * koffie / tractor;
export const zakken = (koffie, tractor, branden) => Math.round(120 * tractor / koffie / (branden ? 3 : 1));
/* 6. Aandeel in de wereldexport van goederen, in procenten. Wereldbank, TX.VAL.MRCH.CD.WT, versie 16-12-2026 */
export const EXPORT = { 1970: [.8, 14.3, 11.3, 6.4, 6.4], 1980: [.9, 11.4, 9.8, 6.6, 5.6], 1990: [1.8, 11.4, 12.2, 8.3, 5.3], 2000: [3.8, 12.1, 8.5, 7.4, 4.4], 2010: [10.3, 8.3, 8.2, 5, 2.7], 2020: [14.6, 8, 7.8, 3.6, 2.3], 2025: [14.3, 8.3, 6.7, 2.8, 2.1] };
export const WIE = ['China', 'Verenigde Staten', 'Duitsland', 'Japan', 'Verenigd Koninkrijk'];
export const TIJD = [
  { jaar: 1500, kop: 'Portugal en Spanje', orde: 'twee zeemachten', centra: [[-9, 39, 26], [-4, 40, 26]], lijn: [[[-9, 38], [-20, 15], [10, -30], [30, -34], [60, 5], [75, 12]], [[-6, 36], [-40, 22], [-75, 18]]], t: 'In 1494 verdeelden ze de wereld buiten Europa op papier. Spanje nam vooral Amerika. Portugal zeilde om Afrika heen naar Azië. Goud, zilver en specerijen gingen naar Europa.' },
  { jaar: 1650, kop: 'Nederland', orde: 'hegemoniale staat', centra: [[5, 52, 28]], lijn: [[[4, 52], [-18, 20], [15, -35], [80, -30], [106, -6]], [[4, 52], [-18, 20], [-3, 5], [-52, 5]]], t: 'De Republiek leidde de wereldhandel met schepen, geld en geweld. De VOC stichtte handelsposten in Azië. In het Atlantisch gebied verdienden Nederlanders aan slavenhandel en plantages.' },
  { jaar: 1880, kop: 'Groot-Brittannië', orde: 'hegemoniale staat', centra: [[-1, 52, 40]], lijn: [[[-1, 50], [-8, 38], [15, 36], [33, 29], [45, 12], [75, 15], [104, 2], [115, 21]], [[-1, 52], [-40, 48], [-74, 41]], [[75, 12], [115, -34], [151, -34]]], t: 'De industriële revolutie vroeg grondstoffen en klanten. Stoomschip, telegraaf en Suezkanaal hielden het rijk bijeen. Vanaf 1884 verdeelden Europese landen ook Afrika.' },
  { jaar: 1960, kop: 'Verenigde Staten en Sovjet-Unie', orde: 'bipolaire wereld', centra: [[-95, 39, 42], [45, 56, 34]], lijn: [[[-74, 41], [-30, 50], [2, 49]], [[-122, 37], [-179, 45]], [[179, 45], [140, 36]], [[37, 56], [20, 52]]], t: 'Europa was verzwakt en de koloniën werden zelfstandig. Twee grootmachten stonden tegenover elkaar, elk met eigen bondgenoten.' },
  { jaar: 1995, kop: 'Verenigde Staten', orde: 'unipolaire wereld', centra: [[-95, 39, 50]], lijn: [[[-74, 41], [-30, 50], [2, 49]], [[-122, 37], [-179, 45]], [[179, 45], [140, 36]], [[-95, 30], [-70, 0], [-47, -23]]], t: 'De Sovjet-Unie viel in 1991 uiteen. Er bleef één supermacht over. Vrijhandel werd bijna overal de norm.' },
  { jaar: 2025, kop: 'Meerdere machtscentra', orde: 'multipolaire wereld', centra: [[-95, 39, 38], [112, 34, 38], [8, 49, 30], [78, 22, 22]], lijn: [[[-74, 41], [-30, 50], [2, 49]], [[-122, 37], [-179, 45]], [[179, 45], [122, 31]], [[122, 30], [104, 2], [80, 4], [45, 12], [33, 29], [-6, 36], [4, 52]]], t: 'China is de grootste exporteur en investeert in veel landen. Ook de EU en India tellen mee. De VS zijn nog heel machtig, maar niet meer alleen.' }
];
