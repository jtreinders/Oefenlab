/* Hulpbouw: bouwdoos voor de animaties onder de hulpknoppen van Uitleg bij natuurkunde (LABSTIJL.md §7a, issue #2276).
   De tekenmotor is ../scheikunde/uitlegbeeld.js, de kleuren en de klok komen uit hulpbeeld.js. Hier staan de dingen die vaak terugkomen:
   mens, auto, huis, lamp, batterij, golf, stroom langs een draad, deeltjes in een vak, balkje, bak water, magneet, spoel, planeet.
     film('naam', 'Wat je ziet, in één zin.', 200, { vast ding }, ['Zin bij beeld 1.', { ding }], ['Zin bij beeld 2.', { ding }]);
   Een ding is ['soort', x, y, { … }]. Houdt het zijn id, dan schuift of groeit het. Gebruik de namen s, x, y en o niet als eigenschap.
   Dingen die blijven bewegen (golf, stroom, deeltjes, lopen) lezen `klok.s`: bij pauze staan ze stil.
   Geen DOM: bronnen/tests/uitleghulp-natuurkunde.test.mjs tekent elk beeld en rekent het na. */
import { maak, zet, INKT, VAK, BLAUW, GRIJS, WIT, BRUIN, f, klem, rij, klok, letter, nl, getal } from './hulpbeeld.js';
export { INKT, VAK, BLAUW, GRIJS, WIT, BRUIN, f, klem, rij, klok, letter, nl };
export const GEEL = '#fde68a', GROEN = '#a7d7b5', HUID = '#f3d3b3';
const R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`, dicht = (x, m) => (x % m + m) % m;
/** Heen en weer tussen 0 en m. */
export const kaats = (x, m) => m <= 0 ? 0 : m - Math.abs(dicht(x, 2 * m) - m);
const toeval = i => dicht(Math.sin(i * 127.1 + 11.7) * 43758.5453, 1);
const schaal = (r, h) => `<g transform="scale(${f((r.g ?? 1) * (r.spiegel ? -1 : 1) * 10) / 10} ${f((r.g ?? 1) * 10) / 10})">${h}</g>`;
/** Punt op afstand d langs een gebroken lijn; `rond` sluit de lijn. */
export function langs(p, d) {
  let n = 0; const L = p.slice(1).map((b, i) => { const l = Math.hypot(b[0] - p[i][0], b[1] - p[i][1]); n += l; return l; });
  d = dicht(d, n); for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const u = L[i] ? d / L[i] : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u]; } d -= L[i]; }
  return p.at(-1);
}
const lengte = p => p.slice(1).reduce((a, b, i) => a + Math.hypot(b[0] - p[i][0], b[1] - p[i][1]), 0);
const lijnpad = p => p.map((q, i) => (i ? 'L' : 'M') + q.map(f).join(' ')).join('');

export const SOORTEN = {
  getal,
  /** Vrij pad: d = path, k = vulling, r = lijnkleur, b = lijndikte, draai = graden. */
  pad: r => `<path d="${r.d}" fill="${r.k || 'none'}" stroke="${r.r || INKT}" stroke-width="${r.b || 1.6}" stroke-linejoin="round" stroke-linecap="round"${r.streep ? ' stroke-dasharray="5 5"' : ''}${r.draai !== undefined || r.g ? ` transform="rotate(${f(r.draai || 0)}) scale(${r.g ?? 1})"` : ''}/>`,
  /** Tekst op meer regels: t = 'regel|regel'. */
  regels: r => r.t.split('|').map((t, i) => letter(0, i * (r.m || 15) * 1.25, t, r.m || 15, r.k || INKT, r.a)).join(''),
  /** Persoon, voeten op (0,0), ongeveer 62 hoog. loop = 1: loopt; arm = graden (0 omlaag, 90 naar rechts, 180 omhoog). */
  persoon: r => { const w = r.loop ? 12 * r.loop * Math.sin(klok.s * 6 * (r.tempo || 1) + (r.fase || 0)) : 0, a = (r.arm ?? 12) * Math.PI / 180, b = (r.arm2 ?? -12) * Math.PI / 180;
    const lid = (x, y, h, l) => `M${f(x)} ${y}L${f(x + l * Math.sin(h))} ${f(y + l * Math.cos(h))}`;
    return schaal(r, `<path d="M0 -22L${f(-5 - w)} 0M0 -22L${f(5 + w)} 0" fill="none" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><path d="${lid(5, -41, a, 20)}${lid(-5, -41, b, 20)}" fill="none" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><rect x="-8" y="-45" width="16" height="25" rx="6" fill="${r.k || VAK}" ${R}/><circle cy="-54" r="8.5" fill="${HUID}" ${R}/>`); },
  /** Auto, wielen op (0,0), 70 breed. rij = snelheid van de wielen. */
  auto: r => schaal(r, `<path d="M-35 -8v-11q0 -5 7 -6l10 -2 9 -11h20l11 12 9 3q4 1 4 6v9z" fill="${r.k || VAK}" ${R}/><path d="M-11 -27l6 -7h7v7zM6 -34h7l7 7H6z" fill="#fff" ${R}/>${[-20, 20].map(x => `<circle cx="${x}" cy="-7" r="7.5" fill="${INKT}"/><path d="M${x} -12v10" stroke="#fff" stroke-width="2" transform="rotate(${f((r.rij || 0) * klok.s * 180)} ${x} -7)"/>`).join('')}`),
  /** Huis, grond op (0,0), 52 breed. licht 0..1. */
  huis: r => schaal(r, `<path d="M-22 0v-28h44v28z" fill="#fff" ${R}/><path d="M-28 -28L0 -50L28 -28z" fill="${r.k || VAK}" ${R}/><rect x="-15" y="-21" width="12" height="11" fill="${(r.licht ?? 1) > .5 ? GEEL : '#5b6472'}" ${R}/><path d="M4 0v-19h11V0z" fill="${GRIJS}" ${R}/>`),
  /** Lamp met middelpunt (0,0); aan = 0..1 (stralen worden langer). */
  lamp: r => { const u = klem(r.aan ?? 1); return schaal(r, `${u > .05 ? rijtje(8, i => { const h = i * Math.PI / 4; return `M${f(16 * Math.cos(h))} ${f(16 * Math.sin(h))}L${f((16 + 12 * u) * Math.cos(h))} ${f((16 + 12 * u) * Math.sin(h))}`; }, '#c98500', 2.5) : ''}<circle r="12" fill="${u > .05 ? '#ffe28a' : '#fff'}" fill-opacity="${f(.3 + .7 * u)}" ${R}/><path d="M-8.5 -8.5L8.5 8.5M8.5 -8.5L-8.5 8.5" ${R}/>`); },
  /** Batterij liggend, 46 breed, plus rechts. */
  batterij: r => schaal(r, `<rect x="-22" y="-11" width="42" height="22" rx="3" fill="${r.k || VAK}" ${R}/><rect x="20" y="-5" width="5" height="10" fill="${INKT}"/>${letter(-12, 6, '−', 17)}${letter(10, 6, '+', 17)}`),
  /** Golf vanaf (0,0) naar rechts: l lengte, a uitwijking, w golflengte, v snelheid in px/s. pijl = 1 zet er een punt aan. */
  golf: r => { const n = Math.max(2, Math.round(r.l / 3)), y = x => -r.a * Math.sin(2 * Math.PI * (x - (r.v || 0) * klok.s) / r.w), p = Array.from({ length: n + 1 }, (_, i) => [r.l * i / n, y(r.l * i / n)]);
    return `<path d="${lijnpad(p)}" fill="none" stroke="${r.k || BRUIN}" stroke-width="${r.b || 3}" stroke-linecap="round" stroke-linejoin="round"${r.draai ? ` transform="rotate(${f(r.draai)})"` : ''}/>`; },
  /** Bolletjes die langs een lijn lopen: p = [[x,y], …], n stuks, v px/s, t = teken erin, blokje = 1 voor vierkantjes. */
  stroom: r => { const L = lengte(r.p), n = Math.round(r.n); return `${r.draad === 0 ? '' : `<path d="${lijnpad(r.p)}" fill="none" stroke="${r.dk || INKT}" stroke-width="${r.db || 2}" stroke-linejoin="round"/>`}${Array.from({ length: n }, (_, i) => { const [x, y] = langs(r.p, L * i / n + (r.v || 0) * klok.s + (r.heen ? r.heen * Math.sin(klok.s * 5) : 0)); return `<circle cx="${f(x)}" cy="${f(y)}" r="${r.r || 5}" fill="${r.k || BLAUW}" ${R}/>${r.t ? letter(x, y + 5, r.t, 14) : ''}`; }).join('')}`; },
  /** Deeltjes die in een vak heen en weer vliegen: b × h, n stuks, v px/s. Middelpunt van het vak op (0,0). rand = 0 laat het vak weg. */
  deeltjes: r => { const q = r.r || 5, B = r.b - 2 * q - 4, H = r.h - 2 * q - 4; return `${r.rand === 0 ? '' : `<rect x="${f(-r.b / 2)}" y="${f(-r.h / 2)}" width="${f(r.b)}" height="${f(r.h)}" rx="4" fill="${r.vul || '#fff'}" ${R}/>`}${Array.from({ length: Math.round(r.n) }, (_, i) => { const h = toeval(i) * 6.283, x = kaats(toeval(i + 50) * 2 * B + Math.cos(h) * r.v * klok.s, B) - B / 2, y = kaats(toeval(i + 90) * 2 * H + Math.sin(h) * r.v * klok.s, H) - H / 2; return `<circle cx="${f(x)}" cy="${f(y)}" r="${q}" fill="${r.k || VAK}" ${R}/>`; }).join('')}`; },
  /** Rooster van deeltjes die op hun plek trillen: n × m, d = afstand, tr = uitslag. */
  rooster: r => Array.from({ length: r.n * r.m }, (_, i) => `<circle cx="${f((i % r.n - (r.n - 1) / 2) * r.d + (r.tr || 0) * Math.sin(klok.s * 9 + i * 2.1))}" cy="${f((Math.floor(i / r.n) - (r.m - 1) / 2) * r.d + (r.tr || 0) * Math.cos(klok.s * 8 + i * 1.3))}" r="${r.r || 8}" fill="${r.k || VAK}" ${R}/>`).join(''),
  /** Staaf van een staafdiagram: voet op (0,0), h hoog, b breed, t onder, w = waarde erboven. */
  staaf: r => `<rect x="${f(-r.b / 2)}" y="${f(-r.h)}" width="${f(r.b)}" height="${f(Math.max(r.h, .1))}" fill="${r.k || VAK}" ${R}/>${r.t ? letter(0, 18, r.t, 14) : ''}${r.w ? letter(0, -r.h - 7, r.w, 15) : ''}`,
  /** Bak met water: b × h, peil = hoogte van het water, onderkant midden op (0,0). */
  bak: r => { const g = 1.6 * Math.sin(klok.s * 3); return `<path d="M${f(-r.b / 2)} 0V${f(-r.peil + g)}Q0 ${f(-r.peil - g)} ${f(r.b / 2)} ${f(-r.peil + g)}V0z" fill="${r.k || BLAUW}"/><path d="M${f(-r.b / 2)} ${f(-r.h)}V0H${f(r.b / 2)}V${f(-r.h)}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`; },
  /** Thermometer: v = 0..1, onderkant bol op (0,0). */
  thermo: r => { const h = r.h || 80; return `<rect x="-6" y="${-h}" width="12" height="${h}" rx="6" fill="#fff" ${R}/><rect x="-2.5" y="${f(-8 - (h - 16) * klem(r.v))}" width="5" height="${f(8 + (h - 16) * klem(r.v))}" fill="#c2410c"/><circle r="9" fill="#c2410c" ${R}/>`; },
  /** Wijzermeter: v = 0..1 van links naar rechts, t = eenheid. */
  meter: r => { const h = Math.PI * (1 - klem(r.v)); return schaal(r, `<path d="M-32 8A32 32 0 0 1 32 8z" fill="#fff" ${R}/>${[0, .25, .5, .75, 1].map(q => { const a = Math.PI * (1 - q); return `<path d="M${f(25 * Math.cos(a))} ${f(4 - 25 * Math.sin(a))}L${f(30 * Math.cos(a))} ${f(6 - 30 * Math.sin(a))}" ${R}/>`; }).join('')}<path d="M0 6L${f(24 * Math.cos(h))} ${f(6 - 24 * Math.sin(h))}" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/><circle cy="6" r="3.5" fill="${INKT}"/>${r.t ? letter(0, 26, r.t, 15) : ''}`); },
  /** Staafmagneet, b breed; om = 1 draait de polen om. */
  magneet: r => { const b = r.b || 70, [p, q] = r.om ? ['Z', 'N'] : ['N', 'Z']; return `<g transform="rotate(${f(r.draai || 0)})"><rect x="${-b / 2}" y="-11" width="${b / 2}" height="22" fill="${p === 'N' ? VAK : BLAUW}" ${R}/><rect y="-11" width="${b / 2}" height="22" fill="${q === 'N' ? VAK : BLAUW}" ${R}/>${letter(-b / 4, 5, p)}${letter(b / 4, 5, q)}</g>`; },
  /** Spoel: n windingen om een liggende kern, b breed, h hoog. */
  spoel: r => { const n = Math.max(1, Math.round(r.n)), st = n > 1 ? r.b / (n - 1) : 0; return Array.from({ length: n }, (_, i) => `<ellipse cx="${f(-r.b / 2 + i * st)}" rx="4.5" ry="${f(r.h / 2)}" fill="none" stroke="${r.k || '#c2410c'}" stroke-width="2.6"/>`).join(''); },
  /** Atoomkern: p protonen (oranje, +) en n neutronen (grijs). */
  kern: r => { const N = Math.round(r.p) + Math.round(r.n), q = r.r || 7, uit = []; for (let i = 0; i < N; i++) { const h = i * 2.399963, d = q * 1.25 * Math.sqrt(i); uit.push([d * Math.cos(h), d * Math.sin(h), i]); }
    let teller = 0; return `<g${r.tril2 ? ` transform="translate(${f(2 * Math.sin(klok.s * 21))} ${f(2 * Math.cos(klok.s * 17))})"` : ''}>${uit.reverse().map(([x, y, i]) => { const plus = Math.floor((i + 1) * r.p / N) > Math.floor(i * r.p / N); teller += plus; return `<circle cx="${f(x)}" cy="${f(y)}" r="${q}" fill="${plus ? VAK : GRIJS}" ${R}/>${plus && q >= 7 ? `<path d="M${f(x - 3)} ${f(y)}h6M${f(x)} ${f(y - 3)}v6" stroke="${INKT}" stroke-width="1.5"/>` : ''}`; }).join('')}</g>`; },
  /** Bol met licht en schaduw (planeet, maan, zon): r straal, k kleur, nacht = 1 maakt de rechterhelft donker. */
  planeet: r => `<circle r="${f(r.r)}" fill="${r.k || BLAUW}" ${R}/>${r.nacht ? `<path d="M0 ${f(-r.r)}A${f(r.r)} ${f(r.r)} 0 0 ${r.nacht > 0 ? 1 : 0} 0 ${f(r.r)}z" fill="${INKT}" fill-opacity=".62"/>` : ''}${r.t ? letter(0, r.r + 18, r.t, 15) : ''}`,
  /** Zon: bol met stralen. */
  zon: r => `${rijtje(12, i => { const h = i * Math.PI / 6; return `M${f((r.r + 4) * Math.cos(h))} ${f((r.r + 4) * Math.sin(h))}L${f((r.r + 11 + 2 * Math.sin(klok.s * 4 + i)) * Math.cos(h))} ${f((r.r + 11 + 2 * Math.sin(klok.s * 4 + i)) * Math.sin(h))}`; }, '#c98500', 2.5)}<circle r="${f(r.r)}" fill="#fcd34d" ${R}/>${r.t ? letter(0, r.r + 28, r.t, 15) : ''}`,
  /** Vinkje (ja = 1) of kruis (ja = 0), met een andere vorm en kleur. */
  oordeel: r => r.ja ? `<circle r="13" fill="#17703f"/><path d="M-6 0L-1.5 5L6.5 -5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle r="13" fill="#b3261e"/><path d="M-5 -5L5 5M5 -5L-5 5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`,
  /** Grafiek: assen b × h vanaf (0,0) linksonder, lijn fn(u) → 0..1 voor u = 0..tot. ax, ay = namen van de assen. */
  grafiek: r => { const n = 60, tot = klem(r.tot ?? 1), p = Array.from({ length: n + 1 }, (_, i) => { const u = tot * i / n; return [r.b * u, -r.h * r.fn(u, r.q ?? 0)]; }), e = p.at(-1); return `<path d="M0 ${f(-r.h - 8)}V0H${f(r.b + 8)}" fill="none" stroke="${INKT}" stroke-width="2"/>${tot > .001 ? `<path d="${lijnpad(p)}" fill="none" stroke="${r.k || '#c2410c'}" stroke-width="3" stroke-linejoin="round"/>` : ''}${r.stip === 0 ? '' : `<circle cx="${f(e[0])}" cy="${f(e[1])}" r="4.5" fill="${INKT}"/>`}${r.ay ? letter(4, -r.h - 14, r.ay, 14, INKT, 'start') : ''}${r.ax ? letter(r.b + 6, 18, r.ax, 14, INKT, 'end') : ''}`; },
  /** Vlam, onderkant op (0,0). */
  vlam: r => { const w = 3 * Math.sin(klok.s * 11), g = r.g ?? 1; return `<path d="M0 0C${f(-14 * g)} ${f(-6 * g)} ${f((-9 + w) * g)} ${f(-22 * g)} ${f(w * g)} ${f(-36 * g)}C${f((9 + w) * g)} ${f(-22 * g)} ${f(14 * g)} ${f(-6 * g)} 0 0z" fill="${r.k || '#f4b03c'}" ${R}/>`; },
  /** Trekveer van (0,0) omlaag, l lang. */
  veer: r => { const n = 8, d = r.l / (n + 1), p = [[0, 0], [0, d / 2]]; for (let i = 0; i < n; i++) p.push([i % 2 ? -9 : 9, d * (i + 1)]); p.push([0, r.l - d / 2], [0, r.l]); return `<path d="${lijnpad(p)}" fill="none" stroke="${r.k || INKT}" stroke-width="2.4" stroke-linejoin="round"/>`; },
  /** Bolle lens rechtop: h hoog, d dik; hol = 1 tekent een holle lens. */
  lens: r => r.hol ? `<path d="M${f(-r.d)} ${f(-r.h / 2)}H${f(r.d)}Q${f(r.d * .1)} 0 ${f(r.d)} ${f(r.h / 2)}H${f(-r.d)}Q${f(-r.d * .1)} 0 ${f(-r.d)} ${f(-r.h / 2)}z" fill="${BLAUW}" fill-opacity=".6" ${R}/>` : `<path d="M0 ${f(-r.h / 2)}Q${f(r.d * 1.8)} 0 0 ${f(r.h / 2)}Q${f(-r.d * 1.8)} 0 0 ${f(-r.h / 2)}z" fill="${BLAUW}" fill-opacity=".6" ${R}/>`,
  /** Lichtstraal langs een gebroken lijn, met een pijlpunt in het midden van elk stuk. tot = 0..1: hoe ver hij is. */
  straal: r => { const L = lengte(r.p) * klem(r.tot ?? 1), uit = [r.p[0]]; let rest = L; const pijlen = []; for (let i = 1; i < r.p.length && rest > .01; i++) { const [a, b] = [r.p[i - 1], r.p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = Math.min(1, rest / l), e = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; uit.push(e); if (u > .6) pijlen.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI]); rest -= l; }
    return `<path d="${lijnpad(uit)}" fill="none" stroke="${r.k || '#b45309'}" stroke-width="${r.b || 2.6}" stroke-linejoin="round" stroke-linecap="round"${r.streep ? ' stroke-dasharray="6 5"' : ''}/>${r.punt === 0 ? '' : pijlen.map(([x, y, h]) => `<path d="M-5 -5L5 0L-5 5z" fill="${r.k || '#b45309'}" transform="translate(${f(x)} ${f(y)}) rotate(${f(h)})"/>`).join('')}`; },
  /** Oog van opzij, kijkt naar links; spiegel = 1 kijkt naar rechts. */
  oog: r => schaal(r, `<path d="M-16 0Q0 -17 16 0Q0 17 -16 0z" fill="#fff" ${R}/><circle cx="-4" r="7" fill="${BLAUW}" ${R}/><circle cx="-5" r="3" fill="${INKT}"/>`),
  /** Boom, voet op (0,0). */
  boom: r => schaal(r, `<rect x="-4" y="-22" width="8" height="22" fill="#a57a4c" ${R}/><circle cy="-38" r="20" fill="${GROEN}" ${R}/>`),
  /** Boek dat open ligt: t = links, t2 = rechts. */
  boek: r => schaal(r, `<path d="M0 -34Q-26 -44 -56 -36V34Q-26 26 0 36Q26 26 56 34V-36Q26 -44 0 -34z" fill="#fff" ${R}/><path d="M0 -34V36" ${R}/>${r.t ? letter(-28, 2, r.t, 14) : ''}${r.t2 ? letter(28, 2, r.t2, 14) : ''}`),
  /** Weegschaal of wip: scheef in graden (positief = rechts omlaag), l = halve lengte. */
  wip: r => `<g transform="rotate(${f(r.scheef || 0)})"><rect x="${-r.l}" y="-4" width="${2 * r.l}" height="8" rx="3" fill="${r.k || '#d8b98a'}" ${R}/></g><path d="M0 4L-13 28H13z" fill="${GRIJS}" ${R}/>`
};
function rijtje(n, g, k, b) { return `<path d="${Array.from({ length: n }, (_, i) => g(i)).join('')}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linecap="round"/>`; }

