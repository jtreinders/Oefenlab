/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'verleden-tijd-zwak.html?tab=uitleg', tekst: 'Verleden tijd: zwakke werkwoorden', waarom: 'Daar leer je wanneer je een d hoort en wanneer een t.' }],
    snap: P('Een voltooid deelwoord vertelt dat iets <b>klaar</b> is. Het heeft een helper nodig. <i>Ik heb de taart gebakken.</i> <b>Heb</b> is de helper, <b>gebakken</b> is het deelwoord.', 'De twee staan vaak ver uit elkaar, als twee boekensteunen. Zoek dus eerst de helper: een vorm van <i>hebben, zijn</i> of <i>worden</i>. Kijk daarna achteraan.')
      + anim('nl-vd-taart', 'Eerst de taart bakken, dan is hij gebakken.', [
        ['Ik bak een taart. Nog bezig.', { ...Z(45, 'ik bak*3 een_taart'), p: ['pop', 110, 182, { wijst: 1 }], k: ['klok', 230, 182, { u: 3 }] }],
        ['Klaar! Ik heb … Dat is de helper.', { ...Z(45, 'ik heb*2 een_taart …*g'), p: ['pop', 110, 182, { arm: 1 }], t: ['taart', 180, 182, { z: 1.4 }], k: ['klok', 270, 182, { u: 5 }] }],
        ['En achteraan het deelwoord: gebakken.', { ...Z(45, 'ik heb*2 een_taart …:gebakken*2'), p: ['pop', 110, 182, { arm: 1 }], t: ['taart', 180, 182, { z: 1.4 }] }]
      ])
  },
  'vb-gebeld': {
    snap: P('Je hoort achteraan altijd een t: <i>getekent</i>, <i>gestopt</i>. Je oor helpt niet. Maak het woord langer met een e: <i>de geteken<b>d</b>e boom</i>, <i>de gestop<b>t</b>e trein</i>.', 'Nu hoor je het verschil wel. Hoor je <i>-de</i>? Schrijf een d. Hoor je <i>-te</i>? Schrijf een t.')
      + anim('nl-vd-langer', 'Getekende laat een d horen, gestopte een t.', [
        ['Geteken… met d of t?', { ...Z(45, 'geteken*3 +x:?*g'), b: ['boom', 200, 182, { z: 1.4 }], q: ['potlood', 260, 160], o: ['oor', 80, 180, { z: 1.3 }] }],
        ['Langer: de getekende boom. Je hoort een d.', { ...Z(45, 'geteken*3 +x:d*4 +e*5 boom'), b: ['boom', 200, 182, { z: 1.4 }], q: ['potlood', 260, 160], o: ['oor', 80, 180, { z: 1.3 }], g: ['geluid', 115, 180] }],
        ['Gestopt: de gestopte trein. Je hoort een t.', { ...Z(45, 'geteken:gestop*3 +x:t*2 +e*5 boom:trein'), b: ['trein', 220, 182, { z: 1.4 }], o: ['oor', 80, 180, { z: 1.3 }], g: ['geluid', 115, 180] }]
      ])
  },
  ...geen({ 'vb-gefietst': 'De verlengproef staat in beeld bij gebeld.', 'vb-gelopen': 'Sterk, dus op -en; dat staat er al.', 'vb-betaald': 'Een vaste regel voor be-, ge- en ver-; dat staat er al.', 'vb-verhuisd': 'Het kijken naar het hele werkwoord heeft hulp bij Verleden tijd: zwakke werkwoorden.', 'zo-doe-je-het': 'De stappen horen bij de uitleg en bij gebeld; daar staat de hulp.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  vervolg: [{ naar: 'homofone-werkwoordsvormen.html?tab=uitleg', tekst: 'Homofone werkwoordsvormen', waarom: 'Daar kies je tussen vormen die hetzelfde klinken.' }, { naar: 'werkwoordstijden.html?tab=uitleg', tekst: 'Werkwoordstijden', waarom: 'Daar zet je alle tijden naast elkaar.' }]
}
