/* =====================================================================
   Industriële chemie (havo/vwo) – het model
   Processen met reactievergelijking, molaire massa's (BINAS-afronding),
   atoomeconomie, rendement, E-factor en een blokschema met recycling.
   ===================================================================== */

export const ATOOM = {H: 1.008, C: 12.01, N: 14.01, O: 16.00, Na: 22.99, S: 32.06, Cl: 35.45, Ca: 40.08, Fe: 55.85};

/* Molaire massa van een formule zoals "Ca(OH)2" of "C2H5OH" */
export function molmassa(f) {
  let i = 0;
  function groep() {
    let m = 0;
    while (i < f.length && f[i] !== ')') {
      let deel;
      if (f[i] === '(') { i++; deel = groep(); i++; }
      else { const r = /^[A-Z][a-z]?/.exec(f.slice(i)); if (!r || !(r[0] in ATOOM)) throw new Error('onbekend: ' + f); deel = ATOOM[r[0]]; i += r[0].length; }
      const n = /^\d+/.exec(f.slice(i)); if (n) i += n[0].length;
      m += deel * (n ? +n[0] : 1);
    }
    return m;
  }
  return groep();
}
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const mooi = f => f.replace(/\d/g, d => SUB[d]);
export const r2 = x => Math.round(x * 100) / 100;
export const r1 = x => Math.round(x * 10) / 10;
export const r0 = x => Math.round(x);
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',');

/* Processen. links/rechts: [coëfficiënt, formule, naam]. gewenst: index in rechts.
   rest: wat er met de andere producten gebeurt. */
