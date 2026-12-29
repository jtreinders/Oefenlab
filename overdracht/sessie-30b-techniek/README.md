# 30B · Procesindustrie en procesveiligheid

Basis 3c45d35bd. Vergelijking met sessie 22 en de actuele labbestanden. Geen integratie van de parallelle PR’s. P, G en I verwijzen binnen site/techniek naar respectievelijk procesindustrielab, gebouwinstallatielab en installatietechnieklab. Open bovenaan de uitklapbare proef. Druk, warmte, rook en regen hebben elk zes zelfcontrolevragen. De route site/scheikunde/industriele-chemie blijft ongewijzigd.

| ID | Voor → na | Vindplaats, werking en grens |
|---|---|---|
| T-148 | bestaand → uitgebreid | P destillatiebeeld.js. Damp door gedeelde perforaties, vloeistof om en over schotels, bovenste toevoer afhankelijk van reflux. Snelheden illustratief. |
| T-149 | bestaand → behouden | P indampbeeld.js, gescheiden hulpstromen en faseovergang. Geen nieuwe condensormeting. |
| T-150 | bestaand → behouden | P fabriek, pompwerkpunt. Pompdoorsnede buiten scope van deze wijziging. |
| T-151 | elders → gelijk | Pompenlab blijft apart, geen cavitatiemodel toegevoegd. |
| T-152 | bestaand → behouden | P mengreactor, ideale menging. |
| T-153 | bestaand → behouden | P filtratie, koekopbouw. Geen nieuwe filterdoorsnede. |
| T-154 | bestaand → behouden | P centrifuge, afvangmodel. Geen individuele korrelbanen berekend. |
| T-155 | deels → uitgebreid | I warmteplan.js. Temperatuurprofielen en hulpwarmte voor twee stromen. |
| T-156 | bestaand → behouden | P fabriek, FT. Geen instrumentkalibratie. |
| T-157 | bestaand → behouden | P fabriek, LT en LIC. Geen nieuwe regeling. |
| T-158 | deels → uitgebreid | P veiligheid.js. Proportionele drukregeling, vaste buitendruk. |
| T-159 | bestaand → uitgebreid | P veiligheid.js. Meetafwijking en geblokkeerde afvoer. |
| T-160 | bestaand → uitgebreid | P veiligheid.js. Aanklikbare PT en PC, signaal en gas apart. Vereenvoudigde symbolen. |
| T-161 | bestaand → behouden | P fabriek. Nieuw drukvat heeft vast ingestelde versterking. |
| T-229 | bestaand → uitgebreid | P veiligheid.js. Drukcurve met stappen, geen continue tijd. |
| T-230 | deels → uitgebreid | P veiligheid.js. Werkend leidingschema, geen vrije montage. |
| T-231 | deels → uitgebreid | P veiligheid.js. Veer, klepschijf en afvoer reageren op vorige druk. Geen dimensionering. |
| T-232 | ontbrak → deels | P veiligheid.js. Geen en minder, oorzaak en gevolg, onafhankelijke beveiliging. Geen volledige HAZOP-studie. |
| T-233 | deels → uitgebreid | P model.js, batchreactor. Capaciteit en resttijd in acht uur zonder omstellen. |
| T-234 | deels → uitgebreid | I warmteplan.js. Pinch voor één paar, NTU en exergieverlies. Geen samengesteld netwerk. |
| T-235 | bestaand → uitgebreid | P voorraad en I warmtebalans. Geen thermische koppeling tussen proeven. |
| T-243–246 | buiten opdracht → gelijk | Grondmechanica, dijk en draagconstructies vallen buiten de drie installatielabs. |
| T-247 | bestaand → behouden | G wandvochtmodel.js, damptransport. |
| T-248 | bestaand → behouden | G wandvocht en I isolatie, dauwpunt en koudebrug. |
| T-249 | bestaand → behouden | G ventilatie en CO₂. Geen koppeling met rook. |
| T-250 | ontbrak → deels | G verspreiding.js. Rookbron en uitwisseling via deur, geen vlamuitbreiding of evacuatieadvies. |
| T-251–252 | buiten opdracht → gelijk | Verkeer. |
| T-253 | deels → uitgebreid | G verspreiding.js. Begrensd riool en overloop per minuut, geen leidingnet. |
| T-254 | deels → uitgebreid | G verspreiding.js. Buffer en constante infiltratie, geen bodemverzadiging. |

## Vakbasis en tests

