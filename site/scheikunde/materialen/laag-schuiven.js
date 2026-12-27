/* Een laag opschuiven — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Links een metaal, rechts een ionrooster. In allebei schuiven de bovenste lagen één plek op.
   In het metaal verandert er niets aan de binding. In het ionrooster komt plus boven plus en min boven min: het splijt.
   De deeltjes zien eruit als in het beeld van het lab zelf (`opbouw` in tekening.js).

   Gebruik, in uitleghulp.js van dit lab:
     import { schuifAnimatie } from './laag-schuiven.js';
     schuifAnimatie('laag-schuiven');
   Wat er boven elkaar staat wordt nergens ingevuld: het is geteld uit de plekken van de ionen.

   Geen DOM: `lading`, `overLijn`, `toestand`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/materialen-animaties.test.mjs */
const INKT = '#16233b', REST = '#94a3b8', ELEK = '#6d28d9', POS = '#fde68a', NEG = '#bfdbfe', STOOT = '#c2410c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
/* rijen en kolommen van elk rooster; de bovenste `boven` rijen schuiven */
export const STANDAARD = { rijen: 4, kolommen: 4, boven: 2 };
export const FASEN = 4;
const maak = inst => ({ ...STANDAARD, ...inst });

/** De lading van het ion in rij r, kolom k: plus en min wisselen af, als de velden van een dambord. */
export const lading = (r, k) => (r + k) % 2 === 0 ? 1 : -1;
/** Telt de paren aan weerszijden van de schuiflijn die recht boven elkaar staan, als de bovenste lagen `plekken` zijn opgeschoven.
    Staat er niets recht boven elkaar (halverwege een plek), dan is de telling leeg. */
