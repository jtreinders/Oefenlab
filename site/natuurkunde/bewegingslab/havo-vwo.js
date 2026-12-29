/* Bewegingsdiagrammen – wat er op havo/vwo bij komt (syllabus havo en vwo 2027, C1.2):
   plaats en verplaatsing, de raaklijn, de oppervlakte onder de (v,t)-lijn en vallen met luchtweerstand.
   Alleen teksten, opgaven en tekenlagen; de beweging zelf komt uit model.js. Eigen opgaven. */
import {eindSnelheid, G_HV} from './model.js';

/* ---------- tekenlagen in de grafiek ---------- */
const BLAUW = '#174e85';
/** Twee punten op de raaklijn aan f op tijdstip t0: A links onderin en B rechts bovenin, allebei binnen de grafiek. */
export function raakPunten(f, t0, T, ymax, h = 1e-4) {
  const helling = (f(t0 + h) - f(t0 - h)) / (2 * h), y = t => f(t0) + helling * (t - t0);
  let tA = 0, tB = T;
  if (helling > 1e-9) { tA = Math.max(0, t0 - f(t0) / helling); tB = Math.min(T, t0 + (ymax - f(t0)) / helling); }
  return {helling, A: [tA, y(tA)], B: [tB, y(tB)]};
}
export function raaklijnLaag(f, r, T, ymax, X, Y) {
  const {A, B} = raakPunten(f, r.t0, T, ymax), pt = ([t, y], n, dx, dy) => `<circle cx="${X(t)}" cy="${Y(y)}" r="7" fill="#fff" stroke="${BLAUW}" stroke-width="3"/><text x="${X(t) + dx}" y="${Y(y) + dy}" style="font-size:20px;font-weight:700;fill:${BLAUW}">${n}</text>`;
  return `<g data-raaklijn="" class="as" aria-hidden="true"><path d="M${X(A[0])} ${Y(A[1])}L${X(B[0])} ${Y(B[1])}" stroke="${BLAUW}" stroke-width="3" fill="none"/><circle cx="${X(r.t0)}" cy="${Y(f(r.t0))}" r="6" fill="${BLAUW}"/>${pt(A, 'A', -24, -10)}${pt(B, 'B', -26, 4)}</g>`;
}
export function vlakLaag(f, tEnd, X, Y) {
  if (tEnd <= 0) return '';
  let d = `M${X(0)} ${Y(0)}`; for (let k = 0; k <= 80; k++) d += `L${X(tEnd * k / 80).toFixed(1)} ${Y(f(tEnd * k / 80)).toFixed(1)}`;
  return `<path data-vlak="" d="${d}L${X(tEnd)} ${Y(0)}Z" fill="#dbeafe" fill-opacity=".85"/>`;
}

