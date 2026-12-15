import { deeltjes, golvenreeks, GRENS, H, kleinsteImpulsSpreiding, kleinsteSnelheidSpreiding, macht,
  normaal, som, spreidingVan, toon, toonSpectrum, toonSpreiding } from './onbepaaldheid-model.js';
import { assen, bijMaat, canvas, clip, curve, element, getal, keuze, kleuren, knop, legenda, lijn,
  paneel, schuif, tekenvlak, tekst, uitlezing } from './beeld.js';

const delen = [['toon', '1. Klap en toon'], ['golven', '2. Golven optellen'],
  ['meten', '3. Geen meetfout'], ['deeltje', '4. Elektron of voetbal']];
const P0 = H / 1e-9 * 1e25; // Impuls bij λ = 1 nm, in 10⁻²⁵ kg·m/s.

let audio, bron;
async function speel(dt) {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) throw Error('Geen geluid beschikbaar');
  audio ||= new Context();
  await audio.resume();
  try { bron?.stop(); } catch { /* De vorige toon was al klaar. */ }
  const helft = 6 * dt, buffer = audio.createBuffer(1, Math.ceil(2 * helft * audio.sampleRate), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = .2 * toon(i / audio.sampleRate - helft, dt);
  bron = audio.createBufferSource();
  bron.buffer = buffer;
  bron.connect(audio.destination);
  bron.start();
}

function voorspel(vraag, opties, goed, knoptekst, doe, uitleg) {
  const vak = element('details', 'q-inset');
  const reactie = element('p');
  reactie.setAttribute('role', 'status');
  let verwacht = '';
  vak.append(element('summary', '', 'Voorspel eerst'), element('p', '', vraag),
    keuze('Mijn voorspelling', [['', 'Kies'], ...opties], '', v => { verwacht = v; }).label,
    knop(knoptekst, () => {
      doe();
      reactie.textContent = (verwacht ? verwacht === goed ? '✓ Goed. ' : '✗ Niet goed. ' : '') + uitleg;
    }), reactie);
  return vak;
}

// Vult een blok met regelaars, beelden en bijschrift voor één deel.
function blok(...beelden) {
  const regelaars = element('div'), podium = element('div'), bijschrift = element('div'), zin = element('p');
  zin.setAttribute('aria-live', 'polite');
  podium.append(...beelden);
  return { regelaars, podium, bijschrift, zin, balk: element('div', 'q-actions q-player') };
}

