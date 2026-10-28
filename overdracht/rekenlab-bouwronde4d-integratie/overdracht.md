# Rekenlab 4D — integratie ter controle

Eigen branch codex/rekenlab-4d-integratie, vanaf main 16611a9, pas aangemaakt
nadat #261 en #246 groen waren gemergd. De main-controle bevestigde 47 doelen,
versie 2.6.0 en inactieve .008. #261-merge: 8426a84; #246-merge: 16611a9.
De exacte PR-heads hadden groene Controle/Rekenlab-CI; main start volgens het
bestaande beleid geen extra mergecontrole. Geen handmatige publicatie.

## Inpassing

De vijf bestaande makers uit #248 (.014–.018) blijven canoniek. runtime.mjs
past hun vraagmodel aan de bestaande corrector, planner, worker en sessies aan.
De bronbouw spiegelt zeven bestanden; de browserbouw maakt gewone .js-modules.
Geen nieuwe engine. De 47 bestaande doelen en alle oude cohorten blijven staan.
Nieuwe sessies gebruiken 2.7.0 en 52 doelen; .008 blijft inactief.

Twee gelabelde velden vormen samen één antwoord. .014 vraagt factor en nieuwe
prijs; .015 vraagt oude referentiebasis en procentuele verandering; .016 vraagt
factor en oorspronkelijke prijs; .017 vraagt eindprijs en totale verandering;
.018 vraagt procentpunten en relatief percentage. De begrippenhulp maakt het
verschil met absoluut verschil, oude/nieuwe waarde en tussenwaarde zichtbaar.
Een formatief begrip of veldlabel is geen extra bewijs voor een andere skill.

Bij .015 is tijdens de eigen review een onjuiste adapterlabeltekst gevonden:
het eerste bronantwoord is de oude referentiebasis, niet het absolute verschil.
De labeltekst is vóór browservrijgave hersteld en heeft een regressieassertie.
De generator en het onafhankelijke orakel zijn daarvoor niet veranderd.

## Beheersingscriteria en denkhandelingen

| ID | Vereist binnen het zelfstandige bewijs | Structuren |
|---|---|---|
| .014 | factor van oud naar nieuw plus volledig nieuw bedrag; rekenen en een foutredenering beoordelen | stijging, daling × beide varianten: 4 |
| .015 | juiste oude 100%-basis en getekend relatief verschil; rekenen en beoordelen | stijging, daling × beide varianten: 4 |
| .016 | voorwaartse factor en inverse berekening van de oude prijs; rekenen en beoordelen | stijging, daling × beide varianten: 4 |
| .017 | veranderende tussenbasis en gecombineerde eindwaarde/verandering; rekenen en beoordelen | twee kortingen, herhaalde groei, groei/daling × beide varianten: 6 |
| .018 | procentpunten en relatief verschil met de start als noemer; rekenen en beoordelen | stijging, daling × beide varianten: 4 |

Per ID minstens zes verschillende inhoudelijke gevallen en alle bovenstaande
structuren, naast de bestaande G2-grenzen: vanaf tier 3, venster 20, minstens
12 antwoorden, 85% correct en 70% zelfstandig. Hints en verbeteringen leveren
geen zelfstandig bewijs. De planner spreidt ontbrekende structuren via de
bestaande seedzoekroute. Tier/context/keuzeletter geven geen extra inhoudscredit.
De tiers zijn voorlopige moeilijkheidsopbouw, geen leerjaar of referentieniveau.
Een beheersingsfeit claimt geen volledige dekking van elk tier-5-sjabloon.

Alle vijf tiers en taakvormen worden afzonderlijk met een onafhankelijk
tekstorakel getoetst. .017 bevat vanaf tier 4 drie stappen; .014 bevat de
resterend-percentagevorm, .015/.016 afleidende bases en .018 omgekeerde richting.
Alleen het primaire ID krijgt credit; voorkennis, .009–.013 en andere doelen
krijgen geen tweede historie of beheersingsbonus.

## Historische vrijgave vóór versiekeuze

Op ongewijzigde 47-doelen-main is v26-compat.json bevroren: 282.500 volledige
vraagmodellen en 47 saves; SHA-256 535580c564a839835bd2d4e8c968b7cb20895489a55c66b22e43c7369c593871.
Het vastlegscript weigert overschrijven en weigert een andere actieve bank.
Het herkomstscript reconstrueert dezelfde baseline onafhankelijk uit mergecommit
16611a9. Na de adapterwijzigingen zijn alle 1.507.500 historische vraagmodellen
uit 1.0.0–2.6.0 en 179 saves exact gecontroleerd en hervat (contract 1.0).
Pas daarna is 2.7.0 gekozen. De bestaande fixtures zijn niet vernieuwd.

## Controles en vrijgave

De eerste 7 nieuwe runtime-/G1/G2/G3-/beloningstests slagen, met 100.000
onafhankelijke runtimevragen, alle tiers/varianten, exact één primair bewijs,
herbeheersing zonder tweede bonus en permanente bonus zonder formulewijziging.
Alle drie nieuwe testmodules zitten in de bestaande modelingang.
De volledige modellen, bronmakers en browserproeven worden nog afgerond.
Concept-PR, geen merge-GO totdat alle relevante lokale proeven en echte CI
op de definitieve head slagen. Geen productie- of publicatieclaim.

De mobiele ingang behoudt navigatie en alle 4B/4C/4D-matrices. Onafhankelijke
matrices gebruiken afzonderlijke poorten en overlappen hun browserwachttijd;
alle uitkomsten worden met allSettled afgewacht. Geen workflow of timeout
veranderd, geen suite overgeslagen. Toegankelijkheidscontroles toetsen de
labelnamen, beschrijvingskoppeling, statusfeedback, focus en toetsenbordroute;
een echte fysieke schermlezer- of leerlingproef wordt niet impliciet geclaimd.

4E blijft op eigen concept-PR #276. .001 is daar verrijkt voor didactische
acceptatie; .002 is verbeterd maar breed zelfstandig open schatten blijft NO-GO.
Geen 4E-import, activering of bronwijziging op deze integratiebranch.
