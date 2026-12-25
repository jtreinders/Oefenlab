/* =====================================================================
   Chemisch evenwicht – rekenmodel (zonder tekenen, ook te testen met Node)

   Drie evenwichten om mee te spelen (Vrij proberen, Uitleg, Oefenen niveau 4):
     no2    2 NO₂(g) ⇌ N₂O₄(g)                gas, ΔH = −57,2 kJ, bruin ⇌ kleurloos
     hi     H₂(g) + I₂(g) ⇌ 2 HI(g)            gas, ΔH = −9,5 kJ, evenveel gasdeeltjes links en rechts
     fescn  Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)  oplossing, bloedrood; K is een modelwaarde

   Eén getekend deeltje is een vaste hoeveelheid stof (EENHEID). Concentraties en Q komen uit
   de getelde deeltjes en het volume; K uit de temperatuur (van 't Hoff). Heen- en terugreactie
   gebeuren als losse, toevallige gebeurtenissen met de wet van massawerking als kans.
   ===================================================================== */

import {getalGoed, leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
export const R = 8.314;            // J mol⁻¹ K⁻¹
export const RL = 0.08314;         // L bar mol⁻¹ K⁻¹ (voor Kc = Kp · RT bij Δn = −1)
export const EA = 50e3;            // gekozen activeringsenergie (J/mol) voor het tempo; alleen het tempo hangt ervan af
export const MAX_DEELTJES = 64;

/* soort: g = gas, aq = opgelost, s = vast, l = vloeistof */
export const STOFFEN = {
  no2: {f: 'NO₂', naam: 'stikstofdioxide', kleur: '#8a4b0f', streep: ''},
  n2o4: {f: 'N₂O₄', naam: 'distikstoftetraoxide', kleur: '#1f5fae', streep: '7 4'},
  h2: {f: 'H₂', naam: 'waterstof', kleur: '#5b6558', streep: '7 4'},
  i2: {f: 'I₂', naam: 'jood', kleur: '#6b2fa6', streep: ''},
  hi: {f: 'HI', naam: 'waterstofjodide', kleur: '#b45309', streep: '2 3'},
  fe3: {f: 'Fe³⁺', naam: 'ijzer(III)-ion', kleur: '#8a4b0f', streep: '7 4'},
  scn: {f: 'SCN⁻', naam: 'thiocyanaat-ion', kleur: '#5b6558', streep: '2 3'},
  fescn: {f: 'FeSCN²⁺', naam: 'ijzer(III)thiocyanaat-ion', kleur: '#b3261e', streep: ''},
};

export const REACTIES = {
  no2: {
    id: 'no2', naam: 'Stikstofdioxide (gas)', vgl: '2 NO₂(g) ⇌ N₂O₄(g)',
    links: [['no2', 2]], rechts: [['n2o4', 1]], fase: 'gas',
    dH: -57.2e3, Tref: 298.15, Kpref: 6.75, kcUitKp: true,    // Kp in bar⁻¹ (NBS-tabellen), Kc = Kp·RT
    eenheid: 0.01, volumes: [1.0, 0.75, 0.5], V0: 1.0,
    T: {min: 0, max: 100, start: 50, stap: 5},                 // °C
    kf: 0.3,                                                   // L mol⁻¹ s⁻¹ bij Tref (modelkeuze voor het tempo)
    start: {no2: 30, n2o4: 0}, toevoegen: ['no2', 'n2o4'], weghalen: ['no2'],
    kleurStof: 'no2', kleurRGB: [139, 69, 19], kleurMax: 0.25,
    kleurTekst: 'NO₂ is bruin, N₂O₄ is kleurloos. Hoe bruiner het mengsel, hoe meer NO₂.',
    dETekst: 'ΔE = −57 kJ per mol N₂O₄',
  },
  hi: {
    id: 'hi', naam: 'Waterstofjodide (gas)', vgl: 'H₂(g) + I₂(g) ⇌ 2 HI(g)',
    links: [['h2', 1], ['i2', 1]], rechts: [['hi', 2]], fase: 'gas',
    dH: -9.5e3, Tref: 698.15, Kref: 54,
    eenheid: 0.01, volumes: [1.0, 0.75, 0.5], V0: 1.0,
    T: {min: 350, max: 500, start: 425, stap: 25},
    kf: 2.0,
    start: {h2: 20, i2: 20, hi: 0}, toevoegen: ['h2', 'i2', 'hi'], weghalen: [],
    kleurStof: 'i2', kleurRGB: [107, 47, 166], kleurMax: 0.2,
    kleurTekst: 'Joodgas is paars. H₂ en HI zijn kleurloos.',
    dETekst: 'ΔE = −9,5 kJ per 2 mol HI',
  },
  fescn: {
    id: 'fescn', naam: 'IJzer(III) en thiocyanaat (oplossing)', vgl: 'Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)',
    links: [['fe3', 1], ['scn', 1]], rechts: [['fescn', 1]], fase: 'oplossing',
    dH: 0, Tref: 298.15, Kref: 300,                            // modelwaarde; zie Voor de docent
    eenheid: 1e-4, volumes: [0.10, 0.15, 0.20], V0: 0.10,
    T: null,
    kf: 60,
    start: {fe3: 15, scn: 15, fescn: 0}, toevoegen: ['fe3', 'scn'], weghalen: [], water: true,
    kleurStof: 'fescn', kleurRGB: [179, 38, 30], kleurMax: 0.012,
    kleurTekst: 'FeSCN²⁺ is bloedrood. Fe³⁺ is lichtgeel en SCN⁻ kleurloos.',
  },
};

export const stoffenVan = r => [...r.links, ...r.rechts].map(([s]) => s);
export const kelvin = c => c + 273.15;

/* K bij temperatuur T (kelvin), via van 't Hoff */
export function K(r, T = r.Tref) {
  const f = Math.exp(-r.dH / R * (1 / T - 1 / r.Tref));
  if (r.kcUitKp) return r.Kpref * f * RL * T;
  return r.Kref * f;
}
/* tempo: Arrhenius met een gekozen Ea; een katalysator maakt heen én terug even veel sneller */
export function kHeen(r, T = r.Tref, kat = false) {
  return r.kf * Math.exp(-EA / R * (1 / T - 1 / r.Tref)) * (kat ? 4 : 1);
}

export const conc = (r, n, V) => n * r.eenheid / V;
const product = (r, kant, aantallen, V) => kant.reduce((p, [s, nu]) => p * conc(r, aantallen[s], V) ** nu, 1);
/* concentratiebreuk Q (rechts boven, links onder) */
export function Q(r, aantallen, V) {
  const onder = product(r, r.links, aantallen, V);
  const boven = product(r, r.rechts, aantallen, V);
  if (onder === 0) return boven === 0 ? NaN : Infinity;
  return boven / onder;
}

/* Reactiesnelheden in mol L⁻¹ s⁻¹ (wet van massawerking, zonder toeval) */
export function snelheden(r, aantallen, V, T, kat) {
  const kf = kHeen(r, T, kat), kr = kf / K(r, T);
  return {heen: kf * product(r, r.links, aantallen, V), terug: kr * product(r, r.rechts, aantallen, V)};
}

/* Kansen per seconde op één heen- of terugreactie (aantal gebeurtenissen per seconde).
   Voor 2 A gebruiken we n(n−1): een deeltje botst niet met zichzelf. */
function snelheidDeel(r, kant, aantallen, V) {
  let p = 1;
  for (const [s, nu] of kant) {
    const n = aantallen[s];
    if (nu === 1) p *= conc(r, n, V);
    else p *= (n * (n - 1)) * (r.eenheid / V) ** 2;
  }
  return p;
}
export function kansen(r, aantallen, V, T, kat) {
  const kf = kHeen(r, T, kat), kr = kf / K(r, T);
  const omzet = V / r.eenheid;
  return {heen: kf * snelheidDeel(r, r.links, aantallen, V) * omzet, terug: kr * snelheidDeel(r, r.rechts, aantallen, V) * omzet};
}

/* Eén tijdstap: hoeveel heen- en terugreacties gebeuren er? (Poisson, met een begrensde stap) */
export function poisson(l, rng = Math.random) {
  if (l <= 0) return 0;
  if (l > 30) return Math.max(0, Math.round(l + Math.sqrt(l) * gauss(rng)));
  const L = Math.exp(-l); let k = 0, p = 1;
  do { k++; p *= rng(); } while (p > L);
  return k - 1;
}
function gauss(rng) { return Math.sqrt(-2 * Math.log(rng() || 1e-12)) * Math.cos(2 * Math.PI * rng()); }

export const kanHeen = (r, a) => r.links.every(([s, nu]) => a[s] >= nu);
export const kanTerug = (r, a) => r.rechts.every(([s, nu]) => a[s] >= nu);
export function heen(r, a) { for (const [s, nu] of r.links) a[s] -= nu; for (const [s, nu] of r.rechts) a[s] += nu; }
export function terug(r, a) { for (const [s, nu] of r.rechts) a[s] -= nu; for (const [s, nu] of r.links) a[s] += nu; }

/* Simulatie zonder beeld (voor tests en om een evenwicht vooraf in te stellen) */
export class Sim {
  constructor(id, opt = {}, rng = Math.random) {
    this.r = REACTIES[id]; this.rng = rng;
    this.a = {...this.r.start, ...(opt.start || {})};
    this.V = opt.V ?? this.r.V0; this.T = opt.T ?? (this.r.T ? kelvin(this.r.T.start) : this.r.Tref); this.kat = !!opt.kat;
    this.t = 0; this.log = [];
  }
  get K() { return K(this.r, this.T); }
  get Q() { return Q(this.r, this.a, this.V); }
  stap(dt) {
    const k = kansen(this.r, this.a, this.V, this.T, this.kat);
    let nh = poisson(k.heen * dt, this.rng), nt = poisson(k.terug * dt, this.rng);
    let h = 0, t = 0;
    // wissel heen en terug af, zodat geen van beide meer deeltjes gebruikt dan er zijn
    while (nh > 0 || nt > 0) {
      if (nh > 0) { if (kanHeen(this.r, this.a)) { heen(this.r, this.a); h++; } nh--; }
      if (nt > 0) { if (kanTerug(this.r, this.a)) { terug(this.r, this.a); t++; } nt--; }
    }
    this.t += dt; return {heen: h, terug: t};
  }
}

/* Evenwichtsligging (zonder toeval): zoek ξ zodat Q = K. Werkt met kommagetallen voor de aantallen. */
export function evenwicht(r, aantallen, V, T) {
  const KK = K(r, T);
  const minLinks = Math.min(...r.links.map(([s, nu]) => aantallen[s] / nu));
  const minRechts = Math.min(...r.rechts.map(([s, nu]) => aantallen[s] / nu));
  const na = x => { const b = {...aantallen}; for (const [s, nu] of r.links) b[s] -= nu * x; for (const [s, nu] of r.rechts) b[s] += nu * x; return b; };
  let lo = -minRechts, hi = minLinks;
  const f = x => Math.log(Q(r, na(x), V)) - Math.log(KK);
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, v = f(m); if (!Number.isFinite(v)) { if (v > 0) hi = m; else lo = m; continue; } if (v > 0) hi = m; else lo = m; }
  return na((lo + hi) / 2);
}

