/* =====================================================================
   Enzymen – inhoudelijke kern (geen DOM).
   - enzymen met (ongeveer) optimum en denaturatietemperatuur
   - modellen voor temperatuur, pH, verzadiging en energiediagram
   - vraaggeneratoren voor het leerpad en examenopgaven in examenstijl
   Dit bestand importeert niets; de tests laden het als ES-module.
   ===================================================================== */

/* ---------- getallen ---------- */
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
const SUP_TERUG = Object.fromEntries(Object.entries(SUP).map(([a, b]) => [b, a]));
export function fmt(x, dec = 2) {
  if (!Number.isFinite(x)) return '–';
  return (Math.abs(x) < 0.5 * 10 ** -dec ? 0 : x).toFixed(dec).replace('-', '−').replace('.', ',');
}
export function fmtSig(x, sig = 3) {
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= 4 || e <= -3) {
    let m = Number((x / 10 ** e).toPrecision(sig)), ee = e;
    if (Math.abs(m) >= 10) { m /= 10; ee++; }
    return m.toFixed(sig - 1).replace('.', ',').replace('-', '−') + ' × 10' + String(ee).split('').map(c => SUP[c]).join('');
  }
  return x.toFixed(Math.max(0, sig - 1 - e)).replace('.', ',').replace('-', '−');
}
export function parseGetal(invoer) {
  if (typeof invoer !== 'string') return null;
  let s = invoer.trim();
  if (!s) return null;
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => '^' + [...m].map(c => SUP_TERUG[c]).join(''));
  s = s.replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/,/g, '.');
  const m = s.match(/^([-+]?(?:\d+\.?\d*|\.\d+))(?:(?:e|E)([-+]?\d+)|(?:[x×·*])10\^?\(?([-+]?\d+)\)?)?/);
  if (!m) return null;
  const exp = m[2] ?? m[3];
  const w = exp !== undefined ? Number(m[1]) * 10 ** Number(exp) : Number(m[1]);
  return Number.isFinite(w) ? w : null;
}
export function klopt(w, antwoord, tol = 0.02, abs = false) {
  if (w === null || !Number.isFinite(w)) return false;
  if (abs) return Math.abs(w - antwoord) <= tol + 1e-9;
  if (antwoord === 0) return Math.abs(w) <= 1e-9;
  return Math.abs(w - antwoord) <= Math.abs(antwoord) * tol + 1e-12;
}
export function maakToeval(zaad = Date.now()) {
  let s = (zaad >>> 0) || 1;
  const r = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.kies = arr => arr[Math.floor(r() * arr.length)];
  r.schud = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}

/* ---------- enzymen ----------
   optT: temperatuur met de hoogste activiteit (ongeveer); Tm: boven deze temperatuur denatureert het enzym snel;
   optPh en breedtePh: pH-optimum en breedte van de pH-curve. Orde van grootte, geen meetwaarden.
   vorm: welke 'sleutel' in het actieve centrum past (voor het beeld). */
export const ENZYMEN = {
  amylase: { naam: 'speekselamylase', waar: 'speeksel', optT: 37, Tm: 41, optPh: 7.0, breedtePh: 1.3, substraat: 'zetmeel', product: 'maltose', reactie: 'zetmeel + water → maltose', vorm: 'vierkant', kleur: '#7aa3d8', pKleur: ['#f4a261', '#f4a261'] },
  pepsine: { naam: 'pepsine', waar: 'maag', optT: 37, Tm: 41, optPh: 2.0, breedtePh: 1.0, substraat: 'eiwit', product: 'peptiden', reactie: 'eiwit + water → peptiden', vorm: 'driehoek', kleur: '#86b98b', pKleur: ['#e7a6c8', '#e7a6c8'] },
  lactase: { naam: 'lactase', waar: 'dunne darm', optT: 37, Tm: 41, optPh: 6.5, breedtePh: 1.2, substraat: 'lactose', product: 'glucose + galactose', reactie: 'lactose + water → glucose + galactose', vorm: 'halfrond', kleur: '#a99be0', pKleur: ['#f4a261', '#9fd6a6'] },
  katalase: { naam: 'katalase', waar: 'lever en aardappel', optT: 37, Tm: 41, optPh: 7.0, breedtePh: 1.6, substraat: 'waterstofperoxide', product: 'water + zuurstof', reactie: '2 H₂O₂ → 2 H₂O + O₂', vorm: 'vierkant', kleur: '#e2a77c', pKleur: ['#9fd3ee', '#ffffff'], gas: true },
  thermo: { naam: 'protease van een heetwaterbacterie', waar: 'hete bronnen', optT: 75, Tm: 79, optPh: 7.5, breedtePh: 1.4, substraat: 'eiwit', product: 'peptiden', reactie: 'eiwit + water → peptiden', vorm: 'driehoek', kleur: '#d39bc0', pKleur: ['#e7a6c8', '#e7a6c8'] }
};
export const ENZYM_IDS = Object.keys(ENZYMEN);

/* ---------- modellen ---------- */
/** Fractie van de enzymmoleculen in de juiste vorm (0–1): zakt steil rond Tm. */
export const natief = (T, e) => 1 / (1 + Math.exp((T - e.Tm) / 2.2));
/** Snelheid per actief enzym: neemt toe met temperatuur (botsingen, energie). Ruwweg × 2 per 10 °C. */
export const omzetFactor = (T, e) => 2 ** ((T - e.optT) / 10);
/** Activiteit in % van het maximum bij korte meting (temperatuurcurve, scheef: langzaam omhoog, steil omlaag). */
export function activiteitT(T, e) {
  const ruw = t => omzetFactor(t, e) * natief(t, e);
  let max = 0;
  for (let t = 0; t <= 100; t += 0.5) max = Math.max(max, ruw(t));
  return ruw(T) / max;
}
/** Activiteit bij een pH, 0–1. */
export const activiteitPh = (pH, e) => Math.exp(-(((pH - e.optPh) / e.breedtePh) ** 2));
/* Zure en basische zijgroepen (pKz bij 25 °C, zoals in de gangbare tabel van aminozuren).
   plus: de zure vorm is positief (NH₃⁺-achtig); min: de basische vorm is negatief (COO⁻-achtig). */
export const ZIJGROEPEN = {
  asp: { naam: 'asparaginezuur', pKz: 3.9, zuur: '–COOH', base: '–COO⁻', soort: 'min' },
  glu: { naam: 'glutaminezuur', pKz: 4.3, zuur: '–COOH', base: '–COO⁻', soort: 'min' },
  his: { naam: 'histidine', pKz: 6.0, zuur: '–His-H⁺', base: '–His', soort: 'plus' },
  cys: { naam: 'cysteïne', pKz: 8.3, zuur: '–SH', base: '–S⁻', soort: 'min' },
  lys: { naam: 'lysine', pKz: 10.8, zuur: '–NH₃⁺', base: '–NH₂', soort: 'plus' },
  tyr: { naam: 'tyrosine', pKz: 10.9, zuur: '–OH', base: '–O⁻', soort: 'min' },
  arg: { naam: 'arginine', pKz: 12.5, zuur: '–Arg-H⁺', base: '–Arg', soort: 'plus' }
};
/** Fractie van een zijgroep in de basische vorm bij een pH. */
export const fractieBase = (pH, pKz) => 1 / (1 + 10 ** (pKz - pH));
/** Model: het enzym werkt als zijgroep 1 in de basische (negatieve) vorm is en zijgroep 2 in de zure (positieve) vorm. */
export const activiteitGroepen = (pH, g1, g2) => fractieBase(pH, ZIJGROEPEN[g1].pKz) * (1 - fractieBase(pH, ZIJGROEPEN[g2].pKz));
/** Verzadiging: beginsnelheid bij [S] (zelfde vorm als vroeger: Vmax·[S]/(Km+[S])). */
export function beginsnelheid({ substraat, enzym, km = 2, kcat = 5 }) {
  for (const [k, v] of Object.entries({ substraat, enzym, km, kcat })) if (!Number.isFinite(v) || v < 0 || (k === 'km' && v === 0)) throw new RangeError(k);
  const vmax = kcat * enzym;
  return { v: vmax * substraat / (km + substraat), vmax, km };
}
/** Energiediagram in kJ/mol; voorbeeldwaarden. */
export const ENERGIE = { begin: 60, eind: 25, topZonder: 135, topMet: 90 };
export const ea = (E, met) => (met ? E.topMet : E.topZonder) - E.begin;
export const reactieEnergie = E => E.eind - E.begin;

/* =====================================================================
   LEERPAD
   ===================================================================== */
export const LEVELS = [
  { id: 1, groep: 'Hoe werkt een enzym?', title: 'Enzym, substraat en product', ex: 'E + S → ES → E + P', desc: 'Wat is het substraat, het enzym-substraatcomplex en het product? Wat gebeurt er met het enzym?' },
  { id: 2, groep: 'Hoe werkt een enzym?', title: 'Past het in het actieve centrum?', ex: 'sleutel-slot · spiegelbeeld', desc: 'Kies welk deeltje in het actieve centrum past. Let ook op spiegelbeelden.' },
  { id: 3, groep: 'Hoe werkt een enzym?', title: 'Activeringsenergie', ex: 'Eₐ met en zonder enzym', desc: 'Lees een energiediagram af. Wat verandert een enzym wel en wat niet?' },
  { id: 4, groep: 'Omstandigheden', title: 'Temperatuur en pH', ex: 'optimum · denaturatie', desc: 'Voorspel de activiteit bij een andere temperatuur of pH. Is het effect blijvend?' },
  { id: 5, groep: 'Omstandigheden', title: 'pH en zijgroepen', ex: 'pH = pKz → 50 % –COO⁻', desc: 'Waarom werkt een enzym niet bij elke pH? Reken met pKz-waarden van zijgroepen.' },
  { id: 6, groep: 'Omstandigheden', title: 'Remmers', ex: 'remmer bezet het actieve centrum', desc: 'Wat doet een remmer? Wat helpt ertegen? Ook: de allosterische plek en een keten die zichzelf remt.' },
  { id: 7, groep: 'Omstandigheden', title: 'Reactiesnelheid en grafieken', ex: 'helling = snelheid', desc: 'Kies de juiste grafiek, bereken een beginsnelheid en herken verzadiging.' },
  { id: 8, groep: 'Enzymen zijn eiwitten', title: 'Eiwitstructuur en denaturatie', ex: 'primair · secundair · tertiair', desc: 'Welke structuur gaat kapot bij denaturatie? Tel peptidebindingen.' },
  { id: 9, groep: 'Alles samen', title: 'Alles door elkaar', ex: 'enzym · omstandigheden · eiwit', desc: 'Vragen uit alle onderdelen door elkaar.' }
];

