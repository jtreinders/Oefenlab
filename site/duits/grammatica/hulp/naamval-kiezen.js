/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Een naamval is een jas die bij een rol hoort. Speel je de hoofdrol, dan draag je ${e('der')}. Word je gepakt of gezien, dan krijg je ${e('den')}. Krijg je iets, dan draag je ${e('dem')}.`, `De hond blijft dezelfde hond. Alleen zijn rol in de zin verandert, en daarmee zijn jas.`)
      + anim('de-nk-jas', 'Dezelfde hond krijgt per rol een andere jas.', [
        ['De hond doet iets: der Hund bellt.', { ...Z(45, 'lw:der*3 Hund:Hund bellt'), h: ['hond', 180, 180, { z: 1.5 }], j: ['jas', 300, 180, { k: 3 }] }],
        ['Ik zie de hond: den Hund.', { ...Z(45, 'ich sehe lw:den*2 Hund:Hund'), h: ['hond', 210, 180, { z: 1.5 }], p: ['pop', 110, 180, { wijst: 1 }], j: ['jas', 300, 180, { k: 2 }] }],
        ['De hond krijgt iets: dem Hund.', { ...Z(45, 'ich gebe lw:dem*4 Hund:Hund Brot:Brot'), h: ['hond', 210, 180, { z: 1.5 }], p: ['pop', 110, 180, { wijst: 1 }], b: ['brood', 160, 180, { z: .7 }], j: ['jas', 300, 180, { k: 4 }] }]
      ])
  },
  'vb-ond': {
    snap: P(`Zoek het onderwerp met een proef: verander het in meervoud. Verandert het werkwoord mee? Dan heb je het onderwerp te pakken. ${e('Der Vater kocht')} wordt ${e('die Väter kochen')}.`, `Let op: het onderwerp staat niet altijd vooraan. De proef werkt ook dan.`)
      + anim('de-nk-proef', 'Als het onderwerp meervoud wordt, verandert het werkwoord mee.', [
        ['Eén vader: kocht.', { ...Z(45, 'lw:der Vater:Vater kocht +uit:…*g'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['Maak er meer van: die Väter.', { ...Z(45, 'lw:die*2 Vater:Väter*2 kocht +uit:…*g'), p: ['pop', 155, 182, { z: 1.2 }], q: ['pop', 210, 182, { z: 1.2, k: 4 }] }],
        ['Het werkwoord doet mee: kochen. Dit is het onderwerp.', { ...Z(45, 'lw:die*2 Vater:Väter*2 kocht:koch +uit:en*2'), p: ['pop', 155, 182, { z: 1.2 }], q: ['pop', 210, 182, { z: 1.2, k: 4 }] }]
      ])
  },
  'vb-twee': {
    snap: P(`Volg het ding dat van hand tot hand gaat. Wat verhuist er? Dat is het lijdend voorwerp: Akkusativ. Bij wie komt het aan? Dat is het meewerkend voorwerp: Dativ.`, `Kun je er <i>aan</i> voor zetten in het Nederlands? Dan is het Dativ: aan de hond.`)
      + anim('de-nk-geven', 'De bal gaat van de jongen naar de hond.', [
        ['Wie geeft er? er. Dat is het onderwerp.', { ...Z(45, 'er*1 gibt'), p: ['pop', 90, 180, { wijst: 1 }], b: ['bal', 125, 180], h: ['hond', 270, 180, { z: 1.2 }] }],
        ['Wat gaat er weg? den Ball: Akkusativ.', { ...Z(45, 'er gibt den*2 Ball:Ball*2'), p: ['pop', 90, 180, { wijst: 1 }], b: ['bal', 180, 150], h: ['hond', 270, 180, { z: 1.2 }] }],
        ['Bij wie komt hij aan? dem Hund: Dativ.', { ...Z(45, 'er gibt dem*4 Hund:Hund*4 den*2 Ball:Ball*2'), p: ['pop', 90, 180], b: ['bal', 225, 180], h: ['hond', 270, 180, { z: 1.2 }] }]
      ])
  },
  'vb-ngd': {
    snap: P(`Bij ${e('sein')} staat er een isgelijkteken in de zin. Links en rechts gaat het over dezelfde persoon. Daarom dragen ze ook dezelfde jas: allebei Nominativ.`, `Vergelijk: ik zie de baas. Dat zijn twee mensen, dus daar komt wel een Akkusativ.`)
      + anim('de-nk-gelijk', 'Bij sein gaat het links en rechts over dezelfde persoon.', [
        ['Er ist der Chef: één persoon.', { ...Z(45, 'er*3 ist der*3 Chef:Chef*3'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['ist werkt als een isgelijkteken.', { ...Z(45, 'er*3 ist:=*t der*3 Chef:Chef*3'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['Bij sehen zijn het er twee: den Chef.', { ...Z(45, 'er*3 ist:sieht den*2 Chef:Chef*2'), p: ['pop', 130, 182, { z: 1.2, wijst: 1 }], q: ['pop', 230, 182, { z: 1.2, k: 2 }] }]
      ])
  },
  'vb-tijd': {
    snap: P(`Zegt een groepje woorden wanneer of hoelang iets duurt, en staat er geen voorzetsel voor? Dan is het Akkusativ: ${e('den ganzen Tag, jeden Montag, letzten Sommer')}.`, `Staat er wel een voorzetsel, dan beslist het voorzetsel: ${e('am Montag')} heeft Dativ.`)
      + anim('de-nk-tijd', 'De hele dag lang, zonder voorzetsel: den.', [
        ['’s Ochtends begint het.', { ...Z(45, 'lw:den*2 ganzen Tag:Tag'), k: ['klok', 180, 180, { z: 2, u: 8 }] }],
        ['Het duurt en duurt.', { ...Z(45, 'lw:den*2 ganzen Tag:Tag'), k: ['klok', 180, 180, { z: 2, u: 14 }] }],
        ['Hoelang? den ganzen Tag: Akkusativ.', { ...Z(45, 'lw:den*2 ganzen Tag:Tag'), k: ['klok', 180, 180, { z: 2, u: 20 }], m: ['maan', 290, 150] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Werk altijd in dezelfde volgorde, als poortjes op een vliegveld. Poort 1: staat er een voorzetsel? Poort 2: is het het onderwerp, of staat er een vorm van ${e('sein')}? Poort 3: aan wie, of wat?`, `Pas na de poortjes kijk je naar het geslacht. Doe je het andersom, dan raad je maar.`)
      + anim('de-nk-poort', 'Loop drie poortjes door, daarna kies je het lidwoord.', [
        ['Poort 1: staat er een voorzetsel voor?', { ...Z(45, 'mit*2 …*g Zug:Zug'), d: ['deur', 100, 182, { open: 1 }], e: ['deur', 180, 182], f: ['deur', 260, 182], p: ['pop', 60, 182] }],
        ['Ja: mit. Dan is het Dativ. Klaar!', { ...Z(45, 'mit*2 dem*4 Zug:Zug'), d: ['deur', 100, 182, { open: 1 }], e: ['deur', 180, 182], f: ['deur', 260, 182], p: ['pop', 135, 182, { arm: 1 }] }],
        ['Nee? Dan poort 2: het onderwerp?', { ...Z(45, 'ich nehme …*g Zug:Zug'), d: ['deur', 100, 182, { open: 1 }], e: ['deur', 180, 182, { open: 1 }], f: ['deur', 260, 182], p: ['pop', 218, 182] }],
        ['Poort 3: wat neem ik? den Zug, Akkusativ.', { ...Z(45, 'ich nehme den*2 Zug:Zug'), d: ['deur', 100, 182, { open: 1 }], e: ['deur', 180, 182, { open: 1 }], f: ['deur', 260, 182, { open: 1 }], p: ['pop', 310, 182, { arm: 1 }] }]
      ]),
    voorkennis: [{ naar: 'nominativ-akkusativ.html?tab=uitleg', tekst: 'Nominativ en Akkusativ', waarom: 'Daar leer je het onderwerp en het lijdend voorwerp kennen.' }, { naar: 'dativ.html?tab=uitleg', tekst: 'Dativ', waarom: 'Daar leer je de derde naamval kennen.' }]
  },
  vervolg: [{ naar: 'mein-kein-naamvallen.html?tab=uitleg', tekst: 'Mein en kein in elke naamval', waarom: 'Daar gebruik je de naamvallen bij mein, dein en kein.' }]
};
