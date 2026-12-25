/* PCR in drie rondes — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eén stuk DNA, twee primers en drie rondes PCR. Elke ronde gaan de strengen los, hecht op elke streng een primer en bouwt
   het polymerase vanaf die primer een nieuwe streng, tot het eind van het voorbeeld. Zo is te zien waarom er na een paar
   rondes vooral strengen zijn die precies tussen de twee primers passen. Een teller telt de strengen per soort.

   Gebruik, in uitleghulp.js van dit lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { pcrAnimatie } from './pcr-rondes.js';
     pcrAnimatie('pcr-rondes');
   en in de hulptekst: <div data-uh-anim="pcr-rondes"></div>

   Het rekenmodel kent geen aantallen. Het kent alleen de regel voor één kopie: een nieuwe streng begint bij haar primer en
   loopt tot het eind van het voorbeeld. De aantallen in de teller zijn geteld in wat daaruit volgt.

   Geen DOM: `kopie`, `ronde`, `na`, `telling`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/pcr-rondes.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', STROOK = '#ffc21a', PRIMER = '#8a4ab8';
/** De drie soorten strengen, met hun kleur en hun naam in de teller. De kleur is niet het enige verschil: ook de lengte verschilt. */
export const SOORTEN = [
  { id: 'oud', kleur: '#2b5fa8', naam: 'oorspronkelijke streng' },
  { id: 'lang', kleur: '#c2410c', naam: 'aan één kant te lang' },
  { id: 'precies', kleur: '#15803d', naam: 'precies tussen de primers' }
];
const klem = x => Math.max(0, Math.min(1, x)), EPS = 1e-9, zacht = u => u * u * (3 - 2 * u);

/** De plekken op het DNA, als deel van de hele lengte (0 = links, 1 = rechts). Het stuk dat je wilt hebben, ligt tussen A en B.
    PRIMERLENGTE is de lengte van een primer. Een onderwijsmodel: de verhoudingen zijn een voorbeeld. */
export const A = .3, B = .7, PRIMERLENGTE = .08;
export const RONDES = 3;

/** Het begin: één stuk dubbelstrengs DNA. Een streng heeft een richting (+1 = bovenste, −1 = onderste), een linker- en een
    rechtereind, en de ronde waarin ze gemaakt is (0 = was er al). */
export const begin = () => [{ boven: { richting: 1, l: 0, r: 1, ronde: 0 }, onder: { richting: -1, l: 0, r: 1, ronde: 0 } }];
/** Rekenmodel, de enige regel: de nieuwe streng tegenover een voorbeeld. Ze begint bij haar primer (A voor een bovenste streng,
    B voor een onderste) en loopt tot het eind van het voorbeeld. Verder kan het polymerase niet: daar is niets meer om af te lezen. */
export const kopie = (voorbeeld, ronde) => voorbeeld.richting > 0
  ? { richting: -1, l: voorbeeld.l, r: B, ronde }      // onderste streng: begint bij primer B en groeit naar links
  : { richting: 1, l: A, r: voorbeeld.r, ronde };      // bovenste streng: begint bij primer A en groeit naar rechts
/** Eén ronde: elk stuk gaat uit elkaar, en elke streng krijgt een nieuwe streng tegenover zich. Er verdwijnt niets. */
export const ronde = (stukken, nr) => stukken.flatMap(s => [{ boven: s.boven, onder: kopie(s.boven, nr) }, { boven: kopie(s.onder, nr), onder: s.onder }]);
/** De stukken na n rondes. */
export function na(n) { let S = begin(); for (let i = 1; i <= n; i++) S = ronde(S, i); return S; }
/** Welke soort een streng is: volgt uit haar twee uiteinden. */
export const soort = s => (s.l === 0 && s.r === 1 ? 'oud' : s.l === A && s.r === B ? 'precies' : 'lang');
export const strengen = stukken => stukken.flatMap(s => [s.boven, s.onder]);
/** De teller: het aantal strengen per soort, geteld in de stukken. */
export function telling(stukken) { const T = { oud: 0, lang: 0, precies: 0 }; for (const s of strengen(stukken)) T[soort(s)]++; return T; }

/** Zeven fasen: het begin, en per ronde "de primers zitten vast" en "de ronde is klaar". */
export const FASEN = 2 * RONDES + 1;
const RUST = .3;   // het eerste deel van een fase staat het beeld stil; daarna beweegt het naar het beeld van de volgende fase
/** Wat er op tijdstip t (0 tot 1) te zien is. Een fase begint op haar stilstaande beeld: t = 0, 1/6, … , 1 zijn de beelden bij
    "minder beweging". `klaar` = het aantal rondes dat af is, `bezig` = de ronde die loopt (0 als er geen loopt),
    `los` = hoe ver de strengen uit elkaar zijn (0 tot 1), `primer` = hoe ver de primers op hun plek zitten (0 tot 1),
    `bouw` = hoe ver het bouwen is (0 tot 1, als deel van de langste nieuwe streng). */
