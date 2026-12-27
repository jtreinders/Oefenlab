/* Uitlegstappen. Schrijfwijze · en / ; de pagina maakt daar voor basis × en : van. */
import {w, serie, par, RV} from './kern.js';
const S = (boom, U) => ({scene: 'schema', boom, U}), hv = nv => nv === 'hv';
export const WALK=[
  {id:'ohm',t:'Spanning, stroom en weerstand', p: 'Een batterij duwt lading rond. Hoe hard hij duwt, is de <b>spanning</b> U in volt (V). Hoeveel lading er per seconde langskomt, is de <b>stroomsterkte</b> I in ampère (A). Een <b>weerstand</b> R in ohm (Ω) houdt de stroom tegen. Er geldt: <b>U = I · R</b>. Hier is dat 0,3 · 20 = 6 V.',
    b: S(w(1, 20), 6), zie: '0,3 · 20 = 6 V'},
  {id:'serie-stroom',t:'In serie is de stroom overal gelijk', p: 'In een serieschakeling is er maar <b>één route</b>. Alle lading gaat door R_1 en daarna door R_2. Onderweg gaat geen lading verloren. Daarom is de stroomsterkte overal even groot.',
    b: S(serie(w(1, 10), w(2, 20)), 9), zie: 'Volg één bolletje. Het gaat door allebei de weerstanden.'},
  {id:'serie-rekenen',t:'Rekenen aan een serieschakeling', p: nv => `Tel de weerstanden op. Dat is de <b>vervangingsweerstand</b>: ${RV(nv)} = 10 + 20 = 30 Ω. Dan is I = 9 / 30 = 0,3 A. De spanning wordt verdeeld: U_1 = 0,3 · 10 = 3 V en U_2 = 0,3 · 20 = 6 V. Samen is dat weer 9 V. Zo controleer je je antwoord.`,
    b: S(serie(w(1, 10), w(2, 20)), 9), zie: '3 V + 6 V = 9 V'},
  {id:'parallel-spanning',t:'Parallel krijgt elke tak de hele spanning', p: 'In een parallelschakeling kan de lading kiezen uit <b>meer takken</b>. Elke tak zit rechtstreeks aan de batterij. Over elke tak staat dus de hele spanning. Reken elke tak apart uit: I_1 = 12 / 20 = 0,6 A en I_2 = 12 / 30 = 0,4 A.',
    b: S(par(w(1, 20), w(2, 30)), 12), zie: 'Over allebei de takken staat 12 V.'},
  {id:'parallel-stroom',t:'Bij een knooppunt splitst de stroom', p: nv => `Bij het knooppunt splitst de stroom. Bij het volgende knooppunt komt hij weer samen. De batterij levert daarom de <b>som</b>: 0,6 + 0,4 = 1,0 A. De vervangingsweerstand is ${RV(nv)} = 12 / 1,0 = 12 Ω. Dat is <b>kleiner</b> dan elke tak apart, want er is een extra route bij gekomen.`,
    b: S(par(w(1, 20), w(2, 30)), 12), zie: '0,6 A + 0,4 A = 1,0 A'},
  {id:'parallel-formule',t:'De formule voor parallel', min: 'kb', p: nv => `Je kunt de vervangingsweerstand ook zonder spanning uitrekenen: <b>1/${RV(nv)} = 1/R_1 + 1/R_2</b>. Met 20 Ω en 30 Ω krijg je 1/20 + 1/30 = 0,0833. Doe daarna nog <b>1 gedeeld door</b> dat getal: 1 / 0,0833 = 12 Ω. Die laatste stap wordt vaak vergeten.`,
    b: S(par(w(1, 20), w(2, 30)), 12), zie: '1 / (1/20 + 1/30) = 12 Ω'},
  {id:'gemengd',t:'Een gemengde schakeling in stukjes', min: 'gt', p: nv => `Begin bij het kleinste blokje. R_2 en R_3 staan parallel en zijn samen 12 Ω. Dat blokje staat in serie met R_1: ${RV(nv)} = 8 + 12 = 20 Ω. Dan is I = 12 / 20 = 0,6 A. Over R_1 staat 0,6 · 8 = 4,8 V. Voor het blokje blijft 12 − 4,8 = 7,2 V over. Door R_2 loopt 7,2 / 20 = 0,36 A.`,
    b: S(serie(w(1, 8), par(w(2, 20), w(3, 30))), 12), zie: 'Eerst het blokje, dan het geheel, dan terug naar binnen.'},
  {id:'draad',t:'Ook een draad heeft weerstand', min: 'kb', p: nv => `De weerstand van een draad hangt af van drie dingen. Een <b>langere</b> draad heeft meer weerstand. Een <b>dikkere</b> draad heeft minder weerstand. En elk metaal heeft een eigen <b>soortelijke weerstand</b> ρ. Die zoek je op in Binas. <b>R = ρ · l / A</b>. ${hv(nv) ? 'Reken met A in m²: 1 mm² is 1·10⁻⁶ m².' : 'Vul A in mm² in en l in meter.'}`,
    b: {scene: 'draad', stof: 'koper', l: 25, A: 1.5}, zie: 'Lang en dun geeft veel weerstand.'},
  {id:'lading',t:'Hoe lang doet een batterij het?', p: nv => hv(nv) ? 'De stroomsterkte is de lading die per seconde langskomt: <b>Q = I · t</b>, met Q in coulomb en t in seconden. Een accu geeft de <b>capaciteit</b> vaak in mAh. 1 mAh is 0,001 A gedurende 3600 s, dus 3,6 C.' : 'De <b>capaciteit</b> C zegt hoeveel lading een batterij kan leveren. <b>C = I · t</b>. Met C in mAh, I in mA en t in uur. Een batterij van 2000 mAh levert 100 mA gedurende 2000 / 100 = 20 uur.',
    b: {scene: 'batterij', C: 2000, I: .1}, zie: 'Trekt de lamp meer stroom, dan is de batterij eerder leeg.'},
  {id:'condensator',t:'Verdieping: de condensator', min: 'hv', p: 'Een condensator bestaat uit twee platen die elkaar niet raken. Sluit je hem aan, dan komt er op de ene plaat positieve en op de andere evenveel negatieve lading. Hoeveel lading er per volt op past, is de <b>capaciteit</b>: C = Q / U, in farad (F). De opgeslagen energie is <b>E = ½ · C · U²</b>.',
    b: {scene: 'condensator', C: 470, U: 12}, zie: 'Verdubbel de spanning: twee keer zoveel lading, vier keer zoveel energie.'}
];
