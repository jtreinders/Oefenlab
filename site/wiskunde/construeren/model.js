/* Meetkundig construeren — meetkunde, nakijken en opdrachten. Geen DOM: ook met node te testen.
   Eenheden: centimeter op het bord (16 × 12 cm), x naar rechts, y naar beneden (zoals op papier).
   Objecten:
     punt     {soort:'punt', x, y, naam}
     lijnstuk {soort:'lijnstuk', a:{x,y}, b:{x,y}}       (zijde van een figuur)
     straal   {soort:'straal', a, b}                     (been van een hoek: van a door b, oneindig)
     lijn     {soort:'lijn', a, b}                       (oneindige lijn door a en b)
     cirkel   {soort:'cirkel', m:{x,y}, r}                (boog van de passer) */

export const BREED = 16, HOOG = 12;
export const TOL = 0.06;                 // cm: hoe precies iets moet kloppen
const EPS = 1e-9;

/* ---------- vectoren ---------- */
export const afst = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
export const midden = (p, q) => ({x: (p.x + q.x) / 2, y: (p.y + q.y) / 2});
const sub = (p, q) => ({x: p.x - q.x, y: p.y - q.y});
const dot = (p, q) => p.x * q.x + p.y * q.y;
const kruis = (p, q) => p.x * q.y - p.y * q.x;
export const zelfde = (p, q, tol = TOL) => afst(p, q) <= tol;

/** Rechte lijnen als parametervorm p = a + t·(b − a) met het toegestane bereik voor t. */
export function recht(o) {
  const d = sub(o.b, o.a);
  return {a: o.a, d, tmin: o.soort === 'lijnstuk' ? 0 : o.soort === 'straal' ? 0 : -Infinity, tmax: o.soort === 'lijnstuk' ? 1 : Infinity};
}
export const isRecht = o => o.soort === 'lijn' || o.soort === 'lijnstuk' || o.soort === 'straal';

/** Afstand van punt p tot de (oneindige) lijn door o.a en o.b. */
export function afstandTotLijn(p, o) {
  const d = sub(o.b, o.a);
  return Math.abs(kruis(d, sub(p, o.a))) / Math.hypot(d.x, d.y);
}
/** Voetpunt van de loodlijn uit p op de lijn door o.a en o.b. */
export function voetpunt(p, o) {
  const d = sub(o.b, o.a), t = dot(sub(p, o.a), d) / dot(d, d);
  return {x: o.a.x + t * d.x, y: o.a.y + t * d.y, t};
}
export const opLijn = (p, o, tol = TOL) => afstandTotLijn(p, o) <= tol;
export function hoekTussen(o1, o2) {           // scherpe hoek tussen twee rechte lijnen, in graden
  const d1 = sub(o1.b, o1.a), d2 = sub(o2.b, o2.a);
  const c = Math.abs(dot(d1, d2)) / (Math.hypot(d1.x, d1.y) * Math.hypot(d2.x, d2.y));
  return Math.acos(Math.min(1, c)) * 180 / Math.PI;
}
export const loodrecht = (o1, o2, tolGraden = 1) => Math.abs(hoekTussen(o1, o2) - 90) <= tolGraden;

/* ---------- snijpunten ---------- */
export function snijpunten(o1, o2) {
  if (isRecht(o1) && isRecht(o2)) return snijRechtRecht(o1, o2);
  if (isRecht(o1) && o2.soort === 'cirkel') return snijRechtCirkel(o1, o2);
  if (o1.soort === 'cirkel' && isRecht(o2)) return snijRechtCirkel(o2, o1);
  if (o1.soort === 'cirkel' && o2.soort === 'cirkel') return snijCirkelCirkel(o1, o2);
  return [];
}
const binnen = (r, t) => t >= r.tmin - 1e-7 && t <= r.tmax + 1e-7;
function snijRechtRecht(o1, o2) {
  const r1 = recht(o1), r2 = recht(o2), n = kruis(r1.d, r2.d);
  if (Math.abs(n) < EPS) return [];
  const w = sub(r2.a, r1.a), t = kruis(w, r2.d) / n, u = kruis(w, r1.d) / n;
  if (!binnen(r1, t) || !binnen(r2, u)) return [];
  return [{x: r1.a.x + t * r1.d.x, y: r1.a.y + t * r1.d.y}];
}
function snijRechtCirkel(o, c) {
  const r = recht(o), f = sub(r.a, c.m), A = dot(r.d, r.d), B = 2 * dot(f, r.d), C = dot(f, f) - c.r * c.r;
  const D = B * B - 4 * A * C;
  if (D < -EPS) return [];
  const s = Math.sqrt(Math.max(0, D)), ts = D < EPS ? [-B / (2 * A)] : [(-B - s) / (2 * A), (-B + s) / (2 * A)];
  return ts.filter(t => binnen(r, t)).map(t => ({x: r.a.x + t * r.d.x, y: r.a.y + t * r.d.y}));
}
function snijCirkelCirkel(c1, c2) {
  const d = afst(c1.m, c2.m);
  if (d < EPS || d > c1.r + c2.r + 1e-7 || d < Math.abs(c1.r - c2.r) - 1e-7) return [];
  const a = (c1.r * c1.r - c2.r * c2.r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, c1.r * c1.r - a * a));
  const px = c1.m.x + a * (c2.m.x - c1.m.x) / d, py = c1.m.y + a * (c2.m.y - c1.m.y) / d;
  if (h < 1e-7) return [{x: px, y: py}];
  return [{x: px + h * (c2.m.y - c1.m.y) / d, y: py - h * (c2.m.x - c1.m.x) / d}, {x: px - h * (c2.m.y - c1.m.y) / d, y: py + h * (c2.m.x - c1.m.x) / d}];
}

