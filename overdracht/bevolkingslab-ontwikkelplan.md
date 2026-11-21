# Bevolkingslab — ontwikkelplan

Bevolkingslab is een zelfstandig Aardrijkskundelab voor vmbo-TL en havo/vwo, in de catalogus opgenomen bij onder- én bovenbouw als Proefversie. Leerlingen lezen een bevolkingspiramide, voorspellen het effect van een verandering en toetsen hun voorspelling met een model. De eerste versie werkt met fictieve scenario’s. Zie de implementatiegegevens hieronder en het [controlerapport](bevolkingslab-controle.md). [Ideeënregister](https://github.com/jtreinders/Oefenlab/pull/590)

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
- Selecteer een groep met muis, aanraken of toetsenbord. Toon de waarde en de ontwikkeling van hetzelfde geboortecohort in de tijd. De getoonde groep schuift mee met de leeftijd. Toon instroom, uitstroom en overleving apart waar het model die uitsplitsing levert.
- Bied een jaarkeuze, vorige en volgende stap, afspelen, pauzeren en terug naar het basisjaar. Verken maximaal 30 modeljaren in gelijke stappen van één jaar. Een tijdgrafiek toont het totaal, natuurlijke groei en migratiesaldo. Verminderde beweging behoudt alle handmatige bediening.
- Begin met een stabiele voorbeeldbevolking en vijf varianten. Een geboortedaling versmalt eerst de basis. Een lagere sterfte bij ouderen vergroot oudere cohorten. Immigratie van jongvolwassenen verandert eerst hun leeftijdsvakken. Test iedere variant met een vaste beginsituatie en leg de bijbehorende aannames naast de bediening. In havo/vwo kan de leerling daarnaast twee factoren combineren en de invloed van emigratie apart onderzoeken.
- Gebruik bij vergelijking hetzelfde startjaar, dezelfde horizon en gelijke grafiekschalen. Laat zien dat een stijgend aandeel ouderen zowel door een groter aantal ouderen als door een kleiner aantal jongeren kan ontstaan.

## Jaarmodel

De rekenkern bewaart aantallen per eenjarige leeftijd en categorie. De grafiek groepeert die leeftijden voor de leesbaarheid. De oudste leeftijdscategorie blijft open, zodat ook overlevenden uit die groep meetellen.

1. Bereken geboorten met leeftijdsgebonden vruchtbaarheid en de daarvoor relevante cohorten aan het begin van het modeljaar. Verdeel de geboorten volgens de gedocumenteerde geslachtsverhouding.
2. Bereken sterfte per begincohort. Trek daarna emigratie af volgens het scenario, begrensd op het aantal overlevenden in dat cohort.
3. Laat de overblijvende inwoners één jaar ouder worden. Voeg geboorten toe aan leeftijd 0 en plaats immigranten in de voor dat jaar ingestelde eindleeftijden. Volg deze vaste volgorde ook in de uitleg. De eerste versie boekt geboorte en immigratie aan het eind van het jaar.
4. Geef aantallen per cohort en de geboekte stromen terug. Controleer elk jaar de balans `eindstand = beginstand + geboorten − sterfte + immigratie − emigratie`. Rond aantallen op een reproduceerbare manier af. Gebruik vaste beslisregels bij gelijke afrondingsresten en laat de getoonde totalen aansluiten op de afgeronde cohortgegevens.

De modelstap gebruikt vaste invoer en is reproduceerbaar. Contact met de werkelijkheid loopt via gemeten gegevens en expliciete aannames. Voorbeelden tonen de invloed van een verandering over de gekozen horizon, met grenzen aan wat de simulatie over toekomstige bevolkingen kan zeggen.

## Fictieve en gemeten gegevens

De werkstand voor gemeten gegevens is een mogelijke vervolguitbreiding. [CBS-voorstel](https://github.com/jtreinders/Oefenlab/issues/610)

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
| Browser en toegankelijkheid | Chromium en WebKit op 390, 768, 1024, 1280 en 1920 px. Schaal en labels blijven leesbaar. Selecties werken met toetsenbord en touch, focus blijft zichtbaar, de tabel geeft dezelfde waarden als SVG en verminderde beweging werkt. Controleer alle drie werkvormen met axe en handmatig met het toetsenbord. |
| Integratie en snelheid | Dertig jaren en twee scenario’s blijven bedienbaar tijdens afspelen. Meet frameonderbrekingen bij de grootste ondersteunde dataset. Controleer ook console, lokale bronverzoeken, teruglink, opgeslagen voorkeuren, kaart en publicatiebestanden. |

## Ontwikkelfasen

1. **Model en didactische voorbeelden.** Leg de definities en rekenvolgorde vast. Lever vaste voorbeeldpopulaties en onafhankelijke modeltests op. Controleer de vier stromen en de jaarbalans met voorbeelden voor beide niveaus.
2. **Fictieve proef.** Bouw de piramide, jaarkeuze, scenariovergelijking en jaarbalans. Maak één complete lesroute van voorspelling naar verklaring en toets die met toetsenbord, telefoonformaat en digibordformaat.
3. **Oefenen en uitleg.** Werk beide niveaus uit met antwoordfeedback, hulp en gekoppelde visualisaties. Voeg model- en browserregressies per leerdoel toe.
4. **Gemeten gegevens.** Selecteer een gecontroleerde CBS-momentopname, verantwoord de import en test de scheiding tussen bronreeksen en scenario’s. Voer een inhoudelijke controle uit op definities, broncategorieën en interpretatie.
5. **Integratie en overdracht.** Rond catalogus, toegankelijkheid, testverslag en documentatie af. Verifieer de publicatie-output. Leg praktijkbevindingen na beschikbaarstelling van de proefversie vast in GitHub Issues.

## Uitwerking Proefversie

### Aannames en vergelijkingen

Peildatum is 1 januari. De periode begint in 2025 en omvat 30 jaarlijkse stappen tot 2055. Het model bewaart twee reeksen van 101 gehele aantallen. Leeftijd 100 is de open klasse 100+. De grafieken tellen eenjaarsleeftijden op tot vijfjaarsgroepen en tot de hoofdgroepen 0–19, 20–64 en 65+. De groep 20–64 beschrijft een leeftijdsbereik. Arbeidsdeelname wordt niet gemodelleerd.

- **Geboorte.** Voor leeftijd `a = 15…49` is het gewicht `w[a]` evenredig aan `exp(−0,5 × ((a − 30)/6)²)`. De som van de gewichten is één. Bij gemiddeld kindertal `f` is het aantal geboorten de afgeronde som van `N[a,v] × f × w[a]` op basis van de vrouwelijke beginbevolking. Op andere leeftijden is het gewicht nul. Van de geboorten wordt afgerond 51,2% als jongen geboekt, de rest als meisje. Bij een basisinstelling van 2,1 kinderen per vrouw zijn er in Linderdam ongeveer 1.200 geboorten in het eerste jaar. Een jaarlijks geboortecijfer zou dit jaartotaal per 1.000 inwoners uitdrukken.
- **Sterfte.** Voor leeftijd nul is de basiskans 0,004. Voor de overige leeftijden is ze `0,00012 + 0,00045 × exp(−0,5 × ((a − 24)/7)²) + c[s] × exp(a'/11)` met `c[man] = 0,000029` en `c[vrouw] = 0,000018`. Hier is `a' = a` tot en met 99 en `a' = 104` als effectieve leeftijd voor de open groep. De leerling vermenigvuldigt de basiskansen met 0–3. De uitkomst wordt afgekapt op kans één. Het model geeft de sterftekansen weer en berekent geen levensverwachting.
- **Migratie.** Voor instroom ligt de hoofdpiek op 27 jaar met spreiding 8, voor uitstroom op 32 jaar met spreiding 9. Beide profielen tellen bij de hoofdpiek twee kleinere termen op met gewichten 0,18 rond 8 jaar (spreiding 5) en 0,09 rond 55 jaar (spreiding 12). Elke term gebruikt dezelfde Gaussvorm als het vruchtbaarheidsprofiel. De genormaliseerde instroom wordt voor 52% aan mannen toegekend en de geplande uitstroom voor 51%. De gekozen aantallen zijn aantallen per jaar. Emigratie wordt na sterfte per leeftijd en geslacht begrensd op de dan aanwezige inwoners. Een onvervulde uitstroom wordt niet herverdeeld naar andere cohorten.
- **Veroudering en balans.** Bij een jaarstap berekent het model geboorte uit de beginstand, trekt sterfte en daarna vertrek af van de begincohorten, en schuift de overlevenden naar leeftijd `min(a + 1, 100)`. Geboorten komen aan het einde op leeftijd nul binnen. Immigranten verschijnen op hun ingestelde eindleeftijden en vallen pas in de volgende jaarstap onder geboorten, sterfte en vertrek. De eindstand moet exact gelijk zijn aan beginstand plus geboorte min sterfte plus immigratie min emigratie. De rekenkern stopt bij een afwijking.
- **Afronding.** Sterfte en de twee migratiestromen worden afgerond via grootste resten. Eerst worden alle cohorten naar beneden afgerond, daarna krijgen de grootste resten één persoon totdat het gehele stroomtotaal is bereikt. Bij gelijke resten gaat de vaste volgorde leeftijd binnen geslacht voor. Bij cohortmarkering rekent het model sterfte en vertrek naar rato toe aan de geselecteerde inwoners per leeftijd en geslacht. Ook deze aantallen worden geheel geboekt.

### Scenario’s en interpretatie

Elk scenario start met 100.000 inwoners. De evenwichtige vorm volgt de overleving bij de basissterfte. De jonge vorm geeft jongere leeftijden meer gewicht. De oudere vorm geeft de leeftijden rond 59 jaar meer gewicht. Alle drie zijn synthetisch.

| Scenario | Plaats | Beginvorm | Kindertal | Sterftefactor | Immigratie | Geplande emigratie | Inwoners in 2055 | 65+ in 2055 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Stabiele bevolking | Linderdam | Evenwichtig | 2,1 | 1 | 500 | 500 | 102.170 | 23,6% |
| Vergrijzing | Elzenwaard | Ouder | 1,4 | 0,7 | 500 | 500 | 84.715 | 40,2% |
| Snelle bevolkingsgroei | Zilverbeek | Jong | 3,8 | 1 | 500 | 500 | 179.593 | 11,1% |
| Bevolkingskrimp | Veenrade | Ouder | 0,9 | 1 | 100 | 500 | 58.985 | 47,7% |
| Immigratie | Merenburg | Evenwichtig | 2,1 | 1 | 3.500 | 500 | 222.569 | 13,5% |
| Emigratie | Berkenkust | Evenwichtig | 2,1 | 1 | 500 | 3.500 | 19.469 | 73,1% |

Bij een scenariovergelijking levert scenario A de beginbevolking voor beide reeksen. Vergelijk één factor met de opties zonder migratiestroom, lager kindertal en lagere sterftekansen, of gebruik de instellingenset van een ander scenario. De piramide gebruikt één symmetrische schaal, vastgezet op de hoogste balk in beide reeksen over de hele horizon. De stippellijn toont de tweede simulatie in hetzelfde jaar. De totale tijdgrafiek en de vergelijkingstabel tonen beide scenario’s. Bij een vergelijking met een gekozen jaar gebruikt de piramide eerder of later uit dezelfde reeks als referentie. Percentages in de piramide gebruiken de totale bevolking van de bijbehorende peildatum.

### Beeld, bediening en oefening

- Met de gedeelde animatieklok gaat de tijd steeds één modeljaar vooruit. De SVG-balken veranderen in 320 ms. De geaccentueerde jaartelling, leeftijdstabel en tijdgrafieken lezen dezelfde jaarstaat. Bij een sprong via de schuifregelaar blijft het nieuwe jaar zichtbaar. Met `prefers-reduced-motion` toont de piramide de jaarstaat direct. De leerling kan de tijd nog steeds afspelen, pauzeren of handmatig doorlopen.
- Selecteer een leeftijd met muis, tik of de keuzelijst en volg desgewenst de inwoners die op die peildatum in het vak zitten. Een cohort loopt tussen vijfjaarsgrenzen door in twee balken. Nieuwe inwoners tellen mee in de bevolkingsbalk maar worden niet gemarkeerd als lid van de eerder geselecteerde groep.
- Oefenen bevat acht onderwerpen met vijf generatoren per onderwerp. Een ronde bevat elk van de vijf typen twee keer. Vmbo-TL oefent met kleinere stromen en eenvoudige vergelijkingen. Havo/vwo oefent daarnaast met procentuele veranderingen, verhoudingen en modelgrenzen. Een fout telt mee voor het oordeel, terwijl een leerling hetzelfde antwoord kan verbeteren. Acht juiste eerste antwoorden uit tien geven beheersing. De app bewaart de beste score en beheersing lokaal per niveau en onderwerp.
- Oefenvragen over voorspellingen tonen de uitkomst pas na het juiste antwoord. De acht uitlegvoorbeelden spelen een gekozen modelreeks af. Sommige voorbeelden tonen een tweede berekening waarbij slechts één instelling wijzigt.

### Modelgrenzen en herhaling van controles

Geboorte, sterfte en migratie zijn per scenario over de tijd constant ingesteld. De synthetische geboorte- en migratieprofielen zijn illustratief. Werk, beleid, economische schokken, geslachtscategorieën buiten de twee gebruikte reeksen en verandering van kansen binnen een modeljaar vallen buiten het model. De jongvolwassen instroom voorkomt vergrijzing dus niet vanzelf. De klasse 100+ levert alleen een totaal boven de grens. De Proefversie is bedoeld voor vergelijking van aannames en gebruikt geen gemeten bevolking.

```sh
node --test bronnen/bevolkingslab/tests/*.test.mjs
python3 tools/controleer.py
python3 -m http.server 8768 --bind 127.0.0.1 --directory site
```

Installeer Playwright en axe in een tijdelijke map voor de browsertests. Deze pakketten zijn alleen voor de tests nodig. Voer met bovenstaande server actief in een tweede terminal uit:

```sh
testdir="$(mktemp -d)"
npm install --prefix "$testdir" playwright @axe-core/playwright
"$testdir/node_modules/.bin/playwright" install chromium webkit
NODE_PATH="$testdir/node_modules" node bronnen/bevolkingslab/tests/browser.cjs
```

Kies eventueel `BROWSER=chromium` of `BROWSER=webkit`, `CHROMIUM_PATH` voor een lokale Chromium en `BEVOLKINGSLAB_SCREENSHOTS` als uitvoermap voor screenshots.
