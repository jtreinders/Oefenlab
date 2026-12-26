/* =====================================================================
   Reactiesnelheid havo/vwo en hbo/wo – rekenmodel (zonder tekenen, ook te testen met Node)

   Botsende-deeltjesmodel voor H₂(g) + I₂(g) → 2 HI(g) (alleen de heenreactie).
   Elk deeltje heeft een snelheid uit de Maxwell-Boltzmann-verdeling bij temperatuur T (drie richtingen;
   op het scherm zie je er twee). Botsen een H₂ en een I₂, dan is de botsing effectief als de botsingsenergie
   groter is dan de activeringsenergie Eₐ. Dan ontstaan 2 HI. Anders botsen ze elastisch terug.
   Botsingsenergie: E = R·T·|v_rel|² / (4σ²); gemiddeld (3/2)·R·T, verdeeld als bij Maxwell-Boltzmann.
   Botsingen met de wand en met andere moleculen houden de temperatuur vast: elk deeltje krijgt
   gemiddeld 0,8 keer per seconde een nieuwe snelheid uit de verdeling bij T.
   Eₐ in het model is veel kleiner dan echt (echt ≈ 170 kJ/mol); anders zie je in een minuut geen reactie.
   ===================================================================== */
import {getalGoed, leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
export const R = 8.314;
export const W = 360, H = 230, STRAAL = 9;
export const EA = 12e3, EA_KAT = 7e3;           // J/mol, modelwaarden
export const EENHEID = 0.001, VOLUME = 1.0;     // 1 deeltje = 0,001 mol in 1,0 L
export const SIGMA300 = 46;                      // px/s per richting bij 300 K
export const T = {min: 250, max: 450, stap: 25, start: 300};

/* fractie botsingen met E > Ea (Maxwell-Boltzmann, drie vrijheidsgraden) */
export function erfc(z) {
  const t = 1 / (1 + 0.5 * z);
  return t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
}
export function fractieBoven(Ea, T) { const x = Ea / (R * T); return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x); }
/* energieverdeling f(E) (per J/mol), genormeerd: f(E) = 2·√(E/π) · (RT)^(−3/2) · e^(−E/RT) */
export function verdeling(E, T) { const kT = R * T; return 2 * Math.sqrt(E / Math.PI) * kT ** -1.5 * Math.exp(-E / kT); }

function gauss(rng) { return Math.sqrt(-2 * Math.log(rng() || 1e-12)) * Math.cos(2 * Math.PI * rng()); }

