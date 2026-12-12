# Duurzame-energielab · sessie 7 van #1290

[Open het lab](../../site/techniek/duurzame-energielab/) · [Werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [Implementatie-PR #1301](https://github.com/jtreinders/Oefenlab/pull/1301) · branch `codex/duurzame-energielab`

Alle zes proeven zijn gebouwd. Elke proef opent in **Vrij proberen** en heeft presets, een geanimeerde doorsnede of stroomschema, live meetwaarden, één of twee grafieken en een balans met afzonderlijke verliesposten. **Uitleg** heeft drie stappen en meetvoorbeelden. Het **Oefenen**-leerpad heeft zes gegenereerde concept-en-rekenvragen per module, met inhoudelijke feedback, afnemende hulp en lokaal bewaarde voortgang. De meetuitkomsten worden na het antwoord zichtbaar. De bedoeling is kwalitatief vergelijken en aflezen op vmbo, rekenen aan het schema op mbo, en werkpunten, modelaannames en energiebalansen analyseren op hbo.

## Opgeleverd per module

| Module | Wat leerlingen daadwerkelijk bedienen en meten | Gerichte tests | Modelgrens en resterend risico |
| --- | --- | --- | --- |
| [Zonnepanelen](../../site/techniek/duurzame-energielab/#zonnepanelen/vrij) | Instraling, celtemperatuur, beschaduwd oppervlak, paneelgrootte en tijd. De laagdoorsnede volgt licht, schaduw en DC-uitvoer. De opbrengstlijn en vermogensbalans geven kWh en W afzonderlijk. | Referentievermogen 420 W en 1,26 kWh in 3 h, temperatuurcoëfficiënt, halve en volledige schaduw, nulmetingen. Chromium wijzigt schaduw en opent de opbrengstgrafiek. | Constante celtemperatuur en instraling per proef. Het oppervlaktemodel behandelt schaduw zonder elektrische mismatch. Werkelijke opbrengsten vragen gemeten instraling en paneeldata. |
| [PV-installaties](../../site/techniek/duurzame-energielab/#pv-installaties/vrij) | Twee panelen in serie of parallel, schaduw op één van zes celgroepen, bypassdiodes, handmatig DC-werkpunt of MPPT. De I–V- en P–V-curve tonen het werkpunt. De balans toont omvormerverlies, AC-begrenzing en onbenut vermogen door het werkpunt. | Gelijke totaalopbrengst bij gelijke belichting, stroom- en spanningsschaal, twee P–V-toppen bij schaduw, bypass aan en uit, vast werkpunt, nullicht en AC-clipping. Chromium schakelt topologie, bypass en regeling. | Illustratieve groepscurven en een ideale globale zoekregeling. Hotspots, moduleterugstroom, elektrische veiligheidsgrenzen en het dynamisch zoekgedrag van een echte regelaar vallen buiten het model. |
| [Windenergie](../../site/techniek/duurzame-energielab/#windenergie/vrij) | Windsnelheid, rotordiameter en bladhoek. De rotor, aslijn, tandwielkast en generator tonen de route tot elektriciteit. De vermogenscurve markeert actueel werkpunt, nominaal vermogen en stormstop. | D²- en v³-schaling, pitch-effect, omzettingsrendement, nominale begrenzing en afschakeling. Chromium kiest stormwind en controleert vermogenscurve en verminderde beweging. | Constante luchtdichtheid en vereenvoudigde pitch- en toerentalregeling. In echte turbines variëren Cp en in- en uitschakelgedrag met de machine, windcondities en regelaar. |
| [Elektrolyse](../../site/techniek/duurzame-energielab/#elektrolyse/vrij) | Werktijd, stroom en ladingsrendement van een 20-cellige PEM-stack. Doorsnede met afzonderlijke elektronen- en protonpaden, O₂- en H₂-uitlaat en afleesbare halfreacties. Meet waterstofproductie, waterverbruik, energiegebruik en rendement op H₂-onderwaarde. | Wet van Faraday, reactie- en massabalans, verschil tussen ladings- en energierendement, nulstroom. Chromium schakelt de stroom uit en opent beide tijdgrafieken. | Illustratieve celspanning en voedingsrendement. Geproduceerde hoeveelheden betreffen de gewenste reactie. Werkelijke hulpverbruikers, compressie, druk en warmtehuishouding zijn buiten scope. |
| [Energieopslag](../../site/techniek/duurzame-energielab/#energieopslag/vrij) | Vergelijkt vier routes met gelijke invoer en wachttijd. Elke doorsnede heeft laden, bewaren en ontladen. Verandert het hoogteverschil of de temperatuurtoename, dan verandert het benodigde watervolume. Vergelijking laat expliciet zien dat een warmtevat warmte levert. | Vier gesloten balansen, opslagduur, teruggeleverde energievorm, waterinhoud en H₂-massa. Chromium opent alle 12 combinaties van route en fase en leest de vergelijkingstabel. | Illustratieve vaste rendementen en bewaarverliezen. Geen BMS, drukvatdimensionering, veroudering, kosten of vermogensbegrenzing in deze proef. Vergelijk elektrische uitvoer en warmte alleen bij een passende vraag. |
| [Energiesysteem](../../site/techniek/duurzame-energielab/#energiesysteem/vrij) | Speelt 24 uur zon, wind, vraag en opslag af. Weer, vermogens, avondpiek, capaciteit, laad-/ontlaadlimiet en beginvoorraad zijn instelbaar. Uurvermogen, voorraad, tabel met 24 regels, tekort, ongebruikte productie en sluitende etmaalbalans. | Uur- en etmaalbalans voor negen combinaties van weer en opslag, begin- en eindvoorraad, leeg/vol en vermogenslimiet. Chromium bedient tijdsprong, afspelen, pauze, reset, voorraad en de meetreeks. | Fictieve uurprofielen en lokaal rechtstreeks verbruik vóór opslag. Binnen een uur is het vermogen constant. Geen regeling of modellering van het openbare net. Resultaten zijn geen voorspelling voor een echte installatie. |

De PEM-halfreacties zijn omgekeerd afgeleid van `energiebronnen.mjs` uit Elektrochemielab. `energiekern.mjs` levert omzetting van energie-eenheden, ketenrendement, getalinvoer en antwoordcontrole. Het bestaande Energielab blijft de algemene introductie. Turbinelab en Pompenlab behandelen hun eigen machines. De overlap met de inmiddels gemergede PR's [#1297](https://github.com/jtreinders/Oefenlab/pull/1297) en [#1299](https://github.com/jtreinders/Oefenlab/pull/1299) is afgebakend tot respectievelijk warmteopwekking voor gebouwen en elektriciteitsnet/laders. De nieuwe etmaalproef gebruikt alleen lokale energiestromen.

## Controle

```sh
node --test bronnen/duurzame-energielab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
# In een tweede terminal met Python Playwright en Chromium
python3 bronnen/duurzame-energielab/tests/browser.py
```

Alle 12 modeltests zijn geslaagd. De oefenronde controleert komma-invoer, herstel na een onjuist antwoord, het bewaren van een antwoord bij een werkvormwissel en blijvende beheersing na herladen. Chromium test op 1280, 390 en 320 px en met verminderde beweging en geblokkeerde lokale opslag. De sitecontrole rapporteert op deze basis één reeds aanwezige waarschuwing voor de animatiebediening van Stereolab. De verplichte CI draait op dezelfde workflow als overige labs. De modellen en vormgeving zijn nog niet in onderwijspraktijk, op een fysiek mobiel apparaat, in Safari of met een schermlezer beproefd. Praktijkbevindingen kunnen bij [#1290](https://github.com/jtreinders/Oefenlab/issues/1290) worden verzameld.

## Registratievoorstel voor de integratie-PR

Plaats één tegel bij **Techniek → Energie en installaties**. Het beeld is een JPEG van 480 × 240 px, gemaakt vanuit de eigen windturbinedoorsnede. De catalogus heeft geen afzonderlijk mbo-label. De leerlingdoelgroep mbo komt in de zoektekst. Na registratie kunnen `tools/vindbaarheid_site.py` en `tools/over_onderdeel.py` de bijbehorende centrale metadata bijwerken.

```js
{
  vak: "techniek", onderwerp: "installaties",
  titel: "Duurzame-energielab",
  schooltype: "vmbo", hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Meet zon, wind en waterstof en breng productie, opslag en verbruik in balans.",
  zoektekst: "Onderzoek zonnepanelen, PV-schakelingen, MPPT, windturbines, PEM-elektrolyse, energieopslag en de energiebalans van een etmaal. Voor vmbo, mbo en hbo.",
  plaatje: "techniek/duurzame-energielab/tegel.jpg",
  bestand: "techniek/duurzame-energielab/"
},
```

| Bestaand ID | Voorgestelde status | Pad binnen het lab |
| --- | --- | --- |
| T-079 Zonnepaneel en omvormer | In ontwikkeling. Paneelmodel en installatiemodel horen beide bij dit ID. | `#zonnepanelen/vrij`, `#pv-installaties/vrij` |
| T-080 Windturbine | In ontwikkeling. | `#windenergie/vrij` |
| T-085 Waterstofelektrolyser | In ontwikkeling. | `#elektrolyse/vrij` |
| T-086 Brandstofcel | Deels. Het bestaande Elektrochemielab blijft de gedetailleerde celproef. Hier is de brandstofcel een opslagstap met vast rendement. | `#energieopslag/vrij`, route Waterstof |
| T-087 Accu en batterijmanagement | Deels. De accu is als opslagroute en voorraad aanwezig. Batterijmanagement valt onder een ander werkpakket. | `#energieopslag/vrij`, `#energiesysteem/vrij` |

De techniekregisterregels behouden hun ID en krijgen bij registratie [#1301](https://github.com/jtreinders/Oefenlab/pull/1301) als implementatieverwijzing. Pompaccumulatie is een opslagvergelijking naast T-081 (de bestaande waterkrachtcentrale). Het ideeënregister voor nieuwe labs bevat geen bestaand I-ID voor dit cluster. Voor de twee bredere opslag- en systeemproeven worden geen nummers gereserveerd.

### Openbaar logboek

Concept-ID `duurzame-energielab-nieuw` voor de integratie-PR. Titel **Nieuw: Duurzame-energielab**. Omschrijving **Onderzoek hoeveel zon en wind leveren, maak waterstof en vergelijk vier manieren om energie op te slaan. Houd een etmaal lang productie en verbruik in balans.** Vak `techniek`, lab `techniek/duurzame-energielab/`, type `nieuw`, status `concept`. Neem de implementatie- en integratie-PR op. Laat publicatiedatum en bewijs leeg tot livecontrole. Gebruik `index.html`, `model.mjs`, `app.mjs` en `beeld.mjs` uit de labmap als bewijsbestanden.
