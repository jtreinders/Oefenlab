/* Constructielab — de mechanica en de opgaven. Geen DOM: dit bestand is ook met node te testen.
   Een constructie is een vakwerk: rechte staven, met scharnieren verbonden in knopen.
   We rekenen met de verplaatsingsmethode (elke staaf is een veertje met dezelfde stijfheid).
   Positieve staafkracht = trek, negatieve = druk. Eenheden: meter en kilonewton (kN). */

import {getalGoed} from '../../gedeeld/nakijken.js';

export const G = 10;                                   // N/kg, zoals op vmbo

/* ---------- lineaire algebra ---------- */
/** Los A x = b op (Gauss met spilkeuze). Geeft {x, kleinsteSpil}. A wordt niet veranderd. */
export function losStelsel(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  let kleinste = Infinity;
  for (let k = 0; k < n; k++) {
    let p = k; for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
    [M[k], M[p]] = [M[p], M[k]];
    const piv = M[k][k]; kleinste = Math.min(kleinste, Math.abs(piv));
    if (Math.abs(piv) < 1e-12) continue;
    for (let i = k + 1; i < n; i++) { const f = M[i][k] / piv; if (f) for (let j = k; j <= n; j++) M[i][j] -= f * M[k][j]; }
  }
  const x = new Array(n).fill(0);
  for (let k = n - 1; k >= 0; k--) {
    let s = M[k][n]; for (let j = k + 1; j < n; j++) s -= M[k][j] * x[j];
    x[k] = Math.abs(M[k][k]) < 1e-12 ? 0 : s / M[k][k];
  }
  return {x, kleinsteSpil: kleinste};
}

/* ---------- het vakwerk oplossen ---------- */
/** c = {knopen:[{x,y,steun?:'scharnier'|'rol'}], staven:[[i,j],...]}; lasten = [{knoop, fx, fy}] (kN, fy<0 = omlaag).
    Geeft {stabiel, krachten[] (kN, + = trek), u[] (verplaatsing per knoop, voor het beeld), mode[] (bij instabiel)}. */
export function los(c, lasten = []) {
  if (c.soort === 'tuibrug') return losTui(c, lasten);
  return {...losVast(c, lasten), slap: []};
}
function losVast(c, lasten) {
  const n = c.knopen.length, dof = 2 * n;
  const K = Array.from({length: dof}, () => new Array(dof).fill(0));
  const geo = c.staven.map(([i, j]) => {
    const a = c.knopen[i], b = c.knopen[j], L = Math.hypot(b.x - a.x, b.y - a.y);
    return {i, j, L, cx: (b.x - a.x) / L, cy: (b.y - a.y) / L};
  });
  for (const s of geo) {
    const k = 1 / s.L, d = [2 * s.i, 2 * s.i + 1, 2 * s.j, 2 * s.j + 1], v = [-s.cx, -s.cy, s.cx, s.cy];
    for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) K[d[p]][d[q]] += k * v[p] * v[q];
  }
  const vast = new Set();
  c.knopen.forEach((k, i) => { if (k.steun === 'scharnier') { vast.add(2 * i); vast.add(2 * i + 1); } if (k.steun === 'rol') vast.add(2 * i + 1); });
  const vrij = [...Array(dof).keys()].filter(d => !vast.has(d));
  const F = new Array(dof).fill(0);
  for (const l of lasten) { F[2 * l.knoop] += l.fx || 0; F[2 * l.knoop + 1] += l.fy || 0; }
  const Kr = vrij.map(a => vrij.map(b => K[a][b])), Fr = vrij.map(a => F[a]);
  const schaal = Math.max(...Kr.map((r, i) => Math.abs(r[i])), 1e-9);
  const {x, kleinsteSpil} = losStelsel(Kr, Fr);
  const stabiel = vrij.length === 0 || kleinsteSpil > 1e-9 * schaal;
  const u = new Array(dof).fill(0);
  if (stabiel) vrij.forEach((d, k) => { u[d] = x[k]; });
  const krachten = stabiel ? geo.map(s => (s.cx * (u[2 * s.j] - u[2 * s.i]) + s.cy * (u[2 * s.j + 1] - u[2 * s.i + 1])) / s.L) : geo.map(() => 0);
  let mode = null;
  if (!stabiel) {
    // inverse iteratie: de manier waarop de constructie kan inklappen
    const eps = 1e-6 * schaal, A = Kr.map((r, i) => r.map((v, j) => v + (i === j ? eps : 0)));
    let m = vrij.map((_, i) => Math.sin(i * 1.7 + 0.3));
    for (let it = 0; it < 6; it++) { m = losStelsel(A, m).x; const nm = Math.hypot(...m) || 1; m = m.map(v => v / nm); }
    const max = Math.max(...m.map(Math.abs)) || 1;
    mode = new Array(dof).fill(0); vrij.forEach((d, k) => { mode[d] = m[k] / max; });
  }
  return {stabiel, krachten, u, mode};
}
export const soortKracht = (f, max = 1) => Math.abs(f) < 1e-6 * Math.max(1, max) ? 'geen' : f > 0 ? 'trek' : 'druk';

