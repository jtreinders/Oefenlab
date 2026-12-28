/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Je hoeft geen nieuw rijtje te leren. De laatste letter van het lidwoord verhuist gewoon mee: ${e('der')} geeft ${e('dieser')}, ${e('das')} geeft ${e('dieses')}, ${e('dem')} geeft ${e('diesem')}.`, `Alleen het begin verandert: ${e('dies-, jed-')} of ${e('welch-')}. De letter aan het einde vertelt de naamval.`)
      + anim('de-dj-letter', 'De laatste letter van het lidwoord verhuist mee.', [
        ['Bij Mann hoort der. Kijk naar de r.', { ...Z(45, 'de +k:r*2 Mann:Mann'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['De r verhuist naar dies-.', { ...Z(45, 'dies +e +k:r*2 Mann:Mann'), p: ['pop', 180, 182, { z: 1.2 }] }],
        ['Bij Kind hoort das: de s verhuist.', { ...Z(45, 'dies +e +k:s*4 Mann:Kind'), p: ['pop', 180, 182, { z: .8 }] }]
      ])
  },
  ...geen({ 'vb-dieser': 'Dit is het voorbeeld uit de animatie hierboven.' }),
  'vb-jeden': {
    snap: P(`${e('Jeder')} neemt mensen of dingen één voor één. Daarom staat er altijd enkelvoud achter: ${e('jedes Kind')}. Wil je iedereen in één keer, dan zeg je ${e('alle Kinder')}.`, `In het Nederlands is dat net zo: <i>elk kind</i>, maar <i>alle kinderen</i>.`)
      + anim('de-dj-elk', 'Jedes Kind wijst er één aan, alle Kinder iedereen.', [
        ['Eén voor één: jedes Kind.', { ...Z(45, 'jedes*2 Kind:Kind'), a: ['pop', 110, 182], b: ['pop', 180, 182], c: ['pop', 250, 182], r: ['kring', 110, 160, { b: 48, h: 66 }] }],
        ['Dan de volgende. Nog steeds enkelvoud.', { ...Z(45, 'jedes*2 Kind:Kind'), a: ['pop', 110, 182], b: ['pop', 180, 182], c: ['pop', 250, 182], r: ['kring', 180, 160, { b: 48, h: 66 }] }],
        ['Allemaal tegelijk: alle Kinder.', { ...Z(45, 'jedes:alle*4 Kind:Kinder*4'), a: ['pop', 110, 182], b: ['pop', 180, 182], c: ['pop', 250, 182], r: ['kring', 180, 160, { b: 210, h: 68 }] }]
      ])
  },
  'vb-welchem': {
    snap: P(`Een vraag met <i>welke</i> begint in het Duits vaak met een voorzetsel. Dat voorzetsel blijft de baas: ${e('mit')} vraagt Dativ, dus ${e('mit welchem')}.`, `Je kunt het nakijken met het antwoord. Zeg je ${e('mit dem Bus')}, dan vraag je ${e('mit welchem Bus')}. De m is dezelfde.`)
      + anim('de-dj-antwoord', 'De m uit het antwoord staat ook in de vraag.', [
        ['Het antwoord: mit dem Bus.', { ...Z(100, 'mit de +k:m*2 Bus:Bus'), b: ['bus', 180, 182, { z: 1.1 }] }],
        ['De vraag krijgt dezelfde m.', { ...Z(45, 'mit2:mit*3 welche +k2:m*2 Bus2:Bus ?*t'), ...Z(100, 'mit de +k:m*2 Bus:Bus'), b: ['bus', 180, 182, { z: 1.1 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Doe het in twee stappen. Zeg eerst de zin met een gewoon lidwoord: ${e('ich nehme den Zug')}. Vervang daarna ${e('den')} door ${e('diesen')}. De n blijft staan.`, `Zo gebruik je wat je al kunt. Je hoeft alleen de naamval goed te hebben.`)
      + anim('de-dj-ruil', 'Eerst het lidwoord, dan ruil je het voor diesen.', [
        ['Eerst met een gewoon lidwoord.', { ...Z(45, 'ich nehme de +k:n*2 Zug:Zug'), t: ['trein', 180, 182, { z: 1.4 }] }],
        ['Haal de- weg. De n blijft staan.', { ...Z(45, 'ich nehme …*g +k:n*2 Zug:Zug'), t: ['trein', 180, 182, { z: 1.4 }] }],
        ['Zet diese- ervoor: diesen Zug.', { ...Z(45, 'ich nehme diese*4 +k:n*2 Zug:Zug'), t: ['trein', 180, 182, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'naamval-kiezen.html?tab=uitleg', tekst: 'Welke naamval hoort hier?', waarom: 'Je hebt eerst de naamval nodig.' }]
  },
  vervolg: [{ naar: 'bijvoeglijk-na-der.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord na der', waarom: 'Na dieser, jeder en welcher gaat het bijvoeglijk naamwoord net als na der.' }]
};