/* Richting na een verstoring: 'rechts', 'links' of 'geen' (theorie: Q vergeleken met K) */
export function richting(QQ, KK, tol = 1e-9) {
  if (!Number.isFinite(QQ)) return QQ === Infinity ? 'links' : 'rechts';
  const v = Math.log(QQ / KK);
  return Math.abs(v) < tol ? 'geen' : v < 0 ? 'rechts' : 'links';
}

/* =====================================================================
   Getallen: Nederlandse notatie en invoer
   ===================================================================== */
const SUP = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+'};
const NAAR_SUP = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'};
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = s => leesGedeeld(s);
export function fmt(x, sig = 3) {
  if (!Number.isFinite(x)) return x === Infinity ? '∞' : '–';
  if (x === 0) return '0';
  const a = Math.abs(x), e = Math.floor(Math.log10(a));
  if (e < -3 || e >= 5) {
    let m = x / 10 ** e; let mm = Number(m.toPrecision(sig)); let ee = e;
    if (Math.abs(mm) >= 10) { mm /= 10; ee++; }
    return `${String(mm).replace('.', ',').replace('-', '−')} × 10${String(ee).split('').map(c => NAAR_SUP[c]).join('')}`;
  }
  return String(Number(x.toPrecision(sig))).replace('.', ',').replace('-', '−');
}
// isGoed: een vaste marge, voor het herkennen van een denkfout. 0 is nooit goed bij een antwoord dat niet 0 is.
export const isGoed = (in_, juist, marge = 0.02) => Number.isFinite(in_) && (juist === 0 ? Math.abs(in_) <= 1e-9 : in_ !== 0 && Math.abs(in_ - juist) <= Math.abs(juist) * marge);
// antwoordGoed: het nakijken van de leerling. Goed afgerond (minstens twee cijfers) is ook goed.
export const antwoordGoed = (in_, juist, marge = 0.02) => getalGoed({antwoord: juist, tol: marge}, in_);