/* ---------- constructies ---------- */
export const OVERSPANNING = 24, VAK = 4, HOOGTE = 4;
/** Vakwerkbrug met 6 vakken. diag = 4 tekens voor de middelste vakken: '/', '\\', 'X' of '-' (geen).
    'vierkant' = alleen randen en stijlen. Onderrand = rijdek. */
export function vakwerkbrug(diag = '\\\\//') {
  const knopen = [], staven = [];
  for (let k = 0; k <= 6; k++) knopen.push({x: k * VAK, y: 0, steun: k === 0 ? 'scharnier' : k === 6 ? 'rol' : undefined});
  for (let k = 1; k <= 5; k++) knopen.push({x: k * VAK, y: HOOGTE});
  const onder = k => k, boven = k => 6 + k;                        // boven(1..5)
  for (let k = 0; k < 6; k++) staven.push([onder(k), onder(k + 1)]);
  for (let k = 1; k < 5; k++) staven.push([boven(k), boven(k + 1)]);
  for (let k = 1; k <= 5; k++) staven.push([onder(k), boven(k)]);
  staven.push([onder(0), boven(1)]); staven.push([onder(6), boven(5)]);   // eindschoren
  [...diag].forEach((d, v) => {
    const k = v + 1;                                                 // vak tussen x = 4k en 4k+4
    if (d === '/' || d === 'X') staven.push([onder(k), boven(k + 1)]);
    if (d === '\\' || d === 'X') staven.push([boven(k), onder(k + 1)]);
  });
  return {soort: 'vakwerk', knopen, staven, dek: [0, 1, 2, 3, 4, 5, 6], diag};
}
export const VAKWERKEN = {
  pratt: {naam: 'Pratt (schoren naar het midden omlaag)', diag: '\\\\//'},
  howe: {naam: 'Howe (schoren naar het midden omhoog)', diag: '//\\\\'},
  kruis: {naam: 'Met kruisen in elk vak', diag: 'XXXX'},
  vierkant: {naam: 'Zonder schoren (alleen vierkanten)', diag: '----'},
};
/** Tuibrug: pyloon in het midden, kabels naar het dek. Het dek hangt met zijn eigen gewicht aan de kabels. */
export const DEKGEWICHT = 80;   // kN per dekknoop (model)
export function eigenGewicht(c) { return c.soort === 'tuibrug' ? [1, 2, 4, 5].map(k => ({knoop: k, fx: 0, fy: -DEKGEWICHT})) : []; }
export function tuibrug() {
  const knopen = [];
  for (let k = 0; k <= 6; k++) knopen.push({x: k * VAK, y: 0, steun: k === 0 || k === 6 ? 'rol' : k === 3 ? 'inklemming' : undefined});
  knopen.push({x: 12, y: 12});                                        // 7: top van de pyloon
  const staven = [], namen = [];
  const zet = (i, j, n) => { staven.push([i, j]); namen.push(n); };
  for (let k = 0; k < 6; k++) zet(k, k + 1, 'dek');
  zet(3, 7, 'pyloon');
  for (const k of [1, 2, 4, 5]) zet(k, 7, 'kabel');
  return {soort: 'tuibrug', knopen, staven, dek: [0, 1, 2, 3, 4, 5, 6], namen};
}
/** Tuibrug met de hand: elke dekknoop hangt aan zijn eigen kabel; de pyloon staat ingeklemd in de fundering.
    Kabel: T = V / sin α (trek). De horizontale trek van de kabels duwt het dek naar de pyloon toe (druk). */