export const PROCESSEN = [
  {id: 'ammoniak', naam: 'Ammoniak (Haber-Bosch)', links: [[1, 'N2', 'stikstof'], [3, 'H2', 'waterstof']], rechts: [[2, 'NH3', 'ammoniak']], gewenst: 0,
    voorwaarde: '450 °C, 200 bar, ijzerkatalysator', conversie: 15, scheiding: 'koelen: ammoniak condenseert, N₂ en H₂ blijven gas',
    info: 'Ammoniak is grondstof voor kunstmest. De reactie is een evenwicht: per doorgang reageert maar een klein deel. Daarom worden N₂ en H₂ teruggevoerd.'},
  {id: 'methanol', naam: 'Methanol', links: [[1, 'CO', 'koolstofmonoxide'], [2, 'H2', 'waterstof']], rechts: [[1, 'CH3OH', 'methanol']], gewenst: 0,
    voorwaarde: '250 °C, 50–100 bar, koper/zinkoxide-katalysator', conversie: 25, scheiding: 'koelen: methanol condenseert',
    info: 'Methanol is grondstof voor kunststoffen en brandstoffen. Ook hier een evenwicht met recycling van de gassen.'},
  {id: 'ethanol-h', naam: 'Ethanol uit etheen', links: [[1, 'C2H4', 'etheen'], [1, 'H2O', 'water']], rechts: [[1, 'C2H5OH', 'ethanol']], gewenst: 0,
    voorwaarde: '300 °C, 60 bar, fosforzuur als katalysator', conversie: 5, scheiding: 'destillatie',
    info: 'Additie van water aan etheen. Atoomeconomie 100 %, maar de grondstof komt uit aardolie.'},
  {id: 'ethanol-v', naam: 'Ethanol door vergisting', links: [[1, 'C6H12O6', 'glucose']], rechts: [[2, 'C2H5OH', 'ethanol'], [2, 'CO2', 'koolstofdioxide']], gewenst: 0,
    voorwaarde: '30–35 °C, gist', conversie: 95, scheiding: 'destillatie', bijTekst: 'CO₂ ontwijkt als gas',
    info: 'Vergisting gebruikt een hernieuwbare grondstof, maar bijna de helft van de massa wordt CO₂.'},
  {id: 'waterstof-s', naam: 'Waterstof uit aardgas (stoomreforming)', links: [[1, 'CH4', 'methaan'], [2, 'H2O', 'water']], rechts: [[1, 'CO2', 'koolstofdioxide'], [4, 'H2', 'waterstof']], gewenst: 1,
    voorwaarde: '800 °C, nikkelkatalysator (in twee stappen)', conversie: 70, scheiding: 'CO₂ wordt uitgewassen', bijTekst: 'CO₂ gaat de lucht in of wordt opgeslagen',
    info: 'Bijna alle waterstof wordt zo gemaakt ("grijze waterstof"). Wordt de CO₂ opgeslagen, dan heet het "blauwe waterstof".'},
  {id: 'waterstof-e', naam: 'Waterstof door elektrolyse', links: [[2, 'H2O', 'water']], rechts: [[2, 'H2', 'waterstof'], [1, 'O2', 'zuurstof']], gewenst: 0,
    voorwaarde: 'elektrische stroom, liefst uit zon of wind', conversie: 100, scheiding: 'de gassen ontstaan bij verschillende elektroden', bijTekst: 'zuurstof is een bruikbaar bijproduct',
    info: 'Met groene stroom heet dit "groene waterstof". Kun je de zuurstof verkopen, dan telt die mee als nuttig product.'},
  {id: 'kalk', naam: 'Ongebluste kalk (kalkbranden)', links: [[1, 'CaCO3', 'calciumcarbonaat']], rechts: [[1, 'CaO', 'calciumoxide'], [1, 'CO2', 'koolstofdioxide']], gewenst: 0,
    voorwaarde: '900 °C in een kalkoven', conversie: 100, scheiding: 'CO₂ ontwijkt als gas', bijTekst: 'CO₂ gaat de lucht in',
    info: 'Kalk is nodig voor cement en staal. Bijna de helft van de massa verdwijnt als CO₂.'},
  {id: 'ijzer', naam: 'Ruwijzer (hoogoven)', links: [[1, 'Fe2O3', 'ijzer(III)oxide'], [3, 'CO', 'koolstofmonoxide']], rechts: [[2, 'Fe', 'ijzer'], [3, 'CO2', 'koolstofdioxide']], gewenst: 0,
    voorwaarde: 'ongeveer 1500 °C; CO ontstaat uit cokes', conversie: 100, scheiding: 'vloeibaar ijzer zakt naar beneden, gassen gaan boven weg', bijTekst: 'CO₂ en hoogovengas',
    info: 'Een redoxreactie: CO is de reductor. De staalindustrie is een grote bron van CO₂.'},
  {id: 'zwavelzuur', naam: 'Zwavelzuur', links: [[2, 'SO2', 'zwaveldioxide'], [1, 'O2', 'zuurstof'], [2, 'H2O', 'water']], rechts: [[2, 'H2SO4', 'zwavelzuur']], gewenst: 0,
    voorwaarde: '450 °C, vanadium(V)oxide als katalysator', conversie: 98, scheiding: 'absorptie in zwavelzuur',
    info: 'Het meest gemaakte chemische product ter wereld. Alle atomen komen in het product terecht.'},
  {id: 'ester', naam: 'Ethylethanoaat (verestering)', links: [[1, 'CH3COOH', 'ethaanzuur'], [1, 'C2H5OH', 'ethanol']], rechts: [[1, 'CH3COOC2H5', 'ethylethanoaat'], [1, 'H2O', 'water']], gewenst: 0,
    voorwaarde: 'verwarmen met zwavelzuur als katalysator', conversie: 65, scheiding: 'destillatie', bijTekst: 'water',
    info: 'Een condensatiereactie en een evenwicht. Door water af te voeren verschuift het evenwicht naar rechts.'},
  {id: 'eo-oud', naam: 'Epoxyethaan via chloorhydrine (oud)', links: [[1, 'C2H4', 'etheen'], [1, 'Cl2', 'chloor'], [1, 'Ca(OH)2', 'calciumhydroxide']], rechts: [[1, 'C2H4O', 'epoxyethaan'], [1, 'CaCl2', 'calciumchloride'], [1, 'H2O', 'water']], gewenst: 0,
    voorwaarde: 'twee stappen, kamertemperatuur', conversie: 90, scheiding: 'destillatie', bijTekst: 'calciumchloride en water als afval',
    info: 'De oude route: veel afval (calciumchloride). Vergelijk met de directe oxidatie.'},
  {id: 'eo-nieuw', naam: 'Epoxyethaan via directe oxidatie', links: [[2, 'C2H4', 'etheen'], [1, 'O2', 'zuurstof']], rechts: [[2, 'C2H4O', 'epoxyethaan']], gewenst: 0,
    voorwaarde: '250 °C, zilverkatalysator', conversie: 10, scheiding: 'absorptie in water',
    info: 'De nieuwe route: in principe 100 % atoomeconomie. Een voorbeeld van groene chemie.'},
];
export const proces = id => PROCESSEN.find(p => p.id === id);

