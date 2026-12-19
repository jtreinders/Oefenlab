/* Paraboolpunt: teams en spelregelvragen.
   Spelregels volgens FIBA Official Basketball Rules 2026 (geldig vanaf 1 oktober 2026) en de NBB, zoals ook in lo/basketbal/. */
window.PP = {
  TEAMS: {
    thuis: { naam: 'Groene Raketten', kort: 'RAK', shirt: '#1f9d4a', broek: '#1f9d4a', nrKleur: '#fff' },
    gast: { naam: 'Paarse Pumas', kort: 'PUM', shirt: '#7a3ad8', broek: '#7a3ad8', nrKleur: '#fff' }
  },
  VRAGEN: {
    bucket: [
      { q: 'Een aanvaller staat al 4 seconden in de bucket bij de basket van de tegenstander. Wat fluit de scheidsrechter?', o: ['3 seconden: de bal naar de tegenstander', 'Niets', 'Twee vrije worpen'], a: 0, u: 'In de bucket mag een aanvaller hooguit 3 seconden staan.' }
    ],
    klok: [
      { q: 'Hoeveel seconden heeft een team om te schieten?', o: ['24 seconden', '30 seconden', '14 seconden'], a: 0, u: 'Na een aanvallende rebound die de ring raakte, begint de schotklok bij 14 seconden.' }
    ],
    uit: [
      { q: 'De bal raakt de zijlijn. Is hij uit?', o: ['Ja: bij basketbal is de lijn uit', 'Nee: de lijn hoort bij het veld', 'Alleen bij een pass'], a: 0, u: 'De lijn is uit. De tegenstander brengt de bal in.' }
    ],
    algemeen: [
      { q: 'Je schiet raak van achter de driepuntslijn. Hoeveel punten?', o: ['3', '2', '1'], a: 0, u: 'Binnen de driepuntslijn telt een schot 2 punten. Op de lijn staan telt ook als 2.' },
      { q: 'Hoeveel punten telt een vrije worp?', o: ['1', '2', '3'], a: 0, u: 'Je neemt een vrije worp van achter de vrijeworplijn.' },
      { q: 'Je pakt de bal vast en begint daarna opnieuw te dribbelen. Mag dat?', o: ['Nee, dat is dubbel dribbelen', 'Ja, altijd', 'Alleen in je eigen helft'], a: 0, u: 'Na een schot op de basket, of als een tegenstander de bal raakte, mag je wel opnieuw dribbelen.' },
      { q: 'Hoeveel passen mag je zetten met de bal in je handen?', o: ['Hooguit twee', 'Hooguit drie', 'Zoveel je wilt'], a: 0, u: 'Meer dan twee passen met de bal in je handen is lopen.' },
      { q: 'Hoeveel persoonlijke fouten mag een speler maken voor hij eruit moet?', o: ['Bij vijf fouten moet hij eruit', 'Bij drie fouten', 'Bij tien fouten'], a: 0, u: 'Met vijf fouten moet een speler eruit. Een wisselspeler neemt zijn plek in.' },
      { q: 'Hoeveel spelers heeft een basketbalteam in het veld?', o: ['Vijf', 'Zes', 'Zeven'], a: 0, u: 'In Paraboolpunt spelen we arcade: twee tegen twee.' },
      { q: 'Binnen hoeveel seconden moet de bal op de voorhelft zijn?', o: ['8 seconden', '24 seconden', '3 seconden'], a: 0, u: 'Terugspelen naar je eigen helft mag daarna niet meer.' },
      { q: 'Iemand maakt een fout op jouw schot van 3 punten en je mist. Hoeveel vrije worpen krijg je?', o: ['Drie', 'Twee', 'Eén'], a: 0, u: 'Gemist schot van 2 punten: 2 vrije worpen. Van 3 punten: 3 vrije worpen.' },
      { q: 'De baan van een schot is een parabool. Waar is de bal het hoogst?', o: ['In de top van de parabool', 'Bij het loslaten', 'Bij de ring'], a: 0, u: 'In de topvorm h = a(x − p)² + q ligt de top bij x = p, op hoogte q.' },
      { q: 'In h = −0,3(x − 3)² + 4,5: hoe hoog is de bal op het hoogste punt?', o: ['4,5 meter', '3 meter', '0,3 meter'], a: 0, u: 'De top is (p, q) = (3; 4,5): na 3 meter is de bal 4,5 meter hoog.' }
    ]
  }
};