function klapEnToon(p) {
  const tijd = canvas('Geluid in de tijd'), spectrum = canvas('Toonspectrum');
  const deel = blok(tijd, spectrum);
  legenda(deel.bijschrift, ['━', 'Geluid', kleuren.blauw], ['━', 'Tonen in het geluid', kleuren.oranje]);
  const toonWaarden = uitlezing(deel.bijschrift, ['Δt', 'Δf', 'Δt · Δf']);
  deel.bijschrift.append(deel.zin);
  const melding = element('span', 'hand');
  melding.setAttribute('role', 'status');
  deel.balk.append(knop('▶ Luister', () => speel(p.dt / 1000).then(() => { melding.textContent = ''; },
    () => { melding.textContent = 'Geluid werkt hier niet. Je kunt het beeld wel gebruiken.'; }), true), melding);
  const duur = schuif('Spreiding in tijd Δt (ms)', 1, 20, .5, p.dt, v => { p.dt = v; teken(); }, v => getal(v, 1) + ' ms');
  const zet = v => { p.dt = v; duur.zet(v); teken(); };
  const snel = element('div', 'q-actions');
  snel.append(knop('Klap (1 ms)', () => zet(1)), knop('Toon (20 ms)', () => zet(20)));
  deel.regelaars.append(duur.label, snel, voorspel('Je maakt het geluid korter. Wat gebeurt er met het spectrum?',
    [['breder', 'Het wordt breder'], ['smaller', 'Het wordt smaller'], ['gelijk', 'Het blijft gelijk']], 'breder',
    'Maak het geluid korter', () => zet(Math.max(1, Math.round(p.dt) / 2)),
    'Een korter geluid bevat meer verschillende tonen. Het spectrum wordt dus breder.'));
  function teken() {
    const dt = p.dt / 1000, df = toonSpreiding(dt);
    toonWaarden([getal(p.dt, 1) + ' ms', getal(df, df < 10 ? 1 : 0) + ' Hz', '1/(4π) ≈ 0,08']);
    const zin = p.dt <= 3 ? 'Je hoort een klik. Het tijdstip is scherp, de toonhoogte niet.'
      : p.dt >= 12 ? 'Je hoort een toon. De toonhoogte is scherper, het tijdstip minder.'
        : 'Korter geluid geeft een breder spectrum. Langer geluid geeft een smaller spectrum.';
    if (deel.zin.textContent !== zin) deel.zin.textContent = zin;
    tijd.setAttribute('aria-label', `Geluid van 440 Hz in de tijd. Δt is ${getal(p.dt, 1)} ms.`);
    spectrum.setAttribute('aria-label', `Toonspectrum met een piek bij 440 Hz. Δf is ${getal(df, 1)} Hz.`);
    const boven = tekenvlak(tijd, 170), onder = tekenvlak(spectrum, 170);
    if (!boven || !onder) return;
    const g = assen(boven, { xMin: -60, xMax: 60, yMin: -1, yMax: 1, xNaam: 'Tijd (ms)', yNaam: 'Uitwijking (relatief)' });
    curve(g, Float32Array.from({ length: 2401 }, (_, i) => toon((i / 20 - 60) / 1000, dt)), -60, .05, kleuren.blauw);
    const s = assen(onder, { xMin: 0, xMax: 880, yMax: 1, xNaam: 'Frequentie (Hz)', yNaam: 'Sterkte (relatief)' });
    curve(s, Float32Array.from({ length: 881 }, (_, i) => toonSpectrum(i, dt)), 0, 1, kleuren.oranje, { vul: true });
  }
  return { ...deel, teken };
}

