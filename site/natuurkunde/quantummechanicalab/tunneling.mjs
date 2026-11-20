import { transmissie } from './model.mjs';
import { afspelen, assen, bijMaat, canvas, clip, kleuren, curve, element, getal, keuze,
  legenda, lijn, paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.mjs';

const procent = getalwaarde => getal(100 * getalwaarde, 3) + '%';

export function tunneling(voorbeeld = {}) {
  const ui = paneel();
  const potentiaal = canvas('Potentiaalbarrière en centrale energie van het invallende golfpakket');
  const verdeling = canvas('Kansdichtheid tijdens inval, reflectie en transmissie');
  ui.podium.append(potentiaal, verdeling);
  legenda(ui.bijschrift, ['━', 'Kansdichtheid', kleuren.oranje], ['┄', 'Centrale energie', kleuren.blauw],
    ['◆', 'Klassiek deeltje (optioneel)', kleuren.groen]);
  const toon = uitlezing(ui.bijschrift, ['Stationair R / T', 'Pakket links / barrière / rechts', 'Norm op rooster']);
  const melding = element('p');
  melding.setAttribute('role', 'status');
  ui.bijschrift.append(melding);
  const p = { energie: 2, hoogte: 2.6, breedte: .35, massa: 1, sigma: 1.7, ...voorbeeld };
  let worker, wacht, frames = [], meta, tijd = 0, klassiek = !!voorbeeld.klassiek, actief = false, klaar = false;
  const tijdschuif = schuif('Tijd (fs)', 0, 1, 1, 0, v => { tijd = v; teken(); }, v => getal(v, 1) + ' fs');
  const transport = afspelen(ui.beeld, {
    stap(dt) {
      const doel = tijd + (dt ? meta.eindtijd / 9 * dt : meta.eindtijd / meta.kaders);
      tijd = Math.min(meta.eindtijd, (frames.length - 1) * meta.eindtijd / meta.kaders, doel);
      tijdschuif.zet(tijd);
      teken();
      return tijd < meta.eindtijd;
    },
    opnieuw() { tijd = 0; tijdschuif.zet(0); teken(); }, stapNaam: 'Volgend tijdstapje'
  });
  for (const [id, naam, min, max, stap] of [
    ['energie', 'Centrale energie (eV)', .5, 6, .1],
    ['hoogte', 'Barrièrehoogte (eV)', 0, 6, .1],
    ['breedte', 'Barrièrebreedte (nm)', .1, 1.5, .05],
    ['massa', 'Massa (mₑ)', .5, 2, .1],
    ['sigma', 'Beginbreedte Δx₀ (nm)', .8, 2.4, .1]
  ]) ui.regelaars.append(schuif(naam, min, max, stap, p[id], v => { p[id] = v; voorbereiden(); }).label);
  ui.regelaars.append(keuze('Vergelijking', [['nee', 'Alleen quantum'], ['ja', 'Toon klassiek deeltje']],
    klassiek ? 'ja' : 'nee', v => { klassiek = v === 'ja'; teken(); }).label, tijdschuif.label);
  ui.bijschrift.append(element('p', '', 'R en T gelden voor één energie. Het pakket bevat meerdere energieën en de kansen in de drie gebieden veranderen in de tijd.'));

  function bereken() {
    if (!actief) return;
    worker = new Worker(new URL('./barriere-worker.mjs', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      if (!data.beeld) { meta = data; return; }
      frames.push(data);
      if (frames.length === 1) teken();
      if (frames.length === meta.kaders + 1) {
        worker.terminate();
        worker = null;
        klaar = true;
        tijdschuif.invoer.max = meta.eindtijd;
        tijdschuif.invoer.step = 'any';
        tijdschuif.invoer.disabled = false;
        transport.uitschakelen(false);
        melding.textContent = 'Klaar om af te spelen.';
        teken();
      }
    };
    worker.onerror = () => {
      melding.textContent = 'De tijdberekening is gestopt. Verander een instelling om opnieuw te rekenen.';
      worker?.terminate();
      worker = null;
    };
    worker.postMessage(p);
  }

  function voorbereiden() {
    clearTimeout(wacht);
    worker?.terminate();
    worker = null;
    frames = [];
    meta = null;
    klaar = false;
    tijd = 0;
    tijdschuif.zet(0);
    tijdschuif.invoer.disabled = true;
    transport.stop();
    transport.uitschakelen(true);
    melding.textContent = 'Het golfpakket wordt berekend…';
    teken();
    wacht = setTimeout(bereken, 110);
  }

  function klassiekX() {
    const linkerRand = -p.breedte / 2;
    const aankomst = (linkerRand - meta.x0) / meta.v;
    if (tijd <= aankomst) return meta.x0 + tijd * meta.v;
    if (p.energie < p.hoogte) return linkerRand - (tijd - aankomst) * meta.v;
    if (p.energie === p.hoogte) return linkerRand;
    const inBarriere = meta.v * Math.sqrt(1 - p.hoogte / p.energie);
    const over = tijd - aankomst - p.breedte / inBarriere;
    return over < 0 ? linkerRand + (tijd - aankomst) * inBarriere : p.breedte / 2 + over * meta.v;
  }

  function teken() {
    const boven = tekenvlak(potentiaal, 147), onder = tekenvlak(verdeling, 219);
    const { R, T } = transmissie(p.energie, p.hoogte, p.breedte, p.massa);
    const f = meta && frames.length ? frames[Math.min(frames.length - 1, Math.round(tijd * meta.kaders / meta.eindtijd))] : null;
    toon([`${procent(R)} / ${procent(T)}`, f ? f.kansen.map(procent).join(' / ') : '—',
      f ? getal(f.kansen.reduce((a, b) => a + b), 8) : '—']);
    if (!boven || !onder) return;
    const xAs = { xMin: -24, xMax: 24, xNaam: 'Positie x (nm)' };
    const links = -p.breedte / 2, rechts = p.breedte / 2;
    const g = assen(boven, { ...xAs, yMax: 6, yNaam: 'Energie (eV)' });
    legendaBarriere(g, links, rechts, p.hoogte);
    g.ctx.setLineDash([5, 3]);
    lijn(g.ctx, g.l, g.y(p.energie), g.r, g.y(p.energie), kleuren.blauw, 2);
    g.ctx.setLineDash([]);
    const hoogste = Math.max(1, Math.ceil(3.2 / (Math.sqrt(2 * Math.PI) * p.sigma) * 2) / 2);
    const k = assen(onder, { ...xAs, yMax: hoogste, yNaam: 'Kansdichtheid |Ψ|² (nm⁻¹)' });
    legendaBarriere(k, links, rechts, hoogste);
    tekst(k.ctx, 'Links', k.x(-12), k.t + 10, 'center');
    tekst(k.ctx, 'Rechts', k.x(12), k.t + 10, 'center');
    if (f) clip(k, () => curve(k, f.beeld, f.xMin, f.dx, kleuren.oranje, { vul: true }));
    if (klassiek && meta) {
      const x = g.x(klassiekX());
      if (x >= g.l && x <= g.r) {
        g.ctx.fillStyle = kleuren.groen;
        g.ctx.beginPath();
        const y = g.y(p.energie);
        g.ctx.moveTo(x, y - 6); g.ctx.lineTo(x + 6, y); g.ctx.lineTo(x, y + 6); g.ctx.lineTo(x - 6, y);
        g.ctx.fill();
      }
    }
    if (f) tekst(k.ctx, 't = ' + getal(tijd, 1) + ' fs', k.r, 9, 'right');
  }

  function legendaBarriere(g, links, rechts, top) {
    g.ctx.fillStyle = '#667b9d39';
    g.ctx.fillRect(g.x(links), g.y(top), g.x(rechts) - g.x(links), g.b - g.y(top));
  }

  bijMaat(ui.beeld, teken);
  voorbereiden();
  return { ...ui, teken, toon(aan) {
    actief = aan;
    transport.toon(aan);
    if (aan && !klaar && !worker) voorbereiden();
    if (!aan && worker) {
      worker.terminate();
      worker = null;
    }
  } };
}
