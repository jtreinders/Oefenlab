/* NAD⁺ als taxi — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Taxi's rijden een rondje tussen de glycolyse (laden: twee elektronen erin) en het mitochondrium (lossen: de elektronen gaan
   naar zuurstof). Een lege taxi is NAD⁺, een volle is NADH. Valt de zuurstof weg, dan kan er niet meer worden gelost.
   De volle taxi's blijven staan, er ontstaat een rij en bij de glycolyse komt geen lege taxi meer aan.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { taxiAnimatie } from './nad-taxis.js';
     taxiAnimatie('nad-taxis');
   en in de hulptekst: <div data-uh-anim="nad-taxis"></div>
   Een variant is een instelling, geen kopie:
     taxiAnimatie('fad-taxis', { leeg: 'FAD', vol: 'FADH₂', proces: 'de citroenzuurcyclus', brandstof: 'acetyl-CoA', model: { taxis: 4 } });
   `leeg` en `vol` zijn de namen van de lege en de volle taxi, `proces` (met lidwoord) is waar wordt geladen, `plek` (met lidwoord)
   waar wordt gelost, `brandstof` wat er bij het proces nog genoeg is. `model` verandert de getallen van het rekenmodel.
   De aantallen komen altijd uit `telling`: ze worden nergens met de hand ingevuld.

   Het bestand staat in de map van het lab, want de animatie hoort bij één lab.
   Geen DOM: `taxi`, `telling`, `momenten`, `modeltijd`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/nad-taxis.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', STOP = '#c2410c';
/* De kleuren van het labbeeld (processen.js): NADH paars, NAD⁺ lichtpaars, elektronen blauw, zuurstof rood, glycolyse blauwgrijs,
   de keten oranje en grijs als hij stilstaat. */
export const KLEUR = { vol: '#8059b5', leeg: '#e6dff3', elektron: '#1d5fd8', zuurstof: '#e0463c', proces: '#dfe9f7', procesrand: '#5f7fa8', plek: '#f29a6b', stil: '#c9ced6' };
const klem = x => Math.max(0, Math.min(1, x));
const E = 1e-9;   // een gebeurtenis telt vanaf haar eigen moment, ook als de computer een fractie te laag uitkomt

/** De getallen van het model. De tijd telt in beurten: elke beurt komt er één taxi aan bij de glycolyse.
    taxis: het aantal taxi's (even) · staan: hoe lang laden of lossen duurt (korter dan een beurt, zodat de vorige taxi weg is
    als de volgende aankomt) · weg: de beurt waarop de zuurstof op is (een heel getal) · tussen: de afstand tussen twee wachtende
    taxi's, als deel van het hele rondje. */
export const STANDAARD = { taxis: 6, staan: .6, weg: 4, tussen: .048 };

/** Hoeveel beurten een rit van de ene plek naar de andere duurt. Eén rondje (laden, heen, lossen, terug) duurt precies zoveel
    beurten als er taxi's zijn. De taxi's rijden één beurt na elkaar. Daardoor is er op hetzelfde moment één taxi klaar met laden
    en één klaar met lossen. */
export const rit = (m = STANDAARD) => m.taxis / 2 - m.staan;
/** Welk deel van het rondje een rijdende taxi per beurt aflegt. Elke rit is een half rondje. */
export const snelheid = (m = STANDAARD) => .5 / rit(m);

/** De laatste rit van taxi i: de eerste keer dat hij bij het mitochondrium aankomt en er geen zuurstof meer is.
    vertrek: de beurt waarop hij vol bij de glycolyse wegrijdt · rij: zijn plaats in de rij (0 = vooraan) ·
    plek: waar hij stil komt te staan · aankomst: wanneer hij daar is. */
export function laatste(i, m = STANDAARD) {
  const P = m.taxis, r = rit(m);
  let a = P / 2 - i; while (a < m.weg) a += P;           // de beurten waarop deze taxi bij het mitochondrium aankomt: laden + rit − i, en dan elk rondje
  const rij = a - m.weg, plek = .5 - rij * m.tussen;
  return { vertrek: a - r, rij, plek, aankomst: a - r + plek / snelheid(m) };
}

