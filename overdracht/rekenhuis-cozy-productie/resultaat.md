# Cozy & Nature — complete speelbare kamer

Alle tien bestaande artikelen staan in een eigen interactieve kamer. Geen prijzen, artikelen, footprint, saveversie of gewone spelregels gewijzigd. Branch `production/rekenhuis-cozy-compleet-20261108`, zelfstandig vanaf main; Gaming en de pipeline-PR hoeven niet eerst gemergd te worden.

Start `python3 -m http.server 8000 --directory site` en open **http://localhost:8000/wiskunde/rekenhuis/cozy-room.html**. Selecteer via kamer of keuzelijst; draai, sleep, klik een vrije tegel of gebruik kolom/rij. Opbergen, terugplaatsen, herladen, export/import en vergelijken met dezelfde bestaande kamer zijn beschikbaar. De kamer bewaart uitsluitend `rekenhuis_productie_cozy-nature_v1`. Geblokkeerde/beschadigde opslag blijft intact en biedt een speelbare vensterproef met export.

## Alle artikelen

| ID | Besluit |
|---|---|
| chair | Nieuw direct AI-beeld: warm eiken, afgeronde sage bekleding |
| desk | Nieuw direct AI-beeld: zichtbare houtnerf, lade en vier poten |
| plant | Nieuw direct AI-beeld: rijk groen en terracotta |
| bed | Nieuw direct AI-beeld: eenpersoonsbed, plooien, linnen en eiken |
| cabinet | Nieuw direct AI-beeld: houtnerf, boeken, keramiek en groen |
| sofa | Nieuw direct AI-beeld: zachte armen, linnen, ronde sage kussens |
| side-table | Nieuw direct AI-beeld: rond eiken blad en drie poten |
| lamp | Nieuw direct AI-beeld: geplooide kap, messing, warme tinten |
| rug | Bestaande geweven proefillustratie behouden |
| wall-art | Bestaande botanische proefillustratie behouden |

De bestaande hoogwaardige goedgekeurde conceptplaat is als stijlreferentie hergebruikt. Eén nieuwe transparante generatie levert voor- en achterzijden voor acht meubels. [Bron](../../bronnen/rekenhuis/productie/cozy-nature/voor-achter-bron.png), [prompt](../../bronnen/rekenhuis/productie/cozy-nature/prompt.txt), [specificatie](../../bronnen/rekenhuis/productie/cozy-nature/spec.json), [manifest](../../site/wiskunde/rekenhuis/assets/cozy-production/manifest.json). Vier bruikbare richtingen via twee bronnen plus spiegeling; geen Blender. Eén visuele correctieronde: vloercontactschaduwen na beoordeling van de complete kamer. Bestaande vloer, raam, warmlichte wanden en vensterplanten blijven uit de Cozy-proef.

## Voor en na

| Breedte | Voor | Na |
|---|---|---|
| 390 | [Kamer](../../bronnen/rekenhuis/productie/cozy-nature/screenshots/voor-390.png) | [Kamer](../../bronnen/rekenhuis/productie/cozy-nature/screenshots/na-390.png) |
| 768 | [Kamer](../../bronnen/rekenhuis/productie/cozy-nature/screenshots/voor-768.png) | [Kamer](../../bronnen/rekenhuis/productie/cozy-nature/screenshots/na-768.png) |
| 1280 | [Kamer](../../bronnen/rekenhuis/productie/cozy-nature/screenshots/voor-1280.png) | [Kamer](../../bronnen/rekenhuis/productie/cozy-nature/screenshots/na-1280.png) |

Dit zijn echte Chromium-screenshots van dezelfde fixture en camera. Het overzicht onder de kamer toont alle tien artikelen met vier beelden. Wanddecoratie behoudt twee toegestane rotaties; bij draaien zoekt de bediening een vrije positie op de andere wand en houdt de gewone plaatsingsregels aan.

## Techniek en verificatie

De gedeelde proefkamer gebruikt echte `newGame`, rekenbeloningen, `buy`, `place`, `store` en gewone export/importvalidatie. Alleen de proefrenderer krijgt een expliciete alternatieve beeldresolver; de standaardrenderer blijft zijn bestaande resolver gebruiken. De catalogus en reguliere spelprofielen zijn ongewijzigd. Geen externe runtime, modelserver, CDN of hostingwijziging.

Chromium 156 op 390/768/1280: alle tien artikelen plaatsen, selecteren, alle toegestane rotaties, opbergen, terugplaatsen, herladen en echte bestandsexport/import geslaagd. Gewone save bytegelijk; geen pagina-/HTTP-fouten, externe verzoeken of overloop. Beschadigde/geblokkeerde opslag intact en speelbaar. [Resultaten](../../bronnen/rekenhuis/productie/cozy-nature/browser-results.json). Twee aanvullende modeltests controleren complete betaalde fixtures, gewone-save-isolatie, beschadigde opslag en atomair afwijzen van ongeldige plaatsing (Cozy én Urban-presentatiecontract). Herhalen: `node bronnen/rekenhuis/productie/acceptance.cjs` bij draaiende server; `node --test bronnen/rekenhuis/productie/style-room.test.mjs`.

## Bekende beperkingen

Kleine verschillen tussen AI-richtingen en belichting door spiegeling. De stoel is de bestaande ID `chair`, met een rijkere houten/gestoffeerde uitvoering; geen nieuwe stoelsoort of prijs toegevoegd. Schaduwen zijn vaste zachte spelcontacten, geen fysieke globale belichting. De kamerafwerking is vast. Chromium/touch-emulatie getest, geen fysieke telefoons of Safari. Visuele goedkeuring blijft bij de gebruiker. Niet gemergd of gepubliceerd.

Definitieve controles: 101/101 bestaande modeltests plus twee gerichte fixture-/opslagtests groen; 32 lossless WebP-aanzichten bytegelijk bij herexport; 46 browsermodules actueel; algemene sitecontrole Alles in orde. De eerste extra test ontdekte dat Urban geen gewone opgeslagen kamerstijl is; de gedeelde fixture bewaart daarom conform de bestaande Urban-proef het Cozy-savecontract en past Urban uitsluitend in de presentatie toe. Geen opslagvalidatie versoepeld.


Laatste samenloopcontrole: alle vijf stijlkandidaten combineren zonder conflicten met actuele main `21595e06`; 116 modeltests groen, 60 browsermodules actueel, sitecontrole Alles in orde. Dezelfde gedeelde renderer is in Gaming/Cozy/Urban/Retro opgenomen. Een aanvullende korte-klikfout door pointercapture is opgelost; definitieve browseracceptatie op 390/768/1280 bevestigt ook echte muis-/aanraakselectie per artikel naast toetsenbordselectie. Zie [centraal opleverrapport](https://github.com/jtreinders/Oefenlab/blob/production/rekenhuis-pipeline-inventaris-20261108/overdracht/rekenhuis-productie/oplevering.md).
