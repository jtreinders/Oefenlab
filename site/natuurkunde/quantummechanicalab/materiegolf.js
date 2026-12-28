import { deBroglie, detectie, eindsnelheid, PROTON, ringstraal, SCHERM, VLAKKEN } from './deeltjesmodel.js';
import { afspelen, bijMaat, canvas, element, kleuren, getal, keuze, legenda, lijn, paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.js';

const MAX = 2500, STRAAL = 5.2;          // stippen op het scherm; straal van het scherm in cm

export function materiegolf(voorbeeld = {}) {
  const ui = paneel();
  const buis = canvas('Buis met een deeltjesbundel door dun grafiet'), scherm = canvas('Het scherm van voren, met losse stippen');
  ui.podium.append(buis, scherm);
  legenda(ui.bijschrift, ['━', 'Rechtdoor', kleuren.zacht], ['━', 'Naar ring 1', kleuren.oranje], ['━', 'Naar ring 2', kleuren.blauw]);
  const toon = uitlezing(ui.bijschrift, ['Golflengte λ', 'Snelheid', 'Straal ring 1', 'Straal ring 2']);
  ui.bijschrift.append(element('p', '', 'De twee ringen horen bij twee afstanden tussen lagen atomen in grafiet: 0,213 nm en 0,123 nm.'));
  const p = { U: 4000, deeltje: 'elektron', n: 700, ...voorbeeld };
  let n = p.n;
  const transport = afspelen(ui.beeld, {
    stap(dt) { n = Math.min(MAX, n + Math.max(1, Math.round(dt * 260))); teken(); return n < MAX; },
    opnieuw() { n = 0; teken(); }, stapNaam: '+1 deeltje', resetNaam: 'Scherm leeg'
  });
  const wijzig = () => { n = Math.min(n, 700); teken(); };
  ui.regelaars.append(
    schuif('Versnelspanning U (V)', 1000, 10000, 250, p.U, v => { p.U = v; wijzig(); }).label,
    keuze('Deeltje', [['elektron', 'elektron'], ['proton', 'proton (1836 keer zo zwaar)']], p.deeltje, v => { p.deeltje = v; wijzig(); }).label);

  function teken() {
    const massa = p.deeltje === 'proton' ? PROTON : 1, golf = deBroglie(p.U, massa), r = VLAKKEN.map(d => ringstraal(golf, d));
    toon([getal(golf * 1000, massa > 1 ? 3 : 1) + ' pm', getal(eindsnelheid(p.U, massa), 0) + ' km/s', ...r.map(q => getal(q) + ' cm')]);
    buis.setAttribute('aria-label', `Een bundel van deeltjes (${p.deeltje}), versneld met ${p.U} volt, gaat door dun grafiet en buigt af naar twee ringen.`);
    scherm.setAttribute('aria-label', `Het scherm na ${n} deeltjes: een vlek in het midden en ringen met een straal van ${getal(r[0])} en ${getal(r[1])} centimeter.`);
    const boven = tekenvlak(buis, 150), onder = tekenvlak(scherm, 260);
    if (!boven || !onder) return;
    {
      const { ctx, w, h } = boven, y = h / 2 + 4, xf = w * .36, xs = w - 34, hs = h / 2 - 25, s = (hs - 3) / STRAAL;
      ctx.fillStyle = kleuren.achtergrond; ctx.beginPath(); ctx.moveTo(10, y - 18); ctx.lineTo(xf - 6, y - 18); ctx.lineTo(xs - 14, y - hs - 8); ctx.lineTo(xs + 4, y - hs); ctx.lineTo(xs + 4, y + hs); ctx.lineTo(xs - 14, y + hs + 8); ctx.lineTo(xf - 6, y + 18); ctx.lineTo(10, y + 18); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = kleuren.zacht; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#8b95a5'; ctx.fillRect(20, y - 9, 26, 18);
      lijn(ctx, 46, y, xs, y, kleuren.zacht, 2);
      r.forEach((q, i) => { for (const t of [-1, 1]) lijn(ctx, xf, y, xs, y + t * Math.min(q, STRAAL) * s, i ? kleuren.blauw : kleuren.oranje, 2); });
      ctx.fillStyle = kleuren.inkt; ctx.fillRect(xf - 3, y - 14, 6, 28); lijn(ctx, xs + 1, y - hs, xs + 1, y + hs, kleuren.groen, 5);
      tekst(ctx, 'bron', 20, y - 27); tekst(ctx, 'grafiet', xf - 6, y - 27, 'right'); tekst(ctx, 'scherm', xs - 20, 8, 'right'); tekst(ctx, `${getal(SCHERM, 1)} cm`, (xf + xs) / 2, h - 7, 'center');
    }
    const { ctx, w, h } = onder, R = h / 2 - 12, s = R / STRAAL;
    ctx.fillStyle = '#0f1f1a'; ctx.beginPath(); ctx.arc(w / 2, h / 2 - 4, R, 0, 7); ctx.fill();
    ctx.fillStyle = '#7dfab0';
    for (let i = 0; i < n; i++) { const [x, y] = detectie(i, golf); if (Math.hypot(x, y) < STRAAL - .1) ctx.fillRect(w / 2 + x * s - .8, h / 2 - 4 + y * s - .8, 1.7, 1.7); }
    tekst(ctx, `${n} deeltjes`, w - 6, h - 7, 'right');
  }
  bijMaat(ui.beeld, teken);
  return { ...ui, teken, toon: transport.toon };
}
