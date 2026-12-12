# Procesindustrielab · sessie 15

Cluster N van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290). Open het [Procesindustrielab](../../site/techniek/procesindustrielab/index.html). De standaardwerkvorm is **Vrij proberen** met de destillatiekolom. Deeplinks hebben de vorm `#module/vrij`, `#module/uitleg` of `#module/oefenen`.

## Leerlingroutes

| Module | Proef en verdieping |
| --- | --- |
| [Destillatiekolom](../../site/techniek/procesindustrielab/index.html#destillatie/vrij) | Stel schotels, reflux, voeding en afname in. Vergelijk damp- en vloeistofsamenstelling, temperatuur en ketelvermogen. |
| [Aardolieraffinage](../../site/techniek/procesindustrielab/index.html#raffinage/vrij) | Volg vijf aftappunten in een atmosferische fractionator. Vergelijk kooktrajecten, kerosinesnede, residudebiet en warmte-integratie. |
| [Mengreactor](../../site/techniek/procesindustrielab/index.html#mengreactor/vrij) | Bedien roerder, toevoer, temperatuur en vatinhoud. Lees verblijftijd, snelheid, omzetting en de benadering van stationair bedrijf af. |
| [Buisreactor](../../site/techniek/procesindustrielab/index.html#buisreactor/vrij) | Vergelijk verblijftijd, uitlaatwaarden en de profielen van concentratie en temperatuur langs de mantel. |
| [Batchreactor](../../site/techniek/procesindustrielab/index.html#batchreactor/vrij) | Zet de tijdlijn stil in elk van de vijf fasen. Vergelijk voorraad, omzetting en verwarmings- en koelwarmte. |
| [Centrifuge](../../site/techniek/procesindustrielab/index.html#centrifuge/vrij) | Volg vloeistof en vaste fractie in een decanter. Varieer toerental, deeltjesgrootte en dichtheidsverschil. |
| [Filtratie](../../site/techniek/procesindustrielab/index.html#filtratie/vrij) | Schakel tussen filterpers en filterbed. Zet druk, filtertijd en vaste-stofbelasting tegen filtraatdebiet en koekmassa af. |
| [Kristallisatie](../../site/techniek/procesindustrielab/index.html#kristallisatie/vrij) | Koel een oplossing met entkristallen. Vergelijk opgeloste massa, oplosbaarheid, kristalgroei en moederloog. |
| [Indampen en drogen](../../site/techniek/procesindustrielab/index.html#indampen/vrij) | Varieer vacuüm, warmteoverdracht en banddroger. Meet productvocht, stromen en het latente aandeel van de warmte. |
| [Absorptie en gaswassing](../../site/techniek/procesindustrielab/index.html#gaswassing/vrij) | Volg tegenstroom in een gepakte kolom. Varieer gas, vloeistofbelasting en contacttrappen. Meet afvang en concentraties. |
| [Extractie](../../site/techniek/procesindustrielab/index.html#extractie/vrij) | Vergelijk drie fictieve oplosmiddelen en één tot vier kruisstroomtrappen bij een vaste totale oplosmiddeltoevoer. |
| [Geïntegreerde procesinstallatie](../../site/techniek/procesindustrielab/index.html#fabriek/vrij) | Stuur de ontvangsttank met Open, P of PI. Volg sensorsignalen, pompwerkpunt, wisselaar, omloop, filter en producttank. Onderzoek afvoer, verzadiging van de klep, vervuiling en filterweerstand. |
| [Appelsaplijn](../../site/techniek/procesindustrielab/index.html#appelsap/vrij) | Volg pers, zeef en regeneratief plaatpakket. Vergelijk pulpafvang, sapopbrengst en externe warmtevraag. |

Elke module heeft een bewegende technische doorsnede met pauze en vergroting, een onderzoeksopdracht, virtuele storingen, grafieken met tabelwaarden en een procesdashboard. Leerlingen bewaren per module maximaal acht meetsets en exporteren ze als CSV. De begininstellingen en beste oefenscores blijven lokaal bewaard. De app werkt ook bij geblokkeerde opslag. De basisstand legt de nadruk op oorzaak en gevolg. Mbo en hbo gebruiken kwantitatieve vragen, eenheden en modelrelaties. Hbo sluit elke oefenronde af met een berekening voor die specifieke installatie. Uitleg volgt drie onderdelen in de doorsnede. Oefenen biedt zes vragen met hints en inhoudelijke feedback.

## Hergebruik en modelgrenzen

- De productiepomp en de waterdampdruk komen uit [Pompenlab](../../site/techniek/pompenlab/). Het wisselaarmodel met warmtecapaciteitsstromen en ε-NTU komt uit [Installatietechnieklab](../../site/techniek/installatietechnieklab/). De niveausensor, het tankproces en de P- en PI-regelaars komen uit [Regeltechnieklab](../../site/techniek/regeltechnieklab/).
- [Scheidingslab](../../site/scheikunde/scheidingslab.html) levert de begrippen, de kleinschalige referentieproeven en aanknopingspunten voor de uitleg. De bestaande glaswerk- en deeltjestijdlijn is aan die pagina gebonden. De industriële balansen, geometrieën en profielen gebruiken eigen rekenkernen.
- Afvalwaterzuivering was al aanwezig in [Waterbouwlab](../../site/aardrijkskunde/waterbouwlab/index.html#zuivering/vrij) en is vanuit **Voor de docent** bij de procesinstallatie gelinkt. Het behandelt ook beluchting en nabezinking.
- De modelgetallen en stoffen zijn fictief of illustratief. De kolom gebruikt een interpolatie tussen productpunten en de raffinaderij modelleert alleen atmosferische fractionering. Bij meng-, buis- en batchreactor ontbreekt reactiewarmte. Kremser beschrijft ideaal verdunde absorptie. De centrifuge gebruikt een Stokes-benadering. In de fabrieksmodule ontkoppelt een idealiserende buffervoorraad de dynamische ontvangsttank van de stationaire productielijn. De sapmodule behandelt warmte en pulp, met modelwaarden voor water als benadering voor sap.
- Bronnen en aannames staan per module achter **Voor de docent**. De modellen dienen het onderwijs. Ze hebben geen validatie voor industrieel ontwerp of veiligheidsberekeningen. De saplijn voorspelt geen voedselveiligheid. De lessen zijn nog niet in de klas beproefd. De browserproef gebruikt Chromium en omvat geen aparte schermlezertest.

## Gerichte controles

```sh
node --test bronnen/procesindustrielab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 -d site
```

Voer de browserproef vanuit een tweede terminal uit met Python Playwright en Chromium. Stel indien nodig `CHROMIUM_BIN` in op het pad naar Chromium.

```sh
python3 bronnen/procesindustrielab/tests/browser.py
```

De 25 modeltests toetsen onder meer massa- en energiebalansen bij grensinstellingen en alle storingen, het damp-vloeistofevenwicht, afvang, oplosbaarheid, fasewissels, regelverzadiging en de warmtewisselaaromloop. De Chromium-proef doorloopt alle dertien modules en drie werkvormen op 1280, 390 en 320 px en controleert tijdlijn, toetsenbordbediening, pauze, het meetboek, CSV, oefenfeedback en geblokkeerde opslag. De basiscontrole laat de bestaande waarschuwing over de animatiepauze van het Stereolab zien.

[Schermafbeeldingen](../../bronnen/procesindustrielab/beelden/) tonen de destillatiekolom op desktop, een filterbed op telefoon en de fabrieksmodule met dashboard en niveauprofiel.

## Catalogusregistratie

Voeg bij de integratie één item toe onder **Techniek → Energie en installaties** in `site/onderdelen.js`. De 480 × 240 JPEG is een uitsnede van de interactieve kolom. De catalogus heeft geen afzonderlijk mbo-label. Houd **In ontwikkeling** aan tot JT de kwaliteitsstatus vrijgeeft. Genereer de sitemap en canonical met `python3 tools/vindbaarheid_site.py` en werk **Over dit onderdeel** bij met `python3 tools/over_onderdeel.py`.

```js
{
  vak: "techniek", onderwerp: "installaties",
  titel: "Procesindustrielab",
  schooltype: "vmbo", hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Bedien reactoren, scheiders en een fabriek. Meet processtromen en onderzoek storingen.",
  zoektekst: "Dertien interactieve procesproeven voor vmbo, mbo en hbo. Destillatie, raffinage, mengreactor, buisreactor, batchreactor, centrifuge, filtratie, kristallisatie, indampen, drogen, gaswassing, extractie, geïntegreerde procesinstallatie en appelsaplijn. Met massa- en energiebalansen, opbrengst, zuiverheid en rendement.",
  plaatje: "techniek/procesindustrielab/tegel.jpg",
  bestand: "techniek/procesindustrielab/"
},
```

## Registratievoorstel ideeën

Gebruik bij de integratie [PR #1312](https://github.com/jtreinders/Oefenlab/pull/1312) en zet de link bij elke regel. De algemene lijst I-001–030 krijgt geen statuswijzigingen. I-008 blijft de bredere opdracht voor een reactiesnelheidslab. Voor de overige procesproeven zonder bestaand idee-ID zijn de deeplinks in de eerste tabel de voorgestelde registratie bij cluster N van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).

| ID | Statusvoorstel na integratie | Pad en dekking |
| --- | --- | --- |
| T-145 | Deels | `techniek/procesindustrielab/#mengreactor/vrij` · doorsnede en invloed van toerental op de effectieve reactiesnelheid. |
| T-148 | Gerealiseerd | `techniek/procesindustrielab/#destillatie/vrij` · schotels, reflux, evenwicht, temperatuurgradiënt en productbalansen. |
| T-149 | Deels | `techniek/procesindustrielab/#indampen/vrij` en `#destillatie/vrij` · verdamper, condensor in kolom en latente warmte. |
| T-152 | Gerealiseerd | `techniek/procesindustrielab/#mengreactor/vrij` · geroerde tank met concentratie, kinetiek en verblijftijd. |
| T-153 | Gerealiseerd | `techniek/procesindustrielab/#filtratie/vrij` · filterbed, pers, koekopbouw en drukverschil. |
| T-154 | Gerealiseerd | `techniek/procesindustrielab/#centrifuge/vrij` · decanter, versnelling en afvang. |
| T-156 | Deels | `techniek/procesindustrielab/#fabriek/vrij` · volg de FT-meting van het pompwerkpunt. |
| T-157 | In ontwikkeling | Vul de bestaande regel aan met `techniek/procesindustrielab/#fabriek/vrij` · dynamisch ontvangstvat binnen de proceslijn. |
| T-159 | In ontwikkeling | Vul pneumatische diagnose aan met `techniek/procesindustrielab/#fabriek/vrij` en processtoringen uit de eerste tabel. |
| T-160 | Deels | `techniek/procesindustrielab/#fabriek/uitleg` · lees LT, LIC, PT, FT en TT op één stroomschema. |
| T-229 | In ontwikkeling | Vul Regeltechnieklab aan met `techniek/procesindustrielab/#fabriek/vrij` · peilrespons bij veranderde uitstroming en maximale klepstand. |
| T-230 | Deels | `techniek/procesindustrielab/#fabriek/vrij` · schakel tussen warmtewisselaar en omloop in een vaste topologie. |
| T-233 | Deels | `techniek/procesindustrielab/#batchreactor/vrij` · één instelbaar batchrecept met tijdlijn. |
| T-235 | In ontwikkeling | `techniek/procesindustrielab/#fabriek/vrij` · procesgrens, tankvoorraad en stationsbalans. De eerste tabel geeft aanvullende modulebalansen. |

Het logboekconcept heet `procesindustrielab-nieuw`. Vul bij catalogusregistratie het cataloguspad in het veld `lab` in, maak `onderdeel` en `url` leeg en voeg het integratie-PR-nummer toe.
