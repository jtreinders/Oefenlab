// Gegevens en rekenregels van Koude Oorlog. Geen pagina-code: ook te testen in node (bronnen/koude-oorlog/tests).

// Later komen havo en vwo erbij (context Duitsland in Europa 1918-1991): voeg ze hier en in de knoppen van index.html toe.
export const NIVEAUS = [
  {id: 'basis', naam: 'basis'},
  {id: 'kader', naam: 'kader', extra: 'containment en de Hongaarse opstand'},
  {id: 'gt', naam: 'gl/tl', extra: 'containment, de Hongaarse opstand en de Praagse Lente'}
];

/* ---------- De kaart van Europa per jaar ---------- */

export const JAREN = [
  {jaar: 1945, titel: 'De oorlog is voorbij', tekst: 'Duitsland is verslagen en wordt bezet. In het oosten staat het leger van de Sovjet-Unie. In het westen staan de legers van Amerika, Groot-Brittannië en Frankrijk.'},
  {jaar: 1947, titel: 'Het IJzeren Gordijn', tekst: 'Europa is verdeeld. Amerika biedt hulp aan met het Marshallplan. De landen in het oosten mogen van Moskou niet meedoen.'},
  {jaar: 1948, titel: 'Blokkade van Berlijn', tekst: 'De Sovjet-Unie sluit de wegen en het spoor naar West-Berlijn af. Joegoslavië is communistisch, maar gehoorzaamt niet meer aan Moskou.'},
  {jaar: 1949, titel: 'De NAVO en twee Duitslanden', tekst: 'Westerse landen sluiten een militair bondgenootschap: de NAVO. Duitsland wordt verdeeld in de BRD (west) en de DDR (oost).'},
  {jaar: 1955, titel: 'Het Warschaupact', tekst: 'De BRD wordt lid van de NAVO. De Sovjet-Unie richt met zeven andere landen het Warschaupact op. Nu staan er twee legers tegenover elkaar.'},
  {jaar: 1956, titel: 'De Hongaarse opstand', tekst: 'In Boedapest komen mensen in opstand. Tanks van de Sovjet-Unie slaan de opstand neer.'},
  {jaar: 1961, titel: 'De Berlijnse Muur', tekst: 'De DDR bouwt een muur rond West-Berlijn. Vluchten naar het westen wordt bijna onmogelijk.'},
  {jaar: 1962, titel: 'De Cubacrisis', tekst: 'In Europa verandert er niets. De crisis is op Cuba, dicht bij Amerika. Bekijk daarvoor het onderdeel Raketten bij Cuba.'},
  {jaar: 1968, titel: 'De Praagse Lente', tekst: 'Tsjechoslowakije wil meer vrijheid. Legers van het Warschaupact vallen het land binnen.'},
  {jaar: 1989, titel: 'De Muur valt', tekst: 'In Oost-Europa verliezen communistische leiders hun macht. Op 9 november gaat de Berlijnse Muur open.'},
  {jaar: 1990, titel: 'Eén Duitsland', tekst: 'De DDR houdt op te bestaan. Oost- en West-Duitsland zijn vanaf 3 oktober weer één land. Dat land hoort bij de NAVO.'},
  {jaar: 1991, titel: 'Het einde van de Sovjet-Unie', tekst: 'Het Warschaupact stopt. In december valt de Sovjet-Unie uiteen in vijftien landen. De Koude Oorlog is voorbij.'}
];

export const NAMEN = {ddr: 'DDR', brd: 'BRD', cs: 'Tsjechoslowakije', yu: 'Joegoslavië', be: 'België', nl: 'Nederland', lu: 'Luxemburg', fr: 'Frankrijk',
  gb: 'Groot-Brittannië', ie: 'Ierland', dk: 'Denemarken', no: 'Noorwegen', se: 'Zweden', fi: 'Finland', is: 'IJsland', es: 'Spanje', pt: 'Portugal',
  it: 'Italië', gr: 'Griekenland', tr: 'Turkije', ch: 'Zwitserland', at: 'Oostenrijk', pl: 'Polen', hu: 'Hongarije', ro: 'Roemenië', bg: 'Bulgarije', al: 'Albanië'};

