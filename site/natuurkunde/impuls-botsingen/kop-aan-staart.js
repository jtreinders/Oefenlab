/* Kop aan staart — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Boven: de witte bal raakt de gele bal schuin. Na de botsing gaan ze elk een andere kant op, met een impulspijl.
   Onder: de pijl van vóór de botsing. De twee pijlen van na de botsing schuiven eronder en worden kop aan staart gelegd.
   De punt van de tweede pijl komt precies uit bij de punt van de pijl van vóór: de driehoek sluit.

   Gebruik, in uitleghulp.js van dit lab:
     import { vectorAnimatie } from './kop-aan-staart.js';
     vectorAnimatie('kop-aan-staart');
   Een variant is een instelling, geen kopie: vectorAnimatie('naam', { m: 0.5, v0: 4, b: 0.8 }).

   Het rekenmodel is dat van het lab: `schuin()` uit model.js geeft de snelheden en richtingen na de botsing.
   De driehoek wordt niet ingevuld: de pijlen zijn massa × snelheid, in de richting uit het model.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/impuls-animaties.test.mjs */
import { schuin } from './model.js';

const INKT = '#16233b', BLAUW = '#1d4fd8', GEEL = '#f2c230', GEELRAND = '#8a6a00', GRIJS = '#5b6578', VILT = '#eef3ee';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);
const glad = u => u * u * (3 - 2 * u), deel = (t, a, b) => klem((t - a) / (b - a));

/** m: massa van elke bal (kg) · v0: snelheid van de witte bal (m/s) · b: hoe schuin de treffer is (0 = recht, 1 = schampt). */
export const STANDAARD = { m: 0.6, v0: 5, b: 0.6 };
export const FASEN = 4;
const model = inst => ({ ...STANDAARD, ...inst });

/** De drie impulsen als pijl (x naar rechts, y omhoog), in kg m/s. `voor` is de witte bal vóór de botsing,
    `een` de witte bal erna, `twee` de gele bal erna. */
export function pijlen(inst) {
  const m = model(inst), S = schuin(m.v0, m.b);
  const pijl = (v, hoek) => ({ x: m.m * v * Math.cos(hoek), y: m.m * v * Math.sin(hoek), grootte: m.m * v, hoek });
  return { voor: pijl(m.v0, 0), een: pijl(S.v1, S.r1), twee: pijl(S.v2, S.r2) };
}

/* Draaiboek: de bal rolt aan, de ballen gaan uit elkaar, de pijlen schuiven één voor één naar de driehoek. */
export const DRAAIBOEK = { aan: [.04, .22], weg: [.22, .45], een: [.45, .55], twee: [.55, .65], hoek: .85 };
export function toestand(t) {
  const D = DRAAIBOEK; t = klem(t);
  return { fase: t < D.aan[1] ? 0 : t < D.weg[1] ? 1 : t < D.hoek ? 2 : 3, aan: deel(t, ...D.aan), weg: deel(t, ...D.weg), een: glad(deel(t, ...D.een)), twee: glad(deel(t, ...D.twee)) };
}
export const getal = x => x.toFixed(1).replace('.', ',');

/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const P = pijlen(inst), [v, a, b] = [P.voor, P.een, P.twee].map(p => getal(p.grootte));
  return [
    `Vóór de botsing heeft alleen de witte bal impuls: p = ${v} kg m/s, naar rechts. Onderaan staat dezelfde pijl nog een keer.`,
    `Na de botsing bewegen beide ballen. De witte bal heeft p₁ = ${a} kg m/s, de gele bal p₂ = ${b} kg m/s. Ze gaan elk een andere kant op.`,
    'Leg p₁ en p₂ kop aan staart: p₂ begint waar p₁ ophoudt. De punt komt precies uit bij de punt van de pijl van vóór de botsing. De driehoek sluit.',
    `Tel je alleen de groottes op, dan krijg je ${a} + ${b} = ${getal(P.een.grootte + P.twee.grootte)}. Dat is meer dan ${v}. Toch klopt het, want de pijlen wijzen een andere kant op. Tussen p₁ en p₂ zit een rechte hoek.`
  ];
}