/* =====================================================================
   Evenwichtsvoorwaarde opstellen
   ===================================================================== */
/* soorten: ['NH₃','aq',2] = formule, fase, coëfficiënt */
export const DATABANK = [
  {id: 'nh3', links: [['N₂', 'g', 1], ['H₂', 'g', 3]], rechts: [['NH₃', 'g', 2]], dE: -92},
  {id: 'so3', links: [['SO₂', 'g', 2], ['O₂', 'g', 1]], rechts: [['SO₃', 'g', 2]], dE: -198},
  {id: 'hi', links: [['H₂', 'g', 1], ['I₂', 'g', 1]], rechts: [['HI', 'g', 2]], dE: -9.5},
  {id: 'no2', links: [['NO₂', 'g', 2]], rechts: [['N₂O₄', 'g', 1]], dE: -57},
  {id: 'meoh', links: [['CO', 'g', 1], ['H₂', 'g', 2]], rechts: [['CH₃OH', 'g', 1]], dE: -92},
  {id: 'pcl5', links: [['PCl₅', 'g', 1]], rechts: [['PCl₃', 'g', 1], ['Cl₂', 'g', 1]], dE: 88},
  {id: 'no', links: [['NO', 'g', 2], ['O₂', 'g', 1]], rechts: [['NO₂', 'g', 2]], dE: -114},
  {id: 'wgs', links: [['CO', 'g', 1], ['H₂O', 'g', 1]], rechts: [['CO₂', 'g', 1], ['H₂', 'g', 1]], dE: -41},
  {id: 'etoh', links: [['C₂H₄', 'g', 1], ['H₂O', 'g', 1]], rechts: [['C₂H₅OH', 'g', 1]], dE: -46},
  {id: 'hac', links: [['CH₃COOH', 'aq', 1], ['H₂O', 'l', 1]], rechts: [['CH₃COO⁻', 'aq', 1], ['H₃O⁺', 'aq', 1]]},
  {id: 'nh3aq', links: [['NH₃', 'aq', 1], ['H₂O', 'l', 1]], rechts: [['NH₄⁺', 'aq', 1], ['OH⁻', 'aq', 1]]},
  {id: 'fescn', links: [['Fe³⁺', 'aq', 1], ['SCN⁻', 'aq', 1]], rechts: [['FeSCN²⁺', 'aq', 1]]},
  {id: 'caco3', links: [['CaCO₃', 's', 1]], rechts: [['CaO', 's', 1], ['CO₂', 'g', 1]], dE: 178},
  {id: 'agcl', links: [['AgCl', 's', 1]], rechts: [['Ag⁺', 'aq', 1], ['Cl⁻', 'aq', 1]]},
  {id: 'cro4', links: [['CrO₄²⁻', 'aq', 2], ['H₃O⁺', 'aq', 2]], rechts: [['Cr₂O₇²⁻', 'aq', 1], ['H₂O', 'l', 3]]},
  {id: 'cunh3', links: [['Cu²⁺', 'aq', 1], ['NH₃', 'aq', 4]], rechts: [['Cu(NH₃)₄²⁺', 'aq', 1]]},
  {id: 'c', links: [['C', 's', 1], ['CO₂', 'g', 1]], rechts: [['CO', 'g', 2]], dE: 172},
];
export const telt = ([, fase]) => fase === 'g' || fase === 'aq';
export const vglTekst = rx => {
  const kant = k => k.map(([f, fase, c]) => `${c > 1 ? c + ' ' : ''}${f}(${fase})`).join(' + ');
  return `${kant(rx.links)} ⇌ ${kant(rx.rechts)}`;
};
/* Een uitdrukking: {boven:[[f,macht]], onder:[[f,macht]]} */
const factor = ([f, , c], metMacht = true) => [f, metMacht ? c : 1];
export function voorwaarde(rx) {
  return {boven: rx.rechts.filter(telt).map(s => factor(s)), onder: rx.links.filter(telt).map(s => factor(s))};
}
const sleutel = u => JSON.stringify([u.boven, u.onder, u.maal || 0, u.som || 0]);
/* Afleiders met echte denkfouten */
export function afleiders(rx) {
  const goed = voorwaarde(rx), uit = [];
  uit.push({u: {boven: goed.onder, onder: goed.boven}, fout: 'Boven en onder zijn omgedraaid. Rechts van de pijl (de producten) komt boven de streep.'});
  if (rx.links.concat(rx.rechts).some(s => s[2] > 1)) {
    uit.push({u: {...goed, maal: 1}, fout: 'De coëfficiënt wordt een macht, geen getal ervoor.'});
    uit.push({u: {boven: rx.rechts.filter(telt).map(s => factor(s, false)), onder: rx.links.filter(telt).map(s => factor(s, false))}, fout: 'Je bent de machten vergeten. De coëfficiënt wordt de macht.'});
  }
  if (rx.links.concat(rx.rechts).some(s => !telt(s))) {
    uit.push({u: {boven: rx.rechts.map(s => factor(s)), onder: rx.links.map(s => factor(s))}, fout: 'Vaste stoffen en water (als vloeistof) komen niet in de evenwichtsvoorwaarde.'});
  }
  if (goed.onder.length > 1 || goed.boven.length > 1) uit.push({u: {...goed, som: 1}, fout: 'Concentraties worden met elkaar vermenigvuldigd, niet opgeteld.'});
  const gezien = new Set([sleutel(goed)]);
  return uit.filter(a => { const k = sleutel(a.u); if (gezien.has(k)) return false; gezien.add(k); return true; });
}
/* tekst zonder opmaak (voor schermlezers en de resultatenlijst) */
export function uitdrukkingTekst(u) {
  const term = ([f, m]) => `${u.maal && m > 1 ? m + '·' : ''}[${f}]${!u.maal && m > 1 ? (m === 2 ? '²' : m === 3 ? '³' : m === 4 ? '⁴' : '^' + m) : ''}`;
  const deel = d => d.length ? d.map(term).join(u.som ? ' + ' : ' · ') : '1';
  if (!u.onder.length) return `K = ${deel(u.boven)}`;
  return `K = ${deel(u.boven)} / ${u.onder.length > 1 ? '(' + deel(u.onder) + ')' : deel(u.onder)}`;
}
export function rekenK(u, c) { // c: formule → concentratie
  const deel = d => d.reduce((p, [f, m]) => u.som ? p + c[f] : p * c[f] ** m, u.som ? 0 : 1);
  return deel(u.boven) / (u.onder.length ? deel(u.onder) : 1);
}

