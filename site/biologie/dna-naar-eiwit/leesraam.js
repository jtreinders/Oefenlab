/* Het leesraam — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een zin van woorden met drie letters, zonder spaties. Het lezen gaat door te tellen: drie letters, weer drie, weer drie.
   Eén letter doet niet meer mee. De indeling in groepjes van drie schuift daardoor één plek op en alles erna wordt onleesbaar.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { raamAnimatie } from './leesraam.js';
     raamAnimatie('leesraam-weg');                       // een letter midden in de zin valt weg
     raamAnimatie('leesraam-begin', { soort: 'laat' });  // je begint één letter te laat
   en in de hulptekst: <div data-uh-anim="leesraam-weg"></div>
   Een variant is een instelling, geen kopie: `soort` ('weg' = een letter valt weg en de rest schuift aan, 'laat' = de eerste
   letter wordt overgeslagen en het tellen begint één plek later), `weg` (de plek van de letter die wegvalt, vanaf 0) en `zin`.
   De indeling komt altijd uit de rekenregel `groepje`.

   Geen DOM: `groepje`, `rang`, `indeling`, `lezing`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/leesraam.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', VAK = '#15803d', GOED = '#17703f', FOUT = '#b3261e';   // inkt, bijtekst, vakkleur biologie, goed en fout (oefenlab.css)
const klem = x => Math.max(0, Math.min(1, x)), EPS = 1e-9;

/** Een groepje is altijd drie letters lang. */
export const DRIE = 3;
/** De instelling: de zin, de plek (vanaf 0) van de letter die niet meer meedoet, en hoe dat gebeurt. */
export const STANDAARD = { zin: 'ZIE DAT DIT KAN NOU', weg: 4, soort: 'weg' };

/** De rekenregel, deel 1: de hoeveelste gelezen letter (vanaf 0) hoort in welk groepje? Elke drie letters begint een nieuw groepje. */
export const groepje = r => Math.floor(r / DRIE);
/** De rekenregel, deel 2: de plaats binnen het groepje (0, 1 of 2). Bij het tellen is dat 1, 2 of 3. */
export const plaats = r => r % DRIE;
/** De hoeveelste gelezen letter is letter j van de zin? Letters vóór de weggevallen letter houden hun nummer, letters erna
    schuiven één nummer op. De weggevallen letter zelf wordt niet gelezen (null). Zonder `weg` is het gewoon j. */
export const rang = (j, weg = null) => weg === null || j < weg ? j : j === weg ? null : j - 1;
/** Een rij letters in groepjes van drie, met de rekenregel. Het laatste groepje kan korter zijn. */
export function indeling(letters) {
  const uit = [];
  [...letters].forEach((l, r) => { uit[groepje(r)] = (uit[groepje(r)] || '') + l; });
  return uit;
}

const instelling = inst => ({ ...STANDAARD, ...inst });
/** Alles wat het model over een instelling zegt. `voor` en `na` zijn de groepjes vóór en na de fout, `klopt[g]` zegt of groepje g
    nog hetzelfde woord is, `fout` is het eerste groepje dat niet meer klopt en `over` het aantal letters in het laatste groepje.
    Een instelling waarbij de zinnen niet kloppen, wordt geweigerd. */
export function lezing(inst) {
  const I = instelling(inst), woorden = I.zin.split(' '), letters = woorden.join(''), n = letters.length;
  if (woorden.some(w => w.length !== DRIE)) throw new Error('leesraam: elk woord van de zin heeft drie letters');
  if (!Number.isInteger(I.weg) || I.weg < 0 || I.weg >= n) throw new Error('leesraam: de letter die wegvalt, staat niet in de zin');
  if (!['weg', 'laat'].includes(I.soort)) throw new Error('leesraam: soort is weg of laat');
  if (I.soort === 'laat' && I.weg !== 0) throw new Error('leesraam: te laat beginnen kan alleen bij de eerste letter');
  const rest = [...letters].filter((_, j) => j !== I.weg).join(''), na = indeling(rest), voor = indeling(letters);
  const klopt = na.map((g, i) => g === voor[i]), fout = groepje(I.weg);
  if (klopt.some((k, i) => k !== (i < fout))) throw new Error('leesraam: in deze zin blijft na de fout toevallig een woord leesbaar');
  return { I, letters, n, rest, voor, na, klopt, fout, letter: letters[I.weg], woord: voor[fout], over: na.at(-1).length, laat: I.soort === 'laat' };
}

