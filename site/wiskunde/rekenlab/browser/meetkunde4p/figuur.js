// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { letters, orienteer, randNamen, rechthoek, verschil, zijden } from './geometrie.js';

const breedte = 320;
const hoogte = 214;
const svgNS = 'http://www.w3.org/2000/svg';

function svgElement(tag, attributen = {}) {
  const node = document.createElementNS(svgNS, tag);
  for (const [naam, waarde] of Object.entries(attributen)) node.setAttribute(naam, waarde);
  return node;
}

function lijn([a, b], klasse) {
  return svgElement('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: klasse });
}

function label(waarde, [x, y], klasse = '') {
  const tekst = svgElement('text', { x, y, class: klasse });
  tekst.textContent = waarde;
  return tekst;
}

const midden = ([a, b]) => a.map((x, i) => (x + b[i]) / 2);
const eenheidsvector = v => v.map(x => x / Math.hypot(...v));
const opAfstand = (a, v, d) => a.map((x, i) => x + v[i] * d);

function hoekboog(svg, [a, top, b], hoek, plaatsTekst) {
  const eerste = verschil(a, top);
  const tweede = verschil(b, top);
  const u = eenheidsvector(eerste);
  const v = eenheidsvector(tweede);
  const r = Math.min(hoek.buitenste ? 34 : 20, Math.hypot(...eerste) * .38, Math.hypot(...tweede) * .38);
  const start = opAfstand(top, u, r);
  const eind = opAfstand(top, v, r);
  const sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
  svg.append(svgElement('path', {
    d: `M ${start.join(' ')} A ${r} ${r} 0 0 ${sweep} ${eind.join(' ')}`, class: 'hoekboog'
  }));
  if (hoek.naam) {
    const richting = eenheidsvector(u.map((x, i) => x + v[i]));
    const afstand = hoek.buitenste ? 49 : (hoek.naam === 'Y' ? r + 14 : r + 11);
    const posities = [afstand, afstand + 19, afstand + 31].map(d => opAfstand(top, richting, d));
    plaatsTekst(hoek.naam, posities, 'code', posities[0]);
  }
}

function tekenRooster(svg, [b, h], projecteer) {
  for (let x = 1; x < b; x++) svg.append(lijn([projecteer([x, 0]), projecteer([x, h])], 'roosterlijn'));
  for (let y = 1; y < h; y++) svg.append(lijn([projecteer([0, y]), projecteer([b, y])], 'roosterlijn'));
}

function richtingInGraden(a, b) {
  const [x, y] = verschil(b, a);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

function openingInGraden([a, top, b]) {
  const open = Math.abs(richtingInGraden(top, a) - richtingInGraden(top, b));
  return Math.round(Math.min(open, 360 - open));
}

function extraBeschrijving(punten, lijnen, hoeken, draai, spiegel) {
  const naam = i => letters[i];
  const gericht = p => orienteer(p, draai, spiegel);
  const getal = number => Math.round(number * 10) / 10;
  const lijnBewerking = (segment, label) => {
    const [a, b] = gericht(segment);
    const hoek = Math.round(richtingInGraden(a, b)) % 180;
    const lengte = String(getal(Math.hypot(...verschil(b, a)) / 5)).replace('.', ',');
    return `Lijn ${label}. Richting ${hoek} graden vanaf horizontaal. Lengte ${lengte} vakjes.`;
  };
  const rand = zijden(punten);
  const gemarkeerd = hoeken.length ? hoeken : punten.map((point, i) => ({
    naam: naam(i),
    punten: [punten[(i + punten.length - 1) % punten.length], point, punten[(i + 1) % punten.length]]
  }));
  return [
    ...rand.map((segment, i) => lijnBewerking(segment, naam(i) + naam((i + 1) % rand.length))),
    ...lijnen.map(({ punten: segment, naam }, i) => lijnBewerking(segment, naam || i + 1)),
    ...gemarkeerd.map(({ punten: benen, naam }) => `Opening${naam ? ' bij ' + naam : ''}: ${openingInGraden(benen)} graden.`)
  ];
}

function beschrijf(panel, punten, lijnen, hoeken, draai, spiegel, extraMeetgegevens) {
  if (panel.rooster) {
    const [b, h] = punten[2];
    return [
      'Elk kruis stelt één eenheidsvierkant voor. De regels stellen horizontale rijen voor.',
      ...Array.from({ length: h }, (_, i) => `Rij ${i + 1}. ${'× '.repeat(b).trim()}`)
    ];
  }
  if (extraMeetgegevens) return extraBeschrijving(punten, lijnen, hoeken, draai, spiegel);
  if (panel.draai !== undefined) {
    const punttekst = p => orienteer([p], draai, spiegel)[0].join(', ');
    return [
      'In het assenstelsel loopt x naar rechts en y naar beneden. Beide assen gebruiken dezelfde schaal.',
      ...punten.map((p, i) => `Hoekpunt ${letters[i]} (${punttekst(p)}).`),
      ...lijnen.map(({ naam, punten: p }, i) => `Lijn ${naam || i + 1} loopt van (${punttekst(p[0])}) naar (${punttekst(p[1])}).`),
      ...hoeken.map(({ naam, punten: [a, top, b] }) =>
        `Hoek${naam ? ' ' + naam : ''} heeft top (${punttekst(top)}) en benen naar (${punttekst(a)}) en (${punttekst(b)}).`)
    ];
  }
  const richting = ([a, b]) => {
    const [x, y] = verschil(b, a);
    if (!x) return y > 0 ? 'omlaag' : 'omhoog';
    if (!y) return x > 0 ? 'naar rechts' : 'naar links';
    return 'schuin';
  };
  const codes = randNamen(punten);
  // Sorteer op label, zodat de leesvolgorde de rondgang niet voorleest.
  return [...zijden(punten).map((p, i) => ({ punten: p, naam: codes[i], maat: panel.labels?.[i] })),
    ...lijnen.map(lijn => ({ naam: "", ...lijn }))].sort((a, b) => a.naam.localeCompare(b.naam)).map(({ punten, naam, maat }) => {
    if (!naam) return 'Een stippellijn loopt vanaf de binnenhoek verticaal naar de onderrand.';
    return `Lijn ${naam} loopt ${richting(punten)}.${maat === '?' ? ' De maat ontbreekt.' : maat ? ` Maat ${maat}.` : ''}`;
  });
}

export function tekenFiguur(panel, { draai = panel.draai ?? 0, spiegel = panel.spiegel ?? false,
  schuif, selectie = [], kiesZijde, extraMeetgegevens = false } = {}) {
  const afmetingen = panel.verken ? [...panel.punten[2]] : null;
  const as = panel.verken?.as === 'lengte' ? 0 : 1;
  if (afmetingen) afmetingen[as] = schuif ?? afmetingen[as];
  const punten = afmetingen ? rechthoek(...afmetingen) : panel.weergave ?? panel.punten;
  const lijnen = panel.lijnen ?? [];
  const hoeken = panel.hoeken ?? [];
  const allePunten = [...punten, ...lijnen.flatMap(l => l.punten)];
  if (afmetingen) {
    const grens = [...afmetingen];
    grens[as] = panel.verken.max;
    allePunten.push(grens);
  }
  const orient = p => panel.draai === undefined ? p : orienteer([p], draai, spiegel)[0];
  const p = allePunten.map(orient);
  const min = [0, 1].map(i => Math.min(...p.map(a => a[i])));
  const max = [0, 1].map(i => Math.max(...p.map(a => a[i])));
  const [dx, dy] = verschil(max, min);
  const diameter = panel.draai === undefined ? null : Math.max(...allePunten.flatMap(a =>
    allePunten.map(b => Math.hypot(...verschil(a, b))))) * 5;
  const schaal = diameter ? 134 / diameter : Math.min((panel.labels ? 172 : 213) / dx, 122 / dy);
  const projecteer = p => orient(p).map((x, i) => (x - (min[i] + max[i]) / 2) * schaal + [breedte / 2, hoogte / 2][i]);
  const screen = punten.map(projecteer);
  const svg = svgElement('svg', {
    viewBox: `0 0 ${breedte} ${hoogte}`, role: 'img', 'aria-label': 'Meetkundige figuur. Beschrijving staat onder de tekening.'
  });
  if (screen.length) {
    svg.append(svgElement('polygon', { points: screen.map(p => p.join(',')).join(' '), class: 'vlak' }));
    if (panel.rooster) tekenRooster(svg, punten[2], projecteer);
  }

  if (afmetingen && afmetingen[as] !== panel.punten[2][as]) {
    const begin = panel.punten.map(projecteer);
    svg.append(svgElement('polygon', { points: begin.map(p => p.join(',')).join(' '), class: 'beginstand' }));
  }
  const codes = randNamen(punten);
  const tekst = [];
  const hulplijnen = [];
  const etiketten = [];
  const raakvlakken = [];

  // Probeer eerst de positie naast het lijnstuk. Houd uitwijkende labels herkenbaar met een hulplijn.
  function plaatsTekst(waarde, posities, klasse, anker) {
    const half = Math.max(6.5, waarde.length * 5.2);
    const past = ([x, y]) => x - half > 3 && x + half < breedte - 3 && y > 12 && y < hoogte - 12
      && etiketten.every(ander => Math.abs(x - ander.x) > half + ander.half + 2 || Math.abs(y - ander.y) > 21);
    let plaats = posities.find(past);
    if (!plaats) {
      // Zoek bij volle tekeningen de dichtstbijzijnde vrije plek. De hulplijn
      // blijft naar de zijde of hoek wijzen als het label moet uitwijken.
      const [x0, y0] = posities[0];
      let kleinsteAfstand = Infinity;
      for (let y = 14; y < hoogte - 12; y += 10) {
        for (let x = half + 4; x + half < breedte - 3; x += 10) {
          const afstand = (x - x0) ** 2 + (y - y0) ** 2;
          if (afstand < kleinsteAfstand && past([x, y])) {
            kleinsteAfstand = afstand;
            plaats = [x, y];
          }
        }
      }
      plaats ??= posities[0];
    }
    const [x, y] = plaats;
    etiketten.push({ x, y, half });
    if (anker && plaats !== posities[0]) hulplijnen.push(lijn([anker, plaats], 'hulplijn'));
    tekst.push(label(waarde, plaats, klasse));
  }
  const zwaartepunt = screen.length ? [0, 1].map(i => screen.reduce((som, p) => som + p[i], 0) / screen.length) : null;
  // Een consistente normaal per randzijde plaatst maatlabels buiten het vlak, ook in een uitsparing.
  const rand = zijden(screen);
  const klokwijs = rand.reduce((som, [[x, y], [w, z]]) => som + x * z - y * w, 0) > 0;
  function plaatsZijde(segment, naam, maat, normaal, binnenlijn = false) {
    const actief = selectie.includes(naam);
    const lijnstuk = lijn(segment, [binnenlijn && screen.length ? 'binnenlijn' : 'zijde', actief ? 'geselecteerd' : ''].join(' '));
    svg.append(lijnstuk);
    const inhoud = [panel.randcodes || binnenlijn ? naam : '', maat].filter(Boolean).join(' · ');
    if (inhoud) {
      const afstand = Math.abs(normaal[0]) > .7 ? (inhoud.length > 5 ? 31 : 22) : 15;
      const middelpunt = midden(segment);
      const tangent = [-normaal[1], normaal[0]];
      const normaalPositie = opAfstand(middelpunt, normaal, afstand);
      const posities = [
        normaalPositie,
        opAfstand(middelpunt, normaal, -afstand),
        ...[-23, 23, -44, 44].map(d => opAfstand(normaalPositie, tangent, d)),
        ...[24, 48].map(d => opAfstand(middelpunt, normaal, afstand + d))
      ];
      plaatsTekst(inhoud, posities, actief ? 'code actief' : 'code', middelpunt);
    }
    if (kiesZijde && naam) {
      const raakvlak = lijn(segment, 'raakvlak');
      raakvlak.setAttribute('aria-hidden', 'true');
      raakvlak.addEventListener('click', () => kiesZijde(naam));
      raakvlakken.push(raakvlak);
    }
  }

  if (panel.hoekletters) screen.forEach((p, i) => {
    const richting = eenheidsvector(verschil(p, zwaartepunt));
    plaatsTekst(letters[i], [15, 31, 43].map(d => opAfstand(p, richting, d)), 'hoekletter', p);
  });
  rand.forEach(([a, b], i) => {
    const [x, y] = eenheidsvector(verschil(b, a));
    const normaal = klokwijs ? [y, -x] : [-y, x];
    plaatsZijde([a, b], codes[i], panel.labels?.[i], normaal);
  });
  lijnen.forEach(({ punten: p, naam = '' }) => {
    const segment = p.map(projecteer);
    const [x, y] = eenheidsvector(verschil(segment[1], segment[0]));
    plaatsZijde(segment, naam, '', [y, -x], true);
  });
  for (const hoek of hoeken) {
    const naam = panel.hoekletters && letters.slice(0, screen.length).includes(hoek.naam) ? '' : hoek.naam;
    hoekboog(svg, hoek.punten.map(projecteer), { ...hoek, naam }, plaatsTekst);
  }
  svg.append(...hulplijnen, ...tekst, ...raakvlakken);
  return { svg, beschrijving: beschrijf(panel, punten, lijnen, hoeken, draai, spiegel, extraMeetgegevens) };
}
