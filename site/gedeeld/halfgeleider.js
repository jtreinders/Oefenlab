/* halfgeleider.js – bewegende halfgeleiders voor labs (ES-module).

   Twee modellen zonder DOM, die ook in Node draaien, en de tekening erbij op een canvas:
     Kristal   een stukje siliciumkristal, zuiver of gedoteerd, met vrije elektronen en gaten
     Junctie   een pn-overgang: het ontstaan van de grenslaag, diode, led en zonnecel
   Gebruik:  const sim = new Junctie({ soort: 'diode', U: 0 });  sim.stap(dt);  tekenJunctie(ctx, W, H, sim, { onder: 'kring' });

   Afspraken: x loopt van links naar rechts, de p-kant is links en de n-kant rechts. Elektronen zijn blauwe bolletjes,
   gaten zijn witte bolletjes met een rode rand. Geladen atomen die vastzitten zijn vierkantjes met + of −.
   Alles wat beweegt volgt uit de toestand: elk bolletje in de draad schuift precies één plaats op als er één elektron
   in of uit het kristal gaat. Didactisch uitvergroot: het aantal vrije deeltjes, het aandeel vreemde atomen en het tempo.
   Getest met: node --test bronnen/tests/halfgeleider.test.mjs */

const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const glad = x => { x = klem(x); return x * x * (3 - 2 * x); };
export function dobbel(zaad) { let s = zaad >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* =====================================================================
   HET KRISTAL
   ===================================================================== */
export const KOL = 7, RIJ = 4;
/** De plekken van de vreemde atomen, in de volgorde waarin ze erbij komen. */
export const VREEMD = [[3, 1], [1, 2], [5, 2], [4, 3], [1, 0], [5, 0]];
/** Aantal paren (vrij elektron + gat) door warmte. Sterk uitvergroot; in echt silicium is het bij kamertemperatuur ongeveer 1 op 10¹³ atomen. */
export const warmteparen = T => T < 200 ? 0 : T < 275 ? 1 : T < 325 ? 1 : T < 375 ? 2 : T < 425 ? 3 : 5;

/* Bindingen: elk atoom heeft er vier. Aan de rand steekt een binding naar buiten uit: het kristal loopt daar door. */
export const BINDINGEN = (() => {
  const L = [];
  for (let r = 0; r < RIJ; r++) for (let k = -1; k < KOL; k++) L.push({ x: k + .5, y: r, hor: true, a: [[k, r], [k + 1, r]] });
  for (let k = 0; k < KOL; k++) for (let r = -1; r < RIJ; r++) L.push({ x: k, y: r + .5, hor: false, a: [[k, r], [k, r + 1]] });
  const zelfde = (p, q) => p[0] === q[0] && p[1] === q[1], binnen = p => p[0] >= 0 && p[0] < KOL && p[1] >= 0 && p[1] < RIJ;
  L.forEach((b, i) => { b.i = i; b.links = b.hor && b.x < 0; b.rechts = b.hor && b.x > KOL - 1; });
  L.forEach(b => { b.buren = L.filter(c => c !== b && b.a.some(p => binnen(p) && c.a.some(q => zelfde(p, q)))).map(c => c.i); });
  return L;
})();

export class Kristal {
  /** dop: 'geen' | 'n' | 'p' · aantal: vreemde atomen · T: temperatuur (K) · U: spanning (0 = uit) */
  constructor(o = {}) { this.zet({ dop: 'geen', aantal: 3, T: 300, U: 0, zaad: 5, ...o }); this.reset(); }
  zet(o) { Object.assign(this, o); }
  reset() {
    this.rng = dobbel(this.zaad); this.t = 0; this.draad = 0; this.draadDoel = 0; this.flits = []; this.wissel = 0;
    this.vreemd = this.dop === 'geen' ? [] : VREEMD.slice(0, this.aantal).map(([k, r], i) => ({ k, r, geladen: false, los: 1.2 + i * .5 }));
    this.vrij = []; this.gaten = [];              // gaten: { b: binding, hop: null | { van, t } }
    if (this.dop === 'p') this.vreemd.forEach(v => this.gaten.push({ b: BINDINGEN.find(b => b.hor && b.y === v.r && b.x === v.k + .5).i, hop: null, wacht: v.los, van: v }));
    this.paren = 0; this.plaat = [];               // plaat: elektronen onderweg van of naar een pool
  }
  /** Is er in deze binding een gat, of komt daar net een sprong langs? */
  bezet(i) { return !this.gaten.some(g => g.b === i || g.hop?.van === i) && !this.plaat.some(p => p.b === i); }
  /** Hoeveel deeltjes doen mee aan de stroom? */
  get dragers() { return { elektronen: this.vrij.length, gaten: this.gaten.length + this.plaat.filter(p => p.naar === 'min').length }; }
  /** Stroom in dit model: meer dragers of meer spanning geeft meer stroom. Gaten zijn trager dan elektronen. */
  get stroom() { return this.U * (this.vrij.length + .45 * this.gaten.length); }
  /** Netto lading van het kristal in e: geladen atomen + gaten − vrije elektronen. Steeds 0. */
  get lading() {
    const vast = this.vreemd.filter(v => v.geladen).length * (this.dop === 'n' ? 1 : -1);
    const nogVast = this.dop === 'p' ? this.vreemd.filter(v => !v.geladen).length : 0;      // het gat zit nog bij het booratoom: samen neutraal
    return vast + this.gaten.length + this.plaat.filter(p => p.naar === 'min').length - nogVast - this.vrij.length;
  }
  nieuwElektron(x, y, richting = null) {
    const h = richting ?? this.rng() * Math.PI * 2;
    this.vrij.push({ x, y, vx: Math.cos(h) * 1.1, vy: Math.sin(h) * 1.1, leeftijd: 0 });
  }
  stap(dt) {
    dt = Math.min(dt, .05); this.t += dt; const r = this.rng, warm = Math.sqrt(this.T / 300);
    this.flits = this.flits.filter(f => (f.t += dt) < .6);
    // fosfor: het vijfde elektron komt los
    if (this.dop === 'n') this.vreemd.forEach(v => { if (!v.geladen && this.t > v.los) { v.geladen = true; this.nieuwElektron(v.k + .3, v.r - .3, -Math.PI / 4); } });
    // vrije elektronen: ze bewegen door elkaar; een spanning trekt ze naar de pluspool (links)
    for (const e of this.vrij) {
      e.leeftijd += dt; const a = 5 * warm;
      e.vx += (r() - .5) * a * Math.sqrt(dt) * 4 - 2.2 * (e.vx + this.U * .42) * dt; e.vy += (r() - .5) * a * Math.sqrt(dt) * 4 - 2.2 * e.vy * dt;
      const v = Math.hypot(e.vx, e.vy); if (v > 2.2) { e.vx *= 2.2 / v; e.vy *= 2.2 / v; }
      e.x += e.vx * dt; e.y += e.vy * dt;
      if (e.y < -.55 || e.y > RIJ - .45) { e.vy *= -1; e.y = klem(e.y, -.55, RIJ - .45); }
      if (e.x > KOL - .4) { if (!this.U || e.vx > 0) e.vx = -Math.abs(e.vx); e.x = Math.min(e.x, KOL - .4); }
      if (e.x < -.6) {
        if (this.U) { e.x = KOL - .4; e.y = r() * (RIJ - 1); e.vx = -.6 - this.U * .3; e.leeftijd = 0; this.draadDoel++; }   // links eruit, rechts komt er een bij
        else { e.vx = Math.abs(e.vx); e.x = -.6; }
      }
    }
    // gaten: een elektron uit een buurbinding springt erin; het gat zit dan bij de buur
    for (const g of [...this.gaten]) {
      if (g.hop) { if ((g.hop.t += dt / .32) >= 1) { if (g.van) { g.van.geladen = true; g.van = null; } g.b = g.hop.van; g.hop = null; g.wacht = (.25 + r() * .7) / warm; } continue; }
      if (g.vangt) continue;
      if ((g.wacht -= dt) > 0) continue;
      const b = BINDINGEN[g.b];
      if (this.U && b.rechts) {                    // bij de minpool komt een elektron uit de draad in het gat; bij de pluspool gaat er een uit
        const kan = BINDINGEN.filter(c => c.links && this.bezet(c.i)); if (!kan.length) { g.wacht = .1; continue; }
        const c = kan[Math.floor(r() * kan.length)]; this.gaten.splice(this.gaten.indexOf(g), 1);
        this.plaat.push({ b: b.i, naar: 'kristal', t: 0 }, { b: c.i, naar: 'min', t: 0 }); this.draadDoel++; continue;
      }
      const kan = b.buren.filter(i => this.bezet(i) && !this.gaten.some(h => h !== g && h.hop?.van === i)); if (!kan.length) { g.wacht = .1; continue; }
      const w = kan.map(i => Math.exp(this.U * 1.1 * (BINDINGEN[i].x - b.x) * 2)), tot = w.reduce((p, q) => p + q, 0); let z = r() * tot, k = 0; while ((z -= w[k]) > 0 && k < kan.length - 1) k++;
      g.hop = { van: kan[k], t: 0 };
    }
    for (const p of [...this.plaat]) if ((p.t += dt / .4) >= 1) { this.plaat.splice(this.plaat.indexOf(p), 1); if (p.naar === 'min') this.gaten.push({ b: p.b, hop: null, wacht: .2 }); }
    // warmte: een elektron trilt los uit een binding en laat een gat achter; elders valt er weer een in een gat
    const doel = warmteparen(this.T); this.wissel += dt;
    if (this.t > .8 && this.wissel > .7) {
      if (this.paren < doel) { this.wissel = 0; this.maakPaar(); }
      else if (this.paren > doel || (doel && this.wissel > 4.5)) { if (this.vang()) this.wissel = 0; }
    }
    for (const g of [...this.gaten]) if (g.vangt) {
      const e = g.vangt, b = BINDINGEN[g.b], d = Math.hypot(b.x - e.x, b.y - e.y);
      if (d < .14) { this.gaten.splice(this.gaten.indexOf(g), 1); this.vrij.splice(this.vrij.indexOf(e), 1); this.paren--; this.flits.push({ x: b.x, y: b.y, t: 0, soort: 'weg' }); }
      else { const v = 2.6 * dt / d; e.x += (b.x - e.x) * Math.min(1, v); e.y += (b.y - e.y) * Math.min(1, v); e.vx = e.vy = 0; }
    }
    this.draad += (this.draadDoel - this.draad) * Math.min(1, dt * 5);
  }
  maakPaar() {
    const kan = BINDINGEN.filter(b => b.x > .4 && b.x < KOL - 1.4 && b.y > -.4 && b.y < RIJ - .6 && this.bezet(b.i)); if (!kan.length) return;
    const b = kan[Math.floor(this.rng() * kan.length)]; this.gaten.push({ b: b.i, hop: null, wacht: .8 }); this.nieuwElektron(b.x, b.y); this.paren++; this.flits.push({ x: b.x, y: b.y, t: 0, soort: 'los' });
  }
  vang() {
    let best = null; for (const g of this.gaten) if (!g.hop && !g.van && !g.vangt) for (const e of this.vrij) if (!this.gaten.some(h => h.vangt === e)) { const d = Math.hypot(BINDINGEN[g.b].x - e.x, BINDINGEN[g.b].y - e.y); if (e.leeftijd > .8 && (!best || d < best.d)) best = { g, e, d }; }
    if (!best || best.d > 2.2) return false; best.g.vangt = best.e; return true;
  }
}

/* =====================================================================
   DE PN-OVERGANG
   ===================================================================== */
export const KOLOMMEN = 8, RIJEN = 4, IONEN = KOLOMMEN * RIJEN, U_DREMPEL = .7;
/** Aantal ontblote atomen per kant bij spanning U. De breedte van de grenslaag gaat met √(0,7 − U). */
export const ontbloot = U => Math.max(1, Math.min(IONEN - 7, Math.round(8 * Math.sqrt(Math.max(0, U_DREMPEL - U) / U_DREMPEL))));
/** Stroom door de overgang, van 0 (niets) tot 1 (veel). In doorlaat stijgt hij steil rond 0,7 V; in sper is hij 0. */
export const doorlaat = U => U <= 0 ? 0 : Math.min(1, Math.exp((U - .75) / .06));
const HALF = KOLOMMEN * 2;                          // kolommen over de hele breedte
export const ionPlek = (kant, i) => { const kol = Math.floor(i / RIJEN), rij = i % RIJEN, uit = (kol + .5) / HALF; return { x: kant === 'n' ? .5 + uit : .5 - uit, y: (rij + .5) / RIJEN }; };

export class Junctie {
  /** soort: 'diode' | 'led' | 'zonnecel' · los: de twee stukken raken elkaar nog niet · U: spanning over de overgang (V)
      licht: 0–1, voor de zonnecel · klaar: begin met een bestaande grenslaag */
  constructor(o = {}) { Object.assign(this, { soort: 'diode', U: 0, licht: .6, los: false, klaar: true, zaad: 11 }, o); this.reset(); }
  zet(o) { Object.assign(this, o); }
  reset() {
    this.rng = dobbel(this.zaad); this.t = 0; this.N = this.klaar && !this.los ? ontbloot(this.U) : 0; this.gevormd = this.klaar && !this.los;
    this.e = []; this.h = []; this.paar = []; this.foton = []; this.flits = []; this.draad = 0; this.draadDoel = 0; this.klok = 0; this.stroomklok = 0; this.gem = 0; this.schuif = this.los ? 1 : 0; this.recombinaties = 0;
    for (let i = 0; i < IONEN - this.N; i++) { this.e.push(this.drager('n')); this.h.push(this.drager('p')); }
  }
  drager(kant, x) { const r = this.rng, [a, b] = this.gebied(kant); return { x: x ?? a + r() * (b - a), y: .06 + r() * .88, vx: 0, vy: 0 }; }
  /** Halve breedte van de grenslaag, als deel van de hele breedte. */
  get rand() { return this.N / RIJEN / HALF; }
  gebied(kant) { return kant === 'n' ? [.5 + this.rand + .01, .99] : [.01, .5 - this.rand - .01]; }
  /** Bezig: elektronen op doorreis tellen nog mee. */
  get elektronen() { return this.e.length + this.paar.length; }
  get gaten() { return this.h.length + this.paar.length; }
  /** Lading van de n-kant en de p-kant in e (zonder licht): in de grenslaag blijven de vaste ladingen over. */
  get lading() { return { n: IONEN - this.elektronen, p: this.gaten - IONEN }; }
  /** Elektrisch veld in de grenslaag, van 0 tot ongeveer 3; het wijst van n (+) naar p (−). */
  get veld() { return this.N / 8; }
  /** De drempel voor elektronen in eV: die wordt lager in doorlaat en hoger in sper. */
  get drempel() { return (this.gevormd ? Math.max(.03, U_DREMPEL - (this.soort === 'zonnecel' ? 0 : this.U)) : U_DREMPEL * this.N / 8); }

  stap(dt) {
    dt = Math.min(dt, .05); this.t += dt; const r = this.rng;
    this.flits = this.flits.filter(f => (f.t += dt) < .7);
    this.schuif = klem(this.schuif + (this.los ? 1 : -1) * dt / .8);
    const U = this.soort === 'zonnecel' ? 0 : this.U, vrijbaan = this.schuif === 0, stroom = this.gevormd ? doorlaat(U) : 0;
    // 1. de grenslaag: eerst door over te steken, daarna via de draad
    this.klok += dt;
    if (vrijbaan && !this.gevormd) {
      const rest = 8 - this.N - this.paar.length, tempo = .34 + .9 * (this.N / 8) ** 2;
      if (rest > 0 && this.klok > tempo) { this.klok = 0; this.steekOver(false); }
      if (this.N >= 8 && !this.paar.length) this.gevormd = true;
    } else if (vrijbaan) {
      const doel = ontbloot(U);
      if (this.klok > .09 && this.N !== doel) {
        this.klok = 0;
        if (this.N < doel) { this.pak(this.e, 'n'); this.pak(this.h, 'p'); this.N++; this.draadDoel--; }          // sper: dragers gaan via de aansluitingen weg
        else { this.e.push(this.drager('n', .99)); this.h.push(this.drager('p', .01)); this.N--; this.draadDoel++; }
      }
      // 2. doorlaat: steeds steekt een elektron over en vult het een gat
      this.stroomklok += dt * stroom * 5;
      if (this.stroomklok > 1) { this.stroomklok = 0; if (this.paar.length < 9) this.steekOver(true); }
    }
    // 3. licht op de zonnecel
    if (this.soort === 'zonnecel' && this.gevormd && this.licht > 0 && r() < dt * 3.2 * this.licht) this.foton.push({ x: .1 + r() * .8, y: .15 + r() * .7, t: 0, in: true });
    for (const f of [...this.foton]) {
      f.t += dt / (f.in ? .9 : 1.4); if (f.t < 1) continue; this.foton.splice(this.foton.indexOf(f), 1);
      if (f.in) { const raak = Math.abs(f.x - .5) < this.rand + .05; this.paar.push({ soort: raak ? 'scheid' : 'terug', ex: f.x, ey: f.y, hx: f.x, hy: f.y, x0: f.x, y0: f.y, t: 0 }); this.flits.push({ x: f.x, y: f.y, t: 0, soort: 'los' }); }
    }
    // 4. paren onderweg
    for (const p of [...this.paar]) {
      if (p.soort === 'over') {
        p.t += dt / p.duur; const u = glad(p.t), v = Math.sin(p.t * 9 + p.y0) * .012;
        p.ex = p.ex0 + (p.x1 - p.ex0) * u; p.ey = p.ey0 + (p.y1 - p.ey0) * u + v; p.hx = p.hx0 + (p.x1 - p.hx0) * u; p.hy = p.hy0 + (p.y1 - p.hy0) * u - v;
        if (p.t < 1) continue; this.weg(p); this.recombinaties++; this.flits.push({ x: p.x1, y: p.y1, t: 0, soort: 'weg' });
        if (this.soort === 'led') this.foton.push({ x: p.x1, y: p.y1, t: 0, in: false, hoek: -Math.PI / 2 + (r() - .5) * 1.5 });
        if (p.aanvul) { this.e.push(this.drager('n', .99)); this.h.push(this.drager('p', .01)); this.draadDoel++; } else this.N++;
      } else if (p.soort === 'scheid') {                                                                    // het veld trekt ze uit elkaar
        p.t += dt; const v = (.12 + .55 * p.t) * dt; p.ex += v; p.hx -= v;
        if (p.ex > .5 + this.rand + .03 && p.hx < .5 - this.rand - .03) {
          this.weg(p); this.e.push({ x: p.ex, y: p.ey, vx: .1, vy: 0 }); this.h.push({ x: p.hx, y: p.hy, vx: -.1, vy: 0 });
          this.pak(this.e, 'n'); this.pak(this.h, 'p'); this.draadDoel--;                                      // rechts gaat er een elektron de draad in, links vult er een een gat
        }
      } else {                                                                                                // buiten de grenslaag: ze vallen weer samen
        p.t += dt / 1.1; const d = Math.sin(Math.PI * klem(p.t)) * .045; p.ex = p.x0 + d; p.ey = p.y0 - d * 1.4; p.hx = p.x0 - d; p.hy = p.y0 + d * 1.4;
        if (p.t >= 1) { this.weg(p); this.flits.push({ x: p.x0, y: p.y0, t: 0, soort: 'warm' }); }
      }
    }
    // 5. de andere deeltjes bewegen door elkaar, maar komen de grenslaag niet in
    const drift = stroom * .1;
    for (const [L, kant] of [[this.e, 'n'], [this.h, 'p']]) {
      const [a, b] = this.gebied(kant), naar = kant === 'n' ? -drift : drift;
      for (const d of L) {
        d.vx += (r() - .5) * 2.1 * Math.sqrt(dt) - 2.4 * (d.vx - naar) * dt; d.vy += (r() - .5) * 3 * Math.sqrt(dt) - 2.4 * d.vy * dt;
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (d.x < a) { d.x += Math.min(a - d.x, dt * .9); d.vx = Math.abs(d.vx); } if (d.x > b) { d.x -= Math.min(d.x - b, dt * .9); d.vx = -Math.abs(d.vx); }
        if (d.y < .05) { d.y = .05; d.vy = Math.abs(d.vy); } if (d.y > .95) { d.y = .95; d.vy = -Math.abs(d.vy); }
      }
    }
    const was = this.draad; this.draad += (this.draadDoel - this.draad) * Math.min(1, dt * 5);
    this.gem += ((this.draad - was) / dt - this.gem) * Math.min(1, dt * (this.soort === 'zonnecel' ? .35 : 1.2));   // bij licht komen elektronen los na elkaar: langer middelen
  }
  weg(p) { this.paar.splice(this.paar.indexOf(p), 1); }
  /** Het deeltje het dichtst bij de aansluiting gaat weg. */
  pak(L, kant) { let k = 0; L.forEach((d, i) => { if (kant === 'n' ? d.x > L[k].x : d.x < L[k].x) k = i; }); L.splice(k, 1); }
  /** Het elektron en het gat het dichtst bij de overgang steken over en komen elkaar tegen. */
  steekOver(aanvul) {
    if (!this.e.length || !this.h.length) return; const r = this.rng;
    const kies = (L, s) => { let k = 0; L.forEach((d, i) => { if (s * d.x < s * L[k].x) k = i; }); return L.splice(k, 1)[0]; };
    const e = kies(this.e, 1), h = kies(this.h, -1), x1 = .5 + (r() - .5) * (.05 + this.rand), y1 = klem((e.y + h.y) / 2, .12, .88);
    this.paar.push({ soort: 'over', aanvul, t: 0, duur: .9, y0: e.y, ex0: e.x, ey0: e.y, hx0: h.x, hy0: h.y, ex: e.x, ey: e.y, hx: h.x, hy: h.y, x1, y1 });
  }
}

/* =====================================================================
   TEKENEN
   ===================================================================== */
export const KLEUR = { inkt: '#16233b', grijs: '#5b6578', lijn: '#c9d4e5', blauw: '#1d4fd8', donker: '#0b2a7a', rood: '#b3261e', p: '#ffe0dc', n: '#dbe7ff', leeg: '#fff8dd', vak: '#c2410c', atoom: '#e6ebf3', veld: '#a14a00', foton: '#c99a06' }, K = KLEUR;
const LETTER = '"Atkinson Hyperlegible", system-ui, sans-serif';
export function tekst(c, t, x, y, { g = 13, kleur = K.inkt, lijn = 'left', vet = true, achter = false } = {}) {
  c.font = `${vet ? 700 : 400} ${g}px ${LETTER}`; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
  const w = c.measureText(t).width, x0 = lijn === 'center' ? x - w / 2 : lijn === 'right' ? x - w : x;
  if (achter) { c.fillStyle = 'rgba(255,255,255,.88)'; c.fillRect(x0 - 3, y - g, w + 6, g + 5); }
  c.fillStyle = kleur; c.fillText(t, x0, y); return w;
}
export function elektron(c, x, y, r = 5, vast = false) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = vast ? '#a9bff0' : K.blauw; c.fill(); c.lineWidth = 1.2; c.strokeStyle = vast ? '#6f8fdc' : K.donker; c.stroke(); if (r >= 4.5 && !vast) { c.beginPath(); c.moveTo(x - r * .5, y); c.lineTo(x + r * .5, y); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); } }
export function gat(c, x, y, r = 5) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2; c.strokeStyle = K.rood; c.stroke(); }
function ring(c, f, x, y, s) { c.globalAlpha = 1 - f.t / .7; c.beginPath(); c.arc(x, y, s * (.5 + f.t * 2.2), 0, 7); c.lineWidth = 2.5; c.strokeStyle = f.soort === 'los' ? K.foton : f.soort === 'warm' ? '#e0793f' : K.vak; c.stroke(); c.globalAlpha = 1; }
export function pijl(c, x1, y1, x2, y2, kleur, dik = 3) { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(11, L * .5); c.strokeStyle = c.fillStyle = kleur; c.lineWidth = dik; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * k * .8, y2 - uy * k * .8); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * k - uy * k * .5, y2 - uy * k + ux * k * .5); c.lineTo(x2 - ux * k + uy * k * .5, y2 - uy * k - ux * k * .5); c.fill(); }
function golf(c, x, y, hoek, kleur, L = 26) { c.save(); c.translate(x, y); c.rotate(hoek); c.strokeStyle = kleur; c.lineWidth = 2.5; c.beginPath(); for (let s = 0; s <= L; s++) { const v = Math.sin(s * .9) * 4; s ? c.lineTo(s - L, v) : c.moveTo(s - L, v); } c.stroke(); c.restore(); }
/* punt op een route van lijnstukken; f van 0 tot 1 */
function opRoute(p, f) { const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = f * L.reduce((a, b) => a + b, 0), i = 0; while (i < L.length - 1 && s > L[i]) s -= L[i++]; const u = L[i] ? s / L[i] : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u]; }
export function route(c, p) { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = K.inkt; c.lineWidth = 2; c.stroke(); }
export function draadElektronen(c, p, draad, n, aan) { for (let i = 0; i < n; i++) { const f = (((i + draad) / n) % 1 + 1) % 1, [x, y] = opRoute(p, f); c.globalAlpha = aan ? 1 : .55; elektron(c, x, y, 3.6); } c.globalAlpha = 1; }

