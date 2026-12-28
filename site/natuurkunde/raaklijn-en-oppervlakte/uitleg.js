/* Raaklijn en oppervlakte – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
const OP = {k: [[0, 0], [6, 18]]}, RIT = {k: [[0, 0], [3, 12], [7, 12], [9, 0]]};
export const WALK = [
  {id: 'steil', t: 'De steilheid is de snelheid', p: 'In een <b>(s,t)-diagram</b> lees je af waar iets is. Rijdt een auto sneller, dan komt er per seconde meer afstand bij. De lijn is dan steiler. Is de lijn vlak, dan staat de auto stil.',
    b: {scene: 'raak', m: RIT, g: 'st', delen: true, dicht: true}, zie: 'In deel A wordt de lijn steeds steiler: de auto trekt op.'},
  {id: 'gemiddeld', t: 'De gemiddelde snelheid', p: 'Kies twee punten op de lijn en trek er een rechte lijn door: de <b>snijlijn</b>. De steilheid daarvan is de <b>gemiddelde snelheid</b> tussen die twee momenten: <b>v_gem = Δs/Δt</b>. Het teken Δ betekent: het verschil tussen eind en begin.',
    b: {scene: 'raak', m: OP, g: 'st', snij: [2, 6]}, zie: 'Δs = 48 m en Δt = 4 s. De gemiddelde snelheid is 12 m/s.'},
  {id: 'raaklijn', t: 'De snelheid op één moment', p: 'Schuif de twee punten steeds dichter naar elkaar. De snijlijn wordt dan een <b>raaklijn</b>: een rechte lijn die de kromme in één punt raakt. De steilheid van de raaklijn is de snelheid op precies dat moment. Kies voor het aflezen twee punten op de raaklijn die ver uit elkaar liggen.',
    b: {scene: 'raak', m: OP, g: 'st', P: 3}, zie: 'De raaklijn stijgt 40,5 m in 4,5 s. De snelheid op t = 3 s is 9 m/s.'},
  {id: 'mee', t: 'De raaklijn draait mee', p: 'Volg de auto tijdens de hele rit. Bij het optrekken wordt de raaklijn steeds steiler. Bij een constante snelheid blijft hij gelijk. Bij het remmen wordt hij vlakker, tot de auto stilstaat.',
    b: {scene: 'raak', m: RIT, g: 'st', rond: true}, zie: 'De snelheid rechtsboven is steeds de steilheid van de blauwe lijn.'},
  {id: 'oppervlakte', t: 'De oppervlakte is de afstand', p: 'In een <b>(v,t)-diagram</b> is de hoogte de snelheid. Afstand is snelheid keer tijd. Dat is precies hoogte keer breedte. De <b>oppervlakte onder de lijn</b> is dus de afgelegde afstand. Verdeel de oppervlakte in rechthoeken en driehoeken en tel ze op.',
    b: {scene: 'opp', m: RIT}, zie: '18 m + 48 m + 12 m = 78 m.'},
  {id: 'hokjes', t: 'Hokjes tellen bij een kromme lijn', p: 'Is de lijn krom, dan kun je hokjes tellen. Reken eerst uit hoeveel meter één hokje is: breedte keer hoogte. Tel daarna de hele hokjes en schat de rest. Je kunt ook een rechte lijn trekken die boven en onder evenveel oppervlakte weglaat.',
    b: {scene: 'opp', m: {ve: 30, tau: 2}}, zie: 'Eén hokje is hier 1 s breed en 5 m/s hoog: dat is 5 m.'},
  {id: 'versnelling', t: 'De versnelling', p: 'De steilheid van een (v,t)-diagram is de <b>versnelling</b>: <b>a = Δv/Δt</b>, in m/s². Gaat de lijn omlaag, dan is de versnelling negatief. De auto vertraagt.',
    b: {scene: 'raak', m: {k: [[0, 15], [2, 15], [8, 3], [10, 3]]}, g: 'vt', snij: [2, 8]}, zie: 'De snelheid daalt 12 m/s in 6 s. De versnelling is −2 m/s².'},
  {id: 'lucht', t: 'Een versnelling die verandert', p: 'Een parachutist valt eerst steeds sneller. De luchtweerstand groeit mee. De versnelling wordt steeds kleiner, tot de snelheid constant is. De versnelling op één moment vind je weer met een raaklijn, nu in het (v,t)-diagram.',
    b: {scene: 'raak', m: {ve: 30, tau: 2}, g: 'vt', P: 2}, zie: 'De raaklijn op t = 2 s is veel minder steil dan die aan het begin.'},
  {id: 'samen', t: 'Van het ene diagram naar het andere', p: 'De twee diagrammen vertellen hetzelfde verhaal. De steilheid boven is de hoogte onder. De oppervlakte onder is de hoogte boven. Zo kun je van het ene diagram het andere maken.',
    b: {scene: 'koppel', m: {k: [[0, 4], [2, 10], [4, 10], [6, 2], [8, 2]]}}, zie: 'Volg de stippellijn: beide punten horen bij hetzelfde moment.'},
  {id: 'formules', t: 'Formules bij een constante versnelling', p: 'Start je vanuit stilstand met een constante versnelling, dan is het (v,t)-diagram een driehoek. De hoogte is <b>v = a·t</b>. De oppervlakte is <b>s = ½·a·t²</b>. Bij vallen zonder luchtweerstand is a gelijk aan g = 9,81 m/s². Remmen is dezelfde driehoek, maar dan omgekeerd.',
    b: {scene: 'opp', m: {k: [[0, 0], [2, 19.62]]}}, zie: 'Na 2 s vallen is v = 19,6 m/s en s = 19,6 m.'},
  {id: 'film', t: 'Meten in een filmpje', p: 'Met een filmpje leg je een beweging vast. Zet iets met een bekende lengte in beeld, even ver van de camera als de beweging. Dan weet je hoeveel <b>pixels</b> één meter is. De tijd volgt uit het aantal <b>beeldjes per seconde</b>. Houd de camera stil en film recht van opzij.',
    b: {scene: 'film', px: 100, d: 48, n: 2, fps: 25}, zie: '48 px is 0,48 m. Twee beeldjes duren 0,08 s. De snelheid is 6 m/s.'}
];