function losTui(c, lasten) {
  const V = new Array(c.knopen.length).fill(0);
  for (const l of lasten) V[l.knoop] += -(l.fy || 0);
  const top = c.knopen[7], kr = new Array(c.staven.length).fill(0);
  const H = {};
  c.staven.forEach(([i, j], s) => {
    if (c.namen[s] !== 'kabel') return;
    const k = c.knopen[i], dx = Math.abs(top.x - k.x), dy = top.y - k.y, L = Math.hypot(dx, dy);
    kr[s] = V[i] * L / dy; H[i] = V[i] * dx / dy;
  });
  c.staven.forEach(([i, j], s) => {
    if (c.namen[s] === 'dek') {
      const xm = (c.knopen[i].x + c.knopen[j].x) / 2;
      let som = 0; for (const [k, h] of Object.entries(H)) { const xk = c.knopen[k].x; if ((xk < xm && xm < 12) || (xk > xm && xm > 12)) som += h; }
      kr[s] = -som;
    }
    if (c.namen[s] === 'pyloon') kr[s] = -(Object.keys(H).reduce((a, k) => a + V[k], 0));
  });
  return {stabiel: true, krachten: kr, u: new Array(2 * c.knopen.length).fill(0), mode: null, slap: []};
}
export function staafNaam(c, s) {
  if (c.soort === 'tuibrug') return c.namen[s];
  const [i, j] = c.staven[s], a = c.knopen[i], b = c.knopen[j];
  if (a.y === 0 && b.y === 0) return 'onderrand';
  if (a.y === HOOGTE && b.y === HOOGTE) return 'bovenrand';
  if (a.x === b.x) return 'stijl';
  return 'schoor';
}

/** Last van een voertuig op positie x (m) langs het dek, verdeeld over de twee dichtstbijzijnde dekknopen. */
export function voertuigLast(c, x, kN) {
  const xs = c.dek.map(k => c.knopen[k].x);
  x = Math.max(xs[0], Math.min(xs.at(-1), x));
  let v = 0; while (v < xs.length - 2 && x > xs[v + 1]) v++;
  const t = (x - xs[v]) / (xs[v + 1] - xs[v]);
  return [{knoop: c.dek[v], fx: 0, fy: -kN * (1 - t)}, {knoop: c.dek[v + 1], fx: 0, fy: -kN * t}].filter(l => l.fy !== 0);
}

/* ---------- materialen ----------
   Orde van grootte uit gangbare sterkteklassen: staal S235, naaldhout C24, beton C20/25 (Eurocode).
   'staaf' = draagvermogen (kN) van één staaf in de modelbrug: dezelfde verhoudingen, afgerond. */