const keuzeStap = (vraag, goedeTekst, afleiders, r, extra = {}) => {
  const lijst = afleiders.map(a => (typeof a === 'string' ? { t: a } : a)).filter(a => a.t !== goedeTekst);
  const uniek = []; for (const a of lijst) if (!uniek.some(u => u.t === a.t)) uniek.push(a);
  const items = r.schud([{ t: goedeTekst, ok: true }, ...uniek]);
  const fout = {};
  items.forEach((it, i) => { if (!it.ok && it.uitleg) fout[i] = it.uitleg; });
  return { soort: 'keuze', vraag, opties: items.map(i => i.t), goed: items.findIndex(i => i.ok), fout, ...extra };
};
const groot = s => s[0].toUpperCase() + s.slice(1);

function vraag1(r) {
  const id = r.kies(ENZYM_IDS), e = ENZYMEN[id];
  const type = r.int(1, 5);
  if (type === 4) {
    return {
      tag: 'binding', ask: `Het substraat van ${e.naam} zit vast in het actieve centrum. Het enzym verandert daarbij een beetje van vorm.`, big: 'Hoe zit het substraat vast?',
      beeld: { soort: 'eenenzym', fase: 1 },
      stappen: [
        keuzeStap('Welke bindingen houden het substraat vast in het actieve centrum?', 'vanderwaalsbindingen, waterstofbruggen en ionbindingen', [
          { t: 'atoombindingen (covalente bindingen)', uitleg: 'Het substraat moet ook weer los kunnen: het zijn zwakkere bindingen.' },
          { t: 'peptidebindingen', uitleg: 'Peptidebindingen verbinden de aminozuren in het enzym zelf.' }], r,
          { hint: 'Het zijn dezelfde soorten bindingen als tussen moleculen: ze kunnen ook weer loslaten.', onthul: true }),
        keuzeStap('Hoe heet het dat het enzym van vorm verandert als het substraat bindt?', 'induced fit: het actieve centrum past zich aan het substraat aan', [
          { t: 'denaturatie', uitleg: 'Bij denaturatie gaat de vorm blijvend kapot. Hier verandert de vorm tijdelijk en omkeerbaar.' },
          { t: 'verzadiging', uitleg: 'Verzadiging: alle actieve centra zijn bezet.' }], r,
          { hint: 'Kijk in het beeld: de randen van de holte sluiten om het substraat.' })
      ], samenvatting: 'vanderwaals, H-bruggen en ionbindingen; induced fit'
    };
  }
  if (type === 5) {
    return {
      tag: 'evenwicht', ask: `Alle stappen van een enzymreactie zijn evenwichten: E + S ⇄ ES ⇄ EP ⇄ E + P.`, big: 'Wat doet het enzym met het evenwicht?',
      beeld: { soort: 'eenenzym', fase: 2 },
      stappen: [
        keuzeStap('Wat doet een enzym met de ligging van het evenwicht?', 'niets: het evenwicht stelt zich alleen sneller in', [
          { t: 'het verschuift het evenwicht naar rechts', uitleg: 'Een katalysator versnelt heen- én teruggaande reactie even veel.' },
          { t: 'het maakt de reactie aflopend', uitleg: 'De richting hangt af van de concentraties van S en P, niet van het enzym.' }], r,
          { hint: 'Een enzym is een katalysator.', onthul: true }),
        keuzeStap('Bij katalase ontwijkt het gevormde O₂. Wat betekent dat voor de reactie?', 'Het evenwicht loopt af naar rechts, omdat een product verdwijnt.', [
          { t: 'De reactie stopt, omdat er geen product meer is.', uitleg: 'Als een product verdwijnt, reageert er juist méér substraat.' },
          { t: 'Katalase wordt verbruikt.', uitleg: 'Een enzym wordt niet verbruikt.' }], r,
          { hint: 'Wat doet een evenwicht als je een product weghaalt?' })
      ], samenvatting: 'enzym: evenwicht sneller ingesteld, ligging gelijk'
    };
  }
  if (type === 1) {
    return {
      tag: 'begrippen', ask: `${groot(e.naam)} (${e.waar}) zet ${e.substraat} om: ${e.reactie}.`, big: 'Wie is wie?',
      beeld: { soort: 'vat', enzym: id, demo: 'cyclus' },
      stappen: [
        keuzeStap(`Wat is in deze reactie het substraat?`, e.substraat, [{ t: e.naam, uitleg: `${groot(e.naam)} is het enzym: het versnelt de reactie.` }, { t: e.product, uitleg: 'Dat ontstaat juist: het product.' }], r,
          { hint: 'Het substraat is de stof die het enzym omzet. Het staat links van de pijl.' }),
        keuzeStap('Wat gebeurt er met het enzym na de reactie?', 'Het komt onveranderd vrij en kan opnieuw een substraat binden.', [
          { t: 'Het wordt verbruikt, net als het substraat.', uitleg: 'Een enzym is een katalysator: het wordt niet verbruikt.' },
          { t: 'Het wordt onderdeel van het product.', uitleg: 'Het product laat los; het enzym blijft over.' }], r,
          { hint: 'Kijk in het beeld: het enzym blijft steeds hetzelfde.', onthul: true })
      ], samenvatting: `${e.naam}: ${e.reactie}`
    };
  }
  if (type === 2) {
    const fasen = ['E + S', 'ES', 'E + P'];
    const k = r.int(0, 2);
    const beschrijving = ['Het substraat zweeft los rond het enzym.', 'Het substraat zit vast in het actieve centrum.', 'Het product laat los van het enzym.'][k];
    return {
      tag: 'fasen', ask: beschrijving, big: 'Welke fase is dit?',
      beeld: { soort: 'vat', enzym: id, demo: 'cyclus' },
      stappen: [
        keuzeStap('Welke fase hoort hierbij?', fasen[k], fasen.filter((_, i) => i !== k).map(f => ({ t: f, uitleg: f === 'ES' ? 'ES betekent: het substraat is gebonden in het actieve centrum (enzym-substraatcomplex).' : f === 'E + S' ? 'E + S: enzym en substraat zijn nog los.' : 'E + P: het product is al gevormd en losgelaten.' })), r,
          { hint: 'ES = enzym-substraatcomplex: het substraat zit vast in het actieve centrum.' }),
        keuzeStap('Hoe heet de plek waar het substraat bindt?', 'het actieve centrum', [{ t: 'het substraatcentrum', uitleg: 'Die term bestaat niet.' }, { t: 'de peptidebinding', uitleg: 'Een peptidebinding verbindt twee aminozuren.' }], r,
          { hint: 'Een klein deel van het enzym, met een vorm die past bij het substraat.', onthul: true })
      ], samenvatting: `${beschrijving} → ${fasen[k]}`
    };
  }
  return {
    tag: 'katalysator', ask: `${groot(e.naam)} versnelt de reactie ${e.reactie}.`, big: 'Wat doet een enzym niet?',
    beeld: { soort: 'energie' },
    stappen: [
      keuzeStap('Welke uitspraak is juist?', 'Een enzym verlaagt de activeringsenergie.', [
        { t: 'Een enzym verhoogt de temperatuur van het mengsel.', uitleg: 'Een enzym geeft een andere reactieroute, met een lagere energiebarrière.' },
        { t: 'Een enzym levert de energie voor de reactie.', uitleg: 'Een enzym levert geen energie. Het verlaagt de activeringsenergie.' }], r,
        { hint: 'Kijk naar het energiediagram: welke lijn is anders met enzym?', onthul: true }),
      keuzeStap('Wat verandert een enzym níet?', 'het energieverschil tussen beginstoffen en producten', [
        { t: 'de reactiesnelheid', uitleg: 'Die wordt juist groter.' },
        { t: 'de hoogte van de energiebarrière', uitleg: 'Die wordt juist lager: de activeringsenergie daalt.' }], r,
        { hint: 'Begin- en eindniveau in het energiediagram blijven gelijk.' })
    ], samenvatting: 'katalysator: lagere Eₐ, zelfde reactie-energie'
  };
}

/* Vormen voor de specificiteitsvraag: 'pas' (past), 'spiegel' (spiegelbeeld), 'anders' (andere vorm) */
function vraag2(r) {
  const vorm = r.kies(['vierkant', 'driehoek', 'halfrond']);
  const labels = r.schud(['A', 'B', 'C']);
  const kandidaten = [{ soort: 'pas', label: labels[0] }, { soort: 'spiegel', label: labels[1] }, { soort: 'anders', label: labels[2] }].sort((a, b) => a.label.localeCompare(b.label));
  const goed = kandidaten.find(k => k.soort === 'pas').label;
  return {
    tag: 'specificiteit', ask: 'Rechts zie je het actieve centrum van een enzym en drie deeltjes A, B en C.', big: 'Welk deeltje wordt omgezet?',
    beeld: { soort: 'pas', vorm, kandidaten },
    stappen: [
      keuzeStap('Welk deeltje past in het actieve centrum?', `deeltje ${goed}`, kandidaten.filter(k => k.soort !== 'pas').map(k => ({
        t: `deeltje ${k.label}`,
        uitleg: k.soort === 'spiegel' ? `Deeltje ${k.label} is het spiegelbeeld. Het lijkt op het goede deeltje, maar de groepen zitten aan de verkeerde kant: het past niet.` : `Deeltje ${k.label} heeft een andere vorm. Die past niet in het actieve centrum.` })), r,
        { hint: 'Vergelijk de vorm en de plaats van de groepen met de holte in het enzym.', onthul: true }),
      keuzeStap('Het enzym zet maar één van twee spiegelbeeldisomeren om. Hoe heet die eigenschap?', 'stereospecifiek', [
        { t: 'gedenatureerd', uitleg: 'Denaturatie is het kapotgaan van de vorm van het eiwit.' },
        { t: 'verzadigd', uitleg: 'Verzadiging: alle actieve centra zijn bezet.' }], r,
        { hint: 'Het gaat om de ruimtelijke bouw (stereo-isomerie): spiegelbeeld- of cis-trans-isomeren.' })
    ], samenvatting: `deeltje ${goed} past; het spiegelbeeld niet`
  };
}

