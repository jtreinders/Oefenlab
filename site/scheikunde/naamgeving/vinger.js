/* De vinger loopt elke route na — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Het voorbeeld uit de hulptekst: CH₃–CH(C₂H₅)–CH₂–CH₂–CH₂–CH₂–CH₃. Een vinger loopt van elk uiteinde naar elk ander uiteinde en
   telt de C-atomen. De langste route is de hoofdketen, ook al maakt die een bocht.

   Gebruik, in uitleghulp.js van dit lab:
     import { vingerAnimatie } from './vinger.js';
     vingerAnimatie('vinger');
   De lengtes worden nergens ingevuld: `routes()` zoekt in het skelet zelf de weg tussen elk paar uiteinden en telt de atomen.
   Geen DOM. Getest met: node --test bronnen/tests/naamgeving-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', ZACHT = '#e4dafa', BRUIN = '#8a5a00', HUID = '#f3d27a';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));

/** Het koolstofskelet. Atomen 0 t/m 6 liggen op een rij; 7 en 8 zijn de zijtak aan atoom 1. `plek` is alleen voor de tekening. */
export const SKELET = {
  atomen: [...Array.from({ length: 7 }, (_, i) => ({ plek: [36 + 48 * i, 172] })), { plek: [84, 124] }, { plek: [84, 76] }],
  bindingen: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [1, 7], [7, 8]],
  namen: { 0: 'links', 6: 'rechts', 8: 'de zijtak' }, kort: { 0: 'links', 6: 'rechts', 8: 'zijtak' }
};
const STAMMEN = ['', 'methaan', 'ethaan', 'propaan', 'butaan', 'pentaan', 'hexaan', 'heptaan', 'octaan', 'nonaan', 'decaan'], GROEPEN = ['', 'methyl', 'ethyl', 'propyl'];
export const buren = i => SKELET.bindingen.filter(b => b.includes(i)).map(b => b[0] === i ? b[1] : b[0]);
/** De uiteinden: C-atomen met maar één C als buur. */
export const uiteinden = () => SKELET.atomen.map((_, i) => i).filter(i => buren(i).length === 1);
/** De weg van atoom a naar atoom b, zonder een atoom over te slaan (in een skelet zonder ringen is er precies één). */
export function weg(a, b) {
  const van = { [a]: null }, rij = [a];
  while (rij.length) { const x = rij.shift(); if (x === b) break; for (const y of buren(x)) if (!(y in van)) { van[y] = x; rij.push(y); } }
  const pad = []; for (let x = b; x !== null; x = van[x]) pad.unshift(x);
  return pad;
}
/** Elk paar uiteinden, met de atomen op de weg en hun aantal. De volgorde is die van de hulptekst: eerst rechtdoor, de zijtak daarna. */
export function routes() {
  const u = uiteinden(), paren = [];
  for (let i = 0; i < u.length; i++) for (let j = i + 1; j < u.length; j++) paren.push([u[i], u[j]]);
  /* een route die de zijtak raakt, begint in de zijtak: zo staat het ook in de hulptekst ("beginnen in de zijtak") */
  return paren.map(([a, b]) => (b > 6 && a === 6 ? [b, a] : [a, b])).map(([a, b]) => { const atomen = weg(a, b); return { van: a, naar: b, atomen, lengte: atomen.length }; });
}
/** De hoofdketen (de langste route), haar naam, en de zijgroep met haar laagste plaatsnummer. */
export function hoofdketen() {
  const R = routes(), max = Math.max(...R.map(r => r.lengte)), langste = R.filter(r => r.lengte === max);
  if (langste.length !== 1) throw new Error('vinger: er is meer dan één langste route');
  const keten = langste[0].atomen, los = SKELET.atomen.map((_, i) => i).filter(i => !keten.includes(i));
  const aan = keten.findIndex(i => buren(i).some(b => los.includes(b))), plek = Math.min(aan + 1, keten.length - aan);
  /* nummer vanaf de kant die de zijgroep het laagste nummer geeft */
  const genummerd = aan + 1 <= keten.length - aan ? keten : [...keten].reverse();
  return { atomen: genummerd, lengte: max, stam: STAMMEN[max], zijgroep: los, groep: GROEPEN[los.length], plek, naam: `${plek}-${GROEPEN[los.length]}${STAMMEN[max]}` };
}
/** Wat er op tijdstip t te zien is: welke route er loopt (−1 = nog geen) en hoe ver de vinger is (in atomen, mag een breuk zijn). */
export function toestand(t) {
  const fase = faseVan(t), route = fase - 1, R = routes();
  const u = route < 0 ? 0 : naar(t, fase), stap = route < 0 ? 0 : u * (R[route].lengte - 1);
  return { fase, route, stap, geteld: route < 0 ? 0 : Math.floor(stap + 1e-6) + 1, klaar: route >= 0 && u >= 1 };
}
const routeNaam = r => `van ${SKELET.namen[r.van]} naar ${SKELET.namen[r.naar]}`;
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten() {
  const R = routes(), H = hoofdketen(), kap = z => z[0].toUpperCase() + z.slice(1);
  return [
    `Dit molecuul heeft ${uiteinden().length} uiteinden. Alleen de C-atomen zijn getekend. Loop elke route tussen twee uiteinden na en tel. Een geteld atoom krijgt zijn nummer.`,
    `${kap(routeNaam(R[0]))}, rechtdoor: ${R[0].lengte} C-atomen.`,
    `${kap(routeNaam(R[1]))}: ${R[1].lengte} C-atomen. Dat is korter.`,
    `${kap(routeNaam(R[2]))}: ${R[2].lengte} C-atomen. Dat is de langste route, met een bocht erin. De hoofdketen is dus ${H.stam}. De C links is de zijgroep, op C${H.plek}: ${H.naam}.`
  ];
}