/* =====================================================================
   Vraaggeneratoren voor Oefenen. Elke generator geeft een object met de vraag en het antwoord.
   rng mag vast staan (tests).
   ===================================================================== */
const kies = (a, rng) => a[Math.floor(rng() * a.length)];
const schud = (a, rng) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rondaf = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

/* 1. Dynamisch evenwicht: juist of onjuist */
export const UITSPRAKEN = [
  ['In een evenwicht staan de deeltjes stil: er gebeurt niets meer.', false, 'De heen- en terugreactie gaan allebei door. Ze zijn even snel, dus de hoeveelheden veranderen niet. Dat heet een dynamisch evenwicht.'],
  ['In een evenwicht zijn de heenreactie en de terugreactie even snel.', true, 'Daarom veranderen de concentraties niet meer.'],
  ['In een evenwicht zijn de concentraties van alle stoffen gelijk.', false, 'De concentraties blijven constant, maar ze hoeven niet gelijk te zijn.'],
  ['In een evenwicht veranderen de concentraties niet meer.', true, 'Er reageert evenveel heen als terug.'],
  ['Een evenwicht kan zich alleen instellen in een gesloten systeem.', true, 'In een open systeem kan een stof (bijvoorbeeld een gas) ontsnappen. Dan loopt de reactie af.'],
  ['Je komt bij hetzelfde evenwicht uit, of je nu van links of van rechts begint (zelfde temperatuur, zelfde atomen).', true, 'De evenwichtsvoorwaarde geldt voor elk evenwicht bij die temperatuur.'],
  ['Een katalysator verschuift het evenwicht naar rechts.', false, 'Een katalysator maakt de heen- en terugreactie even veel sneller. Het evenwicht stelt zich sneller in, maar de ligging verandert niet.'],
  ['De waarde van K hangt alleen af van de temperatuur.', true, 'Concentratie, druk en volume veranderen Q, maar niet K.'],
  ['Als je meer van een beginstof toevoegt, wordt K groter.', false, 'K blijft gelijk. Q wordt kleiner dan K, en het evenwicht verschuift naar rechts tot Q weer gelijk is aan K.'],
  ['Een grote K betekent dat het evenwicht ver naar rechts ligt.', true, 'Bij evenwicht is er dan veel meer product dan beginstof.'],
  ['Een grote K betekent dat het evenwicht zich snel instelt.', false, 'K zegt iets over de ligging, niet over de snelheid.'],
  ['Bij een aflopende reactie is na afloop minstens één beginstof op.', true, 'Een aflopende reactie gaat maar één kant op.'],
  ['Na een verstoring komt het evenwicht precies terug bij dezelfde concentraties als ervoor.', false, 'Er stelt zich een nieuw evenwicht in, met andere concentraties. Alleen Q = K geldt weer.'],
  ['Bij een exotherme heenreactie verschuift het evenwicht naar links als je verwarmt.', true, 'Verwarmen bevoordeelt de endotherme kant. Bij een exotherme heenreactie is dat de terugreactie.'],
  ['Alle reacties zijn omkeerbaar.', false, 'Sommige reacties zijn niet omkeerbaar, zoals het bakken van een cake of de volledige verbranding van suiker.'],
  ['Een omkeerbare reactie kan onder bepaalde omstandigheden toch aflopend zijn.', true, 'Als de terugreactie (vrijwel) niet plaatsvindt, gedraagt de reactie zich als een aflopende reactie.'],
  ['De insteltijd is de tijd die nodig is om een evenwicht te bereiken.', true, 'Een katalysator of een hogere temperatuur maakt de insteltijd korter.'],
  ['Een katalysator maakt de insteltijd korter.', true, 'Heen- en terugreactie gaan allebei sneller. Het evenwicht is sneller bereikt, maar ligt op dezelfde plek.'],
  ['Als K veel groter is dan 1, ligt het evenwicht links.', false, 'Bij K ≫ 1 is er bij evenwicht veel meer product dan beginstof. Het evenwicht ligt dan rechts.'],
  ['Je kunt een evenwicht aflopend maken door een reactieproduct steeds weg te halen.', true, 'De terugreactie kan dan niet meer plaatsvinden, dus de reactie loopt af naar rechts.'],
  ['Extra vaste stof toevoegen verschuift een evenwicht.', false, 'Een vaste stof staat niet in de concentratiebreuk (de concentratie telt als 1). Q verandert dus niet.'],
  ['Neon toevoegen bij gelijkblijvend volume verschuift een gasevenwicht.', false, 'Neon reageert niet mee en de concentraties van de andere gassen blijven gelijk. Q verandert niet.'],
  ['Bij volumevergroting verschuift een gasevenwicht naar de kant met de meeste gasdeeltjes.', true, 'Alle concentraties worden kleiner. De kant met de meeste deeltjes heeft daar het meeste last van in Q.'],
  ['Na een verandering van de concentratie stelt zich een nieuw evenwicht in met dezelfde K.', true, 'Alleen de temperatuur verandert K.'],
];

