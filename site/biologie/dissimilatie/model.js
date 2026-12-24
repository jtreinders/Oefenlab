/* Dissimilatie – rekenen (geen DOM). ATP-getallen volgen Binas 68A; zie ook "nieuw" hieronder. */
/** Opbrengst per molecuul glucose. atp = netto, direct gemaakt. */
export const STAPPEN = [
  { id: 'glyc', n: 'glycolyse', waar: 'grondplasma', atp: 2, nadh: 2, fadh: 0, co2: 0 },
  { id: 'dec', n: 'decarboxylering', waar: 'matrix van het mitochondrium', atp: 0, nadh: 2, fadh: 0, co2: 2 },
  { id: 'cyc', n: 'citroenzuurcyclus', waar: 'matrix van het mitochondrium', atp: 2, nadh: 6, fadh: 2, co2: 4 }
];
/** Omrekening per drager. binas: ronde getallen van Binas 68; nieuw: waarden uit nieuwere leerboeken. */
export const WAARDE = { binas: { nadh: 3, fadh: 2, vervoer: 1 }, nieuw: { nadh: 2.5, fadh: 1.5, vervoer: 1 } };
/** ATP van de eerste k stappen, met de oxidatieve fosforylering apart. vervoer = ATP-verlies voor NADH uit het grondplasma. */
export function telling(k = 3, w = 'binas', vervoer = false) {
  const S = STAPPEN.slice(0, k), W = WAARDE[w], som = v => S.reduce((s, x) => s + x[v], 0), nadh = som('nadh'), fadh = som('fadh'), direct = som('atp'), keten = nadh * W.nadh + fadh * W.fadh, af = vervoer && k > 0 ? S[0].nadh * W.vervoer : 0;
  return { nadh, fadh, co2: som('co2'), direct, keten, af, totaal: direct + keten - af };
}
/** Volledige verbranding van CxHyOz: O2, CO2, H2O en RQ. */
export const verbrand = ({ C, H, O }) => { const o2 = C + H / 4 - O / 2; return { o2, co2: C, h2o: H / 2, rq: C / o2 }; };
export const STOF = {
  glucose: { n: 'glucose', f: 'C₆H₁₂O₆', C: 6, H: 12, O: 6 }, palmitine: { n: 'palmitinezuur (vetzuur)', f: 'C₁₆H₃₂O₂', C: 16, H: 32, O: 2 },
  olie: { n: 'oliezuur (vetzuur)', f: 'C₁₈H₃₄O₂', C: 18, H: 34, O: 2 }
};
/** RQ van een mengsel: f = deel van de zuurstof dat naar vet gaat. */
export const mengRQ = f => (1 - f) * 1 + f * 0.7;
/** Vetzuur met n (even) C-atomen: acetyl-CoA, knipbeurten en netto ATP met de getallen van Binas 68. */
export function vetzuur(n) { const ac = n / 2, r = ac - 1; return { ac, r, nadh: r, fadh: r, bruto: ac * 12 + r * 5, atp: ac * 12 + r * 5 - 2 }; }
/** Eén acetyl-CoA in de cyclus: 1 ATP + 3 NADH + 1 FADH2 = 12 ATP. */
/** Spiercel: vraag en zuurstofaanvoer in ATP per tijdseenheid; aeroob levert 36 en melkzuurgisting 2 ATP per glucose. */
export function spier(o2, vraag) { const max = o2 * 3.6, aer = Math.min(vraag, max), an = vraag - aer; return { aer, an, glucose: aer / 36 + an / 2, melkzuur: an / 2 * 2, o2: aer / 6 }; }
/** Aandeel van drie energiebronnen na t seconden lichte inspanning (vloeiend, naar het verloop in Binas 90A). */
export function bronnen(t) { const f = Math.exp(-((t / 26) ** 4)), a = .9 / (1 + Math.exp(-(t - 66) / 13)); return { fosfaat: f, anaeroob: (1 - f) * (1 - a), aeroob: (1 - f) * a }; }
/** Verstoringen van de ademhalingsketen. */
export const STOOR = {
  geen: { n: 'niets', e: true, h: true, atp: true, zin: 'Elektronen stromen, H⁺ wordt gepompt en ATP-synthase draait.' },
  o2: { n: 'zuurstof weg', e: false, h: false, atp: false, zin: 'Niemand neemt de elektronen aan. De hele keten loopt vast.' },
  gif: { n: 'complex IV geblokkeerd', e: false, h: false, atp: false, zin: 'De elektronen kunnen niet bij de zuurstof komen. Er is wel zuurstof, maar de cel gebruikt hem niet.' },
  lek: { n: 'membraan lekt H⁺', e: true, h: false, atp: false, zin: 'De keten werkt hard, maar H⁺ lekt terug. De energie wordt warmte en geen ATP.' },
  syn: { n: 'ATP-synthase geblokkeerd', e: false, h: true, atp: false, zin: 'H⁺ hoopt zich op. Pompen wordt te zwaar en de keten valt bijna stil.' }
};
/** Respirometer: volumeverandering van het gas (in mL) bij v mL O2-verbruik. */
export const gas = (rq, v, naoh) => (naoh ? 0 : rq * v) - v;
/** Koolstof volgen: waar zitten de zes C-atomen van glucose na stap k? */
export const KOOL = [
  { n: 'glucose', delen: [6], co2: 0 }, { n: 'twee C3 met fosfaat', delen: [3, 3], co2: 0 }, { n: '2 pyrodruivenzuur', delen: [3, 3], co2: 0 },
  { n: '2 acetyl-CoA', delen: [2, 2], co2: 2 }, { n: 'na de eerste CO₂ in de cyclus', delen: [1, 1], co2: 4 }, { n: 'na de hele cyclus', delen: [], co2: 6 }
];
