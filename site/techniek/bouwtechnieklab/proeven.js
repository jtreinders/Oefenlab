// Afstanden in de tekening zijn schematisch. Rekenwaarden in de eenheden bij de velden.
const { PI, sin, cos, sqrt } = Math;
const rad = (x) => (x * PI) / 180;
const blauw = '#176491',
  rood = '#b34524',
  groen = '#147960';
const lijn = (x, y, a, b, k = blauw, w = 4) =>
  `<path d="M${x} ${y}L${a} ${b}" stroke="${k}" stroke-width="${w}"/>`;
const blok = (x, y, w, h, k = '#dfecf4') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k}" stroke="#325675" stroke-width="2"/>`;
const rond = (x, y, r, k = 'white') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="#325675" stroke-width="3"/>`;
const label = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="21">${t}</text>`;
function pijl(x, y, d, k = rood) {
  if (!d) return '';
  const h = Math.sign(d) * Math.min(11, Math.abs(d) / 2);
  return lijn(x, y, x, y + d, k) + lijn(x - 6, y + d - h, x, y + d, k) + lijn(x + 6, y + d - h, x, y + d, k);
}
function curve(naam, xLabel, yLabel, max, fn) {
  const punten = Array.from({ length: 101 }, (_, i) => {
    const x = (max * i) / 100;
    return { x, y: fn(x) };
  });
  return { xLabel, yLabel, reeksen: [{ naam, punten }] };
}
const getal = (n) => n.toLocaleString('nl-NL', { maximumSignificantDigits: 4 });
function resultaat(beeld, tekst, data, waarden, grens = '') {
  return {
    beeld,
    tekst,
    data,
    grens,
    waarden,
    meters: Object.entries(waarden).map(([naam, n]) => [naam, getal(n)]),
  };
}

