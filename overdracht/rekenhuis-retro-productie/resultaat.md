# Retro Arcade — zelfstandige publicatiekandidaat met behouden #407-beelden

Deze kandidaat hergebruikt de volledige gekozen beeldlevering uit #407, zonder nieuwe AI-generatie. De drie bestaande artikelen `sofa`, `desk` en `gaming-pc`, hun twaalf WebP-aanzichten, twee materiaaltexturen, originele bronnen en exportscript blijven bytegelijk aan #407. Er wordt geen nieuwe cataloguscollectie of arcadekast verzonnen.

## Openen

Branch `production/rekenhuis-retro-kandidaat-20261108`. Start `python3 -m http.server 8000 --directory site` en open **http://localhost:8000/wiskunde/rekenhuis/retro-room.html**. Alle drie artikelen zijn te kiezen, draaien, slepen, plaatsen, opbergen en opnieuw plaatsen. De kamer gebruikt echte aankopen, plaatsingsregels en savevalidatie. Herladen en echte export/import werken. Eigen sleutel `rekenhuis_productie_retro_v1`; gewone save en oorspronkelijke #407-proefsave blijven apart.

De oorspronkelijke #407 blijft het bron- en historische opleverdossier. Deze nieuwe kandidaat voert dezelfde beelden uit via een zelfstandige pagina en gedeelde optionele rendererfuncties. Daardoor hoeft de Retro-flag niet met de Gaming-flag in `app.mjs` te concurreren en kan deze stijl onafhankelijk van Gaming/Cozy/Urban worden beoordeeld. Deze PR vervangt voor deze productieopdracht de noodzaak om daarnaast #407 te mergen; #407 is niet gesloten of gewijzigd.

## Behouden artikeloverzicht

| ID | Bron en richtingen |
|---|---|
| sofa | Originele rijke ribfluwelen bank uit #402, AI-achterzijde uit #407; twee bronnen plus spiegeling |
| desk | Origineel walnoten bureau uit #402, AI-achterzijde uit #407; twee bronnen plus spiegeling |
| gaming-pc | Originele petrol/messing-pc uit #402, AI-achterzijde uit #407; twee bronnen plus spiegeling |

De vaste kamerafwerking gebruikt de bestaande walnoot- en wanduitsneden uit #407, warme verlichting, lichtbakken en contactschaduw. Dit zijn presentatieonderdelen, geen extra koopbare artikelen. Geen Blender. Bronherkomst en oorspronkelijke beperkingen uit #402/#407 blijven gelden.

## Werkelijke voor/na-beelden

| Breedte | Voor | Na |
|---|---|---|
| 390 | [Kamer](../../bronnen/rekenhuis/productie/retro/screenshots/voor-390.png) | [Kamer](../../bronnen/rekenhuis/productie/retro/screenshots/na-390.png) |
| 768 | [Kamer](../../bronnen/rekenhuis/productie/retro/screenshots/voor-768.png) | [Kamer](../../bronnen/rekenhuis/productie/retro/screenshots/na-768.png) |
| 1280 | [Kamer](../../bronnen/rekenhuis/productie/retro/screenshots/voor-1280.png) | [Kamer](../../bronnen/rekenhuis/productie/retro/screenshots/na-1280.png) |

Dezelfde fixture en camera; voor toont de bestaande gewone beelden/kamerafwerking, na toont de behouden Retro-afwerking. Geen nieuwe visuele correctieronde op de beelden uit #407. Het bronexportscript is opnieuw uitgevoerd en alle bestaande exportbytes bleven gelijk.

## Verificatie en beperkingen

Chromium op 390/768/1280: drie artikelen plaatsen, selecteren, vier rotaties, opbergen/terugplaatsen, herladen en echte bestandsexport/import. Gewone save bytegelijk; geen pagina-/HTTP-fouten, externe verzoeken of overloop. Geblokkeerde/beschadigde proefopslag blijft intact met werkende vensterproef. [Machinebewijs](../../bronnen/rekenhuis/productie/retro/browser-results.json); herhaal met `node bronnen/rekenhuis/productie/retro/acceptance.cjs` bij draaiende server.

Kleine geometrie-, naad- en lichtverschillen tussen AI-richtingen en spiegelingen blijven zoals in #407. De pc heeft de bestaande retro-radioachtige voorzijde; geen nieuw ontwerp aan begonnen. Alleen drie vastgestelde hergebruikte IDs; geen complete nieuwe Retro-winkel met verzonnen prijzen. Geen fysieke telefoons of Safari getest. Niet gemergd of gepubliceerd.

Definitieve controles: 101/101 bestaande modeltests groen; 47 browsermodules actueel; algemene sitecontrole Alles in orde. Alle zestien exportbestanden (twaalf meubelbeelden, twee materialen, manifest en ES-module) zijn bytegelijk aan PR #407 gecontroleerd.


Laatste samenloopcontrole: alle vijf stijlkandidaten combineren zonder conflicten met actuele main `21595e06`; 116 modeltests groen, 60 browsermodules actueel, sitecontrole Alles in orde. Dezelfde gedeelde renderer is in Gaming/Cozy/Urban/Retro opgenomen. Een aanvullende korte-klikfout door pointercapture is opgelost; definitieve browseracceptatie op 390/768/1280 bevestigt ook echte muis-/aanraakselectie per artikel naast toetsenbordselectie. Zie [centraal opleverrapport](https://github.com/jtreinders/Oefenlab/blob/production/rekenhuis-pipeline-inventaris-20261108/overdracht/rekenhuis-productie/oplevering.md).
