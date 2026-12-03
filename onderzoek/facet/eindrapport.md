# Eindrapport openbare Facet-examens

**GO onder voorwaarden** voor een eigen digitale examenomgeving. **NO-GO voor automatische productie-import van Facet-inhoud** op basis van deze ronde. Het openbare portaal maakt catalogus- en examenmetadata goed inventariseerbaar. Voor volledige eigen afname zijn aantoonbaar complete item- en beoordelingsdefinities, een ondersteunde distributieroute en schriftelijke hergebruikstoestemming nodig.

| Onderzoeksvraag | Uitkomst |
| --- | --- |
| 1. Hoeveel vermeldingen? | 1.179 unieke openbare catalogusvermeldingen in alle negen groepen. Dit aantal telt ook voorbeeldtoetsen en opgavensets mee. |
| 2. Welke vakken, niveaus en jaren? | 24 verschillende vaklabels. VMBO-bb, -kb, -gl en -tl, havo en vwo. In 1.168 titels staat één herkenbaar jaar. Bereik 2013–2026. Zie de catalogus voor de aanwezige jaren en uitsplitsing. |
| 3. Technische aanlevering? | De SPA haalt catalogus-JSON op. De openbare speler gebruikt een iframe binnen een zoomshell en haalt JSON voor examenmetadata, onderdelen en itemgerelateerde playerdata op. |
| 4. QTI of ander standaardformaat? | Facet gebruikt JSON voor transport. In JSON-velden voor individuele items is QTI 3.0-XML aangetoond, inclusief een QTI-resultaatnamespace. QTI 2.x, IMS CP en pakketconformiteit zijn niet vastgesteld. Het afzonderlijke openbare Cito-aanbod voor papieren CE heeft wel een QTI-distributieroute. |
| 5. Compleet gegevenspakket? | Geen publieke pakketdownload of manifest aangetroffen. De metadata vermeldt een pakketnaam. CvTE documenteert apart inplanbare Facet-packages. |
| 6. Vraagtypen? | QTI-items tonen enkelvoudige keuze, open tekst, inline keuzelijsten, koppelen, hotspot, media en samengestelde interacties. Zie de vraagtypenanalyse voor voorbeelden en onbevestigde categorieën. |
| 7. Hulpmiddelen? | Geluidscontrole, stemkeuze en zoom gezien. Het portaal documenteert ook onder meer markeren, rekenmachine, formulekaart, liniaal en geodriehoek. |
| 8. Vraagteksten automatisch extraheerbaar? | Ja, structureel in de XML-body van gemeten losse items. Volledige dekking en productie-import zijn niet bevestigd. |
| 9. Correcte antwoorden extraheerbaar? | Ja, correcte antwoorden zijn aantoonbaar aanwezig voor sommige interacties via QTI-`correct-response`. De proef heeft alleen de aanwezigheid geregistreerd. Dekking over alle vragen en rechten op overname zijn onzeker. |
| 10. Volledige beoordelingsregels extraheerbaar? | In gemeten items is QTI-`response-processing` aanwezig. De volledigheid, uitvoerbaarheid buiten Facet en dekking over het examen zijn niet aangetoond. |
| 11. Media afzonderlijk toegankelijk? | Ja voor afzonderlijk geladen spelersgeluid. Item-XML bevat ook mediakoppelingen en objecten. De volledige collectie vraagmedia en de bijbehorende rechten zijn niet vastgesteld. |
| 12. Wat ontbreekt? | Volledige itemdekking, alle bron- en mediabestanden, bewezen scoring, interactie-equivalentie en een ondersteunde distributieroute. |
| 13. Rechten? | Facet heeft een eigen auteursrechtverklaring met een beperkte uitzondering voor natuurlijk persoonlijk gebruik. Beoordeel bewerking, opslag, verspreiding en bronnen van derden afzonderlijk. |
| 14. Percentage converteerbaar? | Deels uitgelezen 16 van 315 vragen (5,1%), plus 12 overige XML-items. Volledig afspeelbaar gevalideerd 0%. De begrensde proef meet dekking, geen bovengrens voor conversie. [Proefextractie](analyse/extractieresultaten.md) |
| 15. Zelf bouwen? | Vaste en versieerbare examenopbouw, importvalidatie, adapters, ontbrekende editors, gecontroleerde examennavigatie en eventuele docentafname en analyse. |
| 16. Hergebruiken binnen Toetslab? | Bank- en vraag-ID's, leerdoelen en classificatie, diverse invoer- en scoringscomponenten en generatie van stabiele vraagmomentopnamen. |
| 17. Strategie? | Eerst een eigen synthetische model- en afnameproef, daarna import van een expliciet toegestaan pakket. Maak een officiële route en schriftelijke toestemming voorwaarden voor Facet-productie-import. |

[Catalogus](catalogus/examens.md) · [Technische architectuur](analyse/technische-architectuur.md) · [Haalbaarheid](analyse/haalbaarheidsanalyse.md) · [Gebruiksrechten](analyse/gebruiksrechten.md) · [Ontwikkelplan](ontwikkelplan.md)
