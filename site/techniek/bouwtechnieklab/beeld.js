const INK = '#24374b';
const TREK = '#a22b54';
const DRUK = '#126888';
const LAST = '#814413';
const GRIJS = '#687989';
const ROOD = '#ad291f';
const f = (v, d = 0) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: d }).format(v);
export { f };

const lijn = (x, y, a, b, kleur = INK, dik = 2, extra = '') =>
  `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${kleur}" stroke-width="${dik}" ${extra}/>`;
const kader = (x, y, w, h, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const tekst = (x, y, inhoud, extra = '') => `<text x="${x}" y="${y}" ${extra}>${inhoud}</text>`;
const pad = (punten, fill = 'none', kleur = INK, breed = 2, extra = '') =>
  `<path d="M${punten.map(p => p.map(n => Number(n.toFixed(2))).join(' ')).join(' L')}${fill === 'none' ? '' : ' Z'}" fill="${fill}" stroke="${kleur}" stroke-width="${breed}" ${extra}/>`;
const cirkel = (x, y, r = 5, fill = '#fff', kleur = INK) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${kleur}" stroke-width="2"/>`;
const pijl = (x, y, a, b, kleur = LAST, breed = 3) => {
  const theta = Math.atan2(b - y, a - x);
  const kop = Math.min(11, Math.hypot(a - x, b - y) * .7);
  const veer = kant => [a - kop * Math.cos(theta) + kant * kop * .45 * Math.sin(theta), b - kop * Math.sin(theta) - kant * kop * .45 * Math.cos(theta)];
  return lijn(x, y, a, b, kleur, breed) + pad([veer(-1), [a, b], veer(1)], kleur, kleur, 1);
};
// Krachtenschaal zoals in Druk: alle krachtpijlen in één tekening delen een schaal,
// met een vast lijntje van 1, 2 of 5 × 10^n kN. De langste pijl past in de ruimte.
const SCHAALLIJN = 30;
let perLijn = 1;
export function kiesSchaal(krachten, ruimte) {
  const ruw = Math.max(...krachten.map(Math.abs), 1e-6) * SCHAALLIJN / ruimte;
  const m = 10 ** Math.floor(Math.log10(ruw));
  perLijn = [1, 2, 5, 10].map(k => Number((k * m).toPrecision(3))).find(v => v >= ruw * (1 - 1e-9));
  return perLijn;
}
const pijlLengte = P => Math.abs(P) / perLijn * SCHAALLIJN;
const schaalLijn = (x, y) => {
  const waarde = `${perLijn.toLocaleString('nl-NL')} kN`;
  return `<g class="krachtenschaal">${kader(x - 7, y - 13, SCHAALLIJN + 24 + waarde.length * 9, 26, '#fff', 'rx="5" opacity=".88"')}`
    + `<path d="M${x} ${y - 6} V${y + 6} M${x} ${y} H${x + SCHAALLIJN} M${x + SCHAALLIJN} ${y - 6} V${y + 6}" fill="none" stroke="${INK}" stroke-width="3"/>`
    + `${tekst(x + SCHAALLIJN + 8, y + 5, waarde)}</g>`;
};
const kracht = (x, y, P, richting = 'last', tekstX = x) => {
  if (P < 0.001) return '';
  const reactie = richting === 'reactie';
  const naar = y + (reactie ? 2 : -4);
  const van = reactie ? naar + pijlLengte(P) : naar - pijlLengte(P);
  return pijl(x, van, x, naar, reactie ? DRUK : LAST)
    + tekst(tekstX, reactie ? van + 19 : van - 6, `${f(P, 1)} kN`, 'text-anchor="middle"');
};

function steun(x, y, rol = false) {
  return pad([[x, y], [x - 15, y + 22], [x + 15, y + 22]], 'url(#metaal)')
    + (rol ? cirkel(x - 7, y + 26, 3) + cirkel(x + 7, y + 26, 3) : '')
    + kader(x - 21, y + (rol ? 29 : 23), 42, 9, 'url(#arcering)');
}

const defs = `<defs>
  <linearGradient id="achtergrond" x2="0" y2="1"><stop stop-color="#f8fbff"/><stop offset="1" stop-color="#dce8f1"/></linearGradient>
  <linearGradient id="metaal" x2="0" y2="1"><stop stop-color="#e7eef6"/><stop offset=".58" stop-color="#98aec0"/><stop offset="1" stop-color="#637c93"/></linearGradient>
  <pattern id="betonkorrel" width="31" height="22" patternUnits="userSpaceOnUse">
    <rect width="31" height="22" fill="#c6ced5"/><path d="m3 4 5 1-3 3zm16 12 4-2 3 3-5 2zM26 3l2 3-4 1zM7 16h4l-2 2z" fill="#929faa"/>
  </pattern>
  <pattern id="arcering" width="7" height="7" patternUnits="userSpaceOnUse">
    <rect width="7" height="7" fill="#dae3ea"/><path d="M-2 2 2-2m-2 9 7-7m0 9 2-2" stroke="#718496"/>
  </pattern>
  <pattern id="klei" width="35" height="15" patternUnits="userSpaceOnUse">
    <rect width="35" height="15" fill="#d7b696"/><path d="M0 5q8 4 16 0M18 11q8 4 17 0" fill="none" stroke="#a27e61"/>
  </pattern>
  <pattern id="zand" width="18" height="15" patternUnits="userSpaceOnUse">
    <rect width="18" height="15" fill="#ebd5a5"/><path d="M2 3h2m4 8h2m4-6h2" stroke="#ad8e58" stroke-width="2"/>
  </pattern>
  <pattern id="hout" width="60" height="13" patternUnits="userSpaceOnUse">
    <rect width="60" height="13" fill="#dfbc90"/><path d="M0 4q16 4 30 0t30 0m-50 7q12-2 23 0" fill="none" stroke="#ab7f54"/>
  </pattern>
</defs>`;

const xBalk = (x, L, tot = 486) => 64 + (tot - 64) * x / L;
const referentie = (a, b, y) => lijn(a, y, b, y, GRIJS, 1.5, 'stroke-dasharray="6 5"');

function balkTekening(id, p, m) {
  const beton = id !== 'balk';
  const L = beton ? m.L : p.L;
  const tot = 477;
  const x = t => xBalk(t, L, tot);
  const dik = beton ? 19 : 10 + p.h / 42;
  const y0 = 149;
  // Dezelfde versterking per proef tot de beeldgrens, zodat lasten vergelijkbaar blijven.
  // Past de doorbuiging daar niet in, dan wordt de hele vorm kleiner getekend.
  const uitslag = m.w.map(w => w * (beton ? 1.35 : 1.8));
  const verklein = Math.min(1, 42 / Math.max(1, ...uitslag), 41 / Math.max(1, ...uitslag.map(u => -u)));
  const y = uitslag.map(u => y0 + u * verklein);
  const middellijn = m.xs.map((t, i) => [x(t), y[i]]);
  const band = (a, b, vul, rand = 'none') =>
    pad([...middellijn.map(([t, v]) => [t, v + a]), ...middellijn.slice().reverse().map(([t, v]) => [t, v + b])], vul, rand);
  const betonVul = beton ? 'url(#betonkorrel)' : p.materiaal === 'hout' ? 'url(#hout)' : 'url(#metaal)';
  const krachten = m.xs.map(t => beton ? m.rand(t) : { boven: -m.moment(t), onder: m.moment(t) });
  const a = beton ? L / 2 : m.a;
  const yLast = y[Math.round(a / L * (y.length - 1))] - dik;
  const linksVast = !beton && p.steun === 'vast';
  kiesSchaal([p.P, m.A, linksVast ? 0 : m.B], 60);
  let beeld = referentie(x(0), x(L), y0);
  beeld += band(-dik, dik, betonVul, INK);
  for (let i = 0; i < middellijn.length - 1; i++) {
    for (const [rand, offset] of [['boven', -dik + 3], ['onder', dik - 3]]) {
      const waarde = (krachten[i][rand] + krachten[i + 1][rand]) / 2;
      if (Math.abs(waarde) < .005 || (id === 'beton' && p.staal && rand === 'onder' && waarde >= 2.2)) continue;
      beeld += lijn(middellijn[i][0], y[i] + offset, middellijn[i + 1][0], y[i + 1] + offset,
        waarde > 0 ? TREK : DRUK, 5);
    }
  }
  if (p.staal) {
    beeld += pad(middellijn.map(([t, v]) => [t, v + dik * .79]), 'none', INK, 3.5);
    for (let i = 1; i < middellijn.length; i++) {
      if (krachten[i].onder < 2.2) continue;
      beeld += lijn(middellijn[i - 1][0], y[i - 1] + dik * .79, middellijn[i][0], y[i] + dik * .79, TREK, 3.5);
    }
    for (let i = 3; i < middellijn.length - 2; i += 4) {
      beeld += lijn(middellijn[i][0], y[i] + dik * .66, middellijn[i][0] + 3, y[i] + dik * .9, INK, 1.5);
    }
  }
  if (id === 'voorspanning') {
    const e = p.excentriciteit / (m.h / 2) * dik;
    beeld += pad(middellijn.map(([t, v]) => [t, v + e]), 'none', m.Pe ? TREK : GRIJS, 3, 'stroke-dasharray="7 2"');
    for (const eind of [x(0), x(L)]) beeld += kader(eind - 4, y0 + e - 8, 8, 16, INK);
  }
  if (beton) {
    for (let i = 2; i < middellijn.length - 1; i += 5) {
      const [t, v] = middellijn[i];
      for (const zijde of [-1, 1]) {
        const rand = zijde === 1 ? krachten[i].onder : krachten[i].boven;
        if (rand >= 2.2) {
          const lengte = Math.min(dik * 1.1, 8 + (rand - 2.2) * 2);
          beeld += pad([[t, v + dik * zijde], [t + 1, v + zijde * (dik - lengte * .44)],
            [t - 3, v + zijde * (dik - lengte * .7)], [t + 2, v + zijde * (dik - lengte)]], 'none', ROOD, 2.2);
        }
      }
    }
  }
  if (linksVast) {
    beeld += kader(47, 105, 17, 91, 'url(#arcering)', 'stroke="#687989"') + tekst(45, 217, 'Vast');
    if (m.MA) beeld += `<path d="M79 204 A23 23 0 0 0 108 179" fill="none" stroke="${DRUK}" stroke-width="3"/>`
      + pijl(108, 188, 108, 177, DRUK, 3);
  } else beeld += steun(x(0), y0 + dik) + steun(x(L), y0 + dik, true);
  beeld += kracht(x(0), y0 + dik + 26, m.A, 'reactie', 70);
  if (!linksVast) beeld += kracht(x(L), y0 + dik + 26, m.B, 'reactie', x(L) - 7);
  beeld += kracht(x(a), yLast, p.P);
  if (p.P > .001 || p.q) beeld += schaalLijn(500, 32);
  if (verklein < .98) beeld += tekst(150, 262, 'Doorbuiging verkleind getekend, anders past die niet');
  if (p.q) {
    for (let i = 1; i < 10; i++) {
      const bx = x(L * i / 10);
      if (Math.abs(bx - x(a)) > 26 || !p.P) beeld += pijl(bx, y[i * 8] - dik - 31, bx, y[i * 8] - dik - 7, LAST, 1.5);
    }
    beeld += tekst(68, 34, `q = ${f(p.q)} kN/m · dunne pijlen: niet op schaal`);
  }
  if (m.grens || m.bezwijkt) {
    const maatgevend = beton ? (m.scheurBoven && !m.scheurOnder ? 2 : 40)
      : Math.round(m.stations[m.M.indexOf(m.maxM)] / L * 80);
    const i = Math.max(1, maatgevend);
    beeld += pad([[x(m.xs[i]) - 5, y[i] - dik - 5], [x(m.xs[i]) + 3, y[i] - 4],
      [x(m.xs[i]) - 4, y[i] + 4], [x(m.xs[i]) + 3, y[i] + dik + 5]], 'none', ROOD, 4);
  }
  const snedeX = 567;
  beeld += tekst(snedeX, 83, 'Doorsnede', 'text-anchor="middle"');
  beeld += kader(snedeX - 29, 101, 58, 103, betonVul, `stroke="${INK}" stroke-width="2"`);
  const iSnede = beton ? 40 : m.maxM < 0 ? 0 : m.stations[m.M.indexOf(m.maxM)] / L * 80;
  const rand = krachten[Math.round(iSnede)] || krachten[0];
  const grens = Math.max(Math.abs(rand.boven), Math.abs(rand.onder));
  const gescheurd = id === 'beton' && m.scheurOnder && p.staal > 0;
  if (grens > 0.001) {
    const geschaald = waarde => waarde / grens * 24;
    const boven = geschaald(rand.boven);
    const onder = gescheurd ? 0 : geschaald(rand.onder);
    const neutraal = gescheurd ? 101 + m.c / m.h * 103 : 101 + 103 * Math.abs(boven) / (Math.abs(boven) + Math.abs(onder));
    const randPlek = boven * onder < 0 || gescheurd ? neutraal : 204;
    beeld += pad([[snedeX, 101], [snedeX + boven, 101], [snedeX + (randPlek === 204 ? onder : 0), randPlek],
      [snedeX, randPlek]], boven > 0 ? '#eec0ce' : '#9bcedf', boven > 0 ? TREK : DRUK);
    if (boven * onder < 0) beeld += pad([[snedeX, neutraal], [snedeX + onder, 204], [snedeX, 204]], onder > 0 ? '#eec0ce' : '#9bcedf', onder > 0 ? TREK : DRUK);
    beeld += lijn(snedeX, 98, snedeX, 206, INK, 1, 'stroke-dasharray="4 3"');
  }
  if (p.staal) for (const dx of [-17, 0, 17]) beeld += cirkel(snedeX + dx, 193, 4, INK);
  if (id === 'voorspanning') beeld += cirkel(snedeX, 152 + p.excentriciteit / 240 * 51, 4, TREK);
  beeld += tekst(snedeX, 227, beton ? 'midden' : 'maatgevend', 'text-anchor="middle"');
  return beeld;
}

function funderingTekening(p, m) {
  const z = diepte => 149 + diepte * 17;
  const midden = 323;
  kiesSchaal([p.P], 44);
  const zak = Math.min(m.zetting * .46, 26);
  const breed = m.opPalen ? 220 : 86 + p.breedte * 50;
  const voet = 129 + zak;
  let beeld = kader(18, 139, 614, 153, `url(#${p.bodem})`) + kader(18, z(6), 614, 46, 'url(#arcering)');
  beeld += tekst(32, 164, p.bodem === 'klei' ? 'Klei' : 'Zand') + tekst(32, z(6) + 22, 'Vaste laag · 6 m');
  beeld += referentie(106, 548, 139);
  if (m.opPalen) {
    for (let i = 0; i < p.palen; i++) {
      const t = midden + (i - (p.palen - 1) / 2) * 43;
      const punt = z(p.diepte);
      beeld += kader(t - 7, voet + 14, 14, punt - voet - 14, 'url(#betonkorrel)', `stroke="${INK}"`);
      beeld += pad([[t - 7, punt], [t + 7, punt], [t, punt + 7]], 'url(#metaal)');
      if (p.P) {
        const lengte = Math.min(20, 7 + m.mantel / 25);
        beeld += pijl(t - 13, voet + 38 + lengte, t - 13, voet + 38, DRUK, 2);
        beeld += pijl(t + 13, voet + 38 + lengte, t + 13, voet + 38, DRUK, 2);
        beeld += pijl(t, punt + 19, t, punt + 7, DRUK, 2);
      }
    }
    beeld += tekst(493, voet + 51, '↑ mantel') + tekst(493, z(p.diepte) + 11, '↑ punt');
  } else {
    beeld += pad([[midden - breed / 2, voet + 16], [midden + breed / 2, voet + 16],
      [midden + breed / 2 + 72, 245], [midden - breed / 2 - 72, 245]], '#cfaf8e', '#88654a', 1.5, 'opacity=".64" stroke-dasharray="5 4"');
    if (p.P) for (let i = 1; i <= 7; i++) {
      const t = midden - breed / 2 + breed * i / 8;
      beeld += pijl(t, voet + 20 + Math.min(35, m.contactDruk / 7), t, voet + 18, DRUK, 2);
    }
    beeld += tekst(midden, 230, 'Last spreidt zich in de bodem', 'text-anchor="middle"');
  }
  beeld += pad([[midden - breed / 2, voet], [midden - breed / 2 + 15, voet - 9],
    [midden + breed / 2 + 15, voet - 9], [midden + breed / 2, voet]], '#e3e9ee');
  beeld += kader(midden - breed / 2, voet, breed, 16, 'url(#betonkorrel)', `stroke="${INK}"`);
  const muur = p.type === 'strook' ? 43 : 69;
  beeld += kader(midden - muur / 2, voet - 58, muur, 48, 'url(#betonkorrel)', `stroke="${INK}"`);
  beeld += kracht(midden, voet - 58, p.P);
  if (p.P) beeld += schaalLijn(32, 34) + tekst(26, 64, 'Dunne pijlen: niet op schaal');
  beeld += tekst(494, 42, m.opPalen ? 'Poer en palen' : 'Bovenaanzicht');
  if (m.opPalen) {
    beeld += kader(495, 52, 107, 34, 'url(#betonkorrel)', `stroke="${INK}"`);
    for (let i = 0; i < p.palen; i++) beeld += cirkel(548 + (i - (p.palen - 1) / 2) * 18, 69, 5, '#d6e5f1');
  } else {
    const zijde = 24 + p.breedte * 9;
    const lengte = p.type === 'plaat' ? zijde : 120;
    beeld += kader(550 - lengte / 2, 55, lengte, zijde, 'url(#betonkorrel)', `stroke="${INK}"`);
    if (p.type === 'strook') beeld += kader(550 - lengte / 2, 55 + zijde * .39, lengte, zijde * .22, '#627b93');
    else beeld += kader(543, 48 + zijde / 2, 14, 14, '#627b93');
  }
  if (m.benutting >= 1) {
    const t = midden + breed / 2;
    const y = m.opPalen ? z(p.diepte) + 2 : voet + 16;
    beeld += pad([[t, y], [t + 12, y + 7], [t + 8, y + 15], [t + 29, y + 23]], 'none', ROOD, 4);
  }
  return beeld;
}

function voertuig(x, y) {
  return kader(x - 26, y - 16, 33, 12, 'url(#metaal)', `stroke="${INK}"`)
    + pad([[x + 7, y - 15], [x + 17, y - 15], [x + 24, y - 9], [x + 24, y - 4], [x + 7, y - 4]], '#e5c4a4')
    + cirkel(x - 17, y - 3, 3, INK) + cirkel(x + 15, y - 3, 3, INK);
}

function vakwerkTekening(p, m) {
  const y0 = 205;
  const x = t => xBalk(t, 24, 570);
  const basis = m.vorm.knopen.map(k => [x(k.x), y0 - k.y * 19]);
  const knopen = basis.map(([a, b], i) => {
    const delta = m.stabiel ? m.mm.slice(2 * i, 2 * i + 2).map(mm => Math.max(-36, Math.min(36, mm / 2)))
      : m.mode.slice(2 * i, 2 * i + 2).map(v => v * (p.P ? 27 : 0));
    return [a + delta[0], b - delta[1]];
  });
  const gekozen = Math.min(p.staaf ?? 2, m.staven.length - 1);
  kiesSchaal([p.P], 60);
  let beeld = referentie(x(0), x(24), y0) + steun(x(0), y0) + steun(x(24), y0, true);
  m.staven.forEach(({ i, j, N, ratio, knik, grens }, index) => {
    const [a, b] = knopen[i];
    const [c, d] = knopen[j];
    const kleur = !m.stabiel || Math.abs(N) < .001 ? GRIJS : N > 0 ? TREK : DRUK;
    if (index === gekozen) beeld += lijn(a, b, c, d, '#eab95b', 14);
    if (ratio >= 1 && N < 0 && knik === grens) {
      beeld += pad([[a, b], [(a + c) / 2 - (d - b) * .17, (b + d) / 2 + (c - a) * .17], [c, d]], 'none', ROOD, 6);
    } else {
      beeld += lijn(a, b, c, d, kleur, 5, Math.abs(N) < .001 ? 'stroke-dasharray="5 4"' : '');
      if (ratio >= 1) beeld += cirkel((a + c) / 2, (b + d) / 2, 7, '#fff', ROOD);
    }
    if (index === gekozen) beeld += tekst((a + c) / 2 + 8, (b + d) / 2 - 7, `#${index + 1}`, 'class="omlijnd"');
  });
  beeld += knopen.map(([a, b]) => cirkel(a, b, 4)).join('');
  const i = Math.min(5, Math.floor(m.a / 4));
  const deel = (m.a - 4 * i) / 4;
  const y = knopen[i][1] * (1 - deel) + knopen[i + 1][1] * deel;
  beeld += voertuig(x(m.a), y - 6) + kracht(x(m.a), 92, p.P);
  if (p.P) beeld += schaalLijn(500, 272) + lijn(x(m.a), 94, x(m.a), y - 24, LAST, 1, 'stroke-dasharray="4 4"');
  return beeld;
}

function brugTekening(p, m) {
  if (p.type === 'vakwerk') return vakwerkTekening(p, m);
  const x = t => xBalk(t, 24, 577);
  const y0 = 173;
  const hoogte = d => 9 * d;
  const iLast = Math.round(m.a / 24 * (m.xs.length - 1));
  const deck = m.xs.map((t, i) => [x(t), y0 + Math.max(-31, Math.min(34, m.w[i] * (p.type === 'hang' ? .016 : .68)))]);
  const yDek = deck[iLast][1];
  kiesSchaal(p.type === 'boog' ? [p.P, m.H] : [p.P, m.A, m.B], p.type === 'boog' ? 55 : 60);
  let beeld = referentie(x(0), x(24), y0);
  beeld += kader(18, 240, 614, 44, '#d4e8f1') + lijn(20, 246, 630, 246, '#91bdcc', 2);
  if (p.type === 'boog') {
    const yBoog = (y, i) => 249 - hoogte(y) + Math.max(-12, Math.min(12, m.w[i] * .6));
    for (let i = 0; i < m.xs.length; i += 6) beeld += lijn(x(m.xs[i]), y0, x(m.xs[i]), yBoog(m.y[i], i), GRIJS, 5);
    beeld += pad(m.xs.map((t, i) => [x(t), yBoog(m.y[i], i)]), 'none', DRUK, 10);
    for (const i of [0, 24, 48]) beeld += cirkel(x(m.xs[i]), yBoog(m.y[i], i), 5);
    beeld += pijl(77, 272, 77 - pijlLengte(m.H), 272, DRUK) + pijl(560, 272, 560 + pijlLengte(m.H), 272, DRUK);
    beeld += tekst(319, 277, `Horizontale druk · ${f(m.H)} kN`, 'text-anchor="middle"');
  } else if (p.type === 'hang') {
    const top = 43;
    for (let i = 0; i < m.xs.length; i += 6) beeld += lijn(x(m.xs[i]), top - hoogte(m.y[i]), x(m.xs[i]), deck[i][1], TREK, 2);
    for (const t of [0, 24]) {
      beeld += kader(x(t) - 8, top, 16, 208, 'url(#betonkorrel)', `stroke="${DRUK}" stroke-width="3"`);
      beeld += pijl(x(t), 120, x(t), 154, DRUK, 2);
    }
    beeld += pad(m.xs.map((t, i) => [x(t), top - hoogte(m.y[i])]), 'none', TREK, 5);
    beeld += lijn(25, 117, x(0), top, TREK, 4) + lijn(x(24), top, 625, 117, TREK, 4);
    beeld += kader(19, 116, 22, 14, 'url(#betonkorrel)', `stroke="${INK}"`) + kader(608, 116, 22, 14, 'url(#betonkorrel)', `stroke="${INK}"`);
    beeld += tekst(319, 265, `Horizontale kabeltrek · ${f(m.H)} kN`, 'text-anchor="middle"');
  } else {
    beeld += pad(deck.map(([a, b]) => [a, b + 10]), 'none', DRUK, 7);
    beeld += pad(deck.map(([a, b]) => [a, b + 21]), 'none', TREK, 7);
    beeld += steun(x(0), y0 + 24) + steun(x(24), y0 + 24, true);
  }
  beeld += pad(deck, 'none', INK, 10) + pad(deck, 'none', '#edf2f7', 1.5, 'stroke-dasharray="11 9"');
  beeld += voertuig(x(m.a), yDek - 6) + kracht(x(m.a), yDek - 25, p.P);
  beeld += schaalLijn(290, 24);
  if (p.type === 'hang') beeld += tekst(319, 281, 'Dunne pijlen: niet op schaal', 'text-anchor="middle"');
  if (p.type !== 'boog') beeld += kracht(x(0), 216, m.A, 'reactie', 76) + kracht(x(24), 216, m.B, 'reactie', 559);
  if (m.ratio >= 1) {
    const t = p.type === 'hang' ? m.A > m.B ? x(0) : x(24) : x(m.a);
    const y = p.type === 'hang' ? 50 : yDek;
    beeld += cirkel(t, y, 13, '#fff', ROOD) + tekst(t, y + 6, '!', 'text-anchor="middle" fill="#ad291f"');
  }
  return beeld;
}

export function teken(id, p, m) {
  const beeld = id === 'fundering' ? funderingTekening(p, m)
    : id === 'vakwerk' ? vakwerkTekening(p, m)
    : id === 'brug' ? brugTekening(p, m) : balkTekening(id, p, m);
  return defs + kader(0, 0, 650, 300, 'url(#achtergrond)') + beeld;
}

export function grafiek({ reeksen, xLabel, yLabel, xHulp = '', grens }, fractie = .5) {
  const alle = reeksen.flatMap(r => r.punten);
  const ySet = alle.map(p => p.y).concat(grens === undefined ? [] : [grens]);
  const yMin = Math.min(0, ...ySet);
  const yMax = Math.max(0, ...ySet);
  const xMin = Math.min(0, ...alle.map(p => p.x));
  const xMax = Math.max(1, ...alle.map(p => p.x));
  const kandidaten = [...new Set(alle.map(p => p.x))].sort((a, b) => a - b);
  const index = Math.round(fractie * (kandidaten.length - 1));
  const meetX = kandidaten[index];
  const meting = reeksen.flatMap(r => {
    const waarden = r.punten.filter(p => p.x === meetX).map(p => f(p.y, 2));
    return waarden.length ? [`${r.naam} ${waarden.join(' → ')}`] : [];
  });
  const x = v => 83 + (v - xMin) / (xMax - xMin) * 535;
  const y = v => 132 - (v - yMin) / (yMax - yMin || 1) * 104;
  let beeld = tekst(82, 17, yLabel);
  for (const waarde of [...new Set([yMin, 0, yMax])]) {
    beeld += lijn(83, y(waarde), 618, y(waarde), waarde === 0 ? INK : '#b5c5d3');
    beeld += tekst(75, y(waarde) + 5, f(waarde, 2), 'text-anchor="end"');
  }
  beeld += lijn(83, 28, 83, 134, INK);
  beeld += tekst(83, 154, f(xMin, 2), 'text-anchor="middle"');
  beeld += tekst(616, 154, f(xMax, 2), 'text-anchor="end"');
  beeld += tekst(350, 169, xLabel, 'text-anchor="middle"');
  if (grens !== undefined) beeld += lijn(83, y(grens), 618, y(grens), ROOD, 2, 'stroke-dasharray="8 5"');
  const kleuren = [DRUK, TREK, LAST];
  reeksen.forEach((r, i) => {
    if (r.balken) {
      r.punten.forEach(p => {
        const kleur = p.y > 0 ? TREK : DRUK;
        beeld += lijn(x(p.x), y(0), x(p.x), y(p.y), kleur, 10);
      });
    } else if (r.punten.length) {
      beeld += pad(r.punten.map(p => [x(p.x), y(p.y)]), 'none', kleuren[i], 3, i ? 'stroke-dasharray="8 4"' : '');
    }
  });
  if (meetX !== undefined) {
    beeld += lijn(x(meetX), 28, x(meetX), 132, GRIJS, 2, 'stroke-dasharray="3 4"');
    for (const p of alle.filter(p => p.x === meetX)) beeld += cirkel(x(meetX), y(p.y), 4, '#fff', INK);
  }
  return { beeld, index, meetX, meting: meting.join(' · '), aantal: kandidaten.length, beschrijving: [yLabel, xLabel, xHulp, ...reeksen.map(r => {
    if (!r.punten.length) return r.naam;
    const waarden = r.punten.map(p => p.y);
    return `${r.naam}: ${f(Math.min(...waarden), 2)} tot ${f(Math.max(...waarden), 2)}`;
  }), grens === undefined ? '' : `Grenslijn: ${f(grens, 2)}`].filter(Boolean).join('. ') };
}
