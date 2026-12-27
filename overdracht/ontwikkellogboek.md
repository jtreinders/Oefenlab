# Ontwikkellogboek van Oefenlab

De bovenbalk van de homepage heeft een knop **Wat is nieuw** (besluit JT 1 december 2026); in het menu op de telefoon staat dezelfde link. Het blok met wijzigingen onderaan de homepage is vervallen. Het volledige logboek op `site/wat-is-er-nieuw/index.html` groepeert op dag, toont nieuwe dagen bovenaan en opent steeds twaalf berichten. Vak en wijzigingstype werken samen. Met **Wis filters** is het hele overzicht weer beschikbaar.

## Berichten schrijven

1. Vermeld **Openbaar logboek** in iedere PR-beschrijving. Noteer het bericht-ID of geef kort aan waarom bezoekers geen relevante verandering merken.
2. Voeg bij een merkbare wijziging een bericht toe aan `overdracht/logboek.json`. Schrijf een korte titel en één of twee begrijpelijke zinnen over wat een leerling of docent nu kan doen. Gebruik `nieuw`, `verbeterd` of `opgelost`. Nieuwe labs, oefenvormen, leerstof, betere uitleg of feedback en merkbare verbeteringen aan de site zijn geschikt. Houd refactoring, tests, technische documentatie, prototypes en onmerkbare updates intern.
3. Geef het bericht een unieke, blijvende `id`. Zet `status` op `concept` en laat `publicatiedatum` en `publicatiebewijs` op `null`. Vul `prs` uiterlijk vóór review in met de betrokken PR-nummers. Neem in `bewijsbestanden` de concrete sitepaden op die aantonen dat de beschreven wijziging compleet online staat. Voeg bijvoorbeeld naast de pagina ook het gewijzigde script of de nieuwe vragenbank toe. Laat de tekst en bewijsbestanden in dezelfde PR beoordelen.
4. Gebruik de vak-ID en het veld `bestand` uit `site/onderdelen.js` voor `vak` en `lab`. Laat `onderdeel` en `url` dan op `null`. De naam en link komen uit de catalogus. Staat een lab bij meer vakken, kies dan één van die vakken; in de catalogus gebruiken alle tegels hetzelfde `bestand`, zonder toevoeging als `?vak=`. Met `url` kun je zo nodig een relatieve deeplink binnen dezelfde pagina opgeven. Geef bij een wijziging zonder cataloguslab zelf een korte `onderdeel`-naam en desgewenst een relatieve URL op. Gebruik `vak: null` voor algemene wijzigingen.
5. Voeg berichten over hetzelfde lab op dezelfde publicatiedag samen. Als twee concepten in één pakket hetzelfde lab raken, combineer de tekst, PR-nummers en bewijsbestanden vóór dat pakket wordt gemaakt. Binnen dezelfde dag staan de laatst toegevoegde bronregels bovenaan. Gebruik bij een latere aanvulling op een al bevestigde dag de bestaande ID en datum, met bewijs voor de aanvulling.

`overdracht/logboek.json` is de redactiebron. `python3 tools/logboek.py export` maakt daaruit `site/wat-is-er-nieuw/berichten.json`. De standaard basiscontrole keurt een handmatige afwijking van dit bestand af. Beide pagina's lezen deze afgeleide JSON. Concepttekst en interne PR- en bewijsgegevens staan buiten de openbare site.

## Van live publicatie naar openbaar bericht

Bevestig concepten één keer per week, in één PR voor alle labs samen (besluit JT 27 december 2026).

Zoek per bericht de eerste geslaagde automatische SFTP-publicatie of volledige ZIP-extractie waar de wijziging in zat. Noteer de werkelijke publicatiedag in Nederlandse tijd. Een merge, een ZIP-datum of een latere controle is geen bewijs van de eerste publicatiedag.

Haal `origin/main` op en draai op een eigen branch eerst de volgende controle:

```sh
python3 tools/logboek.py bevestig <huidige-live-SHA> --datum JJJJ-MM-DD --id <bericht-id> --alleen-controleren
```

Herhaal `--id` alleen voor bewust gekozen berichten met dezelfde bewezen dag; draai verschillende dagen apart. De commit moet op `origin/main` staan. Het script controleert dat de gekozen concepten ongewijzigd in die commit staan, dat de twee hostnamen hetzelfde stabiele manifest geven, en dat de homepage, de openbare JSON en alle bewijsbestanden op beide hostnamen overeenkomen met de Git-bytes en manifesthashes. Een vast 301-pad van www naar het hoofddomein mag; andere omleidingen niet. Vuile ZIP-manifesten, ontbrekend bewijs of een wisseling tijdens controle leiden niet tot wijzigingen.

Verwijder `--alleen-controleren` pas als de publicatiedag is vastgesteld. Commit de bevestigde bron en gegenereerde JSON samen in één administratieve PR. Het openbare bericht gaat met de volgende normale publicatie mee; de geregistreerde datum blijft die van de eerste publicatie van de inhoud. Publicatiedatums van al bevestigde berichten blijven ongewijzigd.