/* Maten van de tekening (viewBox 360 × 280). Boven de tafel, onder de driehoek. Een pijl is overal even lang: PX per kg m/s. */
const PX = 30, R = 9, BOTS = { x: 150, y: 96 }, ROL = 300, TAFEL = 180, VAN = { x: 124, y: 258 };
const sv = (p, k = 1) => ({ x: p.x * k, y: -p.y * k });          // van model (y omhoog) naar tekening (y omlaag)
/** Waar alles staat op tijdstip t: de middens van de ballen en de staart van elke pijl. */
export function plekken(t, inst) {
  const m = model(inst), P = pijlen(inst), S = toestand(t), e2 = { x: Math.cos(P.twee.hoek), y: -Math.sin(P.twee.hoek) }, e1 = { x: Math.cos(P.een.hoek), y: -Math.sin(P.een.hoek) };
  const raak = { x: BOTS.x - 2 * R * e2.x, y: BOTS.y - 2 * R * e2.y };        // de witte bal op het moment van raken
  const duurAan = DRAAIBOEK.aan[1] - DRAAIBOEK.aan[0], duurWeg = DRAAIBOEK.weg[1] - DRAAIBOEK.weg[0], px = ROL / m.v0;   // px per (m/s) per hele animatie: de ballen rollen overal op dezelfde schaal
  const wit = S.weg > 0 ? { x: raak.x + e1.x * P.een.grootte / m.m * px * duurWeg * S.weg, y: raak.y + e1.y * P.een.grootte / m.m * px * duurWeg * S.weg }
    : { x: raak.x - m.v0 * px * duurAan * (1 - S.aan), y: raak.y };
  const geel = { x: BOTS.x + e2.x * P.twee.grootte / m.m * px * duurWeg * S.weg, y: BOTS.y + e2.y * P.twee.grootte / m.m * px * duurWeg * S.weg };
  const top = { x: VAN.x + sv(P.een, PX).x, y: VAN.y + sv(P.een, PX).y }, meng = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });
  return { S, P, wit, geel, raak, staart: { voor: VAN, een: meng(wit, VAN, S.een), twee: meng(geel, top, S.twee) }, top, eind: { x: top.x + sv(P.twee, PX).x, y: top.y + sv(P.twee, PX).y } };
}