/* Ligging van het evenwicht uit de waarde van K */
export function genLigging(rng = Math.random) {
  const rx = kies(DATABANK.filter(d => d.dE !== undefined), rng);
  const e = (rng() < .5 ? -1 : 1) * (2 + Math.floor(rng() * 9));
  const KK = Number(((1 + rng() * 8) * 10 ** e).toPrecision(2));
  return {soort: 'ligging', rx, vgl: vglTekst(rx), K: KK, antwoord: e > 0 ? 'rechts' : 'links', label: 'ligging'};
}
export function genUitspraak(rng = Math.random) {
  const [t, juist, uitleg] = kies(UITSPRAKEN, rng);
  return {soort: 'uitspraak', tekst: t, juist, uitleg, label: 'juist of onjuist'};
}

/* 2. Evenwichtsvoorwaarde opstellen */
export function genVoorwaarde(rng = Math.random, filter = () => true) {
  const rx = kies(DATABANK.filter(filter), rng);
  const goed = voorwaarde(rx);
  const opties = schud([{u: goed, goed: true}, ...schud(afleiders(rx), rng).slice(0, 3)], rng);
  return {soort: 'voorwaarde', rx, vgl: vglTekst(rx), goed, opties, label: 'evenwichtsvoorwaarde'};
}

/* 3. K uitrekenen uit evenwichtsconcentraties */
export function genKRekenen(rng = Math.random) {
  const v = genVoorwaarde(rng, rx => !['caco3', 'agcl', 'c'].includes(rx.id));
  const c = {};
  for (const [f] of [...v.goed.boven, ...v.goed.onder]) c[f] = Number((0.02 + rng() * 0.78).toPrecision(2));
  return {...v, soort: 'krekenen', c, K: rekenK(v.goed, c), label: 'K uitrekenen'};
}