function golvenOptellen(p) {
  const los = canvas('Losse golven'), totaal = canvas('Som van de golven'), impuls = canvas('Impuls van elke golf');
  const deel = blok(los, totaal, impuls);
  legenda(deel.bijschrift, ['━', 'Losse golven', kleuren.blauw], ['━', 'Som', kleuren.oranje], ['▮', 'Aandeel van elke golf', kleuren.paars]);
  const toonWaarden = uitlezing(deel.bijschrift, ['Golflengtes', 'Δp (kg·m/s)', 'Kleinste Δx']);
  deel.bijschrift.append(deel.zin);
  const aantal = schuif('Aantal golven', 1, 15, 2, p.aantal, v => { p.aantal = v; teken(); }, v => getal(v, 0));
  const breed = schuif('Spreiding in impuls (% van p)', 4, 20, 1, p.breed, v => { p.breed = v; teken(); }, v => getal(v, 0) + '%');
  deel.regelaars.append(aantal.label, breed.label, voorspel('Je wilt een smallere piek. Wat heb je dan nodig?',
    [['meer', 'Meer verschil in golflengte'], ['minder', 'Minder verschil in golflengte'], ['een', 'Precies één golflengte']], 'meer',
    'Maak het verschil groter', () => {
      p.aantal = 15; p.breed = Math.min(20, Math.max(8, p.breed * 2));
      aantal.zet(p.aantal); breed.zet(p.breed); teken();
    }, 'Golven met meer verschil in golflengte doven elkaar dichter bij de piek uit. De piek wordt smaller.'));
  function teken() {
    const reeks = golvenreeks(p.aantal, p.breed / 100), { golven, dp, herhaling } = reeks;
    const eerste = 1 / golven.at(-1).p, laatste = 1 / golven[0].p;
    toonWaarden([p.aantal === 1 ? '1 nm' : getal(eerste) + ' tot ' + getal(laatste) + ' nm',
      dp ? macht(dp * P0 * 1e-25) : '0', dp ? getal(1 / (4 * Math.PI * dp)) + ' nm' : 'geen grens']);
    const zin = p.aantal === 1 ? 'Eén golflengte: de golf is overal even sterk. Er is geen bepaalde plaats.'
      : herhaling < 8.5 ? 'Met weinig golven komt de piek verderop terug. Voeg meer golven toe.'
        : 'In het midden versterken de golven elkaar. Verder weg doven ze elkaar uit.';
    if (deel.zin.textContent !== zin) deel.zin.textContent = zin;
    los.setAttribute('aria-label', p.aantal === 1 ? 'Eén golf met golflengte 1 nm.' : `${p.aantal} losse golven met verschillende golflengtes.`);
    totaal.setAttribute('aria-label', 'Som van de golven. ' + zin);
    impuls.setAttribute('aria-label', `Staafdiagram met de impuls van ${p.aantal === 1 ? 'één golf' : p.aantal + ' golven'}.`);
    const a = tekenvlak(los, 170), b = tekenvlak(totaal, 165), c = tekenvlak(impuls, 130);
    if (!a || !b || !c) return;
    const n = 801, dx = 16 / (n - 1), xAs = { xMin: -8, xMax: 8, xNaam: 'Positie x (nm)' };
    const l = 48, r = a.w - 19, rij = (a.h - 22) / golven.length;
    tekst(a.ctx, 'Losse golven', l, 9);
    golven.forEach(({ p: q }, i) => {
      const hoog = 22 + (i + .5) * rij, uitslag = Math.min(16, rij * .42);
      curve({ ctx: a.ctx, x: x => l + (x + 8) / 16 * (r - l), y: y => hoog - y * uitslag },
        Float32Array.from({ length: n }, (_, j) => Math.cos(2 * Math.PI * q * (j * dx - 8))), -8, dx, kleuren.blauw);
    });
    const g = assen(b, { ...xAs, yMin: -1, yMax: 1, yNaam: 'Som (relatief)' });
    curve(g, Float32Array.from({ length: n }, (_, j) => som(j * dx - 8, reeks)), -8, dx, kleuren.oranje);
    const s = assen(c, { xMin: 0, xMax: 10, yMax: 1, yStappen: 1, xNaam: 'Impuls p = h/λ (10⁻²⁵ kg·m/s)', yNaam: 'Aandeel (relatief)' });
    for (const { p: q, gewicht } of golven) lijn(s.ctx, s.x(q * P0), s.b, s.x(q * P0), s.y(gewicht), kleuren.paars, 4);
  }
  return { ...deel, teken };
}