export const MATERIALEN = {
  staal: {naam: 'staal', rho: 7850, E: 210000, trek: 235, druk: 235, staaf: {trek: 1500, druk: 900}, brand: 'brandt niet, maar wordt slap bij grote hitte', isolatie: 'slecht (geleidt warmte goed)', prijs: 'hoog', milieu: 'veel energie bij het maken; goed te hergebruiken', gebruik: 'kabels, liggers, vakwerken, wapening'},
  hout: {naam: 'hout', rho: 500, E: 11000, trek: 14, druk: 21, staaf: {trek: 300, druk: 250}, brand: 'brandbaar', isolatie: 'goed', prijs: 'laag', milieu: 'groeit na en legt CO₂ vast; kan rotten', gebruik: 'balken, dakspanten, kleine bruggen'},
  beton: {naam: 'beton', rho: 2400, E: 30000, trek: 2.2, druk: 20, staaf: {trek: 30, druk: 500}, brand: 'brandt niet', isolatie: 'matig', prijs: 'laag', milieu: 'cement kost veel energie en geeft veel CO₂', gebruik: 'funderingen, pijlers, vloeren'},
  gewapend: {naam: 'gewapend beton', rho: 2500, E: 30000, trek: 20, druk: 20, staaf: {trek: 450, druk: 500}, brand: 'brandt niet', isolatie: 'matig', prijs: 'middel', milieu: 'cement en staal kosten veel energie', gebruik: 'balken, vloeren, bruggen, flats'},
  baksteen: {naam: 'baksteen', rho: 1800, E: 10000, trek: 0.3, druk: 10, staaf: {trek: 5, druk: 250}, brand: 'brandt niet', isolatie: 'matig tot goed', prijs: 'middel', milieu: 'bakken kost energie; gaat heel lang mee', gebruik: 'muren, bogen, gevels'},
};
/** Benutting van een staaf: 1 = precies op de grens. */
export function benutting(f, mat) {
  const m = MATERIALEN[mat].staaf;
  return f >= 0 ? f / m.trek : -f / m.druk;
}

/* ---------- balk op twee steunpunten ----------
   Plank 200 × 50 mm, overspanning 4 m, last F (N) in het midden. Plat: b = 200, h = 50. Op zijn kant: b = 50, h = 200. */
export const BALK = {L: 4000, b: 200, h: 50};
export function balk(mat, opKant, massaKg) {
  const b = opKant ? BALK.h : BALK.b, h = opKant ? BALK.b : BALK.h;
  const W = b * h * h / 6, I = b * h ** 3 / 12, F = massaKg * G, M = F * BALK.L / 4;
  const sigma = M / W, m = MATERIALEN[mat];
  const doorbuiging = F * BALK.L ** 3 / (48 * m.E * I);                // mm
  const trekBenut = sigma / m.trek, drukBenut = sigma / m.druk;
  return {F, sigma, doorbuiging, trekBenut, drukBenut, breekt: trekBenut > 1 || drukBenut > 1, waar: trekBenut >= drukBenut ? 'onder' : 'boven',
    maxKg: Math.min(m.trek, m.druk) * W / (BALK.L / 4) / G};
}

/* ---------- getallen ---------- */
export function leesGetal(s) {
  if (s == null) return NaN;
  let t = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/(kN|N|ton|kg|%)$/i, '');
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');          // 150.000 = honderdvijftigduizend
  t = t.replace(',', '.');
  if (!/^[-+]?\d*\.?\d+$/.test(t)) return NaN;
  return Number(t);
}
export function nl(x, d = 0) { return Number(x).toFixed(d).replace('.', ','); }
export function klopt(invoer, goed, rel = 0.02) {
  const v = typeof invoer === 'number' ? invoer : leesGetal(invoer);
  return getalGoed({antwoord: goed, tol: rel, minMarge: 0.006}, v);
}

/* ---------- opgaven ---------- */
const kies = (arr, r) => arr[Math.floor(r() * arr.length)];
const schud = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SOORT_TEKST = {trek: 'trek: de staaf wordt uitgerekt', druk: 'druk: de staaf wordt ingedrukt', geen: 'geen kracht'};

