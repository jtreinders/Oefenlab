/* Bruin bakken – de beelden. Geen DOM. Temperatuur, bruining en suikers komen uit kern.js. */
import {oppervlak, droogtijd, bruining, broodje, friet, kleurnaam, SUIKERS, BRUIN} from './kern.js';
import {f, klem, tx, lijn, bol, stip, reeks, mod, toeval, g, glad, meng, raadsel, kader, INKT, VAK, BLAUW, GRIJS, RAND, TAU, ZACHT} from '../keuken.js';

const ROOD = '#c2410c', trap = (rij, b) => { const i = rij.findIndex(q => b <= q[0]); return i < 0 ? rij.at(-1)[1] : i === 0 ? rij[0][1] : meng(rij[i - 1][1], rij[i][1], (b - rij[i - 1][0]) / (rij[i][0] - rij[i - 1][0])); };
export const korst = b => trap([[0, '#f3e3c3'], [.35, '#f0c05a'], [1.1, '#b36a24'], [2.2, '#5e3315'], [3, '#1f1712']], b), vlees = b => trap([[0, '#c98f86'], [.3, '#b98262'], [1.1, '#8f4f22'], [2.2, '#522c14'], [3, '#1f1712']], b);
const wolkje = (x, y, t, i, k = GRIJS) => { const u = mod(t * .45 + i * .37, 1); return `<path d="M${f(x)} ${f(y - 46 * u)}q-7 -7 0 -14t0 -14" fill="none" stroke="${k}" stroke-width="3" stroke-linecap="round" opacity="${f(.9 * (1 - u))}"/>`; };
const vlam = (x, y, h, t, i) => { const q = h * (1 + .12 * Math.sin(t * 7 + i * 2)); return `<path d="M${x} ${y}q-9 ${f(-q * .5)} 0 ${f(-q)}q9 ${f(q * .5)} 0 ${f(q)}z" fill="#f08a3c" stroke="${ROOD}" stroke-width="1.4"/>`; };

/* Suiker (zeshoek) en aminozuur (blokje met een punt). */
const suiker = (x, y, r = 17, vul = '#ffffff') => `<path d="M${reeks(6, i => `${f(x + r * Math.cos(i * TAU / 6))} ${f(y + r * Math.sin(i * TAU / 6))}`).join('L')}Z" fill="${vul}" ${RAND}/>`;
const amino = (x, y, m = 1) => g(x, y, `<path d="M-15 -11H9L18 0L9 11H-15Z" fill="#7fb2ea" ${RAND}/>`, m);
const BRUINSTOF = '#8a4b1c', GEUR = '#f2b632';

