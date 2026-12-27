/* De energiebalk — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een balk van 100 J gaat door een keten van twee stappen. Bij elke stap wordt een deel van wat er nog over is warmte.

   Gebruik, in uitleghulp.js van dit lab:
     import { balkAnimatie } from './energiebalk.js';
     balkAnimatie('energiebalk');
   Een variant is een instelling: balkAnimatie('andere-keten', { start: 200, rendement: [0.8, 0.5] });
   De energie wordt nergens ingevuld: ze volgt uit *wat er over is × rendement*.

   Geen DOM: `keten`, `toestand`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/energiebalk.test.mjs */
const INKT = '#16233b', NUTTIG = '#6d28d9', WARM = '#f6b48f', RAND = '#a33a08';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const STANDAARD = { start: 100, rendement: [.9, .3] };
export const FASEN = 4;
const maak = inst => ({ ...STANDAARD, ...inst });
const schoon = x => +x.toFixed(9);

/** Rekenmodel: per stap wat erin gaat, wat nuttig blijft en wat warmte wordt. Elke stap werkt met wat de vorige overliet. */
export function keten(inst) {
  const m = maak(inst); let over = m.start;
  const stappen = m.rendement.map(r => { const erin = over, nuttig = schoon(erin * r); over = nuttig; return { rendement: r, erin, nuttig, warmte: schoon(erin - nuttig) }; });
  return { start: m.start, stappen, nuttig: over, warmte: schoon(m.start - over), totaal: schoon(over / m.start) };
}
/* Draaiboek: per stap zakt eerst de balk, dan wordt een deel warmte; aan het eind schuift alle warmte bij elkaar. */
export const DRAAIBOEK = { zak: [[.06, .16], [.4, .49]], deel: [[.18, .3], [.5, .6]], samen: [.78, .92], zin: [.3, .6, .76] };
/** Wat er op tijdstip t te zien is. */
export function toestand(t) {
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, zak: DRAAIBOEK.zak.map(([a, b]) => glad(deel(t, a, b))), deel: DRAAIBOEK.deel.map(([a, b]) => glad(deel(t, a, b))), samen: glad(deel(t, ...DRAAIBOEK.samen)) };
}
export const joule = x => `${String(schoon(x)).replace('.', ',')} J`;
export const procent = x => `${String(+(100 * x).toFixed(1)).replace('.', ',')}%`;
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const K = keten(inst), [a, b] = K.stappen;
  return [
    `Er gaat ${joule(K.start)} de keten in. Dan komt stap 1, met een rendement van ${procent(a.rendement)}.`,
    `Na stap 1 is er ${joule(a.nuttig)} over. De andere ${joule(a.warmte)} is warmte geworden. Dan komt stap 2, met een rendement van ${procent(b.rendement)}.`,
    `Stap 2 krijgt ${joule(b.erin)}, geen ${joule(K.start)}. Daarvan is ${procent(b.rendement)} nuttig: ${joule(b.nuttig)}. Er wordt ${joule(b.warmte)} warmte.`,
    `Tel alles op: ${joule(K.nuttig)} nuttig en ${joule(K.warmte)} warmte. Samen is dat nog steeds ${joule(K.start)}. Het rendement van de hele keten is ${procent(K.totaal)}.`
  ];
}

const X0 = 24, B = 312, H = 30, RIJ = [44, 118, 192];
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const K = keten(inst), S = toestand(t), px = j => B * j / K.start;
  let s = `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  const blok = (soort, x, y, j, waarde = j) => j <= 0 ? '' : `<rect data-${soort}="${waarde}" x="${f1(x)}" y="${f1(y)}" width="${f1(px(j))}" height="${H}" fill="${soort === 'nuttig' ? NUTTIG : WARM}" stroke="${soort === 'nuttig' ? INKT : RAND}" stroke-width="1.6"${soort === 'nuttig' ? '' : ' stroke-dasharray="4 3"'}/>`;
  const getal = (x, y, j, kleur, anker = 'middle') => `<text data-getal="${j}" x="${f1(x)}" y="${y}" font-size="19" font-weight="700" text-anchor="${anker}" fill="${kleur}">${joule(j)}</text>`;
  /* rij 0: het begin */
  s += `<text x="${X0}" y="${RIJ[0] - 10}" font-size="14" fill="${INKT}">begin</text>` + getal(X0 + B / 2, RIJ[0] - 9, K.start, INKT) + blok('nuttig', X0, RIJ[0], K.start);
  let namen = '';
  K.stappen.forEach((st, i) => {
    const y = RIJ[i + 1], u = S.zak[i], d = S.deel[i];
    namen += `<text x="${X0}" y="${y - 10}" font-size="14" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">stap ${i + 1}: ${procent(st.rendement)}</text>`;
    /* de plek van de hele balk blijft zichtbaar als stippellijn */
    s += `<rect x="${X0}" y="${y}" width="${B}" height="${H}" fill="none" stroke="${INKT}" stroke-opacity=".45" stroke-dasharray="2 4"/>`;
    if (!u) return;
    const yy = RIJ[i] + (y - RIJ[i]) * u, laatste = i === K.stappen.length - 1;
    if (!d) { s += blok('nuttig', X0, yy, st.erin); return; }
    /* het deel dat warmte wordt, verkleurt van rechts naar links */
    const warm = st.warmte * d; s += blok('nuttig', X0, y, st.erin - warm) + blok('warmte', X0 + px(st.erin - warm), y, warm, st.warmte);
    if (d >= 1) {
      const eerder = K.start - st.erin;
      if (laatste && S.samen > 0) { const vanY = RIJ[i]; s += blok('warmte', X0 + px(st.erin), vanY + (y - vanY) * S.samen, eerder); }
      const klaar = laatste && S.samen >= 1, w = klaar ? K.warmte : st.warmte;
      s += getal(X0 + px(st.nuttig) / 2 + (i ? 78 : 40), y - 9, st.nuttig, NUTTIG) + (laatste && S.samen > 0 && !klaar ? '' : getal(X0 + B, y - 9, w, RAND, 'end'));
    }
  });
  s += namen + `<rect x="${X0}" y="236" width="14" height="12" fill="${NUTTIG}" stroke="${INKT}"/><text x="${X0 + 20}" y="247" font-size="14" fill="${INKT}">nuttige energie</text><rect x="190" y="236" width="14" height="12" fill="${WARM}" stroke="${RAND}" stroke-dasharray="4 3"/><text x="210" y="247" font-size="14" fill="${INKT}">warmte</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function balkAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  if (maak(inst).rendement.length !== 2) throw new Error('energiebalk: de keten heeft precies twee stappen');
  window.UitlegHulp.animaties[naam] = { duur: 18000, fasen: FASEN, naam: 'Een balk energie gaat door twee stappen. Bij elke stap wordt een deel van wat er over is warmte. Alles samen blijft gelijk.', teken: t => beeld(t, inst) };
}