/** Rekenmodel voor één taxi op beurt tau. plek: waar hij is op het rondje (0 = bij de glycolyse, 0,5 = bij het mitochondrium) ·
    vol: heeft hij elektronen bij zich · laden / lossen: hoe ver het laden of lossen is (0 tot 1), of null · rij: zijn plaats in de
    rij als hij stilstaat omdat hij niet kan lossen, anders null.
    De regels: laden kan altijd. Lossen kan alleen als er zuurstof is. Een taxi telt als vol zodra het laden klaar is, en als
    leeg zodra het lossen klaar is. */
export function taxi(i, tau, m = STANDAARD) {
  const P = m.taxis, r = rit(m), st = m.staan, v = snelheid(m), L = laatste(i, m);
  if (tau >= L.vertrek - E) {                                 // de laatste rit: vol wegrijden en achteraan aansluiten
    const plek = Math.min(Math.max(0, tau - L.vertrek) * v, L.plek);
    return { i, plek, vol: true, laden: null, lossen: null, rij: tau >= L.aankomst - E ? L.rij : null };
  }
  let u = (tau + i) % P; if (u < 0) u += P;               // waar deze taxi is in zijn rondje
  if (u < st - E) return { i, plek: 0, vol: false, laden: u / st, lossen: null, rij: null };
  if (u < st + r - E) return { i, plek: Math.max(0, u - st) * v, vol: true, laden: null, lossen: null, rij: null };
  if (u < 2 * st + r - E) return { i, plek: .5, vol: true, laden: null, lossen: Math.max(0, u - st - r) / st, rij: null };
  return { i, plek: .5 + Math.max(0, u - 2 * st - r) * v, vol: false, laden: null, lossen: null, rij: null };
}

/** Rekenmodel voor het geheel: alle taxi's op beurt tau, geteld. De glycolyse loopt zolang er nog een lege taxi is. */
export function telling(tau, m = STANDAARD) {
  const taxis = Array.from({ length: m.taxis }, (_, i) => taxi(i, tau, m)), vol = taxis.filter(T => T.vol).length;
  return { taxis, vol, leeg: m.taxis - vol, wachten: taxis.filter(T => T.rij !== null).length, zuurstof: tau < m.weg - E, loopt: vol < m.taxis };
}

/** De gebeurtenissen, in beurten. eerste: de eerste taxi is geladen en de eerste gelost · weg: de zuurstof is op ·
    daalt: de eerste taxi is geladen zonder dat er een is gelost · stil: de laatste lege taxi is geladen · rij: de laatste taxi
    sluit aan in de rij. Alleen `weg` is een instelling; de rest volgt uit het model. */
export function momenten(m = STANDAARD) {
  return { eerste: m.staan, weg: m.weg, daalt: m.weg + m.staan, stil: m.weg + m.taxis / 2 - 1 + m.staan, rij: Math.max(...Array.from({ length: m.taxis }, (_, i) => laatste(i, m).aankomst)) };
}

export const FASEN = 6;
/** De beurten van de zes stilstaande beelden (bij "minder beweging" t = 0, 0,2, … , 1). Elk beeld valt midden in een eigen fase:
    taxi's rijden rond · het loopt · zuurstof weg · de laatste lege taxi wordt geladen · alle taxi's vol · alle taxi's in de rij. */
export function stilstaan(m = STANDAARD) {
  const K = momenten(m);
  return [0, 2.5, K.weg + m.staan / 2, K.stil - m.staan / 2, K.stil + .4, K.rij + .4];
}

const RUST = .08;
/** De beurt in het model die bij tijdstip t van de animatie (0 tot 1) hoort. De animatie staat op elk stilstaand beeld even stil
    en loopt dan door naar het volgende, overal in hetzelfde tempo. Het langste stuk bepaalt dat tempo. */
