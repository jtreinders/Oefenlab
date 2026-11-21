import { configuratie, notatie, opbouw } from '../../hoger-onderwijs/orbitallab/kern.js';
import { waterstofEnergie } from './model.mjs';
import { quantumCombinatie } from './orbitaalmodel.mjs';
import { assen, bijMaat, canvas, kleuren, element, getal, keuze, knop, lijn,
  paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.mjs';

const aantallen = (min, max) => Array.from({ length: max - min + 1 }, (_, j) => [j + min, getal(j + min)]);
const heNiveaus = [[0, '1s² ¹S₀'], [19.82, '1s2s ³S₁'], [20.96, '1s2p ³P°₂']];

export function quantumgetallen(voorbeeld = {}, openOrbitaal = () => {}) {
  const ui = paneel();
  const niveaus = canvas('Energieniveaus van een waterstofachtig atoom of gemeten heliumniveaus');
  const lijst = element('ul', 'q-stats');
  ui.podium.append(niveaus, lijst);
  const toon = uitlezing(ui.bijschrift, ['Combinatie', 'Orbitaal', 'Waterstofachtige energie']);
  const uitleg = element('p');
  ui.bijschrift.append(uitleg);
  const p = { n: 2, l: 1, ml: 0, ms: .5, Z: 1, model: 'waterstof', ...voorbeeld };
  const status = element('p', 'q-inset');
  status.setAttribute('role', 'status');
  const regel = element('p', 'hand');
  const koppeling = knop('Bekijk bijbehorende orbitaal', () => {
    const selectie = [0, 1, 3][p.n - 1] + p.l;
    const variant = p.l === 0 ? 0 : p.l === 1 ? (p.ml === 0 ? 2 : 0) : (p.ml === 0 ? 4 : Math.abs(p.ml) === 1 ? 1 : 3);
    openOrbitaal({ selectie, variant, Z: p.Z });
  });
  const meer = element('details', 'q-inset');
  meer.append(element('summary', '', 'Meer-elektronatomen en de opbouwregel'),
    element('p', '', 'In helium beïnvloeden de twee elektronen elkaar. Een niveau hangt af van hun gezamenlijke toestand. De niveaus in de grafiek zijn gemeten. Het teken ° geeft aan dat de toestand van teken verandert als je alle ruimtelijke coördinaten omkeert.'),
    element('p', '', 'De opbouwregel geeft voor chroom ' + notatie(opbouw(24), { kern: true }) +
      '. De gemeten grondtoestand is ' + notatie(configuratie(24), { kern: true }) +
      '. De opbouwregel is een vuistregel voor veel grondtoestanden.'));
  const zKeuze = schuif('Kernlading Z', 1, 4, 1, p.Z, v => { p.Z = v; teken(); });
  const grafiekKeuze = keuze('Energiegrafiek', [['waterstof', 'Waterstofachtig · één elektron'],
    ['helium', 'Gemeten helium · twee elektronen']], p.model, v => { p.model = v; teken(); });
  ui.regelaars.append(
    keuze('Hoofdquantumgetal n', aantallen(1, 5), p.n, v => { p.n = +v; teken(); }).label,
    keuze('Nevenquantumgetal l', aantallen(0, 4), p.l, v => { p.l = +v; teken(); }).label,
    keuze('Magnetisch quantumgetal mₗ', aantallen(-4, 4), p.ml, v => { p.ml = +v; teken(); }).label,
    keuze('Spinprojectie mₛ', [[.5, '+½'], [-.5, '−½']], p.ms, v => { p.ms = +v; teken(); }).label,
    status, regel, koppeling, grafiekKeuze.label, zKeuze.label, meer);
  let laatst = '';
  function teken() {
    const { n, l, ml, ms, Z, model } = p;
    const fout = quantumCombinatie(n, l, ml, ms);
    const soort = n + 'spdfg'[l];
    const kanTonen = !fout && n <= 3;
    koppeling.disabled = !kanTonen;
    regel.textContent = `Bij n = ${n} loopt l van 0 tot ${n - 1}. Bij een toegestaan l loopt mₗ van −l tot +l. Voor mₛ kun je altijd +½ of −½ kiezen.`;
    status.textContent = fout ? '✗ Ongeldige combinatie. ' + fout : '✓ Toegestane combinatie voor ' + soort + '.';
    zKeuze.label.hidden = model === 'helium';
    toon([fout ? 'Ongeldig' : 'Toegestaan', fout ? '—' : soort,
      fout ? '—' : getal(waterstofEnergie(n, Z), 3) + ' eV bij Z = ' + Z]);
    const modeltekst = model === 'helium' ? 'De grafiek toont neutraal helium. De quantumgetallen en de orbitaallink horen bij het aparte model voor één elektron. ' : '';
    uitleg.textContent = modeltekst + (fout ? 'Kies l en mₗ binnen het aangegeven bereik.' :
      kanTonen && ml !== 0 ? 'De orbitaallink toont een reële combinatie van +mₗ en −mₗ bij hetzelfde n en l. Beide waarden zijn mogelijke uitkomsten als je de projectie meet.' :
        kanTonen ? 'De orbitaallink toont de ruimtelijke toestand voor mₗ = 0. Spinprojectie verandert de vorm hier niet.' :
          'De 3D-module toont de schillen n = 1, 2 en 3.');

    const data = model === 'helium' ? heNiveaus : aantallen(1, 5).map(([i]) => [waterstofEnergie(i, Z), 'n = ' + i]);
    const sleutel = JSON.stringify(data);
    if (sleutel !== laatst) {
      lijst.replaceChildren(...data.map(([e, label]) => element('li', '', label + ' · ' + getal(e, 3) + ' eV')));
      laatst = sleutel;
    }
    const vlak = tekenvlak(niveaus, 295);
    if (!vlak) return;
    const g = assen(vlak, { xMin: 0, xMax: 1, yMin: model === 'helium' ? -1 : waterstofEnergie(1, Z) * 1.06,
      yMax: model === 'helium' ? 23 : 0, xNaam: '', yNaam: model === 'helium' ? 'Excitatie-energie (eV)' : 'Energie t.o.v. ionisatie (eV)',
      xStappen: 0, yStappen: 4 });
    data.forEach(([e, label], i) => {
      const gekozen = model === 'waterstof' && n === i + 1 && !fout;
      const y = g.y(e), x = model === 'helium' ? g.l + (g.r - g.l) * (.15 + .32 * i) : g.l + (g.r - g.l) * (.16 + .17 * i);
      lijn(g.ctx, g.l, y, g.r, y, gekozen ? kleuren.oranje : kleuren.lijn, gekozen ? 2 : 1);
      const lbl = model === 'helium' && i === 2 ? y - 8 : model === 'helium' && i === 1 ? y + 8 : y + (i ? 11 : -11);
      tekst(g.ctx, label, x, lbl, 'center');
    });
  }
  bijMaat(ui.beeld, teken);
  teken();
  return { ...ui, teken };
}