/** Niveau 1: trek of druk? */
function vraagTrekDruk(r) {
  for (let poging = 0; poging < 50; poging++) {
    const welke = kies(['pratt', 'howe', 'pratt', 'tui', 'tui'], r);
    const c = welke === 'tui' ? tuibrug() : vakwerkbrug(VAKWERKEN[welke].diag);
    const pos = kies([8, 12, 16, 12], r), kN = kies([100, 150, 200, 250, 300], r);
    const res = los(c, [...eigenGewicht(c), ...voertuigLast(c, pos, kN)]);
    const max = Math.max(...res.krachten.map(Math.abs));
    const s = Math.floor(r() * c.staven.length), f = res.krachten[s];
    const soort = soortKracht(f, max);
    if (soort !== 'geen' && Math.abs(f) < 0.12 * max) continue;      // te klein om te 'zien'
    if (soort === 'geen' && r() < 0.7) continue;                     // nulstaven niet te vaak
    const naam = staafNaam(c, s);
    // De tip staat bij "Met hulp" meteen in beeld: hij mag het antwoord niet verklappen. De tuibrug-regel komt in de uitleg na het antwoord.
    const tuiregel = 'Een kabel kan alleen trekken. De pyloon wordt door de kabels omlaag gedrukt. Het dek wordt door de schuine kabels in elkaar geduwd.';
    const tip = c.soort === 'tuibrug'
      ? 'Denk de staaf weg. Gaan de uiteinden dan uit elkaar (trek) of naar elkaar toe (druk)? Kan zo\'n deel eigenlijk wel duwen?'
      : 'Een brug buigt door: de bovenkant wordt ingedrukt, de onderkant uitgerekt. Denk de staaf weg: gaan de knopen uit elkaar (trek) of naar elkaar toe (druk)?';
    return {level: 1, soort: 'constructie', constructie: welke, pos, kN, staaf: s, onderwerp: naam,
      ask: `Een vrachtwagen (${kN} kN) staat op de brug. De gemarkeerde staaf is een ${naam}.`, big: 'Wordt deze staaf op trek of op druk belast?',
      stappen: [{label: 'Trek of druk?', keuze: [SOORT_TEKST.trek, SOORT_TEKST.druk, SOORT_TEKST.geen], antwoord: SOORT_TEKST[soort], hint: tip,
        uitleg: (soort === 'geen' ? 'Deze staaf draagt bij deze last niets: een nulstaaf. Bij een andere stand van de vrachtwagen kan dat anders zijn.' : `De ${naam} wordt ${soort === 'trek' ? 'uitgerekt: trek' : 'ingedrukt: druk'} (${nl(Math.abs(f))} kN).`) + (c.soort === 'tuibrug' ? ' ' + tuiregel : '')}]};
  }
  return vraagTrekDruk(() => 0.5);
}

/** Niveau 2: driehoeken */
function vraagDriehoek(r) {
  const opties = ['/', '\\', 'X', '-'];
  let diag = ''; for (let k = 0; k < 4; k++) diag += r() < 0.4 ? '-' : kies(opties.slice(0, 3), r);
  const c = vakwerkbrug(diag), res = los(c, voertuigLast(c, 12, 100));
  const leeg = [...diag].filter(d => d === '-').length;
  const st = [{label: 'Stevig of niet?', keuze: ['Stevig: alle vakken zijn driehoeken', 'Niet stevig: hij kan inklappen'], antwoord: res.stabiel ? 'Stevig: alle vakken zijn driehoeken' : 'Niet stevig: hij kan inklappen',
    hint: 'Een vierkant met scharnieren kan scheef gaan staan. Een driehoek niet. Zoek een vak zonder schoor.',
    uitleg: res.stabiel ? 'Elk vak is door een schoor in driehoeken verdeeld. Een driehoek kan niet van vorm veranderen.' : `Er ${leeg === 1 ? 'is één vak' : `zijn ${leeg} vakken`} zonder schoor. Zo’n vierkant kan scheef gaan staan: de brug klapt in.`}];
  if (!res.stabiel) st.push({label: 'Hoeveel schoren moet je minstens toevoegen?', keuze: ['1', '2', '3', '4'], antwoord: String(leeg), hint: 'Eén schoor per vak zonder schoor is genoeg.', uitleg: `${leeg} ${leeg === 1 ? 'schoor' : 'schoren'}: in elk leeg vak één.`});
  return {level: 2, soort: 'constructie', constructie: 'diag:' + diag, pos: 12, kN: 100, onderwerp: 'driehoeken', ask: 'Bekijk de brug. Elke verbinding is een scharnier.', big: 'Is deze constructie stevig?', stappen: st};
}