/** Tekent het kristal. o.banden: teken eronder ook het bandschema. */
export function tekenKristal(c, W, H, s, o = {}) {
  const banden = o.banden && H > 230, kh = banden ? H * .62 : H, plaat = s.U > 0 ? 30 : 10;
  const st = Math.min((W - 2 * plaat - 8) / (KOL + .2), (kh - 44) / (RIJ + .1)), x0 = W / 2 - st * (KOL - 1) / 2, y0 = 30 + (kh - 36 - st * RIJ) / 2 + st / 2;
  const X = k => x0 + k * st, Y = r => y0 + r * st, ra = st * .23, re = Math.max(3.2, Math.min(5.5, st * .075)), wt = Math.sqrt(s.T / 300), t = s.t;
  const tril = (i, a = 1) => [Math.sin(t * 9 + i * 2.3) * st * .012 * wt * wt * a, Math.cos(t * 8 + i * 1.7) * st * .012 * wt * wt * a];
  const titel = { geen: 'zuiver silicium', n: 'n-type: silicium met fosfor (P)', p: 'p-type: silicium met boor (B)' }[s.dop];
  tekst(c, titel, W / 2, 18, { g: 15, lijn: 'center', kleur: K.vak });
  // de polen
  if (s.U > 0) for (const [x, teken_, kl] of [[X(-.62) - 22, '+', K.rood], [X(KOL - .38) + 4, '−', K.blauw]]) { c.fillStyle = kl; c.fillRect(x, Y(-.5), 18, st * RIJ); tekst(c, teken_, x + 9, Y(RIJ / 2 - .5) + 7, { g: 20, kleur: '#fff', lijn: 'center' }); }
  // bindingen met twee elektronen
  const plek = (b, k) => { const d = st * .1, [tx, ty] = tril(b.i * 2 + k); return b.hor ? [X(b.x) + tx, Y(b.y) + (k ? d : -d) + ty] : [X(b.x) + (k ? d : -d) + tx, Y(b.y) + ty]; };
  for (const b of BINDINGEN) {
    const uit = b.hor ? b.x < 0 || b.x > KOL - 1 : b.y < 0 || b.y > RIJ - 1; c.globalAlpha = uit ? .4 : 1;
    c.strokeStyle = K.lijn; c.lineWidth = 1.5; for (const d of [-1, 1]) { const v = st * .1 * d, a = uit ? .27 : .5; c.beginPath(); if (b.hor) { c.moveTo(X(b.x - a), Y(b.y) + v); c.lineTo(X(b.x + a), Y(b.y) + v); } else { c.moveTo(X(b.x) + v, Y(b.y - a)); c.lineTo(X(b.x) + v, Y(b.y + a)); } c.stroke(); }
    c.globalAlpha = uit ? .55 : 1;
    const g = s.gaten.find(h => h.b === b.i), weg = s.gaten.some(h => h.hop?.van === b.i), pl = s.plaat.find(p => p.b === b.i);
    elektron(c, ...plek(b, 0), re, true); if (g || weg || pl) c.globalAlpha = 1; if (!g && !weg && !pl) elektron(c, ...plek(b, 1), re, true);
    c.globalAlpha = 1;
  }
  // atomen
  for (let k = 0; k < KOL; k++) for (let r = 0; r < RIJ; r++) {
    const v = s.vreemd.find(q => q.k === k && q.r === r), [tx, ty] = tril(k * 7 + r), x = X(k) + tx, y = Y(r) + ty;
    c.beginPath(); c.arc(x, y, ra, 0, 7); c.fillStyle = v ? (s.dop === 'n' ? '#bcd0ff' : '#ffc9c2') : K.atoom; c.fill(); c.lineWidth = v ? 2.2 : 1.4; c.strokeStyle = v ? (s.dop === 'n' ? K.blauw : K.rood) : '#8b97ab'; c.stroke();
    if (v || ra > 9) tekst(c, v ? (s.dop === 'n' ? 'P' : 'B') : 'Si', x, y + Math.max(11, ra * .75) * .36, { g: Math.max(11, ra * .75), lijn: 'center', kleur: v ? K.inkt : K.grijs });
    if (v?.geladen) { const bx = x + ra * .85, by = y - ra * .85, q = Math.max(7, ra * .45); c.fillStyle = s.dop === 'n' ? K.rood : K.blauw; c.fillRect(bx - q, by - q, 2 * q, 2 * q); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.strokeRect(bx - q, by - q, 2 * q, 2 * q); tekst(c, s.dop === 'n' ? '+' : '−', bx, by + q * .68, { g: q * 2, kleur: '#fff', lijn: 'center' }); }
    if (v && !v.geladen && s.dop === 'n') { const h = t * 2.4 + k; elektron(c, x + Math.cos(h) * ra * 1.5, y + Math.sin(h) * ra * 1.5, re * 1.25); }
  }
  // gaten en de elektronen die erin springen
  for (const g of s.gaten) {
    const [gx, gy] = plek(BINDINGEN[g.b], 1);
    if (g.hop) { const [vx, vy] = plek(BINDINGEN[g.hop.van], 1), u = glad(g.hop.t), mx = vx + (gx - vx) * u, my = vy + (gy - vy) * u - Math.sin(Math.PI * u) * st * .13; c.globalAlpha = 1 - u; gat(c, gx, gy, re * 1.35); c.globalAlpha = u; gat(c, vx, vy, re * 1.35); c.globalAlpha = 1; elektron(c, mx, my, re * 1.1); }
    else gat(c, gx, gy, re * 1.35);
  }
  for (const p of s.plaat) { const b = BINDINGEN[p.b], [bx, by] = plek(b, 1), px = p.naar === 'min' ? X(-.62) - 8 : X(KOL - .38) + 8, u = glad(p.t), uit = p.naar === 'min'; c.globalAlpha = uit ? u : 1 - u; gat(c, bx, by, re * 1.35); c.globalAlpha = 1; elektron(c, uit ? bx + (px - bx) * u : px + (bx - px) * u, by, re * 1.1); }
  // vrije elektronen, met een spoor
  for (const e of s.vrij) { const x = X(e.x), y = Y(e.y), v = Math.hypot(e.vx, e.vy); if (v > .15) { c.strokeStyle = 'rgba(29,79,216,.32)'; c.lineWidth = re * 1.3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - e.vx * st * .22, y - e.vy * st * .22); c.stroke(); c.lineCap = 'butt'; } elektron(c, x, y, re * 1.45); }
  for (const f of s.flits) ring(c, f, X(f.x), Y(f.y), st * .16);
  if (banden) tekenDoteerbanden(c, W, kh, H - kh, s);
}
/* Bandschema bij het kristal: elk vrij elektron en elk gat uit het kristal staat hier ook, op dezelfde plek van links naar rechts. */
function tekenDoteerbanden(c, W, y0, h, s) {
  const x = 26, w = W - x - 118, yG = y0 + h * .34, yV = y0 + h * .72, PX = v => x + klem((v + .6) / (KOL + .2)) * w;
  c.fillStyle = '#f5f7fb'; c.fillRect(x, y0 + 8, w, yG - y0 - 8); c.fillStyle = '#cfd6e2'; c.fillRect(x, yV, w, y0 + h - 8 - yV); c.strokeStyle = K.inkt; c.lineWidth = 1.4; c.strokeRect(x, y0 + 8, w, yG - y0 - 8); c.strokeRect(x, yV, w, y0 + h - 8 - yV);
  pijl(c, x - 12, y0 + h - 8, x - 12, y0 + 8, K.inkt, 1.5); tekst(c, 'E', x - 16, y0 + 4, { g: 12, lijn: 'center' });
  tekst(c, 'geleidingsband', x + w + 8, yG - 4, { g: 12, vet: false }); tekst(c, 'valentieband', x + w + 8, yV + 14, { g: 12, vet: false });
  s.vreemd.forEach(v => { const y = s.dop === 'n' ? yG + 9 : yV - 9, px = PX(v.k); c.strokeStyle = s.dop === 'n' ? K.blauw : K.rood; c.lineWidth = 3; c.beginPath(); c.moveTo(px - 9, y); c.lineTo(px + 9, y); c.stroke(); if (!v.geladen && s.dop === 'n') elektron(c, px, y, 4); });
  if (s.vreemd.length) tekst(c, s.dop === 'n' ? 'niveau van P' : 'niveau van B', x + w + 8, s.dop === 'n' ? yG + 14 : yV - 6, { g: 12, kleur: s.dop === 'n' ? K.blauw : K.rood });
  s.vrij.forEach((e, i) => elektron(c, PX(e.x), yG - 7 - (i % 2) * 3, 4.5));
  s.gaten.forEach((g, i) => { if (!g.van) gat(c, PX(BINDINGEN[g.b].x), yV + 9 + (i % 2) * 4, 4.5); });
}

