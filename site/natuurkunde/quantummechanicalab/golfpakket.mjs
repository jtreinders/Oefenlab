import { gauss, pakketMaten, snelheid } from './model.mjs';
import { afspelen, assen, bijMaat, canvas, clip, kleuren, curve, element, getal, keuze, knop, legenda, lijn,
  paneel, schuif, tekenvlak, uitlezing } from './beeld.mjs';

const duur = 32;

export function golfpakket(voorbeeld = {}) {
  const ui = paneel();
  const complex = canvas('Reëel en imaginair deel van Ψ langs de positie-as');
  const dichtheid = canvas('Kansdichtheid |Ψ|² met de gemiddelde positie en standaardafwijking');
  ui.podium.append(complex, dichtheid);
  legenda(ui.bijschrift, ['━', 'Reëel deel', kleuren.blauw], ['┄', 'Imaginair deel', kleuren.paars],
    ['━', 'Kansdichtheid', kleuren.oranje]);
  const toon = uitlezing(ui.bijschrift, ['Gemiddelde positie', 'Δx', 'Δp/ℏ', 'Δx·Δp/ℏ']);
  const p = { sigma: 1.1, k: 3.5, massa: 1, ...voorbeeld };
  const re = new Float32Array(641), im = new Float32Array(re.length), kans = new Float32Array(re.length);
  let tijd = 0, xMin, xMax;
  const tijdschuif = schuif('Tijd (fs)', 0, duur, 'any', 0, v => { tijd = v; teken(); }, v => getal(v, 1) + ' fs');
  function pasAan() {
    const breedte = 4 * pakketMaten(duur, p).breedte;
    const weg = duur * snelheid(p.k, p.massa);
    xMin = Math.floor((Math.min(0, weg) - breedte) / 2) * 2;
    xMax = Math.ceil((Math.max(0, weg) + breedte) / 2) * 2;
    teken();
  }
  const transport = afspelen(ui.beeld, {
    stap(dt) {
      tijd = Math.min(duur, tijd + (dt ? 4 * dt : .5));
      tijdschuif.zet(tijd);
      teken();
      return tijd < duur;
    },
    opnieuw() { tijd = 0; tijdschuif.zet(0); teken(); }, stapNaam: '+0,5 fs'
  });
  let breedteSchuif;
  for (const [id, naam, min, max, stap] of [
    ['k', 'Gemiddelde impuls p₀/ℏ (nm⁻¹)', -5, 5, .1],
    ['sigma', 'Beginbreedte Δx₀ (nm)', .5, 2.5, .1],
    ['massa', 'Massa (mₑ)', .5, 3, .1]
  ]) {
    const regelaar = schuif(naam, min, max, stap, p[id], v => { p[id] = v; pasAan(); });
    if (id === 'sigma') breedteSchuif = regelaar;
    ui.regelaars.append(regelaar.label);
  }
  ui.regelaars.append(tijdschuif.label);

  const voorspelling = element('details', 'q-inset');
  let verwacht = '';
  const reactie = element('p');
  reactie.setAttribute('role', 'status');
  voorspelling.append(element('summary', '', 'Voorspel eerst'),
    element('p', '', 'Wat gebeurt er met Δp als Δx₀ kleiner wordt?'),
    keuze('Mijn voorspelling', [['', 'Kies'], ['groter', 'Δp wordt groter'], ['kleiner', 'Δp wordt kleiner'],
      ['gelijk', 'Δp blijft gelijk']], '', v => { verwacht = v; }).label,
    knop('Maak het beginpakket smaller', () => {
      if (p.sigma <= .5) { reactie.textContent = 'Maak het beginpakket eerst wat breder.'; return; }
      p.sigma = Math.max(.5, Math.round(p.sigma * 5) / 10);
      breedteSchuif.zet(p.sigma);
      pasAan();
      reactie.textContent = (verwacht ? verwacht === 'groter' ? '✓ Goed. ' : '✗ Kijk naar het product Δx₀·Δp. ' : '') +
        'Een kleinere Δx₀ geeft een grotere Δp, want Δx₀·Δp = ℏ/2.';
    }), reactie);
  ui.regelaars.append(voorspelling);

  function teken() {
    const boven = tekenvlak(complex, 188), onder = tekenvlak(dichtheid, 173);
    const maten = pakketMaten(tijd, p);
    toon([getal(maten.midden) + ' nm', getal(maten.breedte) + ' nm',
      getal(maten.impulsSpreiding, 3) + ' nm⁻¹', getal(maten.breedte * maten.impulsSpreiding, 3)]);
    if (!boven || !onder) return;
    const dx = (xMax - xMin) / (re.length - 1);
    for (let i = 0; i < re.length; i++) {
      const golf = gauss(xMin + i * dx, tijd, p, maten);
      re[i] = golf.re;
      im[i] = golf.im;
      kans[i] = golf.kans;
    }
    const xAs = { xMin, xMax, xNaam: 'Positie x (nm)' };
    const g = assen(boven, { ...xAs, yMin: -1, yMax: 1, yNaam: 'Golffunctie Ψ (nm⁻¹ᐟ²)' });
    curve(g, re, xMin, dx, kleuren.blauw);
    curve(g, im, xMin, dx, kleuren.paars, { streep: [5, 3] });
    const k = assen(onder, { ...xAs, yMax: .8, yNaam: 'Kansdichtheid |Ψ|² (nm⁻¹)' });
    clip(k, () => {
      const links = k.x(maten.midden - maten.breedte), rechts = k.x(maten.midden + maten.breedte);
      k.ctx.fillStyle = '#c2410c20';
      k.ctx.fillRect(links, k.t, rechts - links, k.b - k.t);
      curve(k, kans, xMin, dx, kleuren.oranje);
      lijn(k.ctx, k.x(maten.midden), k.t, k.x(maten.midden), k.b, kleuren.oranje);
    });
  }
  bijMaat(ui.beeld, teken);
  pasAan();
  return { ...ui, teken, toon: transport.toon };
}