Voeg je concepten samen in één bericht, haal de samengevoegde concepten dan uit `overdracht/logboek.json`. Noem hun ID's bij `publicatiebewijs` ("Samengevoegd met …"). Zo laat het aantal concepten zien wat echt nog openstaat.

Is de oorspronkelijke live commit inmiddels vervangen? Gebruik dan de gekoppelde historische geslaagde publicatierun of andere bewaarde live verificatie **én** controleer dat de wijziging nog online staat; leg het specifieke historische bewijs vast bij de administratieve wijziging. Vul geen historische datum in op basis van alleen een latere live versie. Laat het bericht concept zolang de datum niet bewezen is. Bij een terugzetactie naar een pakket van vóór het logboek blijven extra bestanden in Plesk staan. Ruim de map `wat-is-er-nieuw/` dan op als het logboek van die versie moet verdwijnen.

## Historische vulling

| Datum | Opgenomen wijzigingen | Publicatiebewijs |
| --- | --- | --- |
| 6 november 2026 | Massaverhoudingen, verbranden en blussen, reactiesnelheid, bewegingsdiagrammen, remweg en verkeersveiligheid, kracht en beweging, regionaal weeronderzoek | [Geslaagde SFTP-publicatiestap](https://github.com/jtreinders/Oefenlab/actions/runs/42236318189) voor `3b9049f7ecba`. De opgenomen functionaliteit is in die siteversie gecontroleerd. [Live audit van Weerlab](weerlab/fase-a4e/LIVE-AUDIT.md) bevestigt de bestanden op dezelfde dag. |
| 30 november 2026 | Examentrainer, inclusief extra vmbo- en vwo-vakken | Live commit `c5586d8b479ecd4229cdb377a50879ec7cb6fd3b` op 30 november. De eerste Examentrainer-PR is diezelfde dag gemerged. De live bytes van de pagina en trainer zijn met het pakket gecontroleerd. |

| 17 oktober t/m 25 november 2026 (reconstructie van 1 december) | 50 berichten *Nieuw: …* voor labs die na de start van de repository zijn toegevoegd | Per lab de eerste geslaagde publicatierun (`publiceer.yml`, `publiceer-automatisch.yml`) of het eerste downloadpakket waarvan de commit de toevoeging bevat. De run-ID staat in `publicatiebewijs`. De echte live datum is achteraf niet meer na te meten; tussen 10 en 25 november zijn geen pakketten bewaard, dus labs uit die periode staan op 25 november. |
| 1 december 2026 | 13 berichten (krachten vwo 3, Zo leer je dit voor acht labs, het logboek zelf) | Live `versie.json` op 1 december toont commit `f0ebadfd4dbc`; die bevat deze PR's. |

Er zijn acht oorspronkelijke historische berichten. De labpagina's geven live HTTP 200 en hebben de hashes van het actuele pakket. Voor andere wijzigingen, waaronder wijzigingen uit alleen geslaagde SFTP-proefruns, ontbrak bewijs van de eerste live datum.

## Bestanden en controles

- `site/index.html` en `site/sitemap.xml` ontsluiten het logboek. `site/homepage.js` houdt de zoekresultaten vooraan bij actieve filters. De pagina, gedeelde weergave, stijl en openbare JSON staan in `site/wat-is-er-nieuw/`.
- `overdracht/logboek.json` bewaart de redactiebron. `tools/logboek.py` valideert, exporteert en bevestigt. `tools/controleer.py` en de bestaande audit- en SEO-fixtures bewaken de koppeling.
- `AGENTS.md` en `handmatige-plesk-publicatie.md` leggen de werkwijze vast. Claude leest de centrale afspraak automatisch via `CLAUDE.md`.
- `tests/logboek/test_logboek.py` controleert geldigheid, sortering, catalogusverwijzingen, dubbele ID's en groepen, uitsluiting van concepten, mislukte publicatie en herhaling. De basiscontrole en bestaande audit-, SEO- en indexeringscontroles zijn uitgevoerd. Chromium is gericht getest op 1366, 768 en 390 px, met toetsenbordbediening, gecombineerde filters, zoeken op de homepage, lege resultaten en het laden van extra berichten. Het Plesk-pakket is lokaal gecontroleerd op een geldige manifesthash, uitsluitend openbare berichten en de afwezigheid van de redactiebron. De oudere homepage-browsersuite heeft op ongewijzigde main al afwijkingen met het olifantenpaadje. Zie [#604](https://github.com/jtreinders/Oefenlab/issues/604) en [#684](https://github.com/jtreinders/Oefenlab/issues/684).

Screenshots van de homepage tot en met het logboek en van de volledige archiefpagina staan in [controles/logboek](../controles/logboek/).