/** Tekent de pn-overgang. o.onder: 'kring' | 'banden' | '' · o.kleur: kleur van het ledlicht */
export function tekenJunctie(c, W, H, s, o = {}) {
  const onder = H < 230 ? '' : o.onder ?? 'kring', smal = W < 460, cx = smal ? 24 : 54, cw = W - 2 * cx, ty = s.soort === 'diode' ? 46 : 74, ch = Math.max(84, onder ? (H - ty) * (onder === 'banden' ? .43 : .54) : H - ty - 30), spleet = s.schuif * 16;
  const X = f => cx + f * cw + (f < .5 ? -spleet : spleet), Y = f => ty + f * ch, half = cw / 2, r = Math.max(3.6, Math.min(5.4, cw / 105));
  const bw = s.rand * cw, licht = o.kleur || K.vak;
  // de twee stukken
  c.fillStyle = K.p; c.fillRect(cx - spleet, ty, half, ch); c.fillStyle = K.n; c.fillRect(cx + half + spleet, ty, half, ch);
  if (bw > 0) { c.fillStyle = K.leeg; c.fillRect(cx + half - bw, ty, 2 * bw, ch); c.setLineDash([5, 4]); c.strokeStyle = K.grijs; c.lineWidth = 1.2; c.beginPath(); c.moveTo(cx + half - bw, ty); c.lineTo(cx + half - bw, ty + ch); c.moveTo(cx + half + bw, ty); c.lineTo(cx + half + bw, ty + ch); c.stroke(); c.setLineDash([]); }
  c.strokeStyle = K.inkt; c.lineWidth = 2; c.strokeRect(cx - spleet, ty, half, ch); c.strokeRect(cx + half + spleet, ty, half, ch);
  tekst(c, smal ? 'p: veel gaten' : 'p-type: veel gaten', cx - spleet + 2, ty - 8, { g: 13, kleur: K.rood }); tekst(c, smal ? 'n: veel elektronen' : 'n-type: veel elektronen', cx + cw + spleet - 2, ty - 8, { g: 13, kleur: K.blauw, lijn: 'right' });
  // vaste ladingen; buiten de grenslaag zijn ze bleek, want daar compenseren de losse deeltjes ze
  for (const kant of ['p', 'n']) for (let i = 0; i < IONEN; i++) { const q = ionPlek(kant, i), bloot = i < s.N, x = X(q.x), y = Y(q.y), z = Math.min(8, cw / HALF * .36); c.globalAlpha = bloot ? 1 : .3; c.fillStyle = bloot ? (kant === 'n' ? K.rood : K.blauw) : '#fff'; c.fillRect(x - z, y - z, 2 * z, 2 * z); c.strokeStyle = kant === 'n' ? K.rood : K.blauw; c.lineWidth = 1.2; c.strokeRect(x - z, y - z, 2 * z, 2 * z); c.beginPath(); c.moveTo(x - z * .55, y); c.lineTo(x + z * .55, y); if (kant === 'n') { c.moveTo(x, y - z * .55); c.lineTo(x, y + z * .55); } c.strokeStyle = bloot ? '#fff' : (kant === 'n' ? K.rood : K.blauw); c.lineWidth = 1.8; c.stroke(); } c.globalAlpha = 1;
  for (const h of s.h) gat(c, X(h.x), Y(h.y), r); for (const e of s.e) elektron(c, X(e.x), Y(e.y), r);
  for (const p of s.paar) { gat(c, X(p.hx), Y(p.hy), r * 1.15); elektron(c, X(p.ex), Y(p.ey), r * 1.15); }
  for (const f of s.flits) ring(c, f, X(f.x), Y(f.y), 9);
  for (const f of s.foton) { if (f.in) { const y = 6 + (Y(f.y) - 6) * klem(f.t); golf(c, X(f.x), y, Math.PI / 2, K.foton); } else { const d = f.t * (Y(f.y) + 40), x = X(f.x) + Math.cos(f.hoek) * d, y = Y(f.y) + Math.sin(f.hoek) * d; if (y > -20) golf(c, x, y, f.hoek, licht); } }
  // het veld
  const yv = ty + ch + 16;
  if (s.los) tekst(c, 'nog los van elkaar', cx + half, yv, { g: 13, lijn: 'center', kleur: K.grijs });
  if (s.N > 1) { const L = Math.max(22, 2 * bw) * Math.min(1, .5 + s.veld * .5); pijl(c, cx + half + L / 2, yv, cx + half - L / 2, yv, K.veld, 1.5 + 1.8 * Math.min(2, s.veld)); tekst(c, 'grenslaag met elektrisch veld', cx + half, yv + 18, { g: 12, kleur: K.veld, lijn: 'center' }); }
  if (onder === 'kring' && !s.los && s.schuif === 0) tekenKring(c, W, H, s, { cx, cw, ty, ch, yv, licht });
  if (onder === 'banden') tekenKromming(c, W, H, s, { cx, cw, yv, half, X });
}
function tekenKring(c, W, H, s, g) {
  if (!s.gevormd) return;
  const y1 = g.ty + g.ch / 2, y2 = H - 30, xl = g.cx - (g.cx > 30 ? 34 : 14), xr = g.cx + g.cw + (g.cx > 30 ? 34 : 14), m = W / 2;
  const pad = [[g.cx, y1], [xl, y1], [xl, y2], [xr, y2], [xr, y1], [g.cx + g.cw, y1]];                       // van de p-kant buitenom naar de n-kant
  route(c, pad); const I = Math.abs(s.gem), loopt = I > (s.soort === 'zonnecel' ? .06 : .15); draadElektronen(c, pad, s.draad, smalN(W), loopt);
  c.fillStyle = '#fff';
  if (s.soort === 'zonnecel') {
    const f = klem(I / 1.6); if (f > .05) { const gl = c.createRadialGradient(m, y2, 6, m, y2, 40); gl.addColorStop(0, `rgba(255,205,40,${.75 * f})`); gl.addColorStop(1, 'rgba(255,205,40,0)'); c.fillStyle = gl; c.beginPath(); c.arc(m, y2, 40, 0, 7); c.fill(); }
    c.beginPath(); c.arc(m, y2, 14, 0, 7); c.fillStyle = loopt ? '#ffe98a' : '#fff'; c.fill(); c.strokeStyle = K.inkt; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(m - 9, y2 - 9); c.lineTo(m + 9, y2 + 9); c.moveTo(m - 9, y2 + 9); c.lineTo(m + 9, y2 - 9); c.stroke();
    tekst(c, loopt ? 'het lampje brandt' : 'geen stroom', m, y2 - 24, { g: 13, lijn: 'center', achter: true });
  } else {
    const U = s.U, uit = Math.abs(U) < .05; c.fillRect(m - 30, y2 - 16, 60, 32); c.strokeStyle = K.inkt; c.lineWidth = 2; c.strokeRect(m - 30, y2 - 13, 60, 26);
    if (uit) tekst(c, '0 V', m, y2 + 5, { g: 13, lijn: 'center' }); else { tekst(c, U > 0 ? '+' : '−', m - 20, y2 + 6, { g: 18, lijn: 'center', kleur: U > 0 ? K.rood : K.blauw }); tekst(c, U > 0 ? '−' : '+', m + 20, y2 + 6, { g: 18, lijn: 'center', kleur: U > 0 ? K.blauw : K.rood }); }
    tekst(c, uit ? 'geen spanning' : U < 0 ? 'sperrichting: geen stroom' : loopt ? 'doorlaatrichting: stroom' : 'doorlaatrichting: spanning te klein', m, y2 - 24, { g: 13, lijn: 'center', achter: true });
  }
}
const smalN = W => W < 460 ? 18 : 26;
/** Energie van de bandrand op plek x (0–1): p-kant hoog, n-kant laag, met een helling in de grenslaag. */
export function bandrand(x, rand, drempel) { if (rand <= 0) return 0; const u = klem((x - (.5 - rand)) / (2 * rand)); return drempel * (1 - (u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u))); }
function tekenKromming(c, W, H, s, g) {
  const y0 = g.yv + 24, h = H - y0 - 6, eV = h / 3.4, basis = y0 + h, gap = 1.1, dr = Math.min(1.35, s.drempel), rand = Math.max(s.rand, s.N ? .03 : 0);   // hoog in sper: de as kapt af, net als de grenslaag in beeld
  const Ec = x => basis - (bandrand(x, rand, dr) + gap + .45) * eV, Ev = x => basis - (bandrand(x, rand, dr) + .45) * eV, n = 60;
  const lijn = f => { c.beginPath(); for (let i = 0; i <= n; i++) { const x = i / n; i ? c.lineTo(g.X(x), f(x)) : c.moveTo(g.X(x), f(x)); } };
  const breek = s.schuif > 0;
  for (const [a, b] of breek ? [[0, .4999], [.5001, 1]] : [[0, 1]]) {
    const P = []; for (let i = 0; i <= n; i++) P.push(a + (b - a) * i / n);
    c.beginPath(); P.forEach((x, i) => i ? c.lineTo(g.X(x), Ec(x)) : c.moveTo(g.X(x), Ec(x))); [...P].reverse().forEach(x => c.lineTo(g.X(x), Ec(x) - eV * .45)); c.closePath(); c.fillStyle = '#f5f7fb'; c.fill(); c.strokeStyle = K.lijn; c.lineWidth = 1; c.stroke();
    c.beginPath(); P.forEach((x, i) => i ? c.lineTo(g.X(x), Ev(x)) : c.moveTo(g.X(x), Ev(x))); [...P].reverse().forEach(x => c.lineTo(g.X(x), Ev(x) + eV * .45)); c.closePath(); c.fillStyle = '#cfd6e2'; c.fill(); c.stroke();
    for (const f of [Ec, Ev]) { c.beginPath(); P.forEach((x, i) => i ? c.lineTo(g.X(x), f(x)) : c.moveTo(g.X(x), f(x))); c.strokeStyle = K.inkt; c.lineWidth = 2; c.stroke(); }
  }
  s.e.forEach((e, i) => elektron(c, g.X(e.x), Ec(e.x) - 6 - (i % 3) * 3, 3.6)); s.h.forEach((q, i) => gat(c, g.X(q.x), Ev(q.x) + 6 + (i % 3) * 3, 3.4));
  for (const p of s.paar) { const val = p.soort === 'over' ? klem((p.t - .8) / .2) : 0; elektron(c, g.X(p.ex), Ec(p.ex) - 6 + (Ev(p.ex) - Ec(p.ex) + 10) * val, 4.6); gat(c, g.X(p.hx), Ev(p.hx) + 6, 4.4); }
  tekst(c, 'geleidingsband', g.X(1) - 4, Ec(1) + 15, { g: 12, lijn: 'right', vet: false }); tekst(c, 'valentieband', g.X(0) + 4, Ev(0) - 6, { g: 12, vet: false });
  if (s.N > 1 && !breek) { const x = g.X(Math.min(.97, .5 + rand + .06)); c.setLineDash([4, 4]); c.strokeStyle = K.vak; c.lineWidth = 1.5; c.beginPath(); c.moveTo(g.X(.5 - rand), Ec(0)); c.lineTo(x + 6, Ec(0)); c.stroke(); c.setLineDash([]); if (Ec(1) - Ec(0) > 12) { pijl(c, x, Ec(1) - 2, x, Ec(0) + 2, K.vak, 2); tekst(c, 'drempel', x + 7, Math.max(y0 + 12, (Ec(0) + Ec(1)) / 2 + 4), { g: 12, kleur: K.vak, achter: true }); } }
}
