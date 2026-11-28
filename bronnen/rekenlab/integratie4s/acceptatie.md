# Rekenlab 4S · leerlingroute op generator 2.17.0

De acht ontwerpdoelen komen uit [#653](https://github.com/jtreinders/Oefenlab/issues/653).
De bronmatrices voor [pakket A](../bouwronde4s-a/acceptatiematrix.md) en
[pakket B](../bouwronde4s-b/acceptatiematrix.md) leggen de inhoudelijke
beoordeling, voorkennis en tien vormen per vaardigheid vast. De twee bron-PR's
zijn [#696](https://github.com/jtreinders/Oefenlab/pull/696) en
[#697](https://github.com/jtreinders/Oefenlab/pull/697).

| Teller | Uitgangsstand 2.16.0 | Kandidaat 2.17.0 |
| --- | ---: | ---: |
| Actieve runtimevaardigheden | 86 | 94 |
| Actief binnen broncontract | 43 | 51 |
| Gedeeltelijk actief | 23 | 23 |
| Gedeeltelijke runtimeoverlap | 25 | 25 |
| Bronprototype | 5 | 5 |
| Ontbreekt | 66 | 58 |
| Ontwerpdoelen | 162 | 162 |

## Leerlingroute en technisch bewijs

De bestaande werker genereert alle 80 tier-vormcombinaties. Ieder model geeft
alleen de leerlinggegevens aan de pagina door. De centrale corrector
beoordeelt benoemde velden exact. Bij ontleden bepaalt de gekozen snede
welke deeloppervlakten moeten kloppen. Het eerste antwoord, de hulp en
eventuele verbeterpogingen volgen de bestaande G1/G2/G3-route. De nieuwe
signalen onderscheiden de gevraagde handelingen. G2 vraagt steeds twee
verschillende zelfstandige inhoudsgevallen per signaal. Een draaiing of
andere volgorde van de fiches telt daarbij niet als andere inhoud. Bij G3
moeten de opgaven opnieuw zijn uitgegeven en tijdens de herhaling zijn
gemaakt.

De digitale tijd krijgt twee cijfers voor uren en minuten. De SVG-klok
beweegt in minuten en bewaart de constructie. Beschrijving van de te lezen
wijzers en aanvullende ruimtelijke meetinformatie registreren hulp.
Gelijke toegankelijke weergaven, zoals tabelkoppen, de kaartmaten en de
gemarkeerde maten in de oppervlaktefiguur, horen bij de opgave.

Het [ijkpunt 2.16.0](../historie/v216-baseline.json) is vóór integratie
vastgelegd op `a954987e540fb683324ab804f77a4d5c2dbe5c00`. Het legt 61.760
vraagmodellen met correcte en onjuiste beoordelingen en 86 hervatbare
sessies vast. De oude fixture en cohorten behouden hun eigen versies.
De productieproef herhaalt beide browsers op 390 en 1280 px. De
daadwerkelijk geslaagde CI op de integratiecommit bepaalt de vrijgave.

Bij het selecteren van lange antwoordtekst kon WebKit de inhoud breder
tekenen dan het scherm. Het scrollbereik kromp daardoor en Controleer viel
buiten het bereik van de tik. Het label houdt de overlopende tekst binnen
het veld en houdt ruimte voor de focusrand. De productieproef meet de
paginabreedte ook na het invullen en tikt op de mobiele knop.

De volgende acht prioriteiten staan in [#698](https://github.com/jtreinders/Oefenlab/issues/698).
De leerlingproef en de registratie van praktijkbevindingen staan in
[#699](https://github.com/jtreinders/Oefenlab/issues/699).
