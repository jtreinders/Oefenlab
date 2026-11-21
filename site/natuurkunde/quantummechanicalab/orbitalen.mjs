import { orbitaalGolf, radialeKnopen, radialeVerdeling, straalVoor, trekPunt, REEEL } from './orbitaalmodel.mjs';
import { assen, bijMaat, canvas, kleuren, curve, element, getal, keuze, legenda, lijn, paneel,
  schuif, tekenvlak, tekst } from './beeld.mjs';

const opties = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2]];
const naam = ([n, l]) => n + 'spd'[l];
const namen = opties.map((p, i) => [i, naam(p)]);
const varianten = l => REEEL[l].map((o, i) => [i, o.naam || 'Bolvorm (s)']);
const lengte = 270;

export function orbitalen(voorbeeld = {}) {
  const ui = paneel();
  const vak = element('div', 'q-orbit');
  const radial = canvas('Radiale kansdichtheid als functie van de afstand tot de kern');
  const panelen = [0, 1].map(i => {
    const box = element('div');
    const titel = element('h3');
    const vlak = canvas('Draaibaar driedimensionaal orbitaal');
    vlak.classList.add('q-rotate');
    box.append(titel, vlak);
    vak.append(box);
    box.hidden = i === 1;
    return { box, titel, vlak };
  });
  ui.podium.append(vak, radial);
  const uitleg = element('p');
  const bedieningshint = element('p');
  ui.bijschrift.append(uitleg, bedieningshint);
  const cache = new Map(), sneden = new Map();
  let selectie = 0, variant = 0, ander = -1, andereVariant = 0;
  let Z = voorbeeld.Z || 1, richting = 28, helling = 21, zoom = 1, modus = 'wolk', knopen = false, licht = 0;
  const linksVoorbeeld = voorbeeld.selectie;
  if (linksVoorbeeld >= 0 && linksVoorbeeld < opties.length) selectie = linksVoorbeeld;
  if (voorbeeld.variant != null && REEEL[opties[selectie][1]][voorbeeld.variant]) variant = voorbeeld.variant;
  if (voorbeeld.modus) modus = voorbeeld.modus;
  if (voorbeeld.knopen) knopen = true;

  const variantKeuze = keuze('Ruimtelijke vorm', varianten(opties[selectie][1]), variant,
    v => { variant = +v; teken(); });
  const andereVorm = keuze('Ruimtelijke vorm vergelijking', varianten(0), andereVariant,
    v => { andereVariant = +v; teken(); });
  andereVorm.label.hidden = true;
  const orbitaalKeuze = keuze('Orbitaal', namen, selectie, v => selecteer({ selectie: +v, variant: 0, Z }));
  const zSchuif = schuif('Kernlading Z (één elektron)', 1, 4, 1, Z, v => { Z = v; teken(); });
  function selecteer(invoer) {
    ({ selectie, variant, Z } = invoer);
    orbitaalKeuze.invoer.value = selectie;
    variantKeuze.vul(varianten(opties[selectie][1]), variant);
    zSchuif.zet(Z);
    teken();
  }
  ui.regelaars.append(orbitaalKeuze.label, variantKeuze.label,
    keuze('Vergelijk met', [[-1, 'Geen vergelijking'], ...namen], ander, v => {
      ander = +v;
      andereVariant = 0;
      andereVorm.label.hidden = ander < 0;
      panelen[1].box.hidden = ander < 0;
      vak.classList.toggle('compare', ander >= 0);
      if (ander >= 0) andereVorm.vul(varianten(opties[ander][1]), andereVariant);
      teken();
    }).label, andereVorm.label,
    keuze('Weergave', [['wolk', '3D-kanswolk'], ['snede', 'Doorsnede van |Ψ|²'], ['fase', 'Doorsnede van Ψ']],
      modus, v => { modus = v; updateZichtbaarheid(); teken(); }).label,
    keuze('Knoopoppervlakken', [['nee', 'Verbergen'], ['ja', 'Tonen']], knopen ? 'ja' : 'nee',
      v => { knopen = v === 'ja'; teken(); }).label,
    zSchuif.label,
    schuif('Zoom', .7, 2.5, .05, zoom, v => { zoom = v; teken(); }, v => getal(v) + '×').label);

  const draai = schuif('Draai horizontaal (°)', -180, 180, 1, richting, v => { richting = v; teken(); });
  const kantel = schuif('Kantel (°)', -90, 90, 1, helling, v => { helling = v; teken(); });
  const snede = keuze('Vlak van de doorsnede', [['0', 'xz'], ['1', 'yz'], ['2', 'xy']], licht,
    v => { licht = +v; teken(); });
  ui.regelaars.append(draai.label, kantel.label, snede.label);
  function updateZichtbaarheid() {
    draai.label.hidden = kantel.label.hidden = modus !== 'wolk';
    snede.label.hidden = modus === 'wolk';
    bedieningshint.textContent = modus === 'wolk' ? 'Sleep om te draaien of gebruik de schuifregelaars. Oranje staat voor Ψ > 0 en blauw voor Ψ < 0.' :
      modus === 'fase' ? 'Oranje is Ψ > 0. Blauw is Ψ < 0. De tint toont de grootte van Ψ.' :
      'Donkerder betekent een grotere plaatselijke kansdichtheid binnen deze doorsnede. Iedere doorsnede heeft een eigen kleurschaal.';
  }
  updateZichtbaarheid();
  legenda(ui.bijschrift, ['━', 'Radiale verdeling', kleuren.oranje], ['┄', 'Radiale vergelijking en knoopoppervlakken', kleuren.paars]);
  let geplandeRotatie = 0;
  for (const { vlak } of panelen) {
    let vorige;
    vlak.addEventListener('pointerdown', event => {
      if (modus !== 'wolk' || vorige) return;
      vlak.setPointerCapture(event.pointerId);
      vorige = event;
    });
    vlak.addEventListener('pointermove', event => {
      if (vorige?.pointerId !== event.pointerId) return;
      richting = ((richting + (event.clientX - vorige.clientX) * .6 + 540) % 360) - 180;
      helling = Math.min(90, Math.max(-90, helling + (event.clientY - vorige.clientY) * .6));
      vorige = event;
      draai.zet(richting);
      kantel.zet(helling);
      if (!geplandeRotatie) geplandeRotatie = requestAnimationFrame(() => {
        geplandeRotatie = 0;
        teken();
      });
    });
    vlak.addEventListener('lostpointercapture', () => { vorige = null; });
  }

  // De steekproef blijft bij draaien, zoomen en terugkeren naar hetzelfde orbitaal gelijk.
  function punten(n, l, i) {
    const sleutel = [n, l, i].join();
    if (!cache.has(sleutel)) {
      let toestand = n * 11351 + l * 317 + i * 83;
      const trek = () => {
        toestand = (Math.imul(toestand, 1664525) + 1013904223) >>> 0;
        return toestand / 2 ** 32;
      };
      cache.set(sleutel, Array.from({ length: 4800 }, () => trekPunt(n, l, i, trek)));
    }
    return cache.get(sleutel);
  }

  function wolk(beeld, n, l, i, grens) {
    const { ctx, w, h } = beeld;
    const cosA = Math.cos(richting * Math.PI / 180), sinA = Math.sin(richting * Math.PI / 180);
    const cosB = Math.cos(helling * Math.PI / 180), sinB = Math.sin(helling * Math.PI / 180);
    const schaal = Math.min(w, h) * .43 * zoom / grens;
    const project = (x, y, z) => {
      const u = x * cosA - y * sinA, v = y * cosA + x * sinA;
      const diepte = v * cosB + z * sinB;
      const perspectief = 1 / (1 + .20 * diepte / (grens + Math.abs(diepte)));
      return [w / 2 + u * schaal * perspectief, h / 2 - (z * cosB - v * sinB) * schaal * perspectief];
    };
    const oorsprong = project(0, 0, 0);
    [[1, 0, 0, 'x'], [0, 1, 0, 'y'], [0, 0, 1, 'z']].forEach(([x, y, z, label]) => {
      const eind = project(x * grens, y * grens, z * grens);
      lijn(ctx, ...oorsprong, ...eind, kleuren.lijn);
      tekst(ctx, label, ...eind);
    });
    function tekenPunten(teken, kleur) {
      ctx.fillStyle = kleur;
      for (const p of punten(n, l, i)) {
        if (p.teken !== teken) continue;
        const [x, y] = project(p.x / Z, p.y / Z, p.z / Z);
        ctx.fillRect(x, y, 1.7, 1.7);
      }
    }
    tekenPunten(-1, '#155f8858');
    tekenPunten(1, '#b73b0a55');
    if (knopen) {
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = kleuren.paars;
      ctx.setLineDash([4, 3]);
      for (const cirkel of knoopLijnen(n, l, i, grens, Z)) {
        ctx.beginPath();
        for (let stap = 0; stap <= 90; stap++) {
          const punt = project(...cirkel(stap / 90 * 2 * Math.PI));
          if (stap) ctx.lineTo(...punt);
          else ctx.moveTo(...punt);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    lijn(ctx, 14, h - 17, 14 + grens * schaal / 3, h - 17, kleuren.inkt, 2);
    tekst(ctx, getal(grens / 3) + ' a₀ (bij kern)', 14, h - 8);
  }

  function doorsnede(beeld, n, l, i, grens) {
    const { ctx, w, h } = beeld;
    const breedte = Math.min(w - 8, h - 26);
    const sleutel = [n, l, i, Z, modus, grens, licht, zoom].join();
    let buffer = sneden.get(sleutel);
    if (!buffer) {
      const golf = orbitaalGolf(n, l, i, Z);
      const pixels = 200;
      buffer = element('canvas');
      buffer.width = buffer.height = pixels;
      const bmp = buffer.getContext('2d');
      const image = bmp.createImageData(pixels, pixels);
      const waarden = new Float64Array(pixels ** 2);
      let maximum = 0;
      for (let y = 0; y < pixels; y++) for (let x = 0; x < pixels; x++) {
        const a = (2 * x / (pixels - 1) - 1) * grens / zoom;
        const b = (1 - 2 * y / (pixels - 1)) * grens / zoom;
        const psi = licht === 0 ? golf(a, 0, b) : licht === 1 ? golf(0, a, b) : golf(a, b, 0);
        waarden[y * pixels + x] = modus === 'fase' ? psi : psi ** 2;
        maximum = Math.max(maximum, Math.abs(waarden[y * pixels + x]));
      }
      waarden.forEach((v, j) => {
        const sterk = maximum > 0 ? (Math.abs(v) / maximum) ** .42 : 0;
        const kleur = v >= 0 ? [183, 59, 10] : [21, 95, 136];
        for (let c = 0; c < 3; c++) image.data[j * 4 + c] = 250 + sterk * (kleur[c] - 250);
        image.data[j * 4 + 3] = 255;
      });
      bmp.putImageData(image, 0, 0);
      if (sneden.size >= 12) sneden.delete(sneden.keys().next().value);
      sneden.set(sleutel, buffer);
    }
    const half = breedte / 2;
    ctx.drawImage(buffer, w / 2 - half, h / 2 - half, breedte, breedte);
    tekst(ctx, ['x', 'y', 'x'][licht], w / 2 + half - 11, h / 2 + half + 8);
    tekst(ctx, ['z', 'z', 'y'][licht], w / 2 - half + 2, h / 2 - half + 9);
    tekst(ctx, '±' + getal(grens / zoom) + ' a₀', w / 2, h - 6, 'center');
    if (knopen) {
      ctx.lineWidth = 1;
      ctx.strokeStyle = kleuren.paars;
      ctx.setLineDash([4, 3]);
      for (const r of radialeKnopen(n, l, Z)) {
        if (r > grens / zoom) continue;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, r * half * zoom / grens, 0, 2 * Math.PI);
        ctx.stroke();
      }
      const assenInVlak = [[0, 2], [1, 2], [0, 1]][licht];
      for (const normaal of vlakNormalen(l, i)) {
        const [a, b] = assenInVlak.map(as => normaal[as]);
        if (!a && !b) {
          tekst(ctx, 'Hele doorsnede is een knoopvlak', w / 2, h / 2, 'center');
          continue;
        }
        const q = Math.max(Math.abs(a), Math.abs(b));
        lijn(ctx, w / 2 - b * half / q, h / 2 - a * half / q,
          w / 2 + b * half / q, h / 2 + a * half / q, kleuren.paars);
      }
      if (l === 2 && i === 4 && licht !== 2) {
        for (const s of [-1, 1]) lijn(ctx, w / 2 - half, h / 2 - s * half / Math.SQRT2,
          w / 2 + half, h / 2 + s * half / Math.SQRT2, kleuren.paars);
      }
      ctx.setLineDash([]);
    }
  }

  function teken() {
    const items = [[selectie, variant], ...(ander >= 0 ? [[ander, andereVariant]] : [])];
    const grens = Math.max(...items.map(([s]) => straalVoor(...opties[s], .975)));
    const factoren = [];
    items.forEach(([s, i], index) => {
      const [n, l] = opties[s], label = naam([n, l]) + (l ? ' ' + REEEL[l][i].naam : '');
      const { vlak, titel } = panelen[index];
      const nodes = radialeKnopen(n, l, Z);
      titel.textContent = label;
      vlak.classList.toggle('q-rotate', modus === 'wolk');
      vlak.setAttribute('aria-label', `${label}, ${modus === 'wolk' ? '3D-kanswolk' : 'doorsnede'}, ${nodes.length} radiale knopen en ${l} hoekknopen.`);
      factoren.push(label + ' · ' + nodes.length + ' radiale en ' + l + ' hoekknopen' +
        (nodes.length ? ' · r = ' + nodes.map(r => getal(r)).join(' / ') + ' a₀' : ''));
      const beeld = tekenvlak(vlak, lengte);
      if (!beeld) return;
      beeld.ctx.fillStyle = kleuren.achtergrond;
      beeld.ctx.fillRect(0, 0, beeld.w, beeld.h);
      if (modus === 'wolk') wolk(beeld, n, l, i, grens);
      else doorsnede(beeld, n, l, i, grens);
    });
    uitleg.textContent = factoren.join(' • ');
    const vlak = tekenvlak(radial, 159);
    if (!vlak) return;
    const tabellen = items.map(([s]) => radialeVerdeling(...opties[s]));
    const max = Math.max(...tabellen.flatMap(t => t.p)) * Z;
    const xMax = Math.ceil(grens * 1.25);
    const g = assen(vlak, { xMin: 0, xMax, yMax: max * 1.08,
      xNaam: 'Afstand r (a₀)', yNaam: 'Radiale kansdichtheid (a₀⁻¹)' });
    tabellen.forEach((t, i) => {
      const waarden = t.p.slice(0, 1 + Math.floor(xMax * Z / t.dr)).map(p => p * Z);
      curve(g, waarden, 0, t.dr / Z, i ? kleuren.paars : kleuren.oranje, { streep: i ? [5, 3] : [] });
    });
  }
  bijMaat(ui.beeld, teken);
  return { ...ui, teken, selecteer };
}

function vlakNormalen(l, i) {
  const assen = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  if (l === 1) return [assen[i]];
  if (l === 2) return [[assen[0], assen[1]], [assen[0], assen[2]], [assen[1], assen[2]],
    [[1, -1, 0], [1, 1, 0]], []][i];
  return [];
}

function knoopLijnen(n, l, i, grens, Z) {
  const lijnen = [];
  for (const r of radialeKnopen(n, l, Z)) {
    lijnen.push(t => [r * Math.cos(t), r * Math.sin(t), 0],
      t => [r * Math.cos(t), 0, r * Math.sin(t)], t => [0, r * Math.cos(t), r * Math.sin(t)]);
  }
  for (const [x, y, z] of vlakNormalen(l, i)) {
    const q = Math.hypot(x, y);
    if (z) lijnen.push(t => [grens * Math.cos(t), grens * Math.sin(t), 0]);
    else lijnen.push(t => [-y / q * grens * Math.cos(t), x / q * grens * Math.cos(t), grens * Math.sin(t)]);
  }
  if (l === 2 && i === 4) {
    for (const z of [-1, 1]) {
      lijnen.push(t => [grens * Math.cos(t) * Math.sqrt(2 / 3), grens * Math.sin(t) * Math.sqrt(2 / 3), z * grens / Math.sqrt(3)]);
      for (let j = 0; j < 8; j++) {
        const t = j * Math.PI / 4;
        lijnen.push(s => {
          const r = grens * (s <= Math.PI ? s : 2 * Math.PI - s) / Math.PI;
          return [r * Math.cos(t) * Math.sqrt(2 / 3), r * Math.sin(t) * Math.sqrt(2 / 3), z * r / Math.sqrt(3)];
        });
      }
    }
  }
  return lijnen;
}
