/* Cirkelduik: teams en spelregelvragen.
   Spelregels volgens NHV, Spelregels zaal (uitgave 1 juli 2025, afgeleid van de IHF-regels), zoals ook in lo/handbal/. */
window.CD = {
  TEAMS: {
    thuis: { naam: 'Blauwe Valken', kort: 'VAL', shirt: '#2a62d8', broek: '#f4f4f4', nrKleur: '#fff', keeper: '#5dcf3a' },
    gast: { naam: 'Gele Wespen', kort: 'WES', shirt: '#f0b020', broek: '#1a1a22', nrKleur: '#1a1a22', keeper: '#d03ab0' }
  },
  VRAGEN: {
    doelgebied: [
      { q: 'Een aanvaller staat met de bal in het doelgebied. Wat fluit de scheidsrechter?', o: ['Uitworp voor de keeper', 'Doorspelen', '7-meterworp'], a: 0, u: 'Alleen de keeper mag in het doelgebied staan.' },
      { q: 'Je zet af buiten de 6-meterlijn, springt over de lijn en laat de bal los vóór je landt. Telt het doelpunt?', o: ['Ja', 'Nee, je landt in het doelgebied', 'Alleen als de keeper niet raakt'], a: 0, u: 'Afzetten buiten de lijn en de bal loslaten vóór de landing mag.' }
    ],
    drie: [
      { q: 'Hoe lang mag je de bal vasthouden zonder te stuiten?', o: ['Hooguit 3 seconden', 'Hooguit 5 seconden', 'Zo lang als je wilt'], a: 0, u: 'Langer dan 3 seconden vasthouden is een overtreding: vrije worp voor de tegenstander.' },
      { q: 'Hoeveel passen mag je zetten met de bal in je hand?', o: ['Hooguit drie', 'Hooguit vijf', 'Zoveel als je wilt'], a: 0, u: 'Meer dan drie passen is een overtreding.' }
    ],
    passief: [
      { q: 'De scheidsrechter steekt zijn arm op voor passief spel. Hoeveel passes heb je nog?', o: ['Hooguit 4', 'Hooguit 10', 'Geen enkele'], a: 0, u: 'Na de waarschuwing heb je nog hooguit 4 passes. De 5e pass is een overtreding.' }
    ],
    algemeen: [
      { q: 'Hoeveel spelers heeft een handbalteam in het veld?', o: ['Zeven: zes veldspelers en een keeper', 'Vijf en een keeper', 'Acht: vier dames en vier heren'], a: 0, u: 'In Cirkelduik spelen we arcade: drie tegen drie plus de keeper.' },
      { q: 'Op hoeveel meter ligt de lijn van het doelgebied?', o: ['6 meter', '9 meter', '4 meter'], a: 0, u: 'De stippellijn op 9 meter is de vrijeworplijn.' },
      { q: 'Vanaf waar neem je een 7-meterworp?', o: ['Vanaf de streep op 7 meter recht voor het doel', 'Vanaf de 9-meterlijn', 'Vanaf de middenlijn'], a: 0, u: 'De 7-meterworp volgt als een vrije doelkans onreglementair wordt verhinderd.' },
      { q: 'Wie neemt de beginworp na een doelpunt?', o: ['Het team dat het doelpunt kreeg', 'Het team dat scoorde', 'De keeper die scoorde'], a: 0, u: 'Het team dat het doelpunt kreeg, begint opnieuw.' },
      { q: 'Je stuit, pakt de bal weer vast en stuit opnieuw. Mag dat?', o: ['Nee, dat is dubbel dribbelen', 'Ja, zo vaak als je wilt', 'Alleen in de verdediging'], a: 0, u: 'Na het vangen opnieuw stuiten is dubbel dribbelen.' },
      { q: 'Wat gebeurt er bij de derde keer 2 minuten voor dezelfde speler?', o: ['Rood: de speler mag niet meer meedoen', 'Nog eens 2 minuten', 'Alleen een waarschuwing'], a: 0, u: 'De derde keer 2 minuten betekent rood.' },
      { q: 'Mag je van voren afblokken met je romp?', o: ['Ja', 'Nee, nooit', 'Alleen de keeper'], a: 0, u: 'Vasthouden, duwen en trekken mag niet. Van voren afblokken met je romp wel.' },
      { q: 'Hoe lang duurt een wedstrijd (senioren)?', o: ['Twee helften van 30 minuten', 'Twee helften van 25 minuten', 'Vier keer 10 minuten'], a: 0, u: 'In Cirkelduik duurt een helft 90 seconden: dat is arcade.' },
      { q: 'De bal ligt in het doelgebied. Van wie is hij?', o: ['Van de keeper', 'Van wie er het eerst bij is', 'Van de aanval'], a: 0, u: 'Een bal die in het doelgebied ligt, is voor de keeper.' }
    ]
  }
};
