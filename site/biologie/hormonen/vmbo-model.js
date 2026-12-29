/* Hormonen, vmbo – gegevens (geen DOM). */
/** Hormoonklieren: naam, hormoon en wat het doet. p = plek in de tekening van het lichaam. */
export const KLIER = {
  hypofyse: { n: 'hypofyse', h: 'groeihormoon en andere hormonen', doet: 'Klein kliertje onder je hersenen. Het zet andere klieren aan het werk.', stuk: 'Te weinig groeihormoon: een kind groeit te langzaam.', p: [[150, 54]], beeld: 'hypofyse' },
  schildklier: { n: 'schildklier', h: 'schildklierhormoon', doet: 'Regelt hoe snel je lichaam brandstof verbrandt.', stuk: 'Te weinig hormoon: je bent moe en hebt het snel koud.', p: [[150, 92]], beeld: 'schildklier' },
  bijnier: { n: 'bijnieren', h: 'adrenaline', doet: 'Maken je lichaam klaar voor actie als je schrikt.', stuk: 'Zonder adrenaline reageert je lichaam minder goed op gevaar.', p: [[132, 142], [168, 142]], beeld: 'nieren' },
  eilandje: { n: 'eilandjes van Langerhans', h: 'insuline en glucagon', doet: 'Groepjes cellen in je alvleesklier. Ze regelen de hoeveelheid glucose in je bloed.', stuk: 'Geen insuline: je hebt diabetes type 1.', p: [[158, 164]], beeld: 'alvleesklier' },
  eierstok: { n: 'eierstokken', h: 'oestrogeen en progesteron', doet: 'Oestrogeen geeft in de puberteit borstgroei en bredere heupen. Samen regelen de hormonen de menstruatiecyclus.', stuk: 'Te weinig hormoon: de menstruatie blijft weg.', p: [[134, 196], [166, 196]], beeld: 'baarmoeder' },
  teelbal: { n: 'teelballen', h: 'testosteron', doet: 'Testosteron geeft in de puberteit baardgroei, een zwaardere stem en meer spieren.', stuk: 'Te weinig hormoon: de puberteit komt niet goed op gang.', p: [[145, 226], [155, 226]], beeld: null }
};
/** Glucose in het bloed: s van −1 (te laag) tot 1 (te hoog). */
export const suiker = s => s > .25 ? 'insuline' : s < -.25 ? 'glucagon' : '';
export const suikerZin = s => ({ insuline: 'Te veel glucose. De eilandjes geven <b>insuline</b> af. Lever en spieren slaan glucose op.', glucagon: 'Te weinig glucose. De eilandjes geven <b>glucagon</b> af. De lever geeft glucose terug.', '': 'De hoeveelheid glucose is goed. Er komt maar weinig insuline en glucagon vrij.' })[suiker(s)];
/** Hoe vol zijn reactie is (0–1) op tijd t in seconden: de zenuw is snel en stopt snel, het hormoon komt later en blijft langer. */
export const reactie = (soort, t) => soort === 'zenuw' ? (t > .1 && t < 3 ? 1 : 0) : t < 20 ? 0 : t < 60 ? (t - 20) / 40 : Math.max(0, 1 - (t - 120) / 240 * (t > 120));