function geenMeetfout(p) {
  const plaats = canvas('Plaatsmetingen'), impuls = canvas('Impulsmetingen');
  const deel = blok(plaats, impuls);
  legenda(deel.bijschrift, ['▮', 'Gemeten plaats', kleuren.blauw], ['▮', 'Gemeten impuls', kleuren.paars], ['━', 'Verwacht', kleuren.oranje]);
  const toonWaarden = uitlezing(deel.bijschrift, ['Elektronen', 'Gemeten Δx', 'Gemeten Δp (kg·m/s)', 'Δx · Δp (J·s)']);
  deel.bijschrift.append(deel.zin);
  let xen = [], pen = [];
  function meet(aantal) {
    for (let i = 0; i < aantal; i++) {
      if (xen.length <= pen.length) xen.push(normaal() * p.dx);
      else pen.push(normaal() * kleinsteImpulsSpreiding(p.dx * 1e-9) * 1e25);
    }
  }
  const wis = () => { xen = []; pen = []; };
  deel.balk.append(knop('Meet 1000 elektronen', () => { wis(); meet(1000); teken(); }, true),
    knop('+1 elektron', () => { meet(1); teken(); }), knop('Wis metingen', () => { wis(); teken(); }));
  const breedte = schuif('Voorbereide spreiding Δx (nm)', .1, .5, .05, p.dx, v => { p.dx = v; wis(); teken(); });
  deel.regelaars.append(breedte.label,
    element('p', 'hand', 'Elk elektron wordt op dezelfde manier voorbereid en één keer gemeten: óf de plaats, óf de impuls.'),
    voorspel('Je bereidt de elektronen smaller voor. Wat gebeurt er met de impulsmetingen?',
      [['meer', 'Ze liggen verder uit elkaar'], ['minder', 'Ze liggen dichter bij elkaar'], ['gelijk', 'Ze blijven gelijk']], 'meer',
      'Bereid smaller voor en meet', () => {
        p.dx = Math.max(.1, Math.round(p.dx * 10) / 20);
        breedte.zet(p.dx); wis(); meet(1000); teken();
      }, 'Een kleinere Δx geeft een grotere Δp. Geen enkel elektron is twee keer gemeten. Het is dus geen storing door de eerste meting.'));
  if (p.metingen) meet(p.metingen);
  function histogram(node, waarden, grens, sigma, kleur, xNaam, yNaam) {
    const vlak = tekenvlak(node, 178);
    if (!vlak) return;
    const bins = 41, stap = 2 * grens / bins, tel = new Array(bins).fill(0);
    for (const v of waarden) { const i = Math.floor((v + grens) / stap); if (i >= 0 && i < bins) tel[i]++; }
    const verwacht = x => waarden.length * stap / (sigma * Math.sqrt(2 * Math.PI)) * Math.exp(-((x / sigma) ** 2) / 2);
    const nodig = Math.max(10, verwacht(0) * 1.1, ...tel), g = assen(vlak, { xMin: -grens, xMax: grens,
      yMax: [10, 20, 40, 60, 80, 100, 160, 200, 300].find(v => v >= nodig) || 500, xNaam, yNaam });
    clip(g, () => {
      g.ctx.fillStyle = kleur;
      tel.forEach((v, i) => g.ctx.fillRect(g.x(-grens + i * stap) + .5, g.y(v), g.x(stap) - g.x(0) - 1, g.b - g.y(v)));
      if (waarden.length >= 50) {
        curve(g, Float32Array.from({ length: 321 }, (_, i) => verwacht(-grens + i * grens / 160)), -grens, grens / 160, kleuren.oranje);
      }
    });
  }
  function teken() {
    const dx = spreidingVan(xen), dp = spreidingVan(pen), genoeg = pen.length >= 50;
    toonWaarden([String(xen.length + pen.length), genoeg ? getal(dx, 3) + ' nm' : '—',
      genoeg ? macht(dp * 1e-25) : '—', genoeg ? macht(dx * dp * 1e-34) : '—']);
    const zin = !xen.length ? 'Er is nog niets gemeten.' : !genoeg ? 'Elke meting geeft een andere uitkomst. Meet meer elektronen om de spreiding te zien.'
      : `${getal(xen.length, 0)} keer plaats en ${getal(pen.length, 0)} keer impuls gemeten. De kleinste waarde van Δx · Δp is ${macht(GRENS)} J·s. Door toeval wijkt je meting daar iets van af.`;
    if (deel.zin.textContent !== zin) deel.zin.textContent = zin;
    plaats.setAttribute('aria-label', `Histogram van ${xen.length} plaatsmetingen.` + (genoeg ? ` Spreiding ${getal(dx, 3)} nm.` : ''));
    impuls.setAttribute('aria-label', `Histogram van ${pen.length} impulsmetingen.` + (genoeg ? ` Spreiding ${macht(dp * 1e-25)} kg·m/s.` : ''));
    histogram(plaats, xen, 1.6, p.dx, kleuren.blauw, 'Gemeten plaats (nm)', 'Aantal');
    histogram(impuls, pen, 16, kleinsteImpulsSpreiding(p.dx * 1e-9) * 1e25, kleuren.paars, 'Gemeten impuls (10⁻²⁵ kg·m/s)', 'Aantal');
  }
  return { ...deel, teken };
}

