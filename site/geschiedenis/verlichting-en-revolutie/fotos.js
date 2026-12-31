/* Bronnen van het lab Verlichting en Franse Revolutie. Maker, licentie en bronpagina staan in img/bronnen.csv. */
const f = (bestand, breed, hoog, alt, bron) => ({bestand: `img/${bestand}`, breed, hoog, alt, bron});
export const FOTO = {
  wakker: f('wakker.jpg', 640, 478, 'Spotprent. Een man op de grond maakt zich los van zijn kettingen. Een edelman met een degen en een geestelijke in het zwart deinzen terug', 'Onbekend, Het ontwaken van de derde stand, 1789. Library of Congress'),
  bastille: f('bastille.jpg', 922, 586, 'Prent van een kasteel met ronde torens. Ervoor vechten mensen met kanonnen in dichte rook', 'Helman naar Monnet, de Bastille, 1795–1796. Rijksmuseum'),
  guillotine: f('guillotine.jpg', 960, 707, 'Prent. Een man in een wit hemd staat tussen soldaten te paard, trommelaars en een geestelijke', 'Vinkeles en Vrijdag naar Benazech, 1793–1795. Rijksmuseum'),
  lodewijk14: f('lodewijk14.jpg', 657, 820, 'Portret in een ovale lijst. Een man met lang krullend haar, een kanten das en een harnas', 'Robert Nanteuil, Lodewijk XIV, 1664. Rijksmuseum'),
  lodewijk16: f('lodewijk16.jpg', 654, 820, 'Geschilderd portret van een man met een korte witte pruik, een blauw lint en een ster op zijn jas', 'Atelier van Duplessis, Lodewijk XVI, rond 1777–1789. Rijksmuseum'),
  napoleon: f('napoleon.jpg', 533, 820, 'Schilderij van een man met een gouden krans, een lange staf en een rode mantel met wit bont', 'Atelier van Gérard, Napoleon, rond 1805–1815. Rijksmuseum'),
  robespierre: f('robespierre.jpg', 506, 820, 'Eenvoudige lijntekening van een man van opzij, met een pruik en een jas met knopen. Eronder staat Robespierre', 'Naar Bonneville, Robespierre, 1805–1811. Rijksmuseum'),
  rotterdam: f('rotterdam.jpg', 960, 727, 'Tekening van een plein met trapgevels. In het midden staat een heel hoge boom, met mensen eromheen', 'Mogelijk J.A. Langendijk, Rotterdam, 1795. Rijksmuseum'),
  salon: f('salon.jpg', 960, 672, 'Prent van een kamer vol schilderijen. Tientallen deftige mannen en vrouwen luisteren naar een man die voorleest aan een tafel', 'Debucourt naar Lemonnier, salon van mevrouw Geoffrin, 1821. Rijksmuseum'),
  statengeneraal: f('statengeneraal.jpg', 939, 591, 'Prent van een zaal met hoge zuilen. Honderden mannen zitten in vakken. Achterin zit de koning op een verhoging', 'Helman naar Monnet, 5 mei 1789, prent uit 1793. Rijksmuseum'),
  toussaint: f('toussaint.jpg', 597, 820, 'Portret van een zwarte man in uniform met een grote hoed vol veren. Eronder staat Toussaint Louverture', 'Govert Kitsen, Toussaint Louverture, rond 1802–1810. Rijksmuseum'),
  verklaring: f('verklaring.jpg', 543, 820, 'Gekleurde prent met twee grote tafels vol tekst. Erboven zweven vrouwen en een driehoek met een oog', 'Jacques Le Roy, Verklaring van de rechten, 1793. Rijksmuseum')
};