/** Alle punten waar je op kunt klikken: gegeven punten, eigen punten en alle snijpunten binnen het bord. */
export function klikpunten(objecten) {
  const uit = [];
  const voeg = (p, bron) => {
    if (p.x < -0.01 || p.y < -0.01 || p.x > BREED + 0.01 || p.y > HOOG + 0.01) return;
    if (uit.some(q => zelfde(p, q, 0.02))) return;
    uit.push({x: p.x, y: p.y, naam: bron.naam || null, bron: bron.bron || ''});
  };
  objecten.filter(o => o.soort === 'punt').forEach(o => voeg(o, {naam: o.naam, bron: 'gegeven punt'}));
  const lijnen = objecten.filter(o => o.soort !== 'punt');
  for (let i = 0; i < lijnen.length; i++) for (let j = i + 1; j < lijnen.length; j++)
    snijpunten(lijnen[i], lijnen[j]).forEach(p => voeg(p, {bron: `snijpunt van ${beschrijf(lijnen[i])} en ${beschrijf(lijnen[j])}`}));
  return uit;
}
export function beschrijf(o) {
  if (o.naam) return o.naam;
  if (o.soort === 'cirkel') return `boog om ${o.mNaam || 'een punt'}`;
  if (o.soort === 'lijnstuk') return 'een zijde';
  if (o.soort === 'straal') return 'een been';
  return 'een lijn';
}

/* ---------- nakijkhulpjes ---------- */
export const cirkelsOm = (objs, p) => objs.filter(o => o.soort === 'cirkel' && !o.gegeven && zelfde(o.m, p));
export const eigenLijnen = objs => objs.filter(o => o.soort === 'lijn' && !o.gegeven);
/** Is lijn l de middelloodlijn van p en q? */
export const isMiddelloodlijn = (l, p, q) => opLijn(midden(p, q), l) && loodrecht(l, {a: p, b: q});
/** Is lijn l de bissectrice van de hoek in A tussen de richtingen naar B en C? */
export function isBissectrice(l, A, B, C) {
  if (!opLijn(A, l)) return false;
  const eB = eenheid(sub(B, A)), eC = eenheid(sub(C, A)), bis = {a: A, b: {x: A.x + eB.x + eC.x, y: A.y + eB.y + eC.y}};
  return hoekTussen(l, bis) <= 1;
}
const eenheid = v => { const n = Math.hypot(v.x, v.y); return {x: v.x / n, y: v.y / n}; };
/** Snijpunten van een cirkel om A met de twee benen van de hoek. */
export function bogenOpBenen(objs, A, benen) {
  for (const c of cirkelsOm(objs, A)) {
    const P = snijpunten(c, benen[0])[0], Q = snijpunten(c, benen[1])[0];
    if (P && Q) return {c, P, Q};
  }
  return null;
}
/** Twee cirkels met (ongeveer) dezelfde straal om p en om q die elkaar snijden. */
export function tweeGelijkeBogen(objs, p, q) {
  for (const c1 of cirkelsOm(objs, p)) for (const c2 of cirkelsOm(objs, q))
    if (Math.abs(c1.r - c2.r) <= TOL && c1.r > afst(p, q) / 2 + 0.02) return {c1, c2};
  return null;
}
export const omMiddelpunt = (A, B, C) => {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  const a2 = A.x ** 2 + A.y ** 2, b2 = B.x ** 2 + B.y ** 2, c2 = C.x ** 2 + C.y ** 2;
  return {x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d, y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d};
};
export const inMiddelpunt = (A, B, C) => {
  const a = afst(B, C), b = afst(A, C), c = afst(A, B), s = a + b + c;
  return {x: (a * A.x + b * B.x + c * C.x) / s, y: (a * A.y + b * B.y + c * C.y) / s};
};