export const FASEN = 6;
/* Het laatste stuk van een fase beweegt het beeld naar het volgende stilstaande beeld toe. */
const BEWEEG = .45;
/** Wat er op tijdstip t (0 tot 1) te zien is. Een fase begint op haar stilstaande beeld: t = 0, 0,2, 0,4, 0,6, 0,8 en 1 zijn de
    beelden bij "minder beweging". `stap` loopt in het laatste stuk van een fase van 0 naar 1 (vloeiend).
    tellen:  hoeveel letters al een telcijfer hebben          merk:   hoe sterk de letter is aangewezen (0 tot 1)
    uit:     hoe ver de letter weg is (0 = er nog, 1 = weg)   schuif: hoe ver de indeling is opgeschoven (0 tot 1 plek)
    gelezen: hoeveel groepjes een oordeel hebben              nieuw:  true zodra er opnieuw geteld is */
export function toestand(t, inst) {
  const L = lezing(inst), T = klem(t), f = Math.min(FASEN - 1, Math.floor(T * (FASEN - 1) + EPS)), d = T * (FASEN - 1) - f;
  const u = d < EPS ? 0 : klem((d - (1 - BEWEEG)) / BEWEEG), stap = u * u * (3 - 2 * u);
  return {
    fase: f, stap,
    tellen: f === 0 ? Math.floor(u * L.n + EPS) : f < 3 ? L.n : f === 3 ? 0 : L.rest.length,
    merk: f < 1 ? 0 : f === 1 ? stap : 1,
    uit: f < 2 ? 0 : f === 2 ? stap : 1,
    schuif: f < 3 ? 0 : f === 3 ? stap : 1,
    nieuw: f >= 4,
    gelezen: f < 2 ? L.voor.length : f < 4 ? 0 : f === 4 ? Math.floor(u * L.na.length + EPS) : L.na.length
  };
}

const rij = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' en ' + l.at(-1) : l[0];
const TEL = ['één', 'twee', 'drie'];

/** De zes vaste zinnen, één per fase. Elk woord en elk getal komt uit het model. */
export function teksten(inst) {
  const L = lezing(inst), goed = L.na.filter((_, i) => L.klopt[i]), mis = L.na.filter((_, i) => !L.klopt[i]);
  const rest = L.over < DRIE ? ` Het laatste groepje heeft maar ${TEL[L.over - 1]} letter${L.over > 1 ? 's' : ''}.` : '';
  return [
    `Een zin van woorden met drie letters, zonder spaties: ${rij(L.voor)}. Elk kader is één groepje.`,
    `De indeling komt van tellen: 1, 2, 3 en dan opnieuw. Wie leest, kijkt niet naar de woorden. Na elke ${DRIE} letters begint een nieuw groepje.`,
    L.laat ? `Je begint één letter te laat. De ${L.letter} van ${L.woord} sla je over.` : `Eén letter valt weg: de ${L.letter} van ${L.woord}. Dat is letter ${L.I.weg + 1} van de ${L.n}.`,
    L.laat ? `De ${L.letter} doet niet mee. Het tellen begint nu bij de ${L.rest[0]}. De kaders schuiven één plek op.` : `Er zit nu een gat. Maar bij het lezen bestaat geen gat. De letters erna schuiven één plek aan.`,
    `Er wordt gewoon weer geteld: 1, 2, 3. Maar de indeling is één plek opgeschoven. Vanaf de fout staan er andere letters bij elkaar in een kader.`,
    (goed.length ? `Lees per groepje. ${rij(goed)} ${goed.length > 1 ? 'kloppen' : 'klopt'} nog. ${rij(mis)} ${mis.length > 1 ? 'zijn' : 'is'} onzin: vanaf de fout is alles onleesbaar.` : `Lees per groepje: ${rij(mis)}. Dezelfde letters, maar geen enkel woord klopt nog.`) + rest
  ];
}

/* Maten van de tekening (viewBox 360 × 176). Er is plek voor één letter meer dan de zin lang is: bij te laat beginnen schuift
   het laatste kader één plek voorbij de zin. */
const B = 360, RY = 44, RH = 34, LETTER = 68, CIJFER = 102, OORDEEL = 126;
const f1 = x => x.toFixed(1);
/** De breedte van één plek en de linkerkant van plek p. */
export const plekBreedte = n => Math.min(22, (B - 16) / (n + 1));
export const plekX = (p, n) => (B - plekBreedte(n) * (n + 1)) / 2 + plekBreedte(n) * p;

/** De plek van letter j op dit moment. Bij 'weg' schuiven de letters na het gat aan, bij 'laat' blijven ze staan. */
export const letterPlek = (j, S, L) => (!L.laat && j > L.I.weg ? j - S.schuif : j);
/** De plek waar groepje g begint. Bij 'laat' schuiven de kaders op, bij 'weg' blijven ze staan. */
export const kaderPlek = (g, S, L) => DRIE * g + (L.laat ? S.schuif : 0);