export class Botsing {
  constructor(opt = {}, rng = Math.random) { this.rng = rng; this.reset(opt); }
  reset({h2 = 30, i2 = 30, T: temp = T.start, kat = false} = {}) {
    this.T = temp; this.kat = kat; this.t = 0; this.P = []; this.log = []; this.botsingen = []; this.monsters = [];
    for (let i = 0; i < h2; i++) this.voegToe('h2'); for (let i = 0; i < i2; i++) this.voegToe('i2');
    this.monster();
  }
  get sigma() { return SIGMA300 * Math.sqrt(this.T / 300); }
  get Ea() { return this.kat ? EA_KAT : EA; }
  voegToe(type) {
    const s = this.sigma, p = {type, x: 12 + this.rng() * (W - 24), y: 12 + this.rng() * (H - 24), vx: gauss(this.rng) * s, vy: gauss(this.rng) * s, vz: gauss(this.rng) * s, a: this.rng() * 6.28, ring: 0};
    this.P.push(p); return p;
  }
  zetT(temp) { const f = Math.sqrt(temp / this.T); this.T = temp; for (const p of this.P) { p.vx *= f; p.vy *= f; p.vz *= f; } }
  tel(type) { return this.P.filter(p => p.type === type).length; }
  conc(type) { return this.tel(type) * EENHEID / VOLUME; }
  energie(p, q) { const dx = p.vx - q.vx, dy = p.vy - q.vy, dz = p.vz - q.vz, s = this.sigma; return R * this.T * (dx * dx + dy * dy + dz * dz) / (4 * s * s); }
  stap(dt) {
    this.t += dt;
    const s = this.sigma;
    for (const p of this.P) {
      // botsingen met de wand en met andere moleculen houden de temperatuur vast (thermostaat)
      if (this.rng() < dt * 0.8) { p.vx = gauss(this.rng) * s; p.vy = gauss(this.rng) * s; p.vz = gauss(this.rng) * s; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += dt * 1.5; p.ring = Math.max(0, p.ring - dt * 0.6);
      if (p.x < STRAAL) { p.x = STRAAL; p.vx = Math.abs(p.vx); } if (p.x > W - STRAAL) { p.x = W - STRAAL; p.vx = -Math.abs(p.vx); }
      if (p.y < STRAAL) { p.y = STRAAL; p.vy = Math.abs(p.vy); } if (p.y > H - STRAAL) { p.y = H - STRAAL; p.vy = -Math.abs(p.vy); }
    }
    const h = this.P.filter(p => p.type === 'h2'), i = this.P.filter(p => p.type === 'i2'), d2 = (2 * STRAAL) ** 2;
    for (const p of h) for (const q of i) {
      if (p.type !== 'h2' || q.type !== 'i2') continue;
      const dx = q.x - p.x, dy = q.y - p.y, r2 = dx * dx + dy * dy;
      if (r2 > d2 || r2 === 0) continue;
      const vn = (q.vx - p.vx) * dx + (q.vy - p.vy) * dy;
      if (vn >= 0) continue;                                    // ze gaan al uit elkaar
      const E = this.energie(p, q), eff = E > this.Ea;
      this.botsingen.push({t: this.t, eff, E});
      if (eff) { p.type = 'hi'; q.type = 'hi'; p.ring = q.ring = 1; this.log.push({t: this.t}); }
      else { const k = vn / r2; p.vx += k * dx; p.vy += k * dy; q.vx -= k * dx; q.vy -= k * dy; } // elastisch, gelijke massa's
    }
    while (this.botsingen.length && this.botsingen[0].t < this.t - 10) this.botsingen.shift();
  }
  monster() { this.monsters.push({t: this.t, h2: this.conc('h2'), i2: this.conc('i2'), hi: this.conc('hi')}); }
  /* gemeten in de laatste 10 s */
  get perSeconde() { const sp = Math.min(10, this.t) || 1, b = this.botsingen; return {botsingen: b.length / sp, effectief: b.filter(x => x.eff).length / sp}; }
}

/* =====================================================================
   Getallen
   ===================================================================== */
const SUP = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+'};
const NAAR_SUP = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'};
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = s => leesGedeeld(s);
const nl = (x, sig) => String(Number(x.toPrecision(sig))).replace('.', ',').replace('-', '−');
export function fmt(x, sig = 3) {
  if (!Number.isFinite(x)) return '–'; if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e < -3 || e >= 5) { let m = Number((x / 10 ** e).toPrecision(sig)), ee = e; if (Math.abs(m) >= 10) { m /= 10; ee++; } return `${nl(m, sig)} × 10${String(ee).split('').map(c => NAAR_SUP[c]).join('')}`; }
  return nl(x, sig);
}
// isGoed: een vaste marge, voor het herkennen van een denkfout. 0 is nooit goed bij een antwoord dat niet 0 is.
export const isGoed = (v, juist, marge = 0.02) => Number.isFinite(v) && (juist === 0 ? Math.abs(v) <= 1e-9 : v !== 0 && Math.abs(v - juist) <= Math.abs(juist) * marge);
// antwoordGoed: het nakijken van de leerling. Goed afgerond (minstens twee cijfers) is ook goed.
export const antwoordGoed = (v, juist, marge = 0.02) => getalGoed({antwoord: juist, tol: marge}, v);

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
const kies = (a, rng) => a[Math.floor(rng() * a.length)];
const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