export function modeltijd(t, m = STANDAARD) {
  const S = stilstaan(m), n = FASEN - 1, tempo = Math.max(...S.slice(1).map((s, k) => s - S[k])) / (1 / n - RUST);
  const k = Math.min(n - 1, Math.floor(klem(t) * n + 1e-9)), wacht = 1 / n - (S[k + 1] - S[k]) / tempo;
  return S[k] + Math.max(0, klem(t) - k / n - wacht) * tempo;
}

const NAMEN = { leeg: 'NAD⁺', vol: 'NADH', proces: 'de glycolyse', plek: 'het mitochondrium', brandstof: 'glucose' };
/** De getallen van een instelling. Een instelling waarbij de zinnen of de stilstaande beelden niet meer kloppen, wordt geweigerd. */
export function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, S = stilstaan(m), K = momenten(m);
  if (!Number.isInteger(m.taxis) || m.taxis % 2 || m.taxis < 4 || m.taxis > 8) throw new Error('nad-taxis: het aantal taxi’s is 4, 6 of 8');
  if (!Number.isInteger(m.weg) || m.weg < 3) throw new Error('nad-taxis: de zuurstof valt weg op een hele beurt, niet vóór beurt 3');
  if (!(m.staan >= .3 && m.staan <= .8)) throw new Error('nad-taxis: laden en lossen duren 0,3 tot 0,8 beurt');
  if (!(m.tussen > 0) || (m.taxis - 1) * m.tussen > .4) throw new Error('nad-taxis: de rij past niet op de weg');
  if (S.some((s, k) => k && s <= S[k - 1]) || S[4] > K.rij - .05) throw new Error('nad-taxis: de stilstaande beelden vallen niet elk in een eigen fase');
  return m;
}

/** Wat er op tijdstip t te zien is: de beurt in het model, de fase en de telling. */
export function toestand(t, inst) {
  const m = model(inst), tau = modeltijd(t, m), K = momenten(m);
  return { ...telling(tau, m), tau, fase: [K.eerste, K.weg, K.daalt, K.stil, K.rij].filter(g => tau >= g - 1e-9).length };
}

const hoofd = s => s[0].toUpperCase() + s.slice(1);
/** De zes vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), N = m.taxis, S = stilstaan(m).map(s => telling(s, m));
  return [
    `Er rijden ${N} taxi’s rond. Een lege taxi is ${I.leeg}, een volle is ${I.vol}. Bij ${I.proces} laadt een taxi elektronen. Bij ${I.plek} geeft hij ze af.`,
    `Er is zuurstof. Elke keer dat er een taxi wordt geladen, wordt er ook een gelost. Er blijven ${S[1].leeg} lege en ${S[1].vol} volle taxi’s. ${hoofd(I.proces)} loopt door.`,
    `De zuurstof is op. De volle taxi bij ${I.plek} kan zijn elektronen niet meer kwijt en blijft staan. Er zijn nog ${S[2].leeg} lege taxi’s.`,
    `Elke lege taxi die nog bij ${I.proces} aankomt, wordt geladen en sluit vol achteraan in de rij. Er komt geen lege taxi terug: het aantal daalt van ${S[2].leeg} naar ${S[4].leeg}.`,
    `Alle ${S[4].vol} taxi’s zijn vol. Er is geen ${I.leeg} meer. ${hoofd(I.proces)} staat stil, ook al is er nog genoeg ${I.brandstof}.`,
    `De ${S[5].wachten} volle taxi’s staan in de rij. Ze kunnen hun elektronen nergens kwijt. Zonder lege taxi kan ${I.proces} niet verder.`
  ];
}

/* Maten van de tekening (viewBox 360 × 196). De weg is een langgerekt rondje: boven de volle taxi's heen, onder de lege terug. */
const CY = 92, R = 32, XL = 62, XR = 298, RECHT = XR - XL, KWART = Math.PI * R / 2;
export const LENGTE = 2 * RECHT + 4 * KWART;
const PERRON = { proces: XL - R + 17, plek: XR + R - 17 };
const f1 = x => x.toFixed(1);