/** Niveau 3: belasting verandert */
function vraagBelasting(r) {
  const t = kies(['zwaarte', 'evenredig', 'plek'], r);
  if (t === 'zwaarte') {
    const ton = kies([8, 12, 15, 18, 24, 30, 40], r);
    return {level: 3, soort: 'reken', onderwerp: 'zwaartekracht', ask: `Een vrachtwagen heeft een massa van ${ton} ton (1 ton = 1000 kg). Gebruik g = 10 N/kg.`, big: 'Hoe groot is de zwaartekracht in kN?',
      stappen: [
        {label: 'Zwaartekracht in N', eenheid: 'N', tussen: true, antwoord: ton * 1000 * G, hint: 'Fz = m · g, met m in kg.', uitleg: `Fz = ${ton * 1000} × 10 = ${ton * 10000} N.`},
        {label: 'Zwaartekracht in kN', eenheid: 'kN', antwoord: ton * G, hint: '1 kN = 1000 N.', uitleg: `${ton * 10000} N = ${ton * 10} kN.`}]};
  }
  if (t === 'evenredig') {
    const a = kies([100, 150, 200], r), b = kies([50, 250, 300, 400], r), f = kies([30, 45, 60, 75, 90, 120], r);
    return {level: 3, soort: 'reken', onderwerp: 'twee keer zo zwaar', ask: `Bij een last van ${a} kN is de kracht in een staaf ${f} kN. De last wordt ${b} kN. De vrachtwagen staat op dezelfde plek.`, big: 'Hoe groot wordt de kracht in de staaf?',
      stappen: [{label: 'Kracht in de staaf', eenheid: 'kN', antwoord: f * b / a, hint: 'Alle staafkrachten groeien evenredig met de last: twee keer zo zwaar, twee keer zo veel kracht.', uitleg: `${f} × ${b} / ${a} = ${nl(f * b / a, 1)} kN.`}]};
  }
  const c = vakwerkbrug(VAKWERKEN.pratt.diag);
  const s = kies([2, 3], r);                                         // onderrand in het midden
  const f1 = Math.abs(los(c, voertuigLast(c, 4, 200)).krachten[s]), f2 = Math.abs(los(c, voertuigLast(c, 12, 200)).krachten[s]);
  const antw = f2 > f1 ? 'groter' : f2 < f1 ? 'kleiner' : 'gelijk';
  return {level: 3, soort: 'constructie', constructie: 'pratt', pos: 4, kN: 200, staaf: s, onderwerp: 'plaats van de last',
    ask: 'De vrachtwagen rijdt van de rand naar het midden van de brug. Kijk naar de gemarkeerde staaf in de onderrand.', big: 'Wat gebeurt er met de kracht in deze staaf?',
    stappen: [{label: 'De kracht wordt…', keuze: ['groter', 'kleiner', 'gelijk'], antwoord: antw, hint: 'Een last in het midden laat een brug het meest doorbuigen.', uitleg: `Van ${nl(f1)} kN naar ${nl(f2)} kN: ${antw}. Een last in het midden is het zwaarst voor de brug.`}],
    naAntwoord: {pos: 12}};
}