/* 1. Gemiddelde reactiesnelheid */
export const SNELHEID_RX = [
  {vgl: '2 H₂O₂(aq) → 2 H₂O(l) + O₂(g)', stof: 'H₂O₂', kant: 'begin'},
  {vgl: 'Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g)', stof: 'H⁺', kant: 'begin'},
  {vgl: 'S₂O₃²⁻(aq) + 2 H⁺(aq) → S(s) + SO₂(aq) + H₂O(l)', stof: 'S₂O₃²⁻', kant: 'begin'},
  {vgl: 'N₂O₅(g) → 2 NO₂(g) + ½ O₂(g)', stof: 'NO₂', kant: 'prod'},
  {vgl: 'H₂(g) + I₂(g) → 2 HI(g)', stof: 'HI', kant: 'prod'},
];
export function genGemiddeld(rng = Math.random) {
  const rx = kies(SNELHEID_RX, rng), t1 = kies([0, 10, 20, 30], rng), dt = kies([10, 20, 30, 40, 60], rng), t2 = t1 + dt;
  const c1 = rond(rx.kant === 'begin' ? 0.40 + rng() * 0.6 : rng() * 0.2, 3), dc = rond(0.02 + rng() * 0.25, 3);
  const c2 = rond(rx.kant === 'begin' ? c1 - dc : c1 + dc, 3);
  return {soort: 'gemiddeld', rx, t1, t2, c1, c2, antwoord: Math.abs(c2 - c1) / dt, label: 'gemiddelde snelheid'};
}
/* 1b. Uit een hoeveelheid gas en een volume */
export function genGas(rng = Math.random) {
  const V = kies([0.050, 0.10, 0.20, 0.25], rng), n = rond(0.001 + rng() * 0.02, 4), dt = kies([20, 30, 45, 60, 90], rng);
  return {soort: 'gas', V, n, dt, antwoord: n / V / dt, label: 'gemiddelde snelheid'};
}
/* 2. Botsende-deeltjesmodel: welke verklaring hoort bij welke verandering? */
export const VERKLARINGEN = [
  {wat: 'Je maakt de concentratie van het zoutzuur groter.', goed: 'Er zijn meer deeltjes per liter, dus meer botsingen per seconde.', fout: ['De deeltjes bewegen sneller.', 'De activeringsenergie wordt lager.', 'De deeltjes worden groter.']},
  {wat: 'Je verwarmt het reactiemengsel.', goed: 'De deeltjes bewegen sneller: meer botsingen per seconde, en een groter deel heeft genoeg energie.', fout: ['Er zijn meer deeltjes per liter.', 'De activeringsenergie wordt lager.', 'De reactiewarmte wordt groter.']},
  {wat: 'Je gebruikt zinkpoeder in plaats van een zinkkorrel.', goed: 'Het contactoppervlak is groter, dus er zijn meer botsingen per seconde.', fout: ['Poeder heeft een lagere activeringsenergie.', 'De zinkatomen bewegen sneller.', 'Er zit meer zink in poeder.']},
  {wat: 'Je voegt een katalysator toe.', goed: 'De reactie verloopt via een andere route met een lagere activeringsenergie: meer botsingen zijn effectief.', fout: ['Er zijn meer botsingen per seconde.', 'De deeltjes bewegen sneller.', 'De katalysator reageert en raakt op.']},
  {wat: 'Je koelt het reactiemengsel af.', goed: 'De deeltjes bewegen langzamer: minder botsingen, en een kleiner deel heeft genoeg energie.', fout: ['Er zijn minder deeltjes per liter.', 'De activeringsenergie wordt hoger.', 'De reactie wordt endotherm.']},
  {wat: 'Tijdens de reactie neemt de reactiesnelheid steeds af.', goed: 'De beginstoffen raken op: de concentraties dalen, dus er zijn minder botsingen per seconde.', fout: ['De deeltjes worden moe.', 'De activeringsenergie stijgt tijdens de reactie.', 'De temperatuur daalt altijd.']},
];
export function genVerklaring(rng = Math.random) { const v = kies(VERKLARINGEN, rng); return {soort: 'verklaring', v, label: 'botsende-deeltjesmodel'}; }
/* 3. Energieverdeling en Eₐ */
export const VERDELINGVRAGEN = [
  {vraag: 'Je verhoogt de temperatuur. Wat gebeurt er met het deel van de botsingen dat genoeg energie heeft (rechts van Eₐ)?', opties: ['Het wordt groter.', 'Het wordt kleiner.', 'Het blijft gelijk.'], goed: 0, uitleg: 'De verdeling schuift naar hogere energie en wordt breder: meer botsingen hebben een energie boven Eₐ.', actie: {T: 400}},
  {vraag: 'Je voegt een katalysator toe. Wat verandert er in de figuur?', opties: ['De lijn van Eₐ schuift naar links.', 'De verdeling schuift naar rechts.', 'De lijn van Eₐ schuift naar rechts.'], goed: 0, uitleg: 'Een katalysator verlaagt de activeringsenergie. De energieverdeling van de deeltjes blijft gelijk.', actie: {kat: true}},
  {vraag: 'Wat stelt de oppervlakte rechts van Eₐ voor?', opties: ['Het deel van de botsingen dat effectief is.', 'Het aantal deeltjes dat al heeft gereageerd.', 'De reactiewarmte.'], goed: 0, uitleg: 'Alleen botsingen met minstens Eₐ aan energie leiden tot een reactie.', actie: {}},
  {vraag: 'Je koelt het mengsel af. Wat gebeurt er met de piek van de verdeling?', opties: ['Hij schuift naar links en wordt hoger.', 'Hij schuift naar rechts en wordt lager.', 'Hij blijft op dezelfde plek.'], goed: 0, uitleg: 'Bij lagere temperatuur hebben meer deeltjes een lage energie: de piek ligt verder links en is smaller en hoger.', actie: {T: 250}},
];
export function genVerdeling(rng = Math.random) { const v = kies(VERDELINGVRAGEN, rng); return {soort: 'verdeling', ...v, label: 'energieverdeling'}; }

