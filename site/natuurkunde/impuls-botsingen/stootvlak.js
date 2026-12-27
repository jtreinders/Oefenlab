/* Het vlak onder de (F,t)-grafiek — twee verklarende animaties voor de hulpknoppen in Uitleg (issue #2266, ronde 5).

   STRIJK (stap Oppervlakte onder de grafiek): de bult wordt platgestreken tot de rechthoek van de gemiddelde kracht.
   Wat boven de lijn uitsteekt, vult de hoeken eronder. De oppervlakte verandert daarbij niet.
   REK (stap Airbag en kreukelzone): dezelfde stoot in een steeds langere tijd. De bult wordt breder en lager.

   Gebruik, in uitleghulp.js van dit lab:
     import { strijkAnimatie, rekAnimatie } from './stootvlak.js';
     strijkAnimatie('platstrijken');  rekAnimatie('breder-en-lager');
   Een variant is een instelling, geen kopie: strijkAnimatie('naam', { dp: 3, dt: 0.02 }) of rekAnimatie('naam', { dp: 300, tijden: [...] }).

   Het rekenmodel is dat van het lab: `stoot()` uit model.js (een halve sinus). De oppervlakte in het beeld wordt nergens
   ingevuld: ze wordt geteld uit smalle strookjes onder de getekende lijn.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/impuls-animaties.test.mjs */
import { stoot } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', ZACHT = '#fbd9c8', BLAUW = '#1d4fd8', BRUIN = '#8a5a00', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);
const deel = (t, a, b) => klem((t - a) / (b - a));

/** Een getal met een komma, met `cijfers` decimalen. Vanaf vijf cijfers staat er een vaste spatie tussen de duizendtallen. */
export function getal(x, cijfers = 0) {
  const [heel, rest] = Math.abs(x).toFixed(cijfers).split('.');
  return (x < 0 ? '−' : '') + (heel.length > 4 ? heel.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : heel) + (rest ? ',' + rest : '');
}
/** Zoveel decimalen als nodig om twee cijfers te laten zien: 0,010 · 0,10 · 2,0 */
const tweeCijfers = x => getal(x, Math.max(0, 1 - Math.floor(Math.log10(Math.abs(x)) + 1e-9)));
const rond3 = x => { const m = 10 ** (Math.floor(Math.log10(x)) - 2); return Math.round(x / m) * m; };

/** De kracht op een tijdstip (s) bij een bult van `dt` seconde met stoot `dp`. u = 0 is de bult (halve sinus),
    u = 1 de rechthoek van de gemiddelde kracht. Daartussen is de bult voor het deel u platgestreken. */
export function kracht(tijd, { dp, dt }, u = 0) {
  if (tijd < 0 || tijd > dt) return 0;
  const S = stoot(1, 0, dp, dt);
  return (1 - u) * S.Fmax * Math.sin(Math.PI * tijd / dt) + u * S.Fgem;
}
/** De oppervlakte onder de lijn, geteld uit n smalle strookjes (N s). */
export function oppervlakte(m, u = 0, n = 4000) {
  let som = 0; const b = m.dt / n;
  for (let i = 0; i < n; i++) som += kracht((i + .5) * b, m, u) * b;
  return som;
}
export const top = (m, u = 0) => kracht(m.dt / 2, m, u);

