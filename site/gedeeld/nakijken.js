/* nakijken.js – getallen lezen en nakijken, één keer voor de hele site (#1578, audit Vakinhoud 24-12-2026, #2269 en #2270).

   Gebruik in een lab (ES-module):
     import {leesGetal, getalGoed} from '../../gedeeld/nakijken.js';
     const v = leesGetal('1,25·10³ N');                       // 1250
     getalGoed({antwoord: 11.58, tol: 0.02}, leesGetal('12')) // true: goed afgerond op twee cijfers

   LEZEN (leesGetal, leesInvoer)
     - Een komma en een punt zijn allebei een decimaalteken. Eén punt is altijd een decimaalteken: 0.075 is 0,075.
       Alleen 1.250.000 (twee of meer punten) en 1.250,5 (punt vóór een komma) zijn duizendtallen. 1 250 mag ook.
     - Het minteken mag - of − zijn. Machten van tien: 1,25·10³, 1,25e3, 1,25 × 10^3, 1,25*10^-3 en 10⁻³.
     - Een eenheid achter het getal mag (12,5 N). Er wordt niet gekeken of de eenheid klopt.
     - Onzin, twee getallen of een leeg veld geven NaN.
     - puntAanwijzing(tekst, antwoord) geeft een zin voor de feedback als de leerling 12.000 typte en 12 000 bedoelde.

   NAKIJKEN (getalGoed). Een stap mag bevatten:
     antwoord   het juiste getal
     tol        toegestane afwijking als deel van het antwoord (0.02 = 2 %). Standaard 1 %. 0 = exact.
     niveau     'vmbo' (ook bb, kb, gt, tl, basis, kader): de marge is minstens 5 % (besluit JT 24-12-2026).
     streng     true: alleen de marge telt, geen afrondregel en geen ruimere vmbo-marge.
                Voor afleesvragen (Meetinstrumenten) en gemiddelden (Onderzoeken).
     afrond     aantal decimalen waarop de leerling mag afronden, bijvoorbeeld 2 bij euro's of kleine stromen.
                Dan is 0,03 goed bij 0,026, ook al is dat meer dan 10 % verschil.
     minMarge   kleinste marge in de eenheid van het antwoord (nooit meer dan 10 % van het antwoord).
                Zonder minMarge: 0,05 vanaf 1, daaronder alleen de marge.
     eenheid    bij 'K' (of kelvin: true) zijn t + 273 en t + 273,15 allebei goed.

   Afrondregel (besluit JT 24-12-2026): een antwoord is ook goed als het de juiste waarde is, afgerond op het aantal
   significante cijfers dat de leerling typt, met een minimum van twee. 12 is goed bij 11,58 en 15 000 bij 14 580;
   10 bij 11,58 niet. De regel geldt niet bij tol 0 of streng.
   Er is geen vaste absolute speling: bij een antwoord dat niet 0 is, telt 0 of het verkeerde teken nooit goed.

   Getest in bronnen/tests/nakijken.test.mjs en bronnen/tests/techniek-getal.test.mjs. */

const SUPER = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+'};
const NIETS = {waarde: NaN, cijfers: 0, eenheid: ''};

// Het getal zelf: cijfers met punten, komma's en spaties als scheiding.
function leesMantisse(tekst) {
  let s = tekst.replace(/(\d) (?=\d{3}(?:\D|$))/g, '$1');          // 1 250 000
  if (/\s/.test(s) || !/\d/.test(s) || !/^[\d.,]+$/.test(s)) return null;
  const punten = (s.match(/\./g) || []).length, kommas = (s.match(/,/g) || []).length;
  const groepen = /^\d{1,3}(?:[.,]\d{3})+$/;
  if (punten && kommas) {                                           // 1.250,5 of 1,250.5: het laatste teken is het decimaalteken
    const dec = s.lastIndexOf('.') > s.lastIndexOf(',') ? '.' : ',', dui = dec === '.' ? ',' : '.';
    const [heel, rest, ...meer] = s.split(dec);
    if (meer.length || !(heel.split(dui).every((g, i) => i ? /^\d{3}$/.test(g) : /^\d{1,3}$/.test(g)))) return null;
    s = heel.split(dui).join('') + '.' + rest;
  } else if (punten > 1 || kommas > 1) {                            // 1.250.000
    if (!groepen.test(s)) return null;
    s = s.replace(/[.,]/g, '');
  } else s = s.replace(',', '.');                                   // één punt of één komma: decimaalteken
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(s)) return null;
  let c = s.replace('.', '').replace(/^0+/, '');
  if (!s.includes('.')) c = c.replace(/0+$/, '');                   // 15000: de nullen achteraan tellen niet mee
  return {getal: Number(s), cijfers: Math.max(1, c.length)};
}

