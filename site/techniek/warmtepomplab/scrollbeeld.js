import {blue, orange, bolt, chart, flow, label, repeat, text, warmtekleur} from '../machines/beeld.js';
import {S, BAAN, FOUT, INGEBOUWD, N, wandpunt, kamer} from './scrollmodel.js';

const INK = '#22354a', TAU = Math.PI * 2, X = 212, Y = 181, n = x => Math.round(x * 10) / 10;
const punt = ([x, y]) => `${n(X + x)} ${n(Y + y)}`, komma = (x, d = 1) => x.toLocaleString('nl-NL', {minimumFractionDigits: d, maximumFractionDigits: d});
const kleur = (p, r) => warmtekleur(p, r.pz * .55, Math.max(r.pp, r.pi) * 1.05);
/** Omtrek van één spiraal: buitenwand heen, binnenwand terug, met een rond begin en eind. */
export function spiraal(draai, dx, dy) {
  const rij = kant => Array.from({length: 171}, (_, i) => wandpunt(S.begin + (S.eind - S.begin) * i / 170, kant, draai, dx, dy));
  return `M${rij('buiten').map(punt).join('L')}L${rij('binnen').reverse().map(punt).join('L')}Z`;
}
const zwaartepunt = q => q.reduce(([a, b], [x, y]) => [a + x / q.length, b + y / q.length], [0, 0]);