export function toestand(t) {
  const T = klem(t), x = T * (FASEN - 1), fase = Math.min(FASEN - 1, Math.floor(x + EPS)), rest = fase === FASEN - 1 ? 0 : Math.max(0, x - fase);
  const u = rest <= RUST ? 0 : Math.min((rest - RUST) / (1 - RUST), 1 - EPS), klaar = Math.floor(fase / 2), half = fase % 2 === 1;
  let los = 0, primer = 0, bouw = 0, bezig = 0, stap = '';
  if (half) { los = 1; primer = 1; bouw = u; bezig = klaar + 1; stap = u > 0 ? 'bouwen' : 'primers'; }
  else if (u > 0) { los = zacht(klem(u / .6)); primer = zacht(klem((u - .6) / .4)); bezig = klaar + 1; stap = u < .6 ? 'los' : 'primers'; }
  const stukken = na(klaar);
  return { fase, klaar, bezig, stap, los, primer, bouw, stukken, telling: telling(stukken) };
}

const STAPNAAM = { '': '', los: 'heet: de strengen laten los', primers: 'koeler: de primers hechten', bouwen: 'het polymerase bouwt' };

/** De zeven vaste zinnen, één per fase. Elk getal is geteld in het model: de stand op het stilstaande beeld van die fase. */
export function teksten() {
  const T = Array.from({ length: RONDES + 2 }, (_, n) => telling(na(n))), alle = n => T[n].oud + T[n].lang + T[n].precies;
  return [
    `Het begin: één stuk DNA met ${alle(0)} strengen. De gele strook is het stuk dat je wilt hebben. Het ligt tussen de twee primers.`,
    `Ronde 1. De strengen zijn los. Op elke streng zit een primer, op de rand van de strook. Een primer bepaalt alleen waar een nieuwe streng begint.`,
    `Ronde 1 is klaar. Elke nieuwe streng loopt door tot het eind van haar voorbeeld. Ze steekt dus aan één kant uit de strook. Dat geldt voor ${T[1].lang} strengen.`,
    `Ronde 2. Nu is ook een te lange streng een voorbeeld. De primer hecht daar op de andere rand van de strook.`,
    `Ronde 2 is klaar. Een te lange streng begint bij haar eigen primer. Voorbij dat begin is er niets om af te lezen. Daar stopt de nieuwe streng: ${T[2].precies} strengen passen nu precies.`,
    `Ronde 3. Alle ${alle(2)} strengen hebben een primer. Bij ${T[2].lang + T[2].precies} is het voorbeeld zelf te lang of precies goed. Die geven een streng die precies past.`,
    `Ronde 3 is klaar: ${T[3].oud} oorspronkelijke, ${T[3].lang} te lange en ${T[3].precies} precieze strengen. Per ronde komen er maar ${T[3].lang - T[2].lang} te lange bij. De precieze gaan veel harder: na nog een ronde zijn het er ${T[4].precies}.`
  ];
}

/* Maten van de tekening (viewBox 360 × 304). Het DNA loopt van X0 tot X1. Er zijn acht plekken onder elkaar: na drie rondes
   heeft elk stuk een eigen plek, daarvoor staat een stuk midden in het blok van plekken dat later van zijn nakomelingen is. */
const X0 = 24, X1 = 336, TOP = 104, PLEK = 22, PLEKKEN = 2 ** RONDES, HALF = 3.5, DIK = 4.2;
const f1 = x => x.toFixed(1);
/** Van een plek op het DNA (0 tot 1) naar een x in de tekening. Strengen, primers en de strook gebruiken dezelfde functie. */
export const opX = p => X0 + (X1 - X0) * p;
/** Het midden (y) van stuk i als er n rondes klaar zijn. */
export const midden = (i, n) => TOP + PLEK * (PLEKKEN / 2 ** n) * (i + .5);
/** De y van elke streng op dit moment. Bij het losgaan schuift een streng naar het stuk waar ze in de volgende ronde in zit. */
function hoogte(S, i, kant) {   // kant: −1 = bovenste streng, +1 = onderste
  const nu = midden(i, S.klaar) + kant * HALF; if (!S.los) return nu;
  const straks = midden(2 * i + (kant > 0 ? 1 : 0), S.klaar + 1) + kant * HALF; return nu + (straks - nu) * S.los;
}
/** Hoe ver een nieuwe streng is (0 tot 1 van haar eigen lengte). Alle strengen groeien even snel; een korte is dus eerder klaar. */
export const gegroeid = (s, bouw) => klem(PRIMERLENGTE / (s.r - s.l) + bouw * (1 - A - PRIMERLENGTE) / (s.r - s.l));