export function overLijn(plekken, inst) {
  const m = maak(inst), uit = { ongelijk: 0, gelijk: 0 };
  for (let boven = 0; boven < m.kolommen; boven++) for (let onder = 0; onder < m.kolommen; onder++) {
    if (Math.abs(boven + plekken - onder) > 1e-6) continue;
    uit[lading(m.boven - 1, boven) === lading(m.boven, onder) ? 'gelijk' : 'ongelijk']++;
  }
  return uit;
}
export const DRAAIBOEK = { schuif: [.14, .46], splijt: [.78, .94], zin: [.12, .48, .76] };
/** Wat er op tijdstip t te zien is: hoe ver de lagen zijn opgeschoven (0 tot 1 plek) en hoe ver het kristal open is (0 tot 1). */
export function toestand(t, inst) {
  const schuif = glad(deel(t, ...DRAAIBOEK.schuif));
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, schuif, splijt: glad(deel(t, ...DRAAIBOEK.splijt)), lijn: overLijn(schuif, inst) };
}
/** De vier vaste zinnen, één per fase. De aantallen zijn geteld. */
export function teksten(inst) {
  const voor = overLijn(0, inst), na = overLijn(1, inst);
  return [
    `Links een metaal: atoomresten in een wolk van elektronen. Rechts een ionrooster: plus en min om en om, als een dambord. Langs de stippellijn staat ${voor.ongelijk} keer plus boven min.`,
    'Een kracht duwt de bovenste lagen één plek opzij. In het metaal schuiven de atoomresten door de wolk van elektronen.',
    `Metaal: er zitten nog steeds elektronen tussen de lagen. De binding is gebleven. Ionrooster: nu staat ${na.gelijk} keer gelijk boven gelijk. Plus boven plus, min boven min.`,
    'Gelijke ladingen stoten elkaar af. Het ionrooster splijt langs de lijn. Het metaal is alleen van vorm veranderd: het is gebogen, niet gebroken.'
  ];
}
/* De tekening: twee vakken. Elk rooster begint op (X[i], Y0), met STAP tussen de deeltjes. */
export const X = [36, 216], Y0 = 62, STAP = 30, OPEN = 16;
/** De plek van het deeltje in rij r, kolom k van vak i. */
export function plek(i, r, k, S, inst) {
  const m = maak(inst), boven = r < m.boven;
  return [X[i] + k * STAP + (boven ? S.schuif * STAP : 0), Y0 + r * STAP - (boven && i === 1 ? S.splijt * OPEN : 0)];
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), lijnY = Y0 + (m.boven - .5) * STAP;
  let s = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  ['metaal', 'ionrooster'].forEach((naam, i) => {
    s += `<text x="${X[i] + 60}" y="24" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${naam}</text>`;
    /* de schuiflijn */
    s += `<path d="M${X[i] - 28} ${lijnY}H${X[i] + 150}" stroke="${INKT}" stroke-width="1.2" stroke-dasharray="4 4" opacity=".6"/>`;
    /* de kracht op de bovenste lagen */
    if (S.fase >= 1 && S.schuif < 1) s += `<path data-kracht d="M${f1(X[i] - 30 + S.schuif * STAP)} ${Y0 + 15}h12m-5 -5l5 5l-5 5" fill="none" stroke="${INKT}" stroke-width="2.4"/>`;
    for (let r = 0; r < m.rijen; r++) for (let k = 0; k < m.kolommen; k++) {
      const [x, y] = plek(i, r, k, S, inst), q = i ? lading(r, k) : 1;
      s += `<circle data-${i ? 'ion' : 'rest'}="${q}" cx="${f1(x)}" cy="${f1(y)}" r="${i ? (q > 0 ? 8 : 12) : 10}" fill="${i ? (q > 0 ? POS : NEG) : REST}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x)}" y="${f1(y + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">${q > 0 ? '+' : '−'}</text>`;
    }
  });
  /* de elektronen van het metaal: ze blijven op hun plek tussen de atoomresten, ook tussen de twee lagen */
  for (let r = 0; r < m.rijen - 1; r++) for (let k = 0; k < m.kolommen; k++) {
    const x = X[0] + (k + .5) * STAP + (r < m.boven - 1 ? S.schuif * STAP : r === m.boven - 1 ? S.schuif * STAP / 2 : 0) + 3 * Math.sin(40 * t + r * 2 + k), y = Y0 + (r + .5) * STAP + 3 * Math.cos(33 * t + r + k * 2);
    s += `<circle data-elektron cx="${f1(x)}" cy="${f1(y)}" r="3.4" fill="${ELEK}"/>`;
  }
  /* het ionrooster: wat staat er boven elkaar langs de lijn? */
  if (S.schuif >= 1) for (let k = 0; k < m.kolommen - 1; k++) {
    const x = X[1] + (k + 1) * STAP, y = lijnY - S.splijt * OPEN / 2;
    s += `<path data-afstoting d="M${x} ${f1(y - 5 - S.splijt * 5)}v${f1(10 + S.splijt * 10)}m-4 -4l4 4l4 -4M${x - 4} ${f1(y - 1 - S.splijt * 5)}l4 -4l4 4" fill="none" stroke="${STOOT}" stroke-width="2.2"/>`;
  }
  const y = Y0 + m.rijen * STAP + 6, tel = S.schuif <= 0 ? `plus boven min: ${S.lijn.ongelijk}` : S.schuif >= 1 ? `gelijk boven gelijk: ${S.lijn.gelijk}` : '';
  s += `<text data-oordeel x="${X[0] + 60}" y="${y + 14}" font-size="14" text-anchor="middle" fill="${INKT}">${S.schuif >= 1 ? 'elektronen ertussen: blijft heel' : 'elektronen ertussen'}</text>`;
  s += `<text data-telling x="${X[1] + 60}" y="${y + 14}" font-size="14" text-anchor="middle" fill="${INKT}">${tel}</text>`;
  if (S.splijt >= 1) s += `<text x="${X[1] + 60}" y="${y + 36}" font-size="15" font-weight="700" text-anchor="middle" fill="${STOOT}">splijt</text><text x="${X[0] + 60}" y="${y + 36}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">buigt</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function schuifAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 18000, fasen: FASEN, naam: 'Links een metaal, rechts een ionrooster. In allebei schuiven de bovenste lagen één plek op. Het metaal blijft heel, het ionrooster splijt.', teken: t => beeld(t, inst) };
}
