export const uitleg = [
  ['Wie maakt de bron?', 'De afzender is de persoon of organisatie die het bericht plaatst. Op de webpagina van het zwembad staat de afzender bovenaan. Voor openingstijden is het zwembad zelf een goede eerste bron.', 'br-maker'],
  ['Voor welke datum geldt het?', 'Een bericht kan oud zijn, en een nieuw bericht kan alleen voor vandaag gelden. Bekijk zowel de datum van het bericht als de periode waarover het gaat.', 'br-datum'],
  ['Welk belang speelt mee?', 'Een belang is een reden die iemand heeft om iets te willen. Bij reclame wil de afzender je bijvoorbeeld overhalen om iets te kopen. Bij de post van Noa maakt #ad de betaalde samenwerking zichtbaar.', 'br-belang'],
  ['Wat kun je controleren?', 'Een claim is een bewering. Een meetbare claim kun je onderzoeken, maar hij staat pas vast als er goed bewijs is. Zoek een bron die niet van de verkoper afhankelijk is. Een label als #ad vertelt wie ervoor betaalt. Het zegt op zichzelf niets over de juistheid.', 'br-controleren'],
];

// De eerste optie per vraag is juist. De volgorde wordt per vraag gehusseld.
export const bronnen = [
  {
    soort: 'Webpagina', afzender: 'Zwembad De Kade', datum: '12 juni 2026',
    titel: 'Zaterdag later open', tekst: 'Op zaterdag 13 juni opent het wedstrijdbad om 12.00 uur. In de ochtend is er onderhoud.',
    aanwijzing: 'Wijs aan wie dit bericht heeft geplaatst.', bewijs: 'afzender',
    tip: 'Zoek de naam van de organisatie die verantwoordelijk is voor de pagina.',
    gevonden: 'Zwembad De Kade beheert het bad en plaatst zelf de mededeling.',
    vraag: 'Je plant een bezoek op zaterdag 20 juni. Kun je deze openingstijd gebruiken?',
    hint: 'Vergelijk de dag in de tekst met de dag waarop jij wilt gaan.',
    opties: [
      ['Controleer de actuele openingstijden voor 20 juni.', 'De pagina noemt alleen 13 juni. Zoek de openingstijden voor jouw bezoekdatum.'],
      ['Waarschijnlijk wel, want het bericht komt van het zwembad.', 'De afzender is passend, maar de datum waarop de wijziging geldt is anders.'],
      ['Gebruik liever een ouder bericht met de gewone openingstijden.', 'Een ouder bericht kan inmiddels achterhaald zijn. Controleer het actuele rooster.'],
    ],
  },
  {
    soort: 'Sociale post', afzender: '@noa.op.pad', datum: '15 juni 2026', label: '#ad · betaald door FrisStap',
    titel: 'Droge voeten op school?', tekst: 'Ik kreeg deze sneakers van FrisStap. Volgens FrisStap blijven je voeten hier de hele dag droog in. Met NOA10 krijg je korting.',
    aanwijzing: 'Wijs aan waar het betaalde karakter direct is vermeld.', bewijs: 'label',
    tip: 'Zoek het losse label, naast de tekst van het bericht.',
    gevonden: 'Het label #ad zegt dat dit reclame is. De naam ernaast vertelt wie betaalt.',
    vraag: 'Wat helpt het best om de claim over droge voeten te controleren?',
    hint: 'Welke aanpak levert bewijs op dat losstaat van de maker of verkoper?',
    opties: [
      ['Zoek een onafhankelijke test onder natte omstandigheden.', 'Zo kun je bekijken of de schoenen in een passende proef droog bleven.'],
      ['Bekijk nog twee betaalde berichten over deze schoen.', 'Meer reclame geeft nog geen onafhankelijke controle.'],
      ['Lees of Noa de schoenen ook mooi vindt.', 'Mooi is een mening. De claim gaat over droge voeten.'],
    ],
  },
  {
    soort: 'Online artikel', afzender: 'Wijkwijzer', datum: '18 mei 2026', label: 'Betaald artikel · DrinkKoel',
    titel: 'Zo blijft je water koel onderweg', tekst: 'DrinkKoel testte zijn eigen fles in de schaduw. Volgens het merk blijft je water acht uur koel. Bekijk de fles in de webwinkel.',
    aanwijzing: 'Wijs aan waar staat wie voor dit artikel betaalt.', bewijs: 'label',
    tip: 'Kijk boven de titel naar de vermelding van een samenwerking.',
    gevonden: 'DrinkKoel betaalt voor het artikel. Een advertorial is reclame in de vorm van een artikel.',
    vraag: 'Waarom is de omschrijving van de test belangrijk voor je oordeel?',
    hint: 'Zou de fles in de zon even lang koel blijven als in de schaduw?',
    opties: [
      ['De uitkomst geldt voor de omstandigheden van die test.', 'De test in de schaduw geeft geen bewijs voor dezelfde prestatie in de zon.'],
      ['De test bewijst de prestatie overal, want er staat een aantal uren.', 'Een precies getal maakt de uitkomst nog niet geldig buiten de test.'],
      ['Het onderzoek is onafhankelijk omdat Wijkwijzer het publiceert.', 'Het merk betaalde voor de tekst en voerde de test zelf uit.'],
    ],
  },
  {
    soort: 'Reclameposter', afzender: 'Sportwinkel De Sprong', datum: 'Geldig tot 22 juni 2026',
    titel: 'Alleen dit weekend', tekst: 'De eerste 20 klanten krijgen € 15 korting op een sporttas. Normale prijs € 55. Actieprijs € 40.',
    aanwijzing: 'Wijs de zin aan die zegt hoeveel klanten de korting krijgen.', bewijs: 'tekst',
    tip: 'Zoek de voorwaarde waarin een aantal klanten staat.',
    gevonden: 'De actie geldt voor de eerste twintig klanten. Dat kan haast opwekken.',
    vraag: 'Wat is een goede reactie als je overweegt de tas te kopen?',
    hint: 'Wat bepaalt of de prijs een goede keuze voor jou is, los van de haast?',
    opties: [
      ['Vergelijk de prijs en bedenk of je de tas nodig hebt.', 'De beperkte actie zegt niets over de prijs bij andere winkels of over jouw behoefte.'],
      ['Koop snel, want een kleine voorraad betekent dat de tas voordelig is.', 'Schaarste en een goede prijs zijn twee verschillende dingen.'],
      ['Neem aan dat alle klanten € 40 betalen tot 22 juni.', 'Lees ook de andere voorwaarde. Alleen de eerste twintig klanten krijgen korting.'],
    ],
  },
  {
    soort: 'Groepsbericht', afzender: 'Mila · doorgestuurd', datum: '21 juni 2026',
    titel: 'Les vervalt morgen?', tekst: 'Stuur door! De eerste les vervalt morgen voor alle klassen. Ik weet niet waar dit bericht vandaan komt.',
    aanwijzing: 'Wijs de passage aan die iets zegt over de oorspronkelijke bron.', bewijs: 'tekst',
    tip: 'De persoon die iets doorstuurt en de maker van het eerste bericht kunnen verschillen.',
    gevonden: 'De tekst meldt dat de oorspronkelijke bron onbekend is.',
    vraag: 'Wat doe je voordat je dit doorstuurt?',
    hint: 'Wie beslist of lessen op deze school doorgaan?',
    opties: [
      ['Controleer het rooster of vraag het op school.', 'De school kan bevestigen of jouw les vervalt.'],
      ['Vraag in hoeveel groepen het bericht al is gedeeld.', 'Veel keer gedeeld betekent niet dat de school het bericht heeft bevestigd.'],
      ['Kijk of er in de tekst een spelfout staat.', 'Verzorgd taalgebruik bewijst niet dat de roosterwijziging klopt.'],
    ],
  },
  {
    soort: 'Nieuwsbericht', afzender: 'Redactie Buurtkrant Noord', datum: '4 februari 2025',
    titel: 'Brug twee dagen afgesloten', tekst: 'De brug sluit op 7 en 8 februari 2025 wegens onderhoud. De krant verwijst naar de aankondiging van de gemeente.',
    aanwijzing: 'Wijs de publicatiedatum van dit nieuwsbericht aan.', bewijs: 'datum',
    tip: 'Zoek de datum waarop de redactie dit heeft geplaatst.',
    gevonden: 'De publicatiedatum maakt duidelijk hoe oud het bericht is.',
    vraag: 'Je wilt vandaag over de brug. Wat kun je uit dit bericht afleiden?',
    hint: 'Let op het verschil tussen een bericht over toen en een bewijs voor vandaag.',
    opties: [
      ['Het gaat over een geplande sluiting in 2025. Controleer de situatie van vandaag bij de gemeente.', 'Het bericht kan juist zijn voor die periode en toch te oud zijn voor je reis.'],
      ['De brug is nog steeds dicht, want de krant verwijst naar de gemeente.', 'Een goede bron kan verouderd zijn. De aangekondigde sluiting had een einddatum.'],
      ['De brug was op die data zeker dicht, want het was aangekondigd.', 'Een aankondiging vertelt wat gepland was. Een plan kan nog veranderen.'],
    ],
  },
];
