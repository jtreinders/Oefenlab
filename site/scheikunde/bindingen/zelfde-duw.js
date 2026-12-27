/* Dezelfde duw — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Twee roosters onder elkaar: een metaal (alleen positieve atoomresten, met vrije elektronen ertussen) en een zout als schaakbord
   (wit is +, zwart is −). De bovenste helft van allebei schuift één plek opzij. Bij het metaal verandert er niets, bij het zout
   ligt langs de naad gelijk tegen gelijk en springt het kristal uit elkaar.

   Gebruik, in uitleghulp.js van dit lab:
     import { duwAnimatie } from './zelfde-duw.js';
     duwAnimatie('zelfde-duw');
   De ladingen langs de naad worden nergens ingevuld: ze volgen uit `lading(soort, rij, kolom)` en de verschuiving.
   Geen DOM. Getest met: node --test bronnen/tests/bindingen-animaties.test.mjs */
const INKT = '#16233b', BRUIN = '#8a5a00', REST = '#a9cbe8';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));   // de beweging naar beeld k: van 0 naar 1

/** Het rooster: 6 bij 4 plekken. De naad ligt onder rij 1: de rijen 0 en 1 schuiven. */
export const ROOSTER = { kolommen: 6, rijen: 4, boven: 2 };
/** De lading op een plek. Metaal: overal een positieve atoomrest. Zout: om en om, zoals een schaakbord. */
export const lading = (soort, rij, kolom) => soort === 'metaal' ? 1 : (rij + kolom) % 2 ? -1 : 1;
/** De paren langs de naad als de bovenste helft `schuif` plekken naar rechts ligt: wat ligt er boven, wat eronder. */
export function naad(soort, schuif) {
  const paren = [];
  for (let k = 0; k < ROOSTER.kolommen; k++) {
    const kb = k - schuif; if (kb < 0 || kb >= ROOSTER.kolommen) continue;
    const boven = lading(soort, ROOSTER.boven - 1, kb), onder = lading(soort, ROOSTER.boven, k);
    paren.push({ kolom: k, boven, onder, gelijk: boven === onder });
  }
  return paren;
}
/** Telt de ladingen na. Metaal: per atoomrest één vrij elektron. Allebei zijn in totaal neutraal. */
export function telling(soort) {
  let plus = 0, min = 0;
  for (let r = 0; r < ROOSTER.rijen; r++) for (let k = 0; k < ROOSTER.kolommen; k++) lading(soort, r, k) > 0 ? plus++ : min++;
  const elektronen = soort === 'metaal' ? plus : 0;
  return { plus, min, elektronen, netto: plus - min - elektronen };
}
/** Wat er op tijdstip t te zien is. schuif: 0 → 1 plek · merk: de naad wordt aangewezen · los: het zout springt uit elkaar. */
export function toestand(t) { return { fase: faseVan(t), schuif: naar(t, 1), merk: naar(t, 2), los: naar(t, 3) }; }
/** De vier vaste zinnen, één per fase. */
export function teksten() {
  const gelijk = naad('zout', 1).filter(p => p.gelijk).length;
  return [
    'Twee roosters. Boven een metaal: alleen positieve atoomresten, met vrije elektronen ertussen. Onder een zout als schaakbord: wit is +, zwart is −.',
    'Allebei krijgen dezelfde duw. De bovenste helft schuift één plek opzij.',
    `Kijk langs de naad. Bij het metaal liggen er weer elektronen tussen: er is niets veranderd. Bij het zout ligt nu ${gelijk} keer gelijk tegen gelijk.`,
    'Gelijke ladingen stoten elkaar af. Het zout springt uit elkaar: het is bros. Het metaal blijft heel. Het heeft alleen een andere vorm.'
  ];
}