const KOPPEN = L => ['In groepjes van drie', 'Tellen: steeds drie', L.laat ? 'Eén letter te laat' : 'Eén letter valt weg', L.laat ? 'Het tellen begint later' : 'De letters schuiven aan', 'De indeling is opgeschoven', 'Lezen per groepje'];

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const L = lezing(inst), S = toestand(t, inst), n = L.n, cel = plekBreedte(n), x = p => plekX(p, n);
  let s = `<svg viewBox="0 0 ${B} 176" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${f1(x(0))}" y="24" font-size="17" font-weight="700" fill="${INKT}">${KOPPEN(L)[S.fase]}</text>`;
  /* de kaders: één per groepje, steeds drie plekken breed. Hun plek volgt uit de rekenregel. */
  const groepen = S.nieuw ? L.na : L.voor;
  groepen.forEach((_, g) => {
    const oordeel = g < S.gelezen, ok = oordeel && (S.nieuw ? L.klopt[g] : true), kleur = !oordeel ? ZACHT : ok ? GOED : FOUT, kx = x(kaderPlek(g, S, L));
    s += `<rect data-kader="${g}" x="${f1(kx + 2.5)}" y="${RY}" width="${f1(DRIE * cel - 5)}" height="${RH}" rx="7" fill="${oordeel && !ok ? '#fdecea' : '#fff'}" stroke="${kleur}" stroke-width="${oordeel ? 2.5 : 1.8}"/>`;
    if (oordeel) s += `<text data-oordeel="${g}" data-klopt="${ok ? 1 : 0}" x="${f1(kx + DRIE * cel / 2)}" y="${OORDEEL}" font-size="14" font-weight="700" text-anchor="middle" fill="${kleur}">${ok ? '✓ klopt' : '✗ onzin'}</text>`;
  });
  /* de letters. De letter die niet meer meedoet valt uit de rij (weg) of wordt grijs (laat). */
  [...L.letters].forEach((l, j) => {
    const lx = x(letterPlek(j, S, L)) + cel / 2;
    if (j !== L.I.weg) { s += `<text data-letter="${j}" x="${f1(lx)}" y="${LETTER}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${l}</text>`; return; }
    if (!L.laat && S.uit >= 1) return;
    const dy = L.laat ? 0 : 44 * S.uit, zicht = L.laat ? 1 - .55 * S.uit : 1 - S.uit;
    s += `<g data-weg="${j}" opacity="${zicht.toFixed(2)}">`;
    if (S.merk > 0) s += `<rect x="${f1(lx - cel / 2 + 2.5)}" y="${f1(RY + 4 + dy)}" width="${f1(cel - 5)}" height="${RH - 8}" rx="4" fill="#fff" stroke="${FOUT}" stroke-width="2.5" stroke-dasharray="${L.laat ? '4 3' : 'none'}" opacity="${S.merk.toFixed(2)}"/>`;
    s += `<text data-letter="${j}" x="${f1(lx)}" y="${f1(LETTER + dy)}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${l}</text></g>`;
  });
  /* de telcijfers onder de letters: 1, 2, 3 en dan opnieuw. Ze komen uit de rekenregel, vóór en na de fout. */
  for (let j = 0; j < n; j++) {
    const r = S.nieuw ? rang(j, L.I.weg) : j;
    if (r === null || r >= S.tellen || (j === L.I.weg && S.uit > 0)) continue;   // de letter die uit de rij gaat, telt niet meer mee
    s += `<text data-tel="${j}" data-groep="${groepje(r)}" x="${f1(x(letterPlek(j, S, L)) + cel / 2)}" y="${CIJFER}" font-size="19" text-anchor="middle" fill="${plaats(r) === 0 ? VAK : ZACHT}" font-weight="${plaats(r) === 0 ? 700 : 400}">${plaats(r) + 1}</text>`;
  }
  /* legenda */
  s += `<rect x="${f1(x(0) + 1.5)}" y="146" width="30" height="18" rx="5" fill="#fff" stroke="${ZACHT}" stroke-width="1.8"/><text x="${f1(x(0) + 38)}" y="160" font-size="14" fill="${INKT}">groepje van drie</text>`;
  s += `<rect x="186" y="146" width="16" height="18" rx="4" fill="#fff" stroke="${FOUT}" stroke-width="2.5" stroke-dasharray="${L.laat ? '4 3' : 'none'}"/><text x="208" y="160" font-size="14" fill="${INKT}">${L.laat ? 'letter die je overslaat' : 'letter die wegvalt'}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de instelling. Doet niets buiten de browser (of het controlescript),
    want dan bestaat UitlegHulp niet. */
export function raamAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const L = lezing(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: `Een zin van woorden met drie letters, in kaders van drie. ${L.laat ? 'De eerste letter wordt overgeslagen' : 'Eén letter valt weg'} en de indeling in groepjes schuift één plek op.`,
    teken: t => beeld(t, inst)
  };
}
