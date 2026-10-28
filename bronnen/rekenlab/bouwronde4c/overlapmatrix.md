# Overlap en vrijgave per vaardigheid

> **Vervolg: integratie PR #246.** De vijf makers zijn inmiddels via `runtime.mjs` aangesloten op de bestaande engine: 47 actieve vaardigheden, generatorversie 2.6.0; .008 blijft inactief. De oorspronkelijke conceptscope hieronder is historisch. Zie het [integratieverslag](../../../overdracht/rekenlab-bouwronde4c-integratie/README.md) voor actuele dekking, browserbewijs en vrijgavegrenzen.


| Nieuw doel | Bestaande overlap | Zelfstandige zichtbare handeling | Besluit conceptgenerator |
| --- | --- | --- | --- |
| rk.v.009 | rk.v.001 deel/geheel | 100%-referentie kiezen of honderdsten duiden; ook boven 100%; geen kale deelberekening | GO |
| rk.v.010 | rk.g.043 breuk/decimaal; rk.v.001 en .003 verhouding | Alleen een equivalent viertal is juist; aanvullen vraagt breukwaarde, decimaalwaarde, beide verhoudingstermen én procentgetal | GO |
| rk.v.011 | b.quantity (= rk.v.006); rk.v.003 | Percentage expliciet gegeven, 100%-basis en deel samen gevraagd; niet-triviale percentages, >100% en afleider | GO |
| rk.v.012 | rk.v.001 en .003 | Gegeven deel en referentie omzetten naar procent; juiste basis hoort bij antwoord; ook deel groter dan referentie | GO |
| rk.v.013 | rk.v.007 | Expliciet procentdeel; antwoord vereist hoeveelheid bij 1% en 100%; vooruit rekenen wordt afgewezen | GO |

GO betekent technisch en inhoudelijk bruikbaar als zelfstandige conceptmaker, geen bewezen onafhankelijke psychometrische schaal. .011 en .013 gebruiken onvermijdelijk dezelfde rekenrelatie als breukoperatoren. Daarom geen omzetting van oude mastery-status, geen dubbele credit, geen credit voor alleen de onderliggende som. Ook een correct viertal geeft geen aparte credit aan rk.g.043 of verhoudingen.

De aanvulvariant van .010 controleert alle waarden exact via de centrale corrector. Breuk- en decimaalvelden accepteren equivalente getalnotaties; dit is een toets van relaties, geen toets van schrijfwijze. Wie de vormherkenning wil beoordelen gebruikt de viertalkeuze. Dit onderscheid moet bij latere mastery-policy expliciet blijven.

**NO-GO voor activering en publicatie voor alle vijf doelen.** Er is nog geen browseradapter, 2.5.0-compatibiliteitsfixture voor een nieuwe versie, leerlingproef, 1F/2F-beoordeling of policy voor eerste-antwoordbewijs per denkhandeling. Deze concept-PR blijft draft. PR #222 is de ontwerpbron en is tijdens deze bouwronde in main gemergd. PR #223 en zijn homepage/Rekenhuis-wijzigingen worden niet gewijzigd. D01–D07 blijven open.
