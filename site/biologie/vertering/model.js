/* Vertering, opname en lever – rekenmodellen (geen DOM). */
/** Plaatsen in het spijsverteringskanaal. x, y: plek in foto/stelsel.webp (deel van breedte en hoogte). pH en sappen naar Binas 82F. */
export const PLEK = {
  mond: { n: 'mond', x: .34, y: .238, proces: 'slikken', pH: '6,0-7,5', sap: 'speeksel', enz: 'amylase', doet: 'Kauwen maakt het oppervlak groter. Slijm maakt het voedsel glad.' },
  slokdarm: { n: 'slokdarm', x: .53, y: .32, proces: 'peristaltiek', pH: '–', sap: 'alleen slijm', enz: 'geen', doet: 'Peristaltiek schuift het voedsel naar de maag.' },
  maag: { n: 'maag', x: .72, y: .48, proces: 'maag', pH: '1,5-3,5', sap: 'maagsap', enz: 'pepsine', doet: 'Zuur doodt bacteriën en ontvouwt eiwitten.' },
  twaalf: { n: 'twaalfvingerige darm', x: .22, y: .575, proces: 'twaalf', pH: '7-8', sap: 'alvleessap en gal', enz: 'amylase, trypsine, lipase, nuclease', doet: 'Het zuur wordt geneutraliseerd. Gal emulgeert vet.' },
  dunne: { n: 'dunne darm', x: .5, y: .73, proces: 'glucoseOp', pH: '6,5-8,0', sap: 'darmsap', enz: 'maltase, lactase, peptidasen', doet: 'Hier gaat het grootste deel van de voedingsstoffen naar bloed of lymfe.' },
  dikke: { n: 'dikke darm', x: .85, y: .7, proces: 'dikke', pH: '7,5-8,0', sap: 'slijm', enz: 'van bacteriën', doet: 'Water gaat terug naar het bloed. Bacteriën breken vezels af.' }
};
export const ORGAAN = { lever: [.2, .4], galblaas: [.2, .487], alvleesklier: [.36, .59], blindedarm: [.19, .82], endeldarm: [.5, .94] };

/** Enzymactiviteit (0 tot 1) bij een pH. Optima naar Binas 82F; de breedte is een schatting voor onderwijs. */
export const ENZYM = { pepsine: { n: 'pepsine', opt: 2.5, b: 1.1, kl: '#8e5bd0' }, amylase: { n: 'amylase', opt: 6.6, b: 1.2, kl: '#2a9d8f' }, lipase: { n: 'lipase', opt: 8, b: 1.1, kl: '#c2415f' }, trypsine: { n: 'trypsine', opt: 8.5, b: 1.2, kl: '#d07a1a' } };
export const activiteit = (id, pH) => Math.exp(-(((pH - ENZYM[id].opt) / ENZYM[id].b) ** 2));

/** Eén vetdruppel verdeeld in n gelijke druppels: straal, oppervlak en inhoud ten opzichte van het begin. */
export const druppels = n => ({ n, r: n ** (-1 / 3), A: n ** (1 / 3), V: 1 });
/** Deel van het vet (0 tot 1) dat na t minuten is verteerd. De snelheid is evenredig met het oppervlak. */
export const verteerd = (t, n) => 1 - Math.exp(-.012 * druppels(n).A * t);

/** Binnenkant van de dunne darm in m² (Helander & Fändriks, 2014): lengte 2,91 m, diameter 2,5 cm. */
export const DARM = { lengte: 2.91, d: .025, plooi: 1.57, vlok: 6.5, micro: 13 };
export const OPP = [['gladde buis', 1], ['met plooien', DARM.plooi], ['met darmvlokken', DARM.vlok], ['met microvilli', DARM.micro]].map(([n, f], i, a) => ({ n, f, A: Math.PI * DARM.d * DARM.lengte * a.slice(0, i + 1).reduce((p, q) => p * q[1], 1) }));

/** Glucose in mmol/L vóór en na de lever, t in uren. Maaltijd om 1 uur. Sterk vereenvoudigd. */
export function glucose(t, buffer = true) { const u = Math.max(0, t - 1), piek = u * Math.exp(1 - u / .9) / .9, honger = Math.max(0, Math.min(1, (t - 5) / 3)), poort = 4.9 + 6 * piek - .6 * honger; return { poort, na: buffer ? 5 + 1.6 * piek : poort, slaat: buffer ? poort - (5 + 1.6 * piek) : 0 }; }

/** Hulpstoffen: ADI in mg per kg lichaamsgewicht per dag (EFSA) en een hoog gehalte in frisdrank (mg/L). */
export const STOF = { aspartaam: { n: 'aspartaam (E951)', soort: 'zoetstof', adi: 40, max: 600 }, benzoe: { n: 'benzoëzuur (E210)', soort: 'conserveermiddel', adi: 5, max: 150 }, geel: { n: 'zonnegeel (E110)', soort: 'kleurstof', adi: 4, max: 20 } };
export const GLAS = .25;
export const inname = ({ stof, glazen, kg }) => { const s = STOF[stof], mg = s.max * GLAS * glazen; return { mg, perKg: mg / kg, adi: s.adi, deel: mg / kg / s.adi, grens: s.adi * kg / (s.max * GLAS) }; };
