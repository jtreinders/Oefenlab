import { METALEN, fotonEnergie, frequentie, grensgolflengte, kinetisch, H_EV, trek, vlucht } from './deeltjesmodel.js';
import { afspelen, assen, bijMaat, canvas, clip, kleuren, getal, keuze, legenda, lijn, paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.js';

/** Kleur bij een golflengte in nm; ultraviolet krijgt een vaste paarse tint. */
function lichtkleur(nm) {
  return nm < 380 ? '#7c3aed' : nm < 450 ? '#4338ca' : nm < 495 ? '#1d6fd8' : nm < 565 ? '#15803d' : nm < 590 ? '#a16207' : nm < 625 ? '#c2570c' : '#b91c1c';
}

export function fotoelektrisch(voorbeeld = {}) {
  const ui = paneel();
  const buis = canvas('Fotonen vallen op een metalen plaat'), grafiek = canvas('Energie van de snelste elektronen tegen de frequentie');
  ui.podium.append(buis, grafiek);
  legenda(ui.bijschrift, ['∿', 'Foton', kleuren.paars], ['●', 'Losgemaakt elektron', kleuren.blauw], ['━', 'Gekozen metaal', kleuren.oranje]);
  const toon = uitlezing(ui.bijschrift, ['Energie van één foton', 'Uittree-energie', 'Snelste elektron', 'Stroom']);
  const p = { metaal: 'natrium', nm: 400, sterkte: 3, rem: 0, ...voorbeeld };
  let tijd = 3;
  const transport = afspelen(ui.beeld, { stap(dt) { tijd += dt || .1; teken(); return true; }, opnieuw() { tijd = 0; teken(); }, stapNaam: 'Stapje' });
  ui.regelaars.append(
    keuze('Metaal', Object.keys(METALEN).map(m => [m, m]), p.metaal, v => { p.metaal = v; teken(); }).label,
    schuif('Golflengte van het licht (nm)', 150, 700, 5, p.nm, v => { p.nm = v; teken(); }).label,
    schuif('Aantal fotonen per seconde', 1, 6, 1, p.sterkte, v => { p.sterkte = v; teken(); }).label,
    schuif('Remspanning (V)', 0, 5, .1, p.rem, v => { p.rem = v; teken(); }).label);

  function teken() {
    const Ef = fotonEnergie(p.nm), Ek = kinetisch(p.nm, p.metaal), los = Ek > 0, stroom = los && Ek > p.rem;
    toon([getal(Ef) + ' eV', getal(METALEN[p.metaal]) + ' eV', los ? getal(Ek) + ' eV' : 'geen', stroom ? 'ja' : 'nee']);
    buis.setAttribute('aria-label', `Fotonen van ${getal(Ef)} elektronvolt vallen op ${p.metaal}. ` + (!los ? 'Er komen geen elektronen los.' : stroom ? 'Elektronen komen los en bereiken de andere plaat.' : 'Elektronen komen los, maar de remspanning stuurt ze terug.'));
    grafiek.setAttribute('aria-label', `Grafiek van de energie van de snelste elektronen tegen de frequentie. Bij ${p.metaal} begint de lijn bij ${getal(frequentie(grensgolflengte(p.metaal)))} keer tien tot de vijftiende hertz.`);
    const vlak = tekenvlak(buis, 200), onder = tekenvlak(grafiek, 190);
    if (!vlak || !onder) return;
    const { ctx, w, h } = vlak, xL = 44, xR = w - 44, yT = 50, yB = h - 34, lamp = [w * .56, 16], kleur = lichtkleur(p.nm);
    ctx.fillStyle = kleuren.achtergrond; ctx.fillRect(12, 34, w - 24, h - 56);
    ctx.strokeStyle = kleuren.zacht; ctx.lineWidth = 1.5; ctx.strokeRect(12, 34, w - 24, h - 56);
    ctx.fillStyle = '#8b95a5'; ctx.fillRect(xL - 10, yT, 10, yB - yT); ctx.fillRect(xR, yT, 10, yB - yT);
    ctx.fillStyle = kleur; ctx.beginPath(); ctx.arc(lamp[0], lamp[1], 9, 0, 7); ctx.fill();
    tekst(ctx, 'lamp', lamp[0] + 26, lamp[1]);
    tekst(ctx, p.metaal, xL - 24, h - 9); tekst(ctx, 'andere plaat', xR + 24, h - 9, 'right');
    if (p.rem) tekst(ctx, `remspanning ${getal(p.rem, 1)} V`, w / 2, h - 9, 'center');
    const laatste = Math.floor(tijd * p.sterkte);
    for (let k = Math.max(0, laatste - 6 * p.sterkte); k <= laatste; k++) {
      const oud = tijd - k / p.sterkte, y = yT + 12 + (yB - yT - 24) * trek(k * 7 + 1);
      if (oud < 1) {
        const x = lamp[0] + (xL - lamp[0]) * oud, yy = lamp[1] + (y - lamp[1]) * oud, a = Math.atan2(y - lamp[1], xL - lamp[0]);
        ctx.save(); ctx.translate(x, yy); ctx.rotate(a); ctx.strokeStyle = kleur; ctx.lineWidth = 2.2; ctx.beginPath();
        const golf = 5 + p.nm / 110;                       // korter getekend bij een kortere golflengte
        for (let i = -16; i <= 0; i++) ctx.lineTo(i, 4 * Math.sin(2 * Math.PI * i / golf)); ctx.stroke(); ctx.restore();
      } else if (los) {
        const E = Ek * (k % 3 ? .25 + .7 * trek(k * 5 + 3) : 1), x = vlucht(oud - 1, E, p.rem);
        if (x === null) continue;
        ctx.fillStyle = kleuren.blauw; ctx.beginPath(); ctx.arc(xL + 4 + (xR - xL - 8) * Math.min(1, x), y, 4.5, 0, 7); ctx.fill();
      } else if (oud < 1.25) { ctx.strokeStyle = kleuren.oranje; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(xL - 3, y, 3 + 24 * (oud - 1), 0, 7); ctx.stroke(); }
    }
    const g = assen(onder, { xMin: 0, xMax: 2, yMax: 6, yStappen: 3, xNaam: 'Frequentie (10¹⁵ Hz)', yNaam: 'Snelste elektron (eV)' });
    clip(g, () => {
      for (const [naam, W] of Object.entries(METALEN)) { const eigen = naam === p.metaal; lijn(g.ctx, g.x(W / H_EV), g.y(0), g.x((W + 8) / H_EV), g.y(8), eigen ? kleuren.oranje : '#c3ccd8', eigen ? 3 : 1.6); }
    });
    const f = frequentie(p.nm);
    g.ctx.setLineDash([4, 4]); lijn(g.ctx, g.x(f), g.b, g.x(f), los ? g.y(Ek) : g.t, kleur, 1.6); g.ctx.setLineDash([]);
    if (los) { g.ctx.fillStyle = kleuren.oranje; g.ctx.beginPath(); g.ctx.arc(g.x(f), g.y(Math.min(6, Ek)), 5, 0, 7); g.ctx.fill(); }
  }
  bijMaat(ui.beeld, teken);
  return { ...ui, teken, toon: transport.toon };
}