/* ---------- willekeurige figuren die op het bord passen ---------- */
const rnd = (r, a, b) => a + r() * (b - a);
const rond1 = x => Math.round(x * 10) / 10;
const pt = (x, y, naam) => ({soort: 'punt', x: rond1(x), y: rond1(y), naam, gegeven: true});
function lijnstukAB(r) {
  const L = rnd(r, 4.5, 7.5), hoek = rnd(r, -0.7, 0.7) + (r() < 0.3 ? Math.PI / 2 : 0), cx = rnd(r, 6.5, 9.5), cy = rnd(r, 5, 7);
  const A = pt(cx - L / 2 * Math.cos(hoek), cy - L / 2 * Math.sin(hoek), 'A'), B = pt(cx + L / 2 * Math.cos(hoek), cy + L / 2 * Math.sin(hoek), 'B');
  return {A, B, objs: [{soort: 'lijnstuk', a: A, b: B, gegeven: true}, A, B]};
}
function hoekBAC(r) {
  const A = pt(rnd(r, 3, 5), rnd(r, 7.5, 9.5), 'A'), a0 = rnd(r, -0.25, 0.1), open = rnd(r, 0.6, 1.9);
  const B = pt(A.x + 8 * Math.cos(a0), A.y + 8 * Math.sin(a0), 'B'), C = pt(A.x + 7 * Math.cos(a0 - open), A.y + 7 * Math.sin(a0 - open), 'C');
  return {A, B, C, benen: [{soort: 'straal', a: A, b: B, gegeven: true}, {soort: 'straal', a: A, b: C, gegeven: true}], hoek: open * 180 / Math.PI};
}
export function driehoek(r, stomp = false) {
  for (let i = 0; i < 200; i++) {
    const A = pt(rnd(r, 2.5, 5), rnd(r, 8.5, 10), 'A'), B = pt(rnd(r, 11, 13.5), rnd(r, 8.5, 10), 'B');
    const C = stomp ? pt(rnd(r, 2.5, 6), rnd(r, 3, 6), 'C') : pt(rnd(r, 6, 10), rnd(r, 2, 4.5), 'C');
    const hoeken = [hoekIn(A, B, C), hoekIn(B, A, C), hoekIn(C, A, B)];
    const max = Math.max(...hoeken), min = Math.min(...hoeken);
    if (min < 30) continue;
    if (stomp ? max < 100 : max > 80) continue;
    const M = omMiddelpunt(A, B, C), R = afst(M, A);
    if (!stomp && (M.x - R < 0.3 || M.x + R > BREED - 0.3 || M.y - R < 0.3 || M.y + R > HOOG - 0.3)) continue;
    return {A, B, C, objs: [zijde(A, B), zijde(B, C), zijde(C, A), A, B, C]};
  }
  const A = pt(3, 9.5, 'A'), B = pt(12, 9.5, 'B'), C = pt(stomp ? 4 : 8, stomp ? 5 : 3, 'C');
  return {A, B, C, objs: [zijde(A, B), zijde(B, C), zijde(C, A), A, B, C]};
}
const zijde = (p, q) => ({soort: 'lijnstuk', a: p, b: q, gegeven: true, naam: p.naam + q.naam});
export function hoekIn(V, P, Q) {
  const u = sub(P, V), w = sub(Q, V);
  return Math.acos(dot(u, w) / (Math.hypot(u.x, u.y) * Math.hypot(w.x, w.y))) * 180 / Math.PI;
}

/* =====================================================================
   OPDRACHTEN
   Een opdracht heeft: gegeven objecten, gereedschap, stappen (met tekst, hint en klaar(objs)),
   fout(objs, nieuw) = melding als een nieuwe handeling niet helpt, en eventueel een vraag na afloop.
   ===================================================================== */
const STAP = (tekst, hint, klaar) => ({tekst, hint, klaar});

