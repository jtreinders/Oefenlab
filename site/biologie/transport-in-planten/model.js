/* Transport in planten – rekenen (geen DOM). */
/** Stijghoogte in m door cohesie en adhesie in een buisje met straal r (µm), 20 °C. */
export const stijg = r => 14.9 / r;
/** Waterpotentiaal van lucht in MPa bij relatieve vochtigheid rv (%), 25 °C: (RT/V) · ln(rv). */
export const psiLucht = rv => 137 * Math.log(rv / 100);
/** Waterpotentiaal in de plant en in de bodem (MPa, voorbeeldwaarden). */
export const BODEM = { nat: { n: 'vochtig', psi: -.05 }, droog: { n: 'droog', psi: -.35 }, zout: { n: 'zout', psi: -2.5 } };
export const PLANT = { wortel: -.4, stengel: -.7, blad: -1.2 };
export const opname = b => { const d = BODEM[b].psi - PLANT.wortel; return d > .2 ? 'in' : d > 0 ? 'traag' : 'uit'; };
/** Naar welke kant gaat water tussen twee plekken? Naar de laagste waterpotentiaal. */
export const richting = (a, b) => a > b ? 1 : a < b ? -1 : 0;
/** Verdamping van een takje, 1 = licht, 20 °C, 50% vocht, weinig wind. */
const es = T => .611 * Math.exp(17.27 * T / (T + 237.3));
const ruw = (o, w, T, rv) => es(T) * (1 - rv / 100) / (1 / o + 1 / (1.2 + 2.4 * w));
export const opening = (licht, water) => !water ? .04 : licht ? 1 : .05;
export const verdamping = ({ licht = true, water = true, wind = 0, T = 20, rv = 50 } = {}) => ruw(opening(licht, water), wind, T, rv) / ruw(1, 0, 20, 50);
/** Wat gebeurt er na een paar weken als je een laag van de stengel wegneemt? */
export const SNIJ = {
  geen: { n: 'niets', blad: 'fris', wortel: 'leeft', bult: false, kop: 'Alles stroomt', zin: 'Water gaat omhoog door het hout, suiker omlaag door de bast.' },
  bast: { n: 'een ring bast', blad: 'fris', wortel: 'hongert', bult: true, kop: 'De suiker kan niet verder', zin: 'De bladeren blijven eerst fris. Boven de ring hoopt suiker zich op. Later sterven de wortels.' },
  hout: { n: 'het hout', blad: 'slap', wortel: 'leeft', bult: false, kop: 'Het water kan niet verder', zin: 'De bladeren verwelken snel, want er komt geen water meer.' },
  alles: { n: 'alles', blad: 'slap', wortel: 'hongert', bult: false, kop: 'Niets stroomt meer', zin: 'De bladeren krijgen geen water en de wortels geen suiker.' }
};
/** Source en sink per situatie. */
export const SEIZOEN = {
  zomer: { n: 'zomer', source: 'bladeren', sinks: ['vruchten', 'wortels'], op: false, zin: 'De bladeren maken suiker. Die gaat naar de vruchten en de wortels.' },
  nazomer: { n: 'nazomer', source: 'bladeren', sinks: ['wortels'], op: false, zin: 'De vruchten zijn eraf. Bijna alle suiker gaat naar de voorraad in de wortels.' },
  lente: { n: 'vroege lente', source: 'wortels', sinks: ['knoppen'], op: true, zin: 'Er zijn nog geen bladeren. De voorraad uit de wortels gaat naar de knoppen.' }
};
/** Weefsels in een blad: id → [naam, wat doet het?]. */
export const BLAD = {
  cuticula: ['cuticula (waslaagje)', 'Houdt water binnen en ziekteverwekkers buiten.'], epidermis: ['epidermis (opperhuid)', 'Beschermt het blad. De cellen hebben geen bladgroen en laten licht door.'],
  palissade: ['palissadeparenchym', 'Hier zijn de meeste bladgroenkorrels. Hier is de meeste fotosynthese.'], spons: ['sponsparenchym', 'Losse cellen met minder bladgroen. Ertussen verspreiden gassen zich snel.'],
  holte: ['luchtholte', 'Hier zitten CO₂, O₂ en waterdamp. Ze verplaatsen zich door diffusie.'], hout: ['houtvaten in de nerf', 'Voeren water en zouten aan.'], bast: ['bastvaten in de nerf', 'Voeren suiker af.'], sluitcel: ['sluitcellen', 'Openen en sluiten het huidmondje. Ze hebben wel bladgroen.'], mondje: ['huidmondje', 'Opening waardoor CO₂ naar binnen gaat en waterdamp en O₂ naar buiten.']
};
