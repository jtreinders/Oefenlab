/* Warmtemodel van het Waterlab: ijs, water en waterdamp in een bekerglas op een brander.
   Eén toestand S: temperatuur T (°C), ijs (g), damp (g, verdampt), gas (brander aan), zout (smeltpunt −10 °C).
   Alle getallen zijn schoolwaarden; de tijd is modeltijd in seconden. */

export const M = 150;            // gram water + ijs aan het begin
export const C_IJS = 2.1;        // J/(g·°C)
export const C_W = 4.18;         // J/(g·°C)
export const L_S = 334;          // smeltwarmte, J/g
export const L_V = 2260;         // verdampingswarmte, J/g
export const P_BR = 400;         // warmte van de brander naar het water, W
export const K_VERL = 1.2;       // warmteverlies naar de kamer, W per °C verschil
export const KAMER = 20;         // °C
export const REST = 30;          // zoveel gram water blijft over; daarna gaat de brander uit

export const smeltpunt = S => (S.zout ? -10 : 0);

export function maakWater(soort = 'water') {
  const S = {T: 20, ijs: 0, damp: 0, gas: false, zout: false, tijd: 0, hist: [], droog: false};
  if (soort === 'ijs') { S.T = -20; S.ijs = M; }
  else if (soort === 'ijs0') { S.T = 0; S.ijs = M * 0.6; }
  else if (soort === 'heet') S.T = 95;
  else if (soort === 'koken') S.T = 100;
  S.hist.push([0, S.T]);
  return S;
}

export const vloeibaar = S => Math.max(0, M - S.damp - S.ijs);

/* dQ joule warmte erbij (positief) of eraf (negatief) */
export function warmte(S, dQ) {
  const Tm = smeltpunt(S);
  for (let k = 0; k < 8 && Math.abs(dQ) > 1e-9; k++) {
    const m = M - S.damp;
    if (S.T < Tm) {                                       // alleen ijs
      const nt = S.T + dQ / (C_IJS * m);
      if (nt < Tm) { S.T = nt; return; }
      dQ -= (Tm - S.T) * C_IJS * m; S.T = Tm; S.ijs = m; continue;
    }
    if (S.T === Tm) {                                     // smelten of stollen
      if (dQ > 0) {
        const dm = dQ / L_S;
        if (dm <= S.ijs) { S.ijs -= dm; return; }
        dQ -= S.ijs * L_S; S.ijs = 0; S.T = Tm + 1e-6; continue;
      }
      const vl = m - S.ijs, dm = -dQ / L_S;
      if (dm <= vl) { S.ijs += dm; return; }
      dQ += vl * L_S; S.ijs = m; S.T = Tm - 1e-6; continue;
    }
    if (S.T < 100 || dQ < 0) {                            // vloeibaar water
      if (S.ijs > 0) {                                    // ijs in water boven het smeltpunt: eerst smelten
        if (dQ > 0) { const dm = Math.min(S.ijs, dQ / L_S); S.ijs -= dm; dQ -= dm * L_S; continue; }
      }
      const nt = S.T + dQ / (C_W * m);
      if (nt >= 100) { dQ -= (100 - S.T) * C_W * m; S.T = 100; continue; }
      if (nt <= Tm) { dQ += (S.T - Tm) * C_W * m; S.T = Tm; continue; }
      S.T = nt; return;
    }
    const dm = Math.min(dQ / L_V, Math.max(0, m - REST));   // koken: water wordt waterdamp
    S.damp += dm;
    if (m - dm <= REST + 1e-6 && S.gas) { S.gas = false; S.droog = true; }
    return;
  }
}

/* dt seconden modeltijd verder */
export function stap(S, dt) {
  const n = Math.max(1, Math.ceil(dt / 2));
  for (let i = 0; i < n; i++) {
    const h = dt / n, Tm = smeltpunt(S);
    // ijs in water dat warmer is dan het smeltpunt: het ijs smelt en koelt het water af (koudmakend mengsel)
    if (S.ijs > 0 && S.T > Tm + 1e-6) {
      const m = M - S.damp, dE = Math.min((S.T - Tm) * C_W * m, 600 * h, S.ijs * L_S);
      S.T -= dE / (C_W * m); S.ijs -= dE / L_S; if (S.T < Tm + 1e-6) S.T = Tm;
    }
    warmte(S, ((S.gas ? P_BR : 0) - K_VERL * (S.T - KAMER)) * h);
  }
  S.tijd += dt;
  const last = S.hist[S.hist.length - 1];
  if (!last || S.tijd - last[0] >= 4) S.hist.push([S.tijd, S.T]);
  if (S.hist.length > 1500) S.hist.splice(0, S.hist.length - 1500);
}

/* thermometer ijken: positie (mm boven het reservoir) bij 0 en 100 °C → temperatuur bij een positie */
export function temperatuurBij(pos, p0, p100) { return (pos - p0) / (p100 - p0) * 100; }
export function positieBij(T, p0, p100) { return p0 + (p100 - p0) * T / 100; }
