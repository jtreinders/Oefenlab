/* Presentatie Bevolking en verstedelijking (aardrijkskunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../aardrijkskunde/verdieping/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '#scene') }; };
PRESENTATIELAB.add({
  id: 'demografische-transitie-en-verstedelijking', vak: 'aardrijkskunde', titel: 'Bevolking en verstedelijking', jaren: [2, 3, 4], bank: 'demografische-transitie-en-verstedelijking', toets: 'demografische-transitie-en-verstedelijking',
  lab: ['../aardrijkskunde/verdieping/index.html?thema=bevolking&tab=oefen', 'Oefen bij Bevolking en verstedelijking'],
  omschrijving: 'Waarom een bevolking groeit, vergrijst en naar de stad trekt. Met grafieken, foto’s en het lab.',
  niveaus: [['gt','vmbo gl/tl','vmbo-gt'],['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'transitie' }, { id: 'cijfers' }, { id: 'stad' }],
  dias: [
    { ld: 'transitie', titel: 'Hoge geboorte en sterfte', stap: true, punten: ['Veel kinderen, maar ook veel <b>sterfte</b>', 'De bevolking groeit weinig.'],
      beeld: b('transitie-hoog', 'Grafieken van geboorte, sterfte en het aantal inwoners, in het begin.') },
    { ld: 'transitie', titel: 'De sterfte daalt eerst', stap: true, punten: ['<b>Schoon water</b>, meer eten, betere zorg', 'Gezinnen blijven groot: snelle groei'],
      beeld: b('transitie-sterfte', 'Een bad met een kraan en een afvoer. De afvoer wordt kleiner, dus het bad loopt vol.', 'verdieping-bad') },
    { ld: 'transitie', titel: 'Daarna kleinere gezinnen', stap: true, punten: ['Minder kinderen sterven.', 'Mensen werken in de <b>stad</b> en kinderen gaan langer naar school.'] },
    { ld: 'transitie', titel: 'Het hele verloop', stap: true, punten: ['De <b>demografische transitie</b>'],
      beeld: b('transitie-klein', 'De geboortelijn daalt naar de sterftelijn. Het aantal inwoners vlakt af.') },
    { ld: 'transitie', titel: 'De piramide verandert van vorm', stap: true, tabel: { kop: ['Tijd', 'Onderkant', 'Bovenkant'], rijen: [['begin', 'heel breed', 'smal'], ['midden', 'breed', 'wordt breder'], ['nu, in veel rijke landen', 'smal', 'breed: vergrijzing']] } },
    { ld: 'transitie', bankvraag: 'dv05' },
    { ld: 'cijfers', titel: 'Geboortecijfer', stap: true, punten: ['Aantal geboorten per <b>1000 inwoners</b> in een jaar', 'Zo kun je landen vergelijken.'] },
    { ld: 'cijfers', titel: 'Hoeveel groei?', stap: true, tekst: 'Per 1000 inwoners: 30 geboorten, 10 sterfgevallen', som: [['30 − 10', '', ''], ['= <b>20 erbij</b> per 1000', '', '']] },
    { ld: 'cijfers', titel: 'Hoeveel kinderen?', stap: true, tekst: 'Een stad met 200 000 inwoners, geboortecijfer 12', som: [['200 000 : 1000 = 200', '', ''], ['200 × 12', '', ''], ['= <b>2400 kinderen</b>', '', '']] },
    { ld: 'cijfers', titel: 'Een dorp in Niger', stap: true, punten: ['<b>Jonge</b> bevolking, hoog geboortecijfer'],
      foto: { src: '../aardrijkskunde/landschapszones/foto/dorp.webp', w: 960, h: 720, alt: 'Een vrouw en kinderen stampen graan onder een boom op kale, rode grond.', bron: 'Beeld: etrenard (CC BY-SA 2.0)' } },
    { ld: 'cijfers', titel: 'Pas op met het sterftecijfer', stap: true, punten: ['In een land met veel <b>ouderen</b> sterven meer mensen.', 'Dat zegt niet dat de zorg slecht is.'] },
    { ld: 'cijfers', bankvraag: 'bij2' },
    { ld: 'stad', titel: 'Weg uit het dorp', stap: true, punten: ['<b>Push</b>: weinig werk duwt weg.', '<b>Pull</b>: banen trekken aan.'],
      beeld: b('migratie-dorp', 'Iemand wordt weggeduwd uit het dorp en naar de stad getrokken.', 'verdieping-duwtrek') },
    { ld: 'stad', titel: 'Naar de stad', stap: true, punten: ['<b>Verstedelijking</b>: een groter deel woont in steden.'],
      beeld: b('migratie-dorp', 'Kaart met dorp, stad en stadsrand. Mensen verhuizen van het dorp naar de stad.') },
    { ld: 'stad', titel: 'Snelle groei', stap: true, punten: ['In Rio de Janeiro bouwden mensen <b>zelf</b> hun huis.'],
      foto: { src: '../aardrijkskunde/de-stad/foto/foto-03.webp', w: 738, h: 960, alt: 'Een helling vol kleine huizen dicht op elkaar, met zee en hoogbouw in de verte.', bron: 'Beeld: Chensiyuan (CC BY-SA 4.0)' } },
    { ld: 'stad', titel: 'Wonen aan de stadsrand', stap: true, punten: ['Stad vol of te duur?', 'Verhuizen naar de rand: <b>suburbanisatie</b>'],
      beeld: b('migratie-rand', 'De stadsrand krijgt meer huizen. Er gaat meer woon-werkverkeer naar de stad.') },
    { ld: 'stad', titel: 'Houten', stap: true, punten: ['Groeide voor mensen die in <b>Utrecht</b> werkten'],
      foto: { src: '../aardrijkskunde/randstad-en-wijk/foto/houten.webp', w: 840, h: 560, alt: 'Een plaats met een ronde weg eromheen, een spoorlijn door het midden en akkers aan de rand.', bron: 'Beeld: Beeldmateriaal Nederland, via PDOK (CC BY 4.0)' } },
    { ld: 'stad', titel: 'Elke dag op en neer', stap: true, punten: ['<b>Pendelaar</b>: woont hier en werkt daar', 'Gevolg: drukke wegen'],
      foto: { src: '../aardrijkskunde/wereldsteden-vs/foto/file.webp', w: 1000, h: 667, alt: 'Een brede snelweg vol auto’s in beide richtingen, met kantoren en heuvels.', bron: 'Beeld: Prayitno (CC BY 2.0)' } },
    { ld: 'stad', titel: 'Dichter op elkaar bouwen', stap: true, punten: ['Dan blijft er meer <b>groen</b> over.'],
      foto: { src: '../aardrijkskunde/randstad-en-wijk/foto/cruquius-nu.webp', w: 840, h: 560, alt: 'Dezelfde landtong met woonblokken, binnenplaatsen en nieuwe straten.', bron: 'Beeld: Beeldmateriaal Nederland, via PDOK (CC BY 4.0)' } },
    { ld: 'stad', bankvraag: 'dv14' },
  ]
});
})();