const vinger = (x, y, hoek) => `<g data-vinger transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(hoek)})"><path d="M-7 46V10q0 -8 7 -8t7 8v36z" fill="${HUID}" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-4 12q4 -5 8 0" fill="none" stroke="${INKT}" stroke-width="1.4"/></g>`;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), R = routes(), A = SKELET.atomen, r = S.route >= 0 ? R[S.route] : null, H = hoofdketen(), eind = S.fase === N && S.klaar;
  const bereikt = r ? r.atomen.slice(0, S.geteld) : [], opRoute = (a, b) => r && bereikt.includes(a) && bereikt.includes(b);
  let s = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  for (const [a, b] of SKELET.bindingen) { const [x1, y1] = A[a].plek, [x2, y2] = A[b].plek, aan = opRoute(a, b); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${aan ? VAK : INKT}" stroke-width="${aan ? 6 : 3}"/>`; }
  A.forEach((a, i) => {
    const [x, y] = a.plek, nr = bereikt.indexOf(i), eindpunt = uiteinden().includes(i), zijtak = i > 6;
    if (eindpunt && !S.fase) s += `<circle cx="${x}" cy="${y}" r="19" fill="none" stroke="${BRUIN}" stroke-width="2.4" stroke-dasharray="4 3"/>`;
    /* een geteld atoom laat zijn nummer zien in plaats van de C */
    s += `<g data-c="${nr >= 0 ? nr + 1 : 0}"><circle cx="${x}" cy="${y}" r="${nr >= 0 ? 15 : 13}" fill="${nr >= 0 ? (eind ? VAK : ZACHT) : '#fff'}" stroke="${nr >= 0 ? VAK : INKT}" stroke-width="${nr >= 0 ? 2.4 : 1.6}"/><text${nr >= 0 ? ' data-nummer' : ''} x="${x}" y="${y + 6}" font-size="${nr >= 0 ? 18 : 16}" font-weight="700" text-anchor="middle" fill="${nr >= 0 && eind ? '#fff' : INKT}">${nr >= 0 ? nr + 1 : 'C'}</text></g>`;
  });
  /* de vinger wijst van onderen (rij) of van rechts (zijtak) naar het atoom waar hij is */
  if (r && !eind) {
    const i = Math.min(r.atomen.length - 1, Math.floor(S.stap)), f = S.stap - i, a = r.atomen[i], b = r.atomen[Math.min(r.atomen.length - 1, i + 1)];
    const x = A[a].plek[0] + (A[b].plek[0] - A[a].plek[0]) * f, y = A[a].plek[1] + (A[b].plek[1] - A[a].plek[1]) * f;
    const za = a > 6 ? 1 : 0, zb = b > 6 ? 1 : 0, z = za + (zb - za) * f;      // 0 = op de rij, 1 = op de zijtak
    s += vinger(x - 17 * z, y + 17 * (1 - z), 90 * z);
  }
  /* de telling per route, rechtsboven */
  R.forEach((route, i) => {
    if (i > S.route) return;
    const af = i < S.route || S.klaar, langst = eind && i === S.route;
    s += `<text data-route="${i}" x="128" y="${50 + 26 * i}" font-size="15" fill="${INKT}"${langst ? ' font-weight="700"' : ''}>${SKELET.kort[route.van]} naar ${SKELET.kort[route.naar]}: <tspan data-lengte font-size="18" font-weight="700" fill="${VAK}">${af ? route.lengte : S.geteld}</tspan>${langst ? ', de langste' : ''}</text>`;
  });
  if (eind) s += `<text x="10" y="${A[0].plek[1] + 36}" font-size="15" font-weight="700" fill="${BRUIN}">zijgroep</text><text x="204" y="${A[0].plek[1] + 52}" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${H.naam}</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function vingerAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 26000, fasen: FASEN, naam: 'Een vinger loopt in een vertakt koolstofskelet elke route tussen twee uiteinden na en telt de C-atomen. De langste route is de hoofdketen.', teken: t => beeld(t) };
}
