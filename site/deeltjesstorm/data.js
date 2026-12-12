/* Deeltjesstorm — inhoud: atomen, moleculen, vijanden, levels, werkplaats.
   Levels zijn lijsten van regels: [tijd, patroon, opties]. Pas hier aan zonder de motor te raken. */
'use strict';
window.DS = (function () {
  const deg = Math.PI / 180;

  // CPK-kleuren (molecuulmodellen) met retrokleur uit het 16-kleurenpalet
  const EL = {
    H:  { c: '#eef2f7', d: '#9aa3b2', r: 6,  rc: '#fff1e8', rd: '#83769c' },
    O:  { c: '#ef4b45', d: '#8e1d1a', r: 9,  rc: '#ff004d', rd: '#7e2553' },
    C:  { c: '#66707f', d: '#262b33', r: 9,  rc: '#c2c3c7', rd: '#5f574f' },
    N:  { c: '#4a7cf0', d: '#1c3a8a', r: 9,  rc: '#29adff', rd: '#1d2b53' },
    S:  { c: '#f2c12e', d: '#8a6a0a', r: 11, rc: '#ffec27', rd: '#ab5236' },
    Cl: { c: '#3fcf55', d: '#14652a', r: 11, rc: '#00e436', rd: '#008751' },
    Na: { c: '#a46bf2', d: '#4a2394', r: 11, rc: '#83769c', rd: '#1d2b53' },
    Fe: { c: '#d8743a', d: '#6b2c10', r: 11, rc: '#ffa300', rd: '#ab5236' },
    Cu: { c: '#d98c4a', d: '#6e3a12', r: 11, rc: '#ffccaa', rd: '#ab5236' },
    Zn: { c: '#8f93c8', d: '#3b3e6e', r: 11, rc: '#83769c', rd: '#1d2b53' },
    F:  { c: '#9be060', d: '#3f6e1a', r: 8,  rc: '#00e436', rd: '#008751' },
    e:  { c: '#bff3ff', d: '#2a7fa8', r: 5,  rc: '#29adff', rd: '#1d2b53' }
  };

  const A = (el, x, y, z) => ({ el, x, y, z: z || 0 });
  const MOL = {
    h2o:  { atoms: [A('O', 0, -3), A('H', -Math.sin(52 * deg) * 15, -3 + Math.cos(52 * deg) * 15, 1), A('H', Math.sin(52 * deg) * 15, -3 + Math.cos(52 * deg) * 15, 1)], bonds: [[0, 1], [0, 2]] },
    co2:  { atoms: [A('C', 0, 0), A('O', -18, 0), A('O', 18, 0)], bonds: [[0, 1, 2], [0, 2, 2]] },
    ch4:  { atoms: [A('C', 0, 0), A('H', 0, -16, -1), A('H', -14, 8, 1), A('H', 14, 8, 1), A('H', 0, 6, 2)], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    nh3:  { atoms: [A('N', 0, -2), A('H', -15, 7, 1), A('H', 15, 7, 1), A('H', 0, 12, 2)], bonds: [[0, 1], [0, 2], [0, 3]] },
    c2h4: { atoms: [A('C', -9, 0), A('C', 9, 0), A('H', -19, -11, 1), A('H', -19, 11, 1), A('H', 19, -11, 1), A('H', 19, 11, 1)], bonds: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]] },
    h3o:  { atoms: [A('O', 0, 0), A('H', 0, -16, 1), A('H', -14, 8, 1), A('H', 14, 8, 1)], bonds: [[0, 1], [0, 2], [0, 3]] },
    nh4:  { atoms: [A('N', 0, 0), A('H', 0, -16, -1), A('H', -15, 6, 1), A('H', 15, 6, 1), A('H', 0, 9, 2)], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    oh:   { atoms: [A('O', -5, 0), A('H', 10, 0, 1)], bonds: [[0, 1]] },
    hcl:  { atoms: [A('Cl', 5, 0), A('H', -12, 0, 1)], bonds: [[0, 1]] },
    na:   { atoms: [A('Na', 0, 0)], bonds: [] },
    cl:   { atoms: [A('Cl', 0, 0)], bonds: [] },
    o1:   { atoms: [A('O', 0, 0)], bonds: [] },
    h1:   { atoms: [A('H', 0, 0)], bonds: [] },
    c1:   { atoms: [A('C', 0, 0)], bonds: [] },
    cu:   { atoms: [A('Cu', 0, 0)], bonds: [] },
    zn:   { atoms: [A('Zn', 0, 0)], bonds: [] },
    fe3:  { atoms: [A('Fe', 0, 0)], bonds: [] },
    elek: { atoms: [A('e', 0, 0)], bonds: [] },
    rooster: { atoms: [A('Cu', -12, -12), A('Cu', 12, -12), A('Cu', 12, 12), A('Cu', -12, 12), A('Cu', 0, 0, 1)], bonds: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]] },
    fe2o3: { atoms: [A('Fe', -11, 4), A('Fe', 11, 4), A('O', 0, -10, 1), A('O', -24, -6, 1), A('O', 24, -6, 1)], bonds: [[0, 2], [1, 2], [0, 3, 2], [1, 4, 2]] },
    o2:   { atoms: [A('O', -7, 0), A('O', 7, 0)], bonds: [[0, 1, 2]] },
    n2:   { atoms: [A('N', -7, 0), A('N', 7, 0)], bonds: [[0, 1, 3]] },
    o3:   { atoms: [A('O', 0, -6), A('O', -15, 6), A('O', 15, 6)], bonds: [[0, 1], [0, 2, 2]] },
    cfk:  { atoms: [A('C', 0, 0), A('Cl', -15, -11, 1), A('Cl', 15, -11, 1), A('F', -12, 14, 1), A('F', 12, 14, 1)], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    cl1:  { atoms: [A('Cl', 0, 0)], bonds: [] },
    h2so4: { atoms: [A('S', 0, 0, 1), A('O', -17, -13), A('O', 17, -13), A('O', -15, 15, 1), A('O', 15, 15, 1), A('H', -29, 25, 2), A('H', 29, 25, 2)],
             bonds: [[0, 1, 2], [0, 2, 2], [0, 3], [0, 4], [3, 5], [4, 6]] }
  };
  (function () { // benzeen
    const atoms = [], bonds = [];
    for (let i = 0; i < 6; i++) { const a = i * 60 * deg - 90 * deg; atoms.push(A('C', Math.cos(a) * 30, Math.sin(a) * 30)); }
    for (let i = 0; i < 6; i++) { const a = i * 60 * deg - 90 * deg; atoms.push(A('H', Math.cos(a) * 52, Math.sin(a) * 52, 1)); }
    for (let i = 0; i < 6; i++) { bonds.push([i, (i + 1) % 6, i % 2 ? 1 : 2]); bonds.push([i, i + 6]); }
    MOL.c6h6 = { atoms, bonds };
  })();

  // Vijanden. hp = aantal bindingen (dubbele binding telt dubbel), minimaal 1.
  // pol: vaste lading (+1/-1) of 0 = lading komt uit het level.
  // vuur: [patroon, afkoeltijd, aantal, spreiding]
  const ENEMY = {
    h2o:  { mol: 'h2o',  pts: 100, spd: 120, r: 15, pol: 0, vuur: null },
    ch4:  { mol: 'ch4',  pts: 150, spd: 95,  r: 17, pol: 0, vuur: null, split: ['h1', 'h1'] },
    co2:  { mol: 'co2',  pts: 250, spd: 70,  r: 21, pol: 0, vuur: ['mik', 1.5, 1, 0], split: ['c1', 'o1', 'o1'] },
    nh3:  { mol: 'nh3',  pts: 120, spd: 200, r: 15, pol: 0, vuur: null },
    c2h4: { mol: 'c2h4', pts: 300, spd: 80,  r: 20, pol: 0, vuur: ['mik', 1.8, 2, 0.25], split: ['c1', 'c1'] },
    h3o:  { mol: 'h3o',  pts: 140, spd: 110, r: 16, pol: 1, vuur: ['recht', 1.6, 1, 0] },
    nh4:  { mol: 'nh4',  pts: 180, spd: 90,  r: 17, pol: 1, vuur: ['mik', 1.4, 1, 0], split: ['h1', 'h1'] },
    oh:   { mol: 'oh',   pts: 120, spd: 150, r: 13, pol: -1, vuur: null },
    hcl:  { mol: 'hcl',  pts: 160, spd: 100, r: 15, pol: 1, vuur: ['mik', 1.7, 1, 0], split: ['h1'] },
    na:   { mol: 'na',   pts: 90,  spd: 140, r: 12, pol: 1, vuur: null },
    cl:   { mol: 'cl',   pts: 90,  spd: 140, r: 12, pol: -1, vuur: ['recht', 2.2, 1, 0] },
    // brokstukken na splitsen: tellen niet mee voor de sterren
    o1:   { mol: 'o1', pts: 30, spd: 60, r: 10, pol: 0, frag: true },
    h1:   { mol: 'h1', pts: 20, spd: 60, r: 8,  pol: 0, frag: true },
    c1:   { mol: 'c1', pts: 30, spd: 60, r: 10, pol: 0, frag: true },
    cl1:  { mol: 'cl1', pts: 40, spd: 60, r: 11, pol: 0, frag: true },
    // wereld 3: metalen en elektrochemie
    cu:   { mol: 'cu',   pts: 110, spd: 130, r: 12, pol: 1, vuur: ['recht', 2, 1, 0] },
    zn:   { mol: 'zn',   pts: 110, spd: 150, r: 12, pol: 1, vuur: null },
    fe3:  { mol: 'fe3',  pts: 120, spd: 120, r: 12, pol: 1, vuur: ['mik', 1.8, 1, 0] },
    elek: { mol: 'elek', pts: 40,  spd: 230, r: 8,  pol: -1, vuur: null },
    rooster: { mol: 'rooster', pts: 400, spd: 45, r: 26, pol: 0, hpVast: 10, vuur: ['mik', 2.2, 3, 0.3], split: ['cu', 'cu'] },
    fe2o3: { mol: 'fe2o3', pts: 300, spd: 70, r: 24, pol: 0, vuur: ['mik', 1.6, 2, 0.3], split: ['fe3', 'fe3'] },
    // wereld 4: broeikaseffect en weer
    o2:   { mol: 'o2',  pts: 100, spd: 125, r: 14, pol: 0, vuur: null },
    n2:   { mol: 'n2',  pts: 120, spd: 140, r: 14, pol: 0, vuur: null },
    o3:   { mol: 'o3',  pts: 180, spd: 90,  r: 17, pol: 0, vuur: ['mik', 1.6, 1, 0], split: ['o1'] },
    cfk:  { mol: 'cfk', pts: 260, spd: 80,  r: 20, pol: 0, vuur: ['mik', 1.4, 3, 0.2], split: ['cl1', 'cl1'] }
  };
  for (const k in ENEMY) {
    const e = ENEMY[k], m = MOL[e.mol];
    e.hp = e.hpVast || Math.max(1, m.bonds.reduce((s, b) => s + (b[2] || 1), 0));
  }

  const BOSS = {
    c6h6:  { mol: 'c6h6', naam: 'Benzeen', formule: 'C₆H₆', hp: 240, s: 1.1, r: 60, kleur: '#7a5cff' },
    h2so4: { mol: 'h2so4', naam: 'Zwavelzuur', formule: 'H₂SO₄', hp: 320, s: 1.7, r: 58, kleur: '#f2c12e' },
    batterij: { mol: 'zn', naam: 'Batterij', formule: '+ en −', hp: 380, s: 1, r: 52, kleur: '#ffb020', eigen: 'batterij' },
    ozon: { mol: 'o3', naam: 'Ozonschild', formule: 'O₃', hp: 220, s: 1.6, r: 30, kleur: '#4ac0ff', eigen: 'ozon' }
  };

  // Molecuulboek: naam, formule, één weetje en het lab waar je meer leert (pad vanaf de spelmap)
  const LAB = '../';
  const BOEK = [
    { id: 'h2o', naam: 'Water', formule: 'H₂O', weetje: 'Een watermolecuul is geknikt. De hoek tussen de twee H-atomen is ongeveer 104,5 graden.', lab: 'Water', url: LAB + 'natuurkunde/waterlab/index.html' },
    { id: 'co2', naam: 'Koolstofdioxide', formule: 'CO₂', weetje: 'CO₂ is een recht molecuul met twee dubbele bindingen. Het is een broeikasgas.', lab: 'Broeikaseffect', url: LAB + 'scheikunde/broeikaseffect/' },
    { id: 'ch4', naam: 'Methaan', formule: 'CH₄', weetje: 'Methaan is het belangrijkste deel van aardgas. De vier H-atomen wijzen naar de hoeken van een viervlak.', lab: 'Formules', url: LAB + 'scheikunde/formulelab.html' },
    { id: 'nh3', naam: 'Ammoniak', formule: 'NH₃', weetje: 'Ammoniak heeft de vorm van een lage piramide. Het is een base en zit in sommige schoonmaakmiddelen.', lab: 'Zuren en basen', url: LAB + 'scheikunde/zuren-basen/' },
    { id: 'c2h4', naam: 'Etheen', formule: 'C₂H₄', weetje: 'Etheen heeft een dubbele binding tussen de twee C-atomen. Rijpend fruit maakt etheen, daardoor rijpt het fruit ernaast sneller.', lab: 'Organische reacties', url: LAB + 'scheikunde/organische-reacties/' },
    { id: 'c6h6', naam: 'Benzeen', formule: 'C₆H₆', weetje: 'Benzeen is een ring van zes C-atomen. De elektronen van de dubbele bindingen zijn verdeeld over de hele ring.', lab: 'Organische reacties', url: LAB + 'scheikunde/organische-reacties/', baas: true },
    { id: 'h3o', naam: 'Oxoniumion', formule: 'H₃O⁺', weetje: 'H₃O⁺ ontstaat als een zuur een H⁺ afgeeft aan water. Hoe meer H₃O⁺, hoe lager de pH.', lab: 'Zuren en basen', url: LAB + 'scheikunde/zuren-basen/' },
    { id: 'hcl', naam: 'Waterstofchloride', formule: 'HCl', weetje: 'HCl opgelost in water heet zoutzuur. Je maag maakt het ook.', lab: 'Zuren en basen', url: LAB + 'scheikunde/zuren-basen/' },
    { id: 'oh', naam: 'Hydroxide-ion', formule: 'OH⁻', weetje: 'OH⁻ maakt een oplossing basisch. Samen met H₃O⁺ vormt het water: dat heet neutraliseren.', lab: 'Zuren en basen', url: LAB + 'scheikunde/zuren-basen/' },
    { id: 'nh4', naam: 'Ammoniumion', formule: 'NH₄⁺', weetje: 'NH₄⁺ ontstaat als ammoniak een H⁺ opneemt. Het zit in veel kunstmest.', lab: 'Zuren en basen', url: LAB + 'scheikunde/zuren-basen/' },
    { id: 'na', naam: 'Natriumion', formule: 'Na⁺', weetje: 'Na⁺ heeft één elektron afgestaan. Samen met Cl⁻ vormt het keukenzout.', lab: 'Zouten', url: LAB + 'scheikunde/zouten/' },
    { id: 'cl', naam: 'Chloride-ion', formule: 'Cl⁻', weetje: 'Cl⁻ heeft één elektron opgenomen. Daardoor is de buitenste schil vol.', lab: 'Zouten', url: LAB + 'scheikunde/zouten/' },
    { id: 'cu', naam: 'Koper(II)-ion', formule: 'Cu²⁺', weetje: 'Cu²⁺ kleurt een oplossing blauw. Een koperatoom is dan twee elektronen kwijt.', lab: 'Metalen', url: LAB + 'scheikunde/metalen/' },
    { id: 'zn', naam: 'Zinkion', formule: 'Zn²⁺', weetje: 'Zink staat makkelijk elektronen af. Daarom zit zink in batterijen en beschermt het ijzer tegen roest.', lab: 'Elektrochemie', url: LAB + 'scheikunde/elektrochemielab/' },
    { id: 'fe3', naam: 'IJzer(III)-ion', formule: 'Fe³⁺', weetje: 'Fe³⁺ ontstaat als ijzer roest. Het ijzeratoom heeft dan drie elektronen afgestaan.', lab: 'Metalen', url: LAB + 'scheikunde/metalen/' },
    { id: 'elek', naam: 'Elektron', formule: 'e⁻', weetje: 'Een elektron is negatief geladen en heel licht: bijna 2000 keer lichter dan een proton.', lab: 'Elektrochemie', url: LAB + 'scheikunde/elektrochemielab/' },
    { id: 'rooster', naam: 'Metaalrooster', formule: 'Cu', weetje: 'In een metaal zitten de atomen in een rooster. De buitenste elektronen bewegen vrij, daardoor geleidt een metaal stroom.', lab: 'Metalen', url: LAB + 'scheikunde/metalen/' },
    { id: 'fe2o3', naam: 'Roest', formule: 'Fe₂O₃', weetje: 'Roest is vooral ijzer(III)oxide. Het ontstaat als ijzer reageert met zuurstof en water.', lab: 'Metalen', url: LAB + 'scheikunde/metalen/' },
    { id: 'batterij', naam: 'Batterij', formule: '+ en −', weetje: 'In een batterij geeft de minpool elektronen af en neemt de pluspool ze op. Zo loopt er stroom door je schakeling.', lab: 'Elektrochemie', url: LAB + 'scheikunde/elektrochemielab/', baas: true },
    { id: 'o2', naam: 'Zuurstof', formule: 'O₂', weetje: 'Zuurstof heeft een dubbele binding. Ongeveer 21 procent van de lucht is zuurstof.', lab: 'Weer', url: LAB + 'aardrijkskunde/weerlab/index.html' },
    { id: 'n2', naam: 'Stikstof', formule: 'N₂', weetje: 'Stikstof heeft een drievoudige binding en is heel stabiel. Ongeveer 78 procent van de lucht is stikstof.', lab: 'Weer', url: LAB + 'aardrijkskunde/weerlab/index.html' },
    { id: 'o3', naam: 'Ozon', formule: 'O₃', weetje: 'Ozon hoog in de lucht houdt veel uv-straling tegen. Dicht bij de grond is ozon juist schadelijk.', lab: 'Broeikaseffect', url: LAB + 'scheikunde/broeikaseffect/' },
    { id: 'cfk', naam: 'Cfk', formule: 'CCl₂F₂', weetje: 'Cfk’s zaten vroeger in spuitbussen en koelkasten. Ze maken de ozonlaag kapot en zijn daarom verboden.', lab: 'Broeikaseffect', url: LAB + 'scheikunde/broeikaseffect/' },
    { id: 'ozon', naam: 'Ozonlaag', formule: 'O₃', weetje: 'De ozonlaag zit op ongeveer 15 tot 35 kilometer hoogte. Sinds cfk’s verboden zijn, herstelt hij langzaam.', lab: 'Broeikaseffect', url: LAB + 'scheikunde/broeikaseffect/', baas: true },
    { id: 'h2so4', naam: 'Zwavelzuur', formule: 'H₂SO₄', weetje: 'Zwavelzuur zit in de accu van een auto. Eén molecuul kan twee H⁺ afgeven.', lab: 'Zuren en basen', url: LAB + 'scheikunde/zuren-basen/', baas: true }
  ];

  // Tegels uit het periodiek systeem
  const TEGEL = {
    na: { sym: 'Na', nr: 11, kleur: '#ffb020', tekst: 'Natrium: spreidvuur' },
    cl: { sym: 'Cl', nr: 17, kleur: '#5cf07a', tekst: 'Chloor: laserstraal' },
    fe: { sym: 'Fe', nr: 26, kleur: '#ff8a5c', tekst: 'IJzer: zoekende kogels' },
    he: { sym: 'He', nr: 2,  kleur: '#4ff0d0', tekst: 'Helium: edelgasschild' },
    u:  { sym: 'U',  nr: 92, kleur: '#c6ff4f', tekst: 'Uranium: extra kernreactie' }
  };

  const WAPEN = {
    na: { naam: 'Spreidvuur (Na)', kleur: '#ffb020' },
    cl: { naam: 'Laser (Cl)', kleur: '#5cf07a' },
    fe: { naam: 'Zoekend (Fe)', kleur: '#ff8a5c' }
  };
  const XP_GRENS = [150, 500, 1300, 3000, 7000]; // schade per wapenniveau

  const UPGRADE = [
    { id: 'start', naam: 'Startvuurkracht', uitleg: 'Je start met een sterker wapen.', prijs: [60, 200] },
    { id: 'magneet', naam: 'Elektronenmagneet', uitleg: 'Je trekt elektronen van verder aan.', prijs: [40, 120, 300] },
    { id: 'bom', naam: 'Kernreacties', uitleg: 'Je start met meer bommen.', prijs: [80, 260] },
    { id: 'schil', naam: 'Extra schil', uitleg: 'Je start met een extra leven.', prijs: [150, 480] },
    { id: 'rol', naam: 'Snelle rol', uitleg: 'Je kunt vaker ontwijken.', prijs: [60, 180] },
    { id: 'super', naam: 'Ionenvanger', uitleg: 'Je ionenstoot laadt sneller op.', prijs: [90, 280] }
  ];

  const STAND = [
    // druk = elke zoveel seconden een extra groepje vijanden (0 = uit); terug = hoe vaak een gemiste vijand terugkomt
    { naam: 'Rustig', kogel: 0.72, vuur: 0.55, score: 0.8, autobom: true, druk: 0, terug: 1 },
    { naam: 'Normaal', kogel: 1.05, vuur: 1.3, score: 1, autobom: false, druk: 4.2, terug: 2 },
    { naam: 'Kogelregen', kogel: 1.25, vuur: 2, score: 1.5, autobom: false, druk: 2.4, terug: 3 }
  ];

  /* ---------- levels ----------
     patronen: rij, kolom, v, zwaai, willekeurig, onder (van onderen), geschut (aan de wand), tekst, tegel, baas
     pad: recht, golf, stop, duik, zwaaiL, zwaaiR
     lading: '+', '-', 'wissel', 'toeval' (alleen voor vijanden zonder vaste lading) */
  const WERELD = [
    { nr: 1, naam: 'Stoffen en water', achtergrond: 'raster' },
    { nr: 2, naam: 'Zuren en basen', achtergrond: 'oplossing' },
    { nr: 3, naam: 'Metalen en elektrochemie', achtergrond: 'metaal' },
    { nr: 4, naam: 'Broeikaseffect en weer', achtergrond: 'lucht' },
    { nr: 5, naam: 'Het lichaam', later: true },
    { nr: 6, naam: 'Magnetisme en schakelingen', later: true },
    { nr: 7, naam: 'Straling', later: true },
    { nr: 8, naam: 'Schaal van het universum', later: true }
  ];

  const LEVEL = [
    { id: '1-1', wereld: 1, naam: 'Water', duur: 70, tint: 0,
      ster4: { tekst: 'Vang 40 ionen op', test: s => s.gevangen >= 40 },
      regels: [
        [29.5, 'tekst', { t: 'Geschut aan de wand! Schiet het kapot.', d: 3 }],
        [30, 'geschut', { kant: 'L', lading: '+' }],
        [45, 'geschut', { kant: 'R', lading: '-' }],
        [54.5, 'tekst', { t: 'Let op: ook van onderen!', d: 2.5 }],
        [55.5, 'onder', { type: 'h2o', n: 4, lading: 'wissel', gat: 0.4 }],
        [0.5, 'tekst', { t: 'Sleep of gebruik de pijltjes. Je schiet vanzelf.', d: 3.5 }],
        [2, 'rij', { type: 'h2o', n: 5, pad: 'recht', lading: 'wissel', gat: 0.35 }],
        [7, 'kolom', { type: 'h2o', n: 5, x: 90, pad: 'golf', lading: '+', gat: 0.4 }],
        [7.2, 'kolom', { type: 'h2o', n: 5, x: 270, pad: 'golf', lading: '-', gat: 0.4 }],
        [12, 'tekst', { t: 'Ionen met jouw lading kunnen je niets doen: je vangt ze op.', d: 4 }],
        [13.5, 'rij', { type: 'co2', n: 3, pad: 'stop', lading: '+', gat: 0.8, x0: 80, x1: 280 }],
        [19.5, 'tekst', { t: 'Wissel van lading met spatie of de ±-knop.', d: 4 }],
        [20.5, 'rij', { type: 'co2', n: 3, pad: 'stop', lading: '-', gat: 0.8, x0: 80, x1: 280 }],
        [23, 'tegel', { soort: 'na', x: 180 }],
        [27, 'v', { type: 'h2o', n: 7, x: 180, lading: 'wissel' }],
        [31, 'zwaai', { type: 'h2o', n: 6, kant: 'L', y: 150, lading: '+', gat: 0.3 }],
        [33, 'zwaai', { type: 'h2o', n: 6, kant: 'R', y: 230, lading: '-', gat: 0.3 }],
        [37, 'tekst', { t: 'Tegengestelde lading trekt aan: dubbele schade!', d: 3.5 }],
        [38, 'willekeurig', { type: ['h2o', 'ch4'], n: 10, pad: 'recht', lading: 'toeval', gat: 0.45 }],
        [44, 'rij', { type: 'ch4', n: 5, pad: 'golf', lading: '-', gat: 0.3 }],
        [47, 'tegel', { soort: 'he', x: 100 }],
        [49, 'rij', { type: 'co2', n: 2, pad: 'stop', lading: 'wissel', gat: 0.2, x0: 120, x1: 240 }],
        [53, 'rij', { type: 'nh3', n: 8, pad: 'duik', lading: 'wissel', gat: 0.3, x0: 40, x1: 320 }],
        [58, 'v', { type: 'ch4', n: 5, x: 180, lading: '+' }],
        [62, 'willekeurig', { type: ['h2o'], n: 12, pad: 'recht', lading: 'toeval', gat: 0.3 }]
      ] },
    { id: '1-2', wereld: 1, naam: 'Koolstof', duur: 75, tint: 0,
      ster4: { tekst: 'Haal een combo van 25', test: s => s.maxCombo >= 25 },
      regels: [
        [8, 'geschut', { kant: 'L', lading: '-' }],
        [10, 'geschut', { kant: 'R', lading: '+' }],
        [22, 'onder', { type: 'ch4', n: 5, lading: 'wissel', gat: 0.35 }],
        [34, 'geschut', { kant: 'L', lading: '+' }],
        [34, 'geschut', { kant: 'R', lading: '-' }],
        [47, 'onder', { type: 'nh3', n: 6, lading: 'toeval', gat: 0.3 }],
        [1, 'v', { type: 'ch4', n: 5, x: 180, lading: '+' }],
        [4, 'tekst', { t: 'Grote moleculen breken in losse atomen. Schiet ze ook!', d: 3.5 }],
        [5, 'rij', { type: 'co2', n: 4, pad: 'stop', lading: 'wissel', gat: 0.5 }],
        [11, 'zwaai', { type: 'ch4', n: 7, kant: 'L', y: 120, lading: '-', gat: 0.25 }],
        [13, 'zwaai', { type: 'ch4', n: 7, kant: 'R', y: 200, lading: '+', gat: 0.25 }],
        [17, 'tegel', { soort: 'cl', x: 180 }],
        [18, 'tekst', { t: 'Etheen: een dubbele binding is extra sterk.', d: 3 }],
        [19, 'rij', { type: 'c2h4', n: 3, pad: 'stop', lading: '-', gat: 0.6, x0: 90, x1: 270 }],
        [25, 'willekeurig', { type: ['h2o', 'ch4', 'nh3'], n: 14, pad: 'golf', lading: 'toeval', gat: 0.35 }],
        [31, 'kolom', { type: 'nh3', n: 6, x: 60, pad: 'duik', lading: '+', gat: 0.35 }],
        [31, 'kolom', { type: 'nh3', n: 6, x: 300, pad: 'duik', lading: '-', gat: 0.35 }],
        [36, 'rij', { type: 'c2h4', n: 4, pad: 'stop', lading: 'wissel', gat: 0.4 }],
        [42, 'tegel', { soort: 'na', x: 120 }],
        [44, 'v', { type: 'co2', n: 5, x: 180, lading: 'wissel' }],
        [49, 'zwaai', { type: 'h2o', n: 10, kant: 'L', y: 160, lading: 'wissel', gat: 0.2 }],
        [52, 'rij', { type: 'c2h4', n: 3, pad: 'golf', lading: '+', gat: 0.8 }],
        [56, 'tegel', { soort: 'u', x: 240 }],
        [58, 'willekeurig', { type: ['ch4', 'co2'], n: 12, pad: 'recht', lading: 'toeval', gat: 0.4 }],
        [64, 'v', { type: 'c2h4', n: 3, x: 180, lading: '-' }]
      ] },
    { id: '1-3', wereld: 1, naam: 'Benzeen', duur: 34, tint: 0, baas: 'c6h6',
      ster4: { tekst: 'Versla benzeen binnen 60 s', test: s => s.baasTijd > 0 && s.baasTijd <= 60 },
      regels: [
        [6, 'geschut', { kant: 'L', lading: '+' }],
        [6, 'geschut', { kant: 'R', lading: '-' }],
        [16, 'onder', { type: 'h2o', n: 6, lading: 'wissel', gat: 0.3 }],
        [1, 'rij', { type: 'h2o', n: 6, pad: 'recht', lading: 'wissel', gat: 0.25 }],
        [4, 'rij', { type: 'co2', n: 3, pad: 'stop', lading: '+', gat: 0.5 }],
        [8, 'tegel', { soort: 'na', x: 180 }],
        [9, 'zwaai', { type: 'c2h4', n: 4, kant: 'L', y: 140, lading: '-', gat: 0.5 }],
        [13, 'willekeurig', { type: ['ch4', 'nh3'], n: 12, pad: 'golf', lading: 'toeval', gat: 0.3 }],
        [19, 'tegel', { soort: 'he', x: 260 }],
        [20, 'v', { type: 'co2', n: 5, x: 180, lading: 'wissel' }],
        [26, 'rij', { type: 'nh3', n: 8, pad: 'duik', lading: 'wissel', gat: 0.25 }],
        [31, 'tekst', { t: 'Waarschuwing: benzeen nadert', d: 2.5 }],
        [33, 'baas', { soort: 'c6h6' }]
      ] },
    { id: '2-1', wereld: 2, naam: 'Zure oplossing', duur: 72, tint: 1,
      ster4: { tekst: 'Neutraliseer 6 keer', test: s => s.neutraal >= 6 },
      regels: [
        [9, 'geschut', { kant: 'R', lading: '+' }],
        [25, 'geschut', { kant: 'L', lading: '-' }],
        [30, 'onder', { type: 'h3o', n: 5, gat: 0.35 }],
        [44, 'geschut', { kant: 'L', lading: '+' }],
        [44, 'geschut', { kant: 'R', lading: '-' }],
        [50, 'onder', { type: 'oh', n: 6, gat: 0.3 }],
        [0.5, 'tekst', { t: 'Een zuur geeft H⁺ af: hier zweeft veel H₃O⁺.', d: 3.5 }],
        [2, 'rij', { type: 'h3o', n: 5, pad: 'recht', gat: 0.3 }],
        [6, 'rij', { type: 'hcl', n: 3, pad: 'stop', gat: 0.6 }],
        [10, 'tekst', { t: 'Schiet snel na elkaar een + en een −: neutraliseren!', d: 4 }],
        [11, 'zwaai', { type: 'cl', n: 8, kant: 'L', y: 140, gat: 0.25 }],
        [12, 'zwaai', { type: 'h3o', n: 6, kant: 'R', y: 200, gat: 0.3 }],
        [16, 'tegel', { soort: 'fe', x: 180 }],
        [18, 'v', { type: 'h3o', n: 7, x: 180 }],
        [22, 'kolom', { type: 'oh', n: 6, x: 90, pad: 'golf', gat: 0.3 }],
        [22.2, 'kolom', { type: 'h3o', n: 6, x: 270, pad: 'golf', gat: 0.3 }],
        [27, 'rij', { type: 'hcl', n: 4, pad: 'stop', gat: 0.4 }],
        [32, 'willekeurig', { type: ['h3o', 'cl', 'oh'], n: 16, pad: 'recht', gat: 0.3 }],
        [38, 'tegel', { soort: 'he', x: 90 }],
        [40, 'rij', { type: 'nh4', n: 3, pad: 'stop', gat: 0.7, x0: 90, x1: 270 }],
        [45, 'zwaai', { type: 'oh', n: 10, kant: 'L', y: 120, gat: 0.2 }],
        [48, 'zwaai', { type: 'h3o', n: 10, kant: 'R', y: 180, gat: 0.2 }],
        [53, 'v', { type: 'hcl', n: 5, x: 180 }],
        [58, 'willekeurig', { type: ['h3o', 'oh', 'cl'], n: 18, pad: 'golf', gat: 0.25 }]
      ] },
    { id: '2-2', wereld: 2, naam: 'Loog', duur: 72, tint: 2,
      ster4: { tekst: 'Verzamel 120 elektronen', test: s => s.munten >= 120 },
      regels: [
        [12, 'geschut', { kant: 'L', lading: '-' }],
        [12, 'geschut', { kant: 'R', lading: '+' }],
        [20, 'onder', { type: 'oh', n: 6, gat: 0.3 }],
        [38, 'geschut', { kant: 'L', lading: '+' }],
        [38, 'geschut', { kant: 'R', lading: '-' }],
        [44, 'onder', { type: 'na', n: 6, gat: 0.3 }],
        [60, 'onder', { type: 'cl', n: 8, gat: 0.25 }],
        [0.5, 'tekst', { t: 'Een base neemt H⁺ op. Hier is veel OH⁻.', d: 3.5 }],
        [2, 'rij', { type: 'oh', n: 7, pad: 'recht', gat: 0.25 }],
        [6, 'rij', { type: 'na', n: 6, pad: 'golf', gat: 0.3 }],
        [10, 'rij', { type: 'nh4', n: 3, pad: 'stop', gat: 0.6 }],
        [14, 'tegel', { soort: 'cl', x: 180 }],
        [15, 'zwaai', { type: 'oh', n: 8, kant: 'R', y: 130, gat: 0.25 }],
        [17, 'zwaai', { type: 'na', n: 8, kant: 'L', y: 210, gat: 0.25 }],
        [22, 'v', { type: 'nh4', n: 5, x: 180 }],
        [27, 'kolom', { type: 'oh', n: 8, x: 60, pad: 'duik', gat: 0.3 }],
        [27, 'kolom', { type: 'na', n: 8, x: 300, pad: 'duik', gat: 0.3 }],
        [33, 'tegel', { soort: 'na', x: 260 }],
        [34, 'willekeurig', { type: ['oh', 'na', 'cl', 'h3o'], n: 18, pad: 'recht', gat: 0.25 }],
        [41, 'rij', { type: 'hcl', n: 4, pad: 'stop', gat: 0.5 }],
        [46, 'tegel', { soort: 'u', x: 100 }],
        [47, 'v', { type: 'oh', n: 9, x: 180 }],
        [51, 'rij', { type: 'nh4', n: 4, pad: 'golf', gat: 0.6 }],
        [56, 'zwaai', { type: 'cl', n: 12, kant: 'L', y: 150, gat: 0.18 }],
        [58, 'zwaai', { type: 'na', n: 12, kant: 'R', y: 210, gat: 0.18 }],
        [63, 'willekeurig', { type: ['oh', 'nh4', 'na'], n: 14, pad: 'golf', gat: 0.3 }]
      ] },
    { id: '2-3', wereld: 2, naam: 'Zwavelzuur', duur: 36, tint: 3, baas: 'h2so4',
      ster4: { tekst: 'Versla zwavelzuur zonder bom', test: s => s.baasTijd > 0 && s.bommen === 0 },
      regels: [
        [5, 'geschut', { kant: 'L', lading: '+' }],
        [5, 'geschut', { kant: 'R', lading: '-' }],
        [12, 'onder', { type: 'oh', n: 6, gat: 0.3 }],
        [18, 'geschut', { kant: 'L', lading: '-' }],
        [18, 'geschut', { kant: 'R', lading: '+' }],
        [24, 'onder', { type: 'h3o', n: 6, gat: 0.3 }],
        [1, 'rij', { type: 'h3o', n: 6, pad: 'recht', gat: 0.25 }],
        [4, 'rij', { type: 'oh', n: 6, pad: 'golf', gat: 0.25 }],
        [8, 'tegel', { soort: 'fe', x: 180 }],
        [9, 'rij', { type: 'hcl', n: 4, pad: 'stop', gat: 0.5 }],
        [14, 'zwaai', { type: 'cl', n: 10, kant: 'L', y: 130, gat: 0.2 }],
        [15, 'zwaai', { type: 'na', n: 10, kant: 'R', y: 190, gat: 0.2 }],
        [20, 'tegel', { soort: 'he', x: 120 }],
        [21, 'v', { type: 'nh4', n: 5, x: 180 }],
        [27, 'willekeurig', { type: ['h3o', 'oh'], n: 14, pad: 'duik', gat: 0.25 }],
        [33, 'tekst', { t: 'Waarschuwing: zwavelzuur nadert', d: 2.5 }],
        [35, 'baas', { soort: 'h2so4' }]
      ] },
    { id: '3-1', wereld: 3, naam: 'Koper', duur: 72, tint: 4,
      ster4: { tekst: 'Vernietig 3 metaalroosters', test: s => (s.typen.rooster || 0) >= 3 },
      regels: [
        [0.5, 'tekst', { t: 'Metaalionen zijn positief: ze hebben elektronen afgestaan.', d: 3.5 }],
        [2, 'rij', { type: 'cu', n: 6, pad: 'recht', gat: 0.25 }],
        [5, 'zwaai', { type: 'elek', n: 12, kant: 'L', y: 120, gat: 0.12 }],
        [8, 'tekst', { t: 'Een metaalrooster is taai. Het valt uiteen in losse ionen.', d: 3 }],
        [9, 'rij', { type: 'rooster', n: 2, pad: 'recht', gat: 0.1, x0: 110, x1: 250 }],
        [14, 'geschut', { kant: 'L', lading: '-' }],
        [15, 'zwaai', { type: 'elek', n: 12, kant: 'R', y: 160, gat: 0.12 }],
        [18, 'tegel', { soort: 'cl', x: 180 }],
        [20, 'v', { type: 'zn', n: 7, x: 180 }],
        [24, 'onder', { type: 'elek', n: 8, gat: 0.2 }],
        [27, 'rij', { type: 'rooster', n: 3, pad: 'recht', gat: 0.2, x0: 70, x1: 290 }],
        [33, 'geschut', { kant: 'R', lading: '+' }],
        [34, 'willekeurig', { type: ['cu', 'zn', 'elek'], n: 18, pad: 'golf', gat: 0.25 }],
        [41, 'tegel', { soort: 'he', x: 100 }],
        [43, 'kolom', { type: 'elek', n: 10, x: 70, pad: 'duik', gat: 0.15 }],
        [43, 'kolom', { type: 'elek', n: 10, x: 290, pad: 'duik', gat: 0.15 }],
        [48, 'rij', { type: 'rooster', n: 2, pad: 'golf', gat: 0.6 }],
        [52, 'onder', { type: 'cu', n: 6, gat: 0.3 }],
        [56, 'geschut', { kant: 'L', lading: '+' }], [56, 'geschut', { kant: 'R', lading: '-' }],
        [58, 'willekeurig', { type: ['cu', 'zn', 'elek', 'elek'], n: 20, pad: 'recht', gat: 0.2 }]
      ] },
    { id: '3-2', wereld: 3, naam: 'Roest', duur: 74, tint: 4,
      ster4: { tekst: 'Haal een combo van 30', test: s => s.maxCombo >= 30 },
      regels: [
        [1, 'rij', { type: 'fe3', n: 5, pad: 'recht', gat: 0.3 }],
        [4, 'tekst', { t: 'Roest valt uiteen in Fe³⁺-ionen.', d: 3 }],
        [5, 'rij', { type: 'fe2o3', n: 3, pad: 'stop', gat: 0.5, x0: 80, x1: 280 }],
        [10, 'zwaai', { type: 'elek', n: 14, kant: 'L', y: 140, gat: 0.1 }],
        [12, 'geschut', { kant: 'L', lading: '+' }], [12, 'geschut', { kant: 'R', lading: '+' }],
        [16, 'tegel', { soort: 'fe', x: 180 }],
        [17, 'v', { type: 'fe3', n: 7, x: 180 }],
        [22, 'onder', { type: 'fe3', n: 5, gat: 0.35 }],
        [26, 'rij', { type: 'fe2o3', n: 4, pad: 'golf', gat: 0.5 }],
        [31, 'willekeurig', { type: ['fe3', 'elek', 'o2'], n: 18, pad: 'recht', gat: 0.25 }],
        [37, 'tegel', { soort: 'u', x: 260 }],
        [38, 'rij', { type: 'rooster', n: 3, pad: 'recht', gat: 0.2 }],
        [42, 'geschut', { kant: 'L', lading: '-' }], [44, 'geschut', { kant: 'R', lading: '+' }],
        [46, 'zwaai', { type: 'elek', n: 16, kant: 'R', y: 120, gat: 0.1 }],
        [50, 'rij', { type: 'fe2o3', n: 3, pad: 'stop', gat: 0.4 }],
        [55, 'onder', { type: 'elek', n: 10, gat: 0.15 }],
        [60, 'willekeurig', { type: ['fe3', 'fe2o3', 'elek'], n: 16, pad: 'golf', gat: 0.3 }]
      ] },
    { id: '3-3', wereld: 3, naam: 'Batterij', duur: 34, tint: 4, baas: 'batterij',
      ster4: { tekst: 'Versla de batterij zonder treffer', test: s => s.baasTijd > 0 && s.geraakt === 0 },
      regels: [
        [1, 'rij', { type: 'zn', n: 6, pad: 'recht', gat: 0.25 }],
        [3, 'geschut', { kant: 'L', lading: '+' }], [3, 'geschut', { kant: 'R', lading: '-' }],
        [6, 'zwaai', { type: 'elek', n: 14, kant: 'L', y: 130, gat: 0.1 }],
        [9, 'tegel', { soort: 'na', x: 180 }],
        [10, 'rij', { type: 'rooster', n: 2, pad: 'recht', gat: 0.2, x0: 110, x1: 250 }],
        [15, 'onder', { type: 'cu', n: 6, gat: 0.3 }],
        [19, 'tegel', { soort: 'he', x: 120 }],
        [20, 'willekeurig', { type: ['cu', 'zn', 'elek'], n: 16, pad: 'golf', gat: 0.25 }],
        [27, 'rij', { type: 'fe2o3', n: 3, pad: 'stop', gat: 0.4 }],
        [31, 'tekst', { t: 'Waarschuwing: batterij nadert. Let op de polen!', d: 2.5 }],
        [33, 'baas', { soort: 'batterij' }]
      ] },
    { id: '4-1', wereld: 4, naam: 'Lucht', duur: 72, tint: 5,
      ster4: { tekst: 'Vang 60 ionen op', test: s => s.gevangen >= 60 },
      regels: [
        [0.5, 'tekst', { t: 'Lucht is vooral stikstof en zuurstof.', d: 3 }],
        [2, 'rij', { type: 'n2', n: 7, pad: 'recht', lading: 'wissel', gat: 0.2 }],
        [5, 'rij', { type: 'o2', n: 5, pad: 'golf', lading: 'toeval', gat: 0.3 }],
        [9, 'rij', { type: 'co2', n: 4, pad: 'stop', lading: 'wissel', gat: 0.4 }],
        [13, 'geschut', { kant: 'L', lading: '+' }],
        [14, 'zwaai', { type: 'h2o', n: 10, kant: 'R', y: 150, lading: 'wissel', gat: 0.18 }],
        [18, 'tegel', { soort: 'cl', x: 180 }],
        [19, 'onder', { type: 'n2', n: 6, lading: 'toeval', gat: 0.3 }],
        [23, 'v', { type: 'co2', n: 5, x: 180, lading: '-' }],
        [28, 'willekeurig', { type: ['n2', 'o2', 'h2o', 'co2'], n: 20, pad: 'recht', lading: 'toeval', gat: 0.25 }],
        [34, 'geschut', { kant: 'R', lading: '-' }],
        [36, 'rij', { type: 'ch4', n: 6, pad: 'golf', lading: '+', gat: 0.3 }],
        [40, 'tegel', { soort: 'he', x: 260 }],
        [42, 'zwaai', { type: 'o2', n: 12, kant: 'L', y: 120, lading: 'wissel', gat: 0.15 }],
        [46, 'rij', { type: 'co2', n: 5, pad: 'stop', lading: 'toeval', gat: 0.3 }],
        [51, 'onder', { type: 'h2o', n: 8, lading: 'wissel', gat: 0.25 }],
        [55, 'geschut', { kant: 'L', lading: '-' }], [55, 'geschut', { kant: 'R', lading: '+' }],
        [58, 'willekeurig', { type: ['n2', 'o2', 'co2', 'ch4'], n: 22, pad: 'golf', lading: 'toeval', gat: 0.22 }]
      ] },
    { id: '4-2', wereld: 4, naam: 'Ozonlaag', duur: 74, tint: 6,
      ster4: { tekst: 'Vernietig 8 cfk’s', test: s => (s.typen.cfk || 0) >= 8 },
      regels: [
        [0.5, 'tekst', { t: 'Cfk’s breken ozon af. Schiet ze uit de lucht!', d: 3.5 }],
        [2, 'rij', { type: 'o3', n: 5, pad: 'recht', lading: 'wissel', gat: 0.3 }],
        [6, 'rij', { type: 'cfk', n: 2, pad: 'stop', lading: '+', gat: 0.4, x0: 120, x1: 240 }],
        [11, 'zwaai', { type: 'o2', n: 10, kant: 'L', y: 130, lading: 'toeval', gat: 0.15 }],
        [13, 'geschut', { kant: 'R', lading: '-' }],
        [16, 'tegel', { soort: 'fe', x: 180 }],
        [17, 'v', { type: 'o3', n: 7, x: 180, lading: 'wissel' }],
        [22, 'rij', { type: 'cfk', n: 3, pad: 'golf', lading: 'wissel', gat: 0.5 }],
        [27, 'onder', { type: 'o3', n: 6, lading: 'toeval', gat: 0.3 }],
        [31, 'willekeurig', { type: ['o3', 'o2', 'n2'], n: 18, pad: 'recht', lading: 'toeval', gat: 0.25 }],
        [36, 'geschut', { kant: 'L', lading: '+' }], [36, 'geschut', { kant: 'R', lading: '-' }],
        [38, 'rij', { type: 'cfk', n: 3, pad: 'stop', lading: '-', gat: 0.4 }],
        [43, 'tegel', { soort: 'u', x: 100 }],
        [45, 'zwaai', { type: 'o3', n: 12, kant: 'R', y: 150, lading: 'wissel', gat: 0.15 }],
        [50, 'onder', { type: 'cfk', n: 3, lading: 'wissel', gat: 0.6 }],
        [54, 'v', { type: 'o3', n: 9, x: 180, lading: 'toeval' }],
        [59, 'willekeurig', { type: ['cfk', 'o3', 'o2'], n: 16, pad: 'golf', lading: 'toeval', gat: 0.3 }]
      ] },
    { id: '4-3', wereld: 4, naam: 'Ozonschild', duur: 34, tint: 6, baas: 'ozon',
      ster4: { tekst: 'Versla het ozonschild binnen 75 s', test: s => s.baasTijd > 0 && s.baasTijd <= 75 },
      regels: [
        [1, 'rij', { type: 'o2', n: 7, pad: 'recht', lading: 'wissel', gat: 0.2 }],
        [4, 'rij', { type: 'cfk', n: 2, pad: 'stop', lading: '+', gat: 0.4, x0: 110, x1: 250 }],
        [6, 'geschut', { kant: 'L', lading: '-' }], [6, 'geschut', { kant: 'R', lading: '+' }],
        [9, 'tegel', { soort: 'cl', x: 180 }],
        [11, 'zwaai', { type: 'o3', n: 12, kant: 'L', y: 130, lading: 'wissel', gat: 0.15 }],
        [16, 'onder', { type: 'n2', n: 6, lading: 'toeval', gat: 0.3 }],
        [19, 'tegel', { soort: 'he', x: 260 }],
        [20, 'willekeurig', { type: ['o3', 'cfk', 'o2'], n: 14, pad: 'golf', lading: 'toeval', gat: 0.3 }],
        [27, 'rij', { type: 'cfk', n: 3, pad: 'stop', lading: 'wissel', gat: 0.4 }],
        [31, 'tekst', { t: 'Waarschuwing: het ozonschild. Schiet eerst gaten in de ring!', d: 3 }],
        [33, 'baas', { soort: 'ozon' }]
      ] }
  ];

  // Speelbare atomen: vrijspelen met sterren
  const ATOOM = [
    { id: 'C', naam: 'Koolstof', sterren: 0, uitleg: 'In balans: alles gemiddeld.', snel: 1, leven: 0, vuur: 1, schade: 1, magneet: 1, bom: 0, banen: 2, kern: 6, kleur: '#38c6ff' },
    { id: 'H', naam: 'Waterstof', sterren: 6, uitleg: 'Snel en schiet sneller, maar één leven minder.', snel: 1.25, leven: -1, vuur: 1.25, schade: 1, magneet: 1, bom: 0, banen: 1, kern: 1, kleur: '#e9fbff' },
    { id: 'Fe', naam: 'IJzer', sterren: 12, uitleg: 'Trager, maar een extra leven en een sterke magneet.', snel: 0.85, leven: 1, vuur: 1, schade: 1, magneet: 1.7, bom: 0, banen: 4, kern: 10, kleur: '#ff8a5c' },
    { id: 'U', naam: 'Uranium', sterren: 18, uitleg: 'Zware schoten en een extra bom, maar instabiel: één leven minder.', snel: 0.95, leven: -1, vuur: 1, schade: 1.4, magneet: 1, bom: 1, banen: 6, kern: 14, kleur: '#c6ff4f' }
  ];

  return { ATOOM, EL, MOL, ENEMY, BOSS, BOEK, TEGEL, WAPEN, XP_GRENS, UPGRADE, STAND, WERELD, LEVEL, deg };
})();