/** Leest wat een leerling typt. Geeft {waarde, cijfers, eenheid}; waarde is NaN als het geen getal is.
    cijfers = het aantal significante cijfers dat is getypt. opties.eenheid = false: geen eenheid toestaan. */
export function leesInvoer(tekst, opties = {}) {
  let s = String(tekst ?? '').replace(/[\u00a0\u2009\u202f]/g, ' ').trim().replace(/^[≈=]\s*/, '').replace(/[−–]/g, '-');
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m, i, alles) => /10$/.test(alles.slice(0, i)) ? '^' + [...m].map(c => SUPER[c]).join('') : m);
  s = s.replace(/^([+-]?)\s*€\s*/, '$1').replace(/\.(?=\s*10\s*(?:\^|[+-]\d))/, '·');   // € 3,50 en 1,25.10^3
  if (opties.breuk) {                                               // 1/3 (Lenzen)
    const [teller, noemer, ...meer] = s.split('/');
    const t = !meer.length && noemer != null ? leesInvoer(teller, {eenheid: false}).waarde : NaN, n = Number.isFinite(t) ? leesInvoer(noemer, {eenheid: false}).waarde : NaN;
    if (Number.isFinite(n) && n !== 0) return {waarde: t / n, cijfers: 9, eenheid: ''};
  }
  const alleenMacht = s.match(/^([+-]?)\s*()()10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?()\s*(.*)$/);
  const m = alleenMacht || s.match(/^([+-]?)\s*([\d.,]*(?:\d|[.,])(?: \d{3})*[\d.,]*)?\s*(?:([x×*·⋅])\s*10\s*(?:\^\s*\(?\s*([+-]?\d+)\s*\)?|([+-]\d+))|[eE]([+-]?\d+))?\s*(.*)$/);
  if (!m) return NIETS;
  const [, teken, mant0, maal, macht10a, macht10b, machtE0, rest0] = alleenMacht ? [...m.slice(0, 5), undefined, undefined, m[6]] : m;
  const mant = mant0 || null, macht10 = macht10a ?? macht10b, machtE = machtE0, rest = rest0 ?? '';
  const macht = macht10 ?? machtE;
  if (mant == null && (macht10 == null || maal)) return NIETS;       // alleen 10^3 mag zonder getal ervoor
  const getal = mant == null ? {getal: 1, cijfers: 1} : leesMantisse(mant.trim());
  if (!getal) return NIETS;
  const eenheid = rest.trim();
  if (eenheid && (opties.eenheid === false || /^[x×*·⋅]\s*[\d(]/.test(eenheid) || !/^[\p{L}µμΩ°%€‰]/u.test(eenheid) || eenheid.length > 24)) return NIETS;
  const waarde = Number(`${teken === '-' ? '-' : ''}${getal.getal}e${macht ?? 0}`);
  if (!Number.isFinite(waarde)) return NIETS;
  return {waarde, cijfers: getal.cijfers, eenheid};
}

// Het aantal cijfers dat bij het laatst gelezen getal is getypt, zodat getalGoed(stap, leesGetal(invoer)) weet
// dat 1,50 drie cijfers heeft. Een lab mag het aantal ook zelf meegeven als derde argument van getalGoed.
let laatstGelezen = null;

/** Het getal dat de leerling typt, of NaN. Zie de regels bovenaan. */
export function leesGetal(tekst, opties) {
  const gelezen = leesInvoer(tekst, opties);
  if (Number.isFinite(gelezen.waarde)) laatstGelezen = gelezen;
  return gelezen.waarde;
}

/** Typte de leerling een punt als duizendtal (12.000 voor twaalfduizend)? Dan is het antwoord fout gelezen als 12.
    Geeft een aanwijzing voor in de feedback, of '' als dat hier niet speelt. */
export function puntAanwijzing(tekst, antwoord) {
  const s = String(tekst ?? '').trim().match(/^[-+−]?([1-9]\d{0,2})\.(\d{3})(?=$|\s|[^\d.,])/);
  if (!s || !Number.isFinite(antwoord) || antwoord === 0) return '';
  const bedoeld = Number(s[1] + s[2]);
  if (Math.abs(bedoeld - Math.abs(antwoord)) > 0.05 * Math.abs(antwoord)) return '';
  return `Een punt lezen we als komma: ${s[1]}.${s[2]} is ${s[1]},${s[2]}. Typ ${bedoeld} of ${s[1]} ${s[2]}.`;
}

