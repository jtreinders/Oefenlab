import { MATERIALEN, VAKWERKEN, los, vakwerkbrug, voertuigLast } from '../../natuurkunde/constructielab/model.js';

const STAPPEN = 80;
const STAAL_E = 210000; // MPa
const STAAL_VLOEI = 500; // MPa, betonstaal
const BETON = MATERIALEN.beton;
const punten = (lengte, aantal = STAPPEN) =>
  Array.from({ length: aantal + 1 }, (_, i) => lengte * i / aantal);

// Lasten in kN en kN/m, lengte in m. Positief moment geeft onderaan trek.
export function snede(L, P, a, q, steun = 'twee') {
  const B = steun === 'twee' ? P * a / L + q * L / 2 : 0;
  const A = P + q * L - B;
  const MA = steun === 'twee' ? 0 : -P * a - q * L ** 2 / 2;
  const moment = x => MA + A * x - q * x ** 2 / 2 - P * Math.max(0, x - a);
  const dwars = (x, links = false) => A - q * x - (x > a || (!links && x === a) ? P : 0);
  return { A, B, MA, moment, dwars };
}

// Integreer M/EI per halve cel. Correctie van de beginrotatie legt w(L)=0 op
// bij een scharnier en rol. Naar beneden is positief voor de getoonde w.
function doorbuiging(xs, kromming, steun) {
  let helling = 0;
  let verplaatsing = 0;
  const w = [0];
  for (let i = 1; i < xs.length; i++) {
    const dx = xs[i] - xs[i - 1];
    const k = kromming((xs[i] + xs[i - 1]) / 2);
    verplaatsing += helling * dx + k * dx ** 2 / 2;
    helling += k * dx;
    w.push(verplaatsing);
  }
  const eind = steun === 'twee' ? w.at(-1) : 0;
  return w.map((v, i) => (eind * xs[i] / xs.at(-1) - v) * 1000);
}

const doorsnede = (b, h) => ({ A: b * h, I: b * h ** 3 / 12, W: b * h ** 2 / 6 });
const maximum = waarden => waarden.reduce((grootste, v) => Math.abs(v) > Math.abs(grootste) ? v : grootste, 0);

export function balkModel({ L, P, positie, q, steun, b, h, materiaal }) {
  const a = L * positie / 100;
  const s = snede(L, P, a, q, steun);
  const { I, W } = doorsnede(b, h);
  const mat = MATERIALEN[materiaal];
  const xs = punten(L);
  const stations = [...new Set([...xs, a, s.A / (q || 1)])].filter(x => x >= 0 && x <= L).sort((x, y) => x - y);
  const M = stations.map(s.moment);
  const V = stations.flatMap(x => x === a
    ? [{ x, y: s.dwars(x, true) }, { x, y: s.dwars(x) }]
    : [{ x, y: s.dwars(x) }]);
  const w = doorbuiging(xs, x => s.moment(x) * 1e9 / (mat.E * I), steun);
  const maxM = maximum(M);
  const sigma = Math.abs(maxM) * 1e6 / W;
  return { ...s, a, xs, w, maxM, sigma, I, W, V, stations, M,
    bezwijkt: sigma >= Math.min(mat.trek, mat.druk) };
}

export function betonModel({ P, q, staal, voorspanning = 0, verlies = 0, excentriciteit = 0 }) {
  const L = 6;
  const b = 280;
  const h = 480;
  const d = 430;
  const { A, I, W } = doorsnede(b, h);
  const Pe = voorspanning * (1 - verlies / 100);
  const s = snede(L, P, L / 2, q);
  const xs = punten(L);
  const n = STAAL_E / BETON.E;
  // Gescheurde, getransformeerde doorsnede. Trekbeton draagt geen spanning.
  const c = staal > 0 ? 2 * n * staal * d / (Math.sqrt((n * staal) ** 2 + 2 * b * n * staal * d) + n * staal) : 0;
  const Ic = b * c ** 3 / 3 + n * staal * (d - c) ** 2;
  const Mnet = x => s.moment(x) - Pe * excentriciteit / 1000;
  const rand = x => {
    const buiging = Mnet(x) * 1e6 / W;
    const druk = Pe * 1000 / A;
    return { boven: -druk - buiging, onder: -druk + buiging };
  };
  const eersteScheur = (BETON.trek + Pe * 1000 / A) * W / 1e6 + Pe * excentriciteit / 1000;
  const isVoorgespannen = voorspanning > 0;
  const gescheurd = x => Math.max(rand(x).boven, rand(x).onder) >= BETON.trek;
  const w = doorbuiging(xs, x => {
    const effectief = !isVoorgespannen && Ic > 0 && gescheurd(x) ? Ic : I;
    return Mnet(x) * 1e9 / (BETON.E * effectief);
  }, 'twee');
  const midden = L / 2;
  const scheurOnder = rand(midden).onder >= BETON.trek;
  const scheurBoven = rand(0).boven >= BETON.trek;
  const staalSpanning = !isVoorgespannen && staal > 0 ? (
    scheurOnder ? n * s.moment(midden) * 1e6 * (d - c) / Ic : n * s.moment(midden) * 1e6 * (d - h / 2) / I
  ) : null;
  const middenRand = rand(midden);
  const bovenWerkelijk = !isVoorgespannen && staal > 0 && scheurOnder
    ? -s.moment(midden) * 1e6 * c / Ic : middenRand.boven;
  const drukMax = Math.max(-bovenWerkelijk, -middenRand.onder, -rand(0).boven, -rand(0).onder);
  const grens = drukMax >= BETON.druk ? 'Beton bereikt de drukgrens.'
    : !isVoorgespannen && scheurOnder && staal === 0 ? 'Breukgrens van ongewapend beton bereikt.'
    : staalSpanning >= STAAL_VLOEI ? 'Betonstaal bereikt de vloeigrens.'
    : isVoorgespannen && (scheurOnder || scheurBoven) ? 'Scheurgrens bereikt. Het elastische model stopt hier.' : '';
  return { ...s, L, xs, w, b, h, oppervlak: A, I, Ic, c, d, Pe, Mnet, rand, eersteScheur,
    scheurOnder, scheurBoven, isVoorgespannen, staalSpanning, bovenWerkelijk,
    onderWerkelijk: !isVoorgespannen && staal > 0 && scheurOnder ? 0 : middenRand.onder, grens };
}