// Jaar van toetreding tot de NAVO (Amerika en Canada, ook lid sinds 1949, liggen buiten de kaart).
const NAVO = {be: 1949, nl: 1949, lu: 1949, fr: 1949, gb: 1949, dk: 1949, no: 1949, is: 1949, it: 1949, pt: 1949, gr: 1952, tr: 1952, brd: 1955, es: 1982, ddr: 1990};
const PACT = ['ddr', 'pl', 'cs', 'hu', 'ro', 'bg', 'al'];   // en de Sovjet-Unie

/* Bij welk blok hoort een land aan het eind van dat jaar?
   navo | pact | west (Westen, nog geen NAVO) | oost (invloed van Moskou, nog geen pact) | eigen (communistisch, niet onder Moskou) | geen | nieuw */
export function blok(land, jaar) {
  const su = land.startsWith('su-');
  if (jaar >= 1991 && su) return 'nieuw';
  if (NAVO[land] <= jaar) return 'navo';
  if (land === 'yu') return jaar < 1948 ? 'oost' : jaar < 1991 ? 'eigen' : 'geen';
  if (land === 'al' && jaar >= 1968) return jaar < 1991 ? 'eigen' : 'geen';
  if (su || PACT.includes(land)) return jaar >= 1991 ? 'geen' : jaar >= 1955 ? 'pact' : 'oost';
  if (NAVO[land] && land !== 'es') return 'west';
  return 'geen';
}
export const BLOKNAAM = {navo: 'NAVO', pact: 'Warschaupact', west: 'Westen, nog geen NAVO', oost: 'onder invloed van de Sovjet-Unie', eigen: 'communistisch, maar niet onder Moskou', geen: 'geen blok', nieuw: 'was deel van de Sovjet-Unie'};

/* ---------- De luchtbrug ---------- */

export const NODIG = 4500;       // ton per dag, doel in de zomer van 1948
export const VLIEGTUIGEN = {c47: {naam: 'C-47 (klein)', ton: 2.5}, c54: {naam: 'C-54 (groot)', ton: 10}};
export function luchtbrug(vluchten, soort) {
  const ton = vluchten * VLIEGTUIGEN[soort].ton;
  return {ton, genoeg: ton >= NODIG, deel: ton / NODIG, seconden: Math.round(86400 / vluchten), nodig: Math.ceil(NODIG / VLIEGTUIGEN[soort].ton)};
}

/* ---------- Raketten ---------- */

export function afstand([lon1, lat1], [lon2, lat2]) {
  const r = Math.PI / 180, a = Math.sin((lat2 - lat1) * r / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lon2 - lon1) * r / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}
