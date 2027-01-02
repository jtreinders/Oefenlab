/* Presentatie Kracht en beweging (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'kracht-en-beweging') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var v = function (stap, alt, hulp) { return { lab: '../natuurkunde/verkeerslab.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'kracht-en-beweging', vak: 'natuurkunde', titel: 'Kracht en beweging', jaren: [4], bank: 'kracht-en-beweging', toets: 'kracht-en-beweging',
  lab: ['../natuurkunde/kracht-en-beweging/index.html?tab=oefen', 'Oefen bij Kracht en beweging'],
  omschrijving: 'Nettokracht, wrijving, traagheid en F = m · a, veiligheid in het verkeer, arbeid, zwaarte-energie en bewegingsenergie. Met de bewegende beelden uit het lab.',
  niveaus: [['tl', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'voortstuwen' }, { id: 'fma' }, { id: 'veiligheid' }, { id: 'arbeid' }, { id: 'energie' }],
  dias: [
    { ld: 'voortstuwen', titel: 'Vooruit en tegen', stap: true, punten: ['De <b>aandrijfkracht</b> duwt je vooruit.', 'Tegen werken: de <b>luchtwrijving</b> en de <b>rolwrijving</b>.'],
      beeld: b('voortstuwen', 'Een fietser met een aandrijfkracht naar voren en wrijving naar achteren.') },
    { ld: 'voortstuwen', titel: 'Luchtwrijving', stap: true, punten: ['Je duwt de lucht voor je opzij.', 'Sneller rijden: <b>meer</b> luchtwrijving.', 'Kleiner maken: <b>stroomlijnen</b>, diep zitten.'],
      beeld: b('luchtwrijving', 'Een fietser en de lucht die hij opzij duwt.') },
    { ld: 'voortstuwen', titel: 'Rolwrijving', stap: true, punten: ['De banden en de weg <b>vervormen</b> een beetje.', 'Kleiner maken: <b>harde banden</b> en een glad wegdek.'],
      beeld: b('rolwrijving', 'Een auto rijdt over de weg. De pijl van de rolwrijving wijst naar achteren.') },
    { ld: 'voortstuwen', titel: 'De nettokracht beslist', stap: true, punten: ['Nettokracht <b>vooruit</b>: je gaat sneller (versneld).', 'Nettokracht <b>0 N</b>: je snelheid blijft gelijk.', 'Nettokracht <b>tegen</b>: je gaat langzamer (vertraagd).'],
      beeld: b('nettokracht', 'Een winkelwagen. Duw je harder dan de wrijving, dan gaat hij sneller.', 'kb-kar') },
    { ld: 'voortstuwen', bankvraag: 'kb14' },

    { ld: 'fma', titel: 'Traagheid', stap: true, punten: ['Grote massa: grote <b>traagheid</b>.', 'Moeilijk op gang te krijgen.', 'Ook moeilijk af te remmen of van richting te veranderen.'],
      beeld: b('traagheid', 'Een auto en een vrachtwagen met dezelfde kracht. De auto trekt sneller op.') },
    { ld: 'fma', titel: 'Het tafelkleed', stap: true, punten: ['Je trekt het kleed <b>heel snel</b> weg.', 'Het bord heeft traagheid.', 'Het blijft bijna op zijn plek.'],
      beeld: b('traagheid', 'Een tafel met een kleed, een bord en een glas. Het kleed wordt snel weggetrokken.', 'kb-kleed') },
    { ld: 'fma', titel: 'F = m · a', stap: true, punten: ['<b>F</b> = nettokracht in N', '<b>m</b> = massa in kg', '<b>a</b> = versnelling in m/s²', '600 N op 300 kg: a = 600 / 300 = <b>2 m/s²</b>'],
      beeld: b('fma', 'Een kracht duwt tegen een wagen van 300 kilogram. Elke seconde komt er 2 meter per seconde bij.', 'kb-erbij') },
    { ld: 'fma', bankvraag: 'kb112' },

    { ld: 'veiligheid', titel: 'Houd twee seconden afstand', stap: true, punten: ['Je voorligger rijdt langs een paal.', 'Tel: eenentwintig, tweeëntwintig.', 'Pas dan mag jij bij de paal zijn.', 'Harder rijden: <b>meer meters</b>.'],
      beeld: v('afstand-houden', 'Twee auto’s op een weg met een paal. Een klok meet de tijd tussen de auto’s.') },
    { ld: 'veiligheid', titel: 'De kreukelzone', stap: true, punten: ['De voorkant <b>vervormt</b> bij een botsing.', 'De afremafstand wordt langer, de kracht <b>kleiner</b>.', 'De <b>kooi</b> om je heen vervormt juist niet.'],
      beeld: v('kreukelzone', 'Een botsproef in slow motion. De voorkant van de auto kreukelt.') },
    { ld: 'veiligheid', titel: 'Landen met gebogen knieën', stap: true, punten: ['Stijve benen: een <b>harde klap</b>.', 'Door je knieën: je remt langer af.', 'De kracht is dan <b>kleiner</b>.'],
      beeld: v('kreukelzone', 'Twee mensen springen van een muurtje. De een landt met stijve benen, de ander zakt door de knieën.', 'rv-springen') },
    { ld: 'veiligheid', titel: 'Gordel en airbag', stap: true, punten: ['Zonder gordel schiet je door naar voren.', 'De gordel en de airbag laten je <b>langer</b> afremmen.', 'Ze <b>verdelen</b> de kracht over je lichaam.'],
      beeld: v('gordel', 'Een botsproef met een pop in de gordel en een airbag.') },
    { ld: 'veiligheid', bankvraag: 'kb03' },

    { ld: 'arbeid', titel: 'Arbeid', stap: true, punten: ['<b>W = F · s</b>', 'W in joule (J), F in N, s in m', '1 J = 1 Nm', 'Geen beweging: <b>geen arbeid</b>.'],
      beeld: b('arbeid', 'Iemand verplaatst een last. De kracht en de afstand zijn aangegeven.') },
    { ld: 'arbeid', titel: 'Hoeveel is 1 joule?', stap: true, punten: ['Een reep van 100 g weegt ongeveer <b>1 N</b>.', 'Til hem <b>1 m</b> op.', 'Dat is ongeveer <b>1 J</b>.'],
      beeld: b('arbeid', 'Een reep chocola van 100 gram wordt 1 meter opgetild. Dat kost 1 joule.', 'kb-reep') },
    { ld: 'arbeid', bankvraag: 'kb122' },

    { ld: 'energie', titel: 'Zwaarte-energie en bewegingsenergie', stap: true, punten: ['<b>E<sub>z</sub> = m · g · h</b>', '<b>E<sub>k</sub> = ½ · m · v²</b>', 'Tijdens het vallen wordt E<sub>z</sub> kleiner en E<sub>k</sub> groter.'],
      beeld: b('energie', 'Twee vallende ballen. De zwaarte-energie neemt af, de bewegingsenergie neemt toe.') },
    { ld: 'energie', titel: 'Let op het kwadraat', stap: true, punten: ['3² is een vierkant van 3 bij 3: <b>9</b> hokjes.', 'Twee keer zo snel: <b>4 keer</b> zoveel bewegingsenergie.'],
      beeld: b('energie', 'Drie in het kwadraat is een vierkant van 3 bij 3: negen hokjes.', 'kb-kwadraat') },
    { ld: 'energie', titel: 'Energie blijft behouden', stap: true, punten: ['Het ene glas loopt leeg, het andere vol.', 'Zonder wrijving: <b>E<sub>z</sub> boven = E<sub>k</sub> onder</b>'],
      beeld: b('behoud', 'Een bal valt. Twee glazen tonen de energie: het ene loopt leeg en het andere vol.', 'kb-bekers') },
    { ld: 'energie', titel: 'Hoe snel onderin de halfpipe?', tekst: 'Hoogte 3,2 m, geen wrijving, g = 10 N/kg.', stap: true,
      som: [['g · h = ½ · v²', '', 'De massa valt weg.'], ['10 · 3,2 = ½ · v²', '', 'Dus v² = 64.'], ['v = 8 m/s', '', 'De wortel van 64.']],
      beeld: b('behoud', 'Een skateboarder in een halfpipe met balken voor de twee soorten energie.') },
    { ld: 'energie', bankvraag: 'kb32' }
  ]
});
})();
