/* Sensoren en automaten – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
import {SPUL, ontwerp} from './kern.js';
const TEMP = SPUL[0];
export const WALK = [
  {id: 'automaat', t: 'Een automaat meet, beslist en doet', p: 'Een lantaarn gaat vanzelf aan als het donker wordt. Zo’n automaat heeft altijd drie delen. De <b>sensor</b> meet iets. De <b>verwerker</b> beslist. De <b>actuator</b> doet iets, zoals licht geven of draaien.',
    b: {scene: 'keten', id: 'lantaarn', aan: 1}, zie: 'Het signaal loopt van links naar rechts.'},
  {id: 'sensor', t: 'Een sensor maakt er een signaal van', p: 'Een sensor zet iets uit de omgeving om in een elektrisch signaal. Een <b>LDR</b> merkt licht op. Een <b>NTC</b> merkt temperatuur op. Een <b>magneetcontact</b> sluit als er een magneet dichtbij is. Een <b>bewegingssensor</b> merkt warme mensen en dieren op die bewegen.',
    b: {scene: 'keten', id: 'deur', aan: 1}, zie: 'De bewegingssensor boven de deur merkt dat er iemand aankomt.'},
  {id: 'soorten', t: 'Meten, sturen en regelen', p: 'Een <b>meetsysteem</b> laat alleen een waarde zien, zoals een thermometer. Een <b>stuursysteem</b> doet iets, maar meet het resultaat niet. Een <b>regelsysteem</b> meet het resultaat steeds opnieuw. Dat heet <b>terugkoppeling</b>.',
    b: {scene: 'keten', id: 'kamer', aan: 1}, zie: 'De verwarming maakt de kamer warmer. Dat merkt de temperatuursensor weer.'},
  {id: 'weerstand', t: 'LDR en NTC: weerstand verandert', p: 'Een LDR heeft een kleine weerstand bij veel <b>licht</b>. Een NTC heeft een kleine weerstand als hij <b>warm</b> is. Zet je zo’n sensor in serie met een vaste weerstand, dan verdelen ze samen de spanning. Wordt de sensor kleiner, dan krijgt de vaste weerstand meer spanning.',
    b: {scene: 'deler', s: 'ldr', x: 100, R: 1e4}, zie: 'De balk rechts laat zien hoe de 5 V verdeeld is.'},
  {id: 'deler', t: 'De spanning berekenen', min: 'hv', p: 'In serie tel je de weerstanden op. Bij 20 °C is de NTC 12,5 kΩ. Met een vaste weerstand van 10,0 kΩ is dat samen 22,5 kΩ. De stroom is I = U/R = 5,0/22,5 = <b>0,222 mA</b>. Over de vaste weerstand staat U = I · R = 0,222 · 10,0 = <b>2,22 V</b>.',
    b: {scene: 'deler', s: 'ntc', Rs: 12500, R: 1e4}, zie: 'De grootste weerstand krijgt de meeste spanning.'},
  {id: 'dimmer', t: 'Een dimmer regelt de stroom', p: 'Met een <b>dimmer</b> maak je een lamp feller of zwakker. In een eenvoudige dimmer zit een <b>regelbare weerstand</b>. Die staat in serie met de lamp. Draai je de weerstand groter, dan wordt de stroom kleiner. De lamp geeft dan minder licht. De spanning van de bron verandert niet.',
    b: {scene: 'dimmer', R: 24}, zie: 'Hoe verder de balk gevuld is, hoe langzamer de stroom loopt.'},
  {id: 'transistor', t: 'Een transistor als schakelaar', p: 'De stroom door een LDR is te klein voor een lamp. Daarom gebruik je een <b>transistor</b>. Een kleine stroom door de <b>basis</b> zet een grote stroom aan, van de <b>collector</b> naar de <b>emitter</b>. In het donker is de weerstand van de LDR groot. Dan gaat de stroom door de basis en brandt de lamp.',
    b: {scene: 'transistor', lux: .5}, zie: 'Een klein stroompje links schakelt de grote stroom rechts.'},
  {id: 'ijken', t: 'IJken: van volt naar graden', p: 'Een sensor geeft een spanning, geen graden. Bij <b>ijken</b> meet je de spanning bij temperaturen die je al kent. Zet die punten in een grafiek en trek een lijn. Met deze <b>ijklijn</b> vertaal je elke spanning naar een temperatuur.',
    b: {scene: 'ijk', s: TEMP, punten: true, lijn: true, U: .85, x: 35}, zie: 'De sensor geeft 0,85 V. De lijn vertelt: 35 °C.'},
  {id: 'bereik', t: 'Het meetbereik', p: 'Elke sensor werkt goed tussen twee grenzen. Dat heet het <b>meetbereik</b>. Daarbuiten klopt de ijklijn niet meer. Bij veel sensoren verandert het signaal daar bijna niet, of gaat de sensor stuk.',
    b: {scene: 'ijk', s: TEMP, punten: true, lijn: true, bereik: true}, zie: 'Rechts van het groene vlak kun je de meting niet vertrouwen.'},
  {id: 'grenzen', t: 'Eén grens of twee grenzen', p: 'Met één grens van 20 °C gaat de verwarming de hele tijd aan en uit. Dat is slecht voor het apparaat. Daarom gebruik je <b>twee grenzen</b>: aan onder 19 °C, uit boven 21 °C. Daartussen verandert er niets.',
    b: {scene: 'grens', lager: true, g: [19, 21], e: '°C', van: 15, tot: 25, x: 20.3, was: true}, zie: 'Het is 20,3 °C. De verwarming stond aan en blijft aan.'},
  {id: 'digitaal', t: 'Van spanning naar getal', min: 'hv', p: 'Een microcontroller rekent met getallen. Een <b>AD-omzetter</b> verdeelt 0 tot 5,0 V in stappen. Met n bits zijn dat 2ⁿ stappen. Bij 3 bits is één stap 5,0/8 = 0,625 V, dus <b>625 mV</b>. Meer bits geeft kleinere stappen.',
    b: {scene: 'adc', n: 3}, zie: 'De rode trap volgt de blauwe lijn. Kleine veranderingen zie je niet terug.'},
  {id: 'ontwerpen', t: 'Eisen, maken, testen, verbeteren', p: 'Schrijf eerst <b>eisen</b> op die je kunt controleren. “De kamer blijft tussen 18 en 22 °C” is een goede eis. Bouw daarna je ontwerp en <b>test</b> het. Lukt een eis niet, verander dan één ding en test opnieuw.',
    b: {scene: 'dag', o: ontwerp('kamer', {v: 'gewoon'})}, zie: 'Twee eisen lukken. De verwarming gaat nog honderden keren per dag aan.'}
];