function vraag3(r) {
  const begin = r.int(4, 9) * 10, eind = begin + r.kies([-50, -40, -30, -20, 20, 30, 40]);
  const topZonder = Math.max(begin, eind) + r.int(7, 12) * 10, topMet = Math.max(begin, eind) + r.int(2, 5) * 10;
  const E = { begin, eind, topZonder, topMet };
  const met = r() < 0.5;
  const exo = eind < begin;
  return {
    tag: 'energie', ask: 'Het energiediagram van een reactie met en zonder enzym (in kJ per mol).', big: `Hoe groot is de activeringsenergie ${met ? 'met' : 'zonder'} enzym?`,
    beeld: { soort: 'energie', E, vraag: met ? 'met' : 'zonder' },
    stappen: [
      { soort: 'getal', vraag: `Activeringsenergie ${met ? 'met' : 'zonder'} enzym (kJ/mol):`, eenheid: 'kJ/mol', antwoord: ea(E, met), tol: 0.5, abs: true,
        hint: 'De activeringsenergie is de afstand van het beginniveau tot de top van de lijn.',
        diagnose: w => (klopt(w, (met ? topMet : topZonder) - eind, 0.5, true) ? 'Je meet vanaf het eindniveau. Meet vanaf het beginniveau (de beginstoffen).' : klopt(w, met ? topMet : topZonder, 0.5, true) ? 'Dat is de hoogte van de top. Trek het beginniveau eraf.' : klopt(w, ea(E, !met), 0.5, true) ? `Dat is de waarde ${met ? 'zonder' : 'met'} enzym. Kijk naar de andere lijn.` : null),
        goedTekst: `${met ? topMet : topZonder} − ${begin} = ${ea(E, met)} kJ/mol`, onthul: true },
      keuzeStap('Is de reactie exotherm of endotherm, en verandert dat door het enzym?', exo ? 'exotherm; het enzym verandert dat niet' : 'endotherm; het enzym verandert dat niet', [
        { t: exo ? 'endotherm; het enzym verandert dat niet' : 'exotherm; het enzym verandert dat niet', uitleg: exo ? 'Het eindniveau ligt lager dan het beginniveau: er komt energie vrij. Dat is exotherm.' : 'Het eindniveau ligt hoger dan het beginniveau: er is energie nodig. Dat is endotherm.' },
        { t: exo ? 'exotherm; met enzym komt er meer energie vrij' : 'endotherm; met enzym is er minder energie nodig', uitleg: 'Begin- en eindniveau zijn met en zonder enzym gelijk. Alleen de top is lager.' }], r,
        { hint: 'Vergelijk het beginniveau met het eindniveau.' })
    ], samenvatting: `Eₐ ${met ? 'met' : 'zonder'} enzym = ${ea(E, met)} kJ/mol`
  };
}

function vraag4(r) {
  const id = r.kies(ENZYM_IDS), e = ENZYMEN[id];
  const type = r.int(1, 4);
  if (type === 1) {
    const T = e.Tm + r.int(10, 25);
    return {
      tag: 'denaturatie', ask: `Je verwarmt ${e.naam} 10 minuten op ${T} °C. Daarna koel je het af tot ${e.optT} °C en voeg je ${e.substraat} toe.`, big: 'Werkt het enzym weer?',
      beeld: { soort: 'grafiekT', enzym: id, markeer: T, verborgen: true },
      stappen: [
        keuzeStap(`Wat gebeurt er met ${e.naam} bij ${T} °C?`, 'Het enzym denatureert: de vorm van het eiwit gaat kapot.', [
          { t: 'Het enzym werkt extra snel omdat het warm is.', uitleg: `Boven ongeveer ${e.Tm} °C verliest dit enzym zijn vorm.` },
          { t: 'Het enzym smelt en wordt vloeibaar.', uitleg: 'Een opgelost eiwit smelt niet; het verliest zijn ruimtelijke vorm.' }], r,
          { hint: 'Kijk in de grafiek waar de activiteit steil daalt.', onthul: true }),
        keuzeStap('Werkt het enzym weer na afkoelen?', 'Nee: denaturatie is blijvend.', [
          { t: 'Ja: na afkoelen krijgt het zijn vorm terug.', uitleg: 'Na denaturatie vouwt het eiwit niet vanzelf terug in de goede vorm.' },
          { t: 'Ja, maar alleen bij een hogere pH.', uitleg: 'De pH maakt een kapotte vorm niet weer heel.' }], r,
          { hint: 'Een gekookt ei wordt ook niet meer rauw als het afkoelt.' })
      ], samenvatting: `${e.naam} bij ${T} °C: gedenatureerd, blijvend`
    };
  }
  if (type === 2) {
    const T = r.kies([0, 4, 10]);
    return {
      tag: 'kou', ask: `Je zet ${e.naam} met ${e.substraat} in de koelkast (${T} °C). Later zet je het terug op ${e.optT} °C.`, big: 'Wat gebeurt er?',
      beeld: { soort: 'grafiekT', enzym: id, markeer: T, verborgen: true },
      stappen: [
        keuzeStap(`Wat is de activiteit bij ${T} °C?`, 'laag: de deeltjes bewegen langzaam en botsen minder vaak', [
          { t: 'nul: het enzym is kapot', uitleg: 'Kou maakt een enzym niet kapot. Alles gaat alleen trager.' },
          { t: 'hoger dan bij het optimum', uitleg: `De activiteit is het hoogst bij ongeveer ${e.optT} °C.` }], r,
          { hint: 'Bij lage temperatuur bewegen deeltjes langzaam.', onthul: true }),
        keuzeStap(`Wat gebeurt er terug bij ${e.optT} °C?`, 'Het enzym werkt weer normaal: het effect van kou is omkeerbaar.', [
          { t: 'Het blijft traag: kou denatureert het enzym.', uitleg: 'Alleen hoge temperatuur (en sterke pH-afwijking) beschadigt de vorm blijvend.' }], r,
          { hint: 'Is de vorm van het eiwit veranderd door de kou?' })
      ], samenvatting: `${e.naam} bij ${T} °C: traag, omkeerbaar`
    };
  }
  const anderPh = e.optPh < 4 ? r.kies([7, 8]) : r.kies([2, 1.5]);
  if (type === 3) {
    return {
      tag: 'pH', ask: `${groot(e.naam)} (${e.waar}) werkt het best bij pH ≈ ${fmt(e.optPh, 1)}. Je meet de activiteit bij pH ${fmt(anderPh, 1)}.`, big: 'Hoe actief is het enzym?',
      beeld: { soort: 'grafiekPh', enzym: id, markeer: anderPh, verborgen: true },
      stappen: [
        keuzeStap(`Hoe groot is de activiteit bij pH ${fmt(anderPh, 1)}?`, 'heel laag', [
          { t: 'maximaal', uitleg: `Het optimum ligt bij pH ≈ ${fmt(e.optPh, 1)}; dit is ver ervandaan.` },
          { t: 'ongeveer de helft', uitleg: 'Het verschil in pH is groot: de activiteit is bijna nul.' }], r,
          { hint: 'Hoe verder van het optimum, hoe lager de activiteit.', onthul: true }),
        keuzeStap('Waardoor werkt het enzym slechter bij een andere pH?', 'De lading van groepen in het actieve centrum verandert; de vorm past minder goed.', [
          { t: 'Het substraat lost niet meer op.', uitleg: 'Het gaat om het enzym: H⁺ wordt opgenomen of afgestaan door groepen in het eiwit.' },
          { t: 'De temperatuur daalt.', uitleg: 'De pH verandert de temperatuur niet.' }], r,
          { hint: 'Zure en basische groepen in het eiwit nemen H⁺ op of staan H⁺ af.' })
      ], samenvatting: `${e.naam} bij pH ${fmt(anderPh, 1)}: heel laag`
    };
  }
  const opties = ENZYM_IDS.filter(x => x !== id && Math.abs(ENZYMEN[x].optPh - e.optPh) > 2);
  const ander = ENZYMEN[r.kies(opties.length ? opties : ['pepsine'])];
  return {
    tag: 'pH', ask: `In de maag is de pH ongeveer 2. In de dunne darm is de pH ongeveer 8.`, big: `Waar werkt ${e.naam} het best?`,
    beeld: { soort: 'grafiekPh', enzym: id, extra: ENZYM_IDS.find(k => ENZYMEN[k] === ander), verborgen: true },
    stappen: [
      keuzeStap(`Waar werkt ${e.naam} (optimum pH ≈ ${fmt(e.optPh, 1)}) het best?`, e.optPh < 4 ? 'in de maag' : 'in de dunne darm', [e.optPh < 4 ? 'in de dunne darm' : 'in de maag', 'overal even goed'].map(t => ({ t, uitleg: 'Vergelijk het pH-optimum met de pH van de plek.' })), r,
        { hint: 'Kies de plek waar de pH het dichtst bij het optimum ligt.', onthul: true }),
      { soort: 'getal', vraag: `Bereken [H₃O⁺] in de maag bij pH = 2,0 (mol/L).`, eenheid: 'mol L⁻¹', antwoord: 1e-2, tol: 0.02,
        hint: '[H₃O⁺] = 10^−pH', diagnose: w => (klopt(w, 2, 0.02) ? 'Dat is de pH zelf. [H₃O⁺] = 10^−pH.' : null), goedTekst: '[H₃O⁺] = 10⁻²·⁰ = 1,0 × 10⁻² mol/L' }
    ], samenvatting: `${e.naam}: werkt het best bij pH ≈ ${fmt(e.optPh, 1)}`
  };
}