function opdrachtAfstand(r) {
  const P = pt(rnd(r, 5, 11), rnd(r, 2, 4.5), 'P');
  const y0 = rnd(r, 8, 10), hk = rnd(r, -0.35, 0.35), x0 = 1, x1 = 15;
  const l = {soort: 'lijn', a: {x: x0, y: y0 - (8 - x0) * Math.tan(hk)}, b: {x: x1, y: y0 + (x1 - 8) * Math.tan(hk)}, gegeven: true, naam: 'lijn l'};
  const d = afstandTotLijn(P, l);
  const loodOk = objs => eigenLijnen(objs).some(m => opLijn(P, m) && loodrecht(m, l));
  return {soort: 'afstand', titel: 'Afstand van een punt tot een lijn', gegeven: [l, P], gereedschap: ['loodlijn', 'meten'],
    opdracht: 'Bepaal de afstand van punt P tot lijn l.',
    stappen: [
      STAP('Teken met de geodriehoek de loodlijn uit P op lijn l. Kies Loodlijn, klik op lijn l en dan op P.', 'De afstand meet je altijd loodrecht: dat is de kortste weg.', loodOk),
      STAP('Meet met de meetlat de afstand van P tot het snijpunt met l. Vul hem in.', 'Kies Meten, klik op P en dan op het voetpunt van de loodlijn.', () => false),
    ],
    vraag: {label: 'Afstand van P tot l', eenheid: 'cm', antwoord: rond1(d), tol: 0.15},
    fout: (objs, n) => n.soort === 'lijn' && !(opLijn(P, n) && loodrecht(n, l)) ? 'Deze lijn gaat niet loodrecht door P op l. Kies Loodlijn, klik op lijn l en dan op P.' : null,
    voorbeeld: [l, P, {soort: 'lijn', a: P, b: voetpunt(P, l)}]};
}

function opdrachtMiddelloodlijn(r) {
  const {A, B, objs} = lijnstukAB(r), d = afst(A, B);
  const isML = m => isMiddelloodlijn(m, A, B);
  return {soort: 'middelloodlijn', titel: 'De middelloodlijn', gegeven: objs, gereedschap: ['passer', 'liniaal'],
    opdracht: 'Construeer de middelloodlijn van lijnstuk AB.',
    stappen: [
      STAP('Zet de passer in A. Neem een opening van meer dan de helft van AB en teken een boog.', 'Is de opening te klein, dan snijden de twee bogen elkaar niet.', objs2 => cirkelsOm(objs2, A).concat(cirkelsOm(objs2, B)).some(c => c.r > d / 2 + 0.02)),
      STAP('Zet de passer in B. Teken met dezelfde opening een boog.', 'Laat de opening van de passer gelijk. Gebruik de knop Zelfde opening.', objs2 => !!tweeGelijkeBogen(objs2, A, B)),
      STAP('Trek met de liniaal een lijn door de twee snijpunten van de bogen.', 'Kies Liniaal en klik op de twee snijpunten.', objs2 => eigenLijnen(objs2).some(isML)),
    ],
    fout: (objs2, n) => {
      if (n.soort === 'cirkel') {
        if (!zelfde(n.m, A) && !zelfde(n.m, B)) return 'Zet de punt van de passer in A of in B.';
        if (n.r <= d / 2 + 0.02) return 'De opening is te klein: de bogen snijden elkaar dan niet. Neem meer dan de helft van AB.';
        const ander = cirkelsOm(objs2, zelfde(n.m, A) ? B : A).filter(c => c.r > d / 2);
        if (ander.length && !ander.some(c => Math.abs(c.r - n.r) <= TOL)) return 'Gebruik dezelfde opening als bij de eerste boog.';
      }
      if (n.soort === 'lijn' && !isML(n)) return 'Deze lijn is niet de middelloodlijn. Trek de lijn door de twee snijpunten van de bogen.';
      return null;
    },
    voorbeeld: () => { const c1 = {soort: 'cirkel', m: A, r: d * 0.7, mNaam: 'A'}, c2 = {soort: 'cirkel', m: B, r: d * 0.7, mNaam: 'B'}, s = snijpunten(c1, c2); return [c1, c2, {soort: 'lijn', a: s[0], b: s[1]}]; }};
}