/* 4. (hbo/wo) Orde uit beginsnelheden */
export function genOrde(rng = Math.random) {
  const m = kies([0, 1, 2], rng), n = kies([1, 1, 2], rng), k = Number((0.05 + rng() * 5).toPrecision(2));
  const a0 = 0.10, b0 = 0.10, f = kies([2, 3], rng);
  const s = (a, b) => k * a ** m * b ** n;
  const rijen = [[a0, b0, s(a0, b0)], [a0 * f, b0, s(a0 * f, b0)], [a0, b0 * f, s(a0, b0 * f)]];
  return {soort: 'orde', m, n, k, f, rijen, label: 'snelheidsvergelijking'};
}
/* 5. (hbo/wo) Eerste orde: halfwaardetijd */
export function genHalf(rng = Math.random) {
  const k = Number((0.001 + rng() * 0.05).toPrecision(2)), c0 = rond(0.2 + rng() * 0.8, 2), t = kies([30, 60, 100, 200, 300], rng);
  return rng() < .5 ? {soort: 'half', vorm: 't12', k, antwoord: Math.LN2 / k, label: 'halfwaardetijd'}
    : {soort: 'half', vorm: 'c', k, c0, t, antwoord: c0 * Math.exp(-k * t), label: 'eerste orde'};
}
/* 6. (hbo/wo) Arrhenius */
export function genArrhenius(rng = Math.random) {
  const Ea = kies([50, 75, 100, 150, 180], rng) * 1e3, T1 = kies([298, 300, 310], rng), T2 = T1 + kies([10, 20, 40, 60], rng);
  const k1 = Number((10 ** (-4 + rng() * 4)).toPrecision(2)), k2 = k1 * Math.exp(-Ea / R * (1 / T2 - 1 / T1));
  if (rng() < .5) return {soort: 'arrhenius', vorm: 'k2', Ea, T1, T2, k1, antwoord: k2, label: 'Arrhenius'};
  const k2r = Number(k2.toPrecision(3));
  return {soort: 'arrhenius', vorm: 'Ea', T1, T2, k1, k2: k2r, antwoord: R * Math.log(k2r / k1) / (1 / T1 - 1 / T2) / 1000, label: 'Arrhenius'};
}
