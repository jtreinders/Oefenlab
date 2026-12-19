/* Outlabrun — inhoud: 15 etappes in een piramide (1-2-3-4-5), zoals de klassieke arcaderacers.
   Links afslaan = makkelijker onderwerp, rechts = moeilijker. Rij 5 eindigt bij doel A t/m E.
   Kleuren: lucht (boven, onder), grond (licht, donker), berm (licht, donker), weg (licht, donker).
   decor: namen van tekeningen uit spel.js (SPRITES), met de kant ('L', 'R' of 'B' = beide) en de afstand tot de weg.
   achtergrond: soort horizon (zie ACHTERGROND in spel.js). Vragen komen uit vragen.js (zelfde nummer). */
window.OLR = (function () {
  'use strict';
  const ETAPPES = {
    1: { naam: 'Stoffenstrand', rij: 1, pos: 1, achtergrond: 'zee', lucht: ['#2f7fe0', '#bfe7ff'], grond: ['#ecd592', '#e2c97e'], berm: ['#ffffff', '#e02a2a'], weg: ['#7a7a80', '#727278'],
         decor: [['palm', 'B', 1.6, 5], ['palm', 'B', 2.6, 3], ['kolf', 'R', 2.2, 2], ['strandhuis', 'L', 3.2, 1], ['parasol', 'B', 1.9, 2]], verkeer: 10, bochten: 0.6, heuvels: 0.4,
         uitleg: 'Stoffen en hun eigenschappen' },
    2: { naam: 'Waterkust', rij: 2, pos: 1, achtergrond: 'zee', lucht: ['#3a8ae6', '#d4f0ff'], grond: ['#6fbf55', '#63b34a'], berm: ['#ffffff', '#2a6ae0'], weg: ['#78787e', '#707076'],
         decor: [['vuurtoren', 'L', 3.4, 1], ['druppel', 'R', 1.6, 2], ['rots', 'B', 2.2, 3], ['palm', 'R', 2.4, 3]], verkeer: 12, bochten: 0.7, heuvels: 0.6,
         uitleg: 'Water: fasen, oplossen en zuiveren' },
    3: { naam: 'Scheidingsrivier', rij: 2, pos: 2, achtergrond: 'heuvels', lucht: ['#3d86d8', '#cbe9ff'], grond: ['#5fae4a', '#55a242'], berm: ['#ffffff', '#e02a2a'], weg: ['#76767c', '#6e6e74'],
         decor: [['trechter', 'B', 2.0, 2], ['toren', 'R', 3.0, 1], ['boom', 'B', 1.8, 5], ['molen', 'L', 3.4, 1]], verkeer: 13, bochten: 0.9, heuvels: 0.8,
         uitleg: 'Mengsels scheiden' },
    4: { naam: 'Periodiek plateau', rij: 3, pos: 1, achtergrond: 'bergen', lucht: ['#4a7fe0', '#e0eaff'], grond: ['#8ccf5c', '#80c252'], berm: ['#ffffff', '#7a3ce0'], weg: ['#7a7a80', '#727278'],
         decor: [['element', 'B', 1.7, 4], ['atoom', 'R', 2.4, 2], ['boom', 'L', 2.2, 3]], verkeer: 13, bochten: 0.8, heuvels: 1.0,
         uitleg: 'Atoombouw en het periodiek systeem' },
    5: { naam: 'Verbrandingsvlakte', rij: 3, pos: 2, achtergrond: 'heuvels', lucht: ['#f0743c', '#ffd98a'], grond: ['#c9a24c', '#bd9642'], berm: ['#ffffff', '#e02a2a'], weg: ['#6e6a6a', '#666262'],
         decor: [['brander', 'B', 1.7, 3], ['kampvuur', 'L', 2.4, 2], ['driehoek', 'R', 1.8, 2], ['herfstboom', 'B', 2.4, 4]], verkeer: 14, bochten: 1.0, heuvels: 0.9,
         uitleg: 'Verbranden en ademhaling' },
    6: { naam: 'Zuurwoestijn', rij: 3, pos: 3, achtergrond: 'mesas', lucht: ['#3f7ee0', '#ffe9b8'], grond: ['#eab866', '#ddac58'], berm: ['#ffffff', '#e05a2a'], weg: ['#82786e', '#7a7066'],
         decor: [['cactus', 'B', 1.8, 5], ['phbord', 'R', 1.6, 2], ['rots', 'L', 2.6, 3]], verkeer: 15, bochten: 1.1, heuvels: 0.7,
         uitleg: 'Zuren, basen en de pH' },
    7: { naam: 'Krachtenkloof', rij: 4, pos: 1, achtergrond: 'kliffen', lucht: ['#4a86d6', '#d6ecff'], grond: ['#a89a7a', '#9c8e6e'], berm: ['#ffffff', '#e02a2a'], weg: ['#74747a', '#6c6c72'],
         decor: [['rotswand', 'B', 1.5, 6], ['kraan', 'R', 3.0, 1], ['veer', 'L', 1.8, 2]], verkeer: 15, bochten: 1.2, heuvels: 1.2,
         uitleg: 'Krachten en constructies' },
    8: { naam: 'Geluidsgolven', rij: 4, pos: 2, achtergrond: 'stad', lucht: ['#5a78e0', '#ffd0e8'], grond: ['#62b05a', '#58a450'], berm: ['#ffffff', '#ff4fd8'], weg: ['#76767c', '#6e6e74'],
         decor: [['speaker', 'B', 1.7, 3], ['stemvork', 'R', 2.2, 2], ['boom', 'L', 2.4, 3]], verkeer: 16, bochten: 1.1, heuvels: 1.0,
         uitleg: 'Geluid: trillingen en decibel' },
    9: { naam: 'Metaalbergen', rij: 4, pos: 3, achtergrond: 'bergen', lucht: ['#3a6ec8', '#dce8f8'], grond: ['#7f9a74', '#748f6a'], berm: ['#ffffff', '#e0a02a'], weg: ['#727278', '#6a6a70'],
         decor: [['hoogoven', 'R', 3.0, 1], ['erts', 'B', 1.9, 3], ['den', 'B', 2.2, 5]], verkeer: 16, bochten: 1.3, heuvels: 1.3,
         uitleg: 'Metalen, roest en elektrochemie' },
    10: { naam: 'Stroomstad', rij: 4, pos: 4, tunnel: true, achtergrond: 'stad', lucht: ['#3a2a7a', '#ff9a6a'], grond: ['#5a5a68', '#52525e'], berm: ['#ffe14d', '#3a3a46'], weg: ['#5e5e66', '#56565e'],
          decor: [['lantaarn', 'B', 1.35, 6], ['mast', 'L', 3.0, 1], ['batterij', 'R', 2.0, 2], ['gebouw', 'B', 3.4, 2]], verkeer: 18, bochten: 1.2, heuvels: 0.8,
          uitleg: 'Elektrische schakelingen' },
    11: { naam: 'Magneetmeer', rij: 5, pos: 1, brug: true, doel: 'A', achtergrond: 'meer', lucht: ['#3d8ae0', '#d8f2ff'], grond: ['#6cc05a', '#60b450'], berm: ['#ffffff', '#e02a2a'], weg: ['#78787e', '#707076'],
          decor: [['magneet', 'B', 1.8, 3], ['kompas', 'R', 1.6, 2], ['boom', 'L', 2.2, 4]], verkeer: 16, bochten: 1.1, heuvels: 1.0,
          uitleg: 'Magnetisme en elektromotoren' },
    12: { naam: 'Broeikasboulevard', rij: 5, pos: 2, doel: 'B', achtergrond: 'heuvels', lucht: ['#3f86e0', '#e2f6ff'], grond: ['#7cc85c', '#70bc52'], berm: ['#ffffff', '#2ab04a'], weg: ['#76767c', '#6e6e74'],
          decor: [['kas', 'B', 2.6, 3], ['turbine', 'L', 3.2, 2], ['zonnepaneel', 'R', 1.8, 3]], verkeer: 17, bochten: 1.2, heuvels: 1.0,
          uitleg: 'Broeikaseffect en energie' },
    13: { naam: 'Zoutvlakte', rij: 5, pos: 3, doel: 'C', achtergrond: 'zoutbergen', lucht: ['#4a8ae8', '#f2f8ff'], grond: ['#f2f2f6', '#e4e6ee'], berm: ['#3ee8ff', '#e02a2a'], weg: ['#7c7c84', '#74747c'],
          decor: [['kristal', 'B', 1.9, 4], ['zoutberg', 'B', 2.8, 2]], verkeer: 18, bochten: 1.3, heuvels: 0.9,
          uitleg: 'Zouten en reacties' },
    14: { naam: 'Stralingsveld', rij: 5, pos: 4, doel: 'D', achtergrond: 'koeltorens', lucht: ['#6a7ac8', '#f2e8b0'], grond: ['#b8b46a', '#acA860'], berm: ['#ffe14d', '#202020'], weg: ['#6e6e74', '#66666c'],
          decor: [['stralingsbord', 'B', 1.6, 3], ['koeltoren', 'L', 3.6, 1], ['geiger', 'R', 1.8, 2]], verkeer: 19, bochten: 1.4, heuvels: 1.1,
          uitleg: 'Straling en kernen' },
    15: { naam: 'Heelalhoogte', rij: 5, pos: 5, doel: 'E', achtergrond: 'ruimte', lucht: ['#05061a', '#2a1a5a'], grond: ['#2a2a4a', '#242442'], berm: ['#ffffff', '#ff4fd8'], weg: ['#4a4a5a', '#424252'],
          decor: [['observatorium', 'L', 3.0, 1], ['raket', 'R', 3.0, 1], ['telescoop', 'B', 1.9, 3]], verkeer: 20, bochten: 1.5, heuvels: 1.4, nacht: true,
          uitleg: 'Het heelal' }
  };
  // Piramide: vanuit (rij, pos) gaat links naar (rij+1, pos) en rechts naar (rij+1, pos+1).
  const OPBOUW = [[1], [2, 3], [4, 5, 6], [7, 8, 9, 10], [11, 12, 13, 14, 15]];
  const volgende = (nr, kant) => { const e = ETAPPES[nr]; if (e.rij >= 5) return null; return OPBOUW[e.rij][e.pos - 1 + (kant === 'R' ? 1 : 0)]; };
  // Vijf eindes, net als het origineel. Elk doel heeft een eigen eindscène (zie EINDES in spel.js).
  const DOELEN = {
    A: { titel: 'Diploma-uitreiking', tekst: 'Je rijdt de aula binnen en krijgt je diploma. Gefeliciteerd!' },
    B: { titel: 'Proefjesshow', tekst: 'Olifantentandpasta! Het schuim spuit metershoog. Het publiek gaat uit z’n dak.' },
    C: { titel: 'De grote uitvinding', tekst: 'Je gloeilamp gaat aan. Een uitvinding die de wereld verlicht!' },
    D: { titel: 'De Nobelprijs', tekst: 'Voor je onderzoek naar straling krijg je de Nobelprijs. Wat een eer!' },
    E: { titel: 'Lancering', tekst: 'Je raket stijgt op naar de sterren. Op naar het volgende lab: de ruimte!' }
  };
  // Radiozenders: eigen nummers in de stijl van arcade-fusion uit de jaren 80 (zie MUZIEK in spel.js).
  const ZENDERS = [
    { id: 'valentie', titel: 'Valentie', sfeer: 'zonnig, Latin en steeldrum' },
    { id: 'lichtsnelheid', titel: 'Lichtsnelheid', sfeer: 'snel en opzwepend' },
    { id: 'uit', titel: 'Radio uit', sfeer: 'alleen de motor' }
  ];
  return { ETAPPES, OPBOUW, volgende, DOELEN, ZENDERS };
})();