export function scrollView(p, r, t, v) {
  if (v.overlay === 'Druk in een kamer') {
    const punten = Array.from({length: 41}, (_, i) => [i / 40 * r.omwentelingen, r.pz * (1 / (1 - (1 - 1 / INGEBOUWD) * i / 40)) ** N]), einde = r.omwentelingen, k = [...r.kamers].sort((a, b) => a.c - b.c)[0];
    const op = k ? [(1 - k.V) / (1 - 1 / INGEBOUWD) * r.omwentelingen, k.p] : null;
    return chart('Omwentelingen na het afsluiten', 'Druk (bar)', [{name: 'Druk in de kamer', color: blue, points: punten}, {name: 'Druk in de condensor', color: orange, points: [[0, r.pp], [1.5, r.pp]]}], op, {x: 1.5, y: Math.ceil(Math.max(r.pp, r.pi) / 5) * 5})
      + `<path d="M${n(84 + 500 * einde / 1.5)} 84V292" stroke="${INK}" stroke-dasharray="4 5"/>${text('gaat open naar het midden', n(84 + 500 * einde / 1.5) - 8, 282, 'end')}`;
  }
  if (v.overlay === 'Hele compressor') return heel(p, r, t, v);
  const vlak = r.kamers.flatMap(k => [0, 1].map(w => ({k, q: kamer(k.c, w, r.dx, r.dy)})));
  const straal = Math.hypot(...wandpunt(S.eind, 'buiten')) + BAAN + 6;
  const gas = v.flow ? vlak.map(({k, q}, j) => { const h = q.length / 2, aantal = 9; return repeat(aantal, i => { const u = (.1 + i * .7549 + .06 * Math.sin(t * 7 + i + j)) % 1, w = .25 + .5 * ((i * .5698 + .3) % 1), a = q[Math.round(u * (h - 1))], b = q[q.length - 1 - Math.round(u * (h - 1))]; return `<circle cx="${n(X + a[0] + (b[0] - a[0]) * w)}" cy="${n(Y + a[1] + (b[1] - a[1]) * w)}" r="2.2" fill="#fff" stroke="${INK}" stroke-width=".8"/>`; }); }).join('') : '';
  const waarde = vlak.filter((_, i) => i % 2 === 0).map(({k, q}) => ({k, z: q[Math.round(q.length * .25)], b: q[Math.round(q.length * .75)]}));
  const doel = waarde[0], [ox, oy] = [r.dx, r.dy];
  // Binnen het binnenste raakpunt staat alles in open verbinding met het persgat.
  const c0 = Math.min(...r.kamers.map(k => k.c)), rand = (van, tot, kant, draai) => Array.from({length: 49}, (_, i) => wandpunt(van + (tot - van) * i / 48, kant, draai, draai ? ox : 0, draai ? oy : 0));
  const midden = [0, 1].map(w => [...rand(S.begin, c0, 'binnen', w), ...rand(c0 - Math.PI, S.begin, 'buiten', 1 - w)]);
  return `<circle cx="${X}" cy="${Y}" r="${n(straal + 13)}" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/><circle cx="${X}" cy="${Y}" r="${n(straal)}" fill="${kleur(r.pz, r)}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M30 ${Y - 13}H${n(X - straal + 4)}V${Y + 13}H30Z" fill="${kleur(r.pz, r)}"/><path d="M30 ${Y - 13}H${n(X - straal - 4)}M30 ${Y + 13}H${n(X - straal - 4)}" stroke="${INK}" stroke-width="3"/>
    ${vlak.map(({k, q}) => `<path d="M${q.map(punt).join('L')}Z" fill="${kleur(k.p, r)}"/>`).join('')}${midden.map(q => `<path d="M${q.map(punt).join('L')}Z" fill="${kleur(r.pp, r)}" stroke="${kleur(r.pp, r)}" stroke-width="7"/>`).join('')}<circle cx="${X}" cy="${Y}" r="17" fill="${kleur(r.pp, r)}"/>${gas}
    <path d="${spiraal(0, 0, 0)}" fill="#8fa3b3" stroke="${INK}" stroke-width="1.3"/><path d="${spiraal(1, ox, oy)}" fill="#f0b46c" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="${X}" cy="${Y}" r="6.5" fill="${kleur(r.pp, r)}" stroke="${INK}" stroke-width="1.6"/>
    ${v.flow ? flow(`M34 ${Y}H${n(X - straal + 8)}`, t * 2, INK) : ''}
    ${label('Zuigpoort', 6, 140, 44, Y - 9)}${label('Persgat', 414, 338, X + 3, Y + 3)}
    ${label('Vaste spiraal', 414, 34, ...wandpunt(S.eind - .9, 'binnen').map((q, i) => n(q + [X, Y][i])))}${label('Bewegende spiraal', 414, 66, ...wandpunt(S.eind - TAU * .62, 'binnen', 1, ox, oy).map((q, i) => n(q + [X, Y][i])))}
    ${doel ? label('Gesloten kamer', 414, 98, n(X + (doel.z[0] + doel.b[0]) / 2), n(Y + (doel.z[1] + doel.b[1]) / 2)) : ''}
    <g transform="translate(510 196)"><circle r="38" fill="#eef4f8" stroke="${INK}"/><circle r="${n(BAAN * 1.5)}" fill="none" stroke="${INK}" stroke-dasharray="4 4"/><path d="M0 0L${n(ox * 1.5)} ${n(oy * 1.5)}" stroke="${INK}" stroke-width="3"/><circle cx="${n(ox * 1.5)}" cy="${n(oy * 1.5)}" r="7" fill="#f0b46c" stroke="${INK}" stroke-width="1.5"/></g>${text('baan van de spiraal', 510, 252)}
    ${text(`zuigdruk ${komma(r.pz)} bar`, 414, 284, 'start')}${text(`persdruk ${komma(r.pp)} bar`, 414, 304, 'start')}`;
}