function vraag5(r) {
  const id = r.kies(ENZYM_IDS), e = ENZYMEN[id];
  const type = r.int(1, 8);
  if (type === 7) {
    return {
      tag: 'cofactor', ask: 'Een onderzoeker haalt alle metaalionen uit een oplossing met een enzym. Het enzym werkt niet meer. Het eiwit is nog goed gevouwen.', big: 'Hoe krijg je het enzym weer aan het werk?',
      beeld: { soort: 'schakelaar', modus: 'cofactor' },
      stappen: [
        keuzeStap('Wat moet de onderzoeker toevoegen?', 'het metaalion dat als cofactor werkt', [
          { t: 'meer substraat', uitleg: 'Het substraat wordt zonder het metaalion niet goed vastgehouden, hoeveel er ook is.' },
          { t: 'een zuur, om de vouwing te herstellen', uitleg: 'De vouwing was nog goed.' }], r,
          { hint: 'Wat is er weggehaald?', onthul: true }),
        keuzeStap('Wat is het verschil tussen een cofactor en een substraat?', 'De cofactor blijft bruikbaar, het substraat wordt een product.', [
          { t: 'De cofactor wordt een product, het substraat blijft over.', uitleg: 'Het is andersom.' },
          { t: 'De cofactor is een eiwit, het substraat niet.', uitleg: 'Een cofactor is juist het deel dat geen eiwit is.' }], r,
          { hint: 'Kijk wat er na de reactie nog in het enzym zit.' })
      ], samenvatting: 'cofactor: nodig, maar wordt niet verbruikt'
    };
  }
  if (type === 8) {
    return {
      tag: 'penicilline', ask: 'Penicilline past in het actieve centrum van een enzym dat de celwand van bacteriën opbouwt.', big: 'Waarom doodt het vooral bacteriën die groeien?',
      beeld: { soort: 'schakelaar', modus: 'penicilline' },
      stappen: [
        keuzeStap('Wat gebeurt er met een groeiende bacterie?', 'Er komen zwakke plekken in de celwand en de bacterie barst.', [
          { t: 'Haar DNA wordt afgebroken.', uitleg: 'Penicilline remt een enzym voor de celwand, niet voor DNA.' },
          { t: 'Haar celwand wordt juist dikker.', uitleg: 'Het enzym koppelt minder bouwstenen, dus de wand wordt zwakker.' }], r,
          { hint: 'Wie groeit, moet steeds nieuwe celwand maken.', onthul: true }),
        keuzeStap('Waarom remt penicilline de groei van menselijke cellen niet op deze manier?', 'Menselijke cellen hebben geen celwand en dit enzym niet.', [
          { t: 'Menselijke cellen hebben een veel dikkere celwand.', uitleg: 'Menselijke cellen hebben alleen een celmembraan.' },
          { t: 'Menselijke cellen hebben geen enzymen.', uitleg: 'Elke cel heeft enzymen.' }], r,
          { hint: 'Vergelijk de bouw van een bacterie en een menselijke cel.' })
      ], samenvatting: 'penicilline bezet het actieve centrum van een celwandenzym'
    };
  }
  if (type === 4) {
    const act = r.kies([true, false]), st = act ? 'activator' : 'remmer';
    return {
      tag: 'allosterie', ask: `Een stof bindt aan de allosterische plek van een enzym. Daarna werkt het enzym ${act ? 'juist veel beter' : 'bijna niet meer'}.`, big: 'Hoe werkt deze stof?',
      beeld: { soort: 'schakelaar', modus: st },
      stappen: [
        keuzeStap('Wat verandert er aan het enzym?', `De vorm verandert, zodat het substraat ${act ? 'beter' : 'niet meer'} in het actieve centrum past.`, [
          { t: `De stof zit in het actieve centrum en ${act ? 'trekt het substraat aan' : 'houdt het substraat tegen'}.`, uitleg: 'De allosterische plek ligt juist buiten het actieve centrum.' },
          { t: 'De peptidebindingen van het enzym breken.', uitleg: 'De keten blijft heel. Alleen de vouwing verandert een beetje.' }], r,
          { hint: 'De twee plekken liggen uit elkaar, maar zitten in hetzelfde eiwit.', onthul: true }),
        keuzeStap('Hoe heet dit?', act ? 'allosterische activatie' : 'allosterische remming', [
          { t: act ? 'allosterische remming' : 'allosterische activatie', uitleg: `Het enzym werkt ${act ? 'beter' : 'slechter'} door deze stof.` },
          { t: 'competitieve remming', uitleg: 'Dan zou de stof in het actieve centrum binden.' }], r,
          { hint: 'Kijk naar de plek én naar het effect.' })
      ], samenvatting: act ? 'activator op de allosterische plek: enzym aan' : 'remmer op de allosterische plek: enzym uit'
    };
  }
  if (type === 5) {
    return {
      tag: 'keten', ask: 'In een cel zetten drie enzymen stof S via A en B om in eindproduct P. P bindt aan de allosterische plek van het eerste enzym.', big: 'Wat gebeurt er als de cel veel P gaat verbruiken?',
      beeld: { soort: 'keten', verbruik: 3 },
      stappen: [
        keuzeStap('Wat gebeurt er met het eerste enzym?', 'P laat vaker los, dus het enzym werkt sneller.', [
          { t: 'P bindt vaker, dus het enzym werkt trager.', uitleg: 'Door het verbruik is er juist minder P.' },
          { t: 'Niets: alleen het laatste enzym merkt het.', uitleg: 'P regelt juist het eerste enzym.' }], r,
          { hint: 'Is er meer of minder P in de cel?', onthul: true }),
        keuzeStap('Hoe heet deze regeling?', 'negatieve terugkoppeling', [
          { t: 'positieve terugkoppeling', uitleg: 'Dan zou veel P juist tot nog meer P leiden.' },
          { t: 'competitieve remming', uitleg: 'P bindt niet in het actieve centrum.' }], r,
          { hint: 'Veel P remt de aanmaak van P.' })
      ], samenvatting: 'eindproductremming: weinig P → keten sneller'
    };
  }
  if (type === 6) {
    const uit = r.kies(['E2', 'E3']);
    return {
      tag: 'keten', ask: `S wordt door E1 omgezet in A, A door E2 in B en B door E3 in eindproduct P. P remt E1. Door een mutatie werkt ${uit} niet.`, big: 'Welke stof hoopt zich op?',
      beeld: { soort: 'keten', verbruik: 1, e2: uit !== 'E2', e3: uit !== 'E3' },
      stappen: [
        keuzeStap(`Welke stof hoopt zich op als ${uit} niet werkt?`, uit === 'E2' ? 'A' : 'B', [
          { t: uit === 'E2' ? 'B' : 'A', uitleg: uit === 'E2' ? 'B ontstaat pas door E2.' : 'E2 werkt nog en zet A om.' },
          { t: 'P', uitleg: 'P wordt nu niet meer gemaakt.' }], r,
          { hint: `Welke stof zet ${uit} normaal om?`, onthul: true }),
        keuzeStap('Remt P het eerste enzym nog?', 'Nee, P raakt op. E1 blijft dus doorwerken.', [
          { t: 'Ja, er komt juist steeds meer P bij.', uitleg: `Zonder ${uit} ontstaat er geen P.` },
          { t: `Ja, ${uit === 'E2' ? 'A' : 'B'} neemt de taak van P over.`, uitleg: 'Een allosterische plek is ook specifiek: alleen een passende stof bindt.' }], r,
          { hint: 'Wat gebeurt er met de hoeveelheid P?' })
      ], samenvatting: `zonder ${uit}: ${uit === 'E2' ? 'A' : 'B'} hoopt op en de rem valt weg`
    };
  }
  if (type === 3) {
    return {
      tag: 'remmer', ask: 'Het enzym alcoholdehydrogenase zet ethanol om, maar ook methanol. Uit methanol ontstaan giftige stoffen. Bij een methanolvergiftiging geven artsen ethanol.', big: 'Waarom helpt ethanol?',
      beeld: { soort: 'vat', enzym: 'amylase', demo: 'remmer' },
      stappen: [
        keuzeStap('Waarom helpt het om ethanol te geven?', 'Ethanol bezet het actieve centrum; methanol wordt dan minder omgezet.', [
          { t: 'Ethanol breekt methanol af.', uitleg: 'Ethanol en methanol reageren niet met elkaar. Ze strijden om het enzym.' },
          { t: 'Ethanol denatureert het enzym.', uitleg: 'Dan zou ook ethanol niet meer worden afgebroken. Het gaat om competitie.' }], r,
          { hint: 'Beide stoffen passen in hetzelfde actieve centrum.', onthul: true }),
        keuzeStap('Wat volgt hieruit over de binding van ethanol aan het enzym?', 'Ethanol bindt even sterk of sterker dan methanol.', [
          { t: 'Ethanol bindt veel zwakker dan methanol.', uitleg: 'Dan zou ethanol het methanol niet verdringen.' }], r,
          { hint: 'Wie wint de strijd om de plek?' })
      ], samenvatting: 'ethanol als competitieve remmer bij methanol'
    };
  }
  if (type === 1) {
    return {
      tag: 'remmer', ask: `Een stof R lijkt op ${e.substraat}. R bindt in het actieve centrum van ${e.naam}, maar reageert niet.`, big: 'Wat doet R?',
      beeld: { soort: 'vat', enzym: id, demo: 'remmer' },
      stappen: [
        keuzeStap('Wat gebeurt er met de reactiesnelheid?', 'die wordt lager: een deel van de actieve centra is bezet', [
          { t: 'die wordt hoger: R helpt het substraat binden', uitleg: 'R zit op de plek van het substraat. Daar kan het substraat dan niet binden.' },
          { t: 'die blijft gelijk: R reageert niet', uitleg: 'R reageert niet, maar blokkeert wel het actieve centrum.' }], r,
          { hint: 'Kijk in het beeld: paarse deeltjes bezetten actieve centra.', onthul: true }),
        keuzeStap('Hoe kun je de remming kleiner maken?', `meer ${e.substraat} toevoegen`, [
          { t: 'meer R toevoegen', uitleg: 'Dan wordt de remming juist groter.' },
          { t: 'het mengsel koken', uitleg: 'Dan denatureert het enzym: geen reactie meer.' }], r,
          { hint: 'Substraat en remmer strijden om dezelfde plek. Wie het meest aanwezig is, wint vaker.' })
      ], samenvatting: 'competitieve remmer: meer substraat helpt'
    };
  }
  return {
    tag: 'remmer', ask: `Een zwaar-metaalion (bijvoorbeeld Hg²⁺) bindt aan een ander deel van ${e.naam} en verandert de vorm van het eiwit.`, big: 'Helpt meer substraat?',
    beeld: { soort: 'structuur', stand: 'tertiair' },
    stappen: [
      keuzeStap('Wat gebeurt er met het actieve centrum?', 'Het verandert van vorm; het substraat past minder goed.', [
        { t: 'Het metaalion zit in het actieve centrum.', uitleg: 'Dit ion bindt juist op een andere plek van het eiwit.' },
        { t: 'Er verandert niets aan het enzym.', uitleg: 'Het eiwit verandert van vorm: daardoor verandert ook het actieve centrum.' }], r,
        { hint: 'De vorm van een eiwit hangt van het hele molecuul af.' }),
      keuzeStap('Helpt het om meer substraat toe te voegen?', 'nee: het substraat strijdt niet om dezelfde plek', [
        { t: 'ja: het substraat duwt het ion weg', uitleg: 'Het ion zit niet in het actieve centrum; het substraat kan het niet verdringen.' }], r,
        { hint: 'Alleen bij een remmer in het actieve centrum helpt meer substraat.' })
    ], samenvatting: 'remmer buiten het actieve centrum: meer substraat helpt niet'
  };
}

