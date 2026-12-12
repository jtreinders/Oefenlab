# Schaallab — beeldpilot voor twaalf schaalgebieden

Status: **productiebriefing, nog geen goedgekeurde beeldassets**. Gebaseerd op `BEELD-EN-SCHAALCONTRACT.md` en `TESTRAPPORT.md`. Deze briefing autoriseert geen publicatie of massaproductie.

## Doel
Toets met twaalf uiteenlopende objecten of realistische, transparante beelden in de bestaande schaalmotor bruikbaar zijn. Geen bestaande schets vervangen voordat de nieuwe asset op desktop én mobiel visueel is beoordeeld. Objecten uit deze lijst zijn **proefkandidaten**, niet automatisch al aanwezig in de catalogus.

| Gebied | Proefobject | Beeldtype | Meetdefinitie / wetenschappelijke eis | Grootste beeldrisico |
|---|---|---|---|---|
| 1 Deeltjes/atomen | Waterstofatoom | Wetenschappelijk model van elektronenwaarschijnlijkheid, géén foto | Karakteristieke maat, geen scherpe atoomrand | Misleidende bol- of planeetbaan |
| 2 Moleculen | DNA-dubbele helix | Moleculair 3D-model | Diameter B-DNA circa 2 nm; uiteinden mogen niet suggereren dat lengte vastligt | Perspectief en onjuiste breedte |
| 3 Virussen | Coronavirus | Wetenschappelijk verantwoorde 3D-illustratie | Virusdeeltje circa 100 nm; maat inclusief uitsteeksels expliciteren | Onjuiste spike-verhoudingen |
| 4 Cellen | Rode bloedcel | Realistische 3D-medische render | Diameter circa 8 µm, biconcave schijf | Diepte/schaduw verandert schijnbare diameter |
| 5 Kleine objecten | Zandkorrel | Macro-opname of realistische 3D-render | Specifieke voorbeeldkorrel 0,5 mm | Achtergrond, onduidelijke uitsnede |
| 6 Voorwerpen/dieren | Blauwe vinvis | Anatomisch verantwoorde zijaanzicht-render | Voorbeeldlengte 25 m, snuit tot staartpunt | Diagonaal perspectief, uitstekende vinnen |
| 7 Bouwwerken | Eiffeltoren | Realistische orthografische vooraanzicht-render | Hoogte 330 m inclusief antenne | Perspectiefverkorting |
| 8 Geografie | Nederland | Geografisch correct vlak silhouet met optionele terreintextuur | Meet expliciet noord-zuidlengte, niet breedte of diagonaal | Silhouet zonder schaaldefinitie |
| 9 Zonnestelsel | Jupiter | NASA-gebaseerde planetentextuur of natuurgetrouwe 3D-render | Gemiddelde diameter 139.820 km | Schaduw, afplatting en crop |
| 10 Sterren | Zon | NASA-gebaseerde zonneschijf, geen harde rand buiten fotosfeer | Fotosferische diameter circa 1,393 miljoen km | Corona verwarren met diameter |
| 11 Sterrenstelsels | Melkweg | Artist impression of gegevensgebaseerde bovenaanzichtvisualisatie | Diameter stellaire schijf circa 100.000 lichtjaar, diffuse grens | Fictieve foto van buiten de Melkweg |
| 12 Kosmos | Waarneembaar heelal | Schematisch model met duidelijke legenda | Huidige diameter circa 93 miljard lichtjaar, geen fysiek object | Misleidende 'foto' of harde bolgrens |

## Technisch contract per asset
- Transparante PNG of WebP, strak uitgesneden, geen ingebakken tekst; bij niet-fotografeerbare concepten een duidelijk als model gemarkeerde illustratie.
- Productiebestand bij voorkeur 1024–2048 pixels over de langste objectmaat; webvarianten op 512 en 1024 pixels, met aantoonbaar verschil in bestandsgrootte en kwaliteit.
- Silhouet en meetmaat expliciet: bij lengte/hoogte is de gemeten richting leidend. Geen cirkelvormige crop voor lange objecten.
- Verplichte metadata: `id`, `src`, `maker`, `licentie`, `bron_url`, `bewerkingen`, `maat_soort`, `maat_m`, `beeldtype` (foto, render, model), `alt`.
- Geen hotlink naar een externe bron als definitieve asset. Controleer licentie voor hergebruik en afgeleiden, ook bij NASA/ESA/derden.
- De maat van een object mag nooit worden afgeleid uit transparante marges of schaduwen: meetbare uitsnede en een aparte maatlijn zijn vereist.

## Keuringsprotocol
1. Leg voor elk proefobject de betrouwbare maatbron en beeldrechten vast. **Ontbrekende bron of licentie = afkeuren.**
2. Vergelijk het nieuwe beeld met de bestaande proefvorm in het prototype; controleer silhouettextenten en de wetenschappelijke representatie.
3. Screenshot bij minstens drie zoomstanden op 1440×900 en 390×844. Beoordeel herkenbaarheid, scherpte, clipping, labels, schaal en belasting.
4. Controleer bij lengteobjecten de maatlijn onafhankelijk van de beeldverhouding; bij niet-fysieke grenzen expliciet 'model' tonen.
5. Voer de bestaande Playwright- en Node-tests uit en rapporteer regressies.
6. Beoordeel afzonderlijk: **wetenschappelijk correct**, **beeldkwaliteit**, **licentie**, **schaal**, **mobiel**, **performance**. Eén onvoldoende betekent herwerken.
7. Pas na GO op alle twaalf proefobjecten een uitbreidingsbatch van maximaal 25 toe; daarna opnieuw steekproef en performancetest.

## Uitvoeringsvolgorde
Eerst de vier reeds bestaande objecten (rode bloedcel, Jupiter, Aarde en voetbal) met hoogwaardige beelden vervangen; daarna de acht ontbrekende beeldtypen uit de tabel. Aarde en voetbal blijven aanvullende controlegevallen en vervangen de twaalf categorieën niet. Leg originele schetsen vast als terugvaloptie.

## Huidige beperkingen
De browserkeuring in `TESTRAPPORT.md` is uitgevoerd met vier kleine SVG's, niet met hoogwaardige productiebeelden. Screenshots uit die keuring zijn in een Codex-werkruimtepakket genoemd, maar zijn niet automatisch via GitHub beschikbaar. Voor deze pilot is een daadwerkelijk overdraagbare screenshotroute een acceptatievoorwaarde.
