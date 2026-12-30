/* Reactievergelijkingen op havo/vwo: ionen met ladingsbalans en (on)volledige verbranding van koolstofverbindingen.
   Alleen gegevens. Een ion schrijf je als Al^3+ of SO4^2-; het lab telt de lading mee als een extra rij.
   Bron: syllabi scheikunde havo en vwo 2027, subsfeer R1 (elementbalans, ladingsbalans, volledige verbranding, oplossen en neerslaan).
   Getest met: node --test bronnen/tests/reactielab-hv.test.mjs */

/* [formule, naam, SMILES van een samengesteld ion] */
export const IONEN = [
  ['H^+', 'H⁺-ion'], ['Na^+', 'natriumion'], ['K^+', 'kaliumion'], ['Ag^+', 'zilverion'], ['NH4^+', 'ammoniumion', '[N]([H])([H])([H])[H]'],
  ['Mg^2+', 'magnesiumion'], ['Ca^2+', 'calciumion'], ['Ba^2+', 'bariumion'], ['Zn^2+', 'zinkion'], ['Cu^2+', 'koper(II)ion'], ['Fe^2+', 'ijzer(II)ion'], ['Pb^2+', 'lood(II)ion'],
  ['Al^3+', 'aluminiumion'], ['Fe^3+', 'ijzer(III)ion'],
  ['Cl^-', 'chloride-ion'], ['Br^-', 'bromide-ion'], ['I^-', 'jodide-ion'], ['OH^-', 'hydroxide-ion', '[O][H]'], ['NO3^-', 'nitraation', '[O]N(=O)=O'],
  ['SO4^2-', 'sulfaation', 'O=S(=O)([O])[O]'], ['CO3^2-', 'carbonaation', 'O=C([O])[O]'], ['PO4^3-', 'fosfaation', 'O=P([O])([O])[O]'],
];
const SM = Object.fromEntries(IONEN.filter(i => i[2]).map(i => [i[0].split('^')[0], i[2]]));
/* zouten: [formule, naam, deeltjes] */
export const ZOUTEN = [
  ['Na2SO4', 'natriumsulfaat', [['Na', 2], ['SO4', 1]]], ['Al2(SO4)3', 'aluminiumsulfaat', [['Al', 2], ['SO4', 3]]], ['Na3PO4', 'natriumfosfaat', [['Na', 3], ['PO4', 1]]],
  ['K2CO3', 'kaliumcarbonaat', [['K', 2], ['CO3', 1]]], ['Ca(NO3)2', 'calciumnitraat', [['Ca', 1], ['NO3', 2]]], ['(NH4)2SO4', 'ammoniumsulfaat', [['NH4', 2], ['SO4', 1]]],
  ['PbI2', 'lood(II)jodide'], ['Cu(OH)2', 'koper(II)hydroxide', [['Cu', 1], ['OH', 2]]], ['Fe(OH)3', 'ijzer(III)hydroxide', [['Fe', 1], ['OH', 3]]],
  ['Mg(OH)2', 'magnesiumhydroxide', [['Mg', 1], ['OH', 2]]], ['Ca3(PO4)2', 'calciumfosfaat', [['Ca', 3], ['PO4', 2]]], ['Ag2CO3', 'zilvercarbonaat', [['Ag', 2], ['CO3', 1]]], ['CaCO3', 'calciumcarbonaat', [['Ca', 1], ['CO3', 1]]],
].map(([f, naam, d]) => ({ f, naam, ions: d && d.map(([x, n]) => [SM[x] || x, n]) }));
/* brandstoffen: [formule, naam, SMILES] */
export const BRANDSTOF = [
  ['C5H12', 'pentaan', 'CCCCC'], ['C7H16', 'heptaan', 'CCCCCCC'], ['C4H8', 'but-1-een', 'C=CCC'], ['C3H4', 'propyn', 'CC#C'], ['C7H8', 'methylbenzeen', 'CC1=CC=CC=C1'],
  ['CH2O', 'methanal', 'C=O'], ['C2H4O', 'ethanal', 'CC=O'], ['C3H6O', 'propanon', 'CC(=O)C'], ['C3H8O', 'propaan-1-ol', 'CCCO'], ['C2H4O2', 'ethaanzuur', 'CC(=O)O'],
  ['C2H6O2', 'ethaan-1,2-diol', 'OCCO'], ['C3H8O3', 'propaan-1,2,3-triol (glycerol)', 'OCC(O)CO'], ['C4H8O2', 'ethylethanoaat', 'CCOC(=O)C'],
];

