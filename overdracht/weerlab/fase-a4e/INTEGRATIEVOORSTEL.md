# A4e — uitgewerkt integratievoorstel (niet geactiveerd)

**Besluit: NO-GO voor activering.** De wetenschappelijke poort is onvoldoende:
regionale voorraad-/ET-/afvoerparameters blijven ongekalibreerde onderwijskeuzes,
wintervoorbeelden sluiten niet voldoende aan bij de kaartpunten om ze stilzwijgend
als gewone regionale onderzoeksomgeving aan te bieden. Technische controles kunnen
dit inhoudelijke gebrek niet opheffen. De bestaande proefroute blijft beschikbaar.
Geen URL verwijderd, hosting gewijzigd of productiepublicatie gestart.

## Voorgestelde leerlingroute

Homepage → bestaande Weerlab-tegel → bestaande lokale bergproef, met herkenbare
link Wereld en water → wereldkaart → regio kiezen → landschap onderzoeken →
Oefenen / Vrij proberen / Uitleg. De gewone atlas blijft als aparte bronweergave
bereikbaar, naast het onderzoek. Geen verplichte nieuwe homepage of sitebrede wijziging.

De regionale ingang biedt na toekomstige vrijgave een knop “Onderzoek dit landschap”
naast “Bekijk in de atlas”. De drie bestaande werkvormen blijven herkenbaar;
deze ronde herordent hun knoppen niet. Nieuwe sessie begint rechtstreeks in Vrij
proberen vóór de eerste render; expliciete URL-keuze en hervatten gaan vóór.
Uitleg geeft processen en modelgrenzen, Oefenen de bestaande opdrachten, Vrij
proberen een eigen vraag en conclusie. Geen vierdelig dashboard of tussenscherm.

## URL- en opslagcontract voor de implementatie-PR

- `index.html` blijft de bestaande regenschaduwroute.
- `index.html?proef=landschap` blijft het lokale landschapsexperiment.
- `wereld.html` blijft de gewone atlas, met alle vijf locaties en datalagen.
- `wereld.html#regio=<id>` blijft de gewone regionale atlas-/landschapsroute,
  inclusief de Canadese maandbediening. Geen automatische doorschakeling die dit vervangt.
- Nieuwe expliciete reguliere ingang na GO: `wereld.html?onderzoek=regio#regio=<id>`.
  Deze deelt dezelfde onderzoekscomponent als `?proef=waterbalans`; geen kopie.
- `wereld.html?proef=waterbalans#regio=<id>` blijft als compatibele proef-URL werken.
  Conflicterende parameters: expliciete `proef=waterbalans` krijgt voorrang;
  onbekende parameterwaarden activeren geen onderzoek.
- Behoud `weerlab_v1` en het bestaande atlas-/regioschema. Geen sleutel hernoemen,
  geen voortgang wissen. Herstel alleen gevalideerde bekende velden; ontbrekende
  velden krijgen defaults. Model-/opdrachtwijziging mag oude beoordeling ongeldig
  maken, maar bewaart voorspelling, rekenantwoord en eigen conclusie.
- Regiowissel bewaart per-regio invoer. Werkvormwissel bewaart regio, parameters,
  grafiek, dag, dooidag, voorspellingen, hints en teksten. Verander seizoensvoorbeelden
  uitsluitend als nieuwe beginsituatie, niet als verborgen jaarovergang.
- Lokaal blokkeren/vol raken van opslag laat de sessie werken; toon geen melding
  die doet geloven dat opslaan is gelukt wanneer de browser dit weigert.

## Concreet werkpakket na inhoudelijk GO

1. In `wereld.mjs` één functie voor het herkennen van beide onderzoeksingangen;
   maak routeherkenning los van de naam “proef”, behoud bestaande compatibiliteit.
2. Voeg de expliciete onderzoekslink toe aan het bestaande regiopaneel; laat atlas-
   en maandroute intact. Geen wijziging van homepage/gedeelde bestanden nodig.
3. Initialiseer hervatte werkvorm en toestand vóór koppeling van de onderzoeks-DOM;
   geen synthetische klik en geen reset bij tabwissel.
4. Toon bovenin altijd “Berekend onderwijsmodel” en korte regionale beperking.
   Atlasgegevens houden bron, periode, schaal en eigen legenda.
5. Toets alle oude URL's, vijf regio's, beide ingangen, drie werkvormen, lege/oudere/
   beschadigde opslag, herladen en terug/vooruit. Toets tweemaal heen-en-weer zonder
   verlies van eigen tekst of DOM-landschap.
6. Herhaal Chromium/Firefox/WebKit op 390/768/1280; toetsenbord/touch, Canvas/SVG,
   grafiek-/tabelpariteit en prestatievergelijking met de laatste A4d/A4e-baseline.

## Nog te sluiten acceptatiepoorten

Zie [ACCEPTATIE](ACCEPTATIE.md) en [WETENSCHAP](WETENSCHAP.md). Leg vóór activering
vast welke 30-daagse voorbeelden plaatselijk plausibel zijn en welke bewust buiten
het klimaatbereik vallen. Onderbouw ET, sneeuw en voorraadbereiken zonder fictieve
meetwaarden, of beperk de reguliere productclaim expliciet na inhoudelijke beoordeling.
Voer de voorbereide leerlingtests echt uit; verwerk terugkerende interpretatiefouten.
Documenteer resterende WebKit-/toegankelijkheidsbeperkingen. Pas daarna een afzonderlijke
implementatie-PR openen, relevante lokale tests uitvoeren en groene vereiste CI afwachten.
Een merge is ook dan geen productiepublicatie; hosting blijft een aparte handeling.