const K = (vraag, goed, fout, uitleg, scene) => ({vraag, goed, fout, uitleg, scene});
export const BANK = {
  4: [
    K('Een balk van gewoon beton ligt op twee steunen en wordt in het midden belast. Waar scheurt hij het eerst?', 'Aan de onderkant', ['Aan de bovenkant', 'Bij de steunpunten aan de bovenkant', 'Hij scheurt nergens'], 'De onderkant wordt uitgerekt (trek). Beton kan slecht tegen trek.', 'balk:beton'),
    K('Waarom zit er staal in gewapend beton?', 'Het staal neemt de trekkracht op; het beton de drukkracht', ['Het staal maakt het beton lichter', 'Het staal houdt het beton warm', 'Het staal voorkomt dat het beton brandt'], 'Beton is sterk op druk en zwak op trek. Staal is sterk op trek. Samen zijn ze sterk.', 'balk:gewapend'),
    K('Waar leg je het staal in een betonnen balk op twee steunen?', 'Onderin, waar de balk wordt uitgerekt', ['Bovenin, waar de balk wordt ingedrukt', 'Precies in het midden', 'Aan de zijkant'], 'Het staal moet zitten waar trek is: onderin.', 'balk:gewapend'),
    K('Je wilt een plank zo stijf mogelijk over een sloot leggen. Hoe leg je hem?', 'Op zijn kant', ['Plat', 'Schuin', 'Maakt niet uit'], 'Op zijn kant is de plank hoger. Een twee keer zo hoge balk buigt acht keer minder door.', 'balk:kant'),
    K('Welk materiaal kies je voor de kabels van een tuibrug?', 'Staal', ['Beton', 'Baksteen', 'Hout'], 'Kabels worden alleen op trek belast. Staal is heel sterk op trek.', 'tui'),
    K('Welk materiaal kan heel goed druk aan, maar bijna geen trek?', 'Baksteen', ['Staal', 'Touw', 'Gewapend beton'], 'Daarom bouw je met baksteen muren en bogen: daarin is alles op druk.', null),
    K('Waarom maakt men een groot dak vaak van een stalen vakwerk en niet van massief beton?', 'Een vakwerk is licht en toch sterk', ['Beton brandt', 'Staal is goedkoper dan beton', 'Een vakwerk heeft geen driehoeken nodig'], 'Met weinig materiaal in driehoeken maak je een sterke, lichte constructie.', 'pratt'),
    K('Welk materiaal heeft de grootste dichtheid?', 'Staal', ['Beton', 'Hout', 'Baksteen'], 'Staal: ongeveer 7850 kg/m³. Beton ongeveer 2400, baksteen ongeveer 1800, hout ongeveer 500.', null),
    K('Welk nadeel heeft hout als bouwmateriaal?', 'Het is brandbaar en kan rotten', ['Het is heel zwaar', 'Het is slecht tegen druk én trek', 'Het geleidt warmte goed'], 'Hout is licht en isoleert goed, maar je moet het beschermen tegen vuur en vocht.', null),
    K('Een staaf van gewoon beton wordt uitgerekt. Wat gebeurt er al bij een kleine kracht?', 'Hij scheurt', ['Hij knikt', 'Hij buigt door zonder te scheuren', 'Er gebeurt niets'], 'Beton is ongeveer tien keer zwakker op trek dan op druk.', null),
  ],
  5: [
    K('Een brandtrap aan de buitenkant van een gebouw. Waar let de ontwerper vooral op?', 'Brandbaarheid en sterkte', ['Isolatie en uiterlijk', 'Prijs en dichtheid', 'Alleen het uiterlijk'], 'Een brandtrap moet blijven staan als het brandt.', null),
    K('Een voetgangersbrug in een park. Wat is het belangrijkst naast sterkte?', 'Uiterlijk en duurzaamheid', ['Isolatie', 'Brandbaarheid', 'Elektrische geleiding'], 'Een brug in een park moet mooi zijn en lang meegaan, met weinig onderhoud.', null),
    K('De buitenmuur van een huis. Welke eigenschap telt hier extra?', 'Isolatie', ['Trekkracht', 'Dichtheid zo groot mogelijk', 'Doorbuiging'], 'Een goede muur houdt warmte binnen: dat bespaart energie.', null),
    K('Een ontwerper wil een licht dak. Naar welke eigenschap kijkt hij?', 'Dichtheid', ['Brandbaarheid', 'Isolatie', 'Kleur'], 'Een materiaal met een kleine dichtheid weegt per m³ minder.', null),
    K('Waarom kiest men steeds vaker voor hout in gebouwen?', 'Hout groeit na en legt CO₂ vast', ['Hout is sterker dan staal', 'Hout brandt niet', 'Hout is zwaarder dan beton'], 'Hout is beter voor het milieu dan beton of staal, als het uit duurzaam beheerd bos komt.', null),
    K('Waarom rekent een ontwerper met een veel grotere last dan er normaal op komt?', 'Voor de veiligheid: er mag nooit iets bezwijken', ['Om materiaal te besparen', 'Omdat de zwaartekracht verandert', 'Dat doet een ontwerper niet'], 'Een veiligheidsmarge vangt fouten, slijtage en uitzonderlijke lasten op.', null),
    K('Wat moet een ontwerper eerst weten voordat hij een brug ontwerpt?', 'Welke lasten erop komen: verkeer, wind en eigen gewicht', ['Welke kleur de brug krijgt', 'Hoe de brug gaat heten', 'Hoe snel de auto’s rijden'], 'Uit de lasten volgen de krachten in elk onderdeel. Daarmee kies je vorm en materiaal.', 'pratt'),
    K('In een vakwerk zit een staaf die alleen op druk wordt belast. Waar moet de ontwerper extra op letten?', 'Dat de staaf niet knikt', ['Dat de staaf niet uitrekt', 'Dat de staaf niet roest', 'Nergens op'], 'Lange, dunne staven op druk buigen opzij uit: knikken. Ze moeten dikker zijn dan staven op trek.', 'pratt'),
  ],
};
function vraagBank(level, r) {
  const x = kies(BANK[level], r);
  return {level, soort: 'kennis', scene: x.scene, onderwerp: level === 4 ? 'materialen' : 'ontwerpen', ask: 'Kies het beste antwoord.', big: x.vraag,
    stappen: [{label: 'Antwoord', keuze: schud([x.goed, ...x.fout], r), antwoord: x.goed, hint: x.uitleg.split('. ')[0] + '.', uitleg: x.uitleg}]};
}

