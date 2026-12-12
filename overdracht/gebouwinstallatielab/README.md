# Gebouwinstallatielab

Sessie 12, cluster L van [werkplan #1290](https://github.com/jtreinders/Oefenlab/issues/1290). [Leerlingingang](../../site/techniek/gebouwinstallatielab/index.html). Vervang `/vrij` in onderstaande links door `/uitleg` of `/oefenen` voor de andere werkvormen. De implementatie staat in [PR #1306](https://github.com/jtreinders/Oefenlab/pull/1306) op `codex/gebouwinstallatielab`.

## Modules en bewijs

| Module | Gerealiseerd | Modelgrens en resterend risico | Gerichte controle |
| --- | --- | --- | --- |
| [Natuurlijke en mechanische ventilatie](../../site/techniek/gebouwinstallatielab/index.html#ventilatie/vrij) | Hoog/laag-roosters, mechanische afvoer met toevoerrooster, omkeerbare wind, debiet, druk, ventilatievoud, CO₂-curve en ventilatieverlies in W en kWh. | Eén goed gemengd volume, twee gelijke gaten bij natuurlijke ventilatie en een opgelegd afzuigdebiet bij voldoende toevoer. Lokale CO₂-verschillen tussen vertrekken en werkelijk ventilatorgedrag vallen buiten de proef. | Modeltests voor CO₂-bron, verdunning, nuldebiet, richting, ventilatievoud en warmtebalans. Chromium controleerde omkering, nulstand en overdracht naar balansventilatie. |
| [Balansventilatie en WTW](../../site/techniek/gebouwinstallatielab/index.html#wtw/vrij) | Twee gescheiden luchtstromen, platenpakket en bypass. Vier meetpunten, CO₂, warmteterugwinning, netto warmteverlies en berekend elektrisch ventilatorverbruik. | Gelijke debieten en opgegeven temperatuur­rendement, droge wisselaar en indicatieve ventilatorcurve. Vorstbeveiliging, onbalans en werkelijk verbruik per toestel vragen een uitgebreider model. | Modeltests voor energiebalans, bypass bij gelijk CO₂-verloop, nulstand en omgekeerd temperatuurverschil. In Chromium vergeleken met een bewaarde bypassmeting. |
| [Riolering](../../site/techniek/gebouwinstallatielab/index.html#riolering/vrij) | Stand- en afvoerleiding, instelbaar afschot, diameter, ruwheid en dakbeluchting. Doorsnede toont vulling. Bedienbare viersecondenpuls met drukgrafiek, snelheid, halfvol-capaciteit en niet-doorgevoerd volume. | Manning geldt hier voor eenparige stroming tot halfvol. De tijdelijke luchtdruk wordt berekend met een apart, lineair drukmodel. Terugstuwing, volle-buisstroming en drukgolven zijn buiten beschouwing. | Modeltests voor Manning, massabalans bij overbelasting, nul afschot en drukherstel. In Chromium piek, tijdschuif, einde puls en overdracht naar sifon gecontroleerd. |
| [Sifon en waterslot](../../site/techniek/gebouwinstallatielab/index.html#sifon/vrij) | Twee waterpeilen, onder- en overdruk, waterslotdiepte, droogvalcurve, gaspassage en bijvullen. De proef kan de piekdruk uit de rioleringsmodule gebruiken. | Symmetrisch lesprofiel en constante verdamping. Doorslag geeft gaspassage bij ingestelde druk. Het model voorspelt geen blijvend waterverlies door een puls. | Modeltest voor hydrostatische waterkolom, richting van beide peilen, doorslag voor droogval en geen verdamping. In Chromium proef met ondiep waterslot en herstel na vullen. |
| [Gebouwisolatie](../../site/techniek/gebouwinstallatielab/index.html#isolatie/vrij) | Pleister, binnenblad, isolatie en buitenblad. Drie materialen en variabele isolatiedikte, gevelgrootte en duur. Temperatuurprofiel, R, U, W/m², W en kWh. | Stationaire 1D-geleiding, vaste luchtovergangsweerstanden en droge materialen. Naden, infiltratie, zon en gebouwbreed energiegebruik vragen een afzonderlijke berekening. | Modeltest voor serieweerstanden, laaggrenzen, dikte nul en omgekeerde warmtestroom. In Chromium veranderen van dikte en behoud van invoer bij werkvormwissel. |
| [Koudebruggen](../../site/techniek/gebouwinstallatielab/index.html#koudebruggen/vrij) | 2D-temperatuurveld, betonnen vloerrand, isolerende onderbreking en doorlopende gevelisolatie. Oppervlakteprofiel, dauwpunt, condensatiemarge en extra warmteverlies over dezelfde gevelstrook. | Stationaire eindige-volumebenadering op 20 × 31 cellen, vaste luchtovergangsweerstanden, top en bodem adiabatisch. Geen detailberekening volgens een norm, 3D-bevestigers of vochttransport. Condensatie is een lokaal dauwpuntcriterium. | Modeltests voor energiebalans, convergentie, vergelijking met 1D, dauwpunt en constructievarianten. In Chromium omslag van condensatierisico en datatabel bekeken. |

## Didactiek en hergebruik

- **Vrij proberen** start met drie beginsituaties per module, live meetwaarden en een onderzoeksvraag. Een vergelijking onthoudt binnen de sessie de invoer, meetwaarden en grafieken. Warmte, water en lucht hebben afzonderlijke knoppen. Dezelfde woning laat de positie van het onderzochte onderdeel zien. De detaildoorsneden volgen de meettoestand, inclusief stilstand, stroomomkering en drukherstel. Door de klimaatinstellingen van ventilatie naar WTW over te nemen kun je bij nagenoeg hetzelfde debiet CO₂ en warmteverlies vergelijken. Warmteverlies en elektrische ventilatorenergie krijgen elk hun eigen meter.
- **Uitleg** heeft vier stappen per onderdeel, voorbeelden, afspelen, toetsenbordbediening en een rekenkaart. **Oefenen** heeft een leerpad met zes rondes van zes vragen, begripsvragen en variabele rekenopgaven met veranderende hulp, inhoudelijke feedback en lokaal bewaarde beste scores. Vmbo volgt eerst de stroomroutes. Mbo rekent, vergelijkt en verklaart meetverschillen. Het hbo-verdiepingsdeel toont de balansvergelijkingen en aannames.
- Het Warmtelab levert de bestaande λ-waarden voor baksteen en EPS. De hydrauliek- en pompmodellen zijn gericht op machines en drukleidingen. Voor de vrij afwaterende rioolbuis is een afzonderlijk model gebruikt. De WTW gebruikt een opgegeven rendement voor twee even grote luchtstromen en rekent CO₂ mee. De generieke warmtewisselaar uit Installatietechnieklab behandelt andere leerdoelen en werkt met ε-NTU bij mogelijke ongelijke debieten. [PR #1297](https://github.com/jtreinders/Oefenlab/pull/1297) en [PR #1300](https://github.com/jtreinders/Oefenlab/pull/1300) zijn gecontroleerd op overlap. De sessie omvat geen cv-ketel, warmtenet, airco, drinkwaterzuivering of waterbouw.
- Op gecontroleerde `main` staan zowel [Rekenen met formules](../../site/natuurkunde/rekenen-met-formules/index.html) als [Oefenen in BINAS](../../site/natuurkunde/oefenen-in-binas/index.html) in de catalogus. [#1177](https://github.com/jtreinders/Oefenlab/issues/1177) staat nog open voor de bredere afhechting van het werkplan.

## Controles

```sh
node --test bronnen/gebouwinstallatielab/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --directory site
# In een tweede terminal met Python Playwright en Chromium
CHROMIUM=/usr/bin/chromium python3 bronnen/gebouwinstallatielab/tests/browser.py
```

13 modeltests en de gerichte Chromium-proef zijn geslaagd. De browserproef omvat 1280, 390 en 320 px, toetsenbord, tikbediening, pauze, minder beweging, een volledige oefenronde, geblokkeerde lokale opslag en axe op drie werkvormen. De verplichte bestaande controles lopen via GitHub. Leerling- en docentpraktijktoetsing, Safari op iOS en handmatig testen met een schermlezer staan nog open binnen [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).

## Voorstel voor de integratie-PR

| Register | ID | Voorgestelde status en route |
| --- | --- | --- |
| Techniek | T-116 | In ontwikkeling. `techniek/gebouwinstallatielab/#ventilatie/vrij` en `#wtw/vrij`. |
| Techniek | T-117 | In ontwikkeling. `techniek/gebouwinstallatielab/#riolering/vrij` en `#sifon/vrij`. |
| Techniek | T-121 | In ontwikkeling. `techniek/gebouwinstallatielab/#isolatie/vrij` en `#koudebruggen/vrij`. |
| Aanvulling mbo/hbo | T-249 | Verwijs naar T-116. De CO₂-accumulatieproef is daar gerealiseerd. |
| Nieuwe labs I-001–030 |  | Geen eigen ID voor deze gebouwinstallaties. |

Voeg één item toe bij **Techniek → Energie en installaties**. Het voorgestelde kaartbeeld is een 480 × 240 JPEG van de eigen woningdoorsnede. Vermeld mbo in de zoektekst. De catalogus heeft er geen eigen niveaulabel voor. Genereer na catalogusregistratie de sitemap en canonieke URL en werk *Over dit onderdeel* bij met de bestaande scripts `tools/vindbaarheid_site.py` en `tools/over_onderdeel.py`.

```js
{
  vak: "techniek", onderwerp: "installaties",
  titel: "Gebouwinstallatielab",
  schooltype: "vmbo", hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Volg lucht, water en warmte door een woning. Meet CO₂, afvoer en warmteverlies.",
  zoektekst: "Ventilatie, balansventilatie met warmteterugwinning (WTW), riolering, sifon, waterslot, gebouwisolatie, U-waarde, koudebrug en condensatie. Vergelijk energie en binnenklimaat. Voor vmbo, mbo en hbo.",
  plaatje: "techniek/gebouwinstallatielab/tegel.jpg",
  bestand: "techniek/gebouwinstallatielab/"
},
```

### Openbaar logboek

Voeg bij de catalogusregistratie het concept `gebouwinstallatielab-nieuw` toe aan `overdracht/logboek.json`.

| Veld | Voorgestelde waarde |
| --- | --- |
| titel | Nieuw Gebouwinstallatielab |
| omschrijving | Kijk in een woning en volg lucht, water en warmte. Vergelijk hoe ventilatie, riolering en isolatie werken en wat ze doen met het binnenklimaat. |
| vak | `techniek` |
| lab | `techniek/gebouwinstallatielab/` |
| onderdeel en url | `null` |
| type en status | `nieuw` en `concept` |
| publicatiedatum en publicatiebewijs | `null` |
| prs | `1306` en het nummer van de integratie-PR. |
| bewijsbestanden | `techniek/gebouwinstallatielab/index.html`, `techniek/gebouwinstallatielab/app.mjs`, `techniek/gebouwinstallatielab/beeld.mjs`, `techniek/gebouwinstallatielab/model.mjs`, `techniek/gebouwinstallatielab/lessen.mjs` |