export const BODEMS = {
  klei: { k: 3, qGrens: 95, mantel: 18, naam: 'Slappe klei' },
  zand: { k: 14, qGrens: 280, mantel: 48, naam: 'Vast zand' },
};

export function funderingModel({ P, breedte, bodem, type, palen, diepte }) {
  const grond = BODEMS[bodem];
  const opPalen = type === 'paal';
  const lengte = type === 'strook' ? 1 : breedte;
  const oppervlak = breedte * lengte;
  const diameter = 0.35;
  const puntOppervlak = Math.PI * diameter ** 2 / 4;
  const mantelGrens = Math.PI * diameter * diepte * grond.mantel;
  // Draaglaag vanaf 6 m. Een korte paal eindigt in de gekozen bovenlaag.
  const vasteLaag = diepte >= 6;
  const puntGrens = puntOppervlak * (vasteLaag ? 4500 : grond.qGrens * 4);
  const puntK = vasteLaag ? 85 : grond.k;
  const mantelK = grond.k * diepte * 0.8;
  const aandeel = puntK / (mantelK + puntK);
  const perPaal = P / palen;
  const punt = opPalen ? perPaal * aandeel : 0;
  const mantel = opPalen ? perPaal * (1 - aandeel) : 0;
  const contactDruk = opPalen ? 0 : P / oppervlak;
  const k = opPalen ? palen * (puntK + mantelK) : grond.k * oppervlak;
  const grensLast = opPalen ? palen * Math.min(puntGrens / aandeel, mantelGrens / (1 - aandeel)) : grond.qGrens * oppervlak;
  const mechanisme = !opPalen ? 'Grond onder de voet' : puntGrens / aandeel < mantelGrens / (1 - aandeel)
    ? 'Grond bij de paalpunt' : 'Wrijving langs de paalschacht';
  const profiel = punten(8, 24).map(z => {
    if (!opPalen) return P / ((breedte + z) * (type === 'strook' ? 1 : lengte + z));
    return z <= diepte ? perPaal - mantel * z / diepte : null;
  });
  return { opPalen, vasteLaag, oppervlak, punt, mantel, perPaal, contactDruk, zetting: P / k,
    grensLast, mechanisme, stijfheid: k, benutting: P / grensLast, profiel };
}

export function vakwerkModel({ P, positie, schoren, profiel, q = 0 }) {
  const vorm = vakwerkbrug(schoren);
  const a = 24 * positie / 100;
  const belasting = voertuigLast(vorm, a, P);
  const eigenLast = vorm.dek.map((knoop, i) => ({
    knoop, fy: -q * (i === 0 || i === vorm.dek.length - 1 ? 2 : 4),
  }));
  const resultaat = los(vorm, [...belasting, ...eigenLast]);
  const A = profiel ** 2 - (profiel - 16) ** 2; // koker, wand 8 mm
  const I = (profiel ** 4 - (profiel - 16) ** 4) / 12;
  const E = MATERIALEN.staal.E;
  const staven = vorm.staven.map(([i, j], k) => {
    const L = Math.hypot(vorm.knopen[i].x - vorm.knopen[j].x, vorm.knopen[i].y - vorm.knopen[j].y);
    const knik = Math.PI ** 2 * E * I / (1000 * L) ** 2 / 1000; // L in mm, resultaat kN
    const vloei = MATERIALEN.staal.trek * A / 1000;
    const N = resultaat.krachten[k];
    const grens = N < 0 ? Math.min(knik, vloei) : vloei;
    return { i, j, L, N, knik, grens, ratio: resultaat.stabiel ? Math.abs(N) / grens : null };
  });
  const kritisch = staven.reduce((max, v) => v.ratio > max.ratio ? v : max, staven[0]);
  return { ...resultaat, vorm, a, staven, belasting, kritisch,
    mm: resultaat.u.map(u => u * 1e6 / (E * A)),
    bezwijkt: resultaat.stabiel && kritisch.ratio >= 1 };
}

