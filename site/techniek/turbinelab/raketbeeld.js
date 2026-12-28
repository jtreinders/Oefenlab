import {blue, orange, green, chart, label, repeat, text, warmtekleur} from '../machines/beeld.js';
import {mach, toestand, raket} from './raketmodel.js';

const INK = '#22354a', AS = 186, KAMER = 262, KEEL = 352, EIND = 536, n = x => Math.round(x * 10) / 10;
/** Halve hoogte van de binnenwand op plek x; de keel is 9 px, dus het vlak groeit met (h/9)². */
export function wand(x, eps) {
  if (x <= 318) return 26;
  if (x <= KEEL) { const u = (x - 318) / (KEEL - 318); return 26 - 17 * u * u * (3 - 2 * u); }
  return 9 * (1 + (Math.sqrt(eps) - 1) * ((x - KEEL) / (EIND - KEEL)) ** .72);
}
const punten = (a, b, k, f) => Array.from({length: k + 1}, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const lijn = q => q.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
/** Toestand langs de as: 41 punten van injector tot uitgang. */
export function verloop(p, r) {
  return punten(KAMER, EIND, 40, x => toestand(mach(Math.max(1.0001, (wand(x, p.eps) / 9) ** 2), r.s.g, x > KEEL), r.s, r.pc * 1e5));
}
const buis = (d, kleur, w = 9) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linejoin="round"/>`;
const stroom = (d, t, aan) => aan ? `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="3 9" stroke-dashoffset="${n(-(t * 120) % 12)}"/>` : '';
const pomp = (y, t, kleur) => `<path d="M139 ${y - 20}H191V${y + 20}H139Z" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/><rect x="144" y="${y - 15}" width="42" height="30" fill="${kleur}"/>${repeat(6, i => { const a = Math.PI * 2 * (i / 6 + t); return Math.sin(a) > 0 ? `<path d="M${n(165 + 17 * Math.cos(a))} ${y - 11}V${y + 11}" stroke="${INK}" stroke-width="3"/>` : ''; })}<rect x="147" y="${y - 3}" width="36" height="6" fill="url(#staal)" stroke="${INK}"/>`;

export function raketView(p, r, t, v) {
  if (v.overlay === 'Druk en snelheid') {
    const q = verloop(p, r), x = q.map(([a]) => (a - KAMER) / (EIND - KAMER) * 100), top = q.at(-1)[1].v;
    const keel = 84 + 5 * (KEEL - KAMER) / (EIND - KAMER) * 100;
    return chart('Plaats van injector naar uitgang (%)', 'Deel van de hoogste waarde (%)', [{name: 'Druk', color: blue, points: q.map(([, s], i) => [x[i], s.p / r.pc / 1000])}, {name: 'Snelheid', color: orange, points: q.map(([, s], i) => [x[i], s.v / top * 100])}, {name: 'Temperatuur', color: green, points: q.map(([, s], i) => [x[i], s.T / r.s.T * 100])}], null, {x: 100, y: 100})
      + `<path d="M${n(keel)} 84V292" stroke="${INK}" stroke-dasharray="4 5"/>${text('keel', n(keel) + 24, 286)}`;
  }
  if (v.overlay === 'Stuwkracht en hoogte') {
    const lijnen = [[p.eps, 'Jouw straalpijp', orange], [p.eps > 25 ? 12 : 60, p.eps > 25 ? 'Kortere straalpijp' : 'Langere straalpijp', blue]].map(([eps, name, color]) => ({name, color, points: punten(0, 60, 40, h => Math.max(0, raket({...p, eps, hoogte: h}).kracht / 1000))}));
    return chart('Hoogte (km)', 'Stuwkracht (kN)', lijnen, [p.hoogte, Math.max(0, r.kracht / 1000)], {x: 60, y: Math.ceil(Math.max(...lijnen.flatMap(l => l.points.map(q => q[1]))) / 250) * 250});
  }
  const he = wand(EIND, p.eps), aan = p.klep > 0, h = x => wand(x, p.eps), brand = r.s.naam === 'waterstof' ? '#e8c65a' : '#d99a4e', zuur = '#8cc7e2';
  const boven = punten(KAMER, EIND, 60, x => AS - h(x)), onder = boven.map(([x, y]) => [x, 2 * AS - y]);
  const q = aan ? verloop(p, r) : [];
  const verlopen = aan ? `<linearGradient id="raketwarmte" gradientUnits="userSpaceOnUse" x1="${KAMER}" x2="${EIND}">${q.filter((_, i) => i % 4 === 0).map(([x, s]) => `<stop offset="${n((x - KAMER) / (EIND - KAMER) * 100)}%" stop-color="${warmtekleur(s.T, 600, 3700)}"/>`).join('')}</linearGradient>` : '';
  // Straal buiten: breder bij te hoge uitgangsdruk, smaller bij te lage. Bij loslaten komt de straal al binnen los van de wand.
  const factor = Math.min(1.9, Math.max(.45, r.q ** .22)), los = r.los ? EIND - 60 * Math.min(1, .35 / r.q - .6) : EIND;
  const pluim = aan ? `<path d="M${EIND} ${n(AS - (r.los ? h(los) * .82 : he))}Q${EIND + 45} ${n(AS - he * factor)} 640 ${n(AS - he * factor)}V${n(AS + he * factor)}Q${EIND + 45} ${n(AS + he * factor)} ${EIND} ${n(AS + (r.los ? h(los) * .82 : he))}Z" fill="${warmtekleur(r.uit.T, 600, 3700)}" opacity=".55"/>` : '';
  const spleet = r.los && aan ? [1, -1].map(k => `<path d="M${n(los)} ${n(AS - k * h(los))}L${lijn(punten(los, EIND, 12, x => AS - k * h(x)))}L${EIND} ${n(AS - k * h(los) * .82)}Z" fill="#eaf4fa"/>`).join('') : '';
  // Deeltjes: even veel per seconde, dus dicht op elkaar in de kamer en ver uit elkaar na de keel.
  let deeltjes = '';
  if (aan && v.flow) {
    const tijd = [0]; for (let i = 1; i < q.length; i++) tijd.push(tijd[i - 1] + (q[i][0] - q[i - 1][0]) / ((q[i][1].v + q[i - 1][1].v) / 2) * 12);
    const eind = tijd.at(-1), N = 54, vEind = q.at(-1)[1].v / 12;
    deeltjes = repeat(N, i => { const s = ((i / N + t * .55) % 1) * (eind + 104 / vEind), baan = ((i * .618) % 1) * 1.7 - .85; let x, y;
      if (s < eind) { let j = 1; while (tijd[j] < s) j++; x = q[j - 1][0] + (q[j][0] - q[j - 1][0]) * (s - tijd[j - 1]) / (tijd[j] - tijd[j - 1]); y = AS + baan * h(x) * (r.los && x > los ? h(los) / h(x) * .8 : 1); }
      else { x = EIND + (s - eind) * vEind; y = AS + baan * (r.los ? h(los) * .8 : he) * (1 + (factor - 1) * Math.min(1, (x - EIND) / 60)); }
      return `<circle cx="${n(x)}" cy="${n(y)}" r="2.2" fill="#fff" stroke="${INK}" stroke-width=".8"/>`; });
  }
  const mond = 470, my = AS + h(mond) + 12, wandlijn = (w, kleur) => [boven.filter(([x]) => x <= EIND), onder].map((b, i) => `<path d="M${lijn(b.map(([x, y]) => [x, y + (i ? 6 : -6)]))}" fill="none" stroke="${kleur}" stroke-width="${w}" stroke-linejoin="round"/>`).join('');
  const koel = i => `M${lijn((i ? onder : boven).filter(([x]) => x <= mond).reverse().map(([x, y]) => [x, y + (i ? 6 : -6)]))}L252 ${AS + (i ? 32 : -32)}`;
  const kZ = 'M186 86H238V160', kB = `M186 292H${mond}V${n(my)}`;
  return `${verlopen}
    <rect x="12" y="26" width="86" height="100" rx="22" fill="url(#staal)" stroke="${INK}" stroke-width="2.5"/><rect x="19" y="46" width="72" height="73" rx="14" fill="${zuur}"/>
    <rect x="12" y="236" width="86" height="100" rx="22" fill="url(#staal)" stroke="${INK}" stroke-width="2.5"/><rect x="19" y="256" width="72" height="73" rx="14" fill="${brand}"/>
    ${buis('M91 86H142', zuur)}${buis('M91 292H142', brand)}${buis(kZ, zuur)}${buis(kB, brand)}
    ${buis('M212 86V166', zuur, 4)}${buis('M212 292V206', brand, 4)}${buis('M206 186H180', '#e9975a', 8)}${buis('M150 186H116V348', '#e9b48c', 8)}
    ${stroom('M91 86H142', t, aan && v.flow)}${stroom('M91 292H142', t, aan && v.flow)}${stroom(kZ, t, aan && v.flow)}${stroom(kB, t, aan && v.flow)}${stroom('M212 88V166', t, aan && v.flow)}${stroom('M212 290V206', t, aan && v.flow)}${stroom('M206 186H180M150 186H116V348', t, aan && v.flow)}
    <rect x="160" y="100" width="10" height="180" fill="url(#staal)" stroke="${INK}"/>${pomp(86, aan ? t : 0, zuur)}${pomp(292, aan ? t : 0, brand)}${pomp(186, aan ? t : 0, '#f1b27e')}
    <rect x="200" y="166" width="24" height="40" rx="7" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/>${aan ? `<path d="M212 173Q${n(220 + Math.sin(t * 40))} 186 212 199Q${n(204 - Math.sin(t * 47))} 186 212 173Z" fill="#ffd45e" stroke="#e2571e"/>` : ''}
    <path d="M${KAMER} ${AS - 26}L${lijn(boven)}L${lijn([...onder].reverse())}Z" fill="${aan ? 'url(#raketwarmte)' : '#eef4f8'}"/>${pluim}${spleet}${deeltjes}
    ${wandlijn(16, INK)}${wandlijn(12, '#b9c7d2')}${wandlijn(5, brand)}${v.flow && aan ? `<path d="${koel(0)}${koel(1)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="3 9" stroke-dashoffset="${n(-(t * 90) % 12)}"/>` : ''}
    <path d="M226 ${AS - 26}Q226 ${AS - 40} 240 ${AS - 40}H${KAMER + 6}V${AS + 40}H240Q226 ${AS + 40} 226 ${AS + 26}Z" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/><rect x="231" y="${AS - 26}" width="14" height="52" fill="${zuur}"/><rect x="249" y="${AS - 34}" width="10" height="68" fill="${brand}"/>
    ${repeat(5, i => `<path d="M244 ${AS - 20 + i * 10}H${KAMER + 8}" stroke="${zuur}" stroke-width="3.5"/><path d="M256 ${AS - 15 + i * 10}H${KAMER + 8}" stroke="${brand}" stroke-width="3"/>`)}
    ${aan ? repeat(5, i => `<path d="M${KAMER + 9} ${AS - 20 + i * 10}q${n(12 + 3 * Math.sin(t * 50 + i))} -5 ${n(26 + 5 * Math.sin(t * 37 + i * 2))} 0q-14 5 -${n(26 + 5 * Math.sin(t * 37 + i * 2))} 0Z" fill="#ffe28a"/>`) : ''}
    ${label('Vloeibare zuurstof', 8, 16, 50, 62)}${label(r.s.naam === 'waterstof' ? 'Vloeibare waterstof' : 'Kerosine', 8, 226, 50, 270)}${label('Pomp', 150, 48, 165, 78)}${label('Turbine', 28, 166, 150, 180)}${label('Gasgenerator', 234, 250, 218, 200)}
    ${label('Injector', 246, 112, 254, AS - 30)}${label('Verbrandingskamer', 270, 78, 292, AS - 14)}${label('Keel', 356, 130, KEEL, AS - 12)}${label('Straalpijp', 430, 46, 486, AS - h(486) - 6)}${label('Koelkanaal', 346, 276, 400, AS + h(400) + 6)}
    ${text(`uit: ${Math.round(r.uit.v / 10) * 10} m/s`, 632, 334, 'end')}${text(r.straal, 632, 354, 'end').replace('<text', '<text font-weight="700"')}`;
}