export function cirkel([lon, lat], km, n = 90) {
  const r = Math.PI / 180, d = km / 6371, uit = [];
  for (let i = 0; i <= n; i++) {
    const h = i / n * 2 * Math.PI, y = Math.asin(Math.sin(lat * r) * Math.cos(d) + Math.cos(lat * r) * Math.sin(d) * Math.cos(h));
    uit.push([lon + Math.atan2(Math.sin(h) * Math.sin(d) * Math.cos(lat * r), Math.cos(d) - Math.sin(lat * r) * Math.sin(y)) / r, y / r]);
  }
  return uit;
}
export const RAKETTEN = {
  r12: {naam: 'R-12 op Cuba', van: 'Cuba', land: 'de Sovjet-Unie', plek: [-83.3, 22.7], km: 2000, bounds: [-126, 6, -56, 50], tekst: 'Deze raketten stonden echt op Cuba.'},
  r14: {naam: 'R-14 op Cuba', van: 'Cuba', land: 'de Sovjet-Unie', plek: [-83.3, 22.7], km: 4500, bounds: [-126, 6, -56, 50], tekst: 'Deze raketten waren gepland. Ze zijn nooit op Cuba aangekomen.'},
  jupiter: {naam: 'Jupiter in Turkije', van: 'Turkije', land: 'Amerika', plek: [27.2, 38.4], km: 2400, bounds: [0, 28, 66, 63], tekst: 'Amerika had deze raketten al in Turkije staan, vlak bij de Sovjet-Unie.'}
};
export const STEDEN = {
  Cuba: [['Miami', [-80.2, 25.8]], ['Dallas', [-96.8, 32.8]], ['Washington', [-77, 38.9]], ['New York', [-74, 40.7]], ['Chicago', [-87.6, 41.9]], ['Los Angeles', [-118.2, 34.1]]],
  Turkije: [['Kiev', [30.5, 50.45]], ['Moskou', [37.6, 55.75]], ['Leningrad', [30.3, 59.9]], ['Stalingrad', [44.5, 48.7]], ['Bakoe', [49.9, 40.4]]]
};
export const bereik = raket => STEDEN[RAKETTEN[raket].van].map(([naam, plek]) => {
  const km = Math.round(afstand(RAKETTEN[raket].plek, plek) / 50) * 50;
  return {naam, plek, km, raak: km <= RAKETTEN[raket].km};
});

/* ---------- Dertien dagen in oktober 1962 ---------- */

export const DAGEN = [
  [14, 'Foto’s uit de lucht', 'Een Amerikaans spionagevliegtuig maakt foto’s van Cuba. Daarop zijn lanceerplaatsen te zien.'],
  [16, 'Kennedy hoort het nieuws', 'President Kennedy krijgt de foto’s te zien. Hij overlegt in het geheim. De dertien dagen beginnen.'],
  [22, 'Kennedy op televisie', 'Kennedy vertelt de wereld over de raketten. Hij kondigt een zeeblokkade aan.'],
  [24, 'De blokkade begint', 'Amerikaanse schepen liggen in een boog om Cuba. Schepen van de Sovjet-Unie stoppen of keren om.'],
  [26, 'Een brief uit Moskou', 'Chroesjtsjov stelt een ruil voor: raketten weg, als Amerika belooft Cuba niet aan te vallen.'],
  [27, 'De gevaarlijkste dag', 'Boven Cuba wordt een Amerikaans vliegtuig neergeschoten. In het geheim praten ze ook over de raketten in Turkije.'],
  [28, 'Afspraak', 'Chroesjtsjov haalt de raketten weg. Een kernoorlog is voorkomen.']
];
export const dagBij = dag => DAGEN.filter(([d]) => d <= dag).at(-1);

/* ---------- Kernwapens (Federation of American Scientists via Our World in Data, afgerond op honderdtallen) ---------- */

export const WAPENS = [[1945, 0, 0], [1950, 300, 0], [1955, 2400, 200], [1960, 18600, 1600], [1962, 25500, 3300], [1965, 31100, 6100], [1970, 26000, 11700], [1975, 27500, 19200], [1980, 24100, 30700], [1986, 23300, 40200], [1991, 19000, 29200]];

/* ---------- Stemmen in de Veiligheidsraad (regels vanaf 1966: vijftien leden, negen stemmen nodig) ---------- */

export const VAST = [['vs', 'VS'], ['su', 'Sovjet-Unie'], ['vk', 'Groot-Brittannië'], ['fr', 'Frankrijk'], ['cn', 'China']];
export function stemming(vast, andere) {
  const voor = VAST.filter(([id]) => vast[id] === 'voor').length + andere, veto = VAST.filter(([id]) => vast[id] === 'tegen').map(([, naam]) => naam);
  return {voor, veto, aangenomen: voor >= 9 && !veto.length, reden: veto.length ? 'veto' : voor >= 9 ? 'ja' : 'te-weinig'};
}
