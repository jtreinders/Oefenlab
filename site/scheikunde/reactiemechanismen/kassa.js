/* De rij bij de kassa — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   De vergelijking uit de hulptekst: pakken gaat snel, betalen gaat langzaam. Meer mensen die pakken maken de rij langer, maar er
   komen er niet meer per minuut buiten. Alleen een snellere kassa helpt: de kassa is de snelheidsbepalende stap.

   Gebruik, in uitleghulp.js van dit lab:
     import { kassaAnimatie } from './kassa.js';
     kassaAnimatie('kassa');
   Hoeveel klanten er per minuut buiten komen, wordt nergens ingevuld: het is het kleinste van (wat er gepakt wordt) en (wat de
   kassa aankan). Zelfde opzet als de poortjes van Substitutie en eliminatie in Hoger onderwijs en de kassa's van Enzymen.
   Geen DOM. Getest met: node --test bronnen/tests/reactiemechanismen-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', BRUIN = '#8a5a00', KLANT = '#f3d27a', PAKKER = '#8cc4ec', BALIE = '#d6d9df';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));
/** perPakker: klanten per minuut die één pakker aflevert · beelden: per beeld het aantal pakkers en het tempo van de kassa (klanten per minuut). */
export const STANDAARD = { perPakker: 6, beelden: [{ pakkers: 2, kassa: 4 }, { pakkers: 6, kassa: 4 }, { pakkers: 2, kassa: 8 }] };
const maak = inst => ({ ...STANDAARD, ...inst });
/** Het model: wat er per minuut gepakt wordt, wat er buiten komt (de traagste stap bepaalt het) en hoe snel de rij groeit. */
export function winkel({ pakkers, kassa }, perPakker = STANDAARD.perPakker) { const gepakt = pakkers * perPakker, buiten = Math.min(gepakt, kassa); return { gepakt, buiten, rijGroei: gepakt - buiten, traagste: kassa <= gepakt ? 'kassa' : 'pakken' }; }
/** Hoeveel mensen er in de rij getekend worden: één per vier die er per minuut bij komen, plus degene die aan de beurt is (hoogstens acht). */
export const getekendeRij = w => Math.min(8, 1 + Math.round(w.rijGroei / 4));
/** Wat er op tijdstip t te zien is: het beeld waar we zijn (nu) en waar we vandaan komen (was), en hoe ver de overgang is. */
export function toestand(t, inst) {
  const m = maak(inst), fase = faseVan(t), i = Math.max(0, fase - 1), nu = m.beelden[i], was = m.beelden[Math.max(0, i - 1)], u = fase >= 2 ? naar(t, fase) : 1;
  const a = winkel(was, m.perPakker), b = winkel(nu, m.perPakker), mix = k => a[k] + (b[k] - a[k]) * u;
  return { fase, u, nu, was, ...b, staafGepakt: mix('gepakt'), staafBuiten: mix('buiten'), rij: Math.round(getekendeRij(a) + (getekendeRij(b) - getekendeRij(a)) * u), cijfers: naar(t, 1) };
}
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = maak(inst), B = m.beelden, W = B.map(b => winkel(b, m.perPakker));
  if (W.some(w => w.traagste !== 'kassa') || W[1].buiten !== W[0].buiten || !(W[2].buiten > W[0].buiten) || !(getekendeRij(W[1]) > getekendeRij(W[0]))) throw new Error('kassa: de zinnen passen niet bij deze getallen');
  return [
    'Een winkel. Pakken gaat snel, betalen gaat langzaam.',
    `Er pakken ${B[0].pakkers} mensen. De kassa helpt ${B[0].kassa} klanten per minuut. Er komen dus ${W[0].buiten} klanten per minuut buiten. De rest staat in de rij.`,
    `Nu pakken er ${B[1].pakkers} mensen. De rij wordt langer. Maar er komen nog steeds ${W[1].buiten} klanten per minuut buiten: extra mensen die pakken helpen niet.`,
    `Weer ${B[2].pakkers} mensen die pakken, maar een snellere kassa: ${B[2].kassa} per minuut. Nu komen er ${W[2].buiten} klanten per minuut buiten. De kassa is de snelheidsbepalende stap.`
  ];
}

