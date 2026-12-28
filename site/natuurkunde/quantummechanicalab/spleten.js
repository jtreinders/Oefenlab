import { faseOrde, spleetVerdeling, trekDetectie } from './model.js';
import { afspelen, assen, bijMaat, canvas, kleuren, curve, element, getal, keuze,
  knop, legenda, lijn, paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.js';
import { maakGolfbeeld } from './spleetgolven.js';

const modussen = [['coherent', 'Twee spleten'], ['een', 'Eén spleet'], ['pad', 'Twee spleten met padinformatie']];
const limiet = 15;

export function spleten(voorbeeld = {}) {
  const ui = paneel();
  const opstelling = canvas('Schematische bron, spleetplaat en scherm, met een vooraanzicht van de detecties');
  const grafiek = canvas('Theoretische kansdichtheid en histogram van de detecties op het scherm');
  const golven = canvas('Detail achter de spleten: kansgolven die elkaar versterken of uitdoven, met twee lijnen naar het gekozen punt');
  const tekenGolven = maakGolfbeeld(golven);
  let tijd = 0, punt = 0;
  ui.podium.append(opstelling, golven, grafiek);
  legenda(ui.bijschrift, ['━', 'Theorie', kleuren.oranje], ['▮', 'Histogram', kleuren.blauw],
    ['┄', 'Opgeslagen theorie', kleuren.paars], ['▮', 'Opgeslagen histogram', kleuren.paars]);
  const toon = uitlezing(ui.bijschrift, ['Detecties', 'Afstand tot eerste faseorde', 'Opgeslagen meting']);
  const p = { lambda: 500, d: .5, L: 2, a: .1, modus: 'coherent', ...voorbeeld };
  let verdeling, vergelijking, aantal = 0, rest = 0, tempo = 120, theorie = true;
  const maximumStippen = 3200;
  const stipX = new Float32Array(maximumStippen);
  const stipY = new Float32Array(maximumStippen);
  const telling = new Float64Array(100);

  function wis() {
    aantal = 0;
    rest = 0;
    telling.fill(0);
    teken();
  }
  function werkBij() {
    verdeling = spleetVerdeling(p);
    wis();
    reactie.textContent = '';
  }
  const transport = afspelen(ui.beeld, {
    stap(dt) {
      tijd += dt || .1;
      if (!(dt && dt * tempo + rest >= 1)) tekenGolven(p, tijd, punt);
      rest += dt ? dt * tempo : 1;
      const n = Math.floor(rest);
      rest -= n;
      if (n) voegToe(n);
    },
    opnieuw: wis, resetNaam: 'Wis detecties', stapNaam: '+1 detectie', snelheid: false
  });
  function voegToe(n) {
    for (let i = 0; i < n; i++) {
      const x = trekDetectie(verdeling);
      stipX[aantal % maximumStippen] = x;
      stipY[aantal % maximumStippen] = Math.random();
      telling[Math.min(99, Math.floor((x + limiet) / .3))]++;
      aantal++;
    }
    teken();
  }

  const lambda = schuif('Golflengte λ (nm)', 350, 750, 10, p.lambda, v => { p.lambda = v; werkBij(); });
  ui.regelaars.append(
    keuze('Opstelling', modussen, p.modus, v => { p.modus = v; afstand.invoer.disabled = v === 'een'; werkBij(); }).label,
    lambda.label);
  const afstand = schuif('Spleetafstand d (mm)', .2, 1, .05, p.d, v => { p.d = v; werkBij(); });
  afstand.invoer.disabled = p.modus === 'een';
  ui.regelaars.append(afstand.label,
    schuif('Spleetbreedte a (mm)', .02, .18, .01, p.a, v => { p.a = v; werkBij(); }).label,
    schuif('Schermafstand L (m)', 1, 4, .2, p.L, v => { p.L = v; werkBij(); }).label,
    schuif('Kies een punt op het scherm (mm)', -4, 4, .1, punt, v => { punt = v; tekenGolven(p, tijd, punt); }).label,
    schuif('Detecties per seconde', 10, 5000, 10, tempo, v => { tempo = v; }).label,
    knop('+100 detecties', () => voegToe(100)));
  const acties = element('div', 'q-actions');
  const wissen = knop('Verwijder vergelijking', () => {
    vergelijking = null;
    wissen.disabled = true;
    teken();
  });
  wissen.disabled = true;
  acties.append(knop('Bewaar voor vergelijking', () => {
    vergelijking = { verdeling, telling: telling.slice(), aantal, p: { ...p } };
    wissen.disabled = false;
    teken();
  }), wissen);
  ui.regelaars.append(keuze('Grafiek', [['samen', 'Theorie en histogram'], ['meting', 'Alleen histogram']],
    'samen', v => { theorie = v === 'samen'; teken(); }).label, acties);
  const voorspelling = element('details', 'q-inset');
  voorspelling.append(element('summary', '', 'Voorspel eerst'),
    element('p', '', 'Kies twee coherente spleten. Voorspel wat er met de afstand tussen de faseordes gebeurt als je λ verkleint. Probeer het daarna uit.'));
  let antwoord;
  const keuzeVoorspelling = keuze('Mijn voorspelling', [['', 'Kies'], ['dicht', 'Dichter bij elkaar'],
    ['ver', 'Verder uit elkaar'], ['gelijk', 'Even ver uit elkaar']], '', v => { antwoord = v; });
  const reactie = element('p');
  reactie.setAttribute('role', 'status');
  voorspelling.append(keuzeVoorspelling.label, knop('Verklein λ', () => {
    if (p.modus !== 'coherent') { reactie.textContent = 'Kies de opstelling Twee spleten om faseordes te vergelijken.'; return; }
    if (p.lambda <= 350) { reactie.textContent = 'λ staat op de laagste stand. Verhoog λ en probeer opnieuw.'; return; }
    p.lambda = Math.max(350, p.lambda - 100);
    lambda.zet(p.lambda);
    werkBij();
    reactie.textContent = (antwoord ? (antwoord === 'dicht' ? '✓ Goed. ' : '✗ Kijk naar λL/d. ') : '') +
      'Bij twee coherente spleten liggen de faseordes nu dichter bij elkaar.';
  }), reactie);
  ui.regelaars.append(voorspelling);
  const veldwaarschuwing = element('p', 'q-field-warning');
  veldwaarschuwing.textContent = 'Ideaal verreveldpatroon. Bij deze instellingen kan een scherm zonder lens een ander patroon geven.';
  ui.bijschrift.append(veldwaarschuwing, element('p', '', 'De golven stellen de kansgolf voor, geen baan van een deeltje. Ze bewegen vertraagd; golflengte en spleetafstand zijn niet op schaal. Elke stip stelt één detectie voor. In dit model bepaalt alleen de horizontale positie de kans. Het scherm toont maximaal de 3.200 nieuwste stippen. Het histogram telt alle detecties binnen ±15 mm.'));

  function tekenOpstelling() {
    const beeld = tekenvlak(opstelling, 174);
    if (!beeld) return;
    const { ctx, w, h } = beeld;
    ctx.scale(1, h / 174);
    const l = w < 340 ? 42 : 48, r = w - 19, bron = w * .15, plaat = w * .51, scherm = w * .88;
    const y = 49, dik = 6, tussen = 6 + (p.d - .2) * 10, opening = 2 + p.a * 18;
    ctx.fillStyle = kleuren.achtergrond;
    ctx.fillRect(0, 0, w, 91);
    tekst(ctx, 'Bron', bron, 13, 'center');
    tekst(ctx, 'Spleten', plaat, 13, 'center');
    tekst(ctx, 'Scherm', scherm, 13, 'center');
    ctx.fillStyle = '#e0e9f3';
    ctx.fillRect(bron, y - 17, plaat - bron, 34);
    ctx.fillStyle = kleuren.oranje;
    ctx.beginPath();
    ctx.arc(bron, y, 7, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = kleuren.inkt;
    ctx.fillRect(plaat - dik / 2, y - 24, dik, 48);
    ctx.fillRect(scherm - 2, y - 24, 4, 48);
    ctx.fillStyle = kleuren.achtergrond;
    if (p.modus === 'een') ctx.fillRect(plaat - dik / 2, y - opening / 2, dik, opening);
    else {
      for (const richting of [-1, 1]) ctx.fillRect(plaat - dik / 2, y + richting * tussen - opening / 2, dik, opening);
    }
    if (p.modus === 'pad') {
      ctx.fillStyle = kleuren.groen;
      ctx.fillRect(plaat + 7, y - tussen - 2, 4, 4);
      ctx.fillRect(plaat + 7, y + tussen - 2, 4, 4);
    }
    lijn(ctx, plaat + 4, 80, scherm - 3, 80, kleuren.zacht);
    ctx.fillStyle = '#f0f6fb';
    ctx.fillRect((plaat + scherm) / 2 - 24, 71, 48, 17);
    tekst(ctx, getal(p.L) + ' m', (plaat + scherm) / 2, 80, 'center');
    tekst(ctx, 'Detectiescherm van voren', l, 105);
    ctx.fillStyle = '#edf5ff';
    ctx.fillRect(l, 116, r - l, 51);
    lijn(ctx, (l + r) / 2, 116, (l + r) / 2, 167, kleuren.lijn);
    ctx.fillStyle = '#155f8860';
    for (let i = 0; i < Math.min(aantal, maximumStippen); i++) {
      ctx.fillRect(l + (stipX[i] + limiet) * (r - l) / (2 * limiet), 117 + stipY[i] * 47, 2, 2);
    }
  }

  function tekenGrafiek() {
    const vlak = tekenvlak(grafiek, 203);
    if (!vlak) return;
    const histogram = (h, n) => Array.from(h, v => n ? v / (.3 * n) : 0);
    const nu = histogram(telling, aantal);
    const eerder = vergelijking ? histogram(vergelijking.telling, vergelijking.aantal) : [];
    const maximum = Math.max(.1, ...nu, ...eerder, ...(theorie ? verdeling.dichtheid : []),
      ...(theorie && vergelijking ? vergelijking.verdeling.dichtheid : []));
    const stap = maximum > .5 ? .5 : .1;
    const g = assen(vlak, { xMin: -limiet, xMax: limiet, yMax: Math.ceil(maximum / stap) * stap,
      xNaam: 'Positie y (mm)', yNaam: 'Kansdichtheid (mm⁻¹)' });
    function balken(data, kleur, marge) {
      g.ctx.fillStyle = kleur;
      data.forEach((v, i) => {
        const x = g.x(-limiet + i * .3), volgende = g.x(-limiet + (i + 1) * .3);
        g.ctx.fillRect(x + marge, g.y(v), Math.max(1, volgende - x - 2 * marge), g.b - g.y(v));
      });
    }
    balken(nu, '#287ca88a', 0);
    balken(eerder, '#67409a88', .8);
    if (theorie && vergelijking) curve(g, vergelijking.verdeling.dichtheid, -limiet + verdeling.dx / 2,
      verdeling.dx, kleuren.paars, { streep: [5, 3] });
    if (theorie) curve(g, verdeling.dichtheid, -limiet + verdeling.dx / 2, verdeling.dx, kleuren.oranje);
  }

  function teken() {
    tekenOpstelling();
    tekenGolven(p, tijd, punt);
    tekenGrafiek();
    const aperture = (p.a + (p.modus === 'een' ? 0 : p.d)) / 2;
    const fresnel = aperture ** 2 / (p.lambda * 1e-6 * p.L * 1000);
    veldwaarschuwing.hidden = fresnel < .15;
    const v = vergelijking?.p;
    toon([aantal, p.modus === 'coherent' ? getal(faseOrde(1, p.lambda, p.d, p.L), 3) + ' mm' : '—',
      v ? `${getal(vergelijking.aantal)} detecties · ${v.lambda} nm · d ${getal(v.d)} mm · a ${getal(v.a)} mm · L ${getal(v.L)} m · ${modussen.find(([m]) => m === v.modus)[1]}` : '—']);
  }
  bijMaat(ui.beeld, teken);
  werkBij();
  return { ...ui, teken, toon: transport.toon };
}
