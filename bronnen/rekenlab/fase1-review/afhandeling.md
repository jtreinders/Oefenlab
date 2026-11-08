# Afhandeling gecombineerde herstelbranch #370

#370 wordt niet gemergd: die branch combineerde kandidaten met eigen
voorgangers. De inhoud is per afhankelijkheid gecontroleerd en overgenomen.

| Onderdeel uit #370 | Zelfstandige overname | Aanvullend herstel |
|---|---|---|
| 4I hulp-/feedbacklog, taakversie, rubricratings en conceptbehoud | #349, main `c6acb91` | twee bereikmarges en resolutiemarge; exporteerbare dossiergrenzen |
| 4I uitsluitend expliciet primair bewijs | #349 | geen productieplannerwijziging of planbewijs uit controleberekening |
| Portietekst ook in controleberekening | #349 | eerste plan en controleberekening gescheiden |
| Open dossiers: taakinhoudsversie, antwoordschema, hulpstatus, ongeverifieerde importnotities | #350, main `cc46981` | herladen, concepten, feedback, beschadigde opslag en omvangsgrenzen |
| Ongeldige/geërfde eenheden in schattingscorrector | #350 | equivalentie en verkeerde dimensie blijven getest |
| Oorspronkelijke onafhankelijke handankers `risicos.test.mjs` | deze afzonderlijke review-PR | alleen drie vereiste lowerMargin-velden toegevoegd; alle oorspronkelijke asserts behouden |
| Ontbrekende niet-visuele T1-route (oorspronkelijke blokkade) | #348, main `ae1b514` | seriële schaalvorm, aparte bewijsgrens, geen hoofdlabelpijlen |

Alle bestaande modelingangimports zijn bij iedere conflictsamenvoeging behouden.
De huidige verschillen tegenover #370 zijn aanvullend herstel, actuele
bronvoorbeelden en nieuwe reviewtests; geen integrale kandidaatmerge. De oude
browserbeelden en resultaten blijven op de gesloten #370-branch beschikbaar als
historisch bewijs, zonder ze als huidige browseracceptatie te presenteren.
Productie blijft 60 vaardigheden / 2.8.0. Bron-GO voor meetprecisie is geen
productie-GO; de afzonderlijke integratiepoort blijft dicht. Geen publicatie.