/* 4. Verschuiving (Le Chatelier) met de drie simulatie-evenwichten */
export const VERSTORINGEN = {
  no2: [
    {id: 'plus-no2', t: 'Je voegt NO₂ toe.', soort: 'conc', stof: 'no2', d: 6, antwoord: 'rechts', Q: 'kleiner'},
    {id: 'plus-n2o4', t: 'Je voegt N₂O₄ toe.', soort: 'conc', stof: 'n2o4', d: 4, antwoord: 'links', Q: 'groter'},
    {id: 'min-no2', t: 'Je haalt een deel van het NO₂ weg.', soort: 'conc', stof: 'no2', d: -3, antwoord: 'links', Q: 'groter'},
    {id: 'v-klein', t: 'Je maakt het volume twee keer zo klein (de druk wordt groter).', soort: 'volume', V: 0.5, antwoord: 'rechts', Q: 'kleiner'},
    {id: 'warm', t: 'Je verwarmt het mengsel. De heenreactie is exotherm.', soort: 'temp', dT: 40, antwoord: 'links', Q: 'K'},
    {id: 'koud', t: 'Je koelt het mengsel af. De heenreactie is exotherm.', soort: 'temp', dT: -40, antwoord: 'rechts', Q: 'K'},
    {id: 'kat', t: 'Je voegt een katalysator toe.', soort: 'kat', antwoord: 'geen', Q: 'gelijk'},
    {id: 'ne', t: 'Je voegt neon (een edelgas) toe. Het volume blijft gelijk.', soort: 'edelgas', antwoord: 'geen', Q: 'gelijk'},
  ],
  hi: [
    {id: 'plus-h2', t: 'Je voegt H₂ toe.', soort: 'conc', stof: 'h2', d: 8, antwoord: 'rechts', Q: 'kleiner'},
    {id: 'plus-i2', t: 'Je voegt I₂ toe.', soort: 'conc', stof: 'i2', d: 8, antwoord: 'rechts', Q: 'kleiner'},
    {id: 'plus-hi', t: 'Je voegt HI toe.', soort: 'conc', stof: 'hi', d: 8, antwoord: 'links', Q: 'groter'},
    {id: 'v-klein', t: 'Je maakt het volume twee keer zo klein.', soort: 'volume', V: 0.5, antwoord: 'geen', Q: 'gelijk'},
    {id: 'kat', t: 'Je voegt een katalysator toe.', soort: 'kat', antwoord: 'geen', Q: 'gelijk'},
    {id: 'warm', t: 'Je verwarmt het mengsel. De heenreactie is exotherm.', soort: 'temp', dT: 75, antwoord: 'links', Q: 'K'},
    {id: 'ne', t: 'Je voegt neon (een edelgas) toe. Het volume blijft gelijk.', soort: 'edelgas', antwoord: 'geen', Q: 'gelijk'},
  ],
  fescn: [
    {id: 'plus-fe', t: 'Je voegt een paar druppels ijzer(III)chloride-oplossing toe (Fe³⁺).', soort: 'conc', stof: 'fe3', d: 8, antwoord: 'rechts', Q: 'kleiner'},
    {id: 'plus-scn', t: 'Je voegt een paar druppels kaliumthiocyanaat-oplossing toe (SCN⁻).', soort: 'conc', stof: 'scn', d: 8, antwoord: 'rechts', Q: 'kleiner'},
    {id: 'water', t: 'Je verdunt de oplossing met water tot het dubbele volume.', soort: 'volume', V: 0.2, antwoord: 'links', Q: 'groter'},
    {id: 'min-fe', t: 'Je voegt een beetje natronloog toe. De OH⁻-ionen vormen een neerslag met een deel van de Fe³⁺-ionen.', soort: 'conc', stof: 'fe3', d: -4, antwoord: 'links', Q: 'groter'},
  ],
};
export function genVerschuiving(rng = Math.random) {
  if (rng() < .5) return genBeschouwing(rng);
  const id = kies(Object.keys(VERSTORINGEN), rng);
  const v = kies(VERSTORINGEN[id], rng);
  return {soort: 'verschuiving', reactie: id, vgl: REACTIES[id].vgl, v, label: 'evenwichtsbeschouwing'};
}
/* Regels van de evenwichtsbeschouwing voor een reactie uit de databank.
   v: {soort:'plus'|'min', stof} · {soort:'volume', kleiner} · {soort:'verdun'} · {soort:'temp', hoger} · {soort:'kat'|'edelgas'} */