/* Grafiekscenario's voor [P] tegen de tijd. Elke kromme: {label, k, eind} → P(t) = eind·(1 − e^(−k t)) */
export function kromme(k, eind) { return t => eind * (1 - Math.exp(-k * t)); }
function vraag6(r) {
  if (r() < 0.2) {
    return {
      tag: 'verzadiging', ask: 'Als iemand veel alcohol drinkt, wordt de alcohol niet sneller afgebroken dan bij een beetje meer alcohol. Het lichaam breekt per uur ongeveer evenveel af.', big: 'Hoe kan dat?',
      beeld: { soort: 'verzadiging' },
      stappen: [
        keuzeStap('Waarom stijgt de afbraaksnelheid niet meer?', 'Alle actieve centra van het enzym zijn bezet (verzadiging).', [
          { t: 'Het enzym is gedenatureerd door de alcohol.', uitleg: 'Dan zou er helemaal geen afbraak meer zijn.' },
          { t: 'Alcohol is geen substraat van een enzym.', uitleg: 'Alcohol wordt juist door enzymen afgebroken.' }], r,
          { hint: 'Kijk in de grafiek: bij veel substraat vlakt de lijn af.', onthul: true }),
        keuzeStap('Wat zou de afbraak wél versnellen?', 'meer enzym', [
          { t: 'nog meer alcohol', uitleg: 'Het enzym werkt al op volle snelheid.' },
          { t: 'koffie drinken', uitleg: 'Dat verandert de hoeveelheid enzym niet.' }], r,
          { hint: 'Wat bepaalt het maximum in de grafiek?' })
      ], samenvatting: 'verzadiging: alle actieve centra bezet'
    };
  }
  if (r() < 0.55) {
    const scenario = r.kies(['meerEnzym', 'meerSubstraat', 'remmer', 'gekookt', 'kouder']);
    const basis = { k: 0.06, eind: 10 };
    const opties = {
      meerEnzym: { tekst: 'Je gebruikt twee keer zoveel enzym (evenveel substraat).', goed: { k: 0.12, eind: 10 }, fout: [{ k: 0.06, eind: 20 }, { k: 0.12, eind: 20 }], uitleg: 'Meer enzym: de reactie gaat sneller (steiler begin), maar er ontstaat niet méér product: het substraat is de beperkende factor.' },
      meerSubstraat: { tekst: 'Je gebruikt twee keer zoveel substraat (evenveel enzym).', goed: { k: 0.06, eind: 20 }, fout: [{ k: 0.12, eind: 10 }, { k: 0.03, eind: 10 }], uitleg: 'Meer substraat: er ontstaat uiteindelijk meer product.' },
      remmer: { tekst: 'Je voegt een competitieve remmer toe.', goed: { k: 0.025, eind: 10 }, fout: [{ k: 0.06, eind: 5 }, { k: 0, eind: 0 }], uitleg: 'Een remmer maakt de reactie trager. Na lange tijd is toch al het substraat omgezet.' },
      gekookt: { tekst: 'Je kookt de enzymoplossing eerst 5 minuten.', goed: { k: 0, eind: 0 }, fout: [{ k: 0.12, eind: 10 }, { k: 0.025, eind: 10 }], uitleg: 'Na koken is het enzym gedenatureerd: er ontstaat (bijna) geen product.' },
      kouder: { tekst: 'Je doet de proef bij 20 °C in plaats van 37 °C.', goed: { k: 0.025, eind: 10 }, fout: [{ k: 0, eind: 0 }, { k: 0.06, eind: 5 }], uitleg: 'Bij lagere temperatuur gaat de reactie trager. Het enzym is niet kapot: uiteindelijk ontstaat evenveel product.' }
    }[scenario];
    const labels = r.schud(['A', 'B', 'C']);
    const krommen = [{ ...opties.goed, label: labels[0], ok: true }, { ...opties.fout[0], label: labels[1] }, { ...opties.fout[1], label: labels[2] }].sort((a, b) => a.label.localeCompare(b.label));
    const goed = krommen.find(k => k.ok).label;
    return {
      tag: 'grafiek', ask: `De grijze lijn is de proef bij 37 °C met een vaste hoeveelheid enzym en substraat. ${opties.tekst}`, big: 'Welke lijn hoort bij de nieuwe proef?',
      beeld: { soort: 'verloop', basis, krommen },
      stappen: [
        keuzeStap('Welke lijn hoort bij de nieuwe proef?', `lijn ${goed}`, krommen.filter(k => !k.ok).map(k => ({ t: `lijn ${k.label}`, uitleg: opties.uitleg })), r,
          { hint: 'Let op twee dingen: hoe steil begint de lijn (snelheid) en hoe hoog eindigt hij (hoeveelheid product)?' }),
        keuzeStap('Wat bepaalt hoeveel product er uiteindelijk ontstaat?', 'de hoeveelheid substraat', [
          { t: 'de hoeveelheid enzym', uitleg: 'Het enzym wordt niet verbruikt: meer enzym maakt het sneller, niet meer.' },
          { t: 'de temperatuur', uitleg: 'Temperatuur beïnvloedt de snelheid (zolang het enzym heel blijft), niet de eindhoeveelheid.' }], r,
          { hint: 'Waaruit wordt het product gemaakt?', onthul: true })
      ], samenvatting: `${opties.tekst} → lijn ${goed}`
    };
  }
  const t = r.kies([20, 30, 40, 60]), P = r.int(12, 48) / 10;
  return {
    tag: 'beginsnelheid', ask: `Bij een proef met katalase meet je de hoeveelheid zuurstof. Na ${t} s is er ${fmt(P, 1)} mL O₂ ontstaan. Het begin van de grafiek is een rechte lijn.`, big: 'Bereken de beginsnelheid.',
    beeld: { soort: 'verloop', lijn: { t, P } },
    stappen: [
      { soort: 'getal', vraag: 'Beginsnelheid (mL O₂ per s):', eenheid: 'mL/s', antwoord: P / t, tol: 0.02,
        hint: 'Snelheid = hoeveelheid product ÷ tijd (de helling van de lijn).', diagnose: w => (klopt(w, t / P, 0.02) ? 'Je deelde de tijd door de hoeveelheid. Het is hoeveelheid ÷ tijd.' : null),
        goedTekst: `${fmt(P, 1)} mL ÷ ${t} s = ${fmtSig(P / t, 2)} mL/s`, onthul: true },
      { soort: 'getal', vraag: 'Hoeveel mL O₂ verwacht je na dezelfde tijd met de helft van de hoeveelheid katalase?', eenheid: 'mL', antwoord: P / 2, tol: 0.03,
        hint: 'Aan het begin is de snelheid evenredig met de hoeveelheid enzym.', diagnose: w => (klopt(w, P, 0.02) ? 'Met minder enzym gaat het begin langzamer.' : null),
        goedTekst: `Halve snelheid: ${fmt(P / 2, 2)} mL` }
    ], samenvatting: `v = ${fmtSig(P / t, 2)} mL/s`
  };
}

function vraag7(r) {
  const type = r.int(1, 3);
  if (type === 1) {
    const n = r.kies([20, 51, 100, 124, 153, 300, 446]);
    return {
      tag: 'eiwit', ask: `Een enzym bestaat uit één keten van ${n} aminozuren.`, big: 'Hoeveel peptidebindingen?',
      beeld: { soort: 'structuur', stand: 'primair' },
      stappen: [
        { soort: 'getal', vraag: 'Aantal peptidebindingen in de keten:', eenheid: '', antwoord: n - 1, tol: 0, abs: true, hint: 'Tussen twee aminozuren zit één peptidebinding. Tel de "verbindingsstukjes" in een rij.', diagnose: w => (w === n ? 'Bij 3 aminozuren zijn er 2 bindingen. Dus n − 1.' : null), goedTekst: `${n} − 1 = ${n - 1}`, onthul: true },
        { soort: 'getal', vraag: 'Hoeveel watermoleculen zijn nodig om de keten volledig te hydrolyseren?', eenheid: 'H₂O', antwoord: n - 1, tol: 0, abs: true, hint: 'Bij hydrolyse breekt elke peptidebinding met één watermolecuul.', goedTekst: `${n - 1} watermoleculen` }
      ], samenvatting: `${n} aminozuren → ${n - 1} peptidebindingen`
    };
  }
  if (type === 2) {
    const niveau = r.kies(['primair', 'secundair', 'tertiair']);
    const besch = { primair: 'de volgorde van de aminozuren in de keten', secundair: 'stukken van de keten als spiraal (α-helix) of als plaat (β-plaat)', tertiair: 'hoe de hele keten in de ruimte is gevouwen' }[niveau];
    const binding = { primair: 'peptidebindingen', secundair: 'waterstofbruggen tussen de peptidegroepen', tertiair: 'bindingen tussen de zijketens: waterstofbruggen, ionbindingen en zwavelbruggen' }[niveau];
    return {
      tag: 'structuur', ask: `De ${niveau}e structuur van een eiwit is ${besch}.`, big: 'Welke bindingen horen hierbij?',
      beeld: { soort: 'structuur', stand: niveau },
      stappen: [
        keuzeStap(`Welke bindingen bepalen de ${niveau}e structuur?`, binding, ['peptidebindingen', 'waterstofbruggen tussen de peptidegroepen', 'bindingen tussen de zijketens: waterstofbruggen, ionbindingen en zwavelbruggen'].map(t => ({ t, uitleg: 'Primair: peptidebindingen. Secundair: waterstofbruggen tussen de peptidegroepen. Tertiair: zijketens.' })), r,
          { hint: 'Hoe hoger het niveau, hoe "losser" de bindingen.', onthul: true }),
        keuzeStap('Welke structuur blijft over na denaturatie door verhitten?', 'alleen de primaire structuur', [
          { t: 'alleen de tertiaire structuur', uitleg: 'Juist de tertiaire structuur gaat het eerst kapot.' },
          { t: 'geen enkele: de keten valt uit elkaar in aminozuren', uitleg: 'Peptidebindingen zijn sterk; verhitten verbreekt ze niet. Daarvoor is hydrolyse nodig.' }], r,
          { hint: 'Verhitten verbreekt de zwakkere bindingen, niet de peptidebindingen.' })
      ], samenvatting: `${niveau}: ${binding}`
    };
  }
  return {
    tag: 'denaturatie', ask: 'Je kookt een ei. Het eiwit wordt wit en vast.', big: 'Wat gebeurt er met de eiwitmoleculen?',
    beeld: { soort: 'structuur', stand: 'gedenatureerd' },
    stappen: [
      keuzeStap('Wat gebeurt er met de eiwitmoleculen?', 'Ze ontvouwen: waterstofbruggen en andere zwakke bindingen gaan kapot.', [
        { t: 'Ze worden afgebroken tot losse aminozuren.', uitleg: 'De peptidebindingen blijven heel; alleen de vouwing gaat verloren.' },
        { t: 'Ze verdampen.', uitleg: 'Eiwitmoleculen zijn te groot om te verdampen.' }], r,
        { hint: 'Kijk in het beeld: de keten is nog heel, maar de vorm is weg.', onthul: true }),
      keuzeStap('Werkt een enzym nog als het zo gedenatureerd is?', 'nee: het actieve centrum heeft niet meer de juiste vorm', [
        { t: 'ja: de aminozuren zijn er nog allemaal', uitleg: 'De werking hangt af van de vorm, niet alleen van de aminozuren.' }], r,
        { hint: 'Het actieve centrum ontstaat pas door de vouwing van de keten.' })
    ], samenvatting: 'denaturatie: vouwing weg, keten heel'
  };
}

