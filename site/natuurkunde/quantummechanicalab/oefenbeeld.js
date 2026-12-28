import { gauss, putGolf } from './model.js';
import { toonSpectrum } from './onbepaaldheid-model.js';
import { orbitaalGolf } from './orbitaalmodel.js';
import { deBroglie, H_EV } from './deeltjesmodel.js';
import { assen, bijMaat, canvas, kleuren, curve, lijn, tekenvlak, tekst } from './beeld.js';

const labels = {
  spleten: 'Histogram. De drie positiegebieden tellen 80, 20 en 10 detecties.',
  fotoelektrisch: 'Energie van de snelste elektronen tegen de frequentie. De lijn van metaal A begint bij 0,6 en die van metaal B bij 1,1 keer tien tot de vijftiende hertz.',
  materiegolf: 'Golflengte tegen versnelspanning. Bij 1000 volt is de golflengte 38,8 picometer, bij 4000 volt 19,4 picometer.',
  onbepaaldheid: 'Twee toonspectra rond 440 Hz. Geluid A, de volle lijn, heeft een brede piek. Geluid B, de streeplijn, heeft een smalle piek.',
  golfpakket: 'Twee golflijnen. Bij de verticale streep is het reële deel nul en het imaginaire deel positief.',
  tunneling: 'Staafdiagram op één tijdstip. Links 60%, in de barrière 25% en rechts 15%.',
  put: 'Golffunctie met drie buiken en twee knopen tussen de wanden.',
  orbitalen: 'Doorsnede door een p-orbitaal. Oranje en blauw liggen aan weerszijden van een witte lijn.',
  quantumgetallen: 'Heliumniveaus boven de grondtoestand. 1s2s ³S₁ bij 19,82 eV. 1s2p ³P°₂ bij 20,96 eV.'
};

const panelen = new Map();

export function oefenbeeld(onderdeel) {
  if (panelen.has(onderdeel)) return panelen.get(onderdeel);
  const node = canvas(labels[onderdeel]);
  const teken = () => {
    const vlak = tekenvlak(node, 150);
    if (!vlak) return;
    ({
      spleten: () => balken(vlak, [80, 20, 10], ['−4 t/m −2', '−2 t/m 0', '0 t/m 2'], 'Detecties', 'Positiegebied (mm)', 80),
      fotoelektrisch: () => metalen(vlak),
      materiegolf: () => golflengtes(vlak),
      onbepaaldheid: () => spectra(vlak),
      golfpakket: () => vrijPakket(vlak),
      tunneling: () => balken(vlak, [60, 25, 15], ['Links', 'Barrière', 'Rechts'], 'Kans (%)', 'Gebied', 100),
      put: () => put(vlak),
      orbitalen: () => doorsnede(vlak),
      quantumgetallen: () => helium(vlak)
    })[onderdeel]();
  };
  // De oefenkaart kan opnieuw worden ingebouwd na een werkvormwissel.
  const box = document.createElement('div');
  box.className = 'q-stage q-oefenplot';
  box.append(node);
  bijMaat(box, teken);
  panelen.set(onderdeel, box);
  return box;
}

function balken(vlak, data, labels, yNaam, xNaam, yMax) {
  const g = assen(vlak, { xMin: 0, xMax: 3, xStappen: 0, yMax, yNaam, xNaam });
  g.ctx.fillStyle = kleuren.blauw;
  data.forEach((hoog, i) => {
    const x = g.x(i + .1), w = g.x(i + .9) - x;
    g.ctx.fillRect(x, g.y(hoog), w, g.b - g.y(hoog));
    tekst(g.ctx, labels[i], x + w / 2, g.b + 11, 'center');
  });
}

function metalen(vlak) {
  const g = assen(vlak, { xMin: 0, xMax: 2, yMax: 6, yStappen: 3, xNaam: 'Frequentie (10¹⁵ Hz)', yNaam: 'Snelste elektron (eV)' });
  for (const [naam, f0, kleur] of [['A', .6, kleuren.blauw], ['B', 1.1, kleuren.oranje]]) {
    lijn(g.ctx, g.x(f0), g.y(0), g.x(2), g.y((2 - f0) * H_EV), kleur, 2.5);
    tekst(g.ctx, naam, g.x(f0 + .42) - 9, g.y(.42 * H_EV) - 9, 'right');
  }
}

