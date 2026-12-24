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
/** Bindweefsel: rek bij trekken en bij drukken (deel van de lengte, overdreven getekend) en wat je ziet.
    stof/cel: tekst in rust, bij trekken en bij drukken. */
export const BIND = {
  pees: { naam: 'pees', rek: [.06, -.14], stof: ['Bundels collageen, licht gegolfd en in één richting.', 'De golfjes verdwijnen. Daarna houden de vezels tegen.', 'De vezels worden slap. Een pees kan niet duwen.'], cel: ['Smalle cellen in rijen. Ze maken collageen.', 'De cellen rekken een klein beetje mee.', 'De cellen komen dichter bij elkaar.'] },
  huid: { naam: 'huid', rek: [.26, -.16], stof: ['Elastine (paars) en gekruld collageen, door elkaar.', 'Elastine rekt mee. Collageen strekt zich en begrenst de rek.', 'De vezels krullen op. Elastine veert daarna terug.'], cel: ['Cellen liggen los tussen de vezels die ze maken.', 'De cellen worden langgerekt.', 'De cellen komen dichter bij elkaar.'] },
  kraakbeen: { naam: 'kraakbeen', rek: [.04, -.24], stof: ['Stevige gel met veel water en dunne vezels.', 'De dunne vezels houden de gel bij elkaar. Hij rekt weinig.', 'Er gaat water uit de gel. Zonder druk komt het terug.'], cel: ['Ronde cellen, vaak in groepjes. Er zijn geen bloedvaten.', 'De cellen veranderen weinig.', 'De cellen worden iets platter.'] },
  bot: { naam: 'bot', rek: [.004, -.004], stof: ['Collageen met kalk ertussen, in ringen om een bloedvat.', 'Het collageen houdt tegen. Je ziet bijna niets.', 'De kalk vangt de druk op. Je ziet bijna niets.'], cel: ['Botcellen met dunne uitlopers. Zo geven ze stoffen door.', 'De harde stof beschermt de cellen.', 'De harde stof beschermt de cellen.'] },
  vet: { naam: 'vetweefsel', rek: [.14, -.34], stof: ['Er zit maar weinig stof tussen de cellen.', 'De weinige vezels rekken een beetje mee.', 'Er is weinig stof om de druk op te vangen.'], cel: ['Grote cellen, elk met één grote vetdruppel.', 'De cellen worden langer en smaller.', 'De cellen worden platter. Zo dempt vet een stoot.'] }
};
export const ACTIE = ['los', 'trek', 'druk'];
/** Spiertonus: hoe actief zijn vier motorische eenheden op tijd t? Er zijn er steeds samen twee actief. */
export function tonus(t, per = 6) { const f = x => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); }; return [0, 2, 1, 3].map(k => { const p = (((t / per + k / 4) % 1) + 1) % 1 * 4; return p < .5 ? f(p / .5) : p < 2 ? 1 : p < 2.5 ? 1 - f((p - 2) / .5) : 0; }); }