const deeltjesKant = (kant, fase) => kant.filter(s => s[1] === fase).reduce((n, s) => n + s[2], 0);
export function regelRichting(rx, v) {
  if (v.soort === 'kat' || v.soort === 'edelgas') return 'geen';
  if (v.soort === 'plus' || v.soort === 'min') {
    const s = [...rx.links, ...rx.rechts].find(x => x[0] === v.stof);
    if (!telt(s)) return 'geen';
    const links = rx.links.includes(s);
    return (v.soort === 'plus') === links ? 'rechts' : 'links';
  }
  if (v.soort === 'volume' || v.soort === 'verdun') {
    const fase = v.soort === 'verdun' ? 'aq' : 'g';
    const d = deeltjesKant(rx.rechts, fase) - deeltjesKant(rx.links, fase);
    if (d === 0) return 'geen';
    const naarMinste = d < 0 ? 'rechts' : 'links';
    return v.soort === 'volume' && v.kleiner ? naarMinste : naarMinste === 'rechts' ? 'links' : 'rechts';
  }
  if (v.soort === 'temp') { const endoRechts = rx.dE > 0; return v.hoger === endoRechts ? 'rechts' : 'links'; }
  return 'geen';
}
export function genBeschouwing(rng = Math.random) {
  const rx = kies(DATABANK.filter(d => d.dE !== undefined || d.links.concat(d.rechts).some(s => s[1] === 'aq')), rng);
  const alle = [...rx.links, ...rx.rechts], opties = [];
  for (const s of alle) {
    if (s[0] === 'H₂O' && s[1] === 'l') continue;
    opties.push({soort: 'plus', stof: s[0], t: s[1] === 's' ? `Je voegt extra vaste ${s[0]} toe.` : `Je voegt extra ${s[0]} toe.`});
    if (telt(s)) opties.push({soort: 'min', stof: s[0], t: `Je haalt een deel van het ${s[0]} weg.`});
  }
  if (alle.some(s => s[1] === 'g')) {
    opties.push({soort: 'volume', kleiner: true, t: 'Je maakt het volume kleiner (de druk wordt groter). De temperatuur blijft gelijk.'});
    opties.push({soort: 'volume', kleiner: false, t: 'Je maakt het volume groter. De temperatuur blijft gelijk.'});
    opties.push({soort: 'edelgas', t: 'Je voegt neon toe. Het volume en de temperatuur blijven gelijk.'});
  }
  if (alle.some(s => s[1] === 'aq')) opties.push({soort: 'verdun', t: 'Je verdunt de oplossing met water.'});
  if (rx.dE !== undefined) {
    const tekst = `De heenreactie is ${rx.dE > 0 ? 'endotherm' : 'exotherm'}.`;
    opties.push({soort: 'temp', hoger: true, t: `Je verhoogt de temperatuur. ${tekst}`}, {soort: 'temp', hoger: false, t: `Je verlaagt de temperatuur. ${tekst}`});
  }
  opties.push({soort: 'kat', t: 'Je voegt een katalysator toe.'});
  const v = kies(opties, rng), antwoord = regelRichting(rx, v);
  const Qwat = v.soort === 'temp' ? 'K' : antwoord === 'geen' ? 'gelijk' : antwoord === 'rechts' ? 'kleiner' : 'groter';
  const vsoort = {plus: 'conc', min: 'conc', volume: 'volume', verdun: 'volume', temp: 'temp', kat: 'kat', edelgas: 'kat'}[v.soort];
  return {soort: 'verschuiving', reactie: null, rx, vgl: vglTekst(rx), v: {...v, soort: vsoort, regel: v.soort, antwoord, Q: Qwat}, label: 'evenwichtsbeschouwing'};
}

/* Oplosbaarheidsproduct Ks. a, b: aantal kationen en anionen in de formule. Ks-waarden worden gegeven. */
export const ZOUTEN = [
  {f: 'BaSO₄', kat: 'Ba²⁺', an: 'SO₄²⁻', a: 1, b: 1, Ks: 1.1e-10},
  {f: 'CaCO₃', kat: 'Ca²⁺', an: 'CO₃²⁻', a: 1, b: 1, Ks: 4.7e-9},
  {f: 'AgCl', kat: 'Ag⁺', an: 'Cl⁻', a: 1, b: 1, Ks: 1.8e-10},
  {f: 'PbCl₂', kat: 'Pb²⁺', an: 'Cl⁻', a: 1, b: 2, Ks: 1.7e-5},
];
export const ksTekst = z => `Ks = [${z.kat}]${z.a > 1 ? '^' + z.a : ''}·[${z.an}]${z.b > 1 ? '²' : ''}`;
export function genKs(rng = Math.random) {
  const z = kies(ZOUTEN, rng), vorm = kies(['zuiver', 'zuiver', 'ion', 'terug'], rng);
  const vgl = `${z.f}(s) ⇌ ${z.a > 1 ? z.a + ' ' : ''}${z.kat}(aq) + ${z.b > 1 ? z.b + ' ' : ''}${z.an}(aq)`;
  if (vorm === 'zuiver') { // [kation] in een verzadigde oplossing in zuiver water: Ks = x·(b·x)^b
    const x = (z.Ks / (z.b ** z.b)) ** (1 / (1 + z.b));
    return {soort: 'ks', vorm, z, vgl, antwoord: x, vraag: `Bereken [${z.kat}] in een verzadigde oplossing van ${z.f} in zuiver water. Ks = ${fmt(z.Ks, 2)}.`, label: 'oplosbaarheidsproduct'};
  }
  if (vorm === 'ion') { // [anion] ligt vast (gemeenschappelijk ion)
    const c = Number((0.05 + rng() * 0.5).toPrecision(2));
    return {soort: 'ks', vorm, z, vgl, c, antwoord: z.Ks / c ** z.b, vraag: `In een oplossing is [${z.an}] = ${fmt(c, 2)} mol L⁻¹. Er is ook vast ${z.f}. Bereken [${z.kat}].`, label: 'oplosbaarheidsproduct'};
  }
  const x = Number((((z.Ks / (z.b ** z.b)) ** (1 / (1 + z.b))) * (0.8 + rng() * 0.4)).toPrecision(2));
  return {soort: 'ks', vorm, z, vgl, x, antwoord: x * (z.b * x) ** z.b, vraag: `In een verzadigde oplossing van ${z.f} in zuiver water is [${z.kat}] = ${fmt(x, 2)} mol L⁻¹. Bereken Ks.`, label: 'oplosbaarheidsproduct'};
}
/* Verdelingsconstante Kv = [X in fase 2] / [X in fase 1]; waarden worden gegeven */
export const VERDELING = [
  {x: 'I₂', van: 'water', naar: 'hexaan', vgl: 'I₂(aq) ⇌ I₂(hexaan)'},
  {x: 'CO₂', van: 'de gasfase', naar: 'water', vgl: 'CO₂(g) ⇌ CO₂(aq)'},
  {x: 'cafeïne', van: 'water', naar: 'dichloormethaan', vgl: 'cafeïne(aq) ⇌ cafeïne(dichloormethaan)'},
];
export function genKv(rng = Math.random) {
  const d = kies(VERDELING, rng), Kv = Number((d.x === 'CO₂' ? 0.6 + rng() * 0.4 : 4 + rng() * 80).toPrecision(2));
  const c1 = Number((0.002 + rng() * 0.05).toPrecision(2));
  if (rng() < .5) return {soort: 'kv', d, Kv, c1, vgl: d.vgl, antwoord: Kv * c1, vraag: `Kv = ${fmt(Kv, 2)}. In ${d.van} is [${d.x}] = ${fmt(c1, 2)} mol L⁻¹. Bereken [${d.x}] in ${d.naar} bij evenwicht.`, label: 'verdelingsevenwicht'};
  const c2 = Number((Kv * c1).toPrecision(2));
  return {soort: 'kv', d, c1, c2, vgl: d.vgl, antwoord: c2 / c1, vraag: `Bij evenwicht is [${d.x}] in ${d.van} ${fmt(c1, 2)} mol L⁻¹ en in ${d.naar} ${fmt(c2, 2)} mol L⁻¹. Bereken Kv.`, label: 'verdelingsevenwicht'};
}