/* De grafiek: assen met een ronde verdeling, en de lijn als pad. Wordt door beide animaties gebruikt. */
const GX = 62, GY = 196, GB = 270, GH = 150;
function assen(tMax, fMax, tTik, fTik, tCijfers) {
  const X = tijd => GX + GB * tijd / tMax, Y = F => GY - GH * F / fMax;
  let s = `<path d="M${GX} ${GY - GH - 8}V${GY}H${GX + GB + 8}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  for (let v = 0; v <= tMax + 1e-12; v += tTik) s += `<path d="M${f1(X(v))} ${GY}v5" stroke="${INKT}" stroke-width="2"/><text x="${f1(X(v))}" y="${GY + 20}" font-size="14" text-anchor="middle" fill="${INKT}">${v ? getal(v, tCijfers) : '0'}</text>`;
  for (let v = fTik; v <= fMax + 1e-9; v += fTik) s += `<path d="M${GX} ${f1(Y(v))}h-5" stroke="${INKT}" stroke-width="2"/><text x="${GX - 8}" y="${f1(Y(v) + 5)}" font-size="14" text-anchor="end" fill="${INKT}">${getal(v)}</text>`;
  s += `<text x="${GX + GB + 8}" y="${GY + 38}" font-size="14" text-anchor="end" fill="${INKT}">tijd (s)</text><text x="6" y="${GY - GH - 12}" font-size="14" fill="${INKT}">kracht (N)</text>`;
  return { X, Y, svg: s };
}
function lijn(A, m, u, n = 60) {
  let d = `M${f1(A.X(0))} ${f1(A.Y(0))}`;
  for (let i = 0; i <= n; i++) { const tijd = m.dt * i / n; d += `L${f1(A.X(tijd))} ${f1(A.Y(kracht(tijd, m, u)))}`; }
  return d + `L${f1(A.X(m.dt))} ${f1(A.Y(0))}`;
}
const rondeTik = x => { const m = 10 ** (Math.floor(Math.log10(x) + 1e-9) - 1); return [1, 2, 5, 10, 20, 50].map(k => k * m).find(k => x / k <= 4.2); };
const decimalen = tik => Math.max(0, -Math.floor(Math.log10(tik) + 1e-9));

/* ---------------------------------------------------------------- STRIJK ---------------------------------------------------------------- */
const S_STANDAARD = { dp: 2, dt: 0.010 }, S_DRAAI = { lijn: [.2, .3], strijk: [.4, 14 / 15] };
const sModel = inst => ({ ...S_STANDAARD, ...inst });
function sToestand(t, inst) {
  const m = sModel(inst), D = S_DRAAI; t = klem(t);
  return { m, fase: t < D.lijn[0] ? 0 : t < D.strijk[0] ? 1 : t < D.strijk[1] ? 2 : 3, lijn: deel(t, ...D.lijn), u: deel(t, ...D.strijk) };
}
function sTeksten(inst) {
  const m = sModel(inst), S = stoot(1, 0, m.dp, m.dt), F = getal(Math.round(S.Fgem)), dt = tweeCijfers(m.dt), dp = tweeCijfers(m.dp);
  return [
    `De kracht loopt op tot een top van ${getal(Math.round(S.Fmax))} N en zakt weer. De botsing duurt ${dt} s. Het gekleurde vlak onder de bult is de stoot: ${dp} N s.`,
    'De stippellijn is de gemiddelde kracht. De top van de bult steekt erboven uit. In de hoeken onder de lijn is nog ruimte.',
    'De bult wordt platgestreken. Wat boven de lijn uitsteekt, vult de hoeken. De top zakt, maar het vlak blijft even groot.',
    `Nu is het een rechthoek met dezelfde oppervlakte. Zijn hoogte is de gemiddelde kracht: ${F} N. Reken na: ${F} × ${dt} = ${dp} N s.`
  ];
}
function sBeeld(t, inst) {
  const T = sToestand(t, inst), m = T.m, S = stoot(1, 0, m.dp, m.dt), tTik = m.dt / 2, fTik = rondeTik(S.Fmax);
  const A = assen(m.dt * 1.25, Math.ceil(S.Fmax * 1.02 / fTik) * fTik, tTik, fTik, decimalen(tTik));
  let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<path data-vlak="${oppervlakte(m, T.u).toFixed(4)}" d="${lijn(A, m, T.u)}Z" fill="${ZACHT}"/>`;
  if (T.fase >= 1 && T.u < 1) {
    /* de hoeken onder de lijn die nog leeg zijn, en de lijn van de gemiddelde kracht */
    s += `<rect data-hoeken x="${f1(A.X(0))}" y="${f1(A.Y(S.Fgem))}" width="${f1(A.X(m.dt) - A.X(0))}" height="${f1(A.Y(0) - A.Y(S.Fgem))}" fill="none" stroke="${GRIJS}" stroke-width="1.5" stroke-dasharray="3 4" opacity="${f1(T.lijn)}"/>`;
  }
  if (T.fase >= 1) s += `<line data-gemiddeld="${S.Fgem.toFixed(3)}" x1="${GX}" y1="${f1(A.Y(S.Fgem))}" x2="${f1(GX + (A.X(m.dt) + 6 - GX) * T.lijn)}" y2="${f1(A.Y(S.Fgem))}" stroke="${BLAUW}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  s += `<path d="${lijn(A, m, T.u)}" fill="none" stroke="${VAK}" stroke-width="3" stroke-linejoin="round"/>` + A.svg;
  /* getallen: de top zakt, de oppervlakte blijft */
  const xm = A.X(m.dt / 2);
  s += `<text x="${f1(xm)}" y="${f1(A.Y(top(m, T.u) * .45) + 5)}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${tweeCijfers(oppervlakte(m, T.u))} N s</text>`;
  s += `<text data-top="${top(m, T.u).toFixed(3)}" x="${f1(xm)}" y="${f1(A.Y(top(m, T.u)) - 9)}" font-size="14" text-anchor="middle" fill="${VAK}">${T.u >= 1 ? 'hoogte' : 'top'}: ${getal(Math.round(top(m, T.u)))} N</text>`;
  if (T.fase >= 1 && T.u < 1) s += `<text x="${f1(A.X(m.dt) + 11)}" y="${f1(A.Y(S.Fgem) + 5)}" font-size="14" fill="${BLAUW}" opacity="${f1(T.lijn)}">gemiddeld</text>`;
  return { svg: s + '</svg>', tekst: sTeksten(inst)[T.fase] };
}
export const STRIJK = { STANDAARD: S_STANDAARD, FASEN: 4, DRAAIBOEK: S_DRAAI, toestand: sToestand, teksten: sTeksten, beeld: sBeeld };