function golflengtes(vlak) {
  const g = assen(vlak, { xMin: 1000, xMax: 5000, yMax: 40, yStappen: 4, xNaam: 'Versnelspanning (V)', yNaam: 'λ (pm)' });
  curve(g, Array.from({ length: 81 }, (_, i) => 1000 * deBroglie(1000 + 50 * i)), 1000, 50, kleuren.oranje);
}

function spectra(vlak) {
  const g = assen(vlak, { xMin: 0, xMax: 880, yMax: 1, xNaam: 'Frequentie (Hz)', yNaam: 'Sterkte (relatief)' });
  const lijnen = dt => Array.from({ length: 881 }, (_, f) => toonSpectrum(f, dt));
  curve(g, lijnen(.0011), 0, 1, kleuren.oranje);
  curve(g, lijnen(.008), 0, 1, kleuren.blauw, { streep: [5, 3] });
  tekst(g.ctx, 'A', g.x(330), g.y(.55), 'right');
  tekst(g.ctx, 'B', g.x(474), g.y(.3));
}

function vrijPakket(vlak) {
  const g = assen(vlak, { xMin: -2, xMax: 2, yMin: -.8, yMax: .8,
    xNaam: 'Positie x (nm)', yNaam: 'Ψ (nm⁻¹ᐟ²)' });
  const k = Math.PI, dx = .02;
  const monsters = Array.from({ length: 201 }, (_, i) => gauss(-2 + i * dx, 0, {
    sigma: .9, k, massa: 1
  }));
  curve(g, monsters.map(m => m.re), -2, dx, kleuren.blauw);
  curve(g, monsters.map(m => m.im), -2, dx, kleuren.paars, { streep: [5, 3] });
  lijn(g.ctx, g.x(.5), g.t, g.x(.5), g.b, kleuren.oranje);
  tekst(g.ctx, 'Re Ψ (vol) · Im Ψ (streep)', g.r, 26, 'right');
}

function put(vlak) {
  const g = assen(vlak, { xMin: 0, xMax: 2, yMin: -1.1, yMax: 1.1,
    xNaam: 'Positie x (nm)', yNaam: 'Ψ (nm⁻¹ᐟ²)' });
  const golf = Array.from({ length: 201 }, (_, i) => putGolf(i / 100, 3, 2));
  lijn(g.ctx, g.l, g.t, g.l, g.b, kleuren.inkt);
  lijn(g.ctx, g.r, g.t, g.r, g.b, kleuren.inkt);
  curve(g, golf, 0, .01, kleuren.oranje);
}

function doorsnede(vlak) {
  const { ctx, w, h } = vlak;
  const golf = orbitaalGolf(2, 1, 2, 1);
  const k = Math.min(w - 20, h - 24);
  const begin = (w - k) / 2, verticaal = 17;
  const stappen = 64, px = k / stappen;
  for (let i = 0; i < stappen; i++) for (let j = 0; j < stappen; j++) {
    const x = ((i + .5) / stappen - .5) * 16;
    const z = (.5 - (j + .5) / stappen) * 16;
    const psi = golf(x, 0, z);
    ctx.fillStyle = psi > 0 ? kleuren.oranje : kleuren.blauw;
    ctx.globalAlpha = Math.min(1, Math.abs(psi) * 13);
    ctx.fillRect(begin + i * px, verticaal + j * px, px + .15, px + .15);
  }
  ctx.globalAlpha = 1;
  tekst(ctx, 'xz-vlak', w / 2, 8, 'center');
}

function helium(vlak) {
  const g = assen(vlak, { xMin: 0, xMax: 1, xStappen: 0, yMin: 19, yMax: 22, yStappen: 3,
    xNaam: '', yNaam: 'Excitatie-energie (eV)' });
  [[19.82, '1s2s ³S₁'], [20.96, '1s2p ³P°₂']].forEach(([niveau, naam]) => {
    lijn(g.ctx, g.l, g.y(niveau), g.r, g.y(niveau), kleuren.blauw, 2);
    tekst(g.ctx, naam, (g.l + g.r) / 2, g.y(niveau) - 8, 'center');
  });
}