export const LEVELS = [
  {id: 1, title: 'Trek of druk?', ex: 'kabel trekt · pijler drukt', desc: 'Wordt een onderdeel uitgerekt of ingedrukt?'},
  {id: 2, title: 'Driehoeken', ex: 'vierkant klapt in', desc: 'Is een constructie stevig? Waar moet een schoor bij?'},
  {id: 3, title: 'De last verandert', ex: 'Fz = m · g', desc: 'Zwaarder, of op een andere plek: wat doen de krachten?'},
  {id: 4, title: 'Materialen', ex: 'staal · beton · hout · baksteen', desc: 'Sterk op trek of op druk? Gewapend beton, plank plat of op zijn kant.'},
  {id: 5, title: 'Ontwerpen', ex: 'sterkte · prijs · milieu', desc: 'Waar let een ontwerper op?'},
  {id: 6, title: 'Alles door elkaar', ex: 'kies zelf de aanpak', desc: 'Opgaven uit alle onderdelen.'},
];
export function maakVraag(level, r = Math.random) {
  if (level === 6) level = kies([1, 2, 3, 4, 5], r);
  if (level === 1) return vraagTrekDruk(r);
  if (level === 2) return vraagDriehoek(r);
  if (level === 3) return vraagBelasting(r);
  return vraagBank(level, r);
}
/** Bouw de constructie die bij een opgave hoort. */
export function constructieVan(naam) {
  if (naam === 'tui') return tuibrug();
  if (naam.startsWith('diag:')) return vakwerkbrug(naam.slice(5));
  return vakwerkbrug(VAKWERKEN[naam].diag);
}
