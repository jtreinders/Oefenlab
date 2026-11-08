# Drie objecten daadwerkelijk beproefd — NO-GO voor opschaling

**Advies: nader onderzoek. Geen GO voor AI-2D of deze hybride AI+3D-route als algemene assetworkflow.** Alle drie hoofdbeelden halen in de auteursbeoordeling 4/5 op materiaal en licht, maar geen object haalt betrouwbare vier kwartslagaanzichten met vaste constructie, schaal en vloeranker. De bestaande WebP-stoel uit #390 kan afzonderlijk ter beoordeling blijven; deze proef geeft geen productievrijgave voor #390, #391 of #393.

Uitgevoerd op 8 november 2026, na inventarisatie op 7 november, op `research/rekenhuis-ai-assetworkflow-20261107`. Geen reguliere spelcode, catalogus, saves of publicatieworkflows gewijzigd.

[Interactieve vergelijking](../../bronnen/rekenhuis/ai-assetworkflow-pilot/comparison.html) · [Contactblad](../../bronnen/rekenhuis/ai-assetworkflow-pilot/comparison-contact.png) · [Briefs](../../bronnen/rekenhuis/ai-assetworkflow-pilot/prompts/briefs.md) · [Meetgegevens](../../bronnen/rekenhuis/ai-assetworkflow-pilot/measurements/generation-runs.json) · [Productiespecificatie](productiespecificatie.md)

![Echte uitvoer: vier gevraagde richtingen, links beeldreferentie en rechts 3D-referentie](../../bronnen/rekenhuis/ai-assetworkflow-pilot/comparison-contact.png)

## Wat werkelijk is uitgevoerd

`image_gen.imagegen` was beschikbaar en is **tien keer succesvol aangeroepen**: drie transparante hoofdbeelden, drie beeldbewerkingen met telkens drie extra aanzichten op één blad, één herstelbewerking voor de bureauachtergrond en drie bewerkingen met een echte Blender-richtingsreferentie. Ruwe uitvoer en exacte prompts zijn bewaard. De [visuele poort 1](../../bronnen/rekenhuis/ai-assetworkflow-pilot/measurements/gate-1.md) is vóór de extra aanzichten vastgelegd. Hoofdbeelden worden gedeeld tussen de twee routes en tellen niet dubbel als generaties.

Daarnaast zijn drie eenvoudige Blender-modellen echt gebouwd en elk viermaal gerenderd. Ze controleren camera en rotatie; het zijn nadrukkelijk geen nieuwe hoogwaardige bekledingsmodellen op het niveau van #393. De vier bestaande hoogwaardige Blender-stoelrenders uit #393 zijn als aparte kolom meegenomen. Voor bureau en bed bestaat daar geen hoogwaardige Blender-variant. Geen ontbrekende variant is vervangen door een verzonnen render.

De opdracht vraagt onderzoek naar afzonderlijk gegenereerde richtingen. Hier zijn drie vervolgrichtingen **gezamenlijk in een blad** gegenereerd, steeds met hoofdbeeldreferentie. Dit is een verwante productieroute, geen volledige onafhankelijke test van vier losse generaties. Er is ook geen echte depth-/normal-/pose-conditioning-API beschikbaar in de gebruikte tool: de hybride route gebruikt gerenderde RGB-referenties, geen harde geometrische constraints. Dit beperkt conclusies over andere AI- of hybride technieken.

## Broninventarisatie en eerlijke vergelijking

Ontwerpkompas, visuele standaard, aangeleverd bronregister en overdrachten van #390/#393 zijn geraadpleegd. Alleen het goedgekeurde concept, de aangeleverde drie meubelcrops en bestaande Git-assets zijn als beeldbron gebruikt. Geen stock, externe mesh of texture pack. [Broncommits en hashes](../../bronnen/rekenhuis/ai-assetworkflow-pilot/reference/sources.json) en [volledig herkomstmanifest](../../bronnen/rekenhuis/ai-assetworkflow-pilot/measurements/provenance.json) staan bij de proef. Het aangeleverde bronpakket is onderzoeksreferentie; maker/licentie zijn niet vastgesteld en er wordt geen nieuwe openbare hergebruiklicentie geclaimd.