/** Aantal significante cijfers van een getal (zonder nullen achteraan): 15000 → 2, 0,075 → 2, 1,5 → 2. */
export function cijfersVan(waarde) {
  if (!Number.isFinite(waarde) || waarde === 0) return 1;
  return Math.abs(waarde).toExponential(11).split('e')[0].replace('.', '').replace(/0+$/, '').length || 1;
}

// Speling voor afrondfouten van de computer. Relatief, dus ook goed voor antwoorden als 4,1 × 10⁻¹⁹.
const speling = antwoord => Math.abs(antwoord) * 1e-9;

// Aantal decimalen dat de leerling (zichtbaar) heeft ingevuld.
export function decimalen(waarde) {
  const [cijfers, macht = '0'] = String(waarde).toLowerCase().split('e');
  const i = cijfers.indexOf('.');
  return Math.max(0, (i < 0 ? 0 : cijfers.length - i - 1) - Number(macht));
}

const zelfdeTeken = (a, b) => a !== 0 && b !== 0 && Math.sign(a) === Math.sign(b);

// Is `waarde` het juiste antwoord, afgerond op het aantal decimalen van de leerling (minstens 2)?
// 0,11 bij 0,107 en 0,2 bij 0,195 zijn goed. Nul, het verkeerde teken of een grove afronding
// (meer dan 10 % ernaast, zoals 0,01 bij 0,006) tellen niet.
export function afgerondGoed(antwoord, waarde) {
  if (!Number.isFinite(waarde) || !Number.isFinite(antwoord) || !zelfdeTeken(antwoord, waarde)) return false;
  const verschil = Math.abs(waarde - antwoord), eps = speling(antwoord);
  return verschil <= 0.5 * 10 ** -Math.max(2, decimalen(waarde)) + eps && verschil <= 0.1 * Math.abs(antwoord) + eps;
}

/** Is `waarde` het juiste antwoord, afgerond op `cijfers` significante cijfers (minstens twee)?
    Precies op de helft (1,35 → 1,3 of 1,4) tellen beide kanten goed. */
export function significantGoed(antwoord, waarde, cijfers = cijfersVan(waarde)) {
  if (!Number.isFinite(waarde) || !Number.isFinite(antwoord) || !zelfdeTeken(antwoord, waarde)) return false;
  const a = Math.abs(antwoord), n = Math.max(2, Math.floor(cijfers) || 0);
  const stap = 10 ** (Math.floor(Math.log10(a) + 1e-12) - n + 1);
  return Math.abs(waarde - antwoord) <= 0.5 * stap * (1 + 1e-9) + speling(antwoord);
}

const VMBO = /^(vmbo|bb|kb|gl|gt|tl|basis|kader|mavo)/i;
const isVmbo = niveau => typeof niveau === 'string' && VMBO.test(niveau);

function marge(antwoord, {tol = 0.01, minMarge, niveau, streng}) {
  const a = Math.abs(antwoord);
  if (tol === 0) return Math.min(0.001, a * 1e-3);
  const deel = !streng && isVmbo(niveau) ? Math.max(tol, 0.05) : tol;
  const minstens = minMarge != null ? Math.min(minMarge, a * 0.1) : a < 1 ? 0 : Math.min(0.05, a * 0.1);
  return Math.max(a * deel, minstens);
}

export function getalGoed(stap, waarde, cijfers) {
  if (!Number.isFinite(waarde)) return false;
  const getypt = cijfers ?? (laatstGelezen && Object.is(laatstGelezen.waarde, waarde) ? laatstGelezen.cijfers : cijfersVan(waarde));
  const kandidaten = [stap.antwoord];
  if (stap.eenheid === 'K' || stap.kelvin) kandidaten.push(stap.antwoord + 0.15, stap.antwoord - 0.15);
  const ruim = stap.tol !== 0 && !stap.streng;
  return kandidaten.some(antwoord => {
    if (!Number.isFinite(antwoord)) return false;
    if (antwoord === 0) return Math.abs(waarde) <= (stap.tol === 0 ? 0 : stap.minMarge ?? 0.001);
    if (!zelfdeTeken(antwoord, waarde)) return false;                // 0 of het verkeerde teken is nooit goed
    const verschil = Math.abs(waarde - antwoord), eps = speling(antwoord);
    return verschil <= marge(antwoord, stap) + eps
      || ruim && afgerondGoed(antwoord, waarde)
      || ruim && significantGoed(antwoord, waarde, getypt)
      || stap.afrond != null && verschil <= 0.5 * 10 ** -stap.afrond + eps;
  });
}
