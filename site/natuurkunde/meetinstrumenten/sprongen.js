/* Sprongen op een schaal — animatie voor de hulpknoppen in Uitleg.
   Meetinstrumenten, stap Tel de stukjes. Een stuk schaal van 60 tot 80 met 4 stukjes. Een stip springt van streepje naar
   streepje en telt de SPRONGEN (de ruimtes), niet de streepjes. Geen DOM; getest in bronnen/tests/uitleghulp-nask-start.test.mjs.
     sprongAnimatie('sprongen', { van: 60, tot: 80, stukjes: 4 }); */
const INKT = '#16233b', VAK = '#c2410c', ZACHT = '#fdeee6', GRIJS = '#5b6578';
const B = 360, H = 170, X1 = 40, X2 = 320, Y = 118;
export const FASEN = n => n + 2;                    // begin, elke sprong, en het antwoord
export const x = (i, n) => X1 + (X2 - X1) * i / n;
/** Stand op tijd t (0–1): hoeveel sprongen klaar zijn en hoe ver de volgende is. */
export function stand(t, n) { const s = Math.max(0, Math.min(1, t)) * (n + 1), klaar = Math.min(n, Math.floor(s + 1e-9)); return { klaar, deel: klaar < n ? Math.max(0, s - klaar) : 0, eind: s >= n + 1 - 1e-9 }; }
export function teken(t, { van, tot, stukjes: n }) {
  const { klaar, deel, eind } = stand(t, n), stap = (tot - van) / n, d = deel * deel * (3 - 2 * deel), br = (X2 - X1) / n;
  const px = x(klaar, n) + br * d, py = Y - 28 - 34 * 4 * d * (1 - d);
  let s = `<svg viewBox="0 0 ${B} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700">`;
  for (let i = 0; i < klaar; i++) s += `<rect x="${x(i, n) + 2}" y="${Y - 20}" width="${br - 4}" height="20" fill="${ZACHT}"/><path d="M${x(i, n)} ${Y - 28} Q${x(i, n) + br / 2} ${Y - 96} ${x(i + 1, n)} ${Y - 28}" fill="none" stroke="${VAK}" stroke-width="2.5"/><text x="${x(i, n) + br / 2}" y="${Y - 70}" text-anchor="middle" font-size="19" fill="${VAK}">${i + 1}</text>`;
  s += `<line x1="${X1}" y1="${Y}" x2="${X2}" y2="${Y}" stroke="${INKT}" stroke-width="3"/>`;
  for (let i = 0; i <= n; i++) { const rand = i === 0 || i === n; s += `<line x1="${x(i, n)}" y1="${Y}" x2="${x(i, n)}" y2="${Y - (rand ? 24 : 15)}" stroke="${INKT}" stroke-width="${rand ? 3.5 : 2.5}"/>`; if (rand || eind) s += `<text x="${x(i, n)}" y="${Y + 26}" text-anchor="middle" font-size="${rand ? 19 : 16}" fill="${rand ? INKT : GRIJS}">${String(van + i * stap).replace('.', ',')}</text>`; }
  if (!eind) s += `<circle cx="${px}" cy="${py}" r="8" fill="${VAK}" stroke="${INKT}" stroke-width="1.5"/>`;
  const tekst = eind ? `${n} sprongen, dus ${n} stukjes. ${tot - van} : ${n} = ${String(stap).replace('.', ',')}. Elk streepje is ${String(stap).replace('.', ',')} verder.`
    : klaar === 0 ? `Begin op ${van}. Dat streepje tel je niet.` : klaar === n ? `${n} sprongen. Je bent bij ${tot}.` : `${klaar} ${klaar === 1 ? 'sprong' : 'sprongen'}.`;
  return { svg: s + '</svg>', tekst };
}
export function sprongAnimatie(naam, inst) { window.UitlegHulp.animaties[naam] = { duur: 8000, fasen: FASEN(inst.stukjes), naam: `Een stip springt over de schaal van ${inst.van} naar ${inst.tot} en telt de sprongen`, teken: t => teken(t, inst) }; }