const X0 = 62, P = 30, YM = 30, YZ = 204;
const pijl = (x1, y1, x2, y2, kleur, dik = 3) => { const h = Math.atan2(y2 - y1, x2 - x1), k = 7; return `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}M${f1(x2 - k * Math.cos(h - .5))} ${f1(y2 - k * Math.sin(h - .5))}L${f1(x2)} ${f1(y2)}L${f1(x2 - k * Math.cos(h + .5))} ${f1(y2 - k * Math.sin(h + .5))}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"/>`; };
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), R = ROOSTER, dx = P * S.schuif, los = 14 * S.los;
  let s = `<svg viewBox="0 0 360 344" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="12" y="20" font-size="16" font-weight="700" fill="${INKT}">metaal</text><circle cx="232" cy="15" r="3.6" fill="${INKT}"/><text x="241" y="20" font-size="14" fill="${INKT}">= vrij elektron</text>`;
  s += `<text x="12" y="${YZ - 10}" font-size="16" font-weight="700" fill="${INKT}">zout</text>`;
  /* metaal: atoomresten */
  for (let r = 0; r < R.rijen; r++) for (let k = 0; k < R.kolommen; k++) {
    const x = X0 + P / 2 + P * k + (r < R.boven ? dx : 0), y = YM + P / 2 + P * r;
    s += `<g data-rest="1"><circle cx="${f1(x)}" cy="${y}" r="11" fill="${REST}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x)}" y="${y + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">+</text></g>`;
  }
  /* metaal: per atoomrest één vrij elektron, rechtsonder ervan. Alleen de elektronen ín de bovenste helft schuiven mee; die in de naad blijven ertussen liggen. */
  let i = 0;
  for (let r = 0; r < R.rijen; r++) for (let k = 0; k < R.kolommen; k++, i++) {
    const mee = r < R.boven - 1, innaad = r === R.boven - 1;
    const x = X0 + P + P * k + (mee ? dx : 0) + 2.2 * Math.sin(2 * Math.PI * (7 * t + i * .37)), y = YM + P + P * r + 2.2 * Math.cos(2 * Math.PI * (5 * t + i * .61));
    if (innaad && S.merk) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="7.5" fill="none" stroke="${BRUIN}" stroke-width="2" opacity="${f1(S.merk)}"/>`;
    s += `<circle data-elektron cx="${f1(x)}" cy="${f1(y)}" r="3.6" fill="${INKT}"/>`;
  }
  /* zout: het schaakbord. De helften gaan in het laatste beeld uit elkaar. */
  for (let r = 0; r < R.rijen; r++) for (let k = 0; k < R.kolommen; k++) {
    const q = lading('zout', r, k), bovenhelft = r < R.boven, x = X0 + P * k + (bovenhelft ? dx : 0), y = YZ + P * r + (bovenhelft ? -los : los);
    s += `<g data-ion="${q}"><rect x="${f1(x)}" y="${f1(y)}" width="${P}" height="${P}" fill="${q > 0 ? '#fff' : INKT}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x + P / 2)}" y="${f1(y + P / 2 + 6)}" font-size="17" font-weight="700" text-anchor="middle" fill="${q > 0 ? INKT : '#fff'}">${q > 0 ? '+' : '−'}</text></g>`;
  }
  /* de naad van het zout: om elk paar gelijke ladingen een ring; in het laatste beeld duwen pijlen de helften uit elkaar */
  if (S.merk) for (const p of naad('zout', 1)) if (p.gelijk) {
    const x = X0 + P * p.kolom + P / 2, y = YZ + P * R.boven;
    s += `<g data-afstoting><g opacity="${f1(S.merk * (1 - S.los))}"><ellipse cx="${x}" cy="${y}" rx="12" ry="${f1(27 + los)}" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="${x}" cy="${y}" rx="12" ry="${f1(27 + los)}" fill="none" stroke="${BRUIN}" stroke-width="2.6"/></g>${S.los > .5 ? pijl(x, y - 1, x, y - los + 2, BRUIN, 2.6) + pijl(x, y + 1, x, y + los - 2, BRUIN, 2.6) : ''}</g>`;
  }
  /* de duw: een pijl tegen de bovenste helft van elk rooster */
  if (S.fase >= 1) for (const y0 of [YM, YZ - los]) s += `<g data-duw>${pijl(18 + dx * .4, y0 + P, 50 + dx * .4, y0 + P, BRUIN, 4)}</g>`;
  if (S.fase >= 1) s += `<text x="12" y="${YM + P + 26}" font-size="14" fill="${BRUIN}">duw</text><text x="12" y="${f1(YZ - los + P + 26)}" font-size="14" fill="${BRUIN}">duw</text>`;
  /* oordeel rechts van elk rooster */
  if (S.fase >= 2) s += `<text x="352" y="${YM + P * R.boven + 5}" font-size="14" font-weight="700" text-anchor="end" fill="${INKT}">zelfde</text><text x="352" y="${YM + P * R.boven + 22}" font-size="14" font-weight="700" text-anchor="end" fill="${INKT}">als eerst</text>`;
  if (S.fase >= 3) s += `<text x="352" y="${YZ + P * R.boven + 5}" font-size="14" font-weight="700" text-anchor="end" fill="${INKT}">breekt</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function duwAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'Een metaalrooster en een zoutrooster krijgen dezelfde duw. Het metaal blijft heel, het zout springt uit elkaar.', teken: t => beeld(t) };
}