/* ---------------------------------------------------------------- REK ---------------------------------------------------------------- */
const R_STANDAARD = { dp: 600, tijden: [0.010, 0.020, 0.050, 0.10] }, START = .08, KLAAR = .05;
const rModel = inst => ({ ...R_STANDAARD, ...inst });
/** De remtijd op tijdstip t. Elk stilstaand beeld (t = 0, 1/3, 2/3, 1) heeft precies een van de gekozen tijden.
    De zin wisselt zodra de bult begint te veranderen: hij hoort bij de verandering die je ziet. */
function rToestand(t, inst) {
  const m = rModel(inst), n = m.tijden.length - 1; t = klem(t);
  const k = Math.min(n - 1, Math.floor(t * n + 1e-9)), u = deel(t, k / n + START, (k + 1) / n - KLAAR);
  const dt = m.tijden[k] + (m.tijden[k + 1] - m.tijden[k]) * u * u * (3 - 2 * u);
  return { m, dt, fase: k + (u > 0 ? 1 : 0), nu: { dp: m.dp, dt } };
}
function rTeksten(inst) {
  const m = rModel(inst), T = m.tijden, F = dt => getal(Math.round(m.dp / dt)), keer = i => getal(T[i] / T[0], Number.isInteger(T[i] / T[0]) ? 0 : 1), dp = getal(m.dp);
  return [
    `Hard remmen: in ${tweeCijfers(T[0])} s moet ${dp} kg m/s aan impuls weg. De gemiddelde kracht is ${F(T[0])} N. Het vlak onder de bult is de stoot: ${dp} N s.`,
    `De remtijd wordt ${keer(1)} keer zo lang: ${tweeCijfers(T[1])} s. De bult wordt breder. Het vlak moet even groot blijven, dus de bult wordt lager: gemiddeld ${F(T[1])} N.`,
    `Nog langer: ${tweeCijfers(T[2])} s. Dezelfde oppervlakte, nu ${keer(2)} keer zo breed en ${keer(2)} keer zo laag: gemiddeld ${F(T[2])} N.`,
    `Met ${tweeCijfers(T[3])} s is de remtijd ${keer(3)} keer zo lang als aan het begin. De gemiddelde kracht is ${keer(3)} keer zo klein: ${F(T[3])} N. De stoot is steeds ${dp} N s gebleven.`
  ];
}
function rBeeld(t, inst) {
  const T = rToestand(t, inst), m = T.m, eerste = { dp: m.dp, dt: m.tijden[0] }, tMax = m.tijden.at(-1), F0 = top(eerste), fTik = rondeTik(F0), tTik = rondeTik(tMax);
  const A = assen(tMax * 1.08, Math.ceil(F0 * 1.02 / fTik) * fTik, tTik, fTik, decimalen(tTik));
  const stil = m.tijden.some(x => Math.abs(x - T.dt) < 1e-12), Fgem = m.dp / T.dt;
  let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<path data-vlak="${oppervlakte(T.nu).toFixed(3)}" d="${lijn(A, T.nu, 0)}Z" fill="${ZACHT}"/>`;
  if (T.dt > m.tijden[0]) s += `<path data-eerst d="${lijn(A, eerste, 0)}" fill="none" stroke="${GRIJS}" stroke-width="1.8" stroke-dasharray="4 4"/>`;
  s += `<path data-bult="${T.dt.toFixed(5)}" d="${lijn(A, T.nu, 0)}" fill="none" stroke="${VAK}" stroke-width="3" stroke-linejoin="round"/>` + A.svg;
  /* de drie getallen: remtijd, gemiddelde kracht, oppervlakte */
  const regel = (y, naam, waarde, extra = '') => `<text x="352" y="${y}" font-size="15" text-anchor="end" fill="${INKT}">${naam}: <tspan font-weight="700" ${extra}>${waarde}</tspan></text>`;
  s += regel(44, 'remtijd', `${stil ? tweeCijfers(T.dt) : getal(T.dt, 3)} s`, `data-remtijd="${T.dt.toFixed(5)}"`);
  s += regel(66, 'gemiddelde kracht', `${getal(stil ? Math.round(Fgem) : rond3(Fgem))} N`, `data-kracht="${Fgem.toFixed(3)}"`);
  s += regel(88, 'oppervlakte', `${getal(Math.round(oppervlakte(T.nu)))} N s`);
  return { svg: s + '</svg>', tekst: rTeksten(inst)[T.fase] };
}
export const REK = { STANDAARD: R_STANDAARD, FASEN: 4, toestand: rToestand, teksten: rTeksten, beeld: rBeeld };

/** Registreren. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
function registreer(naam, def) { if (typeof window !== 'undefined' && window.UitlegHulp) window.UitlegHulp.animaties[naam] = def; }
export const strijkAnimatie = (naam, inst) => registreer(naam, { duur: 18000, fasen: 4, naam: 'Een (F,t)-grafiek met een bult. De bult wordt platgestreken tot een rechthoek met dezelfde oppervlakte. De hoogte van de rechthoek is de gemiddelde kracht.', teken: t => sBeeld(t, inst) });
export const rekAnimatie = (naam, inst) => registreer(naam, { duur: 18000, fasen: 4, naam: 'Een (F,t)-grafiek met een bult. De remtijd wordt steeds langer. De bult wordt breder en lager, de oppervlakte blijft gelijk.', teken: t => rBeeld(t, inst) });
