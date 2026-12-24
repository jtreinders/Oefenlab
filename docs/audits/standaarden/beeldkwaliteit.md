# Standaard: beeldkwaliteit

Versie 24 december 2026, met JT doorgelopen en akkoord. Oefenlab moet eruitzien als een professioneel gemaakt leerplatform. Deze standaard gaat over stilstaand beeld en hoort bij dezelfde ronde als de audit [afbeeldingen](afbeeldingen.md). Alles wat beweegt, valt onder [animaties](animaties.md). Bron: de aanvulling *Beeldkwaliteit, AI-kenmerken en visuele geloofwaardigheid* van JT. Alle regels zijn nieuw.

## Regels

| Nr. | Regel | Bij afwijking |
|---|---|---|
| Q1 | Anatomie, perspectief, materiaal en techniek zijn geloofwaardig. | B |
| Q2 | Er zijn geen misvormde of betekenisloze details, losse onderdelen of neptekst. | B |
| Q3 | Het beeld is rustig en professioneel afgewerkt. | B |
| Q4 | De beelden binnen een app passen bij elkaar in stijl, kleur, detail en standpunt. | B |
| Q5 | Er is genoeg variatie in personen, situaties en standpunten. | C |

Leert een leerling er iets verkeerds van, dan is het altijd een A-punt.

**Beoordeel wat je ziet, niet of het AI lijkt.** Gebruik van AI is geen fout. Een zwakke foto krijgt ook een lage score. Een AI-detector is geen bewijs voor de herkomst, en uiterlijke kenmerken alleen zijn dat ook niet.

## Waar let je op?

- **Techniek en ruimte (Q1, Q2):** leidingen en kabels die nergens heen gaan, zwevende onderdelen, onderdelen die in elkaar overlopen, onmogelijke constructies, verkeerde verhoudingen. Kijk hier extra goed naar bij de bètavakken en techniek.
- **Mensen (Q1, Q5):** handen, ogen, tanden, houding, steeds hetzelfde gezicht, stereotypen.
- **Materiaal (Q1, Q3):** wasachtige huid, plastic glans, glas of water dat niet op glas of water lijkt.
- **Licht en kleur (Q3):** gloed, dramatisch licht, felle kleuren, HDR-effect, schaduwen die niet kloppen.
- **Compositie (Q3):** onnodige onscherpte, versiering, spektakel zonder nut. Een voorwerp recht in het midden is geen fout; voor uitleg is dat vaak het duidelijkst.
- **Samenhang (Q4):** een terugkerende persoon of een terugkerend voorwerp ziet er steeds hetzelfde uit. Een stijlwissel heeft een didactische reden.

## Wat past bij welk beeld?

| Soort beeld | Gewenst |
|---|---|
| Practicumfoto | Natuurgetrouw en herkenbaar |
| Technische illustratie | Functioneel, kloppend en helder |
| Biologische illustratie | Anatomisch juist en duidelijk |
| Schoolboekillustratie | Rustig en doelgericht |
| Historische illustratie | Passend bij de periode |
| Aardrijkskundig beeld | Geloofwaardig landschap |
| Spel | Karaktervol en consistent |
| Procesdiagram | Overzichtelijk en logisch |
| Tegel | Herkenbaar en onderscheidend |

Een vereenvoudigd of gestileerd beeld is niet automatisch zwak.

## Score

| Score | Betekenis | Actie |
|---|---|---|
| 5 | Professioneel en overtuigend | Behouden |
| 4 | Goed, hooguit kleine punten | Behouden |
| 3 | Bruikbaar, kan zichtbaar beter | Op een korte lijst in het rapport |
| 2 | Meerdere storende punten | Bewerken of vervangen, in het issue |
| 1 | Misleidend of onbruikbaar | Als eerste vervangen, in het issue |

De score staat los van de letter. Een mooi beeld kan een A-fout bevatten.

**IJkpunt:** JT geeft eerst zelf een score aan ongeveer 15 beelden. Vergelijk daarmee. Zolang die scores er niet zijn, is een score voorlopig (#2208).

**Scores bewaren** in `controles/afbeeldingen/register-notities.json`, bij de controlecode (SHA-256) van het bestand. Een ongewijzigd beeld hoeft dan niet opnieuw.

## Zo controleer je

1. Alle nieuwe en gewijzigde beelden, plus het kwart van deze ronde. Begin met technische en anatomische beelden, tegels en veelgebruikte apps. Examenbeelden tellen niet mee.
2. Bekijk een beeld op de pagina zelf, op 1280 en 390 px. Bekijk beelden uit één app ook naast elkaar.
3. Leg bij score 1 en 2 vast: app en pad, soort beeld en functie, herkomst als die bekend is, wat er mis is, de letter en een voorstel. Voeg een beschrijving voor een nieuw beeld toe als dat nodig is.
4. Zeg in het rapport of het om losse beelden gaat of om een hele app.

## Verbeteren, in deze volgorde

1. Behouden.
2. Kleur of uitsnede bijstellen.
3. Eén fout gericht herstellen.
4. Vervangen door een eigen foto of een vrij te gebruiken beeld.
5. Opnieuw laten maken met de vaste beeldinstructie (#2208).
6. Een nieuwe technische illustratie laten maken.

Voeg geen filmkorrel of foutjes toe om AI te verbergen. Het gaat om een beter beeld. Komt een fout vaker voor, zet hem dan ook in de beeldinstructie.
