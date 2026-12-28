/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

// Per les één plek. De zinnen zijn kort en eenvoudig: veel leerlingen lezen pas kort Nederlands.
const volgorde = {
  snap: P('Kijk naar het werkwoord. In een gewone zin staat het op <b>plaats 2</b>.', '<i>Wij <b>eten</b> vanavond pizza.</i> Zet je <i>vanavond</i> op plaats 1? Dan gaat <i>wij</i> naar plaats 3. Het werkwoord blijft staan: <i>Vanavond <b>eten</b> wij pizza.</i>')
    + anim('n2-plaats', 'Eten blijft op plaats 2. Wij en vanavond wisselen.', [
      ['Wij eten vanavond pizza. Eten staat op plaats 2.', { ...Z(45, 'wij:wij*3^1 eten*2^2 van:vanavond*4^3 pizza^4'), p: ['pizza', 180, 182, { z: 1.5 }] }],
      ['Vanavond gaat naar plaats 1. Eten blijft op 2.', { ...Z(45, 'van:vanavond*4^1 eten*2^2 wij:wij*3^3 pizza^4'), p: ['pizza', 180, 182, { z: 1.5 }], m: ['maan', 60, 150] }],
      ['Wij staat nu op plaats 3. Goed!', { ...Z(45, 'van:vanavond*4^1 eten*2^2 wij:wij*3^3 pizza^4'), p: ['pizza', 180, 182, { z: 1.5 }], m: ['maan', 60, 150], v: ['vink', 280, 150] }]
    ])
};

