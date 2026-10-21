# Aangeleverde referenties — fase 4C

De opdrachtgever leverde na de eerste concept-PR de boomafbeelding en aanvullende beelden aan en vroeg vervolgens ook het Hardcore Gaming-pakket mee te nemen. Deze bestanden zijn ongewijzigde bron-/ontwerpreferenties, geen vrijgave voor de volledige catalogus. Geen externe licentieclaim toegevoegd. Alleen de nieuwe voorbeeldboom is in deze fase als optionele spelillustratie uitgewerkt.

## Eerste tien foto's

Bestanden in `referenties-4c/`, met rollen, oorspronkelijke resoluties, bytegroottes en SHA-256 in `register.json`. `foto-1.jpg` is de ontbrekende boomreferentie, **325 × 323**, hash `71081f6ee756b4dfb0d0e470b03a2b41f892feac99dd035975fac99175d21544`. De lage resolutie vraagt interpretatie bij het opnieuw illustreren; vergroten alleen maakt geen blad-/bastdetail bij. Het oorspronkelijke conceptbeeld blijft eveneens leidend en is ongewijzigd aanwezig.

Foto 2, 3 en 8 zijn byte-identieke winkelbeelden; de registratie bewaart alle drie aangeleverde bestandsnummers. Foto 6 is een aanvullend overzicht van het landgoed. De andere foto's geven tuin-, sport-, gaming- en UI-richting. Foto's zijn geen achtergrond voor het speelveld. Geïllustreerde prijzen worden niet als economische configuratie overgenomen.

## Extra tuinbeelden en Hardcore Gaming-ZIP

De extra losse kaarten staan, op inhoudshash ontdubbeld, in `aanvullende-referenties/`. Alle dertien aangeleverde fotonamen verwijzen naar hun ongewijzigde opgeslagen bestand via `hardcore-gaming-bronregister.json`. De kaarten tonen onder andere boom, struik, bloemenperk, bank, parasol, ligstoel, vijver en hek, plus tuin/zwembad, kamerindeling en winkelkop. Nieuwe, grotere boom-/materiaalvoorbeelden ondersteunen de beoordeling; geen automatische vervanging van deze andere objectgroepen.

De drie aangeleverde ZIP-exemplaren zijn byte-identiek. Eén ongewijzigde kopie is bewaard als `hardcore-gaming-losse-assets.zip`, SHA-256 **`cba3450c66144a7fd65e057f06fe308145fa950b95ac9e650a96672ada242bdd`**. Inhoud gecontroleerd zonder scripts uit te voeren: **45 bestanden**, namelijk 38 PNG-illustraties, zes JPG-referentie-uitsneden en één LEESMIJ. Het bronregister bevat paden, maten, hashes en transparantiecontrole van iedere PNG. Alle 38 PNG's hebben **nul transparante pixels**. Zij bevatten hun meegeknipte achtergrond en missen vier aanzichten, vloerankers, voetafdrukken en rotatiemetadata. Het pakket zelf beschrijft deze als uitsneden uit een gegenereerde asset-sheet en als stijl-/implementatiereferenties.

Concreet bekeken: het gamingbureau en de kamerillustratie. Zwart/antraciet, rood, koud wit, robuuste apparatuur en materiaalranden sluiten aan op Hardcore Gaming. De paars/blauwe monitorinhoud is een schermbeeld; geen aanleiding om Neon & Cyber met deze collectie samen te voegen. De bestandsnamen `neon_*` in het pakket beschrijven hier rode lichtstrips. De stijl-ID's blijven afzonderlijk.

### Mogelijke aansluiting na goedkeuring van vervolgwerk

| Bron uit ZIP | Bestaand artikel / aandachtspunt |
| --- | --- |
| `meubels/gamingbureau.png` | `gaming-desk`; monitoren en pc zitten in deze uitsnede al bij het bureau. Bij hertekening scheiden om dubbele apparatuur bij combineren te voorkomen. |
| `meubels/gamingstoel.png` | `gaming-chair`; transparante vier aanzichten met gelijk grondcontact nodig. |
| `meubels/bank.png` | `gaming-sofa`; dezelfde bestaande logische afmetingen behouden. |
| `meubels/displaykast.png`, `opbergkasten.png` | Inspiratie voor `gaming-cabinet`; geen nieuwe ID of prijs afleiden. |
| `apparatuur/drie_monitoren.png` | `gaming-monitors`; schermvlakken als onderdeel van het voorwerp, geen hele donkere website. |
| `apparatuur/speaker_pc_tower.png` | Mogelijke inspiratie voor `gaming-pc`; inhoud/benaming eerst controleren. |
| Posters | `gaming-wall-art`; wandmontage en toegestane rotaties blijven leidend. |
| Rode lichtstrips | `gaming-led`; bestaande pauze/reduced-motion-bediening behouden. |
| UI-knoppen / kop | Alleen ontwerpbron. Bediening als toegankelijke HTML-knoppen met tekst, geen klikbare knipplaatjes. |

Bed, nachtkastje en bouwafwerking vormen geen opdracht om nu catalogus-ID's of nieuwe bouwonderdelen toe te voegen. Simracecockpit en losse headsethouder worden door dit pakket nog niet met vier geschikte sprites geleverd. Eerst de boom beoordelen; daarna een afzonderlijke afgebakende uitwerking van gaming-/tuinobjecten.
