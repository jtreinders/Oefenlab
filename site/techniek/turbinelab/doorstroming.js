// Functionele doorsneden; niet op schaal. Routes en buitenleidingen delen
// aansluitpunten. De waterkolom, niet de massieve as, voert het medium.
export const pointsPath = points => points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
export const STOOM = {
  inlaat:[[36,238],[91,238],[108,201]],
  kamer:[[108,201],[128,203],[182,207],[245,216],[306,227],[364,239],[403,247]],
  uitlaat:[[403,247],[403,308],[518,308]]
};
// De twee zichtbare kanten van de annulaire waterbaan zijn één hydraulisch
// kanaal rond de centrale as. De Franse en Kaplan-lopers zijn zijaanzichten.
export const WATER = {
  Kaplan:{inlaat:[[251,42],[251,126]],inlaat2:[[389,42],[389,126]],
    links:[[251,126],[251,160],[251,199],[260,228],[271,290],[271,329]],
    rechts:[[389,126],[389,160],[389,199],[380,228],[369,290],[369,329]]},
  Francis:{inlaat:[[44,151],[202,151]],inlaat2:[[596,151],[438,151]],
    links:[[202,151],[238,151],[275,167],[283,200],[281,234],[271,329]],
    rechts:[[438,151],[402,151],[365,167],[357,200],[359,234],[369,329]]},
  Pelton:{inlaat:[[46,109],[171,109]],straal:[[171,109],[222,109],[263,109]],
    afvoer:[[263,109],[219,130],[207,180],[207,246],[241,291],[334,308],[334,335],[446,335]]}
};