| Familie | Bestaande SVG | Bestaande WebP #390 | Hoogwaardige Blender #393 | Nieuwe proef |
|---|---|---|---|---|
| Stoel | Vier main-assets | Vier echte WebP's | Vier echte renders | Hoofdbeeld, twee routes met drie extra views, eenvoudige 3D-basis |
| Bureau + monitoren | Bureau en monitoren zijn **losse** vier-view assets; HTML toont bureau | Niet aanwezig | Niet aanwezig | Samengestelde onderzoekscompositie in beide AI-routes en 3D-basis |
| Bed | Vier SVG's uit `gaming-trial` op #390; ontbreekt op main | Niet aanwezig | Niet aanwezig | Beide AI-routes en 3D-basis |

SVG en WebP zijn formaten, geen productietechnieken. Nieuwe WebP-exports van AI-beelden zijn geen onafhankelijke kwaliteitsbaseline. Bestaande bureau-SVG bevat geen drie schermen; daarmee is geen gelijkwaardige werkplekvergelijking bewezen. De losse monitor-SVG's zijn wel geïnventariseerd en bewaard.

De kaarten gebruiken dezelfde bronpixelschaal. AI-hoofdbeelden zijn voor presentatie geregistreerd op de zichtbare hoogte van de SVG-stoel of breedte van bureau/bed in aanzicht 0. De drie vervolgcellen delen per blad één schaalfactor, zonder afzonderlijk passend maken of vervormen. Ruwe bladen blijven zichtbaar. Vloerregistratie is geschat via de onderkant van de alpha-bbox; **geen gevalideerd geometrisch anker**. Viewnummers zijn bronindices/aangevraagde yaw, geen garantie dat legacy-SVG en AI exact dezelfde fysieke kijkrichting tonen. De basis heeft een echte vaste 2:1-camera en pivot.

De bronmaten verschillen bovendien inhoudelijk: stoel 1×1/hoogte 88; bestaand bureau 2×1/65 plus losse monitoren 2×1/100; bed uit #390 1×2/68. De brede nieuwe bedillustratie heeft onderzoeksenvelop 2×3, de bureaucompositie 2×2. Dat zijn **geen nieuwe catalogusmaten** en juist extra redenen voor NO-GO als direct inzetbare assets.

## Visuele meting en correcties

Rubric 1–5: 1 schematisch, 2 onvoldoende, 3 verzorgd prototype, 4 benadert concept, 5 doel bereikt. Scores zijn van de uitvoerende auteur op ruwe beelden en echte Chromium-vergelijkingen. Onafhankelijke gebruikersbeoordeling is **niet uitgevoerd**. Geen automatische kwaliteitsacceptatie.

[Volledige scorematrix](../../bronnen/rekenhuis/ai-assetworkflow-pilot/measurements/scores.csv), met silhouette, materiaal, licht, detail, rotatieconsistentie, schaal en mobiele leesbaarheid voor alle beschikbare varianten.

| Object/route | Silhouette | Materiaal | Licht | Detail | Rotatie | Schaal | Mobiel |
|---|---:|---:|---:|---:|---:|---:|---:|
| Stoel AI-2D | 4 | 4 | 4 | 4 | 2 | 3 | 4 |
| Stoel AI + 3D-referentie | 4 | 4 | 4 | 4 | 3 | 3 | 4 |
| Bureau AI-2D | 4 | 4 | 4 | 4 | 2 | 2 | 4 |
| Bureau AI + 3D-referentie | 3 | 4 | 4 | 4 | 2 | 3 | 4 |
| Bed AI-2D | 4 | 4 | 4 | 4 | 2 | 2 | 4 |
| Bed AI + 3D-referentie | 4 | 4 | 4 | 4 | 3 | 3 | 4 |

