// A4b.2 — regionale scèneprofielen. Zelfde contract en generator als het gematigde voorbeeld;
// alleen de profielwaarden verschillen. Alle vormen zijn schematisch: geen gemeten terrein,
// geen berekend weer. De koppeling met de rekenkern is daarom overal 'geen'.
import {fbm, kam, ruis2, glad, klem, rgb, meng, W} from './procedureel.mjs';

const diepVries = o => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(diepVries); } return o; };
const geenModel = ontbreekt => ({koppeling: 'geen', invoer: {}, ontbreekt});

// ====================================================================== AMAZONE
// Midden-Amazonië langs de Solimões: vlak laagland, brede bruine rivier (wit water vol slib),
// een kronkelmeer met donker water, overstroomd oeverbos en een gesloten kronendak.
const AM = {
  // Rivier dwars door het beeld (zoals op een schuine luchtfoto), met bochten.
  rivierD: x => .6 + .07 * Math.sin(x / 300 + .9) + .025 * Math.sin(x / 115 + 2),
  rivierB: x => .11 + .02 * Math.sin(x / 410),
  // Kronkelmeer: een afgesneden rivierbocht (hoefijzervorm) in de voorgrond.
  meer: (x, d) => { const dx = (x - 1150) / 300, dd = (d - .8) / .085, r = Math.hypot(dx, dd); return r < 1 && r > .55 && dd > -.3 ? Math.min(1 - r, r - .55) * 4.4 : 0; },
  meerRand: (x, d) => Math.hypot((x - 1150) / 300, (d - .8) / .085)
};
const amU = (x, d) => Math.abs(d - AM.rivierD(x)) / (AM.rivierB(x) / 2);
const amHoogte = (x, d) => {
  const golf = 24 * fbm(x / 260, d * 7) + 9 * fbm(x / 70, d * 30);
  const u = amU(x, d), m = AM.meer(x, d);
  return golf * glad(1.1, 3, u) * (1 - glad(0, .25, m)) + 2.5 * glad(1.0, 1.25, u) * (1 - glad(0, .2, m));
};
const AMAZONE = {
  id: 'amazone',
  status: 'ontwerp',
  geo: {locatie: 'amazone', omschrijving: 'Laagland van midden-Amazonië langs de Solimões'},
  illustratie: {
    weergave: 'Schematisch perspectief van een laagland met regenwoud. Vormen en afstanden zijn niet op schaal; geen gemeten terrein.',
    assets: {},
    geometrie: {soort: 'hoogteveld', spec: {horizon: 400, rijen: 340, macht: 1.45, schaal: .8, hoogte: amHoogte}},
    lucht: {soort: 'verloop', verloop: [[0, '#7fa9c4'], [.42, '#b7cdd3'], [.57, '#dfe6df'], [1, '#e9ece0']], zon: {x: 360, y: 150, straal: 320, kleur: '#fff7dd'}},
    zee: {aanwezig: false},
    kust: {aanwezig: false},
    terrein: {soort: 'hoogteveld', nevel: '#cdd9d3', nevelSterkte: .85, korrel: 12, licht: [.9, .6, .6],
      // Zandbanken alleen in de binnenbocht; elders donkere bosbodem onder het kronendak.
      kleur: (z, h, x, d, n) => { const u = amU(x, d), binnen = Math.cos(x / 290 + .9) * (d - AM.rivierD(x)) > 0; if (u < 1.45 && u > .9 && binnen) return meng(rgb('#d2bb91'), rgb('#a8956b'), n * .4); if (u < 1.25 && u > .9) return meng(rgb('#6d6145'), rgb('#4f4a33'), n); return meng(rgb('#1d361d'), rgb('#2b4727'), n); }},
    water: {soort: 'hoogteveld',
      plek: (x, d) => { const u = amU(x, d); if (u < 1) return {kern: 1 - u, ver: d < AM.rivierD(x)}; const m = AM.meer(x, d); return m > 0 ? {kern: m, stijl: 'meer', ver: AM.meerRand(x, d) > .78 === d < .8} : null; },
      // Wit water: lichtbruin door slib. Het kronkelmeer heeft helder, donker water.
      stijl: {rand: '#6e5634', midden: '#a9733e', glans: '#eadcc0', lucht: '#d3e0e2', spiegeling: .32, rimpel: .32, oeverspiegel: '#34482c', korrel: 3, nevel: '#cdd9d3', nevelSterkte: .8,
        varianten: {meer: {rand: '#34442e', midden: '#26322a', glans: '#b9cbc0', lucht: '#b3c8c4', spiegeling: .4, rimpel: .06, oeverspiegel: '#1c2a1c', korrel: 3}}}},
    vegetatie: {soort: 'hoogteveld-planten', pogingen: 30000, nevel: '#cdd9d3',
      sprites: {
        kroon: {vorm: 'kroon', b: 96, h: 96, varianten: 18, kleuren: ['#2f5a2a', '#3d6b2f', '#4f7a35', '#5f8a3a', '#356a3a', '#6e9440', '#45632c', '#2d4f2e', '#587d34']},
        reus: {vorm: 'reus', b: 140, h: 150, varianten: 5, kleuren: ['#4c7533', '#5f8640', '#3f6a33']},
        palm: {vorm: 'palm', b: 80, h: 110, varianten: 6, kleuren: ['#3f6d32', '#527c38']},
        bloei: {vorm: 'kroon', b: 96, h: 96, varianten: 2, kleuren: ['#d6b13c', '#c9a43a']}
      },
      kies: (x, d, z, h, n) => {
        const u = amU(x, d), mr = AM.meerRand(x, d); if (u < 1.12 || (mr > .5 && mr < 1.08)) return null;
        if (mr > .38 && mr < 1.3) return {soort: 'kroon', maat: 22 + 12 * n(6)};
        const t = n(5);
        // Oeverstrook: lagere palmen en oeverbos, zodat de rivier zichtbaar blijft.
        if (u < 1.9) return t < .45 ? {soort: 'palm', maat: 34 + 14 * n(6)} : {soort: 'kroon', maat: 24 + 10 * n(6)};
        if (t < .012) return {soort: 'reus', maat: 62 + 18 * n(6)};
        if (t < .02) return {soort: 'bloei', maat: 36 + 10 * n(6)};
        if (t < .03) return {soort: 'palm', maat: 40 + 12 * n(6)};
        return {soort: 'kroon', maat: 36 + 22 * n(6)};
      }},
    bodem: {soort: 'procedurele-lagen', basis: '#9a5432', dikte: 15, lagen: ['#3b2b1d', '#8d4a2a', '#a65b33', '#bb7a42', '#c99f62'], dek: ['#2f3b22', '#4a3a24'], steen: '#8a6a50', grondwater: [852, 900]}
  },
  model: geenModel(['convectie', 'energiebalans', 'verdamping en transpiratie', 'neerslag', 'rivierafvoer', 'bodemwater', 'seizoenen en ITCZ']),
  animatie: {
    weer: 'schematisch',
    overgangMs: 220,
    // Ochtend: losse stapelwolken boven het bos. Getekend, niet berekend. Een middagbui (convectiecel) volgt in A4b.3.
    wolken: [{x: 230, y: 230, schaal: 1.05}, {x: 610, y: 285, schaal: .75}, {x: 980, y: 215, schaal: 1.1}, {x: 1330, y: 270, schaal: .85}, {x: 1520, y: 190, schaal: .7}],
    buien: [],
    processen: {
      verdamping: {status: 'zoals-getekend', anker: [820, 470]},
      condensatie: {status: 'zoals-getekend', anker: [300, 150]},
      neerslag: {status: 'zoals-getekend', anker: [260, 330]},
      afstroming: {status: 'zoals-getekend', anker: [640, 700]},
      infiltratie: {status: 'zoals-getekend', anker: [1250, 790]},
      grondwater: {status: 'zoals-getekend', anker: [900, 870]},
      transpiratie: {status: 'zoals-getekend', anker: [1320, 520]}
    }
  },
  didactiek: {
    titel: 'Amazonegebied · tropisch regenwoud',
    afbakening: 'Schematisch landschap van midden-Amazonië. Wolken en regen zijn getekend, niet berekend. Er is hier geen berg die regen veroorzaakt; de regen ontstaat door opstijgende warme, vochtige lucht (convectie).',
    begroeiing: 'Een gesloten kronendak van loofbomen die het hele jaar groen zijn. Enkele reuzen steken erboven uit. Langs de rivier staan palmen en oeverbos dat in het natte seizoen onder water staat. Naaldbomen groeien hier niet.'
  }
};