/** Maakt en registreert een animatie. vast = dingen die in elk beeld staan. extra = eigen soorten, als laatste argument { soorten: { … } }. */
export function film(sleutel, naam, hoog, vast, ...beelden) {
  const extra = Array.isArray(beelden.at(-1)) ? {} : beelden.pop();
  return zet(sleutel, maak({ naam, hoog, soorten: { ...SOORTEN, ...(extra.soorten || {}) }, scenes: beelden.map(([tekst, items]) => ({ tekst, items: { ...vast, ...items } })) }));
}
/** n dingen naast elkaar: rijtjes('p', 5, 40, 30, y, i => ['bol', { … }]). */
export const naast = (id, n, x0, dx, y, g) => rij(n, i => { const [soort, r] = g(i); return [id + i, [soort, x0 + i * dx, y, r]]; });
/** Plek voor een animatie in een hulptekst. */
export const beeld = naam => `<div data-uh-anim="${naam}"></div>`;
/** Korte vormen voor een lab: T = tekst, P = pijl, L = lijn, RAND = de gewone zwarte lijn om een vorm. */
export const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy, r = {}) => ['pijl', x, y, { dx, dy, ...r }], L = (x, y, dx, dy, r = {}) => ['lijn', x, y, { dx, dy, d: 3, ...r }], RAND = R;
/** Bolletjes verspreid over een vak met linksboven (x,y). Zelfde id = zelfde plek. */
export const strooi = (id, n, x, y, b, h, k, r = 5, meer = {}) => rij(n, i => { const q = [...id].reduce((a, c) => a + c.charCodeAt(0), 0); return [id + i, ['bol', x + ((i * 47 + q * 13) % 100) / 100 * b, y + ((i * 31 + 17 + q * 7) % 100) / 100 * h, { r, k, tril: 2, ...meer }]]; });
/** Strip van twee lagen (bimetaal), linkerkant vast op (0,0): l lang, u = buiging (positief = omlaag), k1 = bovenste laag. */
export const strip = r => { const a = Math.abs(r.u) < .02 ? .02 : r.u * 1.3, S = r.l / a, d = r.d || 9, pt = (h, q) => `${f((S + q) * Math.sin(h))} ${f(S - (S + q) * Math.cos(h))}`, laag = (q1, q2, k) => `<path d="M${rij2(13, i => pt(a * i / 12, q1)).join('L')}L${rij2(13, i => pt(a * (12 - i) / 12, q2)).join('L')}z" fill="${k}" ${R}/>`; return laag(0, d, r.k1) + laag(-d, 0, r.k2); };
const rij2 = (n, g) => Array.from({ length: n }, (_, i) => g(i));
/** Kromme over breedte b: g(u, t) geeft de hoogte (omhoog positief), u = 0..1, t = seconden; vul = kleur onder de lijn tot y = 0. */
export const krom = r => { const n = r.n || 90, t = klok.s, p = rij2(n + 1, i => `${f(i / n * r.b)} ${f(-r.g(i / n, t))}`).join('L'); return `${r.vul ? `<path d="M0 0L${p}L${r.b} 0z" fill="${r.vul}"/>` : ''}<path d="M${p}" fill="none" stroke="${r.k || '#c2410c'}" stroke-width="${r.d || 3}" ${r.streep ? 'stroke-dasharray="5 4"' : ''} stroke-linejoin="round"/>`; };
/** Assen van (x,y) naar rechts b en omhoog h, met namen. */
export const assen = (x, y, b, h, tx = '', ty = '') => ({ ax: P(x, y, b, 0, { k: INKT }), ay: P(x, y, 0, -h, { k: INKT }), ...(tx ? { tx: T(x + b, y + 20, tx, { a: 'end', m: 15 }) } : {}), ...(ty ? { ty: T(x + 8, y - h + 8, ty, { a: 'start', m: 15 }) } : {}) });