export const massaLinks = p => p.links.reduce((s, [c, f]) => s + c * molmassa(f), 0);
export const massaRechts = p => p.rechts.reduce((s, [c, f]) => s + c * molmassa(f), 0);
export const massaGewenst = p => { const [c, f] = p.rechts[p.gewenst]; return c * molmassa(f); };
/* atoomeconomie in procent */
export const atoomeconomie = p => 100 * massaGewenst(p) / massaLinks(p);
/* theoretische opbrengst (g of kg of ton – zelfde eenheid als m) van gewenst product
   uit massa m van beginstof met index i */
export function theoretisch(p, m, i = 0) {
  const [cb, fb] = p.links[i], [cp, fp] = p.rechts[p.gewenst];
  return m / molmassa(fb) * (cp / cb) * molmassa(fp);
}
export const rendement = (werkelijk, theo) => 100 * werkelijk / theo;
/* E-factor: kg afval per kg product */
export const efactor = (inMassa, product) => (inMassa - product) / product;

export function vergelijking(p) {
  const kant = l => l.map(([c, f]) => (c === 1 ? '' : c + ' ') + mooi(f)).join(' + ');
  return `${kant(p.links)} → ${kant(p.rechts)}`;
}

/* Blokschema met recycling in een stationaire toestand.
   P = productie gewenst product (ton per uur), c = conversie per doorgang (%),
   rend = deel van de theoretische opbrengst dat als product wordt verkregen (%).
   Stromen: 1 = verse grondstoffen, 2 = naar de reactor (vers + recycle),
   3 = uit de reactor, 4 = gewenst product, 5 = bijproduct, 6 = recycle. */
export function blokschema(p, P, c) {
  const fr = c / 100;
  const mVers = P / massaGewenst(p) * massaLinks(p);          // massabehoud: vers in = alles uit
  const mBij = mVers - P;
  const mRecycle = fr >= 1 ? 0 : mVers * (1 - fr) / fr;        // niet omgezet deel wordt teruggevoerd
  return {
    s1: mVers, s2: mVers + mRecycle, s3: mVers + mRecycle, s4: P, s5: mBij, s6: mRecycle,
    vers: p.links.map(([cc, f, n]) => ({f, n, m: P / massaGewenst(p) * cc * molmassa(f)})),
    bij: p.rechts.filter((_, i) => i !== p.gewenst).map(([cc, f, n]) => ({f, n, m: P / massaGewenst(p) * cc * molmassa(f)})),
  };
}
/* Welke stoffen zitten in welke stroom (namen) */
export function stromen(p) {
  const begin = p.links.map(x => x[2]), gew = p.rechts[p.gewenst][2], bij = p.rechts.filter((_, i) => i !== p.gewenst).map(x => x[2]);
  const recycle = p.conversie < 100;
  return {
    1: begin, 2: begin, 3: recycle ? [...begin, gew, ...bij] : [gew, ...bij], 4: [gew], 5: bij, 6: recycle ? begin : [],
  };
}

/* ---------- hulp ---------- */
export const kies = a => a[Math.floor(Math.random() * a.length)];
export const hussel = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const tussen = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/* ---------- generatoren voor het leerpad ---------- */
export function genAtoomeconomie() {
  const p = kies(PROCESSEN);
  return {p, mIn: massaLinks(p), mGew: massaGewenst(p), ae: atoomeconomie(p)};
}
export function genRendement() {
  const p = kies(PROCESSEN.filter(q => q.links.length <= 2 || q.id === 'zwavelzuur'));
  const m = tussen(2, 20) * 50;                                  // kg beginstof
  const theo = theoretisch(p, m, 0);
  const rd = tussen(55, 95);
  const werkelijk = Math.round(theo * rd / 100);
  return {p, m, theo, werkelijk, rd: rendement(werkelijk, theo)};
}
export function genEfactor() {
  const prod = tussen(2, 40) * 25, afval = Math.round(prod * (tussen(1, 60) / 10));
  return {prod, afval, inMassa: prod + afval, e: afval / prod};
}
export function genMassabalans() {
  const p = kies(PROCESSEN.filter(q => q.conversie < 100));
  const P = tussen(2, 20) * 5, c = kies([10, 20, 25, 40, 50]);
  return {p, P, c, b: blokschema(p, P, c)};
}
export function genStroom() {
  const p = kies(PROCESSEN.filter(q => q.conversie < 100));
  const s = kies([3, 4, 5, 6].filter(n => stromen(p)[n].length));
  return {p, s, stoffen: stromen(p)[s]};
}
export function genTotaalrendement() {
  const n = tussen(2, 3), r = Array.from({length: n}, () => tussen(70, 98));
  return {r, tot: r.reduce((a, x) => a * x / 100, 100)};
}