/* ---------- uitleg ---------- */
export const WALK_HV = [
  {id: 'plaats', hv: true, t: '10. Plaats en verplaatsing', p: 'Op havo en vwo zet je de <b>plaats x</b> uit: het <b>(x,t)-diagram</b>. De plaats kan ook weer kleiner worden. Deze auto remt, staat na 4 s even stil en rijdt daarna achteruit. De lijn daalt dan en de snelheid is <b>negatief</b>.<br>De <b>verplaatsing</b> Δx is eindplaats min beginplaats: 7 − 0 = 7 m. De <b>afgelegde weg</b> is alles bij elkaar: 16 m vooruit en 9 m terug is 25 m.', b: ['keren', {}], g: 'st', caption: 'Op het hoogste punt van de lijn is de snelheid nul.'},
  {id: 'moment', hv: true, t: '11. De snelheid op één moment', p: 'Bij een kromme lijn verandert de snelheid steeds. Teken dan een <b>raaklijn</b>: een rechte lijn die de kromme op dat moment raakt en even steil loopt. Kies op de raaklijn twee punten die ver uit elkaar liggen.<br><span class="formule">v = (Δx / Δt)<sub>raaklijn</sub></span><br>Bij t = 3 s: A is (1,5 s; 0 m) en B is (5 s; 21 m). Dus v = 21 / 3,5 = 6 m/s. In een (v,t)-diagram geeft de raaklijn op dezelfde manier de <b>versnelling</b>.', b: ['scooter', {raak: {t0: 3}}], g: 'st', eindbeeld: true, caption: 'De blauwe lijn raakt de kromme op t = 3 s.'},
  {id: 'oppervlakte', hv: true, t: '12. De oppervlakte is de verplaatsing', p: 'In een (v,t)-diagram is hoogte × breedte gelijk aan snelheid × tijd. De <b>oppervlakte onder de lijn</b> is dus de verplaatsing. De fietser remt in 4 s van 8 m/s tot stilstand. Dat is een driehoek: Δx = ½ × 4 × 8 = 16 m.<br><span class="formule">v<sub>gem</sub> = Δx / Δt</span> = 16 / 4 = 4 m/s.<br>Ligt de lijn onder de t-as, dan telt die oppervlakte negatief.', b: ['fietser', {T: 4, vlak: true}], g: 'vt', caption: 'Het blauwe vlak groeit met de verplaatsing mee.'},
  {id: 'luchtweerstand', hv: true, t: '13. Vallen met luchtweerstand', p: 'Een strandbal vangt veel lucht. Op het moment van loslaten is de snelheid nul, dus is er geen luchtweerstand: a = g = 9,81 m/s². Valt hij sneller, dan groeit de luchtweerstand en wordt de versnelling kleiner. De (v,t)-lijn wordt steeds <b>minder steil</b>. Is de luchtweerstand even groot als de zwaartekracht, dan is a = 0. De bal valt dan met een <b>constante eindsnelheid</b>.', b: ['strandbal', {}], g: 'vt', caption: 'Kijk ook naar het (a,t)-diagram: de versnelling daalt naar nul.'},
];

/* ---------- leerpad ---------- */
export const LEVELS_HV = [
  {id: 11, title: 'Plaats en verplaatsing', ex: 'Δx = x_eind − x_begin', desc: 'Lees een (x,t)-diagram waarin iets ook terug beweegt.', label: true},
  {id: 12, title: 'Raaklijn', ex: 'v = (Δx / Δt)_raaklijn', desc: 'Bepaal de snelheid of de versnelling op één moment.', label: true},
  {id: 13, title: 'Oppervlakte onder de lijn', ex: 'oppervlakte = verplaatsing', desc: 'Bepaal de verplaatsing en de gemiddelde snelheid uit een (v,t)-diagram.', label: true},
  {id: 14, title: 'Vallen met luchtweerstand', ex: 'a daalt van g naar 0', desc: 'Herken de beweging en lees de eindsnelheid af.', label: true},
];

