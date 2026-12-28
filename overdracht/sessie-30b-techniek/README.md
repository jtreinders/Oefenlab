# 30B · Procesindustrie en procesveiligheid

Basis 3c45d35bd. Vergelijking met sessie 22 en de actuele labbestanden. Geen integratie van de parallelle PR’s. P, G en I verwijzen binnen site/techniek naar respectievelijk procesindustrielab, gebouwinstallatielab en installatietechnieklab. Open bovenaan de uitklapbare proef. De aanvullende proeven hebben elk zes zelfcontrolevragen. De route site/scheikunde/industriele-chemie blijft ongewijzigd.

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

59 geslaagd. Alle discrete schuifcombinaties van de drie nieuwe modellen doorlopen. Basiscontrole zonder fouten, waarschuwing Topografie. Chromium op 360 en 1280 px via drie indexpagina’s, uiterste standen, keuzelijsten, klepdetail, pauze en antwoorden. Ook kolom visueel bekeken en batchgegevens geopend. Geen afzonderlijke browseracceptatie van alle ongewijzigde modules, geen WebKit of fysiek toestel.

Open voor verdere acceptatie zijn de volledige controle van alle bestaande leidingroutes en compressor, automatische niveaukoppeling en hulpintegratie van de uitklapproeven, bewegende gebouwdoorsneden en verdere differentiatie. Gebouw en warmteprofielen reageren op schuiven. De drukanimatie herhaalt één stap. Geen nieuw onderwerp volledig afgetekend. Centrale registratie en logboek bij de integratie in sessie 31.
