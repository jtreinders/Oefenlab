// Uitleg bij de onderdelen die je in de tekening kunt aanklikken. De plek komt uit de labels in beelden.js.
export const onderdelen = {
  derailleur: {
    'Cassette': 'Een stapel tandwielen op het achterwiel. Een groter tandwiel geeft meer draaikracht en minder snelheid.',
    'Voorblad': 'Het tandwiel aan de trappers. Hier begint de kracht van je benen.',
    'Derailleur': 'Duwt de ketting opzij naar een ander tandwiel. Dat lukt alleen als je blijft trappen.',
    'Kooi': 'Twee wieltjes met een veer. De kooi houdt de ketting strak op elk tandwiel.',
    'Trekzijde': 'De bovenste kant van de ketting. Hier zit bijna alle trekkracht.',
    'Retourzijde': 'De onderste kant gaat slap terug naar voren. De kooi vangt de speling op.',
  },
  ketting: {
    'Achtertandwiel': 'Zit vast aan de naaf. De ketting trekt aan de rand en geeft zo draaikracht aan het wiel.',
    'Voorblad': 'Trekt de ketting naar voren. Elke tand pakt één schakel.',
    'Trekzijde': 'De strakke kant. Hoe harder je trapt, hoe groter de kracht in de ketting.',
    'Retourzijde': 'De slappe kant. Hier hangt de ketting een beetje door.',
  },
  naaf: {
    'Ringwiel': 'Het buitenste tandwiel, met de tanden aan de binnenkant.',
    'Planeetdrager': 'Verbindt de planeetwielen. Hij draait langzamer dan het ringwiel.',
    'Planeetwielen': 'Rollen tussen het zonnewiel en het ringwiel.',
    'Zon staat vast': 'Het zonnewiel zit vast op de as. Daardoor moeten de planeetwielen eromheen rollen.',
    'Zon draait mee': 'In de directe stand draait alles als één blok. Er is dan geen vertraging of versnelling.',
  },
  vrijloop: {
    'Ratelring': 'Heeft schuine tanden aan de binnenkant. Deze ring zit vast aan het wiel.',
    'Vrijlooplichaam': 'Hierop zitten de tandwielen. De ketting draait dit deel rond.',
    'Geveerde pallen': 'Klemmen als je trapt. Rolt het wiel sneller, dan glijden ze over de tanden. Dat hoor je tikken.',
  },
  remmen: {
    'Velgflank': 'De zijkant van de velg. Bij regen zit hier water en remt een velgrem eerst minder.',
    'Remschijf': 'Zit aan de naaf en blijft droger dan de velg. Hij is klein en wordt dus snel heet.',
    'Remblok': 'Drukt tegen de velg of de schijf. De wrijving maakt van beweging warmte.',
    'Remkabel': 'Trekt de remarmen naar elkaar toe. De armen werken als hefboom.',
    'Vloeistofdruk': 'De druk is overal in de leiding even groot. Zo drukken beide zuigers even hard.',
  },
  'elektrische-fiets': {
    'Accu': 'Slaat elektrische energie op. De inhoud staat in wattuur (Wh).',
    'Regelaar': 'Bepaalt hoeveel stroom de motor krijgt. Boven 25 km/h stopt de hulp.',
    'Middenmotor': 'Helpt op de trapas. De hulp gaat dus ook door de ketting en de versnelling.',
    'Naafmotor': 'Zit in het wiel. De ketting wordt niet extra belast.',
    'Koppelsensor': 'Meet hoe hard je trapt. Trap je harder, dan helpt de motor meer.',
    'Rotatiesensor': 'Meet alleen of je trapt, niet hoe hard.',
  },
  dynamica: {
    'Zwaartepunt': 'Het punt waar je het gewicht mag denken. In een bocht hangt het naar binnen.',
    'Bandcontact': 'Alle krachten van de weg werken hier: omhoog en opzij.',
    'Bochtbaan': 'De fiets draait om het middelpunt. De pijl wijst daarheen.',
  },
  rijweerstand: {
    'Luchtweerstand': 'Groeit met het kwadraat van de snelheid door de lucht.',
    'Rolweerstand': 'Komt vooral doordat de band steeds indeukt. Hij verandert weinig met de snelheid.',
    'Hellingskracht': 'Het deel van het gewicht dat langs de helling werkt. Bergaf duwt deze kracht je vooruit.',
    'Fiets op de heuvel': 'Kijk hoe de drie krachten veranderen als de helling verandert.',
  },
  trapfrequentie: {
    'Trapper': 'De kracht van je voet draait de trapper rond. Boven en onder in de cirkel levert duwen bijna niets op.',
    'Voorblad': 'Meer tanden voor geeft meer meters per traprondje. Je trapt dan zwaarder en langzamer.',
    'Tandwiel achter': 'Meer tanden achter geeft minder meters per traprondje. Je trapt dan lichter en sneller.',
    'Trapfrequentie': 'Het aantal traprondjes per minuut. Veel fietsers vinden ongeveer 60 tot 100 prettig.',
    'Verzet': 'De afstand die je rijdt in één traprondje. Verzet = tanden voor ÷ tanden achter × omtrek van het wiel.',
  },
};
