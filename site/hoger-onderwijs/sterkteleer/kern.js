/* Sterkteleer – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/mechanica-hoger-onderwijs.test.mjs. Eenheden: N, mm en MPa (= N/mm²), tenzij anders vermeld. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}], vanaf = () => true;
const PI = Math.PI;

/* ---------- natuurkunde ---------- */
/** E en G in MPa, uitzetting alfa in 1/K, grens = vloeigrens of (bij hout) rekensterkte in MPa. Afgeronde, gangbare waarden. */
export const STOF = {
  staal: {naam: 'staal', E: 210000, G: 81000, alfa: 12e-6, grens: 235},
  aluminium: {naam: 'aluminium', E: 70000, G: 26000, alfa: 23e-6, grens: 160},
  hout: {naam: 'hout', E: 11000, G: 690, alfa: 5e-6, grens: 24}
};
export const cirkelA = d => PI * d * d / 4;
/** Doorsneden: A (mm²), I om de horizontale as (mm⁴), h (mm). */
export const PROFIEL = {
  staand: {naam: 'rechthoek, staand', maak: (b, h) => ({vorm: 'vol', b, h, A: b * h, I: b * h ** 3 / 12})},
  liggend: {naam: 'rechthoek, liggend', maak: (b, h) => ({vorm: 'vol', b: h, h: b, A: b * h, I: h * b ** 3 / 12})},
  iprofiel: {naam: 'I-profiel', maak: (b, h, tf, tw) => ({vorm: 'I', b, h, tf, tw, A: 2 * b * tf + (h - 2 * tf) * tw, I: (b * h ** 3 - (b - tw) * (h - 2 * tf) ** 3) / 12})},
  koker: {naam: 'koker', maak: (b, h, t) => ({vorm: 'koker', b, h, t, A: b * h - (b - 2 * t) * (h - 2 * t), I: (b * h ** 3 - (b - 2 * t) * (h - 2 * t) ** 3) / 12})}
};
export const buigspanning = (M, P, y = P.h / 2) => M * y / P.I;
/** Drie standaardgevallen: grootste doorbuiging, grootste moment en de vorm w(x)/w_max met u = x/L. */
export const LIGGER = {
  midden: {naam: 'puntlast in het midden', f: 'F·L³/(48·E·I)', w: (F, L, E, I) => F * L ** 3 / 48 / E / I, M: (F, L) => F * L / 4, vorm: u => { u = Math.min(u, 1 - u); return 3 * u - 4 * u ** 3; }},
  q: {naam: 'gelijkmatige last', f: '5·F·L³/(384·E·I)', w: (F, L, E, I) => 5 * F * L ** 3 / 384 / E / I, M: (F, L) => F * L / 8, vorm: u => 3.2 * (u - 2 * u ** 3 + u ** 4)},
  vrij: {naam: 'ingeklemd, puntlast aan het eind', f: 'F·L³/(3·E·I)', w: (F, L, E, I) => F * L ** 3 / 3 / E / I, M: (F, L) => F * L, vorm: u => (3 * u * u - u ** 3) / 2}
};
export const J = (d, di = 0) => PI * (d ** 4 - di ** 4) / 32;
/** Knik: kniklengte = K·L. */
const q1 = 4.493409457909064, k1 = u => Math.sin(q1 * u) - q1 * u + q1 * (1 - Math.cos(q1 * u)), t1 = Math.max(...Array.from({length: 201}, (_, i) => k1(i / 200)));
export const EIND = {
  scharnier: {naam: 'twee scharnieren', K: 1, vorm: u => Math.sin(PI * u)}, vast: {naam: 'twee inklemmingen', K: .5, vorm: u => (1 - Math.cos(2 * PI * u)) / 2},
  half: {naam: 'inklemming en scharnier', K: .7, vorm: u => k1(u) / t1}, vlag: {naam: 'inklemming en vrij eind', K: 2, vorm: u => 1 - Math.cos(PI * u / 2)}
};
export const knik = (E, I, L, K = 1) => PI * PI * E * I / (K * L) ** 2;
/** Cirkel van Mohr. */
export function mohr(sx, sy, t) { const C = (sx + sy) / 2, R = Math.hypot((sx - sy) / 2, t); return {C, R, s1: C + R, s2: C - R, hoek: Math.atan2(t, (sx - sy) / 2) / 2 * 180 / PI}; }
export function draaiSpanning(sx, sy, t, hoek) { const a = hoek * PI / 90, C = (sx + sy) / 2, D = (sx - sy) / 2; return {sx: C + D * Math.cos(a) + t * Math.sin(a), sy: C - D * Math.cos(a) - t * Math.sin(a), t: -D * Math.sin(a) + t * Math.cos(a)}; }
/** Trekkromme van constructiestaal, schematisch: [rek in %, spanning in MPa]. Het elastische deel is breder getekend. */
export const KROMME = [[0, 0], [2, 235], [3, 228], [6, 232], [9, 275], [13, 325], [18, 355], [22, 360], [26, 345], [30, 300]];
export function opKromme(r) { const i = Math.max(1, KROMME.findIndex(q => q[0] >= r)), [a, b] = [KROMME[i - 1], KROMME[i]]; return a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0]); }

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'trek', titel: 'Spanning en rek', ex: 'σ = F/A en σ = E·ε', desc: 'Bereken de spanning en de verlenging van een staaf.'},
  {id: 'temperatuur', titel: 'Uitzetten of vastzitten', ex: 'σ = E·α·ΔT', desc: 'Wat gebeurt er als een warme staaf niet kan uitzetten?'},
  {id: 'buiging', titel: 'Spanning door buiging', ex: 'σ = M·y/I', desc: 'Bereken I en de grootste spanning in een balk.'},
  {id: 'doorbuiging', titel: 'Doorbuiging', ex: 'w = F·L³/(48·E·I)', desc: 'Hoe ver zakt een balk door?'},
  {id: 'afschuiving', titel: 'Bouten en afschuiving', ex: 'τ = F/(n·A)', desc: 'Tel de snijvlakken en bereken de schuifspanning.'},
  {id: 'torsie', titel: 'Een as op torsie', ex: 'τ = T·r/J', desc: 'Bereken de schuifspanning en de draaihoek.'},
  {id: 'knik', titel: 'Knik', ex: 'F_k = π²·E·I/(K·L)²', desc: 'Wanneer knikt een slanke kolom uit?'},
  {id: 'mohr', titel: 'De cirkel van Mohr', ex: 'σ_1 en σ_2 = C ± R', desc: 'Zoek de grootste spanning in een punt.'}
];
export const levelsVoor = () => LEVELS;
const k = x => komma(x).replace('-', '−'), g = x => x >= 1e5 ? x.toExponential(2).replace('.', ',').replace(/e\+?(\d+)/, (_, n) => '·10' + [...n].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')) : k(x);
const MAKERS = {
  trek(r) {
    const s = kies(['staal', 'aluminium'], r), S = STOF[s], d = kies([8, 10, 12, 16, 20], r), A = cirkelA(d), L = kies([1, 1.5, 2, 3, 4], r), F = Math.max(1, Math.round(S.grens * A * kies([.3, .4, .5, .6], r) / 1000)), sp = F * 1000 / A;
    return {tag: 'trekstaaf', prompt: `Aan een ronde staaf van ${s} hangt een last van ${F} kN. De diameter is ${d} mm en de lengte ${k(L)} m. E = ${S.E / 1000} GPa en de vloeigrens is ${S.grens} MPa.`, beeld: {scene: 'trek', stof: s, F, d, L}, samen: `σ = ${F * 1000}/${k(A)} = ${k(sp)} MPa. ΔL = σ·L/E = ${k(sp * L * 1000 / S.E)} mm. De veiligheid tegen vloeien is ${k(S.grens / sp)}.`, stappen: [
      getal('Bereken de oppervlakte van de doorsnede.', A, 'mm²', 'A = π·d²/4', {}, [[PI * d * d, 'Gebruik de straal of deel door 4.'], [PI * d, 'Dat is de omtrek.']]), getal('Bereken de trekspanning.', sp, 'MPa', 'Reken de kracht om naar newton. 1 MPa = 1 N/mm².', {sig: true}, [[F / A, 'Reken kN om naar N.']]),
      getal('Bereken de verlenging.', sp * L * 1000 / S.E, 'mm', 'ε = σ/E en ΔL = ε·L. Zet L om naar mm en E naar MPa.', {klaar: true}, [[sp / S.E, 'Dat is de rek. Vermenigvuldig met de lengte.'], [sp * L / S.E, 'Reken met de lengte in mm.']]), getal('Hoe groot is de veiligheid tegen vloeien?', S.grens / sp, '', 'Deel de vloeigrens door de spanning.', {}, [[sp / S.grens, 'Draai de breuk om.']])]};
  },
  temperatuur(r) {
    const s = kies(['staal', 'aluminium'], r), S = STOF[s], L = kies([5, 10, 12, 20, 30], r), dT = kies([15, 20, 25, 30, 40], r), dL = S.alfa * L * 1000 * dT, sp = S.E * S.alfa * dT, sl = kies([.25, .5], r);
    if (r() < .5) return {tag: 'ingeklemd', prompt: `Een staaf van ${s} is ${L} m lang en zit tussen twee onwrikbare muren. Hij wordt ${dT} °C warmer. α = ${k(S.alfa * 1e6)}·10⁻⁶ per °C en E = ${S.E / 1000} GPa.`, beeld: {scene: 'warm', stof: s, L, dT, vast: true}, samen: `Vrij zou ΔL ${k(dL)} mm zijn. Nu is de drukspanning σ = E·α·ΔT = ${k(sp)} MPa. De lengte doet er niet toe.`, stappen: [
      getal('Hoeveel langer zou de staaf worden als hij vrij was?', dL, 'mm', 'ΔL = α·L·ΔT, met L in mm.', {vrijL: true}, [[dL / 1000, 'Reken om naar mm.']]), getal('Hoe groot is de drukspanning in de ingeklemde staaf?', sp, 'MPa', 'De muren duwen de verlenging terug: ε = α·ΔT en σ = E·ε.', {klaar: true}, [[sp / 1000, 'Zet E om naar MPa.']]), keuze('De staaf wordt twee keer zo lang. Wat doet de spanning?', 'die blijft gelijk', ['die verdubbelt', 'die halveert'], r, {hint: 'De verlenging én de lengte verdubbelen. Kijk naar de rek.'})]};
    const sp2 = sp * (1 - sl); return {tag: 'met een spleet', prompt: `Een staaf van ${s} van ${L} m zit links vast. Rechts is een spleet van ${k(sl * dL)} mm tot een onwrikbare muur. De staaf wordt ${dT} °C warmer. α = ${k(S.alfa * 1e6)}·10⁻⁶ per °C en E = ${S.E / 1000} GPa.`, beeld: {scene: 'warm', stof: s, L, dT, spleet: sl}, samen: `Vrij: ${k(dL)} mm. Teruggeduwd: ${k(dL * (1 - sl))} mm. σ = E·ΔL/L = ${k(sp2)} MPa.`, stappen: [
      getal('Bereken de vrije uitzetting.', dL, 'mm', 'ΔL = α·L·ΔT', {}, [[dL / 1000, 'Reken om naar mm.']]), getal('Hoeveel millimeter wordt tegengehouden?', dL * (1 - sl), 'mm', 'Trek de spleet af.', {}), getal('Bereken de drukspanning.', sp2, 'MPa', 'σ = E·(tegengehouden verlenging)/L', {klaar: true}, [[sp, 'De staaf kan eerst vrij uitzetten in de spleet.']])]};
  },
  buiging(r) {
    const b = kies([40, 50, 60, 75, 100], r), h = b * kies([1.5, 2, 3], r), t = r();
    if (t < .6) { const P = PROFIEL.staand.maak(b, h), L = kies([2, 3, 4, 5], r), F = Math.max(1, Math.round(12 * P.I * 2 / h * 4 / L / 1e6 * 10) / 10), M = F * L / 4 * 1e6, s = buigspanning(M, P); return {tag: 'rechthoekige balk', prompt: `Een houten balk van ${b} mm breed en ${h} mm hoog ligt op twee steunpunten, ${L} m uit elkaar. In het midden werkt ${k(F)} kN.`, beeld: {scene: 'buig', P, M}, samen: `M = F·L/4 = ${k(M / 1e6)} kN·m. I = ${g(P.I)} mm⁴. σ = M·y/I = ${k(s)} MPa: onderin trek, bovenin druk.`, stappen: [
      getal('Bereken het grootste buigend moment.', M / 1e6, 'kN·m', 'Bij een puntlast in het midden is M = F·L/4.', {}, [[F * L / 2, 'Elk steunpunt draagt de helft, met arm ½·L.'], [F * L, 'Dat geldt voor een ingeklemde balk.']]), getal('Bereken I. Geef het antwoord in miljoenen mm⁴ (10⁶ mm⁴).', P.I / 1e6, '·10⁶ mm⁴', 'I = b·h³/12. Alleen de hoogte gaat tot de derde macht.', {}, [[h * b ** 3 / 12e6, 'Je hebt b en h verwisseld.'], [b * h ** 3 / 3e6, 'Deel door 12.']]), getal('Bereken de grootste buigspanning.', s, 'MPa', 'σ = M·y/I, met y = ½·h. Zet M om: 1 kN·m = 10⁶ N·mm.', {klaar: true}, [[2 * s, 'y is de halve hoogte.']])]}; }
    const n = h / b; return {tag: 'plat of op zijn kant', prompt: `Een plank is ${b} mm bij ${h} mm. Je kunt hem plat leggen of op zijn kant zetten. De belasting is gelijk.`, beeld: {scene: 'plat', b, h}, samen: `I is op zijn kant ${k(n * n)} keer zo groot. De spanning is ${k(n)} keer zo klein en de doorbuiging ${k(n * n)} keer.`, stappen: [
      getal('Hoeveel keer zo groot is I als de plank op zijn kant staat?', n * n, 'keer', `Vergelijk b·h³ met h·b³. De verhouding is (h/b)², met h/b = ${k(n)}.`, {}, [[n ** 3, 'De breedte verandert ook.']]), getal('Hoeveel keer zo klein is de grootste spanning?', n, 'keer', 'De afstand y tot de rand is ook groter. σ = M·y/I.', {klaar: true}, [[n * n, 'Vergeet y niet.']]), keuze('Hoeveel keer zo klein is de doorbuiging?', `${k(n * n)} keer`, [`${k(n)} keer`, `${k(n ** 3)} keer`, 'even groot'], r, {hint: 'De doorbuiging is omgekeerd evenredig met I.'})]};
  },
  doorbuiging(r) {
    const c = kies(['midden', 'vrij', 'q'], r), C = LIGGER[c], L = kies(c === 'vrij' ? [1, 1.5, 2] : [3, 4, 5, 6], r), I = kies([5, 8, 10, 20, 40], r), w0 = C.w(1000, L * 1000, 210000, I * 1e6), F = Math.max(1, Math.round(L * 1000 / 400 / w0)), w = F * w0, q = c === 'q', qq = F / L;
    return {tag: C.naam, prompt: `Een stalen balk van ${k(L)} m is ${c === 'vrij' ? `links ingeklemd. Aan het vrije eind werkt ${F} kN` : q ? `opgelegd op twee steunpunten. Er staat een gelijkmatige last op van in totaal ${F} kN` : `opgelegd op twee steunpunten. In het midden werkt ${F} kN`}. I = ${I}·10⁶ mm⁴ en E = 210 GPa.`, beeld: {scene: 'zakken', geval: c, F, L, I: I * 1e6, E: 210000}, samen: `w = ${C.f} = ${k(w)} mm. Dat is L/${Math.round(L * 1000 / w)}.`, stappen: [
      keuze('Welke formule hoort bij dit geval?', `w = ${C.f}`, Object.values(LIGGER).map(x => `w = ${x.f}`), r, {hint: q ? 'Een verdeelde last buigt minder door dan dezelfde kracht in het midden.' : 'Een ingeklemde balk met een vrij eind buigt het meest door.'}), getal('Bereken de grootste doorbuiging.', w, 'mm', 'Werk in N en mm: F in N, L in mm, E in N/mm².', {klaar: true}, [[w / 1000, 'Zet F om naar newton.'], [C.w(F * 1000, L * 1000, 210000, I * 1e6) * 2, 'Kijk de factor na.']]),
      getal('De balk wordt twee keer zo lang, met dezelfde kracht. Hoeveel keer zo groot wordt de doorbuiging?', 8, 'keer', 'L staat er tot de derde macht.', {}, [[2, 'L staat er tot de derde macht.'], [4, 'L staat er tot de derde macht.']])]};
  },
  afschuiving(r) {
    const d = kies([8, 10, 12, 16, 20], r), n = kies([1, 2, 3, 4], r), v = kies([1, 2], r), A = cirkelA(d), F = Math.round(A * n * v * kies([60, 80, 100, 120], r) / 1000), t = F * 1000 / (n * v * A), tm = kies([120, 150, 160], r), nn = Math.ceil(F * 1000 / (v * A * tm) - 1e-9);
    return {tag: v === 1 ? 'enkelsnedig' : 'dubbelsnedig', prompt: `${n === 1 ? 'Een bout' : `${n} bouten`} van ${d} mm ${n === 1 ? 'verbindt' : 'verbinden'} ${v === 1 ? 'twee platen die over elkaar liggen' : 'een plaat tussen twee andere platen'}. De trekkracht is ${F} kN.`, beeld: {scene: 'bout', d, n, v, F}, samen: `Er zijn ${n}·${v} = ${n * v} snijvlakken van ${k(A)} mm². τ = ${k(t)} MPa.`, stappen: [
      getal('Hoeveel snijvlakken zijn er in totaal?', n * v, '', v === 1 ? 'Elke bout wordt op één plek doorgesneden.' : 'Elke bout wordt op twee plekken doorgesneden.', {vlak: true}), getal('Bereken de gemiddelde schuifspanning.', t, 'MPa', 'τ = F/(aantal vlakken·A), met A = π·d²/4.', {klaar: true}, [[t * v, 'Tel beide snijvlakken per bout mee.'], [t * n, 'Alle bouten dragen samen.'], [t / 4, 'A = π·d²/4.']]), getal(`De toelaatbare schuifspanning is ${tm} MPa. Hoeveel bouten zijn minstens nodig?`, nn, '', 'Bereken wat één bout kan dragen. Rond naar boven af.', {}, [], {tol: 0})]};
  },
  torsie(r) {
    const d = kies([20, 25, 30, 40, 50], r), L = kies([.5, .8, 1, 1.5, 2], r), T = Math.max(5, Math.round(PI * d ** 3 / 16 * kies([30, 40, 50, 60], r) / 1000 / 5) * 5), t = T * 1000 * d / 2 / J(d), ph = T * 1000 * L * 1000 / 81000 / J(d) * 180 / PI;
    return {tag: 'massieve as', prompt: `Een massieve stalen as van ${d} mm en ${k(L)} m lang brengt een koppel van ${T} N·m over. G = 81 GPa.`, beeld: {scene: 'torsie', d, L, T}, samen: `J = π·d⁴/32 = ${g(J(d))} mm⁴. τ = T·r/J = ${k(t)} MPa. φ = T·L/(G·J) = ${k(ph)}°.`, stappen: [
      getal('Bereken het polaire traagheidsmoment J. Geef het antwoord in duizenden mm⁴ (10³ mm⁴).', J(d) / 1000, '·10³ mm⁴', 'J = π·d⁴/32', {}, [[PI * d ** 4 / 64000, 'Dat is I voor buiging. J is twee keer zo groot.'], [PI * (d / 2) ** 4 / 32000, 'Gebruik de diameter.']]), getal('Bereken de grootste schuifspanning.', t, 'MPa', 'τ = T·r/J. Zet T om: 1 N·m = 1000 N·mm.', {}, [[2 * t, 'Gebruik de straal, niet de diameter.'], [t / 1000, 'Reken T om naar N·mm.']]),
      getal('Hoeveel graden verdraait de as?', ph, '°', 'φ = T·L/(G·J) in radialen. Vermenigvuldig met 180/π.', {klaar: true}, [[ph * PI / 180, 'Dat is in radialen.']])]};
  },
  knik(r) {
    const e = kies(Object.keys(EIND), r), X = EIND[e], L = kies([1.5, 2, 2.5, 3, 4], r), b = kies([20, 30, 40, 50], r), h = b * kies([1, 1.5, 2], r), I = h * b ** 3 / 12, F = knik(210000, I, L * 1000, X.K) / 1000, A = b * h, sp = F * 1000 / A;
    return {tag: X.naam, prompt: `Een stalen kolom van ${k(L)} m heeft een doorsnede van ${b} mm bij ${k(h)} mm. De einden zijn: ${X.naam}. E = 210 GPa. In beide richtingen zitten de einden op dezelfde manier vast.`, beeld: {scene: 'knik', eind: e, L, b, h, F: F * .8}, samen: `I = ${g(I)} mm⁴, kniklengte ${k(X.K * L)} m. F_k = ${k(F)} kN, dat is ${k(sp)} MPa.${sp > 235 ? ' Dat is meer dan de vloeigrens: dan geldt de formule van Euler niet en bezwijkt de kolom eerder.' : ''}`, stappen: [
      getal('Bereken de kleinste I. Geef het antwoord in duizenden mm⁴ (10³ mm⁴).', I / 1000, '·10³ mm⁴', `De kolom knikt in de slappe richting. Neem de dikte van ${b} mm tot de derde macht.`, {}, h === b ? [] : [[b * h ** 3 / 12000, 'Dat is de stijve richting.']]), getal('Hoe groot is de kniklengte?', X.K * L, 'm', {scharnier: 'Bij twee scharnieren is K = 1.', vast: 'Bij twee inklemmingen is K = 0,5.', half: 'Bij een inklemming en een scharnier is K ongeveer 0,7.', vlag: 'Bij een vrij eind is K = 2.'}[e], {lengte: true}), getal('Bereken de kniklast.', F, 'kN', 'F_k = π²·E·I/(K·L)². Werk in N en mm.', {klaar: true}, [[F * X.K ** 2, 'Gebruik de kniklengte.'], [F / PI ** 2, 'Vergeet π² niet.'], [F * 1000, 'Reken om naar kN.']])]};
  },
  mohr(r) {
    const sx = kies([40, 60, 80, 100, 120], r), sy = kies([-40, -20, 0, 20, 40], r), t = kies([15, 20, 30, 40, 50], r), M = mohr(sx, sy, t); if (sx === sy || sx === -sy || Math.abs(M.s2) < 1) return MAKERS.mohr(r);
    return {tag: 'hoofdspanningen', prompt: `In een punt van een plaat is σ_x = ${sx} MPa, σ_y = ${k(sy)} MPa en τ = ${t} MPa.`, beeld: {scene: 'mohr', sx, sy, t, hoek: 0, dicht: true}, samen: `C = ${k(M.C)} en R = ${k(M.R)} MPa. σ_1 = ${k(M.s1)}, σ_2 = ${k(M.s2)} en τ_max = ${k(M.R)} MPa.`, stappen: [
      getal('Bereken het middelpunt C van de cirkel.', M.C, 'MPa', 'C = (σ_x + σ_y)/2', {}, [[(sx - sy) / 2, 'Tel de spanningen op.'], [sx + sy, 'Deel door 2.']]), getal('Bereken de straal R.', M.R, 'MPa', 'R = √(((σ_x − σ_y)/2)² + τ²)', {}, [[Math.hypot(sx - sy, t), 'Neem de helft van het verschil.']]), getal('Bereken de grootste hoofdspanning σ_1.', M.s1, 'MPa', 'σ_1 = C + R', {dicht: false, klaar: true}, [[M.s2, 'Dat is σ_2.']]),
      getal('Over welke hoek moet je het blokje draaien om σ_1 te vinden?', M.hoek, '°', 'tan 2θ = 2·τ/(σ_x − σ_y). Op de cirkel zie je 2θ.', {hoofd: true}, [[2 * M.hoek, 'Dat is 2θ. Deel nog door 2.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