export function brugModel({ type, P, positie, hoogte }) {
  const L = 24;
  const q = 14; // vereenvoudigd eigen gewicht per meter dek
  const a = L * positie / 100;
  const s = snede(L, P, a, q);
  const xs = punten(L, 48);
  const parabolisch = x => 4 * hoogte * x * (L - x) / L ** 2;
  if (type === 'ligger') {
    const ligger = balkModel({ L, P, positie, q, steun: 'twee', b: 650, h: 950, materiaal: 'staal' });
    // Educatief samengesteld dek: de grens is een afzonderlijke demonstratiewaarde.
    const ratio = Math.abs(ligger.maxM) / 2200;
    return { ...ligger, L, ratio, grens: 'Buiggrens van het brugdek', q };
  }
  if (type === 'vakwerk') {
    const vak = vakwerkModel({ P, positie, schoren: VAKWERKEN.pratt.diag, profiel: 230, q });
    return { ...s, ...vak, a, L, q, ratio: vak.kritisch.ratio, grens: 'Staafgrens van het vakwerk' };
  }

  const Hboog = s.moment(L / 2) / hoogte;
  const lengteStations = [...new Set([...xs, a])].sort((x, y) => x - y);
  const segmenten = lengteStations.slice(1).map((rechts, i) => {
    const dx = rechts - lengteStations[i];
    return { x: rechts - dx / 2, dx };
  });
  // Hangbrug: inextensibele kabel. Bereken H zodat de booglengte van de
  // vervormde kabel gelijk blijft aan de parabool onder alleen eigen gewicht.
  const kabellengte = (dwars, H) => segmenten.reduce((som, { x, dx }) => som + dx * Math.hypot(1, dwars(x) / H), 0);
  const referentie = snede(L, 0, a, q);
  const doel = kabellengte(referentie.dwars, referentie.moment(L / 2) / hoogte);
  let laag = 1;
  let hoog = 1e6;
  if (type === 'hang') {
    for (let i = 0; i < 44; i++) {
      const H = (laag + hoog) / 2;
      if (kabellengte(s.dwars, H) > doel) laag = H;
      else hoog = H;
    }
  }
  const H = type === 'hang' ? (laag + hoog) / 2 : Hboog;
  const y = xs.map(x => type === 'hang' ? -s.moment(x) / H : parabolisch(x));
  const M = xs.map(x => s.moment(x) - H * parabolisch(x));
  const hoek = x => Math.atan(4 * hoogte * (L - 2 * x) / L ** 2);
  const druk = (x, stelsel, h) => h * Math.cos(hoek(x)) + stelsel.dwars(x, x === L) * Math.sin(hoek(x));
  const N = xs.map(x => type === 'hang' ? Math.hypot(H, s.dwars(x, x === L)) : -druk(x, s, H));
  const maxT = Math.hypot(H, Math.max(Math.abs(s.dwars(0)), Math.abs(s.dwars(L, true))));
  const maxMoment = Math.max(...[...xs, a].map(x => Math.abs(s.moment(x) - H * parabolisch(x))));
  const maxDruk = type === 'boog' ? Math.max(...N.map(v => -v)) : 0;
  // Eenheidslastmethode voor de drievoudig gescharnierde boog (lineair elastisch).
  const w = xs.map((x, i) => {
    if (type === 'hang') return (-y[i] - parabolisch(x)) * 1000;
    const eenheid = snede(L, 1, x, 0);
    const h = eenheid.moment(L / 2) / hoogte;
    return segmenten.reduce((som, { x: t, dx }) => {
      const m = s.moment(t) - H * parabolisch(t);
      const m1 = eenheid.moment(t) - h * parabolisch(t);
      return som + (m * m1 / 1400000 + druk(t, s, H) * druk(t, eenheid, h) / 9000000) * dx / Math.cos(hoek(t));
    }, 0) * 1000;
  });
  const ratio = type === 'hang' ? maxT / 1600 : maxDruk / 1800 + maxMoment / 950;
  return { ...s, a, L, q, xs, y, M, N, w, H, maxT, maxDruk, maxMoment, ratio,
    kabellengte: type === 'hang' ? kabellengte(s.dwars, H) : null,
    referentielengte: doel, grens: type === 'hang' ? 'Trekkrachtgrens van de hoofdkabel' : 'Gecombineerde druk- en buiggrens van de boog' };
}