function vraagZ(r) {
  const type = r.int(1, 3);
  if (type === 1) {
    const g = r.kies(['asp', 'glu', 'his', 'cys', 'lys']), z = ZIJGROEPEN[g];
    const d = r.kies([-2, -1, 0, 1, 2]), pH = Math.round((z.pKz + d) * 10) / 10;
    const pct = 100 * fractieBase(pH, z.pKz);
    return {
      tag: 'pKz', ask: `De zijgroep van ${z.naam} (${z.zuur} ⇄ ${z.base} + H⁺) heeft pKz = ${fmt(z.pKz, 1)}. De pH is ${fmt(pH, 1)}.`, big: `Hoeveel procent is ${z.base}?`,
      beeld: { soort: 'zijgroepen', g1: z.soort === 'min' ? g : 'asp', g2: z.soort === 'plus' ? g : 'lys', pH, verborgen: true },
      stappen: [
        keuzeStap(`In welke vorm komt de zijgroep vooral voor bij pH ${fmt(pH, 1)}?`, d < 0 ? `vooral als ${z.zuur} (zure vorm)` : d > 0 ? `vooral als ${z.base} (basische vorm)` : 'evenveel van beide', [
          `vooral als ${z.zuur} (zure vorm)`, `vooral als ${z.base} (basische vorm)`, 'evenveel van beide'].map(t => ({ t, uitleg: 'pH < pKz: vooral de zure vorm. pH > pKz: vooral de basische vorm. pH = pKz: evenveel.' })), r,
          { hint: 'Vergelijk de pH met de pKz.' }),
        { soort: 'getal', vraag: `Hoeveel procent is in de vorm ${z.base}?`, eenheid: '%', antwoord: pct, tol: 0.03,
          hint: `[B]/[HB] = 10^(pH − pKz) = 10^${fmt(pH - z.pKz, 1)}. Reken dat om naar een percentage van het totaal.`,
          diagnose: w => (klopt(w, 100 - pct, 0.03) ? 'Dat is het percentage in de zure vorm.' : null),
          goedTekst: `[B]/[HB] = ${fmtSig(10 ** (pH - z.pKz), 2)} → ${fmtSig(pct, 2)} % ${z.base}`, onthul: true }
      ], samenvatting: `${z.naam} bij pH ${fmt(pH, 1)}: ${fmtSig(pct, 2)} % ${z.base}`
    };
  }
  if (type === 2) {
    const g1 = r.kies(['asp', 'glu', 'his']), g2 = r.kies(['lys', 'arg', 'cys', 'tyr'].filter(x => ZIJGROEPEN[x].pKz > ZIJGROEPEN[g1].pKz + 2));
    const z1 = ZIJGROEPEN[g1], z2 = ZIJGROEPEN[g2], opt = (z1.pKz + z2.pKz) / 2;
    const p1 = z1.soort === 'min' ? z1.base : z1.base, p2 = z2.soort === 'plus' ? z2.zuur : z2.zuur;
    return {
      tag: 'pH-optimum', ask: `In het actieve centrum werkt een enzym alleen als ${z1.naam} als ${z1.base} voorkomt (pKz = ${fmt(z1.pKz, 1)}) én ${z2.naam} als ${z2.zuur} (pKz = ${fmt(z2.pKz, 1)}).`, big: 'Waar ligt het pH-optimum?',
      beeld: { soort: 'zijgroepen', g1, g2, verborgen: true },
      stappen: [
        keuzeStap('Wat gebeurt er bij een heel lage pH?', `${z1.naam} neemt H⁺ op en wordt ${z1.zuur}: het enzym werkt niet meer goed`, [
          { t: `${z2.naam} staat H⁺ af en wordt ${z2.base}`, uitleg: 'Bij lage pH (veel H⁺) nemen groepen juist H⁺ op.' },
          { t: 'er verandert niets aan de zijgroepen', uitleg: 'Zijgroepen met een pKz nemen H⁺ op of staan H⁺ af als de pH verandert.' }], r,
          { hint: 'Bij een lage pH zijn er veel H⁺-ionen. Welke groep neemt er een op?', onthul: true }),
        { soort: 'getal', vraag: 'Bij welke pH is de activiteit het grootst? (gemiddelde van de twee pKz-waarden)', eenheid: '', antwoord: opt, tol: 0.06, abs: true,
          hint: 'Het optimum ligt midden tussen de twee pKz-waarden.', goedTekst: `(${fmt(z1.pKz, 1)} + ${fmt(z2.pKz, 1)}) / 2 = ${fmt(opt, 2)}` }
      ], samenvatting: `${z1.naam} en ${z2.naam}: optimum ≈ pH ${fmt(opt, 1)}`
    };
  }
  const smal = r() < 0.5;
  return {
    tag: 'pH-optimum', ask: `Bij enzym X liggen de pKz-waarden van de twee belangrijke zijgroepen ${smal ? 'dicht bij elkaar' : 'ver uit elkaar'}.`, big: 'Hoe ziet de pH-curve eruit?',
    beeld: { soort: 'zijgroepen', g1: smal ? 'glu' : 'asp', g2: smal ? 'his' : 'lys', verborgen: true },
    stappen: [
      keuzeStap('Welk pH-optimum verwacht je?', smal ? 'een scherp (smal) optimum' : 'een vlak (breed) optimum', [smal ? 'een vlak (breed) optimum' : 'een scherp (smal) optimum', 'geen optimum'].map(t => ({ t, uitleg: 'Het enzym werkt tussen de twee pKz-waarden. Liggen die ver uit elkaar, dan werkt het over een breed gebied.' })), r,
        { hint: 'Het enzym werkt alleen in het gebied tussen de twee pKz-waarden.', onthul: true }),
      keuzeStap('Welke bindingen in het enzym gaan kapot als de lading van zijgroepen verandert?', 'ionbindingen tussen zijgroepen', ['peptidebindingen', 'atoombindingen in het substraat'].map(t => ({ t, uitleg: 'Een –COO⁻ die H⁺ opneemt, is niet meer geladen: de ionbinding met een + groep verdwijnt.' })), r,
        { hint: 'Een geladen groep wordt ongeladen. Welke binding hangt van lading af?' })
    ], samenvatting: smal ? 'pKz dicht bij elkaar: scherp optimum' : 'pKz ver uit elkaar: vlak optimum'
  };
}

const MAKERS = { 1: vraag1, 2: vraag2, 3: vraag3, 4: vraag4, 5: vraagZ, 6: vraag5, 7: vraag6, 8: vraag7 };
export function maakVraag(level, r = maakToeval()) {
  const l = level === 9 ? r.int(1, 8) : level;
  return { ...MAKERS[l](r), level: l };
}

/* =====================================================================
   EXAMENOPGAVEN (examenstijl, eigen formulering en getallen)
   ===================================================================== */
