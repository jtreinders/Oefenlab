/* Spieren – rekenen (geen DOM). */
/** Sarcomeer in µm: myosine (A-band) 1,6; actine 1,0 vanaf elke Z-lijn. */
export const A = 1.6, ACT = 1.0;
export const banden = L => ({ L, A, I: +(L - A).toFixed(2), H: +Math.max(0, L - 2 * ACT).toFixed(2) });
/** Eén impuls geeft een korte trekking; tijd in ms. */
const TAU = 40, puls = t => t <= 0 ? 0 : t / TAU * Math.exp(1 - t / TAU);
/** Spanning (1 = één losse trekking) op tijd t bij impulsen op de tijden P. Loopt vol bij 5. */
export const spanning = (t, P) => { const s = P.reduce((a, p) => a + puls(t - p), 0); return 5 * s / (s + 4); };
export const reeks = (f, van, tot) => { const P = []; for (let t = van; t < tot; t += 1000 / f) P.push(t); return P; };
/** Soort samentrekking bij f impulsen per seconde, uit de rimpel in het model. */
export function soort(f) { const P = reeks(f, 0, 1500), per = 1000 / f, V = Array.from({ length: 60 }, (_, i) => spanning(1500 - per + i * per / 60 - (P.length && 0), P)); const hi = Math.max(...V), lo = Math.min(...V); return lo < .08 ? 'los' : (hi - lo) / hi > .05 ? 'getand' : 'glad'; }
export const SOORT = { los: ['losse trekkingen', 'De spier ontspant helemaal tussen twee impulsen.'], getand: ['getande tetanus', 'De spier krijgt te weinig tijd om helemaal te ontspannen.'], glad: ['gladde tetanus', 'De spier trekt vloeiend en krachtig samen.'] };
/** Wat gebeurt er bij wel/geen Ca²⁺ en wel/geen ATP? */
export const toestand = (ca, atp) => ca && atp ? 'trekt' : ca ? 'vast' : atp ? 'rust' : 'stijf';
export const TOESTAND = { trekt: ['de spiervezel trekt samen', 'De koppen binden, trekken en laten los. Dat herhaalt zich steeds.'], vast: ['de koppen zitten vast', 'Zonder nieuw ATP laten de koppen actine niet los.'], rust: ['de spiervezel is in rust', 'Tropomyosine bedekt de bindingsplaatsen. De koppen staan op scherp.'], stijf: ['de koppen blijven vast', 'Koppen die al vastzaten, laten zonder ATP niet los. Nieuwe koppen kunnen niet binden.'] };
/** Motorische eenheden: aantal spiervezels, van klein naar groot. */
export const EENHEID = [4, 8, 16, 32];
export const vezels = n => EENHEID.slice(0, n).reduce((a, b) => a + b, 0);
/** Arm: lengte van buigspier en strekspier bij een hoek (graden gebogen, 0 = gestrekt). */
export const ARM = { s: [150, 46], e: [150, 180], l: 140 };
export function arm(h) { const a = h * Math.PI / 180, d = [Math.sin(a), Math.cos(a)], e = ARM.e, hand = [e[0] + d[0] * ARM.l, e[1] + d[1] * ARM.l], b0 = [168, 56], b1 = [e[0] + d[0] * 34 + d[1] * 7, e[1] + d[1] * 34 - d[0] * 7], t0 = [130, 56], t1 = [e[0] - d[0] * 16 - d[1] * 13, e[1] - d[1] * 16 + d[0] * 13], len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); return { hand, d, b: [b0, b1], t: [t0, t1], bi: len(b0, b1), tri: len(t0, t1) }; }
/** Dwarsdoorsnede met gekleurde vezels: S = langzaam, F = snel (vast patroon). */
export const DOORSNEDE = 'SFFSFFSFFFSFSFFSFFFSFFSF';
export const aandeel = s => Math.round(100 * [...s].filter(x => x === 'S').length / s.length);