function pijl(naam, van, p, kleur, o = {}) {
  const d = sv(p, PX), L = Math.hypot(d.x, d.y); if (L < 1) return '';
  const ex = d.x / L, ey = d.y / L, x2 = van.x + d.x, y2 = van.y + d.y, k = 8;
  return `<g data-pijl="${naam}" data-van="${f1(van.x)},${f1(van.y)}" data-naar="${f1(x2)},${f1(y2)}"${o.vaag ? ' opacity=".3"' : ''}><line x1="${f1(van.x)}" y1="${f1(van.y)}" x2="${f1(x2 - ex * 4)}" y2="${f1(y2 - ey * 4)}" stroke="${kleur}" stroke-width="3.5" stroke-linecap="round"${o.streep ? ' stroke-dasharray="6 4"' : ''}/>`
    + `<path d="M${f1(x2)} ${f1(y2)}L${f1(x2 - ex * k - ey * k * .55)} ${f1(y2 - ey * k + ex * k * .55)}L${f1(x2 - ex * k + ey * k * .55)} ${f1(y2 - ey * k - ex * k * .55)}Z" fill="${kleur}"/></g>`;
}
const naam = (x, y, tekst, kleur, anker = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" font-size="15" font-weight="700" text-anchor="${anker}" fill="${kleur}" stroke="#fff" stroke-width="4" paint-order="stroke">${tekst}</text>`;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const Q = plekken(t, inst), { S, P } = Q;
  let s = `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<rect x="1" y="1" width="358" height="${TAFEL}" rx="8" fill="${VILT}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<text x="12" y="${TAFEL - 10}" font-size="14" fill="${INKT}">${S.fase === 0 ? 'vóór de botsing' : 'na de botsing'}</text>`;
  /* het spoor van de ballen na de botsing */
  if (S.weg > 0) s += `<path d="M${f1(Q.raak.x)} ${f1(Q.raak.y)}L${f1(Q.wit.x)} ${f1(Q.wit.y)}M${BOTS.x} ${BOTS.y}L${f1(Q.geel.x)} ${f1(Q.geel.y)}" stroke="${GRIJS}" stroke-width="1.5" stroke-dasharray="2 4"/>`;
  s += `<circle data-bal="geel" cx="${f1(Q.geel.x)}" cy="${f1(Q.geel.y)}" r="${R}" fill="${GEEL}" stroke="${GEELRAND}" stroke-width="2"/><circle data-bal="wit" cx="${f1(Q.wit.x)}" cy="${f1(Q.wit.y)}" r="${R}" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
  /* de pijlen bij de ballen; een pijl die naar de driehoek is geschoven, blijft hier vaag staan */
  if (S.fase === 0) s += pijl('bal-voor', Q.wit, P.voor, INKT) + naam(Q.wit.x + 30, Q.wit.y - 12, 'p', INKT);
  else {
    s += pijl('bal-een', Q.wit, P.een, BLAUW, { vaag: S.een > 0 }) + pijl('bal-twee', Q.geel, P.twee, GEELRAND, { vaag: S.twee > 0 });
    if (!S.een) s += naam(Q.wit.x - 14, Q.wit.y - 16, 'p₁', BLAUW);
    if (!S.twee) s += naam(Q.geel.x - 4, Q.geel.y + 30, 'p₂', GEELRAND);
  }
  /* onder: de pijl van vóór, en de twee pijlen van na die kop aan staart komen te liggen */
  s += pijl('voor', VAN, P.voor, INKT) + naam(VAN.x + P.voor.x * PX / 2, VAN.y + 19, `p = ${getal(P.voor.grootte)}`, INKT);
  s += `<text x="12" y="${TAFEL + 24}" font-size="14" fill="${INKT}">impuls in kg m/s</text>`;
  if (S.een > 0) s += pijl('een', Q.staart.een, P.een, BLAUW);
  if (S.twee > 0) s += pijl('twee', Q.staart.twee, P.twee, GEELRAND);
  if (S.een >= 1) s += naam(VAN.x + sv(P.een, PX).x / 2 - 8, VAN.y + sv(P.een, PX).y / 2 - 4, `p₁ = ${getal(P.een.grootte)}`, BLAUW, 'end');
  if (S.twee >= 1) s += naam(Q.top.x + sv(P.twee, PX).x / 2 + 8, Q.top.y + sv(P.twee, PX).y / 2 - 4, `p₂ = ${getal(P.twee.grootte)}`, GEELRAND, 'start');
  if (S.fase === 3) {
    /* het teken voor de rechte hoek, in de hoek tussen p₁ en p₂ */
    const a = sv(P.een, -11 / P.een.grootte), b = sv(P.twee, 11 / P.twee.grootte), T = Q.top;
    s += `<path data-recht d="M${f1(T.x + a.x)} ${f1(T.y + a.y)}L${f1(T.x + a.x + b.x)} ${f1(T.y + a.y + b.y)}L${f1(T.x + b.x)} ${f1(T.y + b.y)}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  }
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function vectorAnimatie(naamAnimatie, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naamAnimatie] = {
    duur: 20000, fasen: FASEN,
    naam: 'Een witte bal raakt een gele bal schuin. De twee impulspijlen van na de botsing worden kop aan staart gelegd en komen uit bij de punt van de pijl van vóór de botsing.',
    teken: t => beeld(t, inst)
  };
}