function opdrachtBissectrice(r) {
  const H = hoekBAC(r), {A, B, C, benen} = H;
  const isB = m => isBissectrice(m, A, B, C);
  return {soort: 'bissectrice', titel: 'De bissectrice', gegeven: [...benen, A], gereedschap: ['passer', 'liniaal'],
    opdracht: `Construeer de bissectrice van hoek A (${Math.round(H.hoek)}°).`,
    stappen: [
      STAP('Zet de passer in A en teken een boog die beide benen snijdt.', 'Een boog om het hoekpunt geeft op elk been een snijpunt.', objs => !!bogenOpBenen(objs, A, benen)),
      STAP('Zet de passer in het snijpunt op het ene been en teken een boog binnen de hoek. Doe hetzelfde, met dezelfde opening, vanuit het snijpunt op het andere been.', 'De twee nieuwe bogen moeten elkaar snijden. Houd de opening gelijk.', objs => { const s = bogenOpBenen(objs, A, benen); return !!(s && tweeGelijkeBogen(objs, s.P, s.Q)); }),
      STAP('Trek met de liniaal een lijn door A en het snijpunt van de twee bogen.', 'Klik op A en dan op het snijpunt binnen de hoek.', objs => eigenLijnen(objs).some(isB)),
    ],
    fout: (objs, n) => {
      if (n.soort === 'cirkel') {
        const s = bogenOpBenen(objs, A, benen);
        const ok = zelfde(n.m, A) || (s && (zelfde(n.m, s.P) || zelfde(n.m, s.Q)));
        if (!ok) return s ? 'Zet de passer in een van de snijpunten op de benen.' : 'Begin met een boog om het hoekpunt A.';
        if (s && (zelfde(n.m, s.P) || zelfde(n.m, s.Q))) {
          const ander = zelfde(n.m, s.P) ? s.Q : s.P;
          if (n.r <= afst(s.P, s.Q) / 2 + 0.02) return 'De opening is te klein: de twee bogen snijden elkaar dan niet.';
          const al = cirkelsOm(objs, ander).filter(c => c.r > afst(s.P, s.Q) / 2);
          if (al.length && !al.some(c => Math.abs(c.r - n.r) <= TOL)) return 'Gebruik dezelfde opening als bij de vorige boog.';
        }
      }
      if (n.soort === 'lijn' && !isB(n)) return 'Deze lijn deelt de hoek niet in twee gelijke delen. Trek de lijn door A en het snijpunt van de twee bogen.';
      return null;
    },
    voorbeeld: () => { const c = {soort: 'cirkel', m: A, r: 3, mNaam: 'A'}; const P = snijpunten(c, benen[0])[0], Q = snijpunten(c, benen[1])[0]; const r2 = afst(P, Q) * 0.8; const c1 = {soort: 'cirkel', m: P, r: r2}, c2 = {soort: 'cirkel', m: Q, r: r2}; const S = snijpunten(c1, c2).sort((u, v) => afst(v, A) - afst(u, A))[0]; return [c, c1, c2, {soort: 'lijn', a: A, b: S}]; }};
}

function middelloodlijnenVan(objs, hoekpunten) {
  const [A, B, C] = hoekpunten, paren = [[A, B], [B, C], [C, A]];
  return paren.filter(([p, q]) => eigenLijnen(objs).some(l => isMiddelloodlijn(l, p, q)));
}
function opdrachtOmgeschreven(r) {
  const T = driehoek(r), {A, B, C} = T, M = omMiddelpunt(A, B, C), R = afst(M, A);
  return {soort: 'omgeschreven', titel: 'De omgeschreven cirkel', gegeven: T.objs, gereedschap: ['passer', 'liniaal'],
    opdracht: 'Construeer de omgeschreven cirkel van driehoek ABC: de cirkel door alle drie de hoekpunten.',
    stappen: [
      STAP('Construeer de middelloodlijn van een zijde.', 'Twee bogen met dezelfde opening om de uiteinden van de zijde, dan een lijn door de snijpunten. Valt een snijpunt buiten het blad? Neem een kleinere opening.', objs => middelloodlijnenVan(objs, [A, B, C]).length >= 1),
      STAP('Construeer de middelloodlijn van een tweede zijde.', 'Het snijpunt M van de middelloodlijnen ligt even ver van A, B en C.', objs => middelloodlijnenVan(objs, [A, B, C]).length >= 2),
      STAP('Zet de passer in het snijpunt M van de middelloodlijnen. Open hem tot een hoekpunt en teken de cirkel.', 'Klik eerst op M en dan op A.', objs => cirkelsOm(objs, M).some(c => Math.abs(c.r - R) <= TOL)),
    ],
    fout: (objs, n) => {
      if (n.soort === 'lijn' && ![[A, B], [B, C], [C, A]].some(([p, q]) => isMiddelloodlijn(n, p, q))) return 'Deze lijn is geen middelloodlijn van een zijde.';
      if (n.soort === 'cirkel' && zelfde(n.m, M) && Math.abs(n.r - R) > TOL) return 'De cirkel gaat niet door de hoekpunten. Open de passer van M tot een hoekpunt.';
      if (n.soort === 'cirkel' && ![A, B, C, M].some(p => zelfde(n.m, p))) return 'Zet de passer in een hoekpunt (voor een middelloodlijn) of in het snijpunt M.';
      return null;
    },
    voorbeeld: () => [{soort: 'lijn', a: midden(A, B), b: {x: midden(A, B).x - (B.y - A.y), y: midden(A, B).y + (B.x - A.x)}}, {soort: 'lijn', a: midden(B, C), b: {x: midden(B, C).x - (C.y - B.y), y: midden(B, C).y + (C.x - B.x)}}, {soort: 'cirkel', m: M, r: R}]};
}