export const HULP = {
  alfabet: {
    snap: P('Een letter heeft een <b>naam</b> en een <b>klank</b>. De letter <b>v</b> heet: <i>vee</i>. Dat is de naam.', 'In het woord <i>vogel</i> zeg je niet <i>vee</i>. Je zegt: <i>vvv</i>. Dat is de klank. Je zegt dus: <i>vvv-ogel</i>. In woorden gebruik je de klank.')
      + anim('n2-naam', 'De letter v heet vee. In vogel hoor je vvv.', [
        ['Dit is de letter v.', { ...Z(60, 'v*2', { m: 30 }) }],
        ['De naam van de letter is: vee.', { ...Z(60, 'v*2', { m: 30 }), p: ['pop', 100, 184, { z: 1.2 }], b: ['ballon', 115, 130, { t: 'vee' }] }],
        ['In vogel hoor je de klank: vvv.', { ...Z(60, 'v*2 +ogel', { m: 30 }), p: ['pop', 100, 184, { z: 1.2 }], b: ['ballon', 115, 130, { t: 'vvv' }], d: ['vogel', 250, 180, { z: 1.4 }] }]
      ])
  },
  klinkers: {
    snap: P('Kijk naar <i>zon</i>. Er is één <b>o</b>. De klank is kort. Kijk nu naar <i>zoon</i>. Er zijn twee letters: <b>oo</b>. Je zegt ze niet twee keer. Het is één lange klank.', 'Een zon is geen zoon. De klank verandert het woord. Luister dus goed: kort of lang?')
      + anim('n2-zoon', 'Zon heeft één o en is kort. Zoon heeft oo en is lang.', [
        ['Zon. Eén o. De klank is kort.', { ...Z(50, 'z +o*2 +n', { m: 24 }), a: ['zon', 180, 188, { z: 1.2 }], l: ['balk', 165, 105, { b: 30, k: 2 }] }],
        ['Er komt een o bij: oo.', { ...Z(50, 'z +o*2 +o2:o*2 +n', { m: 24 }), l: ['balk', 130, 105, { b: 100, k: 2 }] }],
        ['Zoon. Twee letters, één lange klank.', { ...Z(50, 'z +o*2 +o2:o*2 +n', { m: 24 }), l: ['balk', 130, 105, { b: 100, k: 2 }], p: ['pop', 160, 186, { z: 1.3 }], q: ['pop', 210, 186] }]
      ])
  },
  woorden: {
    snap: P('Leer niet alleen: <i>appel</i>. Leer: <i><b>de</b> appel</i>. En leer: <i><b>het</b> brood</i>. Het zijn twee woorden, maar je leert ze samen.', 'Kies een kleur voor <b>de</b> en een kleur voor <b>het</b>. Schrijf nieuwe woorden in die kleur. Je ziet dan snel wat goed is.')
      + anim('n2-kleur', 'De appel krijgt een blauwe kaart, het brood een gele kaart.', [
        ['Een nieuw woord: appel.', { ...Z(45, 'l:…*g w:appel'), a: ['appel', 180, 180, { z: 1.8 }] }],
        ['De appel. De-woorden zijn blauw.', { ...Z(45, 'l:de*3 w:appel*3'), a: ['appel', 180, 180, { z: 1.8 }] }],
        ['Het brood. Het-woorden zijn geel.', { ...Z(45, 'l:het*2 w:brood*2'), a: ['brood', 180, 180, { z: 1.8 }] }]
      ])
  },
  lidwoorden: {
    snap: P('Kijk hoeveel het er zijn. Eén ei: <b>het</b> ei. Twee of meer: <b>de</b> eieren. Bij veel dingen is het altijd <b>de</b>.', 'Kijk ook of er <b>-je</b> achter staat. <i>De hond</i> is groot. <i>Het hondje</i> is klein. Bij <b>-je</b> is het altijd <b>het</b>.')
      + anim('n2-ei', 'Het ei wordt de eieren. De hond wordt het hondje.', [
        ['Eén: het ei.', { ...Z(45, 'l:het*2 ei:ei'), a: ['ei', 180, 180, { z: 1.4 }] }],
        ['Meer dan één: altijd de.', { ...Z(45, 'l:de*3 ei:eieren'), a: ['ei', 180, 180, { z: 1.4 }], b: ['ei', 125, 180, { z: 1.4 }], c: ['ei', 235, 180, { z: 1.4 }] }],
        ['Klein, met -je: altijd het.', { ...Z(45, 'l:het*2 ei:hond +je*2'), h: ['hond', 180, 180, { z: .8 }] }]
      ])
  },
  voornaamwoorden: {
    snap: P('Kijk wie er praat. Ik praat. De hoed is van mij. Dan zeg ik: <b>mijn</b> hoed.', 'Nu praat jij tegen mij. De hoed is nog steeds van mij. Maar jij zegt: <b>jouw</b> hoed. De hoed is dezelfde. Het woord verandert, want een ander praat.')
      + anim('n2-hoed', 'De ene persoon zegt mijn hoed, de andere zegt jouw hoed.', [
        ['Deze persoon heeft een hoed.', { a: ['pop', 110, 184, { z: 1.3 }], h: ['hoed', 110, 130], b: ['pop', 250, 184, { z: 1.3, k: 4 }] }],
        ['Ik heb de hoed. Ik zeg: mijn hoed.', { ...Z(35, 'x:mijn*2 hoed'), a: ['pop', 110, 184, { z: 1.3, arm: 1 }], h: ['hoed', 110, 130], b: ['pop', 250, 184, { z: 1.3, k: 4 }], g: ['geluid', 145, 160] }],
        ['De ander praat. Die zegt: jouw hoed.', { ...Z(35, 'x:jouw*4 hoed'), a: ['pop', 110, 184, { z: 1.3 }], h: ['hoed', 110, 130], b: ['pop', 250, 184, { z: 1.3, k: 4 }], g: ['geluid', 215, 160, { flip: 1 }] }]
      ])
  },
  werkwoorden: {
    snap: P('Begin met <b>ik</b>: <i>ik werk</i>. Dat is de korte vorm. Bij <b>jij</b>, <b>hij</b> en <b>zij</b> komt er een <b>t</b> bij: <i>jij werk<b>t</b></i>. Bij <b>wij</b> komt er <b>en</b> bij: <i>wij werk<b>en</b></i>.', 'Een vraag met <i>jij</i>? Dan gaat de <b>t</b> weg: <i>werk jij?</i>')
      + anim('n2-werk', 'Ik werk, jij werkt, wij werken, werk jij.', [
        ['Ik: de korte vorm.', { ...Z(45, 'w1:ik*3 werk'), p: ['pop', 180, 184, { z: 1.3 }] }],
        ['Jij: er komt een t bij.', { ...Z(45, 'w1:jij*3 werk +t*2'), p: ['pop', 180, 184, { z: 1.3, k: 4 }] }],
        ['Wij: er komt en bij.', { ...Z(45, 'w1:wij*3 werk +en*4'), p: ['pop', 150, 184, { z: 1.3 }], q: ['pop', 210, 184, { z: 1.3, k: 4 }] }],
        ['Een vraag met jij: de t gaat weg.', { ...Z(45, 'werk w1:jij*3 +?*t'), p: ['pop', 180, 184, { z: 1.3, k: 4 }], v: ['vraag', 240, 140] }]
      ])
  },
  volgorde,
  vragen: {
    snap: P('Je hebt een gewone zin: <i>Jij eet brood.</i> Je wilt een vraag. Je hebt geen nieuw woord nodig. Zet het werkwoord <b>vooraan</b>: <i><b>Eet</b> jij brood?</i>', 'Is er een vraagwoord, zoals <i>waar</i> of <i>wat</i>? Dan komt dat eerst. Daarna komt het werkwoord: <i>Wat <b>eet</b> jij?</i>')
      + anim('n2-vraag', 'Het werkwoord eet springt naar voren.', [
        ['Een gewone zin.', { ...Z(45, 'jij*3 eet*2 brood'), p: ['pop', 140, 184, { z: 1.2 }], b: ['brood', 220, 182, { z: 1.3 }] }],
        ['Een vraag: eet springt naar voren.', { ...Z(45, 'eet*2 jij*3 brood +?*t'), p: ['pop', 140, 184, { z: 1.2 }], b: ['brood', 220, 182, { z: 1.3 }], v: ['vraag', 290, 140] }],
        ['Met een vraagwoord: wat staat eerst.', { ...Z(45, 'wat*4 eet*2 jij*3 +?*t'), p: ['pop', 140, 184, { z: 1.2 }], v: ['vraag', 220, 165, { z: 1.3 }] }]
      ])
  },
  tijd: {
    snap: P('Kijk je op de <b>klok</b>? Zeg dan <b>om</b>: <i>om drie uur</i>. Gaat het over een <b>dag</b>? Zeg dan <b>op</b>: <i>op vrijdag</i>.', 'Bij <i>gisteren</i>, <i>vandaag</i> en <i>morgen</i> zeg je geen <i>om</i> en geen <i>op</i>. Je zegt alleen dat woord.')
      + anim('n2-omop', 'Om bij de klok, op bij een dag, niets bij morgen.', [
        ['De klok: om drie uur.', { ...Z(45, 'x:om*2 y:drie_uur'), k: ['klok', 180, 184, { u: 3, z: 1.6 }] }],
        ['Een dag: op vrijdag.', { ...Z(45, 'x:op*4 y:vrijdag'), ...Object.fromEntries(['ma', 'di', 'wo', 'do', 'vr'].map((d, i) => ['d' + d, ['woord', 80 + i * 50, 150, { t: d, k: d === 'vr' ? 4 : 0, b: 38, m: 15 }]])) }],
        ['Morgen: geen om en geen op.', { ...Z(45, 'y:morgen*3'), z: ['zon', 180, 145, { z: 1.4 }] }]
      ])
  },
  school: {
    snap: P('Je ziet een hond en een kat. <b>Noem</b> de dieren: <i>een hond en een kat</i>. Een paar woorden is genoeg.', '<b>Vergelijk</b> de dieren: <i>ze hebben allebei een staart, maar de hond is groter</i>. Je kijkt naar twee dingen. <b>Licht toe</b>: zeg ook waarom. Begin met <i>want</i> of <i>omdat</i>.')
      + anim('n2-opdracht', 'Bij noem, vergelijk en licht toe doe je iets anders.', [
        ['Noem: zeg wat je ziet.', { ...Z(35, 'x:noem*2'), ...Z(85, 'een_hond een_kat'), h: ['hond', 120, 184, { z: 1.3 }], k: ['kat', 250, 184] }],
        ['Vergelijk: wat is gelijk? Wat is anders?', { ...Z(35, 'x:vergelijk*3'), h: ['hond', 120, 184, { z: 1.3 }], k: ['kat', 250, 184], p: ['pijl', 170, 120, { dx: 60, dy: 0 }], q: ['pijl', 210, 105, { dx: -60, dy: 0 }] }],
        ['Licht toe: zeg waarom.', { ...Z(35, 'x:licht_toe*4'), ...Z(85, 'omdat*4 …*g'), h: ['hond', 120, 184, { z: 1.3 }], v: ['vraag', 230, 165, { z: 1.2 }] }]
      ])
  },
  dagelijks: {
    snap: P('Je hoort veel woorden. Je hoeft ze niet allemaal te kennen. Lees eerst de vraag. Is de vraag <i>hoe laat?</i> Wacht dan op een <b>tijd</b>.', 'De rest mag je vergeten. Vraagt iemand <i>waar?</i> Wacht dan op een <b>plaats</b>. Vraagt iemand <i>hoeveel?</i> Wacht op een <b>getal</b>.')
      + anim('n2-luister', 'Uit een lange zin pak je alleen de tijd.', [
        ['De vraag is: hoe laat gaat de bus?', { ...Z(40, 'hoe_laat*4 +?*t'), b: ['bus', 240, 184, { z: 1.4 }], o: ['oor', 80, 184, { z: 1.4 }] }],
        ['Je hoort veel woorden.', { ...Z(40, 'de_bus naar_Gouda gaat om_tien_uur'), b: ['bus', 240, 184, { z: 1.4 }], o: ['oor', 80, 184, { z: 1.4 }], g: ['geluid', 125, 180, { flip: 1 }] }],
        ['Pak alleen de tijd: om tien uur.', { ...Z(40, 'om_tien_uur*4'), k: ['klok', 240, 184, { u: 10, z: 1.4 }], o: ['oor', 80, 184, { z: 1.4 }], v: ['vink', 160, 160] }]
      ])
  },
  verband: {
    snap: P('Het regent. Wat doe je? <i>Ik blijf thuis, <b>omdat</b> het regent.</i> De regen is de <b>reden</b>.', '<i>Het regent, <b>maar</b> ik ga naar buiten.</i> Dat verwacht je niet. Dat is een <b>tegenstelling</b>. <i><b>Als</b> het regent, neem ik de bus.</i> Dat gebeurt alleen bij regen. Dat is een <b>voorwaarde</b>.')
      + anim('n2-regen', 'Omdat geeft een reden, maar een tegenstelling, als een voorwaarde.', [
        ['Omdat: de regen is de reden.', { ...Z(40, 'ik_blijf_thuis x:omdat*2 het_regent'), r: ['regen', 90, 184, { z: 1.4 }], h: ['huis', 250, 184, { z: 1.5 }] }],
        ['Maar: dat verwacht je niet.', { ...Z(40, 'het_regent x:maar*4 ik_ga_uit'), r: ['regen', 90, 184, { z: 1.4 }], h: ['huis', 290, 184, { z: 1.5 }], p: ['pop', 190, 184, { arm: 1 }] }],
        ['Als: alleen bij regen.', { ...Z(40, 'x:als*3 het_regent bus:de_bus'), r: ['regen', 90, 184, { z: 1.4 }], b: ['bus', 250, 184, { z: 1.5 }] }]
      ])
  },
  schoolgesprek: {
    snap: P('<i>Uiterlijk donderdag</i> betekent: donderdag is de <b>laatste</b> dag. Eerder mag ook. Maandag is goed, woensdag is goed. Vrijdag is te laat.', 'Let ook op <i>toch</i>. Dan is het plan anders dan je dacht. Hoor je zo’n woord? Vraag gerust: <i>Bedoelt u dat het donderdag klaar moet zijn?</i>')
      + anim('n2-uiterlijk', 'Maandag tot en met donderdag is goed. Vrijdag is te laat.', [
        ['Uiterlijk donderdag. Welke dagen zijn goed?', { ...Z(40, 'uiterlijk*2 donderdag'), ...dagen('') }],
        ['Donderdag is de laatste dag. Eerder mag ook.', { ...Z(40, 'uiterlijk*2 donderdag'), ...dagen('ma di wo do'), v: ['vink', 155, 165] }],
        ['Vrijdag is te laat.', { ...Z(40, 'uiterlijk*2 donderdag'), ...dagen('ma di wo do'), v: ['vink', 155, 165], k: ['kruis', 300, 165] }]
      ])
  },
  ...geen({ 'vak-zorg': 'Een woordenles: elk woord staat al in een voorbeeldzin met geluid.', 'vak-economie': 'Een woordenles: elk woord staat al in een voorbeeldzin met geluid.', 'vak-media': 'Een woordenles: elk woord staat al in een voorbeeldzin met geluid.' }),
  'vak-zorg-zinnen': volgorde, 'vak-economie-zinnen': volgorde, 'vak-media-zinnen': volgorde,
  vervolg: [{ naar: '../uitspraak/index.html?tab=uitleg', tekst: 'Uitspraak', waarom: 'Luister en zeg na.' }, { naar: '../gesprek/index.html?tab=uitleg', tekst: 'Gesprekken voeren', waarom: 'Oefen een gesprek in het Nederlands.' }]
};

function dagen(goed) {
  return Object.fromEntries(['ma', 'di', 'wo', 'do', 'vr'].map((d, i) => ['d' + d, ['woord', 60 + i * 60, 115, { t: d, k: goed.includes(d) ? 4 : 0, b: 44, m: 17 }]]));
}
