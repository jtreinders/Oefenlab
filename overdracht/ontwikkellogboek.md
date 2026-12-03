# Ontwikkellogboek van Oefenlab

De bovenbalk van de homepage heeft een knop **Wat is nieuw** (besluit JT 1 december 2026); in het menu op de telefoon staat dezelfde link. Het blok met wijzigingen onderaan de homepage is vervallen. Het volledige logboek op `site/wat-is-er-nieuw/index.html` groepeert op dag, toont nieuwe dagen bovenaan en opent steeds twaalf berichten. Vak en wijzigingstype werken samen. Met **Wis filters** is het hele overzicht weer beschikbaar.

## Berichten schrijven

1. Vermeld **Openbaar logboek** in iedere PR-beschrijving. Noteer het bericht-ID of geef kort aan waarom bezoekers geen relevante verandering merken.
2. Voeg bij een merkbare wijziging een bericht toe aan `overdracht/logboek.json`. Schrijf een korte titel en één of twee begrijpelijke zinnen over wat een leerling of docent nu kan doen. Gebruik `nieuw`, `verbeterd` of `opgelost`. Nieuwe labs, oefenvormen, leerstof, betere uitleg of feedback en merkbare verbeteringen aan de site zijn geschikt. Houd refactoring, tests, technische documentatie, prototypes en onmerkbare updates intern.
3. Geef het bericht een unieke, blijvende `id`. Zet `status` op `concept` en laat `publicatiedatum` en `publicatiebewijs` op `null`. Vul `prs` uiterlijk vóór review in met de betrokken PR-nummers. Neem in `bewijsbestanden` de concrete sitepaden op die aantonen dat de beschreven wijziging compleet online staat. Voeg bijvoorbeeld naast de pagina ook het gewijzigde script of de nieuwe vragenbank toe. Laat de tekst en bewijsbestanden in dezelfde PR beoordelen.
4. Gebruik de vak-ID en het veld `bestand` uit `site/onderdelen.js` voor `vak` en `lab`. Laat `onderdeel` en `url` dan op `null`. De naam en link komen uit de catalogus. Met `url` kun je zo nodig een relatieve deeplink binnen dezelfde pagina opgeven. Geef bij een wijziging zonder cataloguslab zelf een korte `onderdeel`-naam en desgewenst een relatieve URL op. Gebruik `vak: null` voor algemene wijzigingen.
5. Voeg berichten over hetzelfde lab op dezelfde publicatiedag samen. Als twee concepten in één pakket hetzelfde lab raken, combineer de tekst, PR-nummers en bewijsbestanden vóór dat pakket wordt gemaakt. Binnen dezelfde dag staan de laatst toegevoegde bronregels bovenaan. Gebruik bij een latere aanvulling op een al bevestigde dag de bestaande ID en datum, met bewijs voor de aanvulling.

`overdracht/logboek.json` is de redactiebron. `python3 tools/logboek.py export` maakt daaruit `site/wat-is-er-nieuw/berichten.json`. De standaard basiscontrole keurt een handmatige afwijking van dit bestand af. Beide pagina's lezen deze afgeleide JSON. Concepttekst en interne PR- en bewijsgegevens staan buiten de openbare site.

## Van Plesk naar openbaar bericht

Na de volledige ZIP-extractie gebruikt JT de [gebruikelijke live controle](handmatige-plesk-publicatie.md). Noteer daarbij de werkelijke publicatiedag in Nederlandse tijd. De datum van een merge of de datum op een ZIP-bestand geldt niet als publicatiedatum.

Een ontwikkelaar haalt `origin/main` op en draait op een eigen branch:

```sh
python3 tools/logboek.py bevestig <volledige-SHA> --datum JJJJ-MM-DD
```

Gebruik de uitgepakte commit en de vastgelegde dag. De commit moet op `origin/main` staan. De opdracht vergelijkt de concepten met die in de uitgepakte commit en controleert de live pakketcommit, de homepage, de openbare JSON en alle bewijsbestanden op beide hostnamen. De bytes moeten overeenkomen met Git en de hashes in `versie.json`. Bij bewijs dat ontbreekt, een fout of wisseling van pakket blijft de bron onaangeroerd. Een volgende uitvoering behoudt bestaande publicatiedatums en maakt geen extra berichten. Laat een al uitgeleverde concepttekst ongewijzigd tot de datum is geregistreerd.

Commit de bevestigde bron en de bijbehorende gegenereerde JSON samen in één administratieve PR. Na de merge zit de openbare JSON in het volgende gewone Plesk-pakket. De geregistreerde datum blijft de dag waarop de beschreven wijziging voor het eerst online kwam. Bij een terugzetactie naar een pakket van vóór het logboek blijven extra bestanden in Plesk staan. Ruim de map `wat-is-er-nieuw/` dan op als het logboek van die versie moet verdwijnen.

De handmatige extractie blijft de publicatiehandeling. De bestandscontrole vervangt het controleren van een volledig afgeronde extractie niet. Bij achterstallige registratie of een vervangen live commit is aanvullend publicatiebewijs nodig.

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
- `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md` en `handmatige-plesk-publicatie.md` leggen de werkwijze vast. Claude leest de centrale afspraak automatisch via `CLAUDE.md`.
- `tests/logboek/test_logboek.py` controleert geldigheid, sortering, catalogusverwijzingen, dubbele ID's en groepen, uitsluiting van concepten, mislukte publicatie en herhaling. De basiscontrole en bestaande audit-, SEO- en indexeringscontroles zijn uitgevoerd. Chromium is gericht getest op 1366, 768 en 390 px, met toetsenbordbediening, gecombineerde filters, zoeken op de homepage, lege resultaten en het laden van extra berichten. Het Plesk-pakket is lokaal gecontroleerd op een geldige manifesthash, uitsluitend openbare berichten en de afwezigheid van de redactiebron. De oudere homepage-browsersuite heeft op ongewijzigde main al afwijkingen met het olifantenpaadje. Zie [#604](https://github.com/jtreinders/Oefenlab/issues/604) en [#684](https://github.com/jtreinders/Oefenlab/issues/684).

Screenshots van de homepage tot en met het logboek en van de volledige archiefpagina staan in [controles/logboek](../controles/logboek/).
