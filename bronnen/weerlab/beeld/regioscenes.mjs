// A4b.2 — regionale scèneprofielen. Zelfde contract en generator als het gematigde voorbeeld;
// alleen de profielwaarden verschillen. Alle vormen zijn schematisch: geen gemeten terrein,
// geen berekend weer. De koppeling met de rekenkern is daarom overal 'geen'.
import {fbm, kam, ruis2, glad, klem, rgb, meng, W} from './procedureel.mjs';

const diepVries = o => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(diepVries); } return o; };
const geenModel = ontbreekt => ({koppeling: 'geen', invoer: {}, ontbreekt});

// ====================================================================== AMAZONE
// Midden-Amazonië langs de Solimões: vlak laagland, brede bruine rivier (wit water vol slib),
// een meer in de uiterwaarden met donker water, overstroomd oeverbos en een gesloten kronendak.
const AM = {
  // Rivier dwars door het beeld (zoals op een schuine luchtfoto), met bochten.
  rivierD: x => .6 + .07 * Math.sin(x / 300 + .9) + .025 * Math.sin(x / 115 + 2),
  rivierB: x => .11 + .02 * Math.sin(x / 410) + .008 * (fbm(x / 83, 4.7) - .5),
  // Meer in de uiterwaarden (várzea): langgerekt, ondiep, met donker water, in de voorgrond.
  meer: (x, d) => { const dx = (x - 1150) / 300, dd = (d - .8) / .07, r = Math.hypot(dx, dd); return r < 1 ? 1 - r : 0; },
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
      plek: (x, d) => { const u = amU(x, d); if (u < 1) return {kern: 1 - u, ver: d < AM.rivierD(x), stijl: fbm(x / 240, d * 35) > .54 ? 'slib' : undefined}; const m = AM.meer(x, d); return m > 0 ? {kern: m, stijl: 'meer', ver: d < .8} : null; },
      // Wit water: lichtbruin door slib. Het kronkelmeer heeft helder, donker water.
      stijl: {rand: '#6e5634', midden: '#ac8757', glans: '#eadcc0', lucht: '#d3e0e2', spiegeling: .32, rimpel: .18, oeverspiegel: '#34482c', korrel: 3, nevel: '#cdd9d3', nevelSterkte: .8,
        varianten: {slib: {rand: '#756344', midden: '#bd9a65', glans: '#e4d9ba', lucht: '#cbd8d7', spiegeling: .25, rimpel: .15, oeverspiegel: '#34482c'}, meer: {rand: '#34442e', midden: '#26322a', glans: '#b9cbc0', lucht: '#b3c8c4', spiegeling: .4, rimpel: .06, oeverspiegel: '#1c2a1c', korrel: 3}}}},
    vegetatie: {soort: 'hoogteveld-planten', pogingen: 23000, nevel: '#cdd9d3',
      sprites: {
        kroon: {vorm: 'tropen-kroon', b: 160, h: 120, varianten: 32, kleuren: ['#2f5a2a', '#3d6b2f', '#4f7a35', '#5f8a3a', '#356a3a', '#6e9440', '#45632c', '#2d4f2e', '#587d34']},
        reus: {vorm: 'tropen-reus', b: 180, h: 180, varianten: 12, kleuren: ['#4c7533', '#5f8640', '#3f6a33']},
        palm: {vorm: 'palm', b: 80, h: 110, varianten: 6, kleuren: ['#3f6d32', '#527c38']},
        bloei: {vorm: 'tropen-kroon', b: 160, h: 120, varianten: 4, kleuren: ['#8b9951', '#a7a46a']}
      },
      kies: (x, d, z, h, n) => {
        const u = amU(x, d), mr = AM.meerRand(x, d); if (u < 1.12 || mr < 1.08) return null;
        if (mr < 1.35) return {soort: 'kroon', maat: 22 + 12 * n(6)};
        const t = n(5);
        // Oeverstrook: lagere palmen en oeverbos, zodat de rivier zichtbaar blijft.
        if (u < 1.9) return t < .16 ? {soort: 'palm', maat: 34 + 14 * n(6)} : {soort: 'kroon', maat: 23 + 23 * n(6)};
        if (t < .038) return {soort: 'reus', maat: 76 + 30 * n(6)};
        if (t < .046) return {soort: 'bloei', maat: 36 + 10 * n(6)};
        if (t < .06) return {soort: 'palm', maat: 40 + 12 * n(6)};
        return {soort: 'kroon', maat: 37 + 30 * n(6)};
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
  rand: x => .25 + .22 * (fbm(x / 145, 3.1) - .5) + .052 * Math.sin(x / 120) + .018 * Math.sin(x / 27) - .13 * glad(93, 0, Math.abs(x - 430)),
  // Wadi: grillige middenlijn (bocht plus ruis) en een dalbodem die per stuk breder en smaller wordt.
  wadiX: d => 430 + 260 * glad(.18, 1, d) ** 1.2 + 150 * Math.sin(6.3 * d + .3) * d ** 1.2 + 90 * (fbm(d * 4.5, 7.7) - .5) * d,
  wadiB: d => (8 + 230 * glad(.1, 1, d) ** 1.5) * (.65 + .7 * fbm(d * 5, 3.3)),
  tafels: [[1130, .4, 95, .05], [250, .5, 70, .045], [820, .36, 60, .035]]
};
const saU = (x, d) => Math.abs(x - SA.wadiX(d)) / (SA.wadiB(d) / 2);
// Rand van de zandzee: geen rechte lijn, maar een grillige zoom die met de diepte meeloopt.
const saErg = (x, d) => glad(840 + 140 * (fbm(d * 7, 1.1) - .5), 1180 + 120 * (fbm(d * 5, 2.2) - .5), x) * glad(.44, .64, d);
const saPlateau = (x, d) => glad(SA.rand(x) + .035, SA.rand(x) - .004, d);
// Vlechtend bed: drie droge geulen die binnen de dalbodem slingeren en elkaar kruisen.
// Een geul verdwijnt plaatselijk onder zand (splitsen en samenkomen).
const GEULEN = [[0, 9.5, .2, 1], [1, 13, 2.1, .8], [2, 7.2, 4.4, .65]];
function saGeul(x, d) {
  if (d < .2) return 0;
  const m = SA.wadiX(d), b = SA.wadiB(d) / 2, w = (1.2 + 9 * d ** 1.6) * (.6 + .8 * fbm(d * 9, 8.8));
  let k = 0;
  for (const [i, f, fase, sterkte] of GEULEN) {
    const c = m + b * .72 * (.75 * Math.sin(d * f + fase) + .5 * (fbm(d * 8, i * 3.7) - .5));
    const aan = glad(.32, .5, fbm(d * 6, i * 5.1 + 1)) * sterkte;
    k = Math.max(k, aan * (1 - Math.abs(x - c) / (w * (.7 + .6 * fbm(d * 20, i)))));
  }
  return k;
}
// Zijgeulen (erosiegeulen) van de plateauvoet naar het dal: kronkelend, stroomopwaarts smaller,
// met een zijtak. Paden in (x, d·900) met een omhullend vak, zodat het rekenen snel blijft.
const ZIJGEULEN = (() => {
  const paden = [];
  const start = [[230, .5, 1], [340, .46, 1], [640, .47, -1], [800, .52, -1], [900, .62, -1], [140, .64, 1]];
  for (const [x0, d0, kant] of start) {
    const pad = [];
    let x = x0, d = d0, slinger = 0;
    for (let k = 0; k < 90 && d < .99; k++) {
      pad.push([x, d * 900, k]);
      const doel = SA.wadiX(d) - kant * SA.wadiB(d) * .42;
      if (Math.abs(doel - x) < 5) break;
      slinger += 16 * (fbm(k * .55, x0 * .01) - .5);
      slinger *= .8;
      x += (doel - x) * .06 + slinger;
      d += .006;
    }
    const n = pad.length;
    for (const q of pad) q[2] = q[2] / Math.max(1, n - 1); // 0 = bron, 1 = monding
    paden.push(pad);
    if (n > 8) {
      const [tx, ty] = pad[Math.floor(n * .7)], tt = .7, tak = [];
      for (let k = 0; k <= 8; k++) { const f = 1 - k / 8; tak.push([tx + kant * 45 * f + 5 * Math.sin(k * 1.7), ty - 22 * f, .5 + (tt - .5) * (1 - f) + .02]); }
      paden.push(tak);
    }
  }
  // Alleen het laatste stuk vóór de monding telt; zo blijft het omhullende vak klein en het rekenen snel.
  return paden.map(pad => pad.filter((q, i) => q[2] >= .45 || (pad[i + 1] && pad[i + 1][2] >= .45))).filter(pad => pad.length > 1).map(pad => ({pad, x0: Math.min(...pad.map(q => q[0])) - 12, x1: Math.max(...pad.map(q => q[0])) + 12, y0: Math.min(...pad.map(q => q[1])) - 8, y1: Math.max(...pad.map(q => q[1])) + 8}));
})();
function saZijgeul(x, d) {
  const y = d * 900;
  let best = 0;
  for (const {pad, x0, x1, y0, y1} of ZIJGEULEN) {
    if (x < x0 || x > x1 || y < y0 || y > y1) continue;
    for (let i = 0; i < pad.length - 1; i++) {
      const [ax, ay, at] = pad[i], [bx, by, bt] = pad[i + 1];
      if (bt < .5) continue; // alleen het laatste stuk vóór de monding: korte aftakkingen
      if (y < Math.min(ay, by) - 6 || y > Math.max(ay, by) + 6) continue;
      const dx = bx - ax, dy = by - ay, t = klem(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1));
      const w = (1.6 + 6 * d ** 1.5) * glad(.5, 1, at + t * (bt - at));
      best = Math.max(best, 1 - Math.hypot(x - ax - t * dx, y - ay - t * dy) / w);
    }
  }
  return best;
}
const saHoogte = (x, d) => {
  const vlak = 6 * fbm(x / 160, d * 10) + 2 * fbm(x / 25, d * 60);
  const top = 120 + 109 * fbm(x / 250, 4.7) + 45 * fbm(x / 115, d * 6) + 21 * fbm(x / 37, d * 32);
  let h = vlak + (top - vlak) * saPlateau(x, d);
  for (const [tx, td, hoog, br] of SA.tafels) {
    const u=(x-tx)/(W*br*(.45+d)), v=(d-td)/br;
    const theta=Math.atan2(v,u);
    const rafel=.14*Math.sin(theta*3+td*14)+.13*Math.sin(theta*5+tx*.03)+.08*Math.sin(theta*9);
    const q=Math.hypot(u,v)/(1+rafel);
    const kammen=.85+.25*fbm(x/26,d*45);
    const afschuining=glad(1.48,.66,q)**1.25;
    const vrijVanWadi=glad(1.1,2.1,saU(x,d));
    h=Math.max(h,vlak+hoog*afschuining*kammen*vrijVanWadi);
  }
  const e = saErg(x, d);
  // Duinenvelden: verschillende golflengtes en een kleinere secundaire kam.
  // De erg blijft begrensd tot de bestaande zone, de reg blijft overwegend vlak.
  if (e > 0) {
    const hoofdkam = kam(x / 240 + d * 2.4, d * 6.5, 3) ** 1.7;
    const zijkam = kam(x / 105 - d * 1.6, d * 11, 2) ** 2;
    h += e * (57 * hoofdkam + 11 * zijkam);
  }
  // Wadi: dalbodem met afgekalfde, ongelijke oevers; geulen en zijgeulen iets dieper.
  const vrij = 1 - saPlateau(x, d), u = saU(x, d);
  const oever = 1.05 + .35 * (fbm(x / 30, d * 40) - .5);
  if (vrij < .01 || u > 4) return h; // ver van het dal: geen geulen, sneller rekenen
  return h - vrij * (6 * glad(oever + .25, oever - .15, u) + (u < 1 ? 2.5 * saGeul(x, d) : 0) + 1.2 * klem(saZijgeul(x, d) * 1.5));
};
const SAHARA = {
  id: 'sahara',
  status: 'ontwerp',
  geo: {locatie: 'sahara', omschrijving: 'Fezzan, zuidwest-Libië: plateau, grindvlakte, zandzee en wadi'},
  illustratie: {
    weergave: 'Schematisch perspectief van een woestijn met plateau, grindvlakte en duinen. Vormen en afstanden zijn niet op schaal; geen gemeten terrein.',
    assets: {materiaal: 'regionale-steen-diffuus'},
    geometrie: {soort: 'hoogteveld', spec: {horizon: 500, rijen: 320, macht: 1.55, schaal: 1, hoogte: saHoogte}},
    lucht: {soort: 'verloop', verloop: [[0, '#4f86bd'], [.45, '#9fc0d9'], [.66, '#e6e0cf'], [1, '#f1dfbf']], zon: {x: 1290, y: 110, straal: 300, kleur: '#ffffff'}},
    zee: {aanwezig: false},
    kust: {aanwezig: false},
    terrein: {soort: 'hoogteveld', nevel: '#e9d7b6', nevelSterkte: .78, korrel: 14, licht: [-.9, .5, .32, .58], wandInterpolatie: true,
      materiaal: (z,h,x,d) => (1 - glad(.07,.55,saErg(x,d))) * (.49 + .21 * glad(1,3,h)),
      kleur: (z, h, x, d, n) => {
        const e = saErg(x, d);
        if (z > 30 && e < .2) {
          // Zandsteen: donkere woestijnvernis bovenop, rode wanden met horizontale lagen, puin aan de voet.
          if (h < .9) return meng(rgb('#4c3223'), rgb('#6a4630'), n);
          // Zandsteenlagen: zachte banden die langs de wand in dikte en kleur wisselen (geen zigzag).
          const golf = Math.sin(z * .2 + fbm(x / 310, d * 7) * 1.6 + fbm(x / 90, 4.4) * .9);
          const spleet = glad(.78, .96, ruis2(x / 28 + z * .024, d * 14));
          const laag = .08 + .42 * glad(-.15, .45, golf) * (.6 + .4 * fbm(x / 140, 6.6));
          return meng(meng(rgb('#87492c'), rgb('#c0824f'), laag + n * .25), rgb('#6e4a35'), glad(60, 15, z) * .6 + .24 * spleet);
        }
        // Wadi: grindbanken met stenen op de dalbodem, donkere oeverrand, licht zand in de zijgeulen.
        const vrij = 1 - saPlateau(x, d), u = saU(x, d);
        if (vrij > .5 && u < 1.25) {
          if (u > .92) return meng(rgb('#6a4b33'), rgb('#83603f'), n);
          const grind = meng(meng(rgb('#b38f63'), rgb('#9a7854'), n), rgb('#5f4632'), n > .86 ? .75 : 0);
          return meng(grind, rgb('#d0b088'), .4 * glad(.4, .8, fbm(x / 40, d * 30)));
        }
        const zg = vrij > .5 && u < 4 ? saZijgeul(x, d) : 0;
        // Afwisseling van donkere steenwoestijn en warmere zandige afzettingen.
        const vlek = glad(.38, .72, fbm(x / 210, d * 6));
        const reg = meng(meng(rgb('#8d6a48'), rgb('#6e5139'), n > .8 ? 1 : n * .3), rgb('#c79a64'), vlek * .55);
        const rug = .5 + .5 * Math.sin(d * 280 + x / 43 + 4 * ruis2(x / 73, d * 31));
        const zand = meng(rgb('#c08345'), rgb('#f3c383'), .2 + .55 * klem(z / 70) + .18 * rug);
        const bodem = meng(reg, zand, glad(.05, .35, e));
        // Zijgeul: zand dat de laatste bui heeft afgezet; zacht ten opzichte van de reg.
        // Zijgeul: ingesneden, met schaduw aan de rand en wat afgezet zand in het midden.
        return zg > 0 ? meng(meng(bodem, rgb('#4f3a28'), .55 * glad(0, .45, zg)), rgb('#9c7d58'), .35 * glad(.6, 1, zg)) : bodem;
      }},
    water: {soort: 'hoogteveld',
      // Droog, vlechtend bed: alleen de geulen zijn 'water'-cellen, gevuld met licht slib. Geen water.
      plek: (x, d) => { if (saPlateau(x, d) > .5 || saU(x, d) > 1) return null; const k = saGeul(x, d); return k > .05 ? {kern: k, stijl: 'droog'} : null; },
      stijl: {rand: '#8a7054', midden: '#cdb48b', nevel: '#e9d7b6', nevelSterkte: .78, korrel: 11,
        varianten: {droog: {rand: '#8a7054', midden: '#cdb48b'}}}},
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
        // Planten op de oevers en grindbanken van het wadi, en schaars langs de zijgeulen.
        if (u < 2.2) {
          if (saGeul(x, d) > 0) return null;
          if (u > .8 && t < .016) return {soort: 'acacia', maat: 46 + 18 * n(6)};
          if (t < .05) return {soort: 'struik', maat: 15 + 10 * n(6)};
          if (t < .1) return {soort: 'pol', maat: 12 + 8 * n(6)};
          if (u < .9 && t < .16) return {soort: 'steen', maat: 7 + 6 * n(6)};
          return null;
        }
        if (e < .1 && saZijgeul(x, d) > .2 && t < .1) return t < .07 ? {soort: 'pol', maat: 9 + 5 * n(6)} : {soort: 'struik', maat: 11 + 6 * n(6)};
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


// ====================================================================== GRIEKENLAND
// Argolis (Peloponnesos): golf aan de linkerkant, smalle kustvlakte met olijfgaarden,
// heuvels met struikgewas (maquis), kalksteenbergen en een seizoensbeek die naar zee loopt.
const GR = {
  kustX: d => 250 + 430 * d ** 1.1 + 70 * Math.sin(d * 9 + 1) + 60 * (fbm(d * 14, 2.5) - .5) + 25 * (fbm(d * 60, 7) - .5),
  beekX: d => 1020 - 260 * glad(.3, 1, d) + 60 * Math.sin(d * 11),
  beekMond: () => .97
};
const grLand = (x, d) => (x - GR.kustX(d)) / 300;
const grHoogte = (x, d) => {
  const l = grLand(x, d);
  if (l < 0) return -6 + 4 * glad(-.15, 0, l);
  const bergen = 430 * glad(.35, 1.7, l) * (.45 + .35 * kam(x / 260, d * 4.5, 4) + .2 * kam(x / 95, d * 11, 3)) + 30 * fbm(x / 60, d * 30) * glad(.2, .8, l);
  const heuvels = 40 * fbm(x / 140, d * 9) * glad(.08, .5, l);
  const ver = 240 * glad(.085, .045, d) * (.45 + .55 * kam(x / 230, 7.7, 4)); // bergen aan de overkant van de golf
  const beek = 10 * glad(1.2, 0, Math.abs(x - GR.beekX(d)) / (8 + 40 * d)) * glad(.58, 1, d);
  return Math.max(2 * glad(0, .05, l) + heuvels + bergen - beek, ver);
};
const grBeek = (x, d) => { if (d < .6 || grLand(x, d) < 0) return 1e9; return Math.abs(x - GR.beekX(d)) / ((4 + 22 * d ** 1.5) / 2); };
const grZee = (x, d) => { const l = grLand(x, d); return l < 0 && d > .075 ? {kern: klem(-l * 6)} : null; };
function griekenland(seizoen) {
  const zomer = seizoen === 'zomer';
  const gras = zomer ? ['#c8ac68', '#a98d50'] : ['#8ea25a', '#728a45'];
  return {
    id: 'griekenland-' + seizoen,
    status: 'ontwerp',
    geo: {locatie: 'griekenland', seizoen, omschrijving: 'Argolis, Peloponnesos: golf, kustvlakte, heuvels en kalksteenbergen'},
    illustratie: {
      weergave: 'Schematisch perspectief van een mediterrane kust. Vormen en afstanden zijn niet op schaal; geen gemeten terrein.',
      assets: {materiaal: 'regionale-steen-diffuus'},
      geometrie: {soort: 'hoogteveld', spec: {horizon: 470, rijen: 320, macht: 1.5, schaal: 1, hoogte: grHoogte}},
      lucht: {soort: 'verloop', verloop: zomer ? [[0, '#3f7fc0'], [.5, '#8fbbdc'], [.66, '#dfe8e6'], [1, '#efe8d6']] : [[0, '#7c97b0'], [.5, '#a9bccb'], [.66, '#d4dbde'], [1, '#e2e2da']], zon: zomer ? {x: 1250, y: 120, straal: 280, kleur: '#ffffff'} : {x: 380, y: 230, straal: 260, kleur: '#fff1d8'}},
      zee: {aanwezig: true, soort: 'hoogteveld', plek: grZee,
        stijl: {rand: zomer ? '#60bcb4' : '#719fa9', midden: zomer ? '#1a658b' : '#35596d', glans: '#d9ebf0', glansKans: zomer ? .994 : .999, lucht: zomer ? '#cfe2ec' : '#c9d4db', spiegeling: .35, rimpel: .12, korrel: 3, nevel: zomer ? '#dfe6e3' : '#d6dcdd', nevelSterkte: .75, varianten: {}}},
      kust: {aanwezig: true, soort: 'hoogteveld-strand',
        plek: (x, d) => { const l = grLand(x, d); return l >= 0 && l < .035 && d > .2 ? {kern: 1 - l / .035} : null; },
        stijl: {rand: '#cdb88f', midden: '#e3d4ae', korrel: 10, nevel: '#e2e4dc', nevelSterkte: .7, varianten: {}}},
      terrein: {soort: 'hoogteveld', nevel: zomer ? '#dfe6e3' : '#d6dcdd', nevelSterkte: .55, korrel: 7, licht: zomer ? [.91, .62, .52, .45] : [.55, .4, .27, .61],
        materiaal: (z,h) => .21 + .45 * Math.max(glad(65,205,z),glad(1.5,4,h)),
        kleur: (z, h, x, d, n) => {
          if (d < .09 && grLand(x, d) < 0) return meng(rgb('#a7aaa6'), rgb('#8f938f'), n);
          // Kalksteen: lichtgrijs, met plekken struikgewas; lager gras en akkers.
          const steen = glad(170, 320, z) + glad(2.4, 4, h) * .4;
          const mozaiek = ruis2(x / 62, d * 38);
          const laag = meng(rgb(gras[0]), rgb(gras[1]), .18 * n + .75 * mozaiek);
          const struiken = glad(.42, .68, fbm(x / 70, d * 20)) * glad(10, 50, z) * (1 - glad(220, 320, z));
          const breuk = .5 + .5 * Math.sin(z * .132 + x / 38 + 2.4 * ruis2(x / 35, d * 17));
          const kalk = meng(rgb(zomer ? '#ddd4bf' : '#c1c2b9'), rgb(zomer ? '#847b6f' : '#747c78'), .18 * n + .38 * breuk + .24 * mozaiek);
          return meng(meng(laag, rgb(zomer ? '#687649' : '#5e794f'), struiken), kalk, klem(steen));
        }},
      water: {soort: 'hoogteveld',
        plek: (x, d) => { const u = grBeek(x, d); if (u >= 1) return null; return zomer ? {kern: 1 - u, stijl: 'droog'} : {kern: 1 - u}; },
        stijl: {rand: '#6e8a74', midden: '#4f8aa0', glans: '#e8efe9', lucht: '#cdd8dc', spiegeling: .3, korrel: 4, nevel: '#d6dcdd', nevelSterkte: .7,
          varianten: {droog: {rand: '#9c8f74', midden: '#c4b89c'}}}},
      vegetatie: {soort: 'hoogteveld-planten', pogingen: 26000, nevel: zomer ? '#dfe6e3' : '#d6dcdd',
        sprites: {
          olijf: {vorm: 'olijf', b: 70, h: 64, varianten: 10, kleuren: ['#717e53', '#94a17a', '#62744e', '#abba89']},
          maquis: {vorm: 'struik', b: 60, h: 40, varianten: 8, kleuren: ['#4c6436', '#5a7040', '#465c33', '#62774a']},
          frygana: {vorm: 'struik', b: 50, h: 30, varianten: 5, kleuren: zomer ? ['#8f8a5c', '#9c9566', '#7f7c52'] : ['#6f7c4c', '#7d8a55']},
          den: {vorm: 'acacia', b: 110, h: 100, varianten: 4, kleuren: ['#4c6a3a', '#577544']},
          cipres: {vorm: 'cipres', b: 30, h: 110, varianten: 4, kleuren: ['#2f4a2a', '#36532f']},
          pol: {vorm: 'pol', b: 40, h: 30, varianten: 4, kleuren: zomer ? ['#d0b878', '#c2a86a'] : ['#93a55e', '#87994f']}
        },
        kies: (x, d, z, h, n) => {
          const l = grLand(x, d), t = n(5);
          if (l < .03 || d < .09) return null;
          if (grBeek(x, d) < 1.8) return t < .25 ? {soort: 'maquis', maat: 20 + 8 * n(6)} : t < .3 ? {soort: 'cipres', maat: 40 + 10 * n(6)} : null;
          // Olijfgaard in rijen op de kustvlakte.
          if (z < 14 && l < .5) { const rx = (x / 30) % 1, rd = (d * 70) % 1; return Math.abs(rx - .5) < .14 && Math.abs(rd - .5) < .18 ? {soort: 'olijf', maat: 22 + 6 * n(6)} : t < .01 ? {soort: 'cipres', maat: 45 + 12 * n(6)} : null; }
          if (z < 120) { if (t < .012) return {soort: 'den', maat: 42 + 14 * n(6)}; const dicht = .16 + .34 * ruis2(x / 95, d * 18); if (t < dicht) return {soort: 'maquis', maat: 12 + 19 * n(6)}; return t < dicht + .08 ? {soort: 'pol', maat: 10 + 5 * n(6)} : null; }
          if (z < 230) return t < .2 ? {soort: 'frygana', maat: 10 + 6 * n(6)} : null;
          return t < .05 ? {soort: 'frygana', maat: 8 + 4 * n(6)} : null;
        }},
      bodem: {soort: 'procedurele-lagen', basis: '#9a6a48', dikte: 15, lagen: ['#7d5638', '#a5643f', '#b97a4f', '#c8b79a', '#b9b2a2'], dek: zomer ? ['#a99358', '#8c7a4b'] : ['#6b7e44', '#5b6a3c'], steen: '#c9c3b4', zeeTot: 360, zeeKleur: '#2f7898', grondwater: zomer ? [880, 900] : [862, 900]}
    },
    model: geenModel(['seizoensverschuiving van druk- en windsystemen', 'bodemwater en uitdroging', 'neerslag door reliëf in de winter', 'beekafvoer', 'waterbalans']),
    animatie: {
      weer: zomer ? 'geen' : 'schematisch',
      overgangMs: 220,
      wolken: zomer ? [] : [{x: 1080, y: 190, schaal: 1.3}, {x: 1300, y: 230, schaal: 1.1}, {x: 860, y: 250, schaal: .9}, {x: 1480, y: 170, schaal: .9}, {x: 520, y: 220, schaal: .8}],
      buien: [],
      processen: {
        verdamping: {status: 'zoals-getekend', anker: [300, 640]},
        condensatie: {status: zomer ? 'zeldzaam' : 'seizoensgebonden', anker: [1100, 180]},
        neerslag: {status: 'seizoensgebonden', anker: [1150, 300]},
        afstroming: {status: 'seizoensgebonden', anker: [900, 650]},
        infiltratie: {status: 'seizoensgebonden', anker: [1200, 790]},
        grondwater: {status: 'zoals-getekend', anker: [900, 875]},
        transpiratie: {status: 'zoals-getekend', anker: [700, 700]}
      }
    },
    didactiek: {
      titel: 'Griekenland · mediterraan klimaat · ' + seizoen,
      afbakening: zomer
        ? 'Schematisch landschap van de Argolis in de zomer. Er wordt niets berekend. Het is heet en droog: de beek staat droog en het gras is verdord.'
        : 'Schematisch landschap van de Argolis in de winter. Er wordt niets berekend. Westelijke storingen brengen wolken en regen, vooral tegen de bergen. De beek voert water.',
      begroeiing: 'Op de kustvlakte staan olijfgaarden in rijen en enkele cipressen. Op de heuvels groeit groenblijvend struikgewas (maquis) met hier en daar een den. Hoger op de kalksteen blijven lage, stekelige struikjes (frygana) en kale rots over. De planten zijn aangepast aan droge zomers.'
    }
  };
}

// ====================================================================== CANADA
// Noord-Saskatchewan, Canadees Schild: laag, afgerond rotsland met veel meren, boreaal naaldbos.
const CA = {meer: (x, d) => fbm(x / 230, d * 5.5 + 3) - .06 * Math.sin(x / 400)};
const caMeer = (x, d) => CA.meer(x, d) < .4 && d > .12;
const caHoogte = (x, d) => {
  const m = CA.meer(x, d);
  const knop = 32 * glad(.58, .78, fbm(x / 90, d * 14 + 9)) ;
  const golf = 16 * fbm(x / 200, d * 8) + 5 * fbm(x / 40, d * 40);
  return d <= .12 ? golf + knop : (golf + knop) * glad(.4, .5, m) - 2 * glad(.42, .36, m);
};
function canada(seizoen) {
  const zomer = seizoen === 'zomer';
  const nevel = zomer ? '#d5e1e4' : '#dde5ec';
  return {
    id: 'canada-' + seizoen,
    status: 'ontwerp',
    geo: {locatie: 'canada', seizoen, omschrijving: 'Noord-Saskatchewan: Canadees Schild met meren en boreaal bos'},
    illustratie: {
      weergave: 'Schematisch perspectief van boreaal bos met meren. Vormen en afstanden zijn niet op schaal; geen gemeten terrein.',
      assets: {},
      geometrie: {soort: 'hoogteveld', spec: {horizon: 440, rijen: 320, macht: 1.5, schaal: .85, hoogte: caHoogte}},
      lucht: {soort: 'verloop', verloop: zomer ? [[0, '#5a8fc4'], [.5, '#a5c7e0'], [.6, '#dfe9ec'], [1, '#e8ede6']] : [[0, '#8fa8c4'], [.5, '#c3d2df'], [.6, '#e9eef2'], [1, '#eef1f2']], zon: zomer ? {x: 1150, y: 140, straal: 280, kleur: '#ffffff'} : {x: 1280, y: 400, straal: 300, kleur: '#ffe9c8'}},
      zee: {aanwezig: false},
      kust: {aanwezig: false},
      terrein: {soort: 'hoogteveld', nevel, nevelSterkte: .82, korrel: zomer ? 12 : 7, licht: zomer ? [.8, .6, .55, .42] : [-.6, .6, .5, .55],
        kleur: (z, h, x, d, n) => {
          const rots = glad(20, 32, z) + glad(1.8, 2.8, h) * .5;
          const grond = zomer ? meng(rgb('#3b4e2c'), rgb('#556a3a'), n) : meng(rgb('#f3f6fa'), rgb('#e1e8f0'), n * .5);
          return meng(grond, zomer ? meng(rgb('#a0908a'), rgb('#7f736e'), n) : meng(rgb('#8d8a8e'), rgb('#e6ebf0'), .45), klem(rots) * (zomer ? 1 : .55));
        }},
      water: {soort: 'hoogteveld',
        plek: (x, d) => caMeer(x, d) ? {kern: glad(.4, .3, CA.meer(x, d)), ver: false, stijl: zomer ? undefined : 'ijs'} : null,
        stijl: {rand: '#2f4a4f', midden: '#2b5a78', glans: '#e8f0f2', lucht: '#c7d9e4', spiegeling: .45, rimpel: .1, oeverspiegel: '#1e3324', korrel: 3, nevel, nevelSterkte: .75,
          varianten: {ijs: {rand: '#c5d2dd', midden: '#e9eff4', lucht: '#ffffff', spiegeling: .15, korrel: 5}}}},
      vegetatie: {soort: 'hoogteveld-planten', pogingen: 30000, nevel,
        sprites: {
          spar: {vorm: 'naald', b: 50, h: 110, varianten: 8, kleuren: ['#24402c', '#2c4a31', '#1f3a28', '#335236'], sneeuw: zomer ? 0 : .8},
          den: {vorm: 'naald', b: 60, h: 90, varianten: 5, kleuren: ['#3c5a35', '#46653b'], sneeuw: zomer ? 0 : .7},
          berk: zomer ? {vorm: 'berk', b: 60, h: 90, varianten: 5, kleuren: ['#6f9440', '#7da24a', '#5f8838']} : {vorm: 'berk-kaal', b: 60, h: 90, varianten: 4, kleuren: ['#ffffff']}
        },
        kies: (x, d, z, h, n) => {
          const m = CA.meer(x, d), t = n(5);
          if (caMeer(x, d) || (m < .43 && d > .12)) return null;
          if (z > 26 && h > 1.6) return t < .15 ? {soort: 'den', maat: 34 + 10 * n(6)} : null;
          if (m < .48) return t < .45 ? {soort: 'berk', maat: 36 + 12 * n(6)} : t < .8 ? {soort: 'spar', maat: 44 + 16 * n(6)} : null;
          return t < .8 ? {soort: 'spar', maat: 46 + 22 * n(6)} : t < .86 ? {soort: 'berk', maat: 36 + 10 * n(6)} : null;
        }},
      bodem: {soort: 'procedurele-lagen', basis: '#7a6a5a', dikte: 14, lagen: zomer ? ['#2e2a22', '#b7b0a2', '#9c5f34', '#8a7c6a', '#8f8a86'] : ['#e9eef4', '#2e2a22', '#b7b0a2', '#9c5f34', '#8f8a86'], dek: zomer ? ['#3b4e2c', '#2e3b24'] : ['#f6f8fb', '#dfe7ef'], steen: '#8f8a86', grondwater: [872, 900]}
    },
    model: geenModel(['ijsfase', 'sneeuwvoorraad', 'dooi en smeltwater', 'bevroren bodem', 'seizoensafvoer', 'tijd en seizoenen']),
    animatie: {
      weer: 'schematisch',
      overgangMs: 220,
      wolken: zomer ? [{x: 300, y: 210, schaal: .9}, {x: 820, y: 250, schaal: .75}, {x: 1380, y: 200, schaal: 1}] : [],
      buien: [],
      processen: {
        verdamping: {status: 'seizoensgebonden', anker: [600, 600]},
        condensatie: {status: 'zoals-getekend', anker: [820, 200]},
        neerslag: {status: 'zoals-getekend', anker: [820, 300]},
        afstroming: {status: 'seizoensgebonden', anker: [400, 650]},
        infiltratie: {status: 'seizoensgebonden', anker: [1100, 790]},
        grondwater: {status: 'zoals-getekend', anker: [900, 875]},
        transpiratie: {status: 'seizoensgebonden', anker: [1200, 560]}
      }
    },
    didactiek: {
      titel: 'Binnenland van Canada · landklimaat · ' + seizoen,
      afbakening: zomer
        ? 'Schematisch landschap van Noord-Saskatchewan in de korte zomer. Er wordt niets berekend. De meren zijn open; het smeltwater van de winter is grotendeels afgevoerd.'
        : 'Schematisch landschap van Noord-Saskatchewan in de lange winter. Er wordt niets berekend. Neerslag valt als sneeuw en blijft liggen; de meren zijn bevroren. Hoeveel sneeuw er ligt, berekent dit beeld niet.',
      begroeiing: 'Boreaal naaldbos van sparren en dennen. Langs de meren groeien berken, die in de winter kaal zijn. Op de afgeronde rotsknoppen van het Canadees Schild staan alleen enkele dennen.'
    }
  };
}

// ====================================================================== GROENLAND
// Binnenland van de Groenlandse ijskap (± 3000 m): vrijwel vlak, sneeuw en ijs, geen planten,
// geen vloeibaar water. Aan de horizon rechts enkele rotstoppen (nunatakken) richting de ijsrand.
const grlHoogte = (x, d) => 14 * fbm(x / 600, d * 3) + 2 * fbm(x / 90, d * 25) + 150 * glad(.1, .03, d) * glad(980, 1120, x) * glad(1590, 1460, x) * kam(x / 60, 3.3, 3) ** 2.4;
const GROENLAND = {
  id: 'groenland',
  status: 'ontwerp',
  geo: {locatie: 'groenland', omschrijving: 'Binnenland van de Groenlandse ijskap'},
  illustratie: {
    weergave: 'Schematisch perspectief van een ijskap. Vormen en afstanden zijn niet op schaal; de rotstoppen aan de horizon liggen in werkelijkheid honderden kilometers verder.',
    assets: {},
    geometrie: {soort: 'hoogteveld', spec: {horizon: 520, rijen: 300, macht: 1.6, schaal: 1, hoogte: grlHoogte}},
    lucht: {soort: 'verloop', verloop: [[0, '#3f6fa8'], [.45, '#8fb0d2'], [.62, '#dfe7ee'], [.7, '#f4eee6'], [1, '#f2f3f4']], zon: {x: 1330, y: 420, straal: 320, kleur: '#fff2dc'}},
    zee: {aanwezig: false},
    kust: {aanwezig: false},
    terrein: {soort: 'hoogteveld', nevel: '#eaf0f5', nevelSterkte: .6, korrel: 4, licht: [-.9, .4, .3, .86],
      kleur: (z, h, x, d, n) => {
        if (d < .1 && z > 22 && h > .9) return meng(rgb('#4b4a52'), rgb('#6a6670'), n);
        // Sneeuwribbels (sastrugi): lange, smalle ruggen dwars op de wind.
        const windbaan = d * 124 + x / 32 + 3 * ruis2(x / 160, d * 13);
        const dwars = x / 67 - d * 35;
        const rug = ruis2(dwars, windbaan);
        const lij = glad(.55, .85, rug) * (1 - glad(.58, .86, ruis2(dwars, windbaan + .31)));
        const breed = ruis2(x / 170, d * 26);
        const fijneRug = .35 * glad(.58,.93,ruis2(dwars*2.9,windbaan*2.2+.22));
        return meng(meng(rgb('#fafcff'), rgb('#dbe7f3'), .38 * breed + .10 * n), rgb('#a1b9d1'), (lij * .58 + fijneRug*.22) * glad(.14, .75, d));
      }},
    water: {soort: 'geen'},
    vegetatie: {soort: 'geen'},
    bodem: {soort: 'procedurele-lagen', basis: '#c3d8ea', dikte: 16, lagen: ['#f4f8fc', '#dae7f0', '#bacfdf', '#8eafc9', '#637888'], dek: ['#f8fbff', '#e1ecf5'], steen: null, korrel: .23}
  },
  model: geenModel(['ijsfase', 'sneeuw- en ijsvoorraad', 'smeltenergie', 'sublimatie', 'ijsstroming', 'tijd en seizoenen']),
  animatie: {
    weer: 'geen',
    overgangMs: 220,
    wolken: [],
    buien: [],
    processen: {
      verdamping: {status: 'zeldzaam', anker: [600, 650]},
      condensatie: {status: 'zoals-getekend', anker: [700, 200]},
      neerslag: {status: 'zoals-getekend', anker: [700, 320]},
      afstroming: {status: 'niet-van-toepassing'},
      infiltratie: {status: 'niet-van-toepassing'},
      grondwater: {status: 'niet-van-toepassing'},
      transpiratie: {status: 'niet-van-toepassing'}
    }
  },
  didactiek: {
    titel: 'Groenland · ijsklimaat',
    afbakening: 'Schematisch landschap van het binnenland van de ijskap. Er wordt niets berekend. Hier smelt vrijwel niets: sneeuw stapelt zich op en wordt ijs. Smeltwater ontstaat vooral lager, bij de ijsrand, honderden kilometers verderop.',
    begroeiing: 'Er groeien hier geen planten. De ijskap is ongeveer 3 kilometer dik. De donkere toppen aan de horizon zijn rotsen die door het ijs steken (nunatakken), dichter bij de rand van de ijskap.'
  }
};

export const REGIOSCENES = Object.freeze([AMAZONE, SAHARA, griekenland('zomer'), griekenland('winter'), canada('zomer'), canada('winter'), GROENLAND].map(diepVries));
// Alleen voor tests: rivier- en wadilijn als functie van de diepte.
export const _vormen = {AM, SA, amU, saU, saErg, saGeul, saZijgeul, GR, grLand, grBeek, CA, caMeer};