- **Stoel:** leernerf, rode bolsters en zachte kussens zijn overtuigender dan main-SVG. In de beeldroute draait de rug veel sterker dan de vrijwel gelijkblijvende vijfster; exacte 90°-stappen ontbreken. Geometrische referentie maakt de twee achterrichtingen duidelijker, maar wielvoet, band/gesp, armsteunen en rugdetails zijn geen bewezen doorlopende constructie. #393 scoort wel 5 op geometrische rotatie, maar 3 op materiaal/licht; de bestaande #390-WebP blijft circa 4 op materiaal/licht en 3 op rotatie.
- **Bureau:** drie schermen en korte tafelsteunen zijn in de hoofdillustratie leesbaar. Eerste extra-view-blad had wit/grijs vrijwel over het hele doek (alpha min 116, max 254): één echte image_gen-correctieronde leverde transparantie. Beeldroute levert front/zij/achter in ongelijkmatige hoeken. Hybride route toont twee echte achterrichtingen, maar trekt de monitoropstelling vrijwel recht en verandert L-blad/ladefronten ten opzichte van het hoofdbeeld. Dat is geometrische ontwerpdrift, geen geslaagde rotatie.
- **Bed:** echte stofnuances, naden en plooien verbeteren de grote vlakken tegenover SVG. Beeldroute levert een vrijwel recht achteraanzicht en wisselende proporties. Hybride route volgt de twee achterrichtingen beter; hoofdbordocclusie en kussenkleuren zijn plausibel, maar de breedte, paneelverdeling en plooien sluiten niet aantoonbaar exact op het hoofdbeeld aan. Hoofdbeeld had al dwarsbanen in plaats van de gevraagde lengtebanen; die identiteit is in de viewprompts bewust behouden.

Geen handmatige pixelretouche of CAD-remodellering van de AI-uitvoer. Wel expliciete menselijke/agentbeslissingen: drie briefs en hoofdbeeldselecties, poortbeoordeling per object, één bureau-alpha-herstel, drie geometrische herproeven, presentatie-registratie en scorebeoordeling. Dit is geen gemeten arbeidstijd van een menselijke illustrator. De geometrische herproeven zijn per object één herstel-/onderzoeksronde; alle eerdere beelden blijven bewaard. Blender had één technische herstelronde (denoiser ontbreekt) en één bureaumodelcorrectie (coplanaire overlap); die tellen apart van AI-herwerk.

## Tijd, bytes en totale productiekosten

Gemeten toolwachttijd is verstreken tijd rond de echte aanroep, inclusief serviceoverhead; zuivere GPU-tijd is niet beschikbaar. Geen gemiddelden of spreiding uit herhalingen gesuggereerd.

| Object | Hoofdbeeld | Views op beeldreferentie | Alpha-herstel | Views op 3D-referentie | AI totaal | Calls |
|---|---:|---:|---:|---:|---:|---:|
| Stoel | 41,9 s | 34,3 s | — | 26,9 s | 103,1 s | 3 |
| Bureau | 39,1 s | 26,2 s | 20,4 s | 27,8 s | 113,5 s | 4 |
| Bed | 29,4 s | 27,7 s | — | 27,3 s | 84,4 s | 3 |

Totaal AI: **301,0 seconden**. De eerste geslaagde simpele Blender-renders duurden samen 3,89 s stoel, 6,29 s bureau en 7,65 s bed; gecorrigeerd bureau 6,23 s extra. Die snelheid betreft kale geometrie op deze CPU, **niet** een hoogwaardige 3D-productie. #393 is bestaand vergelijkingsmateriaal; zijn eerdere ontwikkel-/rendertijd is niet opnieuw gemaakt of als nieuwe meting geboekt. Nieuwe exportduur staat in `manifest.json`.

De geregistreerde productieperiode van briefs tot opgeslagen ruwe output was 07:45:51–07:54:43 UTC: **8m52s inclusief wachttijd en overlappende scriptbouw/rendering**. Inventarisatie, export, verificatie, schrijven en PR-afhandeling komen daar nog bij. Er liep geen afzonderlijke actieve-arbeidstimer; betrouwbare actieve ontwikkeltijd per object is dus **niet gemeten**. Menselijke beoordelings-/correctietijd en werkelijke facturatiekosten ontbreken eveneens. Een precieze arbeidsbesparing zou verzonnen zijn.

**Nul goedgekeurde objecten. Totale productiekosten per goedgekeurd object zijn daardoor niet vast te stellen.** De 29–42 seconden tot een mooi hoofdbeeld zijn geen productietijd tot een inzetbaar vier-view-object. H1 (sneller totaal dan SVG/Blender) is niet bewezen: historische auteursarbeid is niet onder dezelfde condities gemeten. H2 wordt kwalitatief ondersteund voor deze beeldbewerkingsroute, maar niet statistisch bewezen voor onafhankelijk gegenereerde views. H3 is deels aangetoond: validator ving transparantie-/registratierisico's af, maar stijlbijbel plus validator voorkomen semantische drift niet.

