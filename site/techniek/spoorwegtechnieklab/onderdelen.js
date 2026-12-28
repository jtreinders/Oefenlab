// Uitleg bij de onderdelen die je in de tekening kunt aanklikken. De plek komt uit de labels in beelden.js.
export const onderdelen = {
  'elektrische-tractie': {
    'Stroomafnemer': 'Drukt met een koolstofstrip tegen de rijdraad en haalt daar de stroom vandaan.',
    'Omvormer': 'Maakt van de stroom uit de rijdraad draaistroom. Hij regelt zo de kracht en het toerental van de motor.',
    'Tractiemotor': 'Drijft via tandwielen een as aan. Bij remmen werkt hij als generator.',
    'Wielstel': 'Twee wielen vast op één as. Via dit kleine contact met de rail gaat alle trekkracht.',
  },
  'diesel-elektrisch': {
    'Dieselmotor': 'Verbrandt brandstof en draait de generator rond. Hij zit niet met tandwielen aan de wielen vast.',
    'Generator': 'Maakt van de draaiing elektrische energie.',
    'Tractiemotor': 'Zet de elektrische energie weer om in draaien. Zo kan de trein met veel kracht wegrijden.',
    'Brandstoftank': 'Hangt laag onder de bak. Zo blijft het zwaartepunt laag.',
  },
  spoorvoeding: {
    'Onderstation': 'Maakt van hoogspanning de spanning voor de bovenleiding.',
    'Bovenleiding': 'Voert de stroom naar de trein. Hoe langer de draad, hoe meer spanning er verloren gaat.',
    'Retour via spoorstaven': 'De stroom gaat via de wielen en de rails terug. Zo is de stroomkring gesloten.',
  },
  luchtrem: {
    'Compressor': 'Perst lucht samen voor de remmen.',
    'Hoofdreservoir': 'Voorraad perslucht op de locomotief.',
    'Remkraan': 'De machinist laat hiermee lucht uit de remleiding of vult hem weer.',
    'Doorgaande remleiding': 'Loopt door de hele trein. Daalt de druk, dan gaan de remmen aan. Dat gebeurt ook als de leiding breekt.',
    'Uitlaat': 'Hier ontsnapt lucht uit de remleiding of uit de remcilinder.',
    'Verdeelklep': 'Voelt dat de druk in de leiding daalt. Hij stuurt dan lucht uit het hulpreservoir naar de remcilinder.',
    'Hulpreservoir': 'Elk rijtuig heeft een eigen voorraad lucht. Zo remt het ook als de leiding leeg is.',
    'Remcilinder': 'De lucht duwt een zuiger naar buiten. Die drukt de blokken aan.',
  },
  'wiel-rail': {
    'Wielprofiel': 'Het loopvlak is een beetje kegelvormig. Zo stuurt het wielstel zichzelf door flauwe bochten.',
    'Spoorstaaf': 'Het contact met het wiel is ongeveer zo groot als een muntje.',
    'Zand': 'Geeft op glad spoor meer grip tussen wiel en rail.',
  },
  draaistel: {
    'Wielstel': 'Volgt elke oneffenheid van het spoor.',
    'Primaire vering': 'Zit tussen de wielstellen en het draaistel. Hij vangt de eerste stoten op.',
    'Secundaire vering': 'Zit tussen het draaistel en de bak. Hij zorgt voor comfort.',
    'Schokdemper': 'Laat de beweging uitdoven, zodat de bak niet blijft deinen.',
  },
  wissels: {
    'Wisseltongen': 'De beweegbare stukken rail. Ze leiden de wielen naar links of rechtdoor.',
    'Puntstuk en strijkregel': 'Bij het puntstuk zit een opening in de rail. De strijkregel houdt het andere wiel op zijn plek.',
    'Eindstand bevestigd': 'De beveiliging controleert of de tongen goed aanliggen. Pas dan mag er een trein komen.',
  },
  treinbeveiliging: {
    'Sein': 'Vertelt de machinist of het volgende blok vrij is.',
    'Trein': 'Houdt het blok bezet zolang er een as in staat.',
  },
  remweg: {
    'Contactvlak': 'Alle remkracht gaat door dit kleine vlak. Is het glad, dan helpt harder remmen niet.',
    'Remblok': 'Remt het wiel af. De rail moet daarna het wiel tegenhouden.',
    'Adhesiegrens': 'De grootste kracht die de rail kan geven: adhesie × gewicht.',
    'Trein': 'Rijdt eerst nog door terwijl de remmen worden aangezet.',
    'Auto': 'Dezelfde snelheid, maar rubber op droog asfalt. De remweg is veel korter.',
  },
};
