/* De perkenwet — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Dezelfde komeet op twee momenten: dicht bij de zon en ver ervan. Twee keer even lang veegt de lijn zon–komeet een vlak
   (een "perk"). Dichtbij is het vlak kort en breed, ver weg lang en smal. Een teller laat zien dat ze even groot zijn,
   terwijl de komeet dichtbij een veel langer stuk baan aflegt.

   Gebruik, in uitleghulp.js van dit lab:
     import { perkAnimatie } from './perken.js';
     perkAnimatie('perken');
   Een variant is een instelling, geen kopie: perkAnimatie('naam', { T: 2000, e: 0.8, duur: 150 }).

   Het rekenmodel: een ellips om de zon (massa uit model.js van het lab) en de vergelijking van Kepler voor de plek op een
   tijdstip. De oppervlakte wordt nergens ingevuld: ze is opgeteld uit smalle driehoekjes tussen de zon en twee plekken
   vlak na elkaar. De baan en de zon staan op schaal (de zon zelf is groter getekend).

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/gravitatie-animaties.test.mjs */
import { HL, gm, AE, DAG } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', ZACHT = '#fbd0bb', BLAUW = '#1d4fd8', BLAUWZACHT = '#cfdcfb', GRIJS = '#5b6578', ZON = '#f6d24a';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);

/** T: omlooptijd in dagen · e: hoe langgerekt de ellips is · duur: hoe lang elk vlak wordt geveegd (dagen). */
export const STANDAARD = { T: 1000, e: 0.6, duur: 100 };
export const FASEN = 4;

/** De baan: halve lange as a en halve korte as b (AE) volgen uit de omlooptijd (derde wet van Kepler). */
export function baan(inst) {
  const m = { ...STANDAARD, ...inst }, a = Math.cbrt(gm(HL.zon) * (m.T * DAG / (2 * Math.PI)) ** 2) / AE;
  return { ...m, a, b: a * Math.sqrt(1 - m.e * m.e), rP: a * (1 - m.e), rA: a * (1 + m.e) };
}
/** De plek van de komeet (AE, zon in de oorsprong), `dag` dagen na het perihelium. Het perihelium ligt rechts. */
export function plek(dag, B) {
  const M = 2 * Math.PI * dag / B.T; let E = M;
  for (let i = 0; i < 40; i++) E -= (E - B.e * Math.sin(E) - M) / (1 - B.e * Math.cos(E));     // de vergelijking van Kepler
  return { x: B.a * (Math.cos(E) - B.e), y: B.b * Math.sin(E) };
}
/** De twee perken. Elk begint een halve `duur` vóór het punt het dichtst bij (of het verst van) de zon. */
export const begin = (naam, B) => (naam === 'dichtbij' ? 0 : B.T / 2) - B.duur / 2;
/** Wat de lijn zon–komeet in de eerste `dagen` van een perk heeft geveegd: de oppervlakte (AE²) en de afgelegde weg (AE).
    Opgeteld uit n smalle driehoekjes; er wordt geen wet van Kepler voor gebruikt. */
export function geveegd(naam, dagen, B, n = 600) {
  let opp = 0, weg = 0, p = plek(begin(naam, B), B);
  for (let i = 1; i <= n; i++) { const q = plek(begin(naam, B) + dagen * i / n, B); opp += Math.abs(p.x * q.y - p.y * q.x) / 2; weg += Math.hypot(q.x - p.x, q.y - p.y); p = q; }
  return { opp, weg };
}

/* Draaiboek: het vegen loopt gelijkmatig; op t = 1/3 is precies de helft van de tijd om. */
export const DRAAIBOEK = { veeg: [1 / 15, .6], slot: .85 };
export function toestand(t, inst) {
  const B = baan(inst), D = DRAAIBOEK; t = klem(t);
  const dagen = B.duur * klem((t - D.veeg[0]) / (D.veeg[1] - D.veeg[0]));
  return { B, dagen, fase: t < D.veeg[0] ? 0 : t < .58 ? 1 : t < D.slot ? 2 : 3, dichtbij: geveegd('dichtbij', dagen, B), ver: geveegd('ver', dagen, B) };
}
const komma = (x, n) => x.toFixed(n).replace('.', ',');
export const opp = x => `${komma(x, 2)} AE²`, weg = x => `${komma(x, 1)} AE`;

