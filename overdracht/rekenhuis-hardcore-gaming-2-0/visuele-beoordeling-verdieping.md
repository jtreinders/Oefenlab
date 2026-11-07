# Visuele acceptatie — verdiepingsronde

**Nog niet visueel goedgekeurd.** Scores zijn een kritische ontwerpbeoordeling van echte browserbeelden, geen automatische acceptatietest. Schaal: 1 schematisch, 2 onvoldoende, 3 verzorgd prototype, 4 benadert concept, 5 visueel doel bereikt. Geen object krijgt hier 5.

| Object | Voor ronde | Na ronde | Onderbouwing en beperking |
|---|---:|---:|---|
| gaming-chair | 3 | 4 | Zachte kuip, bolsters, naden, lendensteun en metaal; op mobiel duidelijker silhouet. Kleine achteraandetails verdwijnen; generatie is geen metrisch 3D-model. |
| gaming-sofa | 3 | 4 | Afzonderlijke ronde kussens, plooien, stof en poten; vier schuine richtingen. Contactschaduw blijft sober. |
| gaming-desk | 3 | 3 (atelier 4) | Constructie en blad verzorgd; samenhang met apparatuur pas overtuigender in apart atelier. Normale proef heeft nog vloerstandaard. |
| gaming-monitors | 3 | 3 (atelier 4) | In atelier korte tafelsteun en blauw-paarse reflectie op eigen blad, vier bureau- en apparaatrotaties. Scherminhoud blijft grafisch. |
| gaming-pc | 3 | 3 | Meer interne componenten, kaartkoeling, kabel en glasreflectie; nog geen rijke behuizing op conceptniveau. |
| gaming-headset | 3 | 3 | Afzonderlijk op bureaublad in atelier; kleine vorm blijft op telefoon beperkt. |
| gaming-cabinet | 3 | 3 | Staal en plankdetails leesbaar; vakken/accessoires nog blokvormig. |
| gaming-led | 3 | 3 | Gelaagde rode wandnaad en beperkte bron-/vloergloed. Geen fysiek lichtmodel of reflecties op alle buurmeubels. |
| gaming-rig | 3 | 3 | Contactpunten en metalen frame herkenbaar; stoel blijft vector en contrasteert met hybride hoofdstoel. |
| gaming-wall-art | 3 | 3 | E-sportsaccent; eenvoudige emblemen blijven onder conceptkwaliteit. |
| gaming-bed | 3 | 3 | Zachtere kussencontour en stoffering, maar smal model en getekende plooien blijven zichtbaar. |
| gaming-rug | 3 | 3 | Leesbare rustzone en rustige rode lijnen; weinig vezel-/poolwerking. |

## Gerichte verbeterlus

Eerste rasterblad afgewezen: materiaal beter, richtingen fout. Tweede generatie kreeg de bestaande vier SVG-aanzichten als richtingreferentie. Stoel had een witte waas: afgewezen en via image_gen transparant gecorrigeerd. De eerste extractie schaalde objecten onbedoeld te klein doordat zwakke alpha-ruis in de maat viel; in echte A/B-screenshots zichtbaar. Extractie gebruikt nu een alpha-detectiegrens uitsluitend voor de uitsnijmaat. Daarna alle acht beelden opnieuw geëxporteerd en in kamer, vieraanzichtenkaarten, miniaturen en mobiel vastgelegd. De gewone Gaming-proef kiest alleen stoel en bank als WebP; andere objecten blijven vector.

SVG-kussens van bed/race-/bankreserve zijn afgerond met twintig contourpunten en zijkantspecifiek verloop. Pc kreeg kaart-/koeling-/kabeldetails. Wandnaad gebruikt smalle, zwakke gloedlagen. Geen grote kleurvlakken over andere meubels; schermreflectie zit uitsluitend op het eigen bureaublad van het atelier. Geen nieuwe animaties.

## Twee composities

A behoudt de betaalde bestaande voorbeeldplaatsingen; het atelier zet monitoren en headset op het bureau. De rug van de stoel is naar de kijker gericht en de werkplek blijft functioneel. B verschuift/draait stoel en bank voor een opener zicht op de bekleding. Beide zijn echte plaatsingen via `place` en dezelfde twaalf inventarisinstanties; geen ongeldige vloeroverlap. A heeft de voorkeur vanwege werkplekrichting en rustige zones, B helpt materiaalbeoordeling. De bestaande voorbeeldsave wordt niet overschreven en krijgt geen stille herschikking.

## Overblijvende conceptkloof

De hoofdstoel en bank benaderen nu de zachte materiaalrichting. Bed, racezit, kastinhoud en accessoires halen nog geen 4. De kamer mist schilderachtige totaalbelichting en subtiele wederzijdse reflecties. Het goedgekeurde concept bevat rijkere decoratie en een andere schaal/compositie; de bestaande productmaten blijven hier leidend. De normale spelkamer ondersteunt nog geen apparatuur op meubels. De atelierproef bewijst een werkbare lokale relatie, geen voltooide productie-integratie. Daarom blijft #390 open voor beoordeling en is een technische merge geen visuele goedkeuring.