/** Doorsnede over de as: spiralen boven, krukas en elektromotor eronder. De wandplaatsen volgen uit dezelfde evolventen. */
function heel(p, r, t, v) {
  const cx = 320, k = .62, dwars = (draai, dx) => { const uit = []; for (const kant of ['buiten', 'binnen']) { let vorig; for (let i = 0; i <= 400; i++) { const phi = S.begin + (S.eind - S.begin) * i / 400, q = wandpunt(phi, kant, draai); if (vorig && vorig[1] * q[1] <= 0) uit.push([phi, q[0] + dx]); vorig = q; } } return uit; };
  const wanden = (draai, dx, y0, y1, vul) => { const q = dwars(draai, dx).map(a => a[1]).sort((a, b) => a - b); let o = ''; for (let i = 0; i + 1 < q.length; i += 2) o += `<rect x="${n(cx + q[i] * k)}" y="${y0}" width="${n((q[i + 1] - q[i]) * k)}" height="${y1 - y0}" fill="${vul}" stroke="${INK}"/>`; return o; };
  const dx = r.dx * k, zuig = kleur(r.pz, r), pers = kleur(r.pp, r), draai = i => Math.cos(TAU * (i / 8) - r.theta);
  return `<path d="M210 60Q210 22 250 22H390Q430 22 430 60V322Q430 344 408 344H232Q210 344 210 322Z" fill="${zuig}" stroke="${INK}" stroke-width="7"/><path d="M210 60Q210 22 250 22H390Q430 22 430 60V322Q430 344 408 344H232Q210 344 210 322Z" fill="none" stroke="#9fb2c1" stroke-width="3.5"/>
    <path d="M214 76V60Q214 26 250 26H390Q426 26 426 60V76Z" fill="${pers}"/><path d="M311 28V6H329V28" fill="${pers}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M213 318H427V322Q427 341 408 341H232Q213 341 213 322Z" fill="#e2bd55"/><path d="M150 146H213V170H150" fill="${zuig}" stroke="${INK}" stroke-width="2.5"/><rect x="208" y="147.5" width="8" height="21" fill="${zuig}"/>
    <path d="M214 76H426V94H327V76H313V94H214Z" fill="#8fa3b3" stroke="${INK}" stroke-width="1.6"/><rect x="314" y="76" width="12" height="18" fill="${pers}"/>
    <rect x="214" y="94" width="14" height="22" fill="#8fa3b3" stroke="${INK}"/><rect x="412" y="94" width="14" height="22" fill="#8fa3b3" stroke="${INK}"/>
    ${[...r.kamers].sort((a, b) => b.c - a.c).map(q => { const b = Math.hypot(...wandpunt(q.c + Math.PI, 'binnen')) * k; return `<rect x="${n(cx - b)}" y="94" width="${n(2 * b)}" height="30" fill="${kleur(q.p, r)}"/>`; }).join('')}<rect x="311" y="94" width="18" height="30" fill="${pers}"/>
    ${wanden(0, 0, 94, 123, '#8fa3b3')}<g>${wanden(1, r.dx, 95, 124, '#f0b46c')}<rect x="${n(cx - 92 + dx)}" y="124" width="184" height="12" fill="#f0b46c" stroke="${INK}" stroke-width="1.5"/><path d="M${n(cx - 17 + dx)} 136V160H${n(cx - 11 + dx)}V142H${n(cx + 11 + dx)}V160H${n(cx + 17 + dx)}V136Z" fill="#f0b46c" stroke="${INK}"/></g>
    <path d="M214 178H290V166H278V140H214Z M426 178H350V166H362V140H426Z" fill="url(#gietwerk)" stroke="${INK}" stroke-width="1.6"/>
    <rect x="${n(cx - 11 + dx)}" y="143" width="22" height="24" fill="url(#staal)" stroke="${INK}"/><path d="M302 166H338V182H331V330H309V182H302Z" fill="url(#staal)" stroke="${INK}" stroke-width="1.6"/>
    <path d="M222 206H278V292H222Z M362 206H418V292H362Z" fill="#7f95a6" stroke="${INK}" stroke-width="1.6"/>${[[226, 194], [366, 194], [226, 292], [366, 292]].map(([x, y]) => `<rect x="${x}" y="${y}" width="48" height="12" rx="5" fill="#cf7f3f" stroke="${INK}"/>`).join('')}
    <rect x="284" y="206" width="72" height="86" fill="#c4d0da" stroke="${INK}" stroke-width="1.6"/>${repeat(8, i => Math.sin(TAU * i / 8 - r.theta) > 0 ? `<path d="M${n(320 + 34 * draai(i))} 208V290" stroke="#5d7487" stroke-width="3"/>` : '')}<rect x="309" y="204" width="22" height="126" fill="url(#staal)" opacity=".9"/>
    ${v.flow ? flow('M152 158H206', t * 2, INK) + flow('M320 90V12', t * 2, INK) + `<path d="M320 336V150" stroke="#e2bd55" stroke-width="3" stroke-dasharray="4 7" stroke-dashoffset="${n(-(t * 60) % 11)}"/>` : ''}
    ${label('Persgas naar condensor', 452, 24, 326, 14)}${label('Vaste spiraal', 452, 84, 420, 86)}${label('Bewegende spiraal', 452, 126, n(cx + 86 + dx), 130)}${label('Kruktap', 452, 166, n(cx + 9 + dx), 156)}${label('Stator met spoelen', 452, 236, 400, 250)}${label('Rotor', 452, 272, 350, 270)}${label('Olie', 452, 326, 400, 332)}
    ${label('Gas uit verdamper', 14, 132, 160, 152)}${label('Lager', 120, 206, 296, 172)}${label('Oliekanaal in de as', 20, 300, 316, 304)}`;
}

