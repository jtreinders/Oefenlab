/* Stap voor stap minder — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Volg 100 kg door twee stappen. Elke stap houdt een vast deel over van wat de vorige stap overliet. De balk van stap 2 begint
   daarom bij de 50 kg van stap 1, niet bij de 100 kg van het begin.

   Gebruik, in uitleghulp.js van dit lab:
     import { stapAnimatie } from './stap-voor-stap.js';
     stapAnimatie('stap-voor-stap');
   Een variant is een instelling: stapAnimatie('andere-route', { start: 200, rendement: [.8, .5] });
   De massa's worden nergens ingevuld: ze volgen uit *wat er over is × rendement*.
   Zelfde opzet als de energiebalk van Elektrochemie (#2478), maar met massa en verlies in plaats van energie en warmte.
   Geen DOM. Getest met: node --test bronnen/tests/industriele-chemie-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', WEG = '#8a5a00';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));
export const STANDAARD = { start: 100, rendement: [.5, .5] };
const maak = inst => ({ ...STANDAARD, ...inst });
const schoon = x => +x.toFixed(9), komma = x => String(schoon(x)).replace('.', ',');
export const kg = x => `${komma(x)} kg`, procent = x => `${komma(100 * x)}%`, factor = x => x.toFixed(2).replace('.', ',');
/** Rekenmodel: per stap wat erin gaat, wat er over is en wat er verloren gaat. Elke stap werkt met wat de vorige overliet. */
export function route(inst) {
  const m = maak(inst); let over = m.start;
  const stappen = m.rendement.map(r => { const erin = over; over = schoon(erin * r); return { rendement: r, erin, over, weg: schoon(erin - over) }; });
  return { start: m.start, stappen, over, totaal: schoon(over / m.start), gemiddeld: schoon(m.rendement.reduce((a, b) => a + b) / m.rendement.length) };
}
/** Wat er op tijdstip t te zien is: per stap hoe ver de balk is gezakt en gesplitst, en of de som er staat. */
export function toestand(t) { return { fase: faseVan(t), stap: [naar(t, 1), naar(t, 2)], som: naar(t, 3) }; }
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const R = route(inst), [a, b] = R.stappen;
  if (R.stappen.length !== 2) throw new Error('stap-voor-stap: er passen precies twee stappen in de tekening');
  return [
    `Er gaat ${kg(R.start)} de fabriek in. Er zijn twee stappen: de eerste met een rendement van ${procent(a.rendement)}, de tweede met ${procent(b.rendement)}.`,
    `Na stap 1 is er ${kg(a.over)} over. De andere ${kg(a.weg)} ben je kwijt.`,
    `Stap 2 werkt met die ${kg(b.erin)}, niet met de ${kg(R.start)} van het begin. Daarvan blijft ${procent(b.rendement)} over: ${kg(b.over)}.`,
    `Van de ${kg(R.start)} is ${kg(R.over)} over: ${procent(R.totaal)}. Je vermenigvuldigt dus: ${factor(a.rendement)} × ${factor(b.rendement)} = ${factor(R.totaal)}. De uitkomst is lager dan elke stap apart.`
  ];
}

const X0 = 24, B = 312, H = 30, RIJ = [46, 120, 194];
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const R = route(inst), S = toestand(t), px = x => B * x / R.start;
  let s = `<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  const over = (x, y, massa) => `<rect data-over="${massa}" x="${f1(x)}" y="${f1(y)}" width="${f1(px(massa))}" height="${H}" fill="${VAK}" stroke="${INKT}" stroke-width="1.6"/>`;
  const weg = (x, y, massa, u) => `<rect data-weg="${massa}" x="${f1(x)}" y="${f1(y)}" width="${f1(px(massa))}" height="${H}" fill="#fff" stroke="${WEG}" stroke-width="1.8" stroke-dasharray="5 4" opacity="${f1(u)}"/>`;
  const getal = (x, y, massa, kleur) => `<text data-getal="${massa}" x="${f1(x)}" y="${f1(y)}" font-size="18" font-weight="700" text-anchor="middle" fill="${kleur}">${kg(massa)}</text>`;
  s += `<text x="${X0}" y="${RIJ[0] - 10}" font-size="15" fill="${INKT}">begin</text>`;
  let balken = over(X0, RIJ[0], R.start), cijfers = getal(X0 + B / 2, RIJ[0] + 21, R.start, '#fff');
  R.stappen.forEach((st, i) => {
    const y = RIJ[i + 1], u = S.stap[i], zak = glad(deel(u, 0, .5)), split = glad(deel(u, .5, 1));
    s += `<text x="${X0}" y="${y - 10}" font-size="15" fill="${INKT}">na stap ${i + 1} (${procent(st.rendement)})</text><rect x="${X0}" y="${y}" width="${B}" height="${H}" fill="none" stroke="${INKT}" stroke-opacity=".4" stroke-dasharray="2 4"/>`;
    if (!u) return;
    const yy = RIJ[i] + (y - RIJ[i]) * zak;
    /* de balk van de vorige rij zakt naar deze rij; daarna wordt het deel dat verloren gaat een leeg vak */
    if (split < 1) balken += over(X0, yy, st.erin).replace('data-over', 'data-onderweg');
    if (split > 0) { balken += over(X0, yy, st.over) + weg(X0 + px(st.over), yy, st.weg, split); }
    if (split >= 1) cijfers += getal(X0 + px(st.over) / 2, y + 21, st.over, '#fff') + `<text x="${f1(X0 + px(st.over) + px(st.weg) / 2)}" y="${y + 20}" font-size="15" text-anchor="middle" fill="${WEG}">${kg(st.weg)} kwijt</text>`;
  });
  s += balken + cijfers;
  if (S.som > 0) s += `<text data-som x="180" y="252" font-size="17" text-anchor="middle" fill="${INKT}" opacity="${f1(S.som)}">${factor(R.stappen[0].rendement)} × ${factor(R.stappen[1].rendement)} = <tspan font-weight="700">${factor(R.totaal)}</tspan> → ${procent(R.totaal)}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function stapAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 22000, fasen: FASEN, naam: 'Een balk van 100 kg gaat door twee stappen. Elke stap houdt een deel over van wat de vorige stap overliet.', teken: t => beeld(t, inst) };
}
