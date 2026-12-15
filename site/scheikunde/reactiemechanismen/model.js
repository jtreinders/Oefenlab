/* =====================================================================
   Reactiemechanismen (vwo) – het model
   Elk mechanisme is een rij stappen. Een stap heeft een toestand vóór en
   na, plus elektronenpijlen. Deeltjes zijn kleine lewisstructuren:
   koolstofgroepen verkort (CH₃, CH₂), vrije elektronenparen alleen op
   halogeen- en zuurstofatomen.
   ===================================================================== */

export const kies = a => a[Math.floor(Math.random() * a.length)];
export const hussel = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ---------------------------------------------------------------------
   Deeltjes. atomen: [id, label, x, y, {lp: [hoeken], q: '+'|'−', rad: hoek}]
   hoek in graden: 0 = rechts, 90 = boven. bindingen: [id1, id2, orde]
   --------------------------------------------------------------------- */
const D = (naam, atomen, bindingen = []) => ({naam, atomen: atomen.map(([id, l, x, y, o = {}]) => ({id, l, x, y, ...o})), bindingen});

export const DEELTJES = {
  // radicaalreactie
  Cl2: D('chloor', [['a', 'Cl', 0, 0, {lp: [90, 180, 270]}], ['b', 'Cl', 54, 0, {lp: [90, 0, 270]}]], [['a', 'b', 1]]),
  Clrad: D('chloorradicaal', [['a', 'Cl', 0, 0, {lp: [90, 180, 270], rad: 0}]]),
  CH4: D('methaan', [['c', 'C', 0, 0], ['h1', 'H', 0, -44], ['h2', 'H', -44, 0], ['h3', 'H', 0, 44], ['h4', 'H', 44, 0]], [['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1], ['c', 'h4', 1]]),
  CH3rad: D('methylradicaal', [['c', 'C', 0, 0, {rad: 0}], ['h1', 'H', 0, -44], ['h2', 'H', -44, 0], ['h3', 'H', 0, 44]], [['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1]]),
  /* gespiegelde radicalen voor de pijlen in propagatie en terminatie: het losse elektron wijst naar de buurman */
  ClradL: D('chloorradicaal', [['a', 'Cl', 0, 0, {lp: [90, 0, 270], rad: 180}]]),
  CH3radR: D('methylradicaal', [['c', 'C', 0, 0, {rad: 180}], ['h1', 'H', 0, -44], ['h2', 'H', 44, 0], ['h3', 'H', 0, 44]], [['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1]]),
  HCl: D('waterstofchloride', [['h', 'H', 0, 0], ['a', 'Cl', 46, 0, {lp: [90, 0, 270]}]], [['h', 'a', 1]]),
  CH3Cl: D('chloormethaan', [['c', 'C', 0, 0], ['h1', 'H', 0, -44], ['h2', 'H', -44, 0], ['h3', 'H', 0, 44], ['a', 'Cl', 54, 0, {lp: [90, 0, 270]}]], [['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1], ['c', 'a', 1]]),
  C2H6: D('ethaan', [['c1', 'CH₃', 0, 0], ['c2', 'CH₃', 74, 0]], [['c1', 'c2', 1]]),
  // ionaire additie
  etheen: D('etheen', [['c1', 'H₂C', 0, 0], ['c2', 'CH₂', 76, 0]], [['c1', 'c2', 2]]),
  Br2: D('broom', [['a', 'Br', 0, 0, {lp: [90, 180, 270]}], ['b', 'Br', 58, 0, {lp: [90, 0, 270]}]], [['a', 'b', 1]]),
  kation1: D('carbokation', [['c1', 'H₂C', 0, 0, {q: '+'}], ['c2', 'CH₂', 76, 0], ['a', 'Br', 76, 58, {lp: [0, 180, 270]}]], [['c1', 'c2', 1], ['c2', 'a', 1]]),
  Brmin: D('bromide-ion', [['a', 'Br', 0, 0, {lp: [0, 90, 180, 270], q: '−'}]]),
  Clmin: D('chloride-ion', [['a', 'Cl', 0, 0, {lp: [0, 90, 180, 270], q: '−'}]]),
  dibroomethaan: D('1,2-dibroomethaan', [['b', 'Br', 0, 58, {lp: [0, 180, 270]}], ['c1', 'H₂C', 0, 0], ['c2', 'CH₂', 76, 0], ['a', 'Br', 76, 58, {lp: [0, 180, 270]}]], [['c1', 'c2', 1], ['c2', 'a', 1], ['c1', 'b', 1]]),
  broomchloorethaan: D('1-broom-2-chloorethaan', [['b', 'Cl', 0, 58, {lp: [0, 180, 270]}], ['c1', 'H₂C', 0, 0], ['c2', 'CH₂', 76, 0], ['a', 'Br', 76, 58, {lp: [0, 180, 270]}]], [['c1', 'c2', 1], ['c2', 'a', 1], ['c1', 'b', 1]]),
  propeen: D('propeen', [['c1', 'H₂C', 0, 0], ['c2', 'CH', 76, 0], ['c3', 'CH₃', 150, 0]], [['c1', 'c2', 2], ['c2', 'c3', 1]]),
  HBr: D('waterstofbromide', [['h', 'H', 0, 0], ['a', 'Br', 50, 0, {lp: [90, 0, 270]}]], [['h', 'a', 1]]),
  kation2: D('carbokation', [['c1', 'H₃C', 0, 0], ['c2', 'CH', 76, 0, {q: '+'}], ['c3', 'CH₃', 150, 0]], [['c1', 'c2', 1], ['c2', 'c3', 1]]),
  broompropaan: D('2-broompropaan', [['c1', 'H₃C', 0, 0], ['c2', 'CH', 76, 0], ['c3', 'CH₃', 150, 0], ['a', 'Br', 76, 58, {lp: [0, 180, 270]}]], [['c1', 'c2', 1], ['c2', 'c3', 1], ['c2', 'a', 1]]),
  // 1,4-additie
  butadieen: D('buta-1,3-dieen', [['c1', 'H₂C', 0, 0], ['c2', 'CH', 72, 0], ['c3', 'CH', 144, 0], ['c4', 'CH₂', 216, 0]], [['c1', 'c2', 2], ['c2', 'c3', 1], ['c3', 'c4', 2]]),
  kation3: D('carbokation', [['a', 'Br', 0, 58, {lp: [0, 180, 270]}], ['c1', 'H₂C', 0, 0], ['c2', 'CH', 72, 0, {q: '+'}], ['c3', 'CH', 144, 0], ['c4', 'CH₂', 216, 0]], [['c1', 'a', 1], ['c1', 'c2', 1], ['c2', 'c3', 1], ['c3', 'c4', 2]]),
  kation4: D('carbokation', [['a', 'Br', 0, 58, {lp: [0, 180, 270]}], ['c1', 'H₂C', 0, 0], ['c2', 'CH', 72, 0], ['c3', 'CH', 144, 0], ['c4', 'CH₂', 216, 0, {q: '+'}]], [['c1', 'a', 1], ['c1', 'c2', 1], ['c2', 'c3', 2], ['c3', 'c4', 1]]),
  dibroombuteen14: D('1,4-dibroombut-2-een', [['a', 'Br', 0, 58, {lp: [0, 180, 270]}], ['c1', 'H₂C', 0, 0], ['c2', 'CH', 72, 0], ['c3', 'CH', 144, 0], ['c4', 'CH₂', 216, 0], ['b', 'Br', 216, 58, {lp: [0, 180, 270]}]], [['c1', 'a', 1], ['c1', 'c2', 1], ['c2', 'c3', 2], ['c3', 'c4', 1], ['c4', 'b', 1]]),
  // nucleofiele substitutie
  OHmin: D('hydroxide-ion', [['h', 'H', 0, 0], ['o', 'O', 40, 0, {lp: [90, 0, 270], q: '−'}]], [['h', 'o', 1]]),
  CH3Cl_r: D('chloormethaan', [['c', 'C', 0, 0], ['h1', 'H', 0, -44], ['h2', 'H', 0, 44], ['h3', 'H', -40, -20], ['a', 'Cl', 56, 0, {lp: [90, 0, 270]}]], [['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1], ['c', 'a', 1]]),
  methanol: D('methanol', [['h', 'H', -76, 0], ['o', 'O', -40, 0, {lp: [90, 270]}], ['c', 'C', 0, 0], ['h1', 'H', 0, -44], ['h2', 'H', 0, 44], ['h3', 'H', 40, 0]], [['h', 'o', 1], ['o', 'c', 1], ['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1]]),
  tBuBr: D('2-broom-2-methylpropaan', [['c', 'C', 0, 0], ['m1', 'CH₃', 0, -48], ['m2', 'CH₃', -62, 0], ['m3', 'CH₃', 0, 48], ['a', 'Br', 58, 0, {lp: [90, 0, 270]}]], [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1], ['c', 'a', 1]]),
  tBuPlus: D('carbokation', [['c', 'C', 0, 0, {q: '+'}], ['m1', 'CH₃', 0, -48], ['m2', 'CH₃', -62, 0], ['m3', 'CH₃', 0, 48]], [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1]]),
  tBuOH: D('2-methylpropaan-2-ol', [['c', 'C', 0, 0], ['m1', 'CH₃', 0, -48], ['m2', 'CH₃', -62, 0], ['m3', 'CH₃', 0, 48], ['o', 'O', 52, 0, {lp: [90, 270]}], ['h', 'H', 90, 0]], [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1], ['c', 'o', 1], ['o', 'h', 1]]),
};

/* Pijl: van = ['bind', deeltje, id1, id2] of ['lp', deeltje, id, hoek] of ['rad', deeltje, id];
   naar = ['atoom', deeltje, id] of ['tussen', deeltje1, id1, deeltje2, id2].
   deeltje = index in de rij 'voor' (alleen deeltjes tellen, geen + of pijl). half = vishaakpijl (één elektron). */
const P = (van, naar, o = {}) => ({van, naar, ...o});

/* ---------------------------------------------------------------------
   Mechanismen
   --------------------------------------------------------------------- */
export const MECHANISMEN = [
  {id: 'radicaal', titel: 'Radicaalsubstitutie: methaan + chloor', kort: 'radicaalsubstitutie', soort: 'radicaal',
    vergelijking: 'CH₄ + Cl₂ → CH₃Cl + HCl (onder invloed van licht)',
    stappen: [
      {fase: 'initiatie', voor: ['Cl2'], na: ['Clrad', 'Clrad'], boven: 'licht',
        pijlen: [P(['bind', 0, 'a', 'b'], ['atoom', 0, 'a'], {half: true, buig: 1}), P(['bind', 0, 'a', 'b'], ['atoom', 0, 'b'], {half: true, buig: -1})],
        tekst: 'Licht splitst de Cl–Cl-binding. Elk chlooratoom krijgt één elektron van het bindende paar: <b>homolytische splitsing</b>. Er ontstaan twee <b>radicalen</b>: deeltjes met een ongepaard elektron.'},
      {fase: 'propagatie', voor: ['CH4', 'ClradL'], na: ['CH3rad', 'HCl'],
        pijlen: [P(['bind', 0, 'c', 'h4'], ['atoom', 0, 'c'], {half: true, buig: 1}), P(['bind', 0, 'c', 'h4'], ['tussen', 0, 'h4', 1, 'a'], {half: true, laag: true}), P(['rad', 1, 'a'], ['tussen', 0, 'h4', 1, 'a'], {half: true, buig: -1})],
        tekst: 'Een chloorradicaal neemt een H-atoom van methaan over. Er ontstaat HCl en een nieuw radicaal: het methylradicaal. Het aantal radicalen blijft gelijk: de <b>kettingreactie</b> loopt door.'},
      {fase: 'propagatie', voor: ['CH3rad', 'Cl2'], na: ['CH3Cl', 'Clrad'],
        pijlen: [P(['rad', 0, 'c'], ['tussen', 0, 'c', 1, 'a'], {half: true, buig: 1}), P(['bind', 1, 'a', 'b'], ['tussen', 0, 'c', 1, 'a'], {half: true, laag: true}), P(['bind', 1, 'a', 'b'], ['atoom', 1, 'b'], {half: true, buig: 1})],
        tekst: 'Het methylradicaal reageert met een chloormolecuul. Er ontstaat chloormethaan en weer een chloorradicaal. Dat kan opnieuw met methaan reageren.'},
      {fase: 'terminatie', voor: ['CH3rad', 'CH3radR'], na: ['C2H6'],
        pijlen: [P(['rad', 0, 'c'], ['tussen', 0, 'c', 1, 'c'], {half: true, buig: 1}), P(['rad', 1, 'c'], ['tussen', 0, 'c', 1, 'c'], {half: true, laag: true})],
        tekst: 'Twee radicalen vormen samen een binding: de keten stopt. Zo ontstaat ook ethaan als bijproduct. Andere terminatiestappen: Cl· + Cl· → Cl₂ en CH₃· + Cl· → CH₃Cl.'},
    ]},
  {id: 'additie-br2', titel: 'Ionaire additie: broom aan etheen', kort: 'ionaire additie', soort: 'additie',
    vergelijking: 'C₂H₄ + Br₂ → C₂H₄Br₂ (1,2-dibroomethaan)',
    stappen: [
      {fase: 'stap 1', voor: ['etheen', 'Br2'], na: ['kation1', 'Brmin'],
        pijlen: [P(['bind', 0, 'c1', 'c2'], ['tussen', 0, 'c2', 1, 'a'], {buig: 1}), P(['bind', 1, 'a', 'b'], ['atoom', 1, 'b'], {buig: 1})],
        tekst: 'Het elektronenpaar van de dubbele binding (veel negatieve lading) trekt aan een broomatoom. Er ontstaat een binding tussen C en Br. Tegelijk gaat het bindende paar van Br–Br helemaal naar het andere broomatoom: <b>heterolytische splitsing</b>. Er ontstaan een <b>carbokation</b> en een bromide-ion.'},
      {fase: 'stap 2', voor: ['kation1', 'Brmin'], na: ['dibroomethaan'],
        pijlen: [P(['lp', 1, 'a', 90], ['atoom', 0, 'c1'], {buig: 1})],
        tekst: 'Het bromide-ion heeft vrije elektronenparen: het is een <b>nucleofiel</b>. Het valt het positieve C-atoom aan (het <b>elektrofiel</b>). Een vrij elektronenpaar wordt de nieuwe C–Br-binding.'},
    ]},
  {id: 'additie-nacl', titel: 'Additie in een oplossing met chloride-ionen', kort: 'additie met een ander nucleofiel', soort: 'additie',
    vergelijking: 'C₂H₄ + Br₂ in een NaCl-oplossing → ook BrCH₂–CH₂Cl',
    stappen: [
      {fase: 'stap 1', voor: ['etheen', 'Br2'], na: ['kation1', 'Brmin'],
        pijlen: [P(['bind', 0, 'c1', 'c2'], ['tussen', 0, 'c2', 1, 'a'], {buig: 1}), P(['bind', 1, 'a', 'b'], ['atoom', 1, 'b'], {buig: 1})],
        tekst: 'De eerste stap is hetzelfde: er ontstaat een carbokation.'},
      {fase: 'stap 2', voor: ['kation1', 'Clmin'], na: ['broomchloorethaan'],
        pijlen: [P(['lp', 1, 'a', 90], ['atoom', 0, 'c1'], {buig: 1})],
        tekst: 'In de oplossing zitten ook chloride-ionen. Ook die zijn een nucleofiel. Valt een Cl⁻ het carbokation aan, dan ontstaat 1-broom-2-chloorethaan. Er ontstaat géén 1,2-dichloorethaan: het eerste deeltje moet altijd een broomatoom zijn. Dit is een bewijs dat de reactie in twee stappen verloopt.'},
    ]},
  {id: 'additie-hbr', titel: 'Ionaire additie: waterstofbromide aan propeen', kort: 'additie van HBr', soort: 'additie',
    vergelijking: 'C₃H₆ + HBr → C₃H₇Br',
    stappen: [
      {fase: 'stap 1', voor: ['propeen', 'HBr'], na: ['kation2', 'Brmin'],
        pijlen: [P(['bind', 0, 'c1', 'c2'], ['tussen', 0, 'c1', 1, 'h'], {buig: 1}), P(['bind', 1, 'h', 'a'], ['atoom', 1, 'a'], {buig: 1})],
        tekst: 'Het elektronenpaar van de dubbele binding vormt een binding met het H-atoom van HBr (het H-atoom is δ+). Het bindende paar van H–Br gaat naar Br: er ontstaan een carbokation en Br⁻. Komt het H-atoom aan het middelste C-atoom, dan ontstaat een ander carbokation en uiteindelijk 1-broompropaan.'},
      {fase: 'stap 2', voor: ['kation2', 'Brmin'], na: ['broompropaan'],
        pijlen: [P(['lp', 1, 'a', 90], ['atoom', 0, 'c2'], {buig: 1})],
        tekst: 'Het bromide-ion valt het positieve C-atoom aan: 2-broompropaan. Bij deze additie zijn dus twee producten mogelijk: 2-broompropaan en 1-broompropaan. In de praktijk ontstaat vooral 2-broompropaan.'},
    ]},
  {id: 'additie-14', titel: '1,4-additie: broom aan buta-1,3-dieen', kort: '1,4-additie', soort: 'additie',
    vergelijking: 'C₄H₆ + Br₂ → 1,4-dibroombut-2-een (en 3,4-dibroombut-1-een)',
    stappen: [
      {fase: 'stap 1', voor: ['butadieen', 'Br2'], na: ['kation3', 'Brmin'],
        pijlen: [P(['bind', 0, 'c1', 'c2'], ['tussen', 0, 'c1', 1, 'a'], {buig: 1}), P(['bind', 1, 'a', 'b'], ['atoom', 1, 'b'], {buig: 1})],
        tekst: 'Eén dubbele binding reageert met Br₂. De positieve lading komt op C2, naast de andere dubbele binding.'},
      {fase: 'lading verschuift', voor: ['kation3'], na: ['kation4'], resonantie: true,
        pijlen: [P(['bind', 0, 'c3', 'c4'], ['tussen', 0, 'c2', 0, 'c3'], {buig: 1})],
        tekst: 'Het elektronenpaar van de C3=C4-binding kan opschuiven naar C2–C3. Dan zit de positieve lading op C4. De lading is dus verdeeld over C2 en C4: het ion is één deeltje dat je met twee grensstructuren tekent.'},
      {fase: 'stap 2', voor: ['kation4', 'Brmin'], na: ['dibroombuteen14'],
        pijlen: [P(['lp', 1, 'a', 90], ['atoom', 0, 'c4'], {buig: 1})],
        tekst: 'Valt Br⁻ C4 aan, dan ontstaat 1,4-dibroombut-2-een: <b>1,4-additie</b>. De dubbele binding zit nu in het midden. Valt Br⁻ C2 aan, dan ontstaat 3,4-dibroombut-1-een (1,2-additie). Beide producten ontstaan.'},
    ]},
  {id: 'sn-een', titel: 'Nucleofiele substitutie in één stap', kort: 'nucleofiele substitutie', soort: 'substitutie',
    vergelijking: 'CH₃Cl + OH⁻ → CH₃OH + Cl⁻',
    stappen: [
      {fase: 'één stap', voor: ['OHmin', 'CH3Cl_r'], na: ['methanol', 'Clmin'],
        pijlen: [P(['lp', 0, 'o', 0], ['atoom', 1, 'c'], {buig: 1, laag: true}), P(['bind', 1, 'c', 'a'], ['atoom', 1, 'a'], {buig: 1})],
        tekst: 'Het C-atoom naast Cl is δ+, want chloor trekt aan het bindende elektronenpaar. Het hydroxide-ion (nucleofiel) valt dat C-atoom aan met een vrij elektronenpaar. Tegelijk gaat het C–Cl-elektronenpaar naar chloor: Cl⁻ komt vrij. Alles gebeurt in één stap.'},
    ]},
  {id: 'sn-twee', titel: 'Substitutie via een carbokation', kort: 'substitutie in twee stappen', soort: 'substitutie',
    vergelijking: '(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻',
    stappen: [
      {fase: 'stap 1 (langzaam)', voor: ['tBuBr'], na: ['tBuPlus', 'Brmin'], langzaam: true,
        pijlen: [P(['bind', 0, 'c', 'a'], ['atoom', 0, 'a'], {buig: 1})],
        tekst: 'De C–Br-binding splitst heterolytisch: er ontstaan een carbokation en Br⁻. Dit gaat langzaam. Deze stap is de <b>snelheidsbepalende stap</b>: de snelheid van de hele reactie hangt alleen af van de concentratie van (CH₃)₃CBr.'},
      {fase: 'stap 2 (snel)', voor: ['OHmin', 'tBuPlus'], na: ['tBuOH'],
        pijlen: [P(['lp', 0, 'o', 0], ['atoom', 1, 'c'], {buig: 1, laag: true})],
        tekst: 'Het hydroxide-ion valt het carbokation aan. Dat gaat snel. Meer OH⁻ toevoegen maakt de reactie daarom niet sneller.'},
    ]},
];
export const mech = id => MECHANISMEN.find(m => m.id === id);

/* ---------------------------------------------------------------------
   Begrippen
   --------------------------------------------------------------------- */
export const BEGRIPPEN = [
  {b: 'radicaal', d: 'deeltje met een ongepaard elektron'},
  {b: 'nucleofiel', d: 'deeltje met een vrij elektronenpaar dat een positief (δ+) atoom aanvalt'},
  {b: 'elektrofiel', d: 'deeltje of atoom met een tekort aan elektronen (positief of δ+) dat elektronen aantrekt'},
  {b: 'homolytische splitsing', d: 'een binding breekt en elk atoom krijgt één elektron'},
  {b: 'heterolytische splitsing', d: 'een binding breekt en één atoom krijgt het hele elektronenpaar'},
  {b: 'carbokation', d: 'positief ion met de lading op een koolstofatoom'},
  {b: 'snelheidsbepalende stap', d: 'de langzaamste stap van een mechanisme'},
  {b: 'elektronenpijl', d: 'geeft aan waar een elektronenpaar naartoe gaat'},
];

/* Fasen van de radicaalreactie, met vergelijkingen in tekst */
export const RADICAALSTAPPEN = [
  {v: 'Cl₂ → 2 Cl·', f: 'initiatie'},
  {v: 'Br₂ → 2 Br·', f: 'initiatie'},
  {v: 'CH₄ + Cl· → CH₃· + HCl', f: 'propagatie'},
  {v: 'CH₃· + Cl₂ → CH₃Cl + Cl·', f: 'propagatie'},
  {v: 'C₂H₆ + Cl· → C₂H₅· + HCl', f: 'propagatie'},
  {v: 'C₂H₅· + Br₂ → C₂H₅Br + Br·', f: 'propagatie'},
  {v: 'CH₃Cl + Cl· → CH₂Cl· + HCl', f: 'propagatie'},
  {v: 'Cl· + Cl· → Cl₂', f: 'terminatie'},
  {v: 'CH₃· + Cl· → CH₃Cl', f: 'terminatie'},
  {v: 'CH₃· + CH₃· → C₂H₆', f: 'terminatie'},
  {v: 'C₂H₅· + Br· → C₂H₅Br', f: 'terminatie'},
];
/* Stap aanvullen: wat ontstaat er? */
export const AANVULLEN = [
  {v: 'CH₃· + Cl₂ →', g: 'CH₃Cl + Cl·', f: ['CH₃Cl + HCl', 'CH₄ + Cl·', 'CH₃Cl₂·']},
  {v: 'CH₄ + Cl· →', g: 'CH₃· + HCl', f: ['CH₃Cl + H·', 'CH₄Cl·', 'CH₃Cl + HCl']},
  {v: 'C₂H₆ + Br· →', g: 'C₂H₅· + HBr', f: ['C₂H₅Br + H·', 'C₂H₆Br·', 'C₂H₅Br + HBr']},
  {v: 'C₂H₅· + Cl₂ →', g: 'C₂H₅Cl + Cl·', f: ['C₂H₅Cl + HCl', 'C₂H₆ + Cl·', 'C₂H₅Cl₂·']},
  {v: 'CH₃· + CH₃· →', g: 'C₂H₆', f: ['2 CH₄', 'C₂H₄ + H₂', 'CH₃–CH₃·']},
  {v: 'Cl₂ + licht →', g: '2 Cl·', f: ['Cl⁺ + Cl⁻', 'Cl₂·', '2 Cl⁻']},
];