/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const B = baan(inst), half = { d: geveegd('dichtbij', B.duur / 2, B), v: geveegd('ver', B.duur / 2, B) }, heel = { d: geveegd('dichtbij', B.duur, B), v: geveegd('ver', B.duur, B) }, d = komma(B.duur, 0);
  return [
    `Dezelfde komeet op twee momenten: dicht bij de zon (rechts) en ver van de zon (links). We volgen hem twee keer ${d} dagen. De lijn naar de zon veegt een vlak.`,
    `De tijd loopt voor beide even snel. Dicht bij de zon legt de komeet een groot stuk baan af, ver weg maar een klein stukje. Kijk naar de tellers: de twee vlakken groeien even hard.`,
    `Na ${d} dagen. Het vlak dicht bij de zon is kort en breed. Het vlak ver weg is lang en smal. Ze zijn allebei ${opp(heel.d.opp)}.`,
    `Gelijke tijd, gelijke oppervlakte. Maar dicht bij de zon legde de komeet ${weg(heel.d.weg)} af en ver weg maar ${weg(heel.v.weg)}. Dicht bij de zon gaat hij dus sneller.`
  ];
}

/* Maten van de tekening (viewBox 360 × 296): de ellips op schaal, daaronder een tabel met de tellers. */
const MX = 180, MY = 116, HALF = 132;
export const schaal = B => HALF / B.a;                                 // px per AE
const px = (p, B) => ({ x: MX + (p.x + B.a * B.e) * schaal(B), y: MY - p.y * schaal(B) });   // het midden van de ellips staat op MX
function perk(naam, dagen, B, n = 48) {
  const zon = px({ x: 0, y: 0 }, B); let d = `M${f1(zon.x)} ${f1(zon.y)}`;
  for (let i = 0; i <= n; i++) { const p = px(plek(begin(naam, B) + dagen * i / n, B), B); d += `L${f1(p.x)} ${f1(p.y)}`; }
  return d + 'Z';
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), B = S.B, s0 = schaal(B), zon = px({ x: 0, y: 0 }, B);
  let s = `<svg viewBox="0 0 360 296" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<ellipse data-baan cx="${MX}" cy="${MY}" rx="${HALF}" ry="${f1(B.b * s0)}" fill="none" stroke="${GRIJS}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  for (const [naam, vul, rand] of [['dichtbij', ZACHT, VAK], ['ver', BLAUWZACHT, BLAUW]]) {
    const nu = px(plek(begin(naam, B) + S.dagen, B), B);
    if (S.dagen > 0) s += `<path data-perk="${naam}" d="${perk(naam, S.dagen, B)}" fill="${vul}" stroke="${rand}" stroke-width="2" stroke-linejoin="round"/>`;
    else s += `<line x1="${f1(zon.x)}" y1="${f1(zon.y)}" x2="${f1(nu.x)}" y2="${f1(nu.y)}" stroke="${rand}" stroke-width="2"/>`;
    s += `<circle data-komeet="${naam}" cx="${f1(nu.x)}" cy="${f1(nu.y)}" r="6" fill="${rand}" stroke="#fff" stroke-width="1.5"/>`;
  }
  s += `<circle cx="${f1(zon.x)}" cy="${f1(zon.y)}" r="9" fill="${ZON}" stroke="${INKT}" stroke-width="2"/><text x="${f1(zon.x)}" y="${f1(zon.y + 27)}" font-size="14" text-anchor="middle" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">zon</text>`;
  s += `<text x="8" y="20" font-size="15" fill="${INKT}">tijd: <tspan data-dagen="${S.dagen.toFixed(3)}" font-weight="700">${komma(S.dagen, 0)} dagen</tspan></text>`;
  /* de tellers: per perk de oppervlakte en de afgelegde weg */
  const Y = [246, 268, 290], K = [118, 232, 352];
  s += `<text x="${K[1]}" y="${Y[0]}" font-size="14" text-anchor="end" fill="${INKT}">oppervlakte</text><text x="${K[2]}" y="${Y[0]}" font-size="14" text-anchor="end" fill="${INKT}">afgelegd</text>`;
  [['dichtbij', 'dicht bij de zon', VAK, ZACHT], ['ver', 'ver van de zon', BLAUW, BLAUWZACHT]].forEach(([naam, label, rand, vul], i) => {
    s += `<rect x="8" y="${Y[i + 1] - 13}" width="14" height="14" rx="3" fill="${vul}" stroke="${rand}" stroke-width="2"/><text x="28" y="${Y[i + 1]}" font-size="14" fill="${INKT}">${label}</text>`;
    s += `<text data-opp="${naam}" x="${K[1]}" y="${Y[i + 1]}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${opp(S[naam].opp)}</text><text data-weg="${naam}" x="${K[2]}" y="${Y[i + 1]}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${weg(S[naam].weg)}</text>`;
  });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function perkAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 20000, fasen: FASEN,
    naam: 'Een komeet in een ellipsbaan om de zon, op twee momenten. In dezelfde tijd veegt de lijn naar de zon dicht bij de zon een kort, breed vlak en ver weg een lang, smal vlak. De vlakken zijn even groot.',
    teken: t => beeld(t, inst)
  };
}
