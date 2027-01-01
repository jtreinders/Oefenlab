/* Schakelingen berekenen – rekenkern. Geen DOM; getest in bronnen/tests/schakelingen-berekenen.test.mjs.
   Een schakeling is een boom: weerstand {t:'R', n, R}, {t:'serie', d:[…]} of {t:'par', d:[…]}. R = Infinity is een losse draad. */
import {leesGetal, getalGoed, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {leesGetal, puntAanwijzing};

export const NIVEAUS = [{id: 'bb', naam: 'basis'}, {id: 'kb', naam: 'kader', extra: 'de formule voor parallel en de weerstand van een draad'}, {id: 'gt', naam: 'gl/tl', extra: 'de formule voor parallel, de weerstand van een draad en gemengde schakelingen'}, {id: 'hv', naam: 'havo/vwo', extra: 'de formule voor parallel, de weerstand van een draad, gemengde schakelingen en de condensator'}];
const volg = NIVEAUS.map(n => n.id);
export const vanaf = (nv, min) => volg.indexOf(nv) >= volg.indexOf(min);

const HOOG = {'-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'};
/** Getal in drie cijfers met een komma. Heel kleine getallen als macht van tien. */
export function komma(x, c = 3) {
  if (!Number.isFinite(x)) return 'oneindig';
  if (x && Math.abs(x) < .001) { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9); return `${komma(x / 10 ** e, c)}·10${[...String(e)].map(k => HOOG[k]).join('')}`; }
  const [h, d] = String(+(+x).toPrecision(Math.max(c, Math.floor(Math.log10(Math.abs(x) || 1)) + 1))).split('.');
  return (h.length > 4 ? h.replace(/\B(?=(\d{3})+$)/g, ' ') : h) + (d ? ',' + d : '');
}
export const kloptStap = (st, x, nv) => getalGoed({antwoord: st.antwoord, tol: nv === 'hv' ? .02 : .05, niveau: nv === 'hv' ? undefined : 'vmbo'}, x);
/** Schrijfwijze: vmbo-basis × en :, de rest · en /. */
export const schrijf = (t, nv) => nv === 'bb' ? String(t).replace(/ · /g, ' × ').replace(/ \/ /g, ' : ') : t;
/** Naam van de vervangingsweerstand: R_v in de vmbo-Binas, R_tot in de havo/vwo-Binas. */
export const RV = nv => nv === 'hv' ? 'R_tot' : 'R_v';

/* ---------- schakelingen ---------- */
export const w = (n, R) => ({t: 'R', n, R});
export const serie = (...d) => ({t: 'serie', d});
export const par = (...d) => ({t: 'par', d});
export function Rv(b) {
  if (b.t === 'R') return b.R;
  if (b.t === 'serie') return b.d.reduce((s, x) => s + Rv(x), 0);
  const G = b.d.reduce((s, x) => s + 1 / Rv(x), 0); return G ? 1 / G : Infinity;
}
/** Spanning, stroomsterkte en vermogen per weerstand bij spanning U over het geheel. */
export function verdeel(b, U, uit = {}) {
  const Rt = Rv(b), I = Number.isFinite(Rt) ? U / Rt : 0;
  if (b.t === 'R') { uit[b.n] = {R: b.R, U: Number.isFinite(b.R) || U === 0 ? I * (Number.isFinite(b.R) ? b.R : 0) : U, I, P: U * I}; return uit; }
  if (b.t === 'par') b.d.forEach(x => verdeel(x, U, uit));
  else { const los = b.d.filter(x => !Number.isFinite(Rv(x))); b.d.forEach(x => verdeel(x, los.length ? (x === los[0] ? U : 0) : I * Rv(x), uit)); }
  return uit;
}
/** Alle routes van + naar − met het deel van de stroom dat die route neemt (samen 1). */
export function routes(b) {
  if (b.t === 'R') return [{via: [b.n], deel: 1}];
  if (b.t === 'serie') return b.d.reduce((A, x) => A.flatMap(a => routes(x).map(r => ({via: [...a.via, ...r.via], deel: a.deel * r.deel}))), [{via: [], deel: 1}]);
  const Rt = Rv(b); return b.d.flatMap(x => routes(x).map(r => ({via: r.via, deel: r.deel * (Number.isFinite(Rv(x)) ? Rt / Rv(x) : 0)})));
}
const FI = (Math.sqrt(5) - 1) / 2;
/** Route van bolletje nummer k. Over veel bolletjes klopt de verdeling met de takstromen, zodat bij een knooppunt niets verdwijnt. */
export function routeVan(R, k) { let u = ((k * FI) % 1 + 1) % 1; for (const r of R) { if (u < r.deel) return r; u -= r.deel; } return R.filter(r => r.deel > 0).at(-1); }