const YV = 118;
const mens = (x, y, kleur, soort, zicht = 1) => `<g data-${soort} transform="translate(${f1(x)} ${f1(y)})"${zicht < 1 ? ` opacity="${f1(zicht)}"` : ''}><circle cy="-12" r="6.5" fill="${kleur}" stroke="${INKT}" stroke-width="1.5"/><path d="M-8 12v-8q0 -8 8 -8t8 8v8z" fill="${kleur}" stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round"/></g>`;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), max = Math.max(...m.beelden.map(b => winkel(b, m.perPakker).gepakt));
  let s = `<svg viewBox="0 0 360 254" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* het schap met de mensen die pakken */
  s += `<rect x="8" y="${YV - 52}" width="22" height="92" fill="#fff" stroke="${INKT}" stroke-width="1.8"/>` + [0, 1, 2, 3].map(i => `<line x1="8" y1="${YV - 30 + 23 * i}" x2="30" y2="${YV - 30 + 23 * i}" stroke="${INKT}" stroke-width="1.5"/>`).join('');
  s += `<text x="8" y="22" font-size="16" font-weight="700" fill="${INKT}">pakken</text><text x="8" y="40" font-size="14" fill="${INKT}">snel</text>`;
  const n = Math.max(S.nu.pakkers, S.was.pakkers);
  for (let i = 0; i < n; i++) { const erbij = i >= S.was.pakkers, eraf = i >= S.nu.pakkers, zicht = erbij ? S.u : eraf ? 1 - S.u : 1; if (zicht > 0) s += mens(48 + 22 * (i % 2), YV - 34 + 32 * Math.floor(i / 2), PAKKER, 'pakker', zicht); }
  /* de rij voor de kassa: de voorste staat bij de balie */
  for (let i = 0; i < S.rij; i++) s += mens(246 - 19 * i, YV + 2, KLANT, 'rij');
  /* de kassa */
  s += `<rect x="260" y="${YV - 16}" width="34" height="34" rx="4" fill="${BALIE}" stroke="${INKT}" stroke-width="1.8"/><text x="277" y="22" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">betalen</text><text x="277" y="40" font-size="14" text-anchor="middle" fill="${INKT}">langzaam</text>`;
  s += `<path d="M277 48v${YV - 70}m-5 -7l5 7l5 -7" fill="none" stroke="${INKT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* wie betaald heeft, loopt naar buiten: hoe sneller de kassa, hoe meer er lopen */
  const lopers = Math.max(1, Math.round(S.buiten / 4));
  if (S.fase >= 1) for (let i = 0; i < lopers; i++) { const f = ((t * 14 * S.buiten / 4 + i) / lopers) % 1; s += mens(300 + 52 * f, YV + 2, KLANT, 'buiten', Math.min(1, 4 * f, 4 * (1 - f))); }
  s += `<path d="M300 ${YV + 26}h46m-7 -5l7 5l-7 5" fill="none" stroke="${INKT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* twee staven: wat er per minuut gepakt wordt en wat er per minuut buiten komt */
  if (S.fase >= 1) {
    const X0 = 96, px = 150 / max, veranderd = (k) => S.fase >= 2 && S.nu[k] !== m.beelden[0][k];
    const staaf = (y, waarde, getal, label, naam, kleur) => `<text x="8" y="${y + 15}" font-size="15" fill="${INKT}">${label}</text><rect data-staaf="${naam}" x="${X0}" y="${y}" width="${f1(waarde * px)}" height="20" fill="${kleur}" stroke="${INKT}" stroke-width="1.5"/><text x="${f1(X0 + waarde * px + 7)}" y="${y + 16}" font-size="16" font-weight="700" fill="${INKT}"><tspan data-getal="${naam}">${getal}</tspan> per min</text>`;
    s += `<g opacity="${f1(S.cijfers)}">${staaf(190, S.staafGepakt, S.gepakt, 'gepakt', 'gepakt', PAKKER)}${staaf(220, S.staafBuiten, S.buiten, 'buiten', 'buiten', KLANT)}`;
    s += `<text data-pakkers="${S.nu.pakkers}" x="84" y="${YV - 40}" font-size="14" font-weight="700" fill="${veranderd('pakkers') ? BRUIN : INKT}">${S.nu.pakkers} pakken</text>`;
    s += `<text data-kassa="${S.nu.kassa}" x="277" y="${YV + 46}" font-size="14" font-weight="700" text-anchor="middle" fill="${veranderd('kassa') ? BRUIN : INKT}">${S.nu.kassa} per min</text></g>`;
  }
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function kassaAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'Een winkel met mensen die pakken en één kassa. Meer pakkers maken de rij langer, maar alleen een snellere kassa laat meer klanten per minuut buiten komen.', teken: t => beeld(t, inst) };
}