function bissectricesVan(objs, [A, B, C]) {
  return [[A, B, C], [B, A, C], [C, A, B]].filter(([V, P, Q]) => eigenLijnen(objs).some(l => isBissectrice(l, V, P, Q)));
}
function opdrachtIngeschreven(r) {
  const T = driehoek(r), {A, B, C} = T, I = inMiddelpunt(A, B, C), ri = afstandTotLijn(I, {a: A, b: B});
  const zijden = [{a: A, b: B}, {a: B, b: C}, {a: C, b: A}];
  return {soort: 'ingeschreven', titel: 'De ingeschreven cirkel', gegeven: T.objs, gereedschap: ['passer', 'liniaal', 'loodlijn'],
    opdracht: 'Construeer de ingeschreven cirkel van driehoek ABC: de cirkel die alle drie de zijden raakt.',
    stappen: [
      STAP('Construeer de bissectrice van een hoek.', 'Boog om het hoekpunt, twee bogen met dezelfde opening vanuit de snijpunten op de zijden, dan de lijn.', objs => bissectricesVan(objs, [A, B, C]).length >= 1),
      STAP('Construeer de bissectrice van een tweede hoek.', 'Het snijpunt I van de bissectrices ligt even ver van alle drie de zijden.', objs => bissectricesVan(objs, [A, B, C]).length >= 2),
      STAP('Teken met de geodriehoek de loodlijn uit I op een zijde.', 'Kies Loodlijn, klik op een zijde en dan op I.', objs => eigenLijnen(objs).some(l => opLijn(I, l) && zijden.some(z => loodrecht(l, z)))),
      STAP('Zet de passer in I en open hem tot het voetpunt van de loodlijn. Teken de cirkel.', 'De straal is de afstand van I tot de zijde.', objs => cirkelsOm(objs, I).some(c => Math.abs(c.r - ri) <= TOL)),
    ],
    fout: (objs, n) => {
      if (n.soort === 'lijn') {
        const bis = [[A, B, C], [B, A, C], [C, A, B]].some(([V, P, Q]) => isBissectrice(n, V, P, Q));
        const lood = opLijn(I, n) && zijden.some(z => loodrecht(n, z));
        if (!bis && !lood) return 'Deze lijn is geen bissectrice van een hoek en geen loodlijn uit I.';
      }
      if (n.soort === 'cirkel' && zelfde(n.m, I) && Math.abs(n.r - ri) > TOL) return 'De cirkel raakt de zijden niet. De straal is de afstand van I tot een zijde: gebruik het voetpunt van de loodlijn.';
      return null;
    },
    voorbeeld: () => [{soort: 'lijn', a: A, b: I}, {soort: 'lijn', a: B, b: I}, {soort: 'cirkel', m: I, r: ri}]};
}

function opdrachtZwaartelijn(r) {
  const T = driehoek(r), {A, B, C} = T, hoek = kiesPunt(r, T), [P, Q] = overstaand(T, hoek), Mid = midden(P, Q);
  const isZ = l => opLijn(hoek, l) && opLijn(Mid, l);
  return {soort: 'zwaartelijn', titel: 'De zwaartelijn', gegeven: T.objs, gereedschap: ['passer', 'liniaal'],
    opdracht: `Construeer de zwaartelijn uit ${hoek.naam}: de lijn van ${hoek.naam} naar het midden van de overstaande zijde ${P.naam}${Q.naam}.`,
    stappen: [
      STAP(`Zoek het midden van ${P.naam}${Q.naam}: construeer de middelloodlijn van ${P.naam}${Q.naam}.`, 'De middelloodlijn snijdt de zijde precies in het midden.', objs => eigenLijnen(objs).some(l => isMiddelloodlijn(l, P, Q))),
      STAP(`Trek met de liniaal een lijn door ${hoek.naam} en het midden van ${P.naam}${Q.naam}.`, 'Klik op het hoekpunt en op het snijpunt van de middelloodlijn met de zijde.', objs => eigenLijnen(objs).some(isZ)),
    ],
    fout: (objs, n) => (n.soort === 'lijn' && !isMiddelloodlijn(n, P, Q) && !isZ(n)) ? `Deze lijn is niet de middelloodlijn van ${P.naam}${Q.naam} en niet de zwaartelijn.` : (n.soort === 'cirkel' && !zelfde(n.m, P) && !zelfde(n.m, Q)) ? `Zet de passer in ${P.naam} of in ${Q.naam} om het midden te vinden.` : null,
    voorbeeld: () => [{soort: 'lijn', a: hoek, b: Mid}]};
}
function opdrachtHoogtelijn(r) {
  const stomp = r() < 0.4, T = driehoek(r, stomp), hoek = stomp ? T.A : kiesPunt(r, T), [P, Q] = overstaand(T, hoek), zijde = {a: P, b: Q};
  const isH = l => opLijn(hoek, l) && loodrecht(l, zijde);
  const F = voetpunt(hoek, zijde), buiten = F.t < 0 || F.t > 1;
  return {soort: 'hoogtelijn', titel: 'De hoogtelijn', gegeven: T.objs, gereedschap: ['loodlijn', 'liniaal'],
    opdracht: `Teken de hoogtelijn uit ${hoek.naam}: de loodlijn uit ${hoek.naam} op (het verlengde van) zijde ${P.naam}${Q.naam}.`,
    stappen: [STAP(`Kies Loodlijn. Klik op zijde ${P.naam}${Q.naam} en dan op ${hoek.naam}.`, buiten ? 'Bij een stompe hoek valt de hoogtelijn buiten de driehoek: op het verlengde van de zijde.' : 'Een hoogtelijn staat loodrecht op de overstaande zijde.', objs => eigenLijnen(objs).some(isH))],
    fout: (objs, n) => n.soort === 'lijn' && !isH(n) ? `Deze lijn staat niet loodrecht op ${P.naam}${Q.naam} door ${hoek.naam}.` : null,
    voorbeeld: () => [{soort: 'lijn', a: hoek, b: F}], buiten};
}
const kiesPunt = (r, T) => [T.A, T.B, T.C][Math.floor(r() * 3)];
const overstaand = (T, h) => [T.A, T.B, T.C].filter(p => p !== h);

