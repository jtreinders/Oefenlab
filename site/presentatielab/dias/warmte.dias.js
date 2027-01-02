/* Presentatie Warmte (natuurkunde, vmbo bovenbouw).
   Leerdoelen en vragen komen uit de vragenbank 'warmte', de bewegende beelden uit de uitlegstappen van het lab Warmte.
   Hier staat alleen de korte tekst voor op het bord. Rekenen met soortelijke warmte staat er niet in: geen examenstof NaSk1.
   Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var LAB = '../natuurkunde/warmtelab/index.html', KT = ['kb', 'gt'];
var b = function (stap, alt) { return { lab: LAB, stap: stap, alt: alt }; };

PRESENTATIELAB.add({
  id: 'warmte', vak: 'natuurkunde', titel: 'Warmte', jaren: [3, 4], bank: 'warmte', toets: 'warmte',
  lab: [LAB + '?tab=oefen', 'Oefen bij Warmte'],
  omschrijving: 'Temperatuur en warmte, geleiding, stroming en straling, isoleren, smelten en koken, uitzetten, bimetaal en kelvin. Met de bewegende beelden uit het lab Warmte.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'temperatuur' }, { id: 'transport' }, { id: 'isoleren' }, { id: 'fasen' }, { id: 'uitzetten' }, { id: 'bimetaal' }, { id: 'kelvin' }],
  dias: [
    /* ---------- temperatuur en warmte ---------- */
    { ld: 'temperatuur', titel: 'Temperatuur en deeltjes', stap: true, punten: [
      'Alle stoffen bestaan uit deeltjes die bewegen.', 'Hoe <b>warmer</b> de stof, hoe <b>sneller</b> de deeltjes bewegen.', 'De temperatuur meet je met een thermometer, in °C.'],
      beeld: b('temperatuur', 'Water wordt verwarmd. Naast de thermometer zie je de deeltjes van het water bewegen.') },
    { ld: 'temperatuur', titel: 'Warmte gaat van warm naar koud', stap: true, punten: [
      '<b>Warmte</b> is energie.', 'Warmte gaat van een warm naar een koud voorwerp.', 'Dat stopt als ze even warm zijn.'],
      beeld: b('warm-koud', 'Een warm blok koper ligt in koud water. Er gaat warmte van het blok naar het water, tot ze even warm zijn.') },
    { ld: 'temperatuur', titel: 'Temperatuur of warmte?', stap: true, tabel: { kop: ['', 'Temperatuur', 'Warmte'], rijen: [
      ['Wat is het?', 'hoe heet iets is', 'energie die overgaat'], ['Eenheid', 'graden Celsius (°C)', 'joule (J)'],
      ['Kleine en grote pan water, van 20 °C naar 60 °C', 'bij allebei gelijk', 'voor de grote pan is meer nodig']] } },
    { ld: 'temperatuur', bankvraag: 'wt03' },
    { ld: 'temperatuur', bankvraag: 'wt05' },

    /* ---------- warmtetransport ---------- */
    { ld: 'transport', titel: 'Geleiding', stap: true, punten: [
      'Warmte gaat <b>door een stof heen</b>.', 'De deeltjes geven hun trilling door.', 'Metalen zijn goede <b>geleiders</b>.', 'Hout, plastic en lucht zijn <b>isolatoren</b>.'],
      beeld: b('geleiding', 'Een staaf wordt aan één kant verwarmd. De warmte gaat door de staaf naar de andere kant.') },
    { ld: 'transport', titel: 'Stroming', stap: true, punten: [
      'De warme stof <b>beweegt zelf mee</b>.', 'Warme lucht stijgt op, koude lucht zakt.', 'Zo verwarmt een radiator de hele kamer.'],
      beeld: b('stroming', 'Een radiator in een kamer. Warme lucht stijgt op en koude lucht zakt, zodat de lucht rondgaat.') },
    { ld: 'transport', titel: 'Straling', stap: true, punten: [
      'Er is <b>geen stof nodig</b>.', 'Straling gaat ook door lege ruimte.', 'Zo bereikt de warmte van de zon de aarde.'],
      beeld: b('straling', 'Straling gaat van de zon door de lege ruimte naar de aarde.') },
    { ld: 'transport', bankvraag: 'wt09' },
    { ld: 'transport', bankvraag: 'wt10' },

    /* ---------- isoleren ---------- */
    { ld: 'isoleren', titel: 'Isoleren', stap: true, punten: [
      'Met isoleren <b>rem</b> je het warmtetransport.', 'In isolatiemateriaal zit <b>stilstaande lucht</b>.', 'Die geleidt slecht en stroomt niet.'],
      beeld: b('isoleren', 'Een huis met isolatie in het dak en de muur. Pijlen laten zien waar nog warmte weglekt.') },
    { ld: 'isoleren', titel: 'Folie achter de radiator', stap: true, punten: [
      'De radiator straalt ook naar de buitenmuur.', 'Glimmende folie <b>kaatst straling terug</b>.', 'Er lekt minder warmte naar buiten.'],
      beeld: b('radiatorfolie', 'Een radiator voor een buitenmuur met folie. De straling kaatst terug de kamer in.') },
    { ld: 'isoleren', bankvraag: 'wt13' },
    { ld: 'isoleren', bankvraag: 'wt14' },

    /* ---------- smelten en koken ---------- */
    { ld: 'fasen', titel: 'Smelten en koken', stap: true, punten: [
      'Tijdens het smelten blijft de temperatuur <b>gelijk</b>.', 'Tijdens het koken ook.', 'De energie is dan nodig om de deeltjes los te maken.'],
      beeld: b('smelten-koken', 'Smeltend ijs met een thermometer en een grafiek. De temperatuur blijft 0 graden zolang er ijs is.') },
    { ld: 'fasen', titel: 'Herken het in een grafiek', stap: true, punten: [
      'De lijn <b>stijgt</b>: de stof wordt warmer.', 'De lijn is <b>vlak</b> bij 0 °C: het ijs smelt.', 'De lijn is <b>vlak</b> bij 100 °C: het water kookt.'],
      grafiek: { x: [0, 12], y: [-20, 120], dx: 2, dy: 20, xnaam: 'tijd (min)', ynaam: 'temperatuur (°C)',
        alt: 'Grafiek van ijs dat wordt verwarmd. De lijn stijgt van min 20 naar 0 graden, blijft vlak, stijgt naar 100 graden en blijft weer vlak.',
        lijnen: [{ punten: [[0, -20], [0.5, 0], [4.5, 0], [9.5, 100], [12, 100]] }] },
      na: 'De tijden zijn een voorbeeld.' },
    { ld: 'fasen', bankvraag: 'wt16' },
    { ld: 'fasen', bankvraag: 'bij2' },

    /* ---------- uitzetten ---------- */
    { ld: 'uitzetten', titel: 'Uitzetten en krimpen', stap: true, punten: [
      'Warmer: de deeltjes trillen harder en nemen <b>meer ruimte</b> in. De stof zet uit.', 'Kouder: de stof <b>krimpt</b>.', 'De deeltjes zelf worden niet groter.'],
      beeld: b('uitzetten', 'Een aluminium staaf wordt verwarmd en wordt een beetje langer. De deeltjes trillen harder.') },
    { ld: 'uitzetten', titel: 'Een voeg in een brug', punten: [
      'De donkere strook is een <b>voeg</b>.', 'Op een warme dag zetten de brugdelen uit. De ruimte wordt kleiner.', 'Bij kou krimpen ze. De ruimte wordt groter.'],
      figuur: { groot: true, viewBox: '0 0 800 600', alt: 'Brug met een donkere metalen strook dwars over de weg, op de plek waar twee brugdelen bij elkaar komen.',
        svg: '<image href="../natuurkunde/warmtelab/foto/brugvoeg.webp" width="800" height="600"/>' },
      na: '<small>Foto: Retaildesigner, <a href="https://commons.wikimedia.org/wiki/File:USA_Bridge_Expansion_Joint.jpg">Wikimedia Commons</a>, publiek domein</small>' },
    { ld: 'uitzetten', lv: KT, titel: 'Hoeveel langer?', stap: true,
      tekst: '1 meter koper wordt 1,7 mm langer als het 100 °C warmer wordt. Een leiding van 30 meter wordt 50 °C warmer.',
      som: [['30 × 1,7 = 51 mm', '', 'Zoveel langer bij 100 °C warmer.'], ['51 : 2 = 25,5 mm', '', '50 °C is de helft van 100 °C.']] },
    { ld: 'uitzetten', lv: KT, bankvraag: 'wt21' },
    { ld: 'uitzetten', bankvraag: 'wt20' },

    /* ---------- bimetaal ---------- */
    { ld: 'bimetaal', titel: 'Bimetaal', stap: true, punten: [
      'Een strip van <b>twee metalen</b> op elkaar.', 'Het ene metaal zet meer uit dan het andere.', 'Wordt de strip warm, dan <b>buigt</b> hij.', 'Zo kan hij een schakelaar bedienen.'],
      beeld: b('bimetaal', 'Een strip van twee metalen wordt warm en buigt.') },
    { ld: 'bimetaal', bankvraag: 'wt25' },
    { ld: 'bimetaal', bankvraag: 'bij6' },

    /* ---------- kelvin ---------- */
    { ld: 'kelvin', titel: 'Het absolute nulpunt', stap: true, punten: [
      'Hoe kouder, hoe langzamer de deeltjes bewegen.', 'Bij <b>−273 °C</b> staan ze in het model stil.', 'Kouder kan niet: dit is het <b>absolute nulpunt</b>.', 'De schaal van <b>kelvin (K)</b> begint daar met 0.'],
      beeld: b('kelvin', 'Gasdeeltjes in een vak met daarnaast een thermometer in graden Celsius en in kelvin.') },
    { ld: 'kelvin', titel: 'Van °C naar K en terug', stap: true, som: [
      ['20 °C = 20 + 273 = 293 K', '', 'Van °C naar K: tel er 273 bij op.'], ['373 K = 373 − 273 = 100 °C', '', 'Van K naar °C: trek er 273 af.']],
      regel: 'Een stap van 1 °C is even groot als een stap van 1 K.' },
    { ld: 'kelvin', bankvraag: 'wt27' },
    { ld: 'kelvin', bankvraag: 'wt30' }
  ]
});
})();
