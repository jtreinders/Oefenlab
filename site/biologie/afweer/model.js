/* =====================================================================
   Afweer – rekenmodellen (geen DOM). Onderwijsmodellen: de vorm van de
   krommen klopt, de getallen zijn geen medische waarden.
   Getest met: node --test bronnen/tests/afweer.test.mjs
   ===================================================================== */
export const TWEEDE = 20;                                    // week van de (tweede) besmetting
export const VOOR = { niets: 'niets', infectie: 'de ziekte gehad', vaccin: 'gevaccineerd', antiserum: 'antistoffen gekregen' };
/** Antistoffen (log₁₀, relatief) en zieke dagen per week. voor: wat er in week 0 gebeurt; ander: tweede besmetting met een andere ziekteverwekker. */
export function respons({ voor = 'infectie', ander = false, duur = 32 } = {}) {
  const geheugen = voor === 'infectie' || voor === 'vaccin', snel = geheugen && !ander, uit = [];
  const golf = (u, wacht, tau, top) => u < wacht ? 0 : top * (1 - Math.exp(-(u - wacht) / tau)) * Math.exp(-.03 * (u - wacht)), bult = (u, h, b) => u < 0 ? 0 : h * (u / b) * Math.exp(1 - u / b);
  const passief = t => voor === 'antiserum' ? Math.max(0, 2.2 - Math.log10(2) / 3 * t) : 0;
  const ziek2 = snel ? .08 : 1;
  for (let i = 0; i <= duur * 10; i++) {
    const t = i / 10, u = t - TWEEDE;
    const eerste = geheugen ? golf(t, .9, .7, voor === 'vaccin' ? 2 : 2.2) : 0, tweede = golf(u, snel ? .25 : .9, snel ? .35 : .7, snel ? 4 : 2.2);
    uit.push({ t, oud: Math.max(eerste, passief(t), snel ? tweede : 0), nieuw: snel ? 0 : tweede, ziek: (voor === 'infectie' ? bult(t, 1, .8) : 0) + bult(u, ziek2, .8) });
  }
  return uit;
}
export const totaal = p => Math.max(p.oud, p.nieuw);

/** Aandeel resistente bacteriën (0–1) per generatie. */
export function resistentie({ antibioticum = true, start = .01, generaties = 12 } = {}) {
  const uit = [start]; let p = start; const s = antibioticum ? .3 : 1, r = .97;
  for (let i = 0; i < generaties; i++) { p = p * r / (p * r + (1 - p) * s); uit.push(p); }
  return uit;
}
/** Aantal bacteriën bij verdubbeling elke `deel` minuten. */
export const groei = (n0, minuten, deel = 20) => n0 * 2 ** (minuten / deel);

/* ---------- de keten van de verworven afweer ---------- */
export const CELLEN = { apc: 'dendritische cel (APC)', th: 'T-helpercel', tc: 'cytotoxische T-cel', b: 'B-cel', plasma: 'plasmacel', geheugen: 'geheugencellen' };
/** Welke cellen worden actief? uit = schakel die ontbreekt. */
export function keten(uit = '') {
  const a = {}; a.apc = uit !== 'apc'; a.th = a.apc && uit !== 'th'; a.tc = a.th && uit !== 'tc'; a.b = a.th && uit !== 'b'; a.plasma = a.b; a.geheugen = a.b || a.tc; return a;
}