const VM = 2.45e-2; // m³/mol bij 298 K en p₀
export const EXAMENS = [
  {
    id: 'katalase', titel: 'Zuurstof uit aardappel', onderwerp: 'snelheid', beeld: { soort: 'vat', enzym: 'katalase', demo: 'cyclus' },
    maak: r => {
      const V = r.kies([24, 36, 48, 60]), t = r.kies([30, 40, 60]);
      const molO2 = V * 1e-6 / VM, molH2O2 = 2 * molO2;
      return {
        intro: ['Leerlingen doen stukjes rauwe aardappel in een oplossing van waterstofperoxide. In aardappel zit het enzym katalase. Er ontstaat zuurstof: 2 H₂O₂ → 2 H₂O + O₂.',
          `Ze vangen het gas op. Na ${t} s is er ${V} mL zuurstof ontstaan (298 K, p₀).`],
        gegevens: ['Molair volume bij 298 K en p₀: 2,45·10⁻² m³ mol⁻¹', '1 mL = 10⁻⁶ m³'],
        stappen: [
          keuzeStap('a. Wat is de functie van katalase in deze proef?', 'Het verlaagt de activeringsenergie, waardoor H₂O₂ sneller ontleedt.', [{ t: 'Het levert de zuurstof.', uitleg: 'De zuurstof komt uit H₂O₂. Katalase wordt niet verbruikt.' }, { t: 'Het verwarmt de oplossing.', uitleg: 'Een enzym levert geen warmte; het verlaagt de energiebarrière.' }], r, { id: 'a', uitwerking: 'Katalase is een katalysator: het versnelt de ontleding van H₂O₂ door de activeringsenergie te verlagen.' }),
          { id: 'b', soort: 'getal', vraag: 'b. Bereken hoeveel mol O₂ er is ontstaan.', eenheid: 'mol', antwoord: molO2, tol: 0.02, hint: 'Zet mL om in m³ en deel door het molair volume.', diagnose: w => (klopt(w, V / VM, 0.02) ? 'Reken eerst mL om naar m³ (× 10⁻⁶).' : null), uitwerking: `${V}·10⁻⁶ m³ ÷ 2,45·10⁻² m³/mol = ${fmtSig(molO2, 3)} mol` },
          { id: 'c', soort: 'getal', vraag: 'c. Hoeveel mol H₂O₂ is er ontleed?', eenheid: 'mol', antwoord: molH2O2, tol: 0.02, hint: 'Gebruik de verhouding in de reactievergelijking: 2 H₂O₂ geeft 1 O₂.', diagnose: w => (klopt(w, molO2 / 2, 0.02) ? 'Andersom: per O₂ zijn twee H₂O₂ nodig.' : null), uitwerking: `2 × ${fmtSig(molO2, 3)} = ${fmtSig(molH2O2, 3)} mol` },
          { id: 'd', soort: 'getal', vraag: 'd. Bereken de gemiddelde snelheid in mL O₂ per seconde.', eenheid: 'mL/s', antwoord: V / t, tol: 0.02, hint: 'Hoeveelheid gas ÷ tijd.', uitwerking: `${V} ÷ ${t} = ${fmtSig(V / t, 2)} mL/s` },
          keuzeStap('e. Een groepje gebruikt gekookte aardappel. Wat nemen ze waar?', 'bijna geen gasbelletjes', [{ t: 'meer gas, want het is warm', uitleg: 'Bij koken denatureert katalase: het werkt niet meer, ook niet na afkoelen.' }, { t: 'evenveel gas', uitleg: 'Het enzym is gedenatureerd.' }], r, { id: 'e', uitwerking: 'Bij koken denatureert katalase. H₂O₂ ontleedt dan alleen heel langzaam vanzelf.' })
        ]
      };
    }
  },
  {
    id: 'lactose', titel: 'Melk zonder lactose', onderwerp: 'enzym', beeld: { soort: 'vat', enzym: 'lactase', demo: 'cyclus' },
    maak: r => ({
      intro: ['Lactose is een disacharide in melk. Het enzym lactase splitst lactose in glucose en galactose. Mensen met weinig lactase krijgen last van hun darmen na het drinken van melk.',
        'Fabrikanten maken lactosevrije melk door lactase aan de melk toe te voegen. Ook bestaan er tabletten met lactase.'],
      gegevens: ['Lactose: C₁₂H₂₂O₁₁', 'Glucose en galactose: C₆H₁₂O₆'],
      stappen: [
        keuzeStap('a. Welke vergelijking hoort bij de omzetting door lactase?', 'C₁₂H₂₂O₁₁ + H₂O → 2 C₆H₁₂O₆', [{ t: 'C₁₂H₂₂O₁₁ → 2 C₆H₁₂O₆', uitleg: 'Tel de H- en O-atomen: er is één H₂O nodig.' }, { t: 'C₁₂H₂₂O₁₁ + O₂ → 2 C₆H₁₂O₆', uitleg: 'Het is een hydrolyse: splitsen met water, geen reactie met zuurstof.' }], r, { id: 'a', uitwerking: 'Hydrolyse: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆' }),
        keuzeStap('b. Hoe heet dit soort reactie?', 'hydrolyse', ['condensatie', 'verbranding'].map(t => ({ t, uitleg: 'Bij splitsen met water spreek je van hydrolyse.' })), r, { id: 'b', uitwerking: 'Een binding wordt verbroken met een watermolecuul: hydrolyse.' }),
        keuzeStap('c. Lactase zet sacharose (gewone suiker) niet om. Waarom niet?', 'Sacharose past niet in het actieve centrum van lactase.', [{ t: 'Sacharose is geen suiker.', uitleg: 'Sacharose is wel een suiker; het heeft alleen een andere vorm.' }, { t: 'Sacharose lost niet op in melk.', uitleg: 'Sacharose lost goed op. Het gaat om de vorm.' }], r, { id: 'c', uitwerking: 'Enzymen zijn specifiek: alleen een substraat met de juiste vorm past in het actieve centrum.' }),
        keuzeStap('d. De lactase in een tablet komt uit een schimmel met een pH-optimum van ongeveer 5. Waarom werkt de tablet nog als hij door de maag (pH ≈ 2) gaat?', 'Een omhulsel beschermt het enzym tot in de darm.', [{ t: 'Enzymen werken bij elke pH.', uitleg: 'Bij een pH ver van het optimum werkt een enzym slecht of denatureert het.' }, { t: 'De maag verwarmt het enzym.', uitleg: 'De temperatuur in de maag is gewoon 37 °C.' }], r, { id: 'd', uitwerking: 'Zonder bescherming zou het zure milieu het enzym (blijvend) beschadigen. Een omhulsel lost pas op in de darm.' }),
        { id: 'e', soort: 'getal', vraag: 'e. Hoeveel gram glucose ontstaat er uit 10,0 g lactose? (M lactose = 342,3; M glucose = 180,2 g/mol)', eenheid: 'g', antwoord: 10 / 342.3 * 180.2, tol: 0.02, hint: 'Reken om naar mol lactose. Uit 1 mol lactose ontstaat 1 mol glucose.', diagnose: w => (klopt(w, 2 * 10 / 342.3 * 180.2, 0.02) ? 'Uit 1 lactose ontstaat 1 glucose en 1 galactose, niet 2 glucose.' : null), uitwerking: `10,0 ÷ 342,3 = 2,92·10⁻² mol → × 180,2 = ${fmtSig(10 / 342.3 * 180.2, 3)} g` }
      ]
    })
  },
  {
    id: 'wasmiddel', titel: 'Enzymen in waspoeder', onderwerp: 'omstandigheden', beeld: { soort: 'grafiekT', enzym: 'thermo' },
    maak: r => ({
      intro: ['In veel waspoeders zitten proteasen: enzymen die eiwitvlekken (bloed, ei, gras) afbreken. Op de verpakking staat: "Werkt al bij 30 °C".',
        'Sommige fabrikanten gebruiken een protease uit bacteriën die in hete bronnen leven. Dit enzym werkt het best bij ongeveer 75 °C.'],
      gegevens: [],
      stappen: [
        keuzeStap('a. Welke bindingen in een eiwitvlek breekt een protease?', 'peptidebindingen', ['waterstofbruggen', 'esterbindingen'].map(t => ({ t, uitleg: 'Een protease hydrolyseert de bindingen tussen aminozuren: peptidebindingen.' })), r, { id: 'a', uitwerking: 'Proteasen hydrolyseren peptidebindingen; zo ontstaan kleinere, oplosbare peptiden.' }),
        keuzeStap('b. Waarom wast een gewoon protease bij 90 °C slechter dan bij 40 °C?', 'Bij 90 °C denatureert het enzym.', [{ t: 'Bij 90 °C bewegen de deeltjes te langzaam.', uitleg: 'Bij hoge temperatuur bewegen deeltjes juist sneller.' }, { t: 'Bij 90 °C verdampt het substraat.', uitleg: 'Eiwit verdampt niet; het enzym verliest zijn vorm.' }], r, { id: 'b', uitwerking: 'Boven de denaturatietemperatuur verliest het enzym zijn vorm; het actieve centrum past dan niet meer.' }),
        keuzeStap('c. Waarom blijft het protease uit een heetwaterbacterie bij 75 °C wel heel?', 'Zijn eiwitstructuur heeft meer of sterkere bindingen tussen de zijketens.', [{ t: 'Het bestaat niet uit aminozuren.', uitleg: 'Het is ook een eiwit, met een stabielere vouwing.' }, { t: 'Het heeft geen actief centrum.', uitleg: 'Zonder actief centrum kan een enzym niet werken.' }], r, { id: 'c', uitwerking: 'Extra waterstofbruggen, ionbindingen en zwavelbruggen houden de tertiaire structuur bij hoge temperatuur intact.' }),
        keuzeStap('d. Waarom is wassen op lage temperatuur met enzymen beter voor het milieu?', 'Er is minder energie nodig om het water te verwarmen.', [{ t: 'Enzymen zijn giftig bij hoge temperatuur.', uitleg: 'Het gaat om energieverbruik.' }, { t: 'Bij lage temperatuur ontstaat meer CO₂.', uitleg: 'Minder verwarmen = minder energie = minder CO₂.' }], r, { id: 'd', uitwerking: 'Werken bij milde omstandigheden (lage temperatuur) bespaart energie: een principe van groene chemie.' })
      ]
    })
  },
  {
    id: 'maag', titel: 'Pepsine in de maag', onderwerp: 'pH', beeld: { soort: 'grafiekPh', enzym: 'pepsine', extra: 'amylase' },
    maak: r => {
      const pH = r.kies([1.5, 2.0, 2.5]);
      const h = 10 ** -pH;
      return {
        intro: ['In de maag zit zoutzuur. Het maagsap heeft een pH tussen 1,5 en 2,5. Het enzym pepsine breekt daar eiwitten af.', 'Speekselamylase uit de mond komt ook in de maag terecht.'],
        gegevens: [`pH van het maagsap in deze opgave: ${fmt(pH, 1)}`],
        stappen: [
          { id: 'a', soort: 'getal', vraag: 'a. Bereken [H₃O⁺] in het maagsap.', eenheid: 'mol L⁻¹', antwoord: h, tol: 0.02, hint: '[H₃O⁺] = 10^−pH', uitwerking: `10^−${fmt(pH, 1)} = ${fmtSig(h, 2)} mol/L` },
          keuzeStap('b. Waarom werkt speekselamylase niet meer in de maag?', 'De pH ligt ver van het optimum (pH ≈ 7): het enzym verliest zijn werkzame vorm.', [{ t: 'Er is geen zetmeel meer in de maag.', uitleg: 'Er komt wel zetmeel in de maag. Het gaat om de pH.' }, { t: 'Het is te warm in de maag.', uitleg: 'In de maag is het 37 °C: het optimum van amylase.' }], r, { id: 'b', uitwerking: 'Bij pH ≈ 2 nemen groepen in het eiwit H⁺ op; de lading en vorm van het actieve centrum veranderen.' }),
          keuzeStap('c. Pepsine komt met de maaginhoud in de dunne darm (pH ≈ 8). Wat gebeurt er?', 'Pepsine werkt daar (bijna) niet meer.', [{ t: 'Pepsine werkt daar sneller.', uitleg: 'Het optimum van pepsine ligt bij pH ≈ 2.' }], r, { id: 'c', uitwerking: 'Bij pH 8 ligt de pH ver van het optimum van pepsine; daar werken andere proteasen.' }),
          keuzeStap('d. Pepsine is zelf een eiwit. Waarom breekt pepsine zichzelf en de maagwand niet af?', 'De maagwand is beschermd door slijm, en pepsine ontstaat pas in de maag uit een inactieve voorloper.', [{ t: 'Pepsine is geen eiwit.', uitleg: 'Pepsine is wel een eiwit.' }, { t: 'Pepsine werkt alleen op vet.', uitleg: 'Pepsine is een protease: het breekt eiwitten af.' }], r, { id: 'd', uitwerking: 'Een slijmlaag beschermt de maagwand. Pepsine wordt gemaakt als inactief pepsinogeen en pas in het zure milieu actief.' })
        ]
      };
    }
  },
  {
    id: 'energie', titel: 'Een enzym en de energie van een reactie', onderwerp: 'energie', beeld: { soort: 'energie' },
    maak: r => {
      const E = { begin: r.kies([40, 50, 60]), eind: 0, topZonder: 0, topMet: 0 };
      E.eind = E.begin - r.kies([20, 30, 40]); E.topZonder = E.begin + r.kies([80, 90, 100]); E.topMet = E.begin + r.kies([30, 40, 50]);
      return {
        intro: ['Ureum wordt in de bodem omgezet in ammoniak en koolstofdioxide. Dat gaat zonder enzym heel langzaam. Het enzym urease versnelt de reactie sterk.',
          `In een energiediagram (in kJ per mol) ligt het beginniveau op ${E.begin}, het eindniveau op ${E.eind}. De top ligt zonder enzym op ${E.topZonder} en met enzym op ${E.topMet}.`],
        gegevens: ['CO(NH₂)₂ + H₂O → CO₂ + 2 NH₃'],
        stappen: [
          { id: 'a', soort: 'getal', vraag: 'a. Hoe groot is de activeringsenergie zonder enzym?', eenheid: 'kJ/mol', antwoord: ea(E, false), tol: 0.5, abs: true, hint: 'Top min beginniveau.', uitwerking: `${E.topZonder} − ${E.begin} = ${ea(E, false)} kJ/mol` },
          { id: 'b', soort: 'getal', vraag: 'b. Hoeveel kJ/mol verlaagt urease de activeringsenergie?', eenheid: 'kJ/mol', antwoord: E.topZonder - E.topMet, tol: 0.5, abs: true, hint: 'Verschil tussen de twee toppen.', uitwerking: `${E.topZonder} − ${E.topMet} = ${E.topZonder - E.topMet} kJ/mol` },
          { id: 'c', soort: 'getal', vraag: 'c. Hoe groot is de reactie-energie (met teken)?', eenheid: 'kJ/mol', antwoord: reactieEnergie(E), tol: 0.5, abs: true, hint: 'Eindniveau min beginniveau. Negatief = exotherm.', diagnose: w => (klopt(w, -reactieEnergie(E), 0.5, true) ? 'Let op het teken: eind − begin.' : null), uitwerking: `${E.eind} − ${E.begin} = ${reactieEnergie(E)} kJ/mol (exotherm)` },
          keuzeStap('d. Wat doet urease met de reactie-energie?', 'niets: die blijft gelijk', [{ t: 'die wordt kleiner', uitleg: 'Begin- en eindniveau blijven hetzelfde.' }, { t: 'die wordt groter', uitleg: 'Begin- en eindniveau blijven hetzelfde.' }], r, { id: 'd', uitwerking: 'Een katalysator verandert alleen de route (de top), niet het begin- en eindniveau.' })
        ]
      };
    }
  },
  {
    id: 'remmer', titel: 'Een medicijn als remmer', onderwerp: 'remming', beeld: { soort: 'vat', enzym: 'amylase', demo: 'remmer' },
    maak: r => ({
      intro: ['Sommige medicijnen voor mensen met diabetes remmen een enzym in de darm dat zetmeel afbreekt. Het medicijn lijkt op een stukje zetmeel en bindt in het actieve centrum, maar wordt niet omgezet.',
        'Daardoor komt glucose langzamer in het bloed.'],
      gegevens: [],
      stappen: [
        keuzeStap('a. Wat voor remmer is dit medicijn?', 'een competitieve remmer: hij strijdt met het substraat om het actieve centrum', [{ t: 'een denaturerende stof', uitleg: 'Het medicijn maakt de vorm van het enzym niet kapot.' }, { t: 'een katalysator', uitleg: 'Een katalysator versnelt; dit medicijn remt.' }], r, { id: 'a', uitwerking: 'Het medicijn bindt op dezelfde plek als het substraat: competitieve remming.' }),
        keuzeStap('b. Iemand eet een maaltijd met heel veel zetmeel. Wat gebeurt er met de remming?', 'die wordt kleiner: zetmeel bindt vaker dan het medicijn', [{ t: 'die wordt groter', uitleg: 'Meer substraat verdringt de remmer.' }, { t: 'die verandert niet', uitleg: 'Bij competitieve remming hangt het af van de verhouding substraat : remmer.' }], r, { id: 'b', uitwerking: 'Meer substraat → grotere kans dat een actief centrum substraat bindt in plaats van remmer.' }),
        keuzeStap('c. Waarom stijgt de glucose in het bloed langzamer?', 'Zetmeel wordt langzamer gesplitst, dus komt glucose langzamer vrij.', [{ t: 'Glucose wordt omgezet in zetmeel.', uitleg: 'Het medicijn remt alleen de afbraak.' }, { t: 'Het medicijn breekt glucose af.', uitleg: 'Het medicijn remt een enzym; het reageert zelf niet.' }], r, { id: 'c', uitwerking: 'De remmer vertraagt de hydrolyse van zetmeel; glucose ontstaat langzamer.' })
      ]
    })
  }
];
EXAMENS.push(
  {
    id: 'isoleucine', titel: 'Een bacterie maakt niet te veel', onderwerp: 'remming', beeld: { soort: 'keten', verbruik: 1 },
    maak: r => ({
      intro: ['Bacteriën maken het aminozuur isoleucine uit het aminozuur threonine. Dat gaat in vijf stappen, met vijf enzymen. Isoleucine bindt aan de allosterische plek van het eerste enzym en remt het.',
        'Een onderzoeker voegt isoleucine toe aan een kweek van deze bacteriën.'],
      gegevens: ['threonine → (vijf stappen) → isoleucine'],
      stappen: [
        keuzeStap('a. Wat gebeurt er met de aanmaak van isoleucine in de bacteriën?', 'die daalt: het eerste enzym wordt sterker geremd', [{ t: 'die stijgt: er is meer grondstof', uitleg: 'Isoleucine is het eindproduct, niet de grondstof.' }, { t: 'die blijft gelijk: de andere vier enzymen werken nog', uitleg: 'Zonder de eerste stap krijgen de andere enzymen geen substraat.' }], r, { id: 'a', uitwerking: 'Meer isoleucine → vaker gebonden aan de allosterische plek → eerste enzym trager → minder isoleucine gemaakt.' }),
        keuzeStap('b. Waarom is het gunstig dat juist het eerste enzym wordt geremd?', 'Zo hopen er geen tussenproducten op en gaat er geen threonine verloren.', [{ t: 'Het eerste enzym is altijd het grootste enzym.', uitleg: 'De grootte speelt hier geen rol.' }, { t: 'Zo ontstaan er meer tussenproducten.', uitleg: 'Dat zou juist gebeuren als het laatste enzym werd geremd.' }], r, { id: 'b', uitwerking: 'Remming aan het begin stopt de hele keten. De grondstof blijft beschikbaar voor andere reacties, zoals het maken van eiwitten.' }),
        keuzeStap('c. De onderzoeker voegt ook veel threonine toe. Heft dat de remming op?', 'nee: isoleucine zit niet in het actieve centrum', [{ t: 'ja: threonine verdringt isoleucine uit het actieve centrum', uitleg: 'Isoleucine bindt aan een andere plek, dus er is geen strijd om dezelfde plek.' }], r, { id: 'c', uitwerking: 'Dit is geen competitieve remming. In dit eenvoudige model past het substraat niet meer, hoeveel er ook is.' }),
        keuzeStap('d. Bij een mutant is de allosterische plek veranderd: isoleucine past er niet meer op. Het actieve centrum is normaal. Wat verwacht je?', 'De mutant maakt te veel isoleucine.', [{ t: 'De mutant maakt geen isoleucine.', uitleg: 'Het actieve centrum werkt nog.' }, { t: 'De mutant maakt evenveel, maar trager.', uitleg: 'De rem valt juist weg.' }], r, { id: 'd', uitwerking: 'Zonder terugkoppeling blijft het eerste enzym werken, ook als er al genoeg isoleucine is.' })
      ]
    })
  },
  {
    id: 'methanol', titel: 'Een vergiftiging met methanol', onderwerp: 'remming', beeld: { soort: 'vat', enzym: 'amylase', demo: 'remmer' },
    maak: r => ({
      intro: ['In de lever zet het enzym alcoholdehydrogenase (ADH) ethanol om in ethanal. Daarbij wordt NAD⁺ omgezet in NADH. NAD⁺ is een co-enzym.',
        'ADH zet ook methanol om. Daarbij ontstaan methanal en methaanzuur, die heel giftig zijn. Bij een methanolvergiftiging krijgt de patiënt ethanol toegediend.'],
      gegevens: ['ethanol: CH₃CH₂OH; ethanal: CH₃CHO', 'methanol: CH₃OH; methanal: HCHO'],
      stappen: [
        keuzeStap('a. Wat is de rol van NAD⁺ bij deze reactie?', 'Het is een co-enzym: een klein molecuul dat het enzym nodig heeft; het neemt H op.', [{ t: 'Het is het substraat van ADH.', uitleg: 'Het substraat is ethanol (of methanol).' }, { t: 'Het is een remmer.', uitleg: 'Zonder NAD⁺ werkt ADH juist niet.' }], r, { id: 'a', uitwerking: 'NAD⁺ is een co-enzym. Het wordt NADH: het neemt waterstof op van het substraat.' }),
        keuzeStap('b. Is de omzetting van ethanol tot ethanal een oxidatie of een reductie van ethanol?', 'oxidatie', [{ t: 'reductie', uitleg: 'Ethanol staat H af aan NAD⁺; ethanol wordt geoxideerd en NAD⁺ gereduceerd.' }], r, { id: 'b', uitwerking: 'Ethanol staat waterstof (elektronen) af: oxidatie. NAD⁺ wordt gereduceerd tot NADH.' }),
        keuzeStap('c. Waarom helpt ethanol bij een methanolvergiftiging?', 'Ethanol strijdt met methanol om het actieve centrum van ADH; er ontstaat minder gif.', [{ t: 'Ethanol reageert met methanol tot een onschadelijke stof.', uitleg: 'Ze reageren niet met elkaar; ze strijden om het enzym.' }, { t: 'Ethanol denatureert ADH.', uitleg: 'Dan zou ook ethanol niet meer worden afgebroken.' }], r, { id: 'c', uitwerking: 'Competitieve remming: ethanol bezet de actieve centra, methanol wordt trager omgezet en de nieren kunnen het uitscheiden.' }),
        keuzeStap('d. Wat volgt hieruit over de binding van ethanol aan ADH, vergeleken met methanol?', 'Ethanol bindt minstens even sterk als methanol.', [{ t: 'Ethanol bindt veel zwakker.', uitleg: 'Dan zou ethanol methanol niet kunnen verdringen.' }], r, { id: 'd', uitwerking: 'Om methanol te verdringen moet ethanol (minstens) even goed binden.' }),
        keuzeStap('e. Iemand drinkt nog meer alcohol, maar de afbraaksnelheid stijgt niet. Waardoor?', 'Alle actieve centra van ADH zijn bezet: verzadiging.', [{ t: 'ADH is gedenatureerd.', uitleg: 'Dan zou er geen afbraak meer zijn.' }, { t: 'Er is te veel NADH.', uitleg: 'Het gaat om het aantal actieve centra.' }], r, { id: 'e', uitwerking: 'Bij veel substraat zijn alle actieve centra bezet. De snelheid is dan maximaal (verzadiging).' })
      ]
    })
  },
  {
    id: 'trypsine', titel: 'Trypsine knipt eiwitten', onderwerp: 'specificiteit', beeld: { soort: 'zijgroepen', g1: 'asp', g2: 'his' },
    maak: r => {
      const seq = r.kies(['GAKLMERSTV', 'MKTAWRGLKE', 'PLKSDRAVTG', 'AVRKLESGRT']);
      const stukken = []; let cur = '';
      for (let i = 0; i < seq.length; i++) { cur += seq[i]; if ((seq[i] === 'K' || seq[i] === 'R') && i < seq.length - 1) { stukken.push(cur); cur = ''; } }
      stukken.push(cur);
      return {
        intro: ['Het enzym trypsine hydrolyseert peptidebindingen aan de carboxylzijde van lysine (K) en arginine (R). De lange, positief geladen zijketens van K en R passen in een holte (pocket) van het enzym. Onderin die holte zit een negatief geladen zijgroep.',
          `Een peptide heeft de volgorde (in éénletterafkortingen): ${seq}.`],
        gegevens: ['K = lysine, R = arginine', 'Trypsine knipt direct na K of R'],
        stappen: [
          { id: 'a', soort: 'getal', vraag: 'a. In hoeveel stukken knipt trypsine dit peptide?', eenheid: '', antwoord: stukken.length, tol: 0, abs: true, hint: 'Zoek alle K en R. Na elke K of R (niet aan het eind) komt een knip.', uitwerking: `${stukken.join(' + ')} → ${stukken.length} stukken` },
          { id: 'b', soort: 'getal', vraag: 'b. Hoeveel watermoleculen zijn daarvoor nodig?', eenheid: 'H₂O', antwoord: stukken.length - 1, tol: 0, abs: true, hint: 'Elke geknipte peptidebinding kost één watermolecuul.', uitwerking: `${stukken.length - 1} peptidebindingen gehydrolyseerd → ${stukken.length - 1} H₂O` },
          keuzeStap('c. Welke binding houdt de zijketen van lysine vast in de holte?', 'een ionbinding tussen –NH₃⁺ en een –COO⁻ in de holte', [{ t: 'een peptidebinding', uitleg: 'Dan zou het substraat vastzitten aan het enzym.' }, { t: 'een vanderwaalsbinding tussen twee apolaire groepen', uitleg: 'Lysine is geladen; onderin zit een negatieve groep.' }], r, { id: 'c', uitwerking: 'De positieve –NH₃⁺ van lysine en een negatieve –COO⁻ in de holte trekken elkaar aan: een ionbinding.' }),
          keuzeStap('d. Waarom knipt trypsine niet na glutaminezuur (E)?', 'De zijketen van E is negatief en past niet bij de negatieve groep in de holte.', [{ t: 'E heeft geen zijketen.', uitleg: 'E heeft wel een zijketen (–CH₂CH₂COOH).' }, { t: 'Trypsine knipt overal.', uitleg: 'Trypsine is specifiek.' }], r, { id: 'd', uitwerking: 'Gelijke ladingen stoten elkaar af: een –COO⁻ past niet bij de –COO⁻ in de holte.' })
        ]
      };
    }
  }
);
export function maakExamen(id, r = maakToeval()) {
  const e = EXAMENS.find(x => x.id === id);
  if (!e) throw new RangeError('Onbekende examenopgave.');
  return { id: e.id, titel: e.titel, onderwerp: e.onderwerp, beeld: e.beeld, ...e.maak(r) };
}