const S = {
  /* Uit suikers en aminozuren ontstaan geurstoffen en bruine stoffen. u: 0 los, .5 paren, 1 klaar. */
  reactie(B) {
    const u = t => B.u0 + (B.u1 - B.u0) * klem((t - .6) / 4.2, 0, 1), klaar = B.u1 > .5;
    const vast = kader(20, 20, 440, 250, '#fdf3e4') + tx(240, 300, klaar ? 'boven ongeveer 140 °C gaat het snel' : 'suikers en aminozuren in deeg, melk en vlees', 'middle', 17, VAK);
    const P = [[92, 88], [240, 94], [388, 86], [96, 204], [244, 210], [386, 202]];
    return {vast, eind: 5.5, los: t => { const q = u(t), samen = glad(q / .45), los = glad((q - .5) / .5); return P.map(([x, y], i) => { const h = [.2, -.3, .4, -.25, .3, -.15][i], d = 46 * (1 - samen) + 15, tr = 1 + 1.6 * samen, ax = x + tr * Math.sin(t * 6 + i), ay = y + tr * Math.cos(t * 7 + i);
      if (!los) return suiker(ax - d * Math.cos(h) * .7, ay - d * Math.sin(h) * .6) + amino(ax + d * Math.cos(h) * .7, ay + d * Math.sin(h) * .6);
      const mx = x + (240 + (i % 3 - 1) * 46 - x) * los, my = y + (178 + (i < 3 ? -20 : 20) - y) * los, op = mod(t * .16 + i * .17, 1), gy = y - (y - 40) * op;
      return `<circle cx="${f(mx)}" cy="${f(my)}" r="${f(18 + 9 * los)}" fill="${meng('#e9c48a', BRUINSTOF, los)}" ${RAND}/>` + [0, 1].map(k => `<circle cx="${f(x + (k ? 26 : -22) + 8 * Math.sin(t * 2 + i + k))}" cy="${f(klem(gy + (k ? 14 : 0), 32, 258))}" r="6" fill="${GEUR}" stroke="${INKT}" stroke-width="1.4" opacity="${f(los)}"/>`).join(''); }).join(''); },
    label: klaar ? 'Suikers en aminozuren zoeken elkaar op, reageren en vormen kleine geurstoffen die wegvliegen en grote bruine stoffen die blijven.' : 'Losse suikers, getekend als zeshoeken, en losse aminozuren, getekend als blauwe blokjes met een punt.',
    legenda: [['#ffffff', 'suiker (zeshoek)'], ['#7fb2ea', 'aminozuur'], ...(klaar ? [[GEUR, 'geurstof (gas)'], [BRUINSTOF, 'bruine stof']] : [])]};
  },
  /* Vlees in een pan, met de temperatuur van het oppervlak in een grafiek. */
  pan(B) {
    const {T, t, water = 'nat', geheim} = B, o = oppervlak(t, T, water), b = bruining(t, T, water), d = droogtijd(T, water), nat = klem(1 - t / d, 0, 1), rest = d === Infinity ? 1 : nat;
    const X = q => 262 + 200 * q / 10, Y = q => 270 - 220 * q / 220, L = reeks(81, j => [X(j / 8), Y(oppervlak(j / 8, T, water))]);
    const vast = `<path d="M16 208H190V230Q190 240 180 240H26Q16 240 16 230Z" fill="#cfd6df" ${RAND}/><path d="M190 216L232 204" stroke="${INKT}" stroke-width="9" stroke-linecap="round"/>`
      + `<path d="M36 156Q36 140 54 140H152Q170 140 170 156V196H36Z" fill="#d9a29a" ${RAND}/><rect x="36" y="188" width="134" height="16" rx="3" fill="${geheim ? '#fff' : vlees(b)}" ${RAND}/>` + (geheim ? tx(103, 203, '?', 'middle', 18, VAK) : '')
      + (rest > .05 && !geheim ? `<rect x="24" y="203" width="158" height="5" fill="${BLAUW}" opacity="${f(.25 + .5 * rest)}"/>` : '') + tx(103, 172, 'vlees', 'middle', 15) + tx(103, 34, `pan ${T} °C`, 'middle', 17, VAK) + tx(103, 56, water === 'nat' ? 'vlees is nat' : 'vlees is drooggedept', 'middle', 14)
      + (geheim ? '' : tx(103, 304, `onderkant: ${kleurnaam(b)}`, 'middle', 16, VAK))
      + `<rect x="262" y="${f(Y(220))}" width="204" height="${f(Y(BRUIN) - Y(220))}" fill="#f3dcc0"/>` + [0, 50, 100, 150, 200].map(q => lijn([[262, Y(q)], [466, Y(q)]], '#dde3ea', 1.2) + tx(256, Y(q) + 5, q, 'end', 14)).join('') + [0, 2, 4, 6, 8, 10].map(q => tx(X(q), 288, q, 'middle', 14)).join('') + lijn([[262, 40], [262, 270], [468, 270]], INKT, 2)
      + tx(222, 26, 'oppervlak (°C)', 'start', 15) + tx(466, 308, 'tijd (min)', 'end', 15) + tx(462, 66, 'hier wordt het snel bruin', 'end', 14, '#7a3d0a') + lijn([[262, Y(100)], [466, Y(100)]], BLAUW, 2, stip) + tx(462, Y(100) + 20, 'water verdampt', 'end', 14, BLAUW) + lijn(L, VAK, 3.4)
      + (geheim ? '' : lijn([[X(t), 270], [X(t), Y(o)]], INKT, 1.6, stip) + bol(X(t), Y(o), 6, VAK));
    return {vast, eind: 1, los: tt => reeks(5, i => vlam(40 + 32 * i, 276, 8 + 22 * klem((T - 90) / 130, 0, 1), tt, i)).join('') + (geheim ? '' : reeks(rest > .05 ? 5 : 2, i => wolkje(34 + 34 * i + (rest > .05 ? 0 : 40), 134, tt, i)).join('')),
      label: `Vlees in een pan van ${T} graden na ${t} minuten. ${water === 'nat' ? 'Het vlees is nat.' : 'Het vlees is drooggedept.'} Rechts een grafiek van de temperatuur van het oppervlak.` + (geheim ? ' Lees de temperatuur af.' : ` Het oppervlak is ${Math.round(o)} graden en de onderkant is ${kleurnaam(b)}.`), legenda: [[BLAUW, 'water op 100 °C'], ['#f3dcc0', `boven ${BRUIN} °C`]]};
  },
  /* Vijf hoopjes suiker op één plaat. */
  suiker(B) {
    const {T, geheim} = B, vast = `<rect x="14" y="196" width="452" height="16" rx="6" fill="#cfd6df" ${RAND}/>` + tx(240, 40, `plaat ${T} °C`, 'middle', 20, VAK) + SUIKERS.map((s, i) => { const x = 58 + 91 * i, heet = T >= s.T, b = klem((T - s.T) / 14, 0, 3);
      const vorm = geheim ? raadsel(x, 180) : heet ? `<path d="M${x - 38} 196Q${x - 34} 180 ${x} 180T${x + 38} 196Z" fill="${trap([[0, '#f6d57a'], [1, '#c9802a'], [2, '#7a3d12'], [3, '#1f1712']], b)}" ${RAND}/>` : `<path d="M${x - 32} 196L${x - 8} 158Q${x} 150 ${x + 8} 158L${x + 32} 196Z" fill="#fff" ${RAND}/>` + reeks(7, k => `<rect x="${f(x - 18 + 36 * toeval(k + i * 9))}" y="${f(176 + 14 * toeval(k + 40 + i))}" width="4" height="4" fill="#cbd5e1"/>`).join('');
      return vorm + tx(x, 240, s.n, 'middle', 15) + tx(x, 259, s.w, 'middle', 14, ZACHT) + tx(x, 284, `${s.T} °C`, 'middle', 16, geheim ? INKT : heet ? ROOD : INKT); }).join('') + tx(240, 312, 'vanaf deze temperatuur wordt de suiker bruin', 'middle', 14);
    return {vast, eind: 1, los: t => geheim ? '' : SUIKERS.map((s, i) => T >= s.T ? reeks(3, k => wolkje(40 + 91 * i + 18 * k, 168, t, k + i, T - s.T > 35 ? '#4a4a4a' : '#d9a441')).join('') : '').join(''),
      label: `Vijf suikers op een plaat van ${T} graden. ` + SUIKERS.map(s => `${s.n} vanaf ${s.T} graden${geheim ? '' : T >= s.T ? ', nu bruin' : ', nu wit'}`).join('; ') + '.', legenda: []};
  },
  /* Drie broodjes in dezelfde oven: zuur, gewoon, basisch. */
  zuurgraad(B) {
    const t = B.t, rij = [['zuur', 'met citroen', '#d9472b'], ['gewoon', 'alleen deeg', GRIJS], ['basisch', 'met loog', BLAUW]];
    const vast = `<rect x="14" y="54" width="452" height="190" rx="12" fill="#fbeee0" ${RAND}/>` + [92, 206].map(y => lijn([[22, y + 20], [458, y + 20]], GRIJS, 3)).slice(1).join('') + tx(240, 36, `oven 200 °C, ${t} min`, 'middle', 18, VAK) + rij.map(([z, w, k], i) => { const x = 90 + 150 * i, b = broodje(t, z);
      return `<path d="M${x - 58} 224Q${x - 64} 150 ${x} 146T${x + 58} 224Z" fill="${B.open ? '#fff' : korst(b)}" ${RAND}/>` + (B.open ? raadsel(x, 206) : lijn([[x - 24, 176], [x - 8, 164]], INKT, 2) + lijn([[x + 2, 172], [x + 18, 162]], INKT, 2)) + `<rect x="${x - 40}" y="258" width="80" height="6" rx="3" fill="${k}"/>` + tx(x, 284, z, 'middle', 17) + tx(x, 304, B.open ? w : kleurnaam(b), 'middle', 15, B.open ? ZACHT : VAK); }).join('');
    return {vast, eind: 1, los: tt => reeks(6, i => wolkje(50 + 76 * i, 128, tt, i, '#e0a060')).join(''), label: `Drie broodjes na ${t} minuten in een oven van 200 graden.` + (B.open ? ' Eén is zuur gemaakt, één is gewoon en één is basisch gemaakt.' : ' ' + rij.map(([z]) => `${z}: ${kleurnaam(broodje(t, z))}`).join('; ') + '.'), legenda: []};
  },
  /* Friet: kleur en acrylamide. */
  friet(B) {
    const {T, t} = B, b = friet(t, T), a = T < 120 ? 0 : klem(b / 3, 0, 1), kook = T <= 100;
    const vast = `<path d="M22 110H238L224 262H36Z" fill="${kook ? '#d9ebfb' : '#f7e3a6'}" ${RAND}/>` + reeks(9, i => g(56 + 18 * i, 172 + 14 * (i % 3), `<rect x="-7" y="-54" width="14" height="108" rx="3" fill="${korst(b)}" stroke="${INKT}" stroke-width="1.6"/>`, 1, -14 + 7 * (i % 5))).join('') + tx(130, 40, kook ? 'koken in water' : `bakken op ${T} °C`, 'middle', 18, VAK) + tx(130, 64, `${String(t).replace(".", ",")} minuten`, 'middle', 16) + tx(130, 296, kleurnaam(b), 'middle', 18, VAK)
      + tx(376, 40, 'acrylamide', 'middle', 17) + `<rect x="340" y="60" width="72" height="200" rx="8" fill="#fff" ${RAND}/>` + (a > .01 ? `<rect x="343" y="${f(257 - 194 * a)}" width="66" height="${f(194 * a)}" rx="5" fill="${meng('#e7b94b', '#b3261e', a)}"/>` : '') + tx(418, 74, 'veel', 'start', 14) + tx(418, 256, 'weinig', 'start', 14) + tx(376, 296, T < 120 ? 'ontstaat niet' : a < .25 ? 'laag' : a < .55 ? 'hoger' : 'hoog', 'middle', 18, VAK);
    return {vast, eind: 1, los: tt => reeks(9, i => { const u = mod(tt * .6 + i * .31, 1); return `<circle cx="${f(48 + 164 * toeval(i))}" cy="${f(250 - 130 * u)}" r="${f(3 + 3 * toeval(i + 9))}" fill="#fff" stroke="${GRIJS}" stroke-width="1.3" opacity="${f(1 - u * .6)}"/>`; }).join(''), label: `Friet na ${t} minuten ${kook ? 'in kokend water' : `in vet van ${T} graden`}. De friet is ${kleurnaam(b)}. ${T < 120 ? 'Er ontstaat geen acrylamide.' : `De meter voor acrylamide staat op ${Math.round(a * 100)} procent.`}`, legenda: []};
  }
};
export const teken = B => S[B.scene](B);