/* 5. Rekenen met een reactietabel (begin – omgezet – evenwicht) */
export const TABEL_RX = ['hi', 'nh3', 'so3', 'pcl5', 'meoh', 'no2', 'wgs'];
export function genTabel(rng = Math.random) {
  const kId = kies(TABEL_RX, rng), rx = DATABANK.find(d => d.id === kId);
  const V = kies([1.0, 2.0, 0.50, 5.0], rng);
  const begin = {};
  for (const [f, , c] of rx.links) begin[f] = rondaf(c * (0.2 + Math.floor(rng() * 10) * 0.1) + (rng() < .5 ? 0 : 0.1), 2);
  for (const [f] of rx.rechts) begin[f] = 0;
  const maxX = Math.min(...rx.links.map(([f, , c]) => begin[f] / c));
  let x = rondaf(maxX * (0.3 + rng() * 0.5), 2); if (x <= 0) x = 0.01;
  const ev = {};
  for (const [f, , c] of rx.links) ev[f] = rondaf(begin[f] - c * x, 4);
  for (const [f, , c] of rx.rechts) ev[f] = rondaf(c * x, 4);
  const gegeven = rx.rechts[0]; // van het eerste product is de evenwichtshoeveelheid gegeven
  const beginstof = rx.links[0];
  const u = voorwaarde(rx), cc = {};
  for (const f of Object.keys(ev)) cc[f] = ev[f] / V;
  return {soort: 'tabel', rx, vgl: vglTekst(rx), V, begin, x, ev, gegeven, beginstof,
    omgezet: rondaf(beginstof[2] * x, 4), u, K: rekenK(u, cc), label: 'omzettingstabel'};
}

/* 7. (hbo/wo) Q uitrekenen en de richting bepalen */
export function genQ(rng = Math.random) {
  const v = genKRekenen(rng);
  const KK = v.K * 10 ** ((rng() < .5 ? -1 : 1) * (0.4 + rng() * 1.2)); // K wijkt duidelijk af van Q
  return {...v, soort: 'q', Q: v.K, Kgeg: Number(KK.toPrecision(2)), antwoord: v.K < Number(KK.toPrecision(2)) ? 'rechts' : 'links', label: 'Q en K'};
}
/* 8. (hbo/wo) ΔG° en K */
export function genDG(rng = Math.random) {
  const T = kies([298, 298, 350, 500, 700], rng);
  if (rng() < .5) {
    const KK = Number((10 ** (-6 + rng() * 12)).toPrecision(2));
    return {soort: 'dg', richtingVraag: 'dG', T, K: KK, dG: -R * T * Math.log(KK) / 1000, label: 'ΔG° uit K'};
  }
  const dG = Math.round(-40 + rng() * 80) || 5; // kJ/mol
  return {soort: 'dg', richtingVraag: 'K', T, dG, K: Math.exp(-dG * 1000 / (R * T)), label: 'K uit ΔG°'};
}
/* 9. (hbo/wo) Van 't Hoff */
export function genVantHoff(rng = Math.random) {
  const dH = kies([-92, -57, -198, 41, 58, 131, 178], rng); // kJ/mol (bekende reacties, afgerond)
  const T1 = 298, T2 = kies([350, 400, 500, 600], rng);
  const K1 = Number((10 ** (-3 + rng() * 6)).toPrecision(2));
  const K2 = K1 * Math.exp(-dH * 1000 / R * (1 / T2 - 1 / T1));
  return {soort: 'vanthoff', dH, T1, T2, K1, K2, label: "van 't Hoff"};
}
