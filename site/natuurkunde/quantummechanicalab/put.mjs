import { putEnergie, putGolf } from './model.mjs';
import { assen, bijMaat, canvas, kleuren, curve, element, getal, keuze, legenda,
  lijn, paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.mjs';

export function put(voorbeeld = {}) {
  const ui = paneel();
  const niveaus = canvas('Energieniveaus in de oneindig diepe potentiaalput');
  const golven = canvas('Golffuncties met knopen en buiken');
  const kansen = canvas('Waarschijnlijkheidsdichtheden in de potentiaalput');
  ui.podium.append(niveaus, golven, kansen);
  legenda(ui.bijschrift, ['━', 'Toestand n', kleuren.oranje], ['┄', 'Vergelijking', kleuren.blauw],
    ['○', 'Knoop', kleuren.inkt], ['●', 'Buik', kleuren.oranje]);
  const toon = uitlezing(ui.bijschrift, ['Energie n', 'Energie vergelijking', 'Interne knopen', 'Buiken']);
  ui.bijschrift.append(element('p', '', 'De energie-as past zich aan als de hoogste lijn meer of minder ruimte nodig heeft. Lees de waarden in eV om verschillende putbreedtes te vergelijken.'));
  const p = { massa: 1, lengte: 1, n: 2, ander: 0, ...voorbeeld };
  ui.regelaars.append(
    schuif('Putbreedte L (nm)', .5, 3, .05, p.lengte, v => { p.lengte = v; teken(); }).label,
    schuif('Massa (mₑ)', .5, 3, .1, p.massa, v => { p.massa = v; teken(); }).label,
    schuif('Quantumgetal n', 1, 6, 1, p.n, v => { p.n = v; teken(); }).label,
    keuze('Vergelijk met', [[0, 'Geen vergelijking'], ...Array.from({ length: 6 }, (_, i) => [i + 1, 'n = ' + (i + 1)])],
      p.ander, v => { p.ander = +v; teken(); }).label);

  function teken() {
    const { n, lengte, massa, ander } = p;
    const energie = i => putEnergie(i, lengte, massa);
    toon([getal(energie(n), 4) + ' eV', ander ? getal(energie(ander), 4) + ' eV' : '—', n - 1, n]);
    niveaus.setAttribute('aria-label', 'Energieniveaus van de put. ' +
      Array.from({ length: 6 }, (_, i) => 'n = ' + (i + 1) + ': ' + getal(energie(i + 1), 4) + ' eV').join('. '));
    const boven = tekenvlak(niveaus, 170);
    const midden = tekenvlak(golven, 135), onder = tekenvlak(kansen, 136);
    if (!boven || !midden || !onder) return;
    const xAs = { xMin: 0, xMax: lengte, xNaam: 'Positie x (nm)' };
    const vereist = energie(6) * 1.08;
    const schaal = 10 ** Math.floor(Math.log10(vereist));
    const bovengrens = [1, 2, 2.5, 5, 10].find(tik => tik * schaal >= vereist) * schaal;
    const e = assen(boven, { ...xAs, yMax: bovengrens, yNaam: 'Energie (eV)', yStappen: 2 });
    lijn(e.ctx, e.l, e.t, e.l, e.b, kleuren.inkt, 3);
    lijn(e.ctx, e.r, e.t, e.r, e.b, kleuren.inkt, 3);
    for (let i = 1; i <= 6; i++) {
      const actief = i === n, vergelijken = i === ander;
      const kleur = actief ? kleuren.oranje : vergelijken ? kleuren.blauw : kleuren.zacht;
      const y = e.y(energie(i));
      e.ctx.setLineDash(vergelijken && !actief ? [5, 3] : []);
      lijn(e.ctx, e.l + 5, y, e.r - 5, y, kleur, actief || vergelijken ? 2.5 : 1);
      e.ctx.setLineDash([]);
      const x = e.l + (e.r - e.l) * (i % 2 ? .2 : .75);
      e.ctx.fillStyle = kleuren.achtergrond;
      e.ctx.fillRect(x - 16, y - 7, 32, 14);
      tekst(e.ctx, 'n = ' + i, x, y, 'center');
    }
    const amp = Math.sqrt(2 / lengte) * 1.12;
    const g = assen(midden, { ...xAs, yMin: -amp, yMax: amp, yNaam: 'Golffunctie Ψ (nm⁻¹ᐟ²)' });
    const k = assen(onder, { ...xAs, yMax: 2.24 / lengte, yNaam: 'Kansdichtheid |Ψ|² (nm⁻¹)' });
    const dx = lengte / 360;
    function tekenToestand(getalN, kleur, streep) {
      const waarden = Array.from({ length: 361 }, (_, i) => putGolf(i * dx, getalN, lengte));
      curve(g, waarden, 0, dx, kleur, { streep });
      curve(k, waarden.map(v => v ** 2), 0, dx, kleur, { streep, vul: !streep.length });
    }
    tekenToestand(n, kleuren.oranje, []);
    if (ander && ander !== n) tekenToestand(ander, kleuren.blauw, [5, 3]);
    function punt(x, y, vol) {
      g.ctx.beginPath();
      g.ctx.arc(g.x(x), g.y(y), 3.7, 0, 2 * Math.PI);
      g.ctx.fillStyle = vol ? kleuren.oranje : '#fff';
      g.ctx.strokeStyle = vol ? kleuren.oranje : kleuren.inkt;
      g.ctx.lineWidth = 1.4;
      g.ctx.fill();
      g.ctx.stroke();
    }
    for (let i = 0; i <= n; i++) punt(i * lengte / n, 0, false);
    for (let i = 0; i < n; i++) {
      const x = (i + .5) * lengte / n;
      punt(x, putGolf(x, n, lengte), true);
    }
  }
  bijMaat(ui.beeld, teken);
  return { ...ui, teken };
}