/* ---------- draad, lading, condensator ---------- */
/** ρ in Ω·mm²/m (vmbo-kgt tabel 15; havo/vwo tabel 8 geeft dezelfde waarde in 10⁻⁹ Ω·m). Constantaan staat niet in tabel 8. */
export const STOFFEN = {koper: .017, aluminium: .027, ijzer: .105, nikkel: .078, constantaan: .45};
export const Rdraad = (rho, l, A) => rho * l / A;
export const rhoTekst = (stof, nv) => nv === 'hv' ? `${Math.round(STOFFEN[stof] * 1000)}·10⁻⁹ Ω·m` : `${komma(STOFFEN[stof])} Ω·mm²/m`;

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Welke (vorm van de )?formule/, /\|Wat is in een (serie|parallel)schakeling/, /^serie\|Hoe groot is de vervangingsweerstand/, /^parallel\|Hoe groot is de stroomsterkte door R_/, /^gemengd\|/, /\|Hoe groot is de weerstand van de hele/, /\|Wat weet je al/, /\|Wat gebeurt er met de weerstand/, /\|Hoe groot is de doorsnede/, /\|Hoeveel (mA|seconden) is dat/, /^condensator\|Hoe groot is de capaciteit in F/];
export const LEVELS = [
  {id: 'ohm', titel: 'Eén weerstand', ex: 'U = I · R', desc: 'Reken met spanning, stroomsterkte en weerstand.', min: 'bb'},
  {id: 'serie', titel: 'Serieschakeling', ex: 'R = R_1 + R_2', desc: 'Alle weerstanden zitten achter elkaar.', min: 'bb'},
  {id: 'parallel', titel: 'Parallelschakeling', ex: 'I = I_1 + I_2', desc: 'Reken per tak en tel de stromen op.', min: 'bb'},
  {id: 'vervang', titel: 'Vervangingsweerstand bij parallel', ex: '1/R = 1/R_1 + 1/R_2', desc: 'Vervang twee takken door één weerstand.', min: 'kb'},
  {id: 'gemengd', titel: 'Gemengde schakeling', ex: 'R_1 + (R_2 en R_3 parallel)', desc: 'Werk in stukjes. Reken het hele rijtje af.', min: 'gt'},
  {id: 'draad', titel: 'Weerstand van een draad', ex: 'R = ρ · l / A', desc: 'Lengte, dikte en soort metaal.', min: 'kb'},
  {id: 'lading', titel: 'Batterij en lading', ex: 'C = I · t', desc: 'Hoe lang doet een batterij het?', min: 'bb'},
  {id: 'condensator', titel: 'Condensator (verdieping)', ex: 'Q = C · U', desc: 'Lading en energie in een condensator.', min: 'hv'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min)).map(l => l.id === 'lading' && nv === 'hv' ? {...l, ex: 'Q = I · t', desc: 'Lading en stroomsterkte.'} : l);

const kies = (a, r) => a[Math.floor(r() * a.length)];
const hussel = (a, r) => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rond = (x, d = 3) => +x.toFixed(d);
const Rs = [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100], Is = [.1, .15, .2, .25, .3, .4, .5, .6, .8, 1.2];
const twee = (a, r) => { const x = kies(a, r); let y; do y = kies(a, r); while (y === x); return [x, y]; };
const keuze = (vraag, goed, fout, r, extra = {}) => ({soort: 'keuze', vraag, goed, opties: hussel([goed, ...fout], r), ...extra});
const getal = (vraag, antwoord, eenheid, hint, toon, fouten = []) => ({soort: 'getal', vraag, antwoord, eenheid, hint, toon,
  fouten: fouten.filter(([x]) => Number.isFinite(x) && Math.abs(x - antwoord) > .1 * Math.abs(antwoord))});
const k = komma;