export function maakHV({G, kies, num, mc, schud}) {
  const keer = () => { const vb = kies([6, 8, 10]), a = -2, top = vb / 2, na = kies([2, 3]), T = top + na; return {vb, a, top, na, T, xTop: vb * vb / 4, xEind: vb * vb / 4 - na * na}; };
  const beeldKeer = k => ({key: 'keren', o: {vb: k.vb, a: k.a, T: k.T, dt: 1, t: k.T, verberg: {scene: 1, t: 1, s: 1, v: 1, a: 1}}, g: 'st'});
  const kiesmc = (ask, big, opts, hint, uitleg, beeld, t) => ({ask, big, t: t || opts[0], beeld, stappen: [mc('Kies het goede antwoord.', schud(opts), opts[0], hint, uitleg)]});
  const strand = (massa, o = {}) => ({key: 'strandbal', o: {massa, h: 20, dt: .25, t: 99, ...o}, g: 'vt'});
  return {
    11() {
      const vorm = kies(['gem', 'gem', 'weg', 'stil', 'daalt']), k = keer(), b = beeldKeer(k), ask = 'Hiernaast zie je het (x,t)-diagram van een auto die eerst vooruit en dan achteruit rijdt.';
      if (vorm === 'gem') return {ask, big: `Bepaal de gemiddelde snelheid tussen t = ${k.top} s en t = ${k.T} s.`, beeld: b, t: `v_gem = ${G(-k.na * k.na)} / ${k.na} = ${G(-k.na)} m/s`,
        stappen: [num('Verplaatsing Δx in m', -k.na * k.na, 'm', 'Δx = eindplaats − beginplaats. Rijdt de auto terug, dan is Δx negatief. Typ het minteken mee.', `Δx = ${k.xEind} − ${k.xTop} = ${G(-k.na * k.na)} m.`, .6),
          num('v_gem in m/s', -k.na, 'm/s', 'v_gem = Δx / Δt. Het minteken blijft staan.', `v_gem = ${G(-k.na * k.na)} / ${k.na} = ${G(-k.na)} m/s. Het minteken betekent: de auto rijdt terug.`)]};
      if (vorm === 'weg') return {ask, big: `Hoe groot is de totale afgelegde weg na ${k.T} s?`, beeld: b, t: `afgelegde weg = ${k.xTop} + ${k.na * k.na} = ${k.xTop + k.na * k.na} m`,
        stappen: [num('Afstand vooruit in m', k.xTop, 'm', 'Lees de hoogste plaats af.', `De auto komt tot x = ${k.xTop} m.`, .6), num('Afstand terug in m', k.na * k.na, 'm', 'Hoeveel meter zakt de lijn na het hoogste punt? Een afstand is positief.', `${k.xTop} − ${k.xEind} = ${k.na * k.na} m.`, .6),
          num('Totale afgelegde weg in m', k.xTop + k.na * k.na, 'm', 'Tel heen en terug bij elkaar op.', `${k.xTop} + ${k.na * k.na} = ${k.xTop + k.na * k.na} m. De verplaatsing is maar ${k.xEind} m.`, .8)]};
      if (vorm === 'stil') return {ask, big: 'Op welk tijdstip staat de auto even stil?', beeld: b, t: `stil op t = ${k.top} s`,
        stappen: [num('Tijd in s', k.top, 's', 'Bij stilstand is de snelheid nul. Waar loopt de lijn even horizontaal?', `Op t = ${k.top} s is de lijn even horizontaal: v = 0 m/s.`, .15)]};
      return kiesmc(ask, 'Wat weet je over de snelheid als de lijn daalt?', ['De snelheid is negatief: de auto rijdt terug.', 'De snelheid is positief: de auto remt.', 'De snelheid is nul: de auto staat stil.'], 'Wordt x groter of kleiner? Vul dat in bij v = Δx / Δt.', 'De plaats x wordt kleiner, dus Δx is negatief. Dan is v = Δx / Δt ook negatief.', b, 'dalende (x,t)-lijn: v is negatief');
    },
    12() {
      if (kies([0, 0, 1])) { const t0 = kies([.4, .5]), massa = .1, ve = eindSnelheid(massa), v = t => ve * Math.tanh(G_HV * t / ve), r = raakPunten(v, t0, 2, 8), dv = r.B[1] - r.A[1], dt = r.B[0] - r.A[0];
        return {ask: `Hiernaast zie je het (v,t)-diagram van een vallende strandbal. De blauwe lijn is de raaklijn op t = ${G(t0)} s.`, big: `Bepaal de versnelling op t = ${G(t0)} s.`, t: `a = ${G(dv, 1)} / ${G(dt)} = ${G(r.helling, 1)} m/s²`, beeld: strand(massa, {T: 2, t: 2, raak: {t0}, verberg: {scene: 1, t: 1, s: 1, v: 1, a: 1}}),
          stappen: [num('Δv tussen A en B in m/s', dv, 'm/s', 'Lees v af bij A en bij B op de blauwe lijn. Trek ze van elkaar af.', `Δv = ${G(r.B[1], 1)} − ${G(r.A[1], 1)} = ${G(dv, 1)} m/s.`, dv * .06), num('Δt tussen A en B in s', dt, 's', 'Lees t af bij A en bij B.', `Δt = ${G(r.B[0])} − ${G(r.A[0])} = ${G(dt)} s.`, dt * .06), num('a in m/s²', r.helling, 'm/s²', 'a = (Δv / Δt) van de raaklijn.', `a = ${G(dv, 1)} / ${G(dt)} = ${G(r.helling, 1)} m/s².`, r.helling * .1)]}; }
      const t0 = kies([2, 3, 4]), v = 2 * t0, r = raakPunten(t => t * t, t0, 6, 40), dx = r.B[1] - r.A[1], dt = r.B[0] - r.A[0];
      return {ask: `Hiernaast zie je het (x,t)-diagram van een scooter die optrekt. De blauwe lijn is de raaklijn op t = ${t0} s.`, big: `Bepaal de snelheid op t = ${t0} s.`, t: `v = ${G(dx)} / ${G(dt)} = ${v} m/s`, beeld: {key: 'scooter', o: {vb: 0, a: 2, T: 6, dt: 1, t: 6, raak: {t0}, verberg: {scene: 1, t: 1, s: 1, v: 1, a: 1}}, g: 'st'},
        stappen: [num('Δx tussen A en B in m', dx, 'm', 'Lees x af bij A en bij B. Gebruik de blauwe lijn, niet de kromme.', `Δx = ${G(r.B[1])} − ${G(r.A[1])} = ${G(dx)} m.`, dx * .06), num('Δt tussen A en B in s', dt, 's', 'Lees t af bij A en bij B.', `Δt = ${G(r.B[0])} − ${G(r.A[0])} = ${G(dt)} s.`, dt * .06), num('v in m/s', v, 'm/s', 'v = (Δx / Δt) van de raaklijn.', `v = ${G(dx)} / ${G(dt)} = ${v} m/s.`, v * .1)]};
    },
    13() {
      const rem = kies([true, false]), T = kies([4, 5, 6]), vb = rem ? kies([10, 12, 15, 20]) : kies([4, 5, 6]), ve = rem ? 0 : vb + kies([6, 8, 10]), opp = (vb + ve) / 2 * T, vg = opp / T;
      const vlak = kies([true, false]), beeld = {key: rem ? 'auto' : 'scooter', o: {vb, a: (ve - vb) / T, T, dt: 1, t: T, vlak: true, verberg: {scene: 1, t: 1, s: 1, v: 1, a: 1}}, g: 'vt'};
      return {ask: `Hiernaast zie je het (v,t)-diagram van ${rem ? 'een auto die remt tot stilstand' : 'een scooter die harder gaat rijden'}.`, big: `Bepaal de verplaatsing${vlak ? ' en de gemiddelde snelheid' : ''} in deze ${T} s.`, beeld, t: `Δx = ${G(opp)} m${vlak ? `, v_gem = ${G(vg)} m/s` : ''}`,
        stappen: [...(rem ? [] : [num('Oppervlakte van de rechthoek in m', vb * T, 'm', 'De rechthoek is zo hoog als de beginsnelheid. Hoogte × breedte.', `${vb} × ${T} = ${vb * T} m.`, vb * T * .05), num('Oppervlakte van de driehoek erboven in m', (ve - vb) * T / 2, 'm', '½ × breedte × hoogte. De hoogte is de toename van de snelheid.', `½ × ${T} × ${ve - vb} = ${G((ve - vb) * T / 2)} m.`, (ve - vb) * T / 2 * .05)]),
          num('Verplaatsing Δx in m', opp, 'm', rem ? 'De oppervlakte is een driehoek: ½ × breedte × hoogte.' : 'Tel de rechthoek en de driehoek op.', rem ? `Δx = ½ × ${T} × ${vb} = ${G(opp)} m.` : `Δx = ${vb * T} + ${G((ve - vb) * T / 2)} = ${G(opp)} m.`, opp * .05), ...(vlak ? [num('v_gem in m/s', vg, 'm/s', 'v_gem = Δx / Δt.', `v_gem = ${G(opp)} / ${T} = ${G(vg)} m/s.`, vg * .05)] : [])]};
    },
    14() {
      const vorm = kies(['eind', 'eind', 'begin', 'waarom', 'massa', 'oppervlakte']), massa = kies([.05, .1, .15]), ve = eindSnelheid(massa), dicht = {scene: 1, t: 1, s: 1, v: 1, a: 1}, ask = 'Hiernaast zie je het (v,t)-diagram van een vallende strandbal.';
      if (vorm === 'eind') return {ask, big: 'Hoeveel meter valt de bal in één seconde als hij zijn eindsnelheid heeft bereikt?', t: `v_eind = ${G(ve, 1)} m/s, dus ${G(ve, 1)} m per seconde`, beeld: strand(massa, {verberg: dicht}),
        stappen: [num('Eindsnelheid in m/s', ve, 'm/s', 'Lees v af op het stuk waar de lijn horizontaal loopt.', `De lijn wordt horizontaal bij ongeveer ${G(ve, 1)} m/s.`, ve * .06), num('Afstand in 1 s in m', ve, 'm', 'De snelheid is daar constant: Δx = v · t.', `Δx = ${G(ve, 1)} × 1 = ${G(ve, 1)} m.`, ve * .06)]};
      if (vorm === 'begin') return kiesmc(ask, 'Hoe groot is de versnelling vlak na het loslaten?', ['bijna 9,81 m/s²', '0 m/s²', `ongeveer ${G(ve, 1)} m/s²`], 'Hoe groot is de luchtweerstand als de bal nog bijna stilstaat?', 'De snelheid is nog bijna nul, dus is er bijna geen luchtweerstand. Dan is a bijna gelijk aan g = 9,81 m/s².', strand(massa, {verberg: dicht}), 'bij loslaten: a ≈ g');
      if (vorm === 'waarom') return kiesmc(ask, 'Waarom loopt de lijn na een tijdje horizontaal?', ['De luchtweerstand is even groot als de zwaartekracht.', 'De zwaartekracht is verdwenen.', 'De bal ligt stil op de grond.'], 'Een horizontale (v,t)-lijn betekent a = 0. Wat weet je dan van de krachten?', 'Bij een constante snelheid is de resulterende kracht nul. De luchtweerstand omhoog is dan even groot als de zwaartekracht omlaag.', strand(massa, {verberg: dicht}), 'eindsnelheid: luchtweerstand = zwaartekracht');
      if (vorm === 'massa') return kiesmc('Twee ballen zijn even groot. De ene is twee keer zo zwaar. Je laat ze van een hoge toren vallen, met luchtweerstand.', 'Welke bal krijgt de grootste eindsnelheid?', ['de zware bal', 'de lichte bal', 'ze worden even snel'], 'Bij de eindsnelheid is de luchtweerstand gelijk aan de zwaartekracht. Bij welke bal moet de luchtweerstand het grootst worden?', 'De zware bal heeft een grotere zwaartekracht. De luchtweerstand moet dus verder groeien voordat er evenwicht is. Dat gebeurt pas bij een hogere snelheid.', strand(.1, {verberg: {grafiek: 1, t: 1, s: 1, v: 1, a: 1}}), 'zwaarder, even groot: hogere eindsnelheid');
      return kiesmc(ask, 'Hoe vind je in dit diagram de afstand die de bal is gevallen?', ['met de oppervlakte onder de lijn', 'met de steilheid van de lijn', 'met de hoogste waarde van de lijn'], 'Hoogte × breedte is snelheid × tijd.', 'De oppervlakte onder een (v,t)-lijn is de verplaatsing, ook als de lijn krom is. De steilheid is de versnelling.', strand(massa, {verberg: dicht}), '(v,t): oppervlakte = verplaatsing');
    },
  };
}
