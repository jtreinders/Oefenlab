/* Foto's en affiches van het lab Interbellum. Maker, licentie en bronpagina staan in img/bronnen.csv. */
const f = (bestand, breed, hoog, alt, bron) => ({bestand: `img/${bestand}`, breed, hoog, alt, bron});
export const FOTO = {
  beurs: f('beurs.jpg', 575, 820, 'Een grote menigte staat op straat voor de beurs in New York, oktober 1929', 'New York, oktober 1929. Foto: onbekend'),
  behang: f('geld-behang.jpg', 540, 783, 'Een man plakt bankbiljetten als behang op de muur, 1923', 'Duitsland, 1923. Foto: Georg Pahl, Bundesarchiv, CC BY-SA 3.0 de'),
  geld: f('geldkisten.jpg', 778, 492, 'Een kantoor van de bank vol stapels bankbiljetten, Berlijn 1923', 'Berlijn, oktober 1923. Foto: Bundesarchiv, CC BY-SA 3.0 de'),
  werkloos: f('werkzoekend.jpg', 500, 744, 'Een jonge man in een net pak draagt een groot vel papier voor zijn borst. Daarop staat in het Duits: vlijtige jongeman zoekt werk', 'Duitsland, 1928. Foto: Bundesarchiv, CC BY-SA 3.0 de'),
  rijksdag: f('rijksdag.jpg', 665, 820, 'Het gebouw van de Rijksdag in Berlijn staat in brand. Uit de ramen komt fel licht en er hangt rook boven het dak', 'Berlijn, 27 februari 1933. Foto: onbekend'),
  boycot: f('boycot.jpg', 800, 528, 'Een nazi plakt een affiche op de ruit van een winkel met Joodse eigenaren', 'Berlijn, 1 april 1933. Foto: Georg Pahl, Bundesarchiv, CC BY-SA 3.0 de'),
  winkel: f('winkel-1938.jpg', 787, 538, 'Voorbijgangers langs een winkel met kapotgeslagen ruiten', 'Maagdenburg, november 1938. Foto: Bundesarchiv, CC BY-SA 3.0 de'),
  boeken: f('boekverbranding.jpg', 960, 730, 'Een menigte bij een groot vuur waarin boeken verbranden', 'Berlijn, mei 1933. Foto: Georg Pahl, Bundesarchiv, CC BY-SA 3.0 de'),
  kamp: f('kamp-1933.jpg', 500, 341, 'Zes gevangenen in gewone kleren staan in een rij in kamp Oranienburg. Een bewaker in uniform kijkt toe', 'Kamp Oranienburg, augustus 1933. Foto: Bundesarchiv, CC BY-SA 3.0 de'),
  radio: f('radio.jpg', 500, 326, 'Een bord op een winkeldeur. In het Duits staat er dat de verkoop een uur stopt, omdat iedereen samen naar de toespraak van Hitler luistert', 'Duitsland, 1935. Foto: Carl Weinrother, Bundesarchiv, CC BY-SA 3.0 de'),
  plan: f('vijfjarenplan.jpg', 564, 820, 'Sovjet-affiche met de som 2 + 2 + het enthousiasme van de arbeiders = 5', 'Affiche uit de Sovjet-Unie, 1931. Yakov Guminer'),
  kanaal: f('kanaal.jpg', 960, 781, 'Gevangenen trekken een kar met stenen over planken', 'Sovjet-Unie, 1932. Foto: onbekend'),
  stempel: f('stempellokaal.jpg', 739, 495, 'Een zaal vol mannen die in de rij staan om te stempelen', 'Amsterdam, 1933. Foto: Nationaal Archief, Spaarnestad'),
  colijn: f('colijn.jpg', 546, 820, 'Portret van Hendrik Colijn', 'Hendrik Colijn, 1925. Foto: Bain News Service'),
  werk: f('werkverschaffing.jpg', 960, 730, 'Werklozen graven bij Maastricht grond af. De grond gaat in wagons over een spoor', 'Bij Maastricht, jaren dertig. Foto: Nationaal Archief')
};

/* Aan te klikken punten: [x, y, naam, tekst]; x en y zijn delen van de foto. */
export const PUNT = {
  boycot: {samen: 'De nazi’s wilden dat Duitsers hun Joodse buren gingen zien als vijand. Dit was in 1933, het eerste jaar van Hitler. Het begin van de vervolging.', punten: [
    [.51, .20, 'Het affiche', 'Er staat: “Duitsers! Verdedig je! Koop niet bij Joden!” Dat is een leugen. Joodse Duitsers vielen niemand aan.'],
    [.65, .44, 'Man in uniform', 'Hij is van de SA, de knokploeg van de nazi’s. Zijn uniform maakt klanten bang.'],
    [.33, .36, 'Man die plakt', 'Dit gebeurt overdag en open op straat. De politie hield het niet tegen.'],
    [.12, .45, 'Voorbijganger', 'Iemand kijkt toe. Aan de foto zie je niet wat hij ervan vindt. Een foto vertelt niet alles.']]},
  radio: {samen: 'Zo kon niemand om de toespraak heen. De radio was voor de nazi’s een belangrijk middel voor propaganda.', punten: [
    [.93, .22, 'Samen luisteren', 'Op het bord staat dat iedereen in de winkel samen luistert naar de toespraak van de Führer. Dat is Hitler.'],
    [.44, .60, 'Van 16 tot 17 uur', 'Het is midden op een werkdag. Toch moet al het werk stoppen.'],
    [.90, .72, 'Verkoop stopt', 'De winkel verkoopt een uur lang niets. Een eigenaar die weigerde, viel op. Dat was gevaarlijk.']]},
  stempel: {samen: 'Wie steun kreeg, moest elke dag in de rij staan. Veel werklozen vonden dat vernederend.', punten: [
    [.09, .30, 'Het loket', 'Hier krijg je je stempel. Dat moest één of twee keer per dag. Zo kon je niet stiekem ergens werken.'],
    [.42, .50, 'De rij', 'De zaal is vol. In de crisis hadden honderdduizenden Nederlanders geen werk.'],
    [.75, .72, 'Schrijven aan tafel', 'Alles wordt opgeschreven. Zo hield de gemeente bij wie recht had op steun.'],
    [.24, .36, 'Alleen mannen', 'Je ziet bijna alleen mannen. Zij golden als kostwinner: de persoon die het geld verdient voor het gezin.']]},
  plan: {samen: 'Het affiche zegt: als jij harder werkt, is het vijfjarenplan in vier jaar klaar. Over dwang en honger lees je niets.', punten: [
    [.13, .13, 'De arbeider', 'Hij is groot en sterk. Zo wilde de staat dat arbeiders zichzelf zagen.'],
    [.07, .69, '2 + 2', 'Dat is het gewone werk volgens het plan. Normaal is de uitkomst 4.'],
    [.07, .87, 'Plus enthousiasme', 'In het rode vak staat: plus het enthousiasme van de arbeiders. Daardoor wordt het zogenaamd meer dan 4.'],
    [.75, .72, 'De uitkomst: 5', 'In het cijfer staan fabrieken. Vijf jaar werk moest in vier jaar klaar zijn.']]}
};
