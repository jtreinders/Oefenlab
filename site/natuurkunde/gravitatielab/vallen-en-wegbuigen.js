/* Vallen en wegbuigen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Een kogel in een cirkelbaan valt de hele tijd, maar komt nooit dichterbij. Het beeld volgt één seconde:
   eerst rechtdoor, dan vallen. De cirkelbaan buigt over dat stuk evenveel weg van de rechte lijn als de kogel valt.

   Gebruik, in uitleghulp.js van dit lab:
     import { valAnimatie } from './vallen-en-wegbuigen.js';
     valAnimatie('vallen-en-wegbuigen');
   Een variant is een instelling, geen kopie: valAnimatie('naam', { hoogte: 1000e3 }) of { lichaam: 'maan', hoogte: 100e3 }.

   Het rekenmodel is dat van het lab (model.js): de massa en straal van het hemellichaam, v = √(G·M/r) en g = G·M/r².
   "Gevallen" en "weggebogen" worden elk apart uitgerekend; dat ze gelijk zijn, is de uitkomst.
   De tekening is niet op schaal: de bocht van de baan is sterk overdreven. Dat staat in het beeld.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/gravitatie-animaties.test.mjs */
import { HL, gm, vCirkel } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);
const glad = u => u * u * (3 - 2 * u), deel = (t, a, b) => klem((t - a) / (b - a));

export const STANDAARD = { lichaam: 'aarde', hoogte: 400e3, tijd: 1 };
export const FASEN = 5;
const model = inst => ({ ...STANDAARD, ...inst });

/** Wat er in `tijd` seconde gebeurt met een kogel in een cirkelbaan (alles in meter en m/s).
    vooruit: het stuk rechtdoor · gevallen: ½·g·t² · gebogen: hoe ver de cirkel na dat stuk onder de rechte lijn ligt. */
export function seconde(inst) {
  const m = model(inst), b = HL[m.lichaam], r = b.R + m.hoogte, v = vCirkel(b, r), g = gm(b) / (r * r), vooruit = v * m.tijd;
  return { ...m, r, v, g, vooruit, gevallen: g * m.tijd * m.tijd / 2, gebogen: Math.hypot(r, vooruit) - r };
}

/* Draaiboek: rechtdoor, vallen, vergelijken, en dan nog twee keer hetzelfde. */
export const DRAAIBOEK = { recht: [.08, .22], val: [.32, .46], maat: [.55, .65], meer: [.8, .96] };
export function toestand(t) {
  const D = DRAAIBOEK; t = klem(t);
  return { fase: t < D.recht[0] ? 0 : t < .3 ? 1 : t < D.maat[0] ? 2 : t < D.meer[0] ? 3 : 4, recht: glad(deel(t, ...D.recht)), val: glad(deel(t, ...D.val)), maat: deel(t, ...D.maat), meer: deel(t, ...D.meer) };
}
const komma = (x, n) => x.toFixed(n).replace('.', ',');
export const km = x => `${komma(x / 1000, 1)} km`, meter = x => `${komma(x, 1)} m`;

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const S = seconde(inst), sec = S.tijd === 1 ? 'één seconde' : `${komma(S.tijd, 0)} seconden`;
  return [
    `De kogel vliegt op ${komma(S.hoogte / 1000, 0)} km hoogte met ${km(S.v)}/s. Zonder gravitatie zou hij rechtdoor gaan.`,
    `In ${sec} gaat hij ${km(S.vooruit)} rechtdoor. Kijk naar de stippellijn: de cirkelbaan buigt eronder weg.`,
    `Maar de kogel valt ook. In die ${S.tijd === 1 ? 'seconde' : 'tijd'} valt hij ${meter(S.gevallen)} naar ${HL[S.lichaam].n} toe.`,
    `Over ${km(S.vooruit)} is de cirkelbaan ook ${meter(S.gebogen)} weggebogen van de rechte lijn. Vallen en wegbuigen zijn even groot. De kogel is weer precies op de cirkel.`,
    'Dat gaat elke seconde zo door. De kogel valt de hele tijd, maar zijn hoogte blijft gelijk.'
  ];
}

/* Maten van de tekening (viewBox 360 × 262). De bocht is overdreven: één stap is 20° van de cirkel. */
const CX = 180, CY = 372, RB = 300, RA = 246, STAP = 20 * Math.PI / 180, BEGIN = -30 * Math.PI / 180, STAPPEN = 3;
const opCirkel = (hoek, r = RB) => ({ x: CX + r * Math.sin(hoek), y: CY - r * Math.cos(hoek) });
/** De plek van de kogel in de tekening: per stap eerst langs de raaklijn, dan terug naar de cirkel.
    Geeft ook de hoekpunten: `van` op de cirkel, `recht` het eind van het rechte stuk, `naar` weer op de cirkel. */
