/* Praktijkfoto's bij de verdieping van Lassen. Herkomst en licentie staan ook in beelden/bronnen.csv.
 * `alt` beschrijft wat je ziet zonder de naam te noemen, zodat een foto ook bij een vraag kan staan. */
const WC = 'https://commons.wikimedia.org/wiki/File:', CC = 'https://creativecommons.org/';
export const FOTO = {
  zacht: {bestand: 'zachtsolderen-buis.webp', maat: [960, 640], maker: 'neffk', bron: WC + 'Propane_torch_soldering_copper_pipe.jpg', licentie: 'CC BY 2.0', link: CC + 'licenses/by/2.0/',
    alt: 'Een blauwe vlam verhit een koperen buis. Een grijze draad raakt de rand van de verbinding.', tekst: 'Zachtsolderen van een waterleiding. De vlam verhit het koper. De grijze soldeerdraad smelt tegen de hete buis.'},
  hard: {bestand: 'hardsolderen-buis.webp', maat: [840, 620], maker: 'Le plombier du désert', bron: WC + 'Brasure_sur_tube_cuivre,_la_brasure.jpg', licentie: 'CC BY-SA 4.0', link: CC + 'licenses/by-sa/4.0/',
    alt: 'Een brander met een felle gasvlam verhit een koperen buis in een bankschroef tot hij rood gloeit. Van boven komt een dunne staaf.', tekst: 'Hardsolderen van een koperen buis. Het koper gloeit al rood. De staaf hardsoldeer komt van boven.', bewerking: 'uitgesneden'},
  poeder: {bestand: 'onderpoeder-toorts.webp', maat: [800, 750], maker: 'Martinhannes', bron: WC + 'UP_schweissen_WEA_00037.JPG', licentie: 'CC BY-SA 4.0', link: CC + 'licenses/by-sa/4.0/',
    alt: 'Een dikke machinekop staat boven een lange naad. Onder de kop ligt een berg korrels. Je ziet geen boog.', tekst: 'Een echte onderpoederlas in dikke plaat. De boog brandt onder de berg poeder. Je ziet dus geen fel licht.', bewerking: 'uitgesneden'},
  plasma: {bestand: 'plasmasnijden-hand.webp', maat: [960, 720], maker: 'Diego Baron Carral', bron: WC + 'Corte_por_plasma.jpg', licentie: 'CC0', link: CC + 'publicdomain/zero/1.0/',
    alt: 'Een hand houdt een toorts langs een lat op een metalen plaat. Er is een wit, fel licht en er vliegen vonken weg.', tekst: 'Plasmasnijden met de hand, langs een lat. Let op: deze persoon draagt geen handschoenen. Dat hoort wel.'},
  juk: {bestand: 'magneetjuk.webp', maat: [900, 505], maker: 'ATG, s.r.o.', bron: WC + 'RUM_230.JPG', licentie: 'CC BY 2.0', link: CC + 'licenses/by/2.0/',
    alt: 'Een zwart handapparaat met twee scharnierende metalen poten en een elektriciteitssnoer.', tekst: 'Een magneetjuk voor in de hand. De twee poten zet je op het staal. Daartussen loopt het magneetveld.'},
  scheur: {bestand: 'magnetisch-scheur.webp', maat: [500, 330], maker: 'Skleeba', bron: WC + 'MPI_crack_indication.png', licentie: 'CC BY-SA 4.0', link: CC + 'licenses/by-sa/4.0/',
    alt: 'Een metalen onderdeel licht groen op. Vanaf een gat loopt een felle, kronkelige lijn omhoog.', tekst: 'Een echt onderdeel onder uv-licht. De lichtgevende deeltjes blijven bij de scheur hangen. Zonder die deeltjes zie je hem bijna niet.'}
};
const credit = f => `Foto: <a href="${f.bron}">${f.maker}</a>, <a href="${f.link}">${f.licentie}</a>, ${f.bewerking || 'verkleind'}.`;
/** Foto met bijschrift in een uitlegstap. */
export const fotoBlok = id => { const f = FOTO[id]; return `<span class="lasfoto"><img src="beelden/${f.bestand}" width="${f.maat[0]}" height="${f.maat[1]}" alt="${f.alt}" decoding="async"><span>${f.tekst}</span><small>${credit(f)}</small></span>`; };
/** Dezelfde foto bij een vraag: zonder bijschrift. De bronregel noemt alleen maker en licentie. */
export const fotoVraag = id => { const f = FOTO[id]; return `<span class="lasfoto"><img src="beelden/${f.bestand}" width="${f.maat[0]}" height="${f.maat[1]}" alt="${f.alt}"><small>${credit(f)}</small></span>`; };