/* ---------- kennisvragen ---------- */
const K = (vraag, goed, fout, uitleg, figuur) => ({vraag, goed, fout, uitleg, figuur});
export const BANK = [
  K('Alle punten die even ver van A als van B liggen, liggen op…', 'de middelloodlijn van AB', ['de bissectrice van AB', 'de zwaartelijn uit A', 'een cirkel om A'], 'Elk punt op de middelloodlijn ligt even ver van A als van B. Andersom ook.', 'middelloodlijn'),
  K('Alle punten binnen een hoek die even ver van de twee benen liggen, liggen op…', 'de bissectrice van de hoek', ['de middelloodlijn', 'de hoogtelijn', 'een cirkel om het hoekpunt'], 'De bissectrice deelt de hoek in tweeën. Elk punt erop ligt even ver van beide benen.', 'bissectrice'),
  K('Hoe meet je de afstand van een punt tot een lijn?', 'loodrecht op de lijn: dat is de kortste afstand', ['naar het dichtstbijzijnde getekende punt', 'langs een schuine lijn van 45°', 'horizontaal, met de liniaal'], 'De afstand is altijd de kortste afstand, langs de loodlijn.', 'afstand'),
  K('Het middelpunt van de omgeschreven cirkel is het snijpunt van…', 'de middelloodlijnen van de zijden', ['de bissectrices van de hoeken', 'de zwaartelijnen', 'de hoogtelijnen'], 'Het ligt even ver van alle drie de hoekpunten.', 'omgeschreven'),
  K('Het middelpunt van de ingeschreven cirkel is het snijpunt van…', 'de bissectrices van de hoeken', ['de middelloodlijnen van de zijden', 'de zwaartelijnen', 'de hoogtelijnen'], 'Het ligt even ver van alle drie de zijden.', 'ingeschreven'),
  K('Wat is een zwaartelijn van een driehoek?', 'de lijn van een hoekpunt naar het midden van de overstaande zijde', ['de lijn die een hoek in twee gelijke delen deelt', 'de loodlijn uit een hoekpunt op de overstaande zijde', 'de lijn door de middens van twee zijden'], 'De drie zwaartelijnen gaan door één punt: het zwaartepunt.', 'zwaartelijn'),
  K('Wat is een hoogtelijn van een driehoek?', 'de loodlijn uit een hoekpunt op (het verlengde van) de overstaande zijde', ['de lijn naar het midden van de overstaande zijde', 'de middelloodlijn van de langste zijde', 'de langste zijde'], 'Bij een stompe driehoek liggen twee hoogtelijnen buiten de driehoek.', 'hoogtelijn'),
  K('Waar ligt het middelpunt van de omgeschreven cirkel van een stompe driehoek?', 'buiten de driehoek', ['binnen de driehoek', 'op de langste zijde', 'in een hoekpunt'], 'Bij een stompe driehoek liggen de middelloodlijnen zo dat ze buiten de driehoek snijden.', 'omgeschreven'),
  K('Je construeert een middelloodlijn. Waarom moet de passeropening groter zijn dan de helft van AB?', 'anders snijden de twee bogen elkaar niet', ['anders wordt de lijn te kort', 'anders is de hoek niet recht', 'dat hoeft niet'], 'Twee bogen met een straal kleiner dan de helft van AB komen elkaar niet tegen.', 'middelloodlijn'),
  K('Een zendmast moet even ver van drie dorpen staan. Waar zet je hem?', 'in het middelpunt van de omgeschreven cirkel van de drie dorpen', ['in het middelpunt van de ingeschreven cirkel', 'in het zwaartepunt', 'bij het grootste dorp'], 'Even ver van drie punten: het snijpunt van de middelloodlijnen.', 'omgeschreven'),
  K('Een fontein moet even ver van drie rechte paden staan die een driehoek vormen. Waar zet je hem?', 'in het middelpunt van de ingeschreven cirkel', ['in het middelpunt van de omgeschreven cirkel', 'op een hoekpunt', 'in het midden van de langste zijde'], 'Even ver van drie lijnen: het snijpunt van de bissectrices.', 'ingeschreven'),
  K('Welk gereedschap gebruik je om een middelloodlijn te construeren?', 'passer en liniaal', ['alleen een gradenboog', 'alleen een liniaal', 'een rekenmachine'], 'Met de passer maak je twee bogen, met de liniaal trek je de lijn door de snijpunten.', 'middelloodlijn'),
];
function vraagKennis(r) {
  const x = BANK[Math.floor(r() * BANK.length)];
  const keuze = [x.goed, ...x.fout].sort(() => r() - 0.5);
  return {soort: 'kennis', titel: 'Meetkundige plaatsen', opdracht: x.vraag, figuur: x.figuur, keuze, antwoord: x.goed, uitleg: x.uitleg};
}