const G = {
  ohm(nv, r) {
    let I, R, U; do { I = kies(Is, r); R = kies([5, 8, ...Rs], r); U = rond(I * R); } while (U < 1.5 || U > 24);
    const wat = kies(['U', 'I', 'R'], r), boom = w(1, R), b = {scene: 'schema', boom, U, weg: wat === 'I' ? [] : [wat === 'U' ? 'U' : 'R1'], zI: wat !== 'I'};
    const V = {
      U: [`Door een weerstand van ${k(R)} Ω loopt een stroom van ${k(I)} A. Bereken de spanning.`, 'U = I · R', ['U = I / R', 'U = R / I'], U, 'V', 'Vermenigvuldig de stroomsterkte met de weerstand.', [[R / I, 'Je hebt gedeeld. Bij de spanning moet je vermenigvuldigen.'], [I / R, 'Je hebt gedeeld. Bij de spanning moet je vermenigvuldigen.']]],
      I: [`Een weerstand van ${k(R)} Ω is aangesloten op ${k(U)} V. Bereken de stroomsterkte.`, 'I = U / R', ['I = U · R', 'I = R / U'], I, 'A', 'Deel de spanning door de weerstand.', [[U * R, 'Je hebt vermenigvuldigd. Je moet delen.'], [R / U, 'Je hebt het omgekeerd. Begin met de spanning.']]],
      R: [`Bij een spanning van ${k(U)} V loopt er ${k(I)} A door een weerstand. Bereken de weerstand.`, 'R = U / I', ['R = U · I', 'R = I / U'], R, 'Ω', 'Deel de spanning door de stroomsterkte.', [[U * I, 'Je hebt vermenigvuldigd. Je moet delen.'], [I / U, 'Je hebt het omgekeerd. Begin met de spanning.']]]
    }[wat];
    return {tag: 'wet van Ohm', prompt: V[0], beeld: b, samen: `${V[1]} geeft ${k(V[3])} ${V[4]}.`, stappen: [
      keuze('Welke formule gebruik je?', V[1], V[2], r, {hint: `Je zoekt de ${{U: 'spanning', I: 'stroomsterkte', R: 'weerstand'}[wat]}. Die staat alleen links van het =-teken.`}),
      getal(`Hoe groot is de ${{U: 'spanning', I: 'stroomsterkte', R: 'weerstand'}[wat]}?`, V[3], V[4], V[5], {weg: [], zI: true}, V[6])]};
  },
  serie(nv, r) {
    const v = RV(nv), drie = vanaf(nv, 'kb') && r() < .35; let R1, R2, R3, I, U, som;
    do { [R1, R2] = twee(Rs, r); R3 = drie ? kies(Rs, r) : 0; I = kies(Is, r); som = R1 + R2 + R3; U = rond(I * som); } while (U < 3 || U > 30);
    const boom = drie ? serie(w(1, R1), w(2, R2), w(3, R3)) : serie(w(1, R1), w(2, R2));
    const gelijk = keuze('Wat is in een serieschakeling overal even groot?', 'de stroomsterkte', ['de spanning over elke weerstand'], r, {hint: 'Er is maar één route. Alle lading gaat door elke weerstand.'});
    if (!drie && vanaf(nv, 'kb') && r() < .35) return {tag: 'serie', prompt: `R_1 en R_2 staan in serie op ${k(U)} V. R_1 is ${k(R1)} Ω. De stroomsterkte is ${k(I)} A. Bereken R_2.`, beeld: {scene: 'schema', boom, U, weg: ['R2'], zI: true},
      samen: `${v} = ${k(som)} Ω, dus R_2 = ${k(som)} − ${k(R1)} = ${k(R2)} Ω.`, stappen: [
        getal('Hoe groot is de weerstand van de hele schakeling?', som, 'Ω', `Gebruik ${v} = U / I met de spanning van de batterij.`, {}, [[U * I, 'Je hebt vermenigvuldigd. Je moet delen.']]),
        getal('Hoe groot is R_2?', R2, 'Ω', `In serie geldt ${v} = R_1 + R_2. Haal R_1 eraf.`, {weg: []}, [[som + R1, 'Je hebt opgeteld. Je moet R_1 van het geheel afhalen.']])]};
    const s = [gelijk, getal('Hoe groot is de vervangingsweerstand?', som, 'Ω', 'Tel in een serieschakeling alle weerstanden op.', {zRv: true}, [[1 / (1 / R1 + 1 / R2 + (R3 ? 1 / R3 : 0)), 'Dat is de regel voor parallel. Dit is een serieschakeling.']]),
      getal('Hoe groot is de stroomsterkte?', I, 'A', `Deel de spanning van de batterij door de vervangingsweerstand.`, {zI: true}, [[U / R1, 'Je hebt alleen met R_1 gerekend. Gebruik de hele weerstand.'], [U / R2, 'Je hebt alleen met R_2 gerekend. Gebruik de hele weerstand.']]),
      getal('Hoe groot is de spanning over R_1?', I * R1, 'V', 'Gebruik U_1 = I · R_1.', {zT: true}, [[U, 'Dat is de spanning van de batterij. Die wordt verdeeld over de weerstanden.'], [I * R2, 'Dat is de spanning over R_2.']])];
    return {tag: 'serie', prompt: `${drie ? 'Drie' : 'Twee'} weerstanden staan in serie op ${k(U)} V: ${[R1, R2, R3].filter(Boolean).map(x => k(x) + ' Ω').join(', ').replace(/, ([^,]*)$/, ' en $1')}. Bereken de stroomsterkte en de spanning over R_1.`,
      beeld: {scene: 'schema', boom, U}, stappen: s, samen: `${v} = ${k(som)} Ω, I = ${k(U)} / ${k(som)} = ${k(I)} A en U_1 = ${k(I)} · ${k(R1)} = ${k(I * R1)} V.`};
  },
  parallel(nv, r) {
    let U, I1, I2, R1, R2; const ok = x => Math.abs(x - Math.round(x)) < 1e-9 && x >= 5;
    do { U = kies([6, 9, 12, 15, 18, 24], r); [I1, I2] = twee(Is, r); R1 = rond(U / I1, 6); R2 = rond(U / I2, 6); } while (!ok(R1) || !ok(R2));
    const boom = par(w(1, R1), w(2, R2)), It = rond(I1 + I2);
    const gelijk = keuze('Wat is in een parallelschakeling voor elke tak even groot?', 'de spanning', ['de stroomsterkte'], r, {hint: 'Elke tak zit rechtstreeks aan de twee kanten van de batterij.'});
    if (r() < .35) return {tag: 'parallel', prompt: `R_1 en R_2 staan parallel op ${k(U)} V. De batterij levert ${k(It)} A. Door R_1 loopt ${k(I1)} A. Bereken R_2.`, beeld: {scene: 'schema', boom, U, weg: ['R2', 'R1'], zI: true},
      samen: `I_2 = ${k(It)} − ${k(I1)} = ${k(I2)} A en R_2 = ${k(U)} / ${k(I2)} = ${k(R2)} Ω.`, stappen: [gelijk,
        getal('Hoe groot is de stroomsterkte door R_2?', I2, 'A', 'Haal de stroom door R_1 van de totale stroom af.', {}, [[It + I1, 'Je hebt opgeteld. De totale stroom is al de som van de takken.']]),
        getal('Hoe groot is R_2?', R2, 'Ω', 'Gebruik R_2 = U / I_2.', {weg: [], zT: true}, [[U / It, 'Je hebt de totale stroom gebruikt. Neem alleen de stroom door R_2.'], [U * I2, 'Je hebt vermenigvuldigd. Je moet delen.']])]};
    return {tag: 'parallel', prompt: `Een weerstand van ${k(R1)} Ω en een weerstand van ${k(R2)} Ω staan parallel op ${k(U)} V. Bereken de stroom die de batterij levert.`, beeld: {scene: 'schema', boom, U},
      samen: `I_1 = ${k(I1)} A, I_2 = ${k(I2)} A, samen ${k(It)} A.`, stappen: [gelijk,
        getal('Hoe groot is de stroomsterkte door R_1?', I1, 'A', 'Gebruik I_1 = U / R_1. Over R_1 staat de hele spanning van de batterij.', {}, [[U / (R1 + R2), 'Je hebt de weerstanden opgeteld. Dat mag alleen bij serie.'], [U / 2 / R1, 'Je hebt de spanning verdeeld. Bij parallel krijgt elke tak de hele spanning.']]),
        getal('Hoe groot is de stroomsterkte door R_2?', I2, 'A', 'Doe hetzelfde voor R_2.', {zT: true}, [[I1, 'Dat is de stroom door R_1.']]),
        getal('Hoe groot is de totale stroomsterkte?', It, 'A', 'Tel de stromen door de takken op.', {zI: true}, [[U / (R1 + R2), 'Je hebt de weerstanden opgeteld. Dat mag alleen bij serie.']])]};
  },
  vervang(nv, r) {
    const [R1, R2] = twee(Rs, r), U = kies([6, 9, 12, 24], r), v = RV(nv), R = 1 / (1 / R1 + 1 / R2);
    return {tag: 'parallel', prompt: `Een weerstand van ${k(R1)} Ω en een weerstand van ${k(R2)} Ω staan parallel op ${k(U)} V. Bereken de vervangingsweerstand en de totale stroomsterkte.`, groot: `1/${v} = 1/R_1 + 1/R_2`, beeld: {scene: 'schema', boom: par(w(1, R1), w(2, R2)), U},
      samen: `${v} = 1 / (1/${k(R1)} + 1/${k(R2)}) = ${k(R)} Ω en I = ${k(U)} / ${k(R)} = ${k(U / R)} A.`, stappen: [
        keuze('Wat weet je al over de vervangingsweerstand?', `kleiner dan ${k(Math.min(R1, R2))} Ω`, [`tussen ${k(Math.min(R1, R2))} Ω en ${k(Math.max(R1, R2))} Ω`, `groter dan ${k(Math.max(R1, R2))} Ω`], r, {hint: 'Een extra tak geeft de stroom een extra weg. De totale weerstand wordt dan kleiner dan die van elke tak.'}),
        getal('Hoe groot is de vervangingsweerstand?', R, 'Ω', `Reken 1/R_1 + 1/R_2 uit. Doe daarna 1 gedeeld door je antwoord.`, {zRv: true}, [[R1 + R2, 'Je hebt opgeteld. Dat is de regel voor serie.'], [1 / R, 'Je bent er bijna. Dit is 1/R. Doe nog 1 gedeeld door dit getal.'], [1 / (R1 + R2), 'Tel eerst 1/R_1 en 1/R_2 op, niet de weerstanden zelf.']]),
        getal('Hoe groot is de totale stroomsterkte?', U / R, 'A', 'Deel de spanning door de vervangingsweerstand.', {zI: true, zT: true}, [[U / R1, 'Dat is alleen de stroom door R_1.'], [U / R2, 'Dat is alleen de stroom door R_2.']])]};
  },
  gemengd(nv, r) {
    const v = RV(nv), [R2, R3] = kies([[20, 30], [30, 60], [40, 60], [20, 20], [15, 30], [60, 40], [30, 30], [40, 40], [10, 40], [24, 12]], r), R1 = kies([6, 8, 10, 12, 15, 20], r), U = kies([6, 9, 12, 18, 24], r);
    if (r() < .5) {
      const Rp = 1 / (1 / R2 + 1 / R3), Rt = R1 + Rp, I = U / Rt, Up = I * Rp;
      return {tag: 'gemengd', prompt: `R_1 = ${k(R1)} Ω staat in serie met een blokje. In dat blokje staan R_2 = ${k(R2)} Ω en R_3 = ${k(R3)} Ω parallel. De batterij geeft ${k(U)} V. Bereken de stroomsterkte door R_2.`, beeld: {scene: 'schema', boom: serie(w(1, R1), par(w(2, R2), w(3, R3))), U},
        samen: `Blokje ${k(Rp)} Ω, ${v} = ${k(Rt)} Ω, I = ${k(I)} A, U over het blokje = ${k(Up)} V, I_2 = ${k(Up / R2)} A.`, stappen: [
          getal('Vervang R_2 en R_3 door één weerstand. Hoe groot is die?', Rp, 'Ω', 'R_2 en R_3 staan parallel. Gebruik 1/R = 1/R_2 + 1/R_3.', {}, [[R2 + R3, 'Je hebt opgeteld. R_2 en R_3 staan parallel.'], [1 / Rp, 'Dit is 1/R. Doe nog 1 gedeeld door dit getal.']]),
          getal('Hoe groot is de vervangingsweerstand van alles?', Rt, 'Ω', 'R_1 staat in serie met het blokje. Tel ze op.', {zRv: true}, [[1 / (1 / R1 + 1 / Rp), 'R_1 en het blokje staan in serie. Je mag optellen.']]),
          getal('Hoe groot is de stroom die de batterij levert?', I, 'A', 'Deel de spanning van de batterij door de vervangingsweerstand.', {zI: true}, [[U / R1, 'Je hebt alleen R_1 gebruikt. Neem de hele weerstand.']]),
          getal('Hoe groot is de spanning over het blokje?', Up, 'V', 'Vermenigvuldig de stroom met de weerstand van het blokje. Of trek U_1 af van de spanning van de batterij.', {}, [[U, 'Dat is de spanning van de batterij. Een deel daarvan staat over R_1.'], [I * R1, 'Dat is de spanning over R_1.']]),
          getal('Hoe groot is de stroomsterkte door R_2?', Up / R2, 'A', 'Deel de spanning over het blokje door R_2.', {zT: true}, [[U / R2, 'Je hebt de spanning van de batterij gebruikt. Over R_2 staat minder.'], [Up / R3, 'Dat is de stroom door R_3.'], [I, 'Dat is de totale stroom. Die splitst zich in het blokje.']])]};
    }
    const Rs2 = R1 + R2, Ia = U / Rs2, Ib = U / R3, I = Ia + Ib;
    return {tag: 'gemengd', prompt: `In de ene tak staan R_1 = ${k(R1)} Ω en R_2 = ${k(R2)} Ω in serie. In de andere tak staat R_3 = ${k(R3)} Ω. De batterij geeft ${k(U)} V. Bereken de vervangingsweerstand.`, beeld: {scene: 'schema', boom: par(serie(w(1, R1), w(2, R2)), w(3, R3)), U},
      samen: `Bovenste tak ${k(Rs2)} Ω met ${k(Ia)} A, onderste tak ${k(Ib)} A, samen ${k(I)} A. ${v} = ${k(U)} / ${k(I)} = ${k(U / I)} Ω.`, stappen: [
        getal('Hoe groot is de weerstand van de tak met R_1 en R_2?', Rs2, 'Ω', 'In die tak staan ze achter elkaar. Tel ze op.', {}, [[1 / (1 / R1 + 1 / R2), 'Dat is de regel voor parallel. R_1 en R_2 staan in serie.']]),
        getal('Hoe groot is de stroomsterkte door die tak?', Ia, 'A', 'Over elke tak staat de hele spanning van de batterij.', {}, [[U / R1, 'Je hebt alleen R_1 gebruikt.'], [U / 2 / Rs2, 'Je hebt de spanning verdeeld. Elke tak krijgt de hele spanning.']]),
        getal('Hoe groot is de stroomsterkte door R_3?', Ib, 'A', 'Gebruik I_3 = U / R_3.', {zT: true}),
        getal('Hoe groot is de totale stroomsterkte?', I, 'A', 'Tel de stromen door de twee takken op.', {zI: true}),
        getal('Hoe groot is de vervangingsweerstand?', U / I, 'Ω', 'Deel de spanning van de batterij door de totale stroom.', {zRv: true}, [[Rs2 + R3, 'Je hebt opgeteld. De twee takken staan parallel.']])]};
  },
  draad(nv, r) {
    const hv = nv === 'hv', stof = kies(['koper', 'aluminium', 'ijzer', 'nikkel', ...(hv ? [] : ['constantaan'])], r), rho = STOFFEN[stof], l = kies([2, 5, 8, 10, 12, 15, 20, 25, 40, 50], r), A = kies([.2, .25, .5, .75, 1, 1.5, 2.5], r), R = Rdraad(rho, l, A);
    const b = {scene: 'draad', stof, l, A}, rt = `ρ = ${rhoTekst(stof, nv)}`, fF = 'R = ρ · l / A', rw = hv ? rho * 1e-6 : rho, Aw = hv ? A * 1e-6 : A;
    const mm = hv ? [getal('Hoe groot is de doorsnede in m²?', Aw, 'm²', '1 mm² is 1·10⁻⁶ m².', {}, [[A * 1e-3, 'Een mm² is geen duizendste m². Het is een miljoenste m².']])] : [];
    if (r() < .35) return {tag: 'draad', prompt: `Een draad van ${stof} heeft een weerstand van ${k(R)} Ω en een doorsnede van ${k(A)} mm². Bereken de lengte. ${rt}.`, groot: fF, beeld: {...b, weg: ['l']}, samen: `l = R · A / ρ = ${k(l)} m.`, stappen: [
      keuze('Welke vorm van de formule gebruik je?', 'l = R · A / ρ', ['l = ρ · A / R', 'l = R · ρ / A'], r, {hint: 'Vermenigvuldig links en rechts met A. Deel daarna door ρ.'}), ...mm,
      getal('Hoe lang is de draad?', l, 'm', 'Vul R, A en ρ in.', {weg: []}, [[R / rho / A, 'Je hebt door de doorsnede gedeeld. Je moet ermee vermenigvuldigen.']])]};
    if (vanaf(nv, 'gt') && r() < .4) {
      const d = kies([.4, .5, .6, .8, 1, 1.2, 2], r), Ad = Math.PI * d * d / 4, Rd = Rdraad(rho, l, Ad);
      return {tag: 'draad', prompt: `Een draad van ${stof} is ${k(l)} m lang en heeft een diameter van ${k(d)} mm. Bereken de weerstand. ${rt}.`, groot: fF, beeld: {scene: 'draad', stof, l, A: Ad, weg: ['A', 'R']}, samen: `A = π · r² = ${k(Ad)} mm² en R = ${k(Rd)} Ω.`, stappen: [
        getal('Hoe groot is de doorsnede in mm²?', Ad, 'mm²', 'Een draad is rond: A = π · r². De straal r is de helft van de diameter.', {weg: ['R']}, [[Math.PI * d * d, 'Je hebt de diameter gebruikt. Neem de helft.'], [Math.PI * d, 'Dit is de omtrek. Gebruik π · r².']]),
        getal('Hoe groot is de weerstand?', Rd, 'Ω', hv ? 'Reken A om naar m²: 1 mm² is 1·10⁻⁶ m². Vul daarna de formule in.' : 'Vul ρ, l en A in.', {weg: []}, [[rho * Ad / l, 'Je hebt lengte en doorsnede verwisseld.'], [Rd * 1e-6, 'Reken de doorsnede om naar m².']])]};
    }
    return {tag: 'draad', prompt: `Een draad van ${stof} is ${k(l)} m lang en heeft een doorsnede van ${k(A)} mm². Bereken de weerstand. ${rt}.`, groot: fF, beeld: {...b, weg: ['R']}, samen: `R = ρ · l / A = ${k(R)} Ω.`, stappen: [
      keuze('Wat gebeurt er met de weerstand als de draad twee keer zo lang is?', 'twee keer zo groot', ['twee keer zo klein', 'blijft gelijk'], r, {hint: 'De lading moet door twee keer zoveel metaal.'}), ...mm,
      getal('Hoe groot is de weerstand van de draad?', R, 'Ω', 'Vermenigvuldig ρ met de lengte. Deel daarna door de doorsnede.', {weg: []}, [[rho * A / l, 'Je hebt lengte en doorsnede verwisseld.'], [rho * l * A, 'Je hebt met de doorsnede vermenigvuldigd. Je moet delen.']])]};
  },
  lading(nv, r) {
    if (nv === 'hv') {
      const I = kies([.02, .05, .15, .25, .5, 1.2, 2], r), min = kies([2, 5, 10, 15, 30, 45], r), t = min * 60, Q = I * t, b = {scene: 'batterij', C: Q / 3.6, I};
      if (r() < .4) return {tag: 'lading', prompt: `Een accu levert ${k(Q)} C lading in ${min} minuten. Bereken de stroomsterkte.`, groot: 'Q = I · t', beeld: {...b, eenheid: 'C', weg: ['I']}, samen: `I = Q / t = ${k(Q)} / ${k(t)} = ${k(I)} A.`, stappen: [getal('Hoeveel seconden is dat?', t, 's', 'Eén minuut is 60 seconden.', {}), getal('Hoe groot is de stroomsterkte?', I, 'A', 'Deel de lading door de tijd in seconden.', {weg: []}, [[Q / min, 'Je hebt met minuten gerekend. Gebruik seconden.'], [Q * t, 'Je hebt vermenigvuldigd. Je moet delen.']])]};
      return {tag: 'lading', prompt: `Een accu levert ${min} minuten lang een stroom van ${k(I)} A. Bereken hoeveel lading er is verplaatst.`, groot: 'Q = I · t', beeld: {...b, eenheid: 'C', weg: ['C']}, samen: `Q = I · t = ${k(I)} · ${k(t)} = ${k(Q)} C.`, stappen: [getal('Hoeveel seconden is dat?', t, 's', 'Eén minuut is 60 seconden.', {}), getal('Hoeveel lading is er verplaatst?', Q, 'C', 'Vermenigvuldig de stroomsterkte met de tijd in seconden.', {weg: []}, [[I * min, 'Je hebt met minuten gerekend. Gebruik seconden.'], [I / t, 'Je hebt gedeeld. Je moet vermenigvuldigen.']])]};
    }
    const mA = kies([20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500], r), t = kies([2, 4, 5, 8, 10, 12, 20, 25], r), C = mA * t, inA = r() < .4;
    const b = {scene: 'batterij', C, I: mA / 1000}, st = `${inA ? k(mA / 1000) + ' A' : mA + ' mA'}`, om = inA ? [getal('Hoeveel mA is dat?', mA, 'mA', '1 A is 1000 mA.', {}, [[mA / 1e6, 'Je hebt gedeeld. Van A naar mA moet je vermenigvuldigen.']])] : [];
    if (r() < .35) return {tag: 'capaciteit', prompt: `Een batterij levert ${t} uur lang een stroom van ${st}. Dan is hij leeg. Bereken de capaciteit in mAh.`, groot: 'C = I · t', beeld: {...b, weg: ['C']}, samen: `C = ${mA} · ${t} = ${k(C)} mAh.`, stappen: [...om, getal('Hoe groot is de capaciteit?', C, 'mAh', 'Vermenigvuldig de stroomsterkte in mA met de tijd in uur.', {weg: []}, [[mA / t, 'Je hebt gedeeld. Je moet vermenigvuldigen.'], [C / 1000, 'Dit is in Ah. Vul het antwoord in mAh in.']])]};
    return {tag: 'capaciteit', prompt: `Een batterij heeft een capaciteit van ${k(C)} mAh. Een lamp gebruikt ${st}. Hoeveel uur kan de lamp branden?`, groot: 'C = I · t', beeld: {...b, weg: ['t']}, samen: `t = C / I = ${k(C)} / ${mA} = ${k(t)} uur.`, stappen: [...om,
      keuze('Welke vorm van de formule gebruik je?', 't = C / I', ['t = I / C', 't = C · I'], r, {hint: 'Denk aan geld: bedrag gedeeld door wat je per uur uitgeeft.'}),
      getal('Hoeveel uur kan de lamp branden?', t, 'uur', 'Deel de capaciteit in mAh door de stroomsterkte in mA.', {weg: []}, [[C * mA, 'Je hebt vermenigvuldigd. Je moet delen.'], [t * 1000, 'Reken allebei in mA.'], [t / 1000, 'Reken allebei in mA.']])]};
  },
  condensator(nv, r) {
    const uF = kies([10, 22, 47, 100, 220, 470, 1000], r), U = kies([3, 5, 6, 9, 12, 24, 48], r), C = uF * 1e-6, Q = C * U, E = .5 * C * U * U, b = {scene: 'condensator', C: uF, U};
    const far = getal('Hoe groot is de capaciteit in F?', C, 'F', '1 μF is 1·10⁻⁶ F.', {}, [[uF * 1e-3, 'Een μF is een miljoenste F, geen duizendste.']]);
    if (r() < .5) return {tag: 'condensator', prompt: `Een condensator van ${uF} μF is opgeladen tot ${k(U)} V. Bereken hoeveel lading erop zit.`, groot: 'C = Q / U', beeld: {...b, weg: ['Q', 'E']}, samen: `Q = C · U = ${k(Q)} C.`, stappen: [far, getal('Hoeveel lading zit erop?', Q, 'C', 'Schrijf de formule om: Q = C · U.', {weg: ['E']}, [[C / U, 'Je hebt gedeeld. Je moet vermenigvuldigen.'], [Q * 1e6, 'Reken met de capaciteit in F, niet in μF.']])]};
    return {tag: 'condensator', prompt: `Een condensator van ${uF} μF is opgeladen tot ${k(U)} V. Bereken hoeveel energie erin zit.`, groot: 'E = ½ · C · U²', beeld: {...b, weg: ['E', 'Q']}, samen: `E = ½ · C · U² = ${k(E)} J.`, stappen: [far, getal('Hoeveel energie zit erin?', E, 'J', 'Kwadrateer alleen de spanning.', {weg: ['Q']}, [[C * U * U, 'Je bent de ½ vergeten.'], [.5 * C * U, 'Je bent het kwadraat vergeten.'], [E * 1e6, 'Reken met de capaciteit in F, niet in μF.']])]};
  }
};
export function maakVraag(level, nv, r = Math.random) {
  const Q = G[level](nv, r);
  return nv === 'bb' ? JSON.parse(schrijf(JSON.stringify(Q), nv)) : Q;
}