export function stap(k) {
  const van = opCirkel(BEGIN + k * STAP), naar = opCirkel(BEGIN + (k + 1) * STAP), recht = opCirkel(BEGIN + (k + 1) * STAP, RB / Math.cos(STAP));
  return { van, recht, naar };
}
export function kogel(t) {
  const S = toestand(t), meng = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });
  if (S.meer > 0) { const q = Math.min(STAPPEN - 1 - 1e-9, S.meer * (STAPPEN - 1)), k = 1 + Math.floor(q), u = q - Math.floor(q), P = stap(k); return S.meer >= 1 ? stap(STAPPEN - 1).naar : u < .6 ? meng(P.van, P.recht, u / .6) : meng(P.recht, P.naar, (u - .6) / .4); }
  const P = stap(0); return S.val > 0 ? meng(P.recht, P.naar, S.val) : meng(P.van, P.recht, S.recht);
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const M = seconde(inst), S = toestand(t), K = kogel(t), P = stap(0), b = HL[M.lichaam];
  let s = `<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* het hemellichaam en de cirkelbaan */
  s += `<circle cx="${CX}" cy="${CY}" r="${RA}" fill="${b.kl}" stroke="${INKT}" stroke-width="2"/><text x="${CX}" y="250" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${b.N}</text>`;
  s += `<circle data-baan cx="${CX}" cy="${CY}" r="${RB}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  s += `<text x="${CX}" y="${CY - RB + 21}" font-size="14" text-anchor="middle" fill="${INKT}">cirkelbaan</text>`;
  /* stap 1: de rechte lijn (stippel), het stuk dat de kogel valt en het stuk dat de baan wegbuigt */
  const klaar = S.meer > 0 ? Math.min(STAPPEN, 1 + Math.ceil(S.meer * (STAPPEN - 1) - 1e-9)) : 1;
  for (let k = 0; k < klaar; k++) {
    const Q = stap(k), eerste = k === 0, ver = eerste ? S.recht : 1;
    if (!ver) continue;
    const eind = { x: Q.van.x + (Q.recht.x - Q.van.x) * ver, y: Q.van.y + (Q.recht.y - Q.van.y) * ver };
    s += `<line data-recht="${k}" x1="${f1(Q.van.x)}" y1="${f1(Q.van.y)}" x2="${f1(eind.x)}" y2="${f1(eind.y)}" stroke="${GRIJS}" stroke-width="2" stroke-dasharray="5 4"/>`;
    const val = eerste ? S.val : (k < klaar - 1 || S.meer >= 1 ? 1 : klem(((S.meer * (STAPPEN - 1)) % 1 - .6) / .4));
    if (val > 0) { const tot = { x: Q.recht.x + (Q.naar.x - Q.recht.x) * val, y: Q.recht.y + (Q.naar.y - Q.recht.y) * val };
      s += `<line data-val="${k}" x1="${f1(Q.recht.x + 2)}" y1="${f1(Q.recht.y)}" x2="${f1(tot.x + 2)}" y2="${f1(tot.y)}" stroke="${VAK}" stroke-width="3.5" stroke-linecap="round"/>`; }
  }
  if (S.recht >= 1) s += `<text x="${f1((P.van.x + P.recht.x) / 2 - 6)}" y="${f1((P.van.y + P.recht.y) / 2 - 9)}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}" transform="rotate(-30 ${f1((P.van.x + P.recht.x) / 2 - 6)} ${f1((P.van.y + P.recht.y) / 2 - 9)})">${km(M.vooruit)}</text>`;
  if (S.maat > 0) s += `<path data-gebogen d="M${f1(P.recht.x - 8)} ${f1(P.recht.y)}h4M${f1(P.recht.x - 6)} ${f1(P.recht.y)}L${f1(P.naar.x - 6)} ${f1(P.naar.y)}m-2 0h4" fill="none" stroke="${BLAUW}" stroke-width="2.5" opacity="${f1(S.maat)}"/>`;
  /* de twee maten, rechtsboven: gevallen en weggebogen */
  const maat = (y, kleur, naam, waarde, extra) => `<text x="352" y="${y}" font-size="15" text-anchor="end" fill="${kleur}" ${extra}>${naam}: <tspan font-weight="700">${waarde}</tspan></text>`;
  if (S.val >= 1) s += maat(22, VAK, 'gevallen', meter(M.gevallen), `data-gevallen="${M.gevallen.toFixed(4)}"`);
  if (S.maat > 0) s += maat(44, BLAUW, 'weggebogen', meter(M.gebogen), `data-gebogen-maat="${M.gebogen.toFixed(4)}" opacity="${f1(S.maat)}"`);
  s += `<circle data-kogel cx="${f1(K.x)}" cy="${f1(K.y)}" r="7" fill="${INKT}" stroke="#fff" stroke-width="1.5"/>`;
  s += `<text x="8" y="254" font-size="14" fill="${INKT}">Niet op schaal</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function valAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 22000, fasen: FASEN,
    naam: 'Een kogel in een cirkelbaan. Hij gaat een stuk rechtdoor en valt daarna terug naar de cirkel. Vallen en wegbuigen van de baan zijn even groot.',
    teken: t => beeld(t, inst)
  };
}
