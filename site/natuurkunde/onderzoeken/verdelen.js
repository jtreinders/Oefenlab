/* Eerlijk verdelen — animatie voor de hulpknoppen in Uitleg.
   Onderzoeken, stap Reken het gemiddelde uit. Drie stapels blokjes (7, 3 en 5). Blokjes verhuizen één voor één van de hoogste
   naar de laagste stapel tot alles even hoog is: dat is het gemiddelde. De verhuizingen worden berekend, niet ingevuld.
   Geen DOM; getest in bronnen/tests/uitleghulp-nask-start.test.mjs.     verdeelAnimatie('verdelen', [7, 3, 5]); */
const INKT = '#16233b', VAK = '#c2410c', ZACHT = '#f6b48f';
const B = 360, H = 220, Y0 = 178, BL = 20, BR = 56;
/** De verhuizingen: steeds van de hoogste naar de laagste stapel, tot alle stapels gelijk zijn. */
export function zetten(start) {
  const s = [...start], uit = [], g = s.reduce((a, b) => a + b, 0) / s.length;
  if (!Number.isInteger(g)) throw new Error('verdelen: het gemiddelde moet een heel getal zijn');
  while (s.some(v => v !== g)) { const van = s.indexOf(Math.max(...s)), naar = s.indexOf(Math.min(...s)); uit.push({ van, naar, hVan: s[van] - 1, hNaar: s[naar] }); s[van]--; s[naar]++; }
  return { zetten: uit, eind: s, gemiddelde: g };
}
export function teken(t, start) {
  const Z = zetten(start), n = Z.zetten.length, k = Math.max(0, Math.min(1, t)) * (n + 1), klaar = Math.min(n, Math.floor(k + 1e-9)), deel = klaar < n ? Math.max(0, k - klaar) : 0, eind = k >= n + 1 - 1e-9;
  const s = [...start]; Z.zetten.slice(0, klaar).forEach(z => { s[z.van]--; s[z.naar]++; });
  const sx = i => B / 2 + (i - (start.length - 1) / 2) * 100 - BR / 2, blok = (x, y, vol) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${BR}" height="${BL - 2}" rx="3" fill="${vol ? VAK : ZACHT}" stroke="${INKT}" stroke-width="1.3"/>`;
  const hy = h => Y0 - (h + 1) * BL; let v = '', vlieg = '';
  if (deel > 0) { const z = Z.zetten[klaar], d = deel * deel * (3 - 2 * deel); s[z.van]--; vlieg = blok(sx(z.van) + (sx(z.naar) - sx(z.van)) * d, hy(z.hVan) + (hy(z.hNaar) - hy(z.hVan)) * d - 30 * 4 * d * (1 - d), true); }
  s.forEach((h, i) => { for (let j = 0; j < h; j++) v += blok(sx(i), hy(j), false); v += `<text x="${sx(i) + BR / 2}" y="${Y0 + 26}" text-anchor="middle" font-size="19" fill="${INKT}">${h}</text>`; });
  if (eind) v += `<line x1="40" x2="${B - 40}" y1="${hy(Z.gemiddelde - 1) - 2}" y2="${hy(Z.gemiddelde - 1) - 2}" stroke="${VAK}" stroke-width="3" stroke-dasharray="8 5"/>`;
  const tot = start.reduce((a, b) => a + b, 0), svg = `<svg viewBox="0 0 ${B} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700"><line x1="30" x2="${B - 30}" y1="${Y0}" y2="${Y0}" stroke="${INKT}" stroke-width="2"/>${v}${vlieg}</svg>`;
  return { svg, tekst: eind ? `Alle stapels zijn even hoog: ${Z.gemiddelde}. Dat is het gemiddelde. ${start.join(' + ')} = ${tot}, en ${tot} : ${start.length} = ${Z.gemiddelde}.` : klaar === 0 && !deel ? `Drie metingen: ${start.slice(0, -1).join(', ')} en ${start.at(-1)}.` : 'Verplaats steeds een blokje van de hoogste naar de laagste stapel.' };
}
export function verdeelAnimatie(naam, start) { const n = zetten(start).zetten.length; window.UitlegHulp.animaties[naam] = { duur: 7000, fasen: n + 2, naam: 'Blokjes verhuizen tussen drie stapels tot ze even hoog zijn', teken: t => teken(t, start) }; }