function tekenStreng(s, y, deel = 1, extra = '') {
  const k = SOORTEN.find(x => x.id === soort(s)), heel = deel >= 1 - EPS;
  /* een streng groeit vanaf haar primer: een bovenste naar rechts, een onderste naar links */
  const l = s.ronde && s.richting < 0 ? s.r - (s.r - s.l) * deel : s.l, r = s.ronde && s.richting > 0 ? s.l + (s.r - s.l) * deel : s.r;
  let h = `<g data-streng="${k.id}" data-l="${l.toFixed(4)}" data-r="${r.toFixed(4)}" data-y="${f1(y)}"${heel ? '' : ' data-groeit'}${extra}>`;
  h += `<path d="M${f1(opX(l))} ${f1(y)}H${f1(opX(r))}" stroke="${k.kleur}" stroke-width="${DIK}" stroke-linecap="butt"/>`;
  if (s.ronde) {   // de primer blijft het begin van de streng
    const p0 = s.richting > 0 ? s.l : s.r - PRIMERLENGTE;
    h += `<path data-primer d="M${f1(opX(p0))} ${f1(y)}H${f1(opX(p0 + PRIMERLENGTE))}" stroke="${PRIMER}" stroke-width="${DIK + 2}"/>`;
    if (!heel) { const x = opX(s.richting > 0 ? r : l), d = s.richting * 6; h += `<path d="M${f1(x + d)} ${f1(y)}l${-d} -5v10z" fill="${INKT}"/>`; }   // de kant waar de streng groeit
  }
  return h + '</g>';
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t);
  let s = `<svg viewBox="0 0 360 304" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* bovenaan: hoeveel rondes klaar zijn en wat er nu gebeurt */
  s += `<text x="14" y="22" font-weight="700" fill="${INKT}"><tspan font-size="15">Rondes klaar: </tspan><tspan data-klaar font-size="19">${S.klaar}</tspan></text>`;
  if (S.stap) s += `<text data-stap="${S.stap}" x="346" y="22" font-size="14" text-anchor="end" fill="${INKT}">${STAPNAAM[S.stap]}</text>`;
  /* de teller: per soort een streepje in de kleur en ongeveer de lengte van die soort, de naam en het aantal uit het model */
  SOORTEN.forEach((k, i) => {
    const y = 46 + 20 * i, w = [44, 32, 20][i];
    s += `<path d="M14 ${y - 5}h${w}" stroke="${k.kleur}" stroke-width="${DIK}"/><text x="66" y="${y}" font-size="14" fill="${INKT}">${k.naam}</text>`;
    s += `<text data-teller="${k.id}" x="346" y="${y + 1}" font-size="19" font-weight="700" text-anchor="end" fill="${INKT}">${S.telling[k.id]}</text>`;
  });
  /* de strook: het stuk tussen de twee primers */
  const boven = TOP - 8, onder = TOP + PLEK * PLEKKEN + 4;
  s += `<rect data-strook x="${f1(opX(A))}" y="${boven}" width="${f1(opX(B) - opX(A))}" height="${onder - boven}" fill="${STROOK}" fill-opacity=".3"/>`;
  for (const p of [A, B]) s += `<path d="M${f1(opX(p))} ${boven}V${onder}" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  s += `<text x="${f1(opX((A + B) / 2))}" y="${onder + 17}" font-size="14" text-anchor="middle" fill="${INKT}">het stuk dat je wilt hebben</text>`;
  /* de stukken DNA. Een streng die al af is, staat op haar plek; een nieuwe streng groeit vanaf haar primer. */
  S.stukken.forEach((stuk, i) => {
    const yb = hoogte(S, i, -1), yo = hoogte(S, i, 1);
    s += tekenStreng(stuk.boven, yb) + tekenStreng(stuk.onder, yo);
    if (!S.primer) return;
    /* tegenover elke streng: eerst alleen de primer, daarna de streng die eruit groeit */
    const nb = kopie(stuk.boven, S.bezig), no = kopie(stuk.onder, S.bezig), weg = (1 - S.primer) * 9, dek = ' data-nieuw' + (S.primer < 1 ? ` opacity="${S.primer.toFixed(2)}"` : '');   // data-nieuw: hoort bij de ronde die nog loopt, telt nog niet mee
    s += tekenStreng(nb, yb + 2 * HALF + weg, gegroeid(nb, S.bouw), dek) + tekenStreng(no, yo - 2 * HALF - weg, gegroeid(no, S.bouw), dek);
  });
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function pcrAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 27000, fasen: FASEN,
    naam: 'Drie rondes PCR. Eén stuk DNA met een gele strook tussen twee primers. Elke ronde gaan de strengen los, hecht op elke streng een primer en groeit daar een nieuwe streng uit, tot het eind van het voorbeeld. Een teller telt de strengen per soort.',
    teken: t => beeld(t)
  };
}