/** Thermostatisch expansieventiel met een stukje verdamper en de voeler op de zuigleiding. */
export function ventielView(p, r, t, v) {
  if (v.overlay === 'Krachten op het membraan') {
    const y = q => 300 - q * 26, x = [130, 300], b = 90, blok = (x, laag, hoog, vul, naam) => `<rect x="${x}" y="${n(y(hoog))}" width="${b}" height="${n(y(laag) - y(hoog))}" fill="${vul}" stroke="${INK}" stroke-width="1.5"/>${text(naam, x + b + 8, n((y(hoog) + y(laag)) / 2 + 5), 'start')}`;
    const evenwicht = p.fout === FOUT[0];
    return `<path d="M80 40V300H600" fill="none" stroke="${INK}" stroke-width="2"/>${[0, 2, 4, 6, 8].map(q => `<path d="M76 ${y(q)}H600" stroke="#d7e2eb"/>${text(q, 68, y(q) + 5, 'end')}`).join('')}${text('Druk op het membraan (bar)', 80, 28, 'start')}
      ${blok(x[0], 0, r.pv, '#f0b46c', 'voeler')}${blok(x[1], 0, r.pe, '#8cc7e2', 'verdamper')}${blok(x[1], r.pe, r.pe + r.veer, '#b9c7d2', 'veer')}${text('openen', x[0] + 45, 324)}${text('sluiten', x[1] + 45, 324)}
      ${text(evenwicht ? 'Beide kanten zijn in evenwicht.' : r.open > .5 ? 'De voelerdruk wint: helemaal open.' : 'De voelerdruk valt weg: helemaal dicht.', 340, 350).replace('<text', '<text font-weight="700"')}`;
  }
  const o = r.open, naald = 166 + 11 * o, buig = 6 * o, INV = '#d98a5b', VER = '#8cc7e2', aan = o > .02 && v.flow;
  // Verdamperslang: zes banen. r.nat is het deel waarin nog vloeistof verdampt; daarna alleen damp die opwarmt.
  const x0 = 330, x1 = 560, banen = [186, 212, 238, 264, 290, 316], stukken = []; let d = `M196 206H262Q286 206 296 ${banen[0]}H${x0}`;
  banen.forEach((y, i) => { const van = i % 2 ? x1 : x0, naar = i % 2 ? x0 : x1; d += `H${naar}`; stukken.push([van, y, naar, y]); if (i < 5) d += `Q${naar + (i % 2 ? -26 : 26)} ${y + 13} ${naar} ${banen[i + 1]}`; });
  const lengte = q => q * 6, plek = s => { const i = Math.min(5, Math.floor(s)), [a, y, b] = stukken[i]; return [a + (b - a) * Math.min(1, s - i), y]; };
  const druppels = aan ? repeat(46, i => { const s = lengte((i / 46 + t * .22 * (.4 + o)) % 1), rest = r.vloeistof ? 1 : s / 6 / Math.max(.01, r.nat); const [x, y] = plek(s); return rest < 1 || r.vloeistof ? `<ellipse cx="${n(x)}" cy="${n(y + 3)}" rx="${n(6 * (1 - .75 * Math.min(1, r.vloeistof ? s / 6 * .7 : rest)))}" ry="${n(3.6 * (1 - .6 * Math.min(1, r.vloeistof ? s / 6 * .7 : rest)))}" fill="${blue}"/>` : `<circle cx="${n(x)}" cy="${n(y)}" r="1.8" fill="#fff" stroke="${INK}" stroke-width=".8"/>`; }) : '';
  const grens = plek(lengte(Math.min(.999, r.nat))), voeler = p.fout === FOUT[1] ? [250, 262] : [286, 298];
  return `<path d="${d}V316H250Q236 316 236 330V360" fill="none" stroke="${INK}" stroke-width="22" stroke-linejoin="round"/><path d="${d}V316H250Q236 316 236 330V360" fill="none" stroke="${VER}" stroke-width="16" stroke-linejoin="round"/>
    ${repeat(11, i => `<path d="M${346 + i * 20} 170V330" stroke="#8fa0b0" stroke-width="2.5" opacity=".75"/>`)}${druppels}
    <path d="M14 196H104V216H14Z" fill="${INV}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M88 82H212V112H196V172H200V240H176V300H124V240H88V172H104V112H88Z" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/>
    <path d="M124 112H176V166H124Z" fill="${VER}" stroke="${INK}"/><path d="M88 188H136V178H164V188H212V224H88Z" fill="none"/>
    <path d="M90 196H122V186H140V178H160V186H140V226H176V286H124V216H90Z" fill="${INV}"/><path d="M140 166H160V178H140Z" fill="${VER}"/>
    <rect x="128" y="236" width="44" height="50" fill="${INV}"/>
    <path d="M124 186H138V178H124ZM162 186H176V178H162Z" fill="#7f95a6" stroke="${INK}"/><path d="M176 156H212V216H200V172H176Z" fill="${VER}"/>
    <path d="M92 90Q150 ${n(90 + 2 * buig)} 208 90" fill="none" stroke="${INK}" stroke-width="4"/><path d="M92 88Q150 ${n(88 + 2 * buig)} 208 88V64Q150 40 92 64Z" fill="#f0b46c" stroke="${INK}" stroke-width="2"/><path d="M94 93Q150 ${n(93 + 2 * buig)} 206 93V110H94Z" fill="${VER}"/>
    <path d="M150 ${n(90 + buig)}V${n(naald + 8)}" stroke="${INK}" stroke-width="7"/><path d="M150 ${n(90 + buig)}V${n(naald + 8)}" stroke="#d5e0e8" stroke-width="4"/>
    <path d="M137 ${n(naald + 26)}L145 ${n(naald + 13)}H155L163 ${n(naald + 26)}V${n(naald + 32)}H137Z" fill="url(#staal)" stroke="${INK}" stroke-width="1.8"/>
    <path d="M${repeat(9, i => `${i ? 'L' : ''}${i % 2 ? 164 : 136} ${n(naald + 34 + i * (274 - naald - 34) / 8)}`)}" fill="none" stroke="${INK}" stroke-width="3"/><path d="M130 276H170V288H130Z" fill="url(#staal)" stroke="${INK}" stroke-width="1.5"/><path d="M144 288H156V314H144Z" fill="url(#staal)" stroke="${INK}" stroke-width="1.5"/>
    <path d="M150 52V30H300V${voeler[1] - 40}L${voeler[0] + 20} ${voeler[1] - 5}" fill="none" stroke="${INK}" stroke-width="5"/><path d="M150 52V30H300V${voeler[1] - 40}L${voeler[0] + 20} ${voeler[1] - 5}" fill="none" stroke="#f0b46c" stroke-width="2.4"/>
    <rect x="${voeler[0] - 18}" y="${voeler[1] - 7}" width="40" height="13" rx="6" fill="${p.fout === FOUT[2] ? '#dfe5ea' : '#f0b46c'}" stroke="${INK}" stroke-width="2"/>
    ${aan ? flow('M18 206H86', t, INK) : ''}${v.flow ? repeat(4, i => `<path d="M${350 + 60 * i} 142V156" stroke="${orange}" stroke-width="3" marker-end="url(#pijl)"/>`) : ''}
    ${r.nat < .995 && !r.vloeistof ? `<path d="M${n(grens[0])} ${n(grens[1] - 13)}V${n(grens[1] + 13)}" stroke="#b3261e" stroke-width="4"/>${label('Alles verdampt', 452, 344, n(grens[0]), n(grens[1] + 10))}` : ''}
    ${label('Membraan', 8, 70, 100, 91)}${label('Vloeistof in', 8, 160, 40, 200)}${label('Naald', 40, 252, 142, n(naald + 22))}${label('Veer', 40, 284, 138, 262)}${label('Stelschroef', 40, 334, 148, 306)}
    ${label('Haarbuis', 214, 22, 240, 30)}${label('Voeler', 180, 344, voeler[0] - 6, voeler[1])}${label('Verdamper', 440, 118, 440, 180)}${label('Naar compressor', 262, 342, 238, 346)}
    ${text(`oververhitting ${komma(r.sh, 1)} K`, 632, 30, 'end').replace('<text', '<text font-weight="700"')}${text(`klep ${Math.round(o * 100)}% open`, 632, 50, 'end')}${text(r.toestand, 632, 70, 'end')}${text('warme lucht', 634, 150, 'end')}`;
}