| Vier exports per object | AI PNG | AI WebP verliesloos | Hybride PNG | Hybride WebP verliesloos |
|---|---:|---:|---:|---:|
| Stoel | 198.243 B | 138.578 B | 195.675 B | 135.452 B |
| Bureau | 346.477 B | 237.036 B | 284.292 B | 190.690 B |
| Bed | 223.532 B | 133.156 B | 221.701 B | 135.088 B |

640² RGBA is 1.638.400 B gedecodeerd per beeld, 6.553.600 B per viertal, exclusief browseroverhead. Ruwe hoge-resolutiebeelden blijven uitsluitend onderzoeksbron. WebP verkleint deze exports zonder zichtbare RGBA-verliezen; dit verbetert de illustratie zelf niet.

## Technische verificatie en screenshots

[Manifest](../../bronnen/rekenhuis/ai-assetworkflow-pilot/manifest.json): bron, SHA, decoded SHA, bbox, schaalfactor, onderzoeksfootprint, registratie en PNG/WebP. 72 exports: 3 objecten × 3 routes × 4 views × 2 formaten; geen 72 generaties. Alpha-rand, niet-leeg, sRGB-profiel, vier unieke views en verliesloze zichtbare RGBA zijn geautomatiseerd gecontroleerd. Zes paarsgewijze view-differenties per groep staan in `measurements/view-difference.json`. Een verschillende hash of alpha-IoU bewijst **geen** objectconsistentie. Vooral op de hybride stoel zijn in de ruwe uitvoer rode randruis en schaduwspikkels zichtbaar; transparante buitenranden alleen keuren die contourkwaliteit niet goed. Ook de gemeten celbreedtespreiding is een diagnostiek, geen zuivere schaalschatting: oriëntatie verandert de geprojecteerde breedte.

De generieke controles zijn aangepast vanuit #393; de originele validator is bewaard. Zijn stoel-specifieke geometrievoorwaarden zijn niet blind overgenomen. Bij de eerste herhaalde export veranderden alle bestandshashes door de aanmaaktijd in een dynamisch sRGB-profiel. Eén technische exportcorrectie bewaart nu een vast ICC-profiel; de gecontroleerde herhaling leverde 72 byte-identieke exports. Exportreproduceerbaarheid en technische beperkingen staan in de validatiebestanden en README. AI-modelversie en seed worden niet door de tool blootgelegd; geen deterministische AI-hergeneratie geclaimd.

Echte volledige screenshots van alle drie families en beschikbare varianten, Chromium 156, DPR 1, lokale server:

| Breedte | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 390 | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/390-view-0.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/390-view-1.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/390-view-2.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/390-view-3.png) |
| 768 | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/768-view-0.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/768-view-1.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/768-view-2.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/768-view-3.png) |
| 1280 | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/1280-view-0.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/1280-view-1.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/1280-view-2.png) | [beeld](../../bronnen/rekenhuis/ai-assetworkflow-pilot/screenshots/1280-view-3.png) |

Twaalf combinaties: geen paginaoverloop, ontbrekende afbeeldingen of JavaScript-paginafouten. Browsermeting omvat laden en screenshot, geen cold-load-/framebenchmark. Geen fysieke telefoon/tablet, Safari of onafhankelijke leerlingherkenningstest. Materialen en silhouetten blijven op de mobiele proef leesbaar; fijne naden verdwijnen bij kleine schaal. Spelinteractie, saves en carrierfunctie van #391 zijn niet opnieuw onderzocht.

## Besluit en gerichte vervolgstap

**NO-GO voor opschaling; kies nader onderzoek.** Het materiaalprobleem van losse bronillustraties is voor deze drie conceptbeelden verminderd. De hoofdblokkade verschuift naar vaste geometrie en controleerbare productiekosten. Deze RGB-referentieroute is geen voldoende 3D-constraint.

Een volgende beperkte proef zou één en hetzelfde bed of bureau vanaf het begin op vaste geometrie moeten houden: eerst hoofdbeeld én geometrische cameraregistratie vastzetten, daarna echte depth/normal-conditioning of materiaalprojectie testen en alle vier views op onderdeelidentiteit beoordelen. Meet actieve arbeid, alle afgewezen generaties, correcties en goedkeuring afzonderlijk. Vergelijk die volledige route met één even grondig uitgewerkt 3D-model. De gebruiker beoordeelt de vier richtingen onafhankelijk vóór catalogusuitrol. Dit is een voorstel, geen reeds uitgevoerde proef of vrijgave.