/** Plek op de weg: deel van het rondje (0 = bij de glycolyse, uiterst links; 0,5 = bij het mitochondrium, uiterst rechts) naar
    x, y en de rijrichting in graden. De weg zelf wordt met dezelfde maten getekend. */
export function opRoute(deel) {
  const s = (((deel % 1) + 1) % 1) * LENGTE, punt = (cx, hoek) => ({ x: cx + R * Math.cos(hoek), y: CY + R * Math.sin(hoek), hoek: hoek * 180 / Math.PI + 90 });
  if (s < KWART) return punt(XL, Math.PI + s / R);
  if (s < KWART + RECHT) return { x: XL + s - KWART, y: CY - R, hoek: 0 };
  if (s < 3 * KWART + RECHT) return punt(XR, -Math.PI / 2 + (s - KWART - RECHT) / R);
  if (s < 3 * KWART + 2 * RECHT) return { x: XR - (s - 3 * KWART - RECHT), y: CY + R, hoek: 180 };
  return punt(XL, Math.PI / 2 + (s - 3 * KWART - 2 * RECHT) / R);
}
/* De twee elektronen in een taxi: hun plek ten opzichte van het midden van de taxi, omgerekend naar de tekening. */
const ZITPLAATS = [-6, .5];
const zit = (p, k) => { const a = p.hoek * Math.PI / 180; return [p.x + ZITPLAATS[k] * Math.cos(a), p.y + ZITPLAATS[k] * Math.sin(a)]; };
const elektron = (x, y, extra = '') => `<circle${extra} cx="${f1(x)}" cy="${f1(y)}" r="3" fill="${KLEUR.elektron}" stroke="#fff" stroke-width="1.1"/>`;
const wagen = (vol, extra = '') => `<rect${extra} x="-12" y="-7" width="24" height="14" rx="4" fill="${vol ? KLEUR.vol : KLEUR.leeg}" stroke="${INKT}" stroke-width="1.6"/><path d="M6 -5v10" stroke="${INKT}" stroke-width="1.6" stroke-linecap="round"/>`;
const o2 = (x, y) => `<g data-o2="ja"><circle cx="${x - 3.5}" cy="${y}" r="4.5" fill="${KLEUR.zuurstof}" stroke="${INKT}" stroke-width="1.1"/><circle cx="${x + 3.5}" cy="${y}" r="4.5" fill="${KLEUR.zuurstof}" stroke="${INKT}" stroke-width="1.1"/></g>`;
const kaal = s => s.replace(/^(de|het) /, '');

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, S = toestand(t, inst);
  let s = `<svg viewBox="0 0 360 196" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-zuurstof="${S.zuurstof ? 'ja' : 'nee'}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">${S.zuurstof ? 'Er is zuurstof' : 'De zuurstof is op'}</text>`;
  /* de weg: één gesloten rondje, met pijltjes voor de rijrichting */
  const weg = `M${XL} ${CY - R}H${XR}A${R} ${R} 0 0 1 ${XR} ${CY + R}H${XL}A${R} ${R} 0 0 1 ${XL} ${CY - R}z`;
  s += `<path d="${weg}" fill="none" stroke="#c9d3e0" stroke-width="22"/><path d="${weg}" fill="none" stroke="#f3f5f9" stroke-width="19"/>`;
  for (const x of [120, 180, 240]) s += `<path d="M${x - 3} ${CY - R - 5}l5 5l-5 5M${x + 3} ${CY + R - 5}l-5 5l5 5" fill="none" stroke="#aab3c2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* links de glycolyse (laden), rechts het mitochondrium (lossen): een perron aan de binnenkant van de bocht */
  s += `<rect data-perron="proces" data-stand="${S.loopt ? 'loopt' : 'stil'}" x="${PERRON.proces - 4}" y="${CY - 15}" width="8" height="30" rx="3" fill="${S.loopt ? KLEUR.proces : KLEUR.stil}" stroke="${S.loopt ? KLEUR.procesrand : ZACHT}" stroke-width="1.6"/>`;
  s += `<rect data-perron="plek" data-stand="${S.zuurstof ? 'open' : 'dicht'}" x="${PERRON.plek - 4}" y="${CY - 15}" width="8" height="30" rx="3" fill="${S.zuurstof ? KLEUR.plek : KLEUR.stil}" stroke="${S.zuurstof ? INKT : ZACHT}" stroke-width="1.6"/>`;
  s += `<text x="${PERRON.proces + 10}" y="${CY - 3}" font-size="15" font-weight="700" fill="${INKT}">${kaal(I.proces)}</text>`;
  s += `<text data-proces="${S.loopt ? 'loopt' : 'stil'}" x="${PERRON.proces + 10}" y="${CY + 15}" font-size="14" font-weight="${S.loopt ? 400 : 700}" fill="${S.loopt ? INKT : STOP}">${S.loopt ? 'loopt' : 'staat stil'}</text>`;
  s += `<text x="${PERRON.plek - 10}" y="${CY - 3}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${kaal(I.plek)}</text>`;
  if (S.zuurstof) s += `<text x="${PERRON.plek - 36}" y="${CY + 15}" font-size="14" text-anchor="end" fill="${INKT}">zuurstof</text>${o2(PERRON.plek - 26, CY + 10)}`;
  else s += `<text x="${PERRON.plek - 10}" y="${CY + 15}" font-size="14" font-weight="700" text-anchor="end" fill="${STOP}">geen zuurstof</text>`;
  /* de taxi's: van boven gezien, de streep is de voorruit. Vol = paars met twee elektronen, leeg = licht. */
  let los = '';
  for (const T of S.taxis) {
    const p = opRoute(T.plek), binnen = T.vol && T.lossen === null;
    s += `<g data-taxi="${T.i}" data-lading="${T.vol ? 'vol' : 'leeg'}" data-plek="${T.plek.toFixed(4)}"${T.rij !== null ? ` data-rij="${T.rij}"` : ''} transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.hoek)})">${wagen(T.vol)}${binnen ? ZITPLAATS.map(x => elektron(x, 0)).join('') : ''}</g>`;
    /* laden en lossen: de elektronen schuiven tussen het perron en de taxi. De taxi telt pas als vol of leeg als dat klaar is. */
    const deel = T.laden !== null ? T.laden : T.lossen !== null ? 1 - T.lossen : null, px = T.laden !== null ? PERRON.proces : PERRON.plek;
    if (deel !== null) for (const k of [0, 1]) { const [zx, zy] = zit(p, k), py = CY + (k ? -5 : 5); los += elektron(px + (zx - px) * deel, py + (zy - py) * deel, ` data-los="${T.laden !== null ? 'laden' : 'lossen'}"`); }
  }
  s += los;
  /* de telling, tegelijk de legenda */
  s += `<g transform="translate(26 154)">${wagen(false)}</g><text x="44" y="160" fill="${INKT}"><tspan data-aantal="leeg" font-size="19" font-weight="700">${S.leeg}</tspan><tspan font-size="14"> leeg: ${I.leeg}</tspan></text>`;
  s += `<g transform="translate(196 154)">${wagen(true)}${ZITPLAATS.map(x => elektron(x, 0)).join('')}</g><text x="214" y="160" fill="${INKT}"><tspan data-aantal="vol" font-size="19" font-weight="700">${S.vol}</tspan><tspan font-size="14"> vol: ${I.vol}</tspan></text>`;
  s += `${elektron(22.5, 180)}${elektron(29.5, 180)}<text x="44" y="185" font-size="14" fill="${INKT}">elektronen</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen en eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function taxiAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 34000, fasen: FASEN,
    naam: 'Taxi’s rijden een rondje tussen de glycolyse, waar ze elektronen laden, en het mitochondrium, waar ze die afgeven. Als de zuurstof op is, blijven de volle taxi’s in een rij staan.',
    teken: t => beeld(t, inst)
  };
}