/* [vergelijking, bijschrift] */
export const REACTIES = {
  io: [
    ['CaCl2 (s) -> Ca^2+ (aq) + 2 Cl^- (aq)', 'calciumchloride oplossen'], ['Na2SO4 (s) -> 2 Na^+ (aq) + SO4^2- (aq)', 'natriumsulfaat oplossen'],
    ['Al2(SO4)3 (s) -> 2 Al^3+ (aq) + 3 SO4^2- (aq)', 'aluminiumsulfaat oplossen'], ['FeCl3 (s) -> Fe^3+ (aq) + 3 Cl^- (aq)', 'ijzer(III)chloride oplossen'],
    ['Na3PO4 (s) -> 3 Na^+ (aq) + PO4^3- (aq)', 'natriumfosfaat oplossen'], ['K2CO3 (s) -> 2 K^+ (aq) + CO3^2- (aq)', 'kaliumcarbonaat oplossen'],
    ['Ca(NO3)2 (s) -> Ca^2+ (aq) + 2 NO3^- (aq)', 'calciumnitraat oplossen'], ['(NH4)2SO4 (s) -> 2 NH4^+ (aq) + SO4^2- (aq)', 'ammoniumsulfaat (kunstmest) oplossen'],
    ['Pb^2+ (aq) + 2 I^- (aq) -> PbI2 (s)', 'neerslag van lood(II)jodide'], ['Cu^2+ (aq) + 2 OH^- (aq) -> Cu(OH)2 (s)', 'neerslag van koper(II)hydroxide'],
    ['Fe^3+ (aq) + 3 OH^- (aq) -> Fe(OH)3 (s)', 'neerslag van ijzer(III)hydroxide'], ['3 Ca^2+ (aq) + 2 PO4^3- (aq) -> Ca3(PO4)2 (s)', 'neerslag van calciumfosfaat'],
    ['2 Ag^+ (aq) + CO3^2- (aq) -> Ag2CO3 (s)', 'neerslag van zilvercarbonaat'],
  ],
  iq: [
    ['Zn (s) + 2 H^+ (aq) -> Zn^2+ (aq) + H2 (g)', 'zink in zuur'], ['Mg (s) + 2 H^+ (aq) -> Mg^2+ (aq) + H2 (g)', 'magnesium in zuur'],
    ['Fe (s) + 2 H^+ (aq) -> Fe^2+ (aq) + H2 (g)', 'ijzer in zuur'], ['2 Al (s) + 6 H^+ (aq) -> 2 Al^3+ (aq) + 3 H2 (g)', 'aluminium in zuur'],
    ['2 Ag^+ (aq) + Cu (s) -> 2 Ag (s) + Cu^2+ (aq)', 'koper in een zilverzoutoplossing'], ['2 Ag^+ (aq) + Zn (s) -> 2 Ag (s) + Zn^2+ (aq)', 'zink in een zilverzoutoplossing'],
    ['3 Cu^2+ (aq) + 2 Al (s) -> 3 Cu (s) + 2 Al^3+ (aq)', 'aluminium in een koperzoutoplossing'], ['2 Fe^3+ (aq) + Fe (s) -> 3 Fe^2+ (aq)', 'ijzer in een ijzer(III)zoutoplossing'],
    ['2 Fe^3+ (aq) + 2 I^- (aq) -> 2 Fe^2+ (aq) + I2 (aq)', 'ijzer(III)ionen met jodide'], ['2 Fe^2+ (aq) + Cl2 (aq) -> 2 Fe^3+ (aq) + 2 Cl^- (aq)', 'ijzer(II)ionen met chloorwater'],
    ['Cl2 (aq) + 2 Br^- (aq) -> 2 Cl^- (aq) + Br2 (aq)', 'chloorwater met bromide'], ['2 Na (s) + 2 H2O (l) -> 2 Na^+ (aq) + 2 OH^- (aq) + H2 (g)', 'natrium in water'],
    ['Ca (s) + 2 H2O (l) -> Ca^2+ (aq) + 2 OH^- (aq) + H2 (g)', 'calcium in water'], ['CaCO3 (s) + 2 H^+ (aq) -> Ca^2+ (aq) + H2O (l) + CO2 (g)', 'kalk met zuur'],
    ['CO3^2- (aq) + 2 H^+ (aq) -> H2O (l) + CO2 (g)', 'carbonaat met zuur'], ['Fe2O3 (s) + 6 H^+ (aq) -> 2 Fe^3+ (aq) + 3 H2O (l)', 'roest met zuur'],
    ['Al2O3 (s) + 6 H^+ (aq) -> 2 Al^3+ (aq) + 3 H2O (l)', 'aluminiumoxide met zuur'], ['Mg(OH)2 (s) + 2 H^+ (aq) -> Mg^2+ (aq) + 2 H2O (l)', 'maagzuurremmer met zuur'],
  ],
  v: [
    ['C5H12 + 8 O2 -> 5 CO2 + 6 H2O'], ['C7H16 + 11 O2 -> 7 CO2 + 8 H2O'], ['C4H8 + 6 O2 -> 4 CO2 + 4 H2O'], ['C3H4 + 4 O2 -> 3 CO2 + 2 H2O'], ['C7H8 + 9 O2 -> 7 CO2 + 4 H2O'],
    ['CH2O + O2 -> CO2 + H2O'], ['2 C2H4O + 5 O2 -> 4 CO2 + 4 H2O'], ['C3H6O + 4 O2 -> 3 CO2 + 3 H2O'], ['2 C3H8O + 9 O2 -> 6 CO2 + 8 H2O'], ['C2H4O2 + 2 O2 -> 2 CO2 + 2 H2O'],
    ['2 C2H6O2 + 5 O2 -> 4 CO2 + 6 H2O'], ['2 C3H8O3 + 7 O2 -> 6 CO2 + 8 H2O'], ['C4H8O2 + 5 O2 -> 4 CO2 + 4 H2O'],
    ['2 CH4 + 3 O2 -> 2 CO + 4 H2O', 'CO'], ['2 C3H8 + 7 O2 -> 6 CO + 8 H2O', 'CO'], ['C2H6O + 2 O2 -> 2 CO + 3 H2O', 'CO'], ['CH4 + O2 -> C + 2 H2O', 'C'],
  ].map(([e, on]) => [e, on ? (on === 'CO' ? 'onvolledige verbranding, er ontstaat koolstofmono-oxide' : 'onvolledige verbranding, er ontstaat roet') : 'volledige verbranding']),
};
/* Welke producten? De eerste drie zijn echte denkfouten bij verbranden. */
export const PRODUCTEN = [['CO2', 'H2O'], ['CO', 'H2O'], ['C', 'H2O'], ['CO2', 'H2']];
export const lading = f => { const m = String(f).match(/\^(\d*)([+-])$/); return m ? (m[1] ? +m[1] : 1) * (m[2] === '+' ? 1 : -1) : 0; };
export const toonLading = n => n === 0 ? '0' : n > 0 ? n + '+' : -n + '−';
/* Wat een leerling intypt: 2+, +2, 2−, -2 of 0 */
export function leesLading(t) { const s = String(t).trim().replace(/[−–—]/g, '-').replace(/\s/g, ''), m = s.match(/^([+-]?)(\d*)([+-]?)$/); if (!m || !s || (m[1] && m[3]) || (!m[2] && !m[1] && !m[3])) return NaN; const n = m[2] ? +m[2] : 1; return (m[1] === '-' || m[3] === '-') ? -n || 0 : n; }