- T-148–154 en T-233 volgen de bestaande procesmodellen en de bronnen in overdracht/procesindustrielab. Voor de kolom is het [Waterloo-schema](https://chemengvirtual.uwaterloo.ca/distillation-lab/media/documents/image-descriptions.html) de bestaande referentie.
- T-155, 234 en 235 volgen de energiebalans en de ε-NTU-methode voor gelijke capaciteitsstromen (Incropera e.a., Fundamentals of Heat and Mass Transfer, Heat Exchangers). Exergievernietiging volgens Gouy-Stodola. Bestaande kruis- en mantelmodellen in I wisselaar-kernen.js blijven apart.
- T-156–161 en 229–232 volgen de bestaande fabriek en de gidswoordbenadering uit IEC 61882. Alle drukgetallen en klepwetten zijn fictieve leskeuzes.
- T-247–250 en 253–254 volgen de bestaande gebouwdocumentatie en behoud van hoeveelheid per controlevolume. De percentages en capaciteiten zijn rekenvoorbeelden zonder empirische kalibratie.

Vanuit de repository met Node 24 en Playwright Chromium

~~~sh
node --test bronnen/{procesindustrie,gebouwinstallatie,installatietechniek}lab/tests/model.test.mjs bronnen/{gebouwinstallatie,installatietechniek}lab/*.test.mjs overdracht/sessie-30b-techniek/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 8000 -d site
# In een tweede terminal
python3 overdracht/sessie-30b-techniek/browser.py
~~~

59 tests geslaagd, inclusief de eerste ontlasting in stap zes, menging in minuut twee en overloop in minuut 21. Alle discrete instelcombinaties zijn in de modeltests doorlopen. Basiscontrole van 599 HTML-bestanden zonder fouten, waarschuwing Topografie.

## Aanvullende acceptatie op de drie nieuwe proeven

Chromium via de drie labingangen op 390 en 1280 px, alle zes combinaties geslaagd. Controle van hulp, bediening, vragen, uitersten van schuiven, animatietijd, stilstand bij pauze en dichtklappen en paginabreedte. De niveauregel van Procestechniek gebruikt gedeeld/niveau.js. Alleen de vragen verschillen in de twee woninglabs, dus daar staat Moeilijkheid bij Oefenen.

- P · T-158, 159, 160, 229–232. Speel tijdstappen beweegt de kleppen, veer en drukgrafiek. Test zonder afvoer op stap vijf en zes, klepdetail, meetfout en stilstand bij tijd nul. De kleine stromen herhalen de laatste stap. De stippellijn is een signaal.
- G · T-250, 253, 254. Speel minuten toont de rookbron, de uitwisseling door de open deur en het stijgen van de vlotter. Deur, verdeler en vlotter hebben eigen uitleg per minuut. Tests voor beide deurstanden, droogte, alleen riool, buffer en overloop. De routes gebruiken dezelfde paden voor buis en beweging.
- I · T-155, 234, 235. De kanaaldoorsnede scheidt media en energie. Wanddetail toont beide eindverschillen. Bij NTU nul blijven twee stromen bewegen en verdwijnen de warmtepijlen. De proef is stationair en heeft geen mechanisch bewegende wand.

De bestaande test in bronnen/procesindustrielab/tests/browser.py probeert op regel 121 een vervallen select te openen. In een tijdelijke kopie is uitsluitend die regel vervangen door `page.get_by_role("button", name="hbo/wo", exact=True).click()`. Daarmee slaagden 13 modules × 3 werkvormen op 1280, 390 en 320 px, inclusief tijdlijn, meetboek en opslag. Neem die selector in sessie 31 over in de brontest buiten de toegewezen mappen. De onaangepaste test faalt op deze selector. Geen fysieke telefoon of WebKit getest.

## Concrete vervolgstappen voor grotere uitbreidingen

- T-148, 149 · controleer in de bestaande kolom alle schotelaantallen en de aansluiting op de condensor beeld voor beeld bij reflux nul en maximum.
- T-150, 151, 153 · vergelijk pomp-, cavitatie- en filterdetails met de afzonderlijke apparaatmodellen voordat nieuwe doorsneden worden gekoppeld.
- T-158, 230 · voeg een opdracht toe waarin leerlingen de meetsignaallijn zelf verbinden en een foutieve verbinding herkennen.
- T-231, 232 · breid de twee virtuele afwijkingen uit met een invulbare tabel voor oorzaak, gevolg en onafhankelijke beveiliging.
- T-233 · laat leerlingen twee verschillende batchduren inclusief omsteltijd plannen en toets overlap.
- T-234, 235 · toets een extra stroompaar met ongelijke capaciteitsstromen en controleer de samengestelde temperatuurcurve.
- T-250 · modelleer warmteoverdracht tussen compartimenten afzonderlijk van rooktransport en toets de energiebalans. Geen voorspelling van vluchttijden.
- T-253, 254 · voeg een bui met droog vervolg toe en toets de leegloop tegen de opgeslagen hoeveelheid.
- Centrale registratie en logboek blijven voor sessie 31. Geen aanspraak op volledige dekking van deze T-ID’s.