function elektronOfVoetbal(p) {
  // Alleen gekozen deeltjes staan in beeld. Zo verklapt het beeld de voorspelling niet.
  const gezien = new Set(['elektron']);
  const schaal = canvas('Kleinste spreiding in snelheid');
  const deel = blok(schaal);
  const toonWaarden = uitlezing(deel.bijschrift, ['Massa', 'Kleinste Δp (kg·m/s)', 'Kleinste Δv']);
  deel.bijschrift.append(deel.zin);
  const soort = keuze('Deeltje', deeltjes.map(d => [d.id, d.naam]), p.deeltje, v => { p.deeltje = v; teken(); });
  const uitleg = element('details', 'info'), kop = element('div', 'kop');
  const vraagteken = element('summary'), teken1 = element('span', '', '?');
  vraagteken.setAttribute('aria-label', 'Uitleg over h/(4π) en ℏ/2');
  teken1.setAttribute('aria-hidden', 'true');
  vraagteken.append(teken1);
  uitleg.append(vraagteken, element('p', '', 'De constante ℏ (h-streep) is h/(2π). Daarom is h/(4π) hetzelfde als ℏ/2. In het onderdeel Golfpakket zie je de vorm met ℏ.'));
  kop.append(element('strong', '', 'Δx · Δp ≥ h/(4π)'), uitleg);
  deel.regelaars.append(kop, soort.label,
    schuif('Spreiding in plaats Δx (nm)', .05, 1, .05, p.plaats, v => { p.plaats = v; teken(); }).label,
    voorspel('Een elektron en een voetbal hebben dezelfde Δx. Welke heeft de grootste Δv?',
      [['elektron', 'Het elektron'], ['voetbal', 'De voetbal'], ['gelijk', 'Even groot']], 'elektron',
      'Vergelijk met de voetbal', () => { p.deeltje = soort.invoer.value = 'voetbal'; teken(); },
      'De kleinste Δp is gelijk. Er geldt Δv = Δp/m. Het lichte elektron krijgt dus een veel grotere Δv.'));
  function teken() {
    gezien.add(p.deeltje);
    const gekozen = deeltjes.find(d => d.id === p.deeltje), dx = p.plaats * 1e-9;
    const dv = kleinsteSnelheidSpreiding(dx, gekozen.massa);
    toonWaarden([gekozen.id === 'voetbal' ? '0,43 kg' : macht(gekozen.massa, 3) + ' kg', macht(kleinsteImpulsSpreiding(dx)), macht(dv) + ' m/s']);
    const zin = gekozen.id === 'elektron' ? 'Bij een elektron is dit honderden kilometers per seconde of nog meer. In een atoom is dat heel belangrijk.'
        .replace('honderden', dv < 1e5 ? 'tientallen' : 'honderden')
      : gekozen.id === 'proton' ? 'Een proton is zwaarder dan een elektron. De kleinste Δv is daardoor ruim 1800 keer zo klein.'
        : 'Deze Δv is veel te klein om ooit te merken.';
    if (deel.zin.textContent !== zin) deel.zin.textContent = zin;
    schaal.setAttribute('aria-label', 'Kleinste Δv op een schaal met machten van tien. ' +
      deeltjes.filter(d => gezien.has(d.id)).map(d => `${d.naam}: ${macht(kleinsteSnelheidSpreiding(dx, d.massa))} m/s`).join('. ') + '.');
    const vlak = tekenvlak(schaal, 290);
    if (!vlak) return;
    const { ctx, w, h } = vlak, l = 22, r = w - 22, t = 26, b = h - 40;
    const x = v => l + (Math.log10(v) + 26) / 34 * (r - l);
    tekst(ctx, 'Kleinste Δv. Elke stap is 10 000 keer zo groot.', l - 8, 9);
    for (let e = -24; e <= 8; e += 4) {
      lijn(ctx, x(10 ** e), t, x(10 ** e), b, kleuren.raster);
      if (w > 430 || e % 8 === 0) tekst(ctx, '10' + macht(10 ** e).split('10').at(-1), x(10 ** e), b + 12, 'center');
    }
    tekst(ctx, 'Snelheid (m/s)', r, h - 8, 'right');
    ctx.setLineDash([5, 3]);
    lijn(ctx, x(1.4), t, x(1.4), b, kleuren.groen, 1.5);
    ctx.setLineDash([]);
    tekst(ctx, 'wandelen', x(1.4) - 5, b - 8, 'right');
    deeltjes.forEach((d, i) => {
      if (!gezien.has(d.id)) return;
      const waarde = kleinsteSnelheidSpreiding(dx, d.massa), y = t + 24 + i * (b - t - 46) / 3;
      const actief = d === gekozen, kleur = actief ? kleuren.oranje : kleuren.zacht, rechts = x(waarde) > w / 2;
      lijn(ctx, l, y, x(waarde), y, actief ? kleur : kleuren.lijn, actief ? 3 : 1.5);
      ctx.beginPath();
      ctx.arc(x(waarde), y, actief ? 7 : 5, 0, 2 * Math.PI);
      ctx.fillStyle = kleur;
      ctx.fill();
      const naam = (actief ? '► ' : '') + d.naam, breed = ctx.measureText(naam).width;
      const links = rechts ? Math.min(x(waarde) - 12, r) - breed : x(waarde) + 12;
      ctx.fillStyle = '#fff';
      ctx.fillRect(links - 2, y - 20, breed + 4, 16);
      tekst(ctx, naam, links, y - 12);
    });
  }
  return { ...deel, teken };
}