export const modellen = {
  afdracht({ P, x, b, E, vrij }) {
    // Eén vloer van 6 m, twee vierkante voeten, 2 m samendrukbare grond.
    const B = (P * x) / 6,
      A = P - B,
      q = Math.max(A, B) / b ** 2;
    let beeld =
      blok(85, 109, 480, 14) +
      pijl(85 + 80 * x, 109 - P, P) +
      label(85 + 80 * x, Math.max(24, 95 - P), P ? 'Last' : 'Vrij');
    for (const [u, F] of [
      [85, A],
      [565, B],
    ]) {
      beeld += vrij
        ? pijl(u, 123 + F, -F, groen)
        : blok(u - 9, 123, 18, 104) + blok(u - 25 * b, 227, 50 * b, 15) + pijl(u, 242 - F, F);
      beeld += label(u, 274, getal(F) + ' kN');
    }
    return resultaat(
      beeld,
      vrij
        ? 'Groen toont de reacties op de losse vloer. Eén kN heeft overal dezelfde pijllengte.'
        : 'De kolommen geven de last door aan de voeten. De hoogste druk bepaalt hier de grootste zetting.',
      curve('Rechts', 'Lastpositie (m)', 'Reactie (kN)', 6, (t) => (P * t) / 6),
      { 'Links (kN)': A, 'Rechts (kN)': B, 'Piekdruk (kPa)': q, 'Zetting (mm)': (2 * q) / E },
    );
  },
  as({ P, d, F }) {
    const J = (PI * d ** 4) / 32,
      hoek = (P * 1000 * 600) / (80000 * J),
      tau = (P * 1000 * d) / (2 * J);
    // Hertz-lijncontact met vlakke baan, rolstraal 10 mm, lengte 20 mm.
    const a = sqrt((4 * F * 10) / (PI * 20 * 115000)),
      p = F ? (2 * F) / (PI * a * 20) : 0;
    let beeld = blok(42, 93, 237, 2 * d) + blok(28, 66, 14, 154, '#aabccc');
    for (let i = -1; i <= 1; i++)
      beeld += lijn(42, 93 + d + i * d * 0.6, 279, 93 + d + d * sin(30 * hoek + i * 0.64), rood);
    beeld +=
      rond(279, 93 + d, d, '#c7e2ef') +
      lijn(279, 93 + d, 279 + d * sin(30 * hoek), 93 + d - d * cos(30 * hoek), rood);
    beeld += rond(493, 98, 57, '#dfecf4') + blok(379, 155, 228, 14) + pijl(493, 50, F / 50);
    for (let i = -10; i <= 10; i++)
      beeld += lijn(
        493 + i * a * 60,
        170,
        493 + i * a * 60,
        170 + (p * sqrt(1 - (i / 10) ** 2)) / 14,
        groen,
        3,
      );
    return resultaat(
      beeld + label(165, 268, 'As van 600 mm') + label(493, 268, 'Contactdruk onder rol'),
      'Rood toont de verdraaiing 30× zo groot. Groen toont de druk onder de rol met een uitvergrote contactbreedte.',
      curve('Schuifspanning', 'Straal (mm)', 'τ (MPa)', d / 2, (r) => (P * 1000 * r) / J),
      {
        'Draaihoek (°)': (hoek * 180) / PI,
        'Rand (MPa)': tau,
        'Contactbreedte (mm)': 2 * a,
        'Piekdruk (MPa)': p,
      },
    );
  },
  gat({ P, t }) {
    const c = P / 2,
      u = rad(t),
      s = c * (1 + cos(2 * u)),
      v = -c * sin(2 * u);
    let beeld = blok(15, 49, 287, 194) + rond(158, 146, 49);
    for (let i = 0; i < 36; i++) {
      const h = rad(10 * i),
        z = P * (1 - 2 * cos(2 * h));
      beeld += lijn(
        158 + 51 * cos(h),
        146 - 51 * sin(h),
        158 + (51 + Math.abs(z) / 4) * cos(h),
        146 - (51 + Math.abs(z) / 4) * sin(h),
        z < 0 ? rood : groen,
      );
    }
    beeld +=
      lijn(158, 146, 158 + 49 * cos(u), 146 - 49 * sin(u)) +
      lijn(335, 146, 630, 146) +
      lijn(375, 25, 375, 245);
    if (c) beeld += rond(375 + 2 * c, 146, 2 * c, 'none');
    beeld += lijn(375 + 2 * c, 146, 375 + 2 * s, 146 - 2 * v, rood) + rond(375 + 2 * s, 146 - 2 * v, 6, rood);
    return resultaat(
      beeld +
        label(155, 277, 'Gatrand bij trek ↔') +
        label(490, 277, 'Mohr • ver van gat') +
        label(609, 134, 'σ') +
        label(353, 34, 'τ'),
      'Staafjes geven de omtrekspanning aan. Groen is trek, oranje is druk. Rechts draait het punt over de cirkel bij een andere vlaknormaal.',
      curve('Gatrand', 'Hoek (°)', 'σθ (MPa)', 360, (h) => P * (1 - 2 * cos(2 * rad(h)))),
      {
        'Rand (MPa)': P * (1 - 2 * cos(2 * u)),
        'Normaal (MPa)': s,
        'Schuif (MPa)': v,
        'Maximaal (MPa)': 3 * P,
      },
    );
  },
  staaf({ P, T, A, slot }) {
    // Twee elementen van 500 mm. Linker knoop vast. Condensatie van de vrije eindknoop.
    const E = 200000,
      h = 12e-6 * T * 500,
      k = (E * 200) / 500,
      l = (E * A) / 500;
    const u = slot ? (P * 1000 + (k - l) * h) / (k + l) : (P * 1000) / k + h,
      w = slot ? 0 : u + h;
    const s = (E * (u - h)) / 500,
      r = (E * (w - u - h)) / 500;
    const x = 310 + 80 * u,
      y = 550 + 80 * w;
    return resultaat(
      blok(52, 70, 18, 160) +
        blok(70, 126, x - 70, 48) +
        blok(x, 150 - A * 0.12, y - x, A * 0.24, '#bee6d8') +
        (slot ? blok(550, 70, 18, 160) : '') +
        lijn(310, 75, 310, 220, '#8997a4', 2) +
        rond(x, 150, 8, rood) +
        `<g transform="translate(${x} 150) rotate(-90)">${pijl(0, 0, P * 4)}</g>` +
        label(x, 55, getal(P) + ' kN →') +
        label(310, 265, 'Twee elementen van 500 mm'),
      'De grijze lijn markeert de beginstand. De rode knoop verschuift uitvergroot door de kracht en de temperatuurverandering.',
      curve('Elastisch', 'Rek (µm/m)', 'σ (MPa)', 1000, (e) => (E * e) / 1e6),
      {
        'Midden (mm)': u,
        'Einde (mm)': w,
        'Links (MPa)': s,
        'Rechts (MPa)': r,
        'Elastische rek links (µm/m)': (s / E) * 1e6,
      },
    );
  },
  kolom({ P, L, m, f, z, fase }) {
    const EI = (200000 * 40 ** 4) / 12,
      lim = (PI ** 2 * EI) / (L * 1000) ** 2 / 1000;
    const fn = sqrt((((48 * EI) / (L * 1000) ** 3) * 1000) / m) / (2 * PI);
    const factor = (r) => sqrt((1 + (2 * z * r) ** 2) / ((1 - r * r) ** 2 + (2 * z * r) ** 2));
    const a = factor(f / fn),
      b = Math.min(80, 4 / Math.max(0.05, 1 - P / lim));
    let beeld = lijn(146, 89, 146, 244, '#bccad4') + pijl(146, 89 - P * 1.5, P * 1.5);
    for (let i = 0; i < 40; i++)
      beeld += lijn(
        146 + b * sin((PI * i) / 40),
        89 + (i * 155) / 40,
        146 + b * sin((PI * (i + 1)) / 40),
        89 + ((i + 1) * 155) / 40,
        blauw,
        10,
      );
    // Overdracht van steun naar absolute massabeweging bij harmonische aandrijving.
    const r = f / fn,
      vertraging = Math.atan2(2 * z * r, 1 - r * r) - Math.atan2(2 * z * r, 1);
    const hoek = fase === undefined ? PI / 2 + vertraging : (fase * 2 * PI * f) / 10;
    const steun = 4 * sin(hoek),
      massa = 4 * a * sin(hoek - vertraging);
    const y = (i) => 148 + steun + (massa - steun) * sin((PI * i) / 40);
    beeld +=
      lijn(320, y(0), 320, 170) +
      lijn(600, y(40), 600, 170) +
      rond(146, 89, 7) +
      rond(146, 244, 7) +
      lijn(320, 148, 600, 148, '#bccad4') +
      blok(420, 109 + massa, 80, 39);
    for (let i = 0; i < 40; i++) beeld += lijn(320 + i * 7, y(i), 327 + i * 7, y(i + 1), groen, 7);
    return resultaat(
      beeld + label(152, 286, 'Knik • kolom') + label(467, 286, 'Trilling • liggende balk'),
      'Links buigt een scheve kolom verder uit. Rechts zie je de beweging van dezelfde staaf als balk met middenmassa, zonder druklast. Uitvergroot, tijdens afspelen 10× vertraagd.',
      curve('Overdracht', 'Trilling (Hz)', 'Verhouding', Math.max(3 * fn, f), (x) => factor(x / fn)),
      { 'Kniklast (kN)': lim, 'Eigenfrequentie (Hz)': fn, Frequentieverhouding: f / fn, Overdracht: a },
      P >= lim ? 'Knikgrens bereikt. Het beeld stopt bij een begrensde uitwijking.' : '',
    );
  },
  dijk({ P, L, t, k, fase }) {
    const i = P / L,
      F = ((1 - (9.81 * P) / (20 * 5 * cos(rad(t)) ** 2)) * Math.tan(rad(32))) / Math.tan(rad(t));
    const x = 260 + 100 / Math.tan(rad(t));
    let stroom = '';
    if (P > 0)
      for (let j = 0; j < 8; j++) {
        const x = 130 + 440 * ((j / 8 + ((fase ?? 0) * k * i) / 10) % 1);
        stroom += lijn(x - 6, 237, x + 6, 237, blauw, 3) + lijn(x, 232, x + 6, 237, blauw, 3);
      }
    return resultaat(
      `<path d="M120 220L180 105H260L${x} 205L${x} 220Z" fill="#dcc69c"/>` +
        blok(20, 250 - 20 * P, 100, 20 * P, '#73bcdd') +
        blok(120, 220, 460, 30) +
        lijn(245, 120, x - 15, 220, rood) +
        lijn(120, 250 - 20 * P, 580, 250, blauw) +
        stroom +
        label(332, 53, 'Glijvlak in het talud') +
        label(330, 285, P ? 'Kwel door de zandlaag →' : 'Geen kwel'),
      'Oranje geeft de richting van afschuiven. De pijlen volgen de kwelrichting. De blauwe lijn is de stijghoogte langs de zandlaag. Het waterpeil verhoogt ook de poriedruk in het rekenvoorbeeld.',
      curve('Stijghoogte', 'Afstand (m)', 'Hoogte (m)', L, (x) => P * (1 - x / L)),
      { Verhang: i, 'Poriedruk (kPa)': 9.81 * P, Glijfactor: F, 'Darcyflux (m/dag)': k * i },
      F <= 1 ? 'In dit model is de weerstand onvoldoende.' : '',
    );
  },
  montage({ P, d, g, t, n, licht }) {
    const D = d + g / 1000,
      r = d * 1.6;
    let beeld = blok(26, 150 - r, 255, 2 * r, '#adc7da') + blok(26, 63, 22, 174);
    for (let j = 0; j < n; j++) {
      const afstand = Math.max(0, Math.min(1, 1 + j - (P * n) / 100));
      const x = 48 + (j * 220) / n + afstand * (245 + j * 19);
      for (const h of [-1, 1])
        beeld += blok(
          x,
          150 + (h < 0 ? -86 : r + g / 8),
          220 / n,
          86 - r - g / 8,
          j % 2 ? '#f0ca92' : '#abe1d4',
        );
    }
    const massa = ((PI / 4) * ((d + 20) ** 2 - D ** 2) * 220 * (licht ? 2.7 : 7.85)) / 1000;
    return resultaat(
      beeld + label(312, 37, 'Schouder → ringen op de as') + label(316, 277, 'Montage vanaf rechts'),
      'Schuif eerst de linker ring tegen de schouder. De spleet is uitvergroot. Bij negatieve speling overlappen de vrije maten en is perskracht nodig.',
      curve('Maatketen', 'Afwijking per ring (µm)', 'Totaal (µm)', 50, (x) => n * x),
      {
        'Min. speling (µm)': g - 2 * t,
        'Max. speling (µm)': g + 2 * t,
        'Lengte ± (µm)': n * t,
        'Massa ringen (g)': massa,
        'Buitendiameter (mm)': d + 20,
      },
    );
  },
};
