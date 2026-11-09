# Grammaticlab — overdracht fase 6

## Actueel: uitwerking met het aangeleverde bronnenpakket

De vier bestanden uit `grammaticalab_codex_bronnenpakket.zip` zijn gelezen en bewaard
onder [bronbriefing-2026-11-09](../bronnen/grammaticalab/bronbriefing-2026-11-09/LEESMIJ.md).
De oorspronkelijke PDF's ontbreken; de compacte analyse is gebruikt zonder
letterlijke boekteksten, boekvoorbeelden of de genoemde ruwe extractie te importeren.

De negen basisuitlegmodules werken op 1F, 2F en 3F: herkennen, toepassen en
beredeneren. Per cel zijn twee eigen interactieve ontledingen en gerichte
controlefeedback beschikbaar. Niveaukeuze, antwoorden en geopende voorbeelden
blijven bij wisselen bewaard. De oude uitleginspectie en oefenstromen blijven werken.
De acht eerdere uitbreidingsuitlegmodules blijven beschikbaar. Woordvorming en
modaliteit zijn aparte, niet door de leerlingapp geladen voorstellen met eigen
antwoordmodellen en vrijgavevoorwaarden.

Het generatorprofiel `source-v1` gebruikt meer situaties, minder kenmerken en
frequentiebepalingen, expliciete antecedenten, veilige meervoudige terugverwijzing
en logischere vervolgacties. Het klassieke profiel blijft reproduceerbaar.
Nieuwe kernrecords hebben versie `scenario-nl-4` en `candidate-only`; ook na
technische validatie blijven ze geblokkeerd voor de productie-export. De nieuwe
uitbreidingseditie heeft eigen annotaties en blijft `review-only`.

[Inhoudsmatrix, generatorrapport en kwaliteitscontrole](../bronnen/grammaticalab/bank/phase6-source/RAPPORT.md).
[50 blinde docentbeoordelingszinnen](../bronnen/grammaticalab/bank/phase6-source/BLIND-50.md).
[Machineleesbaar blind formulier](../bronnen/grammaticalab/bank/phase6-source/blind-50.json).
[Aparte antwoordsleutel](../bronnen/grammaticalab/bank/phase6-source/antwoorden-50.json).
[Antwoordmodeltestrapport](../bronnen/grammaticalab/bank/phase6-source/TESTRAPPORT.md).

200 nieuwe teksten: 150 kernzinnen over alle 27 onderwerp/niveaucellen en alle
60 constructies, plus 50 uitbreidingszinnen. De tekstgerichte onafhankelijke
afleiding bevestigt alle 2.100 antwoordsets; geen verschillen. Auteur en
beoordelaar zijn dezelfde, dus geen blinde tweede modelreview. 193 teksten zijn
inhoudelijk bruikbaar voor verdere review; zeven twijfelgevallen zijn uitgesloten
van die lijst. Er zijn geen nieuwe docentbesluiten. 47 teksten vallen bovendien
buiten de bestaande veiligheidswoordenbank. Alle 200 blijven buiten de leerlingexport.

De 10.000 historische records, 370 eerdere AI-beoordelingen, 100 voorlopig
docentgoedgekeurde zinnen en hun hashes/statussen zijn behouden. Geen productie-export,
veiligheidswoordenbank, andere labs, gedeelde sitebestanden of workflows gewijzigd.

Vervolg: beoordeel eerst blind de 50 teksten, open daarna de aparte antwoordsleutel,
leg vijf afzonderlijke besluiten vast en behandel de resterende twijfelgevallen in
een nieuwe batch. Een latere leerlingintegratie vereist een afzonderlijke migratie,
veiligheidscontrole en expliciete vrijgave. Browsercontrole alleen na afzonderlijke
opdracht, conform AGENTS.md. PR #420 blijft concept; niet mergen of publiceren.

## Historische eerste fase-6-ronde zonder bronbriefing

De eerdere set van 200 (80 bestaande-generatorzinnen en 120 uitbreidingen), 50
selectierecords en beoordelingen staat ongewijzigd onder
[bank/phase6](../bronnen/grammaticalab/bank/phase6/RAPPORT.md). Die ronde had 164
inhoudelijk bruikbare teksten en 36 twijfelgevallen; dit zijn geen aantallen van
de nieuwe bronbatch. De [fase-5-overdracht](GRAMMATICALAB-FASE5.md) en de daarbij
behorende 900 historische antwoordmodellen blijven eveneens geldig en bewaard.
