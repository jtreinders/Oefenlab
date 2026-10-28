# Tweede kritische beoordeling

Afzonderlijke reviewpass na de eerste implementatie, door dezelfde uitvoerende
agent. Het rekenorakel is technisch onafhankelijk van de generatorcode; de review
is niet onafhankelijk in persoon. Geen externe docent of leerling ingeschakeld.

## Gevonden en hersteld

1. Bij gemengde maten kon tier 1 een onhandige zeer kleine maat in een verre
   eenheid bevatten. De tweede maat gebruikt nu de doeleenheid; tier 1 gebruikt
   gehele veelvouden van vier en een helft. Latere tiers variëren de verhouding
   (kwart, driekwart, vijfde, drie-achtste). Geen altijd-vast-kwart-sjabloon meer.
2. Uitleg bij optellen/vergelijken noemde eerst alleen de bewerking. Nu staan
   omrekening van de eerste maat, de tweede maat en de concrete som/het verschil
   erin; hint 3 toont de ingevulde stap.
3. Willekeurige breukprijzen konden fracties van een cent opleveren. De nieuwe
   getalsets houden alle totale eurobedragen op hele centen. De suite controleert
   dit onafhankelijk voor iedere kostenopgave. Er wordt niet afgerond om een
   onhandig model te maskeren.
4. Twee variantnamen van tijdseenheden konden dezelfde route geven. Zij zijn nu
   expliciet heen- en terugrichting; bij klokvragen duur tegenover eindtijd.
5. .024 kreeg een derde zelfstandige vraag (snelheid); .025 een tariefvraag.
   Deze zijn geen nieuwe verhaalnamen maar andere onbekenden met andere inversie.
6. Sommige fietsvragen konden 60 km/uur gedurende twee uur suggereren. Snelheden
   zijn begrensd tot bruikbare fietswaarden (12–24,6 km/uur); een tweede context
   gebruikt een generiek voertuig met dezelfde getallen. Context geeft geen
   extra inhoudssleutel of bewijs.
7. Inhoudssleutels gebruikten aanvankelijk tier als onderdeel. Dat is verwijderd;
   contextnamen zijn genormaliseerd. Een ander tierlabel alleen telt niet als
   nieuwe inhoud. De contextmetamorfose is expliciet getest.
8. Eenheidsinvoer is geen vrij tekstveld met automatische omzetting. De façade
   geeft nu gerichte vaste-eenheidfeedback bij suffixen; de centrale score blijft
   ongewijzigd. De juiste suffix wordt evenmin stilzwijgend geaccepteerd.
9. Handanker ontdekte een fout in het onafhankelijke hectare-orakel: 10000 m²,
   niet 100 m². Het orakel is hersteld en het handanker blijft regressietest.
10. De eerste testaanroep met procesisolatie gaf in deze omgeving alleen een
    generieke workerfout. De suite draait net als eerdere bouwrondes met
    --test-isolation=none. Geen assertions geschrapt; twee te korte hints zijn
    inhoudelijk verduidelijkt om de bestaande hintcontrole te laten slagen.

## Resterende inhoudelijke punten

- .001: 15 objectankers; tierwissels zijn onvoldoende conceptuele progressie.
  Afleiders hebben vooral een verkeerde dimensie. **NO-GO voor integratie**
  totdat er rijkere concurrerende meetdoelen en passende maatordes zijn.
- .002: gegeven referentie en expliciete vermenigvuldigingsfactor; 10%-marge is
  een afgesproken model, geen fysiek betrouwbaarheidsinterval. Vrij schatten
  of zelf een referentie kiezen wordt niet bewezen. De hoge tiers schalen vooral
  naar kleinere breuken, niet aantoonbaar grotere moeilijkheid. **NO-GO voor
  integratie** onder het brede bankdoel zonder verrijking en kalibratie.
- .010: alleen gespecificeerde afronding en instrumentkeuze. Intervaltekens zijn
  mogelijk te moeilijk voor een deel van de doelgroep. Geen bewijs van echte
  meetbediening; geen breed meetnauwkeurigheidscertificaat.
- .004/.005/.007: echte overlap met bestaande Meetlab-omrekeningen. Er is geen
  gezamenlijke voortgangsbank. Doelplaatsing en eventuele verwijzing moeten bij
  integratie expliciet worden beoordeeld, niet als volledig nieuwe site-inhoud
  worden gepresenteerd.
- Andere GO's gelden voor technische/inhoudelijke review van een afgebakend
  concept. Tiers, taal en G2-eisen zijn voorlopig. Geen algemene didactische
  validatie uit een groen rekenorakel afleiden.
- .025 dekt prijzen per maat, geen verbruik per 100 km en geen aanbiedingen.
  Die ongedekte taakstructuren mogen niet als voltooid worden aangevinkt.

Zie testverslag.md voor de opnieuw uitgevoerde definitieve matrix. Er zijn geen
bestaande tests verzwakt en geen bestanden onder site/ gewijzigd.