export const LEVELS = [
  {id: 1, title: 'Afstand van een punt tot een lijn', ex: 'loodlijn · kortste afstand', desc: 'Teken de loodlijn met de geodriehoek en meet de afstand.', ronde: 4, nodig: 3},
  {id: 2, title: 'De middelloodlijn', ex: 'passer · twee bogen · lijn', desc: 'Construeer de middelloodlijn van een lijnstuk.', ronde: 4, nodig: 3},
  {id: 3, title: 'De bissectrice', ex: 'hoek in twee gelijke delen', desc: 'Construeer de bissectrice van een hoek.', ronde: 4, nodig: 3},
  {id: 4, title: 'Omgeschreven cirkel', ex: 'twee middelloodlijnen', desc: 'De cirkel door de drie hoekpunten van een driehoek.', ronde: 3, nodig: 2},
  {id: 5, title: 'Ingeschreven cirkel', ex: 'twee bissectrices', desc: 'De cirkel die de drie zijden raakt.', ronde: 3, nodig: 2},
  {id: 6, title: 'Zwaartelijn en hoogtelijn', ex: 'midden · loodrecht', desc: 'Naar het midden van de zijde, of loodrecht erop.', ronde: 4, nodig: 3},
  {id: 7, title: 'Even ver van…', ex: 'meetkundige plaatsen', desc: 'Welke lijn of welk punt hoort erbij?', ronde: 6, nodig: 5},
  {id: 8, title: 'Alles door elkaar', ex: 'kies zelf de aanpak', desc: 'Opdrachten uit alle onderdelen.', ronde: 4, nodig: 3},
];
export function maakOpdracht(level, r = Math.random) {
  if (level === 8) level = [1, 2, 3, 4, 5, 6, 7][Math.floor(r() * 7)];
  if (level === 1) return opdrachtAfstand(r);
  if (level === 2) return opdrachtMiddelloodlijn(r);
  if (level === 3) return opdrachtBissectrice(r);
  if (level === 4) return opdrachtOmgeschreven(r);
  if (level === 5) return opdrachtIngeschreven(r);
  if (level === 6) return r() < 0.5 ? opdrachtZwaartelijn(r) : opdrachtHoogtelijn(r);
  return vraagKennis(r);
}
/** Een kant-en-klare constructie (voor de uitleg en bij kennisvragen). */
export function demo(soort, r = (() => { let s = 3; return () => (s = (s * 16807) % 2147483647) / 2147483647; })()) {
  const maak = {afstand: opdrachtAfstand, middelloodlijn: opdrachtMiddelloodlijn, bissectrice: opdrachtBissectrice, omgeschreven: opdrachtOmgeschreven, ingeschreven: opdrachtIngeschreven, zwaartelijn: opdrachtZwaartelijn, hoogtelijn: opdrachtHoogtelijn}[soort];
  const o = maak(r);
  return {gegeven: o.gegeven, stappen: typeof o.voorbeeld === 'function' ? o.voorbeeld() : o.voorbeeld.slice(o.gegeven.length)};
}
/** Hoe ver is een opdracht? Index van de eerste stap die nog niet klaar is. */
export const stapNu = (opdr, objs) => { const i = opdr.stappen.findIndex(s => !s.klaar(objs)); return i < 0 ? opdr.stappen.length : i; };