export function onbepaaldheid(voorbeeld = {}, _selecteerOrbitaal, naarOnderdeel) {
  const ui = paneel();
  const p = { deel: 'toon', dt: 8, aantal: 5, breed: 10, dx: .3, metingen: 0, deeltje: 'elektron', plaats: .1, ...voorbeeld };
  const makers = { toon: klapEnToon, golven: golvenOptellen, meten: geenMeetfout, deeltje: elektronOfVoetbal };
  const gemaakt = new Map(), plek = element('div'), balkplek = element('div');
  ui.beeld.prepend(balkplek);
  function huidig() {
    if (!gemaakt.has(p.deel)) gemaakt.set(p.deel, makers[p.deel](p));
    return gemaakt.get(p.deel);
  }
  function wissel() {
    const deel = huidig();
    plek.replaceChildren(deel.regelaars);
    ui.podium.replaceChildren(deel.podium);
    ui.bijschrift.replaceChildren(deel.bijschrift);
    balkplek.replaceChildren(...(deel.balk.childElementCount ? [deel.balk] : []));
    deel.teken();
  }
  ui.regelaars.append(keuze('Deel', delen, p.deel, v => { p.deel = v; wissel(); }).label, plek);
  if (naarOnderdeel) {
    const verder = element('details', 'q-inset'), knoppen = element('div', 'q-actions');
    for (const [id, naam] of [['spleten', 'Spleet smaller maken'], ['golfpakket', 'Golfpakket met Ψ'], ['put', 'Deeltje opsluiten']]) {
      knoppen.append(knop(naam, () => naarOnderdeel(id)));
    }
    verder.append(element('summary', '', 'Verder onderzoeken'), element('p', '',
      'Kies bij de spleten de opstelling Eén spleet. Maak de spleet smaller en bekijk het patroon. Bij een deeltje in een put zie je dat opsluiten energie kost.'), knoppen);
    ui.regelaars.append(verder);
  }
  const teken = () => huidig().teken();
  bijMaat(ui.beeld, teken);
  wissel();
  return { ...ui, teken };
}
