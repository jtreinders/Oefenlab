# Bevolkingslab — ontwikkelplan

Bevolkingslab wordt een zelfstandig Aardrijkskundelab voor vmbo-TL en havo/vwo. Leerlingen lezen een bevolkingspiramide, voorspellen het effect van een verandering en toetsen hun voorspelling met een model. Dit plan werkt het idee Bevolkingslab uit de [actualisatie van het ideeënregister](https://github.com/jtreinders/Oefenlab/pull/590) uit. De eerste versie kan volledig met fictieve scenario’s worden ontwikkeld en getest.

## Leerdoelen en werkvormen

| Doel | Vmbo-TL | Havo/vwo |
| --- | --- | --- |
| Een bevolkingspiramide lezen | Aantallen en leeftijdsgroepen aflezen. Uitleggen wat een brede of smalle basis laat zien. | Aantallen en percentages vergelijken met dezelfde schaal en noemer. Leeftijdsopbouw en aandeel 65-plussers interpreteren. |
| Bevolkingsverandering verklaren | Met geboorte, sterfte, immigratie en emigratie uitrekenen hoeveel de bevolking groeit of krimpt. | Natuurlijke groei en migratiesaldo apart berekenen. Aangeven welke verandering de omvang en welke de leeftijdsopbouw beïnvloedt. |
| Een cohort volgen | Aanwijzen waar dezelfde groep vijf of tien jaar later zichtbaar is. | Verklaren hoe ouder worden, sterfte en migratie de grootte van hetzelfde cohort door de tijd veranderen. |
| Een scenario beoordelen | Eén instelling aanpassen, eerst voorspellen en vervolgens vergelijken met het basisscenario. | Twee scenario’s met dezelfde uitgangssituatie vergelijken en een conclusie onderbouwen met jaarcijfers, modelaannames en onzekerheden. |

- **Vrij proberen** opent standaard. Kies een beginsituatie, wijzig een factor en vergelijk de uitkomst met een ongewijzigd basisscenario. Laat de leerling de vier stromen en hun bijdrage aan de jaarverandering terugvinden.
- **Oefenen** bouwt op van aflezen naar verklaren. Vmbo-TL krijgt kleine aantallen, een ingevuld voorbeeld en stapsgewijze hints. Havo/vwo vergelijkt scenario’s, rekent met procenten en legt uit waarom een uitkomst bij bepaalde aannames geldt. Feedback verwijst naar de relevante leeftijdsgroep, teller of grafiek.
- **Uitleg** koppelt korte voorbeelden aan de piramide en de tijdgrafiek. Behandel achtereenvolgens leeftijdsopbouw, de vier bevolkingsstromen, veroudering van een cohort, scenariovergelijking en het verschil tussen waarneming en modeluitkomst.

## Interactie en scenario’s

- Toon horizontale balken per vijfjaarsgroep met een open oudste groep. Beide zijden gebruiken dezelfde schaal. Vermeld jaartal, eenheid, categorie en peildatum. Percentages gebruiken de totale bevolking van dat jaar als noemer. Toon aantallen en percentages ook in een tabel.
- Selecteer een groep met muis, aanraken of toetsenbord. Toon de waarde en de ontwikkeling van dezelfde geboortecohort in de tijd. De getoonde groep schuift mee met de leeftijd. Toon instroom, uitstroom en overleving apart waar het model die uitsplitsing levert.
- Bied een jaarkeuze, vorige en volgende stap, afspelen, pauzeren en terug naar het basisjaar. Verken maximaal 30 modeljaren in gelijke stappen van één jaar. Een tijdgrafiek toont het totaal, natuurlijke groei en migratiesaldo. Verminderde beweging behoudt alle handmatige bediening.
- Begin met een stabiele voorbeeldbevolking en drie varianten. Een geboortedaling versmalt eerst de basis. Een lagere sterfte bij ouderen vergroot oudere cohorten. Immigratie van jongvolwassenen verandert eerst hun leeftijdsvakken. Test iedere variant met een vaste beginsituatie en leg de bijbehorende aannames naast de bediening. In havo/vwo kan de leerling daarnaast twee factoren combineren en de invloed van emigratie apart onderzoeken.
- Gebruik bij vergelijking hetzelfde startjaar, dezelfde horizon en gelijke grafiekschalen. Laat zien dat een stijgend aandeel ouderen zowel door een groter aantal ouderen als door een kleiner aantal jongeren kan ontstaan.

## Jaarmodel

De rekenkern bewaart aantallen per eenjarige leeftijd en categorie. De grafiek groepeert die leeftijden voor de leesbaarheid. De oudste leeftijdscategorie blijft open, zodat ook overlevenden uit die groep meetellen.

1. Bereken geboorten met leeftijdsgebonden vruchtbaarheid en de daarvoor relevante cohorten aan het begin van het modeljaar. Verdeel de geboorten over de categorieën volgens de expliciete scenario-invoer.
2. Bereken sterfte per begincohort. Trek daarna emigratie af volgens het scenario, begrensd op het aantal overlevenden in dat cohort.
3. Laat de overblijvende inwoners één jaar ouder worden. Voeg geboorten toe aan leeftijd 0 en plaats immigranten in de voor dat jaar ingestelde eindleeftijden. Volg deze vaste volgorde ook in de uitleg. De eerste versie boekt geboorte en immigratie aan het eind van het jaar.
4. Geef aantallen per cohort en de geboekte stromen terug. Controleer elk jaar de balans `eindstand = beginstand + geboorten − sterfte + immigratie − emigratie`. Rond aantallen op een reproduceerbare manier af. Gebruik vaste beslisregels bij gelijke afrondingsresten en reconcileer de afgeronde cohortgegevens met de getoonde totalen.

De modelstap gebruikt vaste invoer en is reproduceerbaar. Contact met de werkelijkheid loopt via gemeten gegevens en expliciete aannames. Voorbeelden tonen de invloed van een verandering over de gekozen horizon, met grenzen aan wat de simulatie over toekomstige bevolkingen kan zeggen.

## Fictieve en gemeten gegevens

- Label alle synthetische beginsituaties en modeluitkomsten zichtbaar als **Fictief scenario**. Gebruik verzonnen plaatsnamen. Toon de ingestelde leeftijdsprofielen van sterfte, geboorte en migratie bij de scenario-informatie.
- Voeg gemeten gegevens als afzonderlijke werkstand **Gemeten bevolking** toe. Begin met een lokale, gedateerde momentopname uit CBS StatLine die aantallen naar leeftijd en categorie bevat. Leg bij import tabel-ID, selectie, geografie, peildatum, ophaaldatum, categorieën, gebruiksvoorwaarden en eventuele revisies vast. Hergebruik broncategorieën en laat onbekende waarden herkenbaar staan.
- Toon bij meerdere echte peildata de waargenomen standen. Bereken geboorten, sterfte of migratie alleen als de betreffende stromen met een passende definitie en periode uit de bron komen. Houd onverenigbare of ontbrekende cijfers zichtbaar. Rapporteer eventuele afrondingsverschillen en suppressies.
- Als een leerling van een gemeten basisjaar naar een scenario overstapt, label de latere jaren als **Modelscenario op basis van [peildatum]**. Gebruik een aparte reeks en legenda. Groepeer gegevens op de fijnste leeftijdsindeling die de bron daadwerkelijk levert. Laat modelleren vanuit een gemeten momentopname pas toe wanneer de gegevens de vereiste eenjaarscohorten en categorieën ondersteunen.

## Technische opzet

- Gebruik statische HTML, CSS en JavaScript onder een eigen map in `site/aardrijkskunde/`. Volg `LABSTIJL.md`, gebruik de gedeelde Oefenlab-stijl en voeg de bestaande terugnavigatie toe. Gebruik een SVG-piramide met tekstlabels, native invoervelden en een toegankelijke gegevenstabel. Dezelfde gegevens sturen piramide, tabel, tijdgrafiek en oefenfeedback.
- Houd de modelkern vrij van DOM en opslag. Laat één functie een jaarstaat, stromen en gecontroleerde scenario-instellingen omzetten naar de volgende jaarstaat. Bewaar resultaten per jaar, zodat vooruit en terug dezelfde cijfers oplevert. Bereken identieke invoer eenmaal en vernieuw de reeks wanneer invoer verandert.
- Scheid scenario’s, gegevensimport, bediening en oefenopgaven. Valideer bronbestanden bij import en laad een kleine momentopname vanaf dezelfde site. Publicatie vraagt geen live API, accounts of installatie. Stel optioneel onthouden voorkeuren per lab lokaal in en zorg dat de werking intact blijft als opslag geblokkeerd is.
- Registreer het lab pas na integratie als Aardrijkskunde-onderdeel, met vastgestelde niveaus en bouw, een eigen kaartbeeld en het label Proefversie. Gebruik de bestaande handmatige publicatieroute.

## Acceptatiecriteria

| Controle | Te verifiëren resultaat |
| --- | --- |
| Model en grenswaarden | Exacte uitkomsten voor een kleine handmatig berekende bevolking. Jaarbalans klopt voor ieder jaar en scenario. Geen negatieve, verdwenen of dubbel geboekte inwoners. Dek nulbevolking, nulstromen, volledige sterfte, begrensde emigratie, afronding en de open oudste groep af. |
| Leeftijd en scenario’s | Een cohort schuift jaarlijks één jaar door. Door geboortedaling verandert eerst de basis. Referentie- en testscenario delen precies dezelfde beginsituatie. Pauze, hervatten, terugstappen en reset geven de verwachte jaren en aantallen. |
| Gegevens en didactiek | Bronwaarden zijn te herleiden tot peildatum en officiële bron. Gemeten en fictieve jaren zijn herkenbaar in grafiek, tabel en opdrachten. Ieder leerdoel heeft een oefenvraag, eigen antwoordcontrole en inhoudelijke feedback op beide niveaus. |
| Browser en toegankelijkheid | Chromium en WebKit op 390, 768, 1024, 1280 en 1920 px. Schaal en labels blijven leesbaar. Selecties werken met toetsenbord en touch, focus blijft zichtbaar, de tabel geeft dezelfde waarden als SVG en verminderde beweging werkt. Axe en een handmatige toetsenbordcontrole slaan alle drie werkvormen aan. |
| Integratie en snelheid | Dertig jaren en twee scenario’s blijven bedienbaar tijdens afspelen. Meet frameonderbrekingen bij de grootste ondersteunde dataset. Controleer ook console, lokale bronverzoeken, teruglink, opgeslagen voorkeuren, kaart en publicatiebestanden. |

## Ontwikkelfasen

1. **Model en didactische voorbeelden.** Leg de definities en rekenvolgorde vast. Lever vaste voorbeeldpopulaties en onafhankelijke modeltests op. Controleer de vier stromen en de jaarbalans met voorbeelden voor beide niveaus.
2. **Fictieve proef.** Bouw de piramide, jaarkeuze, scenariovergelijking en jaarbalans. Maak één complete lesroute van voorspelling naar verklaring en toets die met toetsenbord, telefoonformaat en digibordformaat.
3. **Oefenen en uitleg.** Werk beide niveaus uit met antwoordfeedback, hulp en gekoppelde visualisaties. Voeg model- en browserregressies per leerdoel toe.
4. **Gemeten gegevens.** Selecteer een gecontroleerde CBS-momentopname, verantwoord de import en test de scheiding tussen bronreeksen en scenario’s. Voer een inhoudelijke controle uit op definities, broncategorieën en interpretatie.
5. **Integratie en overdracht.** Rond catalogus, toegankelijkheid, testverslag en documentatie af. Verifieer de publicatie-output. Leg praktijkbevindingen na beschikbaarstelling van de proefversie vast in GitHub Issues.
