const cijfers = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 });
// Een echt minteken (−) in plaats van een koppelteken, ook voor schermlezers duidelijker.
export const getal = n => cijfers.format(n).replace('-', '−');
export const svg = (label, inhoud, breedte = 560, hoogte = 340) =>
  `<svg viewBox="0 0 ${breedte} ${hoogte}" role="img" aria-label="${label}">${inhoud}</svg>`;

const kleuren = ['#176044', '#294a8d', '#a23f57', '#785618'];
const patronen = ['', '9 5', '3 5', '13 5 3 5'];

export function grafiek({ naam, x, y, reeksen, markering, rijen }) {
  const links = 65, rechts = 534, boven = 35, onder = 242;
  const px = v => links + (v - x.min) / (x.max - x.min) * (rechts - links);
  const py = v => onder - (v - y.min) / (y.max - y.min) * (onder - boven);
  const rooster = y.tikken.map(v => `<path d="M${links} ${py(v)}H${rechts}" stroke="${v === 0 ? '#758296' : '#dae2eb'}"/>
    <text x="55" y="${py(v) + 5}" text-anchor="end">${getal(v)}</text>`).join('');
  const xLabels = x.tikken.map(v => `<text x="${px(v)}" y="263" text-anchor="middle">${getal(v)}</text>`).join('');
  const lijnen = reeksen.map(({ punten }, i) => punten.length === 1
    ? `<circle cx="${px(punten[0][0])}" cy="${py(punten[0][1])}" r="5" fill="${kleuren[i]}"/>`
    : `<polyline points="${punten.map(([a,b]) => `${px(a).toFixed(2)},${py(b).toFixed(2)}`).join(' ')}"
       fill="none" stroke="${kleuren[i]}" stroke-width="3" stroke-linejoin="round" stroke-dasharray="${patronen[i]}"/>`).join('');
  const gekozen = markering ? `<path d="M${px(markering[0])} ${boven}V${onder}" stroke="#16233b" stroke-dasharray="2 4"/>
    ${markering.slice(1).map((v,i) => `<circle cx="${px(markering[0])}" cy="${py(v)}" r="5" fill="${kleuren[i]}" stroke="white" stroke-width="2"/>`).join('')}` : '';
  const legenda = reeksen.map(({ naam },i) => {
    const posX = i % 2 ? 300 : 66, posY = i < 2 ? 318 : 343;
    return `<path d="M${posX} ${posY - 5}h24" stroke="${kleuren[i]}" stroke-width="3" stroke-dasharray="${patronen[i]}"/>
      <text x="${posX + 30}" y="${posY}">${naam}</text>`;
  }).join('');
  const beeld = svg(`${naam}. De meetwaarden staan ook in een tabel onder de grafiek.`, `
    <rect width="560" height="100%" rx="12" fill="#f1f5f8"/>
    <g font-size="16"><text x="${links}" y="22" font-weight="700">${y.label}</text>
    ${rooster}<path d="M${links} ${boven}V${onder}H${rechts}" fill="none" stroke="#516278" stroke-width="2"/>
    ${xLabels}<text x="300" y="289" text-anchor="middle" font-weight="700">${x.label}</text>
    ${lijnen}${gekozen}${legenda}</g>`, 560, reeksen.length > 2 ? 360 : 332);
  return { beeld, tabel: { kop: [x.label, ...reeksen.map(r => r.naam)], rijen } };
}

export function reeks(begin, eind, stappen, functie) {
  return Array.from({ length: stappen + 1 }, (_, i) => {
    const x = begin + i / stappen * (eind - begin);
    return [x, functie(x)];
  });
}
