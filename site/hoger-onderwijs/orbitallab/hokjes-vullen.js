/* Hokjes vullen — één verklarende animatie voor de hulpknoppen in Uitleg (uitrol #2275, ideeën #2266).

   Orbitalen en elektronenconfiguratie, stap Regel van Hund. Een p-subniveau: drie hokjes met dezelfde energie.
   De elektronen komen er één voor één bij. Eerst krijgt elk hokje één elektron, met dezelfde spin (pijl omhoog).
   Pas daarna komen er paren, met tegengestelde spin (pijl omlaag). Een teller telt de ongepaarde elektronen.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { hokjesAnimatie } from './hokjes-vullen.js';
     hokjesAnimatie('hokjes-vullen');
   en in de hulptekst: <div data-uh-anim="hokjes-vullen"></div>
   Een variant is een instelling, geen kopie: hokjesAnimatie('naam', { sub: '3d' }) vult vijf hokjes.

   De bezetting komt uit het rekenmodel van het lab zelf (`hokjes` in kern.js): hetzelfde als in het labbeeld.
   Geen DOM: alles hieronder draait ook in Node. Getest met: node --test bronnen/tests/hokjes-vullen.test.mjs */
import { hokjes, orbitalen, max } from './kern.js';

const INKT = '#16233b', VAK = '#6d28d9', GRIJS = '#5b6578', ZACHT = '#ede9fe';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const glad = x => x * x * (3 - 2 * x);

export const STANDAARD = { sub: '2p' };
const letter = inst => ({ ...STANDAARD, ...inst }).sub[1];
/** Het aantal elektronen dat in het subniveau past, en dus het aantal beelden min één. */
export const vol = inst => max(({ ...STANDAARD, ...inst }).sub);
export const fasen = inst => vol(inst) + 1;

/** Rekenmodel: de bezetting bij k elektronen. Per hokje 0, 1 of 2. Dit is `hokjes` van het lab. */
export const bezetting = (k, inst) => hokjes(({ ...STANDAARD, ...inst }).sub, k);
/** Het hokje (vanaf 0) en de spin (+1 omhoog, −1 omlaag) van elektron nummer k (vanaf 1). */
export function plek(k, inst) {
  const voor = bezetting(k - 1, inst), na = bezetting(k, inst), i = na.findIndex((n, j) => n !== voor[j]);
  return { hokje: i, spin: na[i] === 1 ? 1 : -1 };
}
/** Het aantal ongepaarde elektronen bij k elektronen: de hokjes met precies één elektron. */
export const ongepaard = (k, inst) => bezetting(k, inst).filter(n => n === 1).length;

const RUST = .45;   // het eerste stuk van een fase staat het beeld stil: tijd om de zin te lezen
/** De tijdlijn. t = 0, 1/vol, … , 1 zijn de stilstaande beelden (ook bij "minder beweging").
    Geeft het aantal elektronen dat er helemaal is (k) en hoe ver het volgende is (deel, 0 tot 1). */
export function stand(t, inst) {
  const V = vol(inst), x = klem(t) * V, k = Math.min(V, Math.floor(x + 1e-9)), u = x - k;
  if (k === V || u <= RUST) return { k, deel: 0 };
  return { k, deel: glad((u - RUST) / (1 - RUST)) };
}

const TEL = ['geen', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven'];
const RANG = ['', 'eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde', 'zevende', 'achtste', 'negende', 'tiende'];
/** De vaste zinnen, één per aantal elektronen. Elk getal komt uit het model. */
export function teksten(inst) {
  const o = orbitalen(({ ...STANDAARD, ...inst }).sub), V = vol(inst), L = letter(inst), uit = [];
  uit.push(`Een ${L}-subniveau heeft ${TEL[o]} hokjes: de orbitalen. Ze hebben dezelfde energie.`);
  for (let k = 1; k <= V; k++) {
    const n = ongepaard(k, inst), rest = `Ongepaard: ${n}.`;
    if (k === 1) uit.push(`Het eerste elektron komt in een leeg hokje. ${rest}`);
    else if (k < o) uit.push(`Het ${RANG[k]} elektron gaat niet bij een ander zitten. Het neemt een eigen hokje, met dezelfde spin. Zo blijven de elektronen het verst van elkaar. ${rest}`);
    else if (k === o) uit.push(`Het ${RANG[k]} ook. Nu zit er in elk hokje één elektron: het subniveau is half vol. ${rest}`);
    else if (k === o + 1) uit.push(`Er is geen leeg hokje meer. Het ${RANG[k]} elektron moet een paar vormen, met tegengestelde spin (Pauli). ${rest}`);
    else if (k < V) uit.push(`Het ${RANG[k]} elektron vormt het volgende paar. ${rest}`);
    else uit.push(`Met ${k} elektronen is het subniveau vol: alleen paren. ${rest}`);
  }
  return uit;
}

/* Maten van de tekening (viewBox 360 × 200). */
const B = 300, HOOG = 176, HOK = 56, Y = 62;
const f1 = x => x.toFixed(1);
const pijl = (x, spin, y0, zicht, kleur) => {   // een halve pijl omhoog (spin +) of omlaag (spin −), zoals in het labbeeld
  const a = y0 + (spin > 0 ? 40 : 16), b = y0 + (spin > 0 ? 16 : 40), k = spin > 0 ? 1 : -1;
  return `<path data-pijl="${spin > 0 ? 'op' : 'neer'}" d="M${f1(x)} ${f1(a)}V${f1(b)}l${-7 * k} ${9 * k}" fill="none" stroke="${kleur}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="${zicht.toFixed(2)}"/>`;
};

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = stand(t, inst), o = orbitalen(({ ...STANDAARD, ...inst }).sub), x0 = (B - o * HOK) / 2;
  const bezig = S.deel > 0, getekend = S.k + (bezig ? 1 : 0);
  let s = `<svg viewBox="0 0 ${B} ${HOOG}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="14" y="28" font-size="14" fill="${INKT}">elektronen <tspan data-teller="elektronen" font-size="19" font-weight="700">${getekend}</tspan></text>`;
  s += `<text x="${B - 14}" y="28" text-anchor="end" font-size="14" fill="${INKT}">ongepaard <tspan data-teller="ongepaard" font-size="19" font-weight="700">${ongepaard(getekend, inst)}</tspan></text>`;
  for (let i = 0; i < o; i++) s += `<rect data-hokje="${i}" x="${x0 + i * HOK}" y="${Y}" width="${HOK}" height="${HOK}" fill="${bezig && plek(S.k + 1, inst).hokje === i ? ZACHT : '#fff'}" stroke="${INKT}" stroke-width="2"/>`;
  for (let k = 1; k <= getekend; k++) {
    const p = plek(k, inst), nieuw = bezig && k === getekend, x = x0 + p.hokje * HOK + HOK / 2 + (p.spin > 0 ? -9 : 9);
    s += pijl(x, p.spin, Y + (nieuw ? -(1 - S.deel) * 52 : 0), nieuw ? klem(.25 + S.deel) : 1, nieuw ? VAK : INKT);
  }
  s += `<text x="${B / 2}" y="${Y + HOK + 26}" text-anchor="middle" font-size="15" font-weight="700" fill="${GRIJS}">${letter(inst)}-subniveau</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[getekend] };   // het elektron dat erbij komt telt meteen mee, ook in de zin
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function hokjesAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 4000 * vol(inst), fasen: fasen(inst),
    naam: 'De hokjes van één subniveau. De elektronen komen er één voor één bij: eerst in elk hokje één, met dezelfde spin, daarna pas in paren.',
    teken: t => beeld(t, inst)
  };
}