// ====================================================================== SAHARA
// Fezzan (zuidwest-Libië): zandsteenplateau met steile rand en losse tafelbergen, een kale
// grindvlakte (reg), een zandzee met duinen (erg) en een droog rivierdal (wadi).
const SA = {
  // Plateaurand met uitlopers; bij het wadi snijdt een kloof diep in het plateau.
  rand: x => .26 + .16 * (fbm(x / 170, 3.1) - .5) + .04 * Math.sin(x / 120) - .12 * glad(90, 0, Math.abs(x - 430)),
  wadiX: d => 430 + 260 * glad(.18, 1, d) ** 1.2 + 170 * Math.sin(7 * d + .3) * d ** 1.2,
  wadiB: d => 6 + 95 * glad(.1, 1, d) ** 1.5,
  tafels: [[1130, .4, 95, .05], [250, .5, 70, .045], [820, .36, 60, .035]]
};
const saU = (x, d) => Math.abs(x - SA.wadiX(d)) / (SA.wadiB(d) / 2);
const saErg = (x, d) => glad(840, 1180, x) * glad(.44, .64, d);
const saPlateau = (x, d) => glad(SA.rand(x) + .035, SA.rand(x) - .004, d);
const saHoogte = (x, d) => {
  const vlak = 6 * fbm(x / 160, d * 10) + 2 * fbm(x / 25, d * 60);
  const top = 170 + 30 * fbm(x / 140, d * 6) + 5 * fbm(x / 30, d * 40);
  let h = vlak + (top - vlak) * saPlateau(x, d);
  for (const [tx, td, hoog, br] of SA.tafels) {
    const q = Math.hypot((x - tx) / (W * br * (.45 + d)), (d - td) / br);
    h = Math.max(h, vlak + hoog * glad(1.3, .82, q) ** 1.5 * (1 + .08 * (fbm(x / 20, d * 50) - .5)));
  }
  const e = saErg(x, d);
  if (e > 0) h += e * 70 * kam(x / 240 + d * 2.4, d * 6.5, 3) ** 1.7;
  return h - 4 * glad(1.3, .1, saU(x, d)) * (1 - saPlateau(x, d));
};
const SAHARA = {
  id: 'sahara',
  status: 'ontwerp',
  geo: {locatie: 'sahara', omschrijving: 'Fezzan, zuidwest-Libië: plateau, grindvlakte, zandzee en wadi'},
  illustratie: {
    weergave: 'Schematisch perspectief van een woestijn met plateau, grindvlakte en duinen. Vormen en afstanden zijn niet op schaal; geen gemeten terrein.',
    assets: {},
    geometrie: {soort: 'hoogteveld', spec: {horizon: 500, rijen: 320, macht: 1.55, schaal: 1, hoogte: saHoogte}},
    lucht: {soort: 'verloop', verloop: [[0, '#4f86bd'], [.45, '#9fc0d9'], [.66, '#e6e0cf'], [1, '#f1dfbf']], zon: {x: 1290, y: 110, straal: 300, kleur: '#ffffff'}},
    zee: {aanwezig: false},
    kust: {aanwezig: false},
    terrein: {soort: 'hoogteveld', nevel: '#e9d7b6', nevelSterkte: .78, korrel: 14, licht: [-.9, .5, .32, .58],
      kleur: (z, h, x, d, n) => {
        const e = saErg(x, d);
        if (z > 30 && e < .2) {
          // Zandsteen: donkere woestijnvernis bovenop, rode wanden met horizontale lagen, puin aan de voet.
          if (h < .9) return meng(rgb('#4c3223'), rgb('#6a4630'), n);
          const laag = Math.sin(z * .2 + fbm(x / 420, 1) * 1.2) > .25 ? .5 : 0;
          return meng(meng(rgb('#87492c'), rgb('#c0824f'), laag + n * .25), rgb('#6e4a35'), glad(60, 15, z) * .6);
        }
        const vlek = glad(.45, .7, fbm(x / 210, d * 6));
        const reg = meng(meng(rgb('#8d6a48'), rgb('#6e5139'), n > .8 ? 1 : n * .3), rgb('#c79a64'), vlek * .55);
        return meng(reg, meng(rgb('#d9984f'), rgb('#f1c27d'), klem(z / 70)), glad(.05, .35, e));
      }},
    water: {soort: 'hoogteveld',
      // Droog, vlechtend bed: lichte slibbanen tussen grindbanken. Geen water.
      plek: (x, d) => { if (saPlateau(x, d) > .5) return null; const u = saU(x, d), k = (1 - u) * (.3 + .7 * ruis2(x / 18, d * 90)); return u < 1 && k > .12 ? {kern: k, stijl: 'droog'} : null; },
      stijl: {rand: '#7d6247', midden: '#b99d74', nevel: '#e9d7b6', nevelSterkte: .78, korrel: 16,
        varianten: {droog: {rand: '#7b6046', midden: '#b79b72'}}}},
    vegetatie: {soort: 'hoogteveld-planten', pogingen: 12000, nevel: '#ead8b6',
      sprites: {
        acacia: {vorm: 'acacia', b: 130, h: 90, varianten: 5, kleuren: ['#6f6f48', '#7b7a52', '#646441']},
        struik: {vorm: 'struik', b: 60, h: 40, varianten: 5, kleuren: ['#7d7a50', '#8a8459', '#6c6c45']},
        pol: {vorm: 'pol', b: 50, h: 40, varianten: 5, kleuren: ['#c2a873', '#b39a66', '#cbb27e']},
        steen: {vorm: 'steen', b: 50, h: 30, varianten: 5, kleuren: ['#5d3e2c', '#6e4a34', '#4e3426']}
      },
      kies: (x, d, z, h, n) => {
        const u = saU(x, d), e = saErg(x, d), t = n(5);
        if (saPlateau(x, d) > .3) return null;
        if (u < 2.4 && u > .85) {
          if (t < .012) return {soort: 'acacia', maat: 46 + 18 * n(6)};
          if (t < .05) return {soort: 'struik', maat: 16 + 10 * n(6)};
          if (t < .11) return {soort: 'pol', maat: 13 + 8 * n(6)};
          return null;
        }
        if (e > .15 || z > 30) return null;
        if (t < .03) return {soort: 'steen', maat: 9 + 8 * n(6)};
        if (t < .033) return {soort: 'pol', maat: 10 + 5 * n(6)};
        return null;
      }},
    bodem: {soort: 'procedurele-lagen', basis: '#a8714a', dikte: 15, lagen: ['#d9b27a', '#c99b62', '#a8714a', '#8f5c3c', '#7b5240'], dek: ['#e0bb82', '#c9a06a'], steen: '#7a5a44', grondwater: [878, 900]}
  },
  model: geenModel(['dalende lucht en hogedruk', 'potentiële en werkelijke verdamping', 'bodemwater', 'zeldzame buien', 'grondwatervoorraad']),
  animatie: {
    weer: 'geen',
    overgangMs: 220,
    wolken: [],
    buien: [],
    processen: {
      verdamping: {status: 'zeldzaam', anker: [560, 640]},
      condensatie: {status: 'zeldzaam', anker: [700, 160]},
      neerslag: {status: 'zeldzaam', anker: [700, 260]},
      afstroming: {status: 'zeldzaam', anker: [520, 600]},
      infiltratie: {status: 'zeldzaam', anker: [760, 790]},
      grondwater: {status: 'zoals-getekend', anker: [900, 885]},
      transpiratie: {status: 'zeldzaam', anker: [640, 690]}
    }
  },
  didactiek: {
    titel: 'Sahara · hete woestijn',
    afbakening: 'Schematisch landschap van de Fezzan. Er wordt niets berekend. Meestal is de lucht hier wolkenloos; regen valt zelden. Het wadi is een droog rivierdal dat alleen na een zeldzame bui even water voert.',
    begroeiing: 'Bijna geen planten. Alleen in het droge rivierdal staan enkele acacia\'s, struiken en grassen; daar blijft na een bui het langst water in de grond. Op de duinen, de grindvlakte en het plateau groeit vrijwel niets.'
  }
};

export const REGIOSCENES = Object.freeze([diepVries(AMAZONE), diepVries(SAHARA)]);
// Alleen voor tests: rivier- en wadilijn als functie van de diepte.
export const _vormen = {AM, SA, amU, saU, saErg};
