# Rekenlab 4E — afzonderlijke integratie van acht meetvaardigheden

## Status: concept, NO-GO voor merge

Bron-PR [#276](https://github.com/jtreinders/Oefenlab/pull/276) is na werkelijke groene CI gemergd als `19ce85ec9f9a96b92204504962086542fcf20e49`. De afzonderlijke Rekenhuis-testreparatie [#284](https://github.com/jtreinders/Oefenlab/pull/284) is daarvoor gemergd als `a439e1ced65644898e200c712fc0f65a29cabfb9`. De bijbehorende volledige herstel-, mobiele en bronacceptatiebewijzen staan respectievelijk in `overdracht/rekenhuis-opslagdiagnose-4e/` en `bronnen/rekenlab/bouwronde4e/herstel-overdracht.md`.

Deze branch is daarna vanaf main gemaakt en bijgewerkt met main `26061e9` (#285/#286 en de daarna gemergde #283; geen wijziging in relevante gedeelde bestanden). Andere branches blijven ongemoeid. Productie op main blijft 52 vaardigheden / 2.7.0 zolang deze integratie niet is gemergd. De kandidaat bevat precies 60 vaardigheden en generatorversie 2.8.0. Geen handmatige publicatie; de in #272 uitgeschakelde nachtschema's blijven uitgeschakeld. Geen workflowwijzigingen.

## Implementatie

Acht canonieke bronmakers krijgen een optionele private runtime-adapter en worden deterministisch naar `meten4e/` en `browser/meten4e/` gebouwd. De ontwerpfaçade met elf vaardigheden wordt niet in productie geïmporteerd. De standaard bronuitvoer blijft gelijk: alle elf bronmakers zijn opnieuw onafhankelijk getest (234375 gevallen; 11 tests geslaagd).

De bestaande engine, worker, planner, exacte corrector, hulp, verbetering, herstel en resultaatontvanger blijven leidend. Meten krijgt module M; snelheid en prijzen blijven in V. Getalvelden tonen de vaste eenheid en de uitgesproken eenheidsnaam, met een toets om een breuk te typen. Nog niet ingediende invoer blijft bij dezelfde vraag bewaard. Een verkeerd suffix geeft gerichte feedback; het systeem converteert een suffix niet stilzwijgend.

G2 behoudt tier≥3, venster 20, minstens 12 eerste antwoorden, 85% juist, 70% zelfstandig en minstens twee varianten. Daarbovenop gelden zes of negen primaire structuren, minstens zes inhoudscasussen en verplichte eenheidsrelaties. De planner biedt ontbrekende structuren en relaties aan op de werkelijke tier. T5 van de vijf maatconversies consolideert daarom ook eerdere eenheidsrelaties met honderdsten; geen bewijs van lagere tiers wordt opgewaardeerd. Deze optionele consolidatie verandert de historische bronfaçade niet.

Een canonieke inhoudssleutel bevat primaire vaardigheid, bewerking, eenheidsrelatie en genormaliseerde fysieke hoeveelheden; context, tier, seed, taakvariant en optiepositie tellen niet als nieuwe inhoud. Iedere vraag kent uitsluitend beheersingscredit aan haar eigen primaire ID toe. Voorkennis en deelstappen geven geen tweede vaardigheidscredit. G3 behoudt de wachttijd en eist nieuwe zelfstandige inhoud. De natuurlijke plannerproef start iedere vaardigheid op tier 1, zonder vraagforcing, hervat na ieder antwoord en controleert ook G3 en het behouden eerste beheersingsfeit.

## Bevroren historie en versiepoort

De 2.7.0-baseline is vóór integratie op de oorspronkelijke broncommit vastgelegd: `bronnen/rekenlab/bouwronde4e/v27-baseline.json`. De fixture is niet herschreven. De nieuwe cohortgrens `v27Variants` sluit de acht nieuwe IDs uit bij oude sessies. Voor de keuze van 2.8.0 slaagden 307500 volledige 2.7.0-modellen plus 52 hervatte sessies exact. Ook de bestaande onafhankelijke bevriezingen voor 1.0.0–2.6.0 slaagden: 1507500 modellen / 179 hervatte sessies. Alle bestaande fixtures blijven bytegelijk. Resultaatcontract 1.0, eerste-antwoordbewijs en de Rekenhuis-economie blijven ongewijzigd.

De kandidaatmatrix controleert 45000 nieuwe runtimevragen met een onafhankelijk orakel uit uitsluitend zichtbare tekst, alle tiers en varianten, numerieke notaties, alle keuzeopties, verkeerde waarden/eenheden, private antwoorden en bewijsisolatie. Aanvullende negatieve tests eisen dat ontbrekende eenheidsrelaties G2 blokkeren. Alle 18 gerichte tests slagen (`resultaten/runtime-getoetst.txt`). Een aanvullende matrix met twintig onafhankelijke sessieseeds per vaardigheid bereikt telkens binnen dertig gewone antwoorden de volledige G2-dekking (160 trajecten, `resultaten/planner-seeds.txt`). Acht extra beloningsproeven bewijzen eenmalige eigen beheersingscredit, contract 1.0, permanente bonus en tijdelijke booster, export/import en herwinnen zonder tweede betaling (`resultaten/beloningen.txt`).

## Openstaande vrijgavevoorwaarden

- De volledige gezamenlijke modelingang afronden. De eerste uitvoering had vijf verouderde actuele-bankverwachtingen/orakelroutes; deze zijn voor 60/2.8.0 uitgebreid, zonder historische verwachtingen of controles te verwijderen. De tweede uitvoering is volledig groen: 382 tests, 0 mislukt, 0 overgeslagen (`resultaten/modellen-definitief.txt`). De later toegevoegde acht belonings- en acht seedproeven zijn aanvullend afzonderlijk groen en opgenomen in dezelfde toekomstige CI-ingang.
- De volledige nieuwe browsermatrix: alle acht IDs × vijf tiers × alle varianten × beide engines × vijf breedtes. Echte hints, verbetering, vaste eenheden, conceptinvoer, hervatten en zestien volledige reeksen met echte Rekenhuis-ontvangst en duplicaatcontrole. De eerste proef is bewust afgebroken tijdens afronding van de bewijssleutel; exit 143 telt niet als succes. De volledige vaste-buildproef loopt.
- Toetsenbord en normale/geblokkeerde/beschadigde opslag: 48/48 nieuwe browserproeven groen, alle acht IDs en beide engines. Komma/punt/breuk/spaties, eenheden en eerste bewijs: 32/32 browserproeven groen. Nog af te ronden: alle bestaande Rekenlab-/Rekenhuis-browseringangen, de volledige samengestelde mobiele ingang, historische browsermatrix, definitieve screenshots en visuele beoordeling.
- Repositorycontrole, bron-/browserbouwcontrole, definitieve diff-/maincontrole, andere PR's inventariseren en werkelijke groene vereiste GitHub Actions. Draft/skipped telt niet als groen.

`rk.m.001`, `rk.m.002`, `rk.m.010` en `rk.v.008` blijven buiten productie. Deze PR blijft concept tot alle voorwaarden werkelijk slagen. De volgende uitvoerbare stap is de lopende model- en browserlogs controleren en daarna de resterende samengestelde regressies op dezelfde build uitvoeren.

## Vormgeving

AGENTS.md en de nieuwe LABSTIJL.md zijn volledig gelezen. Rekenlab gebruikt de bestaande rekenoefeninterface zonder blijvende beeldkolom; de omschrijving van de tweekolomslabs in AGENTS §6 is hier niet van toepassing. De integratie behoudt daarom de bestaande gedeelde `ol-`-vormgeving, kleur, navigatie en resultaatbediening. De enige nieuwe eigen opmaak plaatst het vaste eenheidslabel naast het antwoordveld. Er wordt geen afwijkende labstijl of tweede oefeninterface ingevoerd.
