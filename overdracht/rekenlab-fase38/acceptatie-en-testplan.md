# Acceptatiecriteria en testplan voor de latere bouwronde 1

**Plan, nog niet uitgevoerd op de geïntegreerde 1a-uitbreiding.** Fase 38 bevat geen nieuwe generator. De aparte suite van de inmiddels gemergde losse PR-65-generatoren is wel uitgevoerd; die heeft andere varianten en is geen uitvoering van onderstaande 12.000-matrix. Werkelijk uitgevoerde datacontroles en bestaande suites staan in [controles.md](controles.md). De negen record-/tierproposities staan in [de specificatie](bouwronde1-specificatie.md); de eerste code-PR betreft alleen zes 1a-records.

## A. Scope en inhoud

1. Alleen rk.g.003/.004/.006/.007/.008/.009 zijn nieuw actief na goedkeuring. Geen hernummering, alias of vervanging van de twintig bestaande IDs. Alle andere centrale records blijven ontwerpdata.
2. Alle zes skills hebben de beschreven vijf tiers, twee werkelijk benoemde taakvarianten en een expliciete, eindige coverageKey-verzameling. Beide varianten leveren op iedere tier geldige vragen; alle verplichte structuren zijn vanaf tier 3 bereikbaar. Niet-toegelaten tier/variant/versie wordt duidelijk geweigerd, niet stilzwijgend omgezet.
3. Getalbereiken, onbekendrollen, carry/borrow-structuren en antwoordvormen voldoen aan de specificatie. Geen negatief resultaat in deze scope, geen twee onbekenden, geen deling, algebra-eis of nieuwe vrije-tekstcorrector.
4. Voor g.007 blijven alle getalfamilieleden ≤20. Grotere g.008-sommen hebben totaal >20; g.009 heeft aftrektal >20. Iedere vraag heeft één primaire vaardigheid. Een rekenstrategiehint, plaatswaardesubstap of inverseberekening geeft geen tweede vaardigheidscredit.
5. Ronden volgt een expliciete positieve halve-grensconventie, niet opeenvolgend ronden. De gevraagde plaatswaarde staat in de opdracht. Vergelijking en sortering gebruiken getalwaarde, niet stringvolgorde; gelijke waarden bij vergelijken zijn toegestaan.

## B. Onafhankelijke generatie-/antwoordtests

De geplande basismatrix is **6 skills × 5 tiers × 2 varianten × 200 seeds = 12.000 generatorgevallen**. Dit aantal is gepland en niet als uitgevoerd resultaat gerapporteerd. Gebruik opeenvolgende én gespreide seeds en een tweede generatorrun om reproduceerbaarheid te vergelijken. Nieuwe deterministische fixtures mogen pas worden vastgelegd nadat de onafhankelijke orakels slagen.

| Skill | Onafhankelijke controle | Expliciete randen/foute antwoorden |
|---|---|---|
| g.003 | Plaatswaarde uit integerdeling/modulo en reconstructie uit machten van tien | 0; 10; 1005; 999999; herhaalde cijfers; ontbrekende nulpositie; HTE-waarden versus aantallen H/T/E; niet-standaard hergroepering |
| g.004 | Numerieke orderrelatie en onafhankelijk gesorteerde lijst/multiset | 0/0; 99/100; 909/990; 1009/1090; gelijke waarden; oplopend/aflopend; ontbrekend/extra lijstitem |
| g.006 | `(n+k//2)//k*k` met integerdeling, geen generatorafrondingshelper | Net onder/op/boven de halve grens voor elke k; exact veelvoud; 1499 op duizend; 999500 op duizend; resultaat buiten oorspronkelijke bereik toestaan |
| g.007 | Kleine bereiken uitputtend enumereren en de unieke onbekende terugsubstitueren | Nul, inverse links/rechts, ?−8=7 tegenover 15−?=8; som/verschil buiten bereik onmogelijk; geen positieve foutwaarde als correct |
| g.008 | Integer-som/inverse en onafhankelijke kolomcarryanalyse | 299+6; 1005+90; nulterm; onbekende links/rechts; miscompensatie; commutatieve duplicaten |
| g.009 | Integer-verschil/inverse plus invariant `aftrekker+verschil=aftrektal` | 400−27; 1000−1; 7002−3985; a−a; a−0; nul onbekend; lenen door nullen; aftrektal/aftrekker omwisselen |

Voer juiste, equivalente en plausibele foute invoer door de **gedeelde** corrector. Behoud bestaande antwoord-equivalentie en haar grenzen: gehele waarde als `12`, `12,0` of `24/2` kan numeriek gelijk zijn; komma/punt in decimalen is bestaande functionaliteit. G.004-tekenkeuze is een symbolische keuze, geen numerieke benadering. Een sequence gebruikt dezelfde posities en hetzelfde aantal waarden; vrije uitleg, getalnaamspelling of duizendtalscheiding wordt niet zonder apart contract geclaimd.

Meet ook werkelijk het aantal uitgevoerde gevallen, geldige outputsoorten, alle toegelaten keys, uitzonderingen en seed/versiehashes. Test nooit alleen met de generatorhelper als haar eigen oracle. Een falende tier-, reken- of variatietest wordt niet uitgezet of passend gemaakt door de productiebug over te nemen.

## C. Inhoudelijk bewijs en bereikbaarheid

- Controleer dat g.003 vier, g.004 vijf, g.006 drie, g.007 vijf, g.008 vier en g.009 vijf kernstructuren kan leveren, zonder extra cosmetische coverageKeys. Per skill is het minimum gelijk aan dit aantal. Elke verkeerde/ongekende key in de generatoruitvoer faalt de testcase.
- `contentKey` normaliseert addendenvolgorde, context, presentatie en dezelfde getalfamilie in inversevragen. Een onbekende factor of positie alleen mag geen kunstmatige nieuwe inhoud opleveren. Bij vergelijken tellen schudvolgorde en andere namen niet als nieuwe getallenverzameling.
- Minstens zes verschillende inhoudssleutels voor de voorlopige claim; alleen goede eerste antwoorden zonder inhoudelijke hint op passende tier. Bestaande venster-/percentage-/variant-/tierregels blijven daarnaast gelden, geen globale drempelverlaging voor de uitbreiding.
- Profiel H: herhaal hetzelfde geval in minstens veertig antwoorden verdeeld over sessies/varianten. Geen voortijdige mastery, ook niet na tien correcte antwoorden. Voeg daarna echte inhoudsvariatie toe en toon dat de vereiste dekking wél bereikbaar wordt.
- Begin met structuurkeuze, niet met willekeurige miljoenenwaarden en hopen op een halve afrondingsgrens. Test dat gelijkheid, ties, nulposities en kettinglenen regelmatig beschikbaar zijn in dezelfde echte sessieseedstromen die de engine gebruikt. Een gunstige losse seedmatrix bewijst nog geen bereikbaarheid in een gemengde tien-reeks.
- Gebruik drie vastgelegde sessieseeds, meerdere opeenvolgende sessies en ten minste zestig kansen per nieuwe skill bij steeds zelfstandig correct gedrag; controleer dat passend bewijs mogelijk wordt zonder eindeloos ontbreken van een zeldzame structuur. Dit is een testgrens, geen maximale oefennorm voor leerlingen.

## D. G1/G2/G3 en compatibiliteit

| Scenario | Vereiste uitkomst |
|---|---|
| Sterk uiteenlopende vaardigheden: nieuwe getallenbasis zwak, tafels sterk, breuken midden | Tier en mastery per ID gescheiden; geen groeps-/modulegemiddelde of automatische centrale credit |
| Blijvende fouten en veel hints | Begrensde eigen ondersteuning of geregistreerde voorvaardigheid; geen route naar nog niet gebouwde g.001/g.002; terugkeer en andere gekozen skills blijven bereikbaar |
| Voorkennis daarna goed | Betrouwbare hercontrole van de oorspronkelijke skill, over sessies en herladen; hulpantwoord blijft onder zijn echte primaire skillId |
| Gemengde selectie nieuwe G-skills met A/B/C | Precies tien eerste antwoorden totaal, verbeteringen tellen niet als elfde; didactische prioriteit met begrensde wachttijd, geen verdringing |
| Eén fout hoog niveau na eerdere successen | Geen onmiddellijke onterechte niveaudaling; bestaande G1-regressie behouden |
| Nieuw foutpatroon, één versus herhaald | Alleen kandidaatvermoeden bij één fout; ambigu antwoord kan geen zekere diagnose geven. Hints geen zelfstandig beheersingsbewijs |
| Actuele mastery verliezen/herwinnen en later herhalen | Eerste historisch feit blijft uniek; review en actuele status apart; bestaand G3-intervalbeleid behouden |
| Actieve snapshots uit 1.0.0 en 2.0.0 | Zelfde vraag, versie, seed en vooraf vastgelegde relatie na hervatten; oude varianten/antwoorden blijven reproduceerbaar |
| Nieuwe 2.1.0-sessie en herstel | Nieuwe geregistreerde IDs bruikbaar; expliciete gekalibreerde-versieguard actief; geen fail-open naar alleen percentagebeheersing |
| Actieve/afgebroken/afgeronde exports en herhaald exporteren | Stabiele vraag-/event-/sessie-IDs, geen dubbele verwerking; ontvanger behoudt contract 1.0 en krijgt alleen geschikte definitieve resultaten |
| Oude v1/v2 met nieuwe rk.-ID of onbekende versie | Ondersteuning niet stilzwijgend aangenomen; duidelijke validatie/veilig herstel met behoud van bestaande historische feiten |

Voer alle bestaande model-/G1/G2/G3-regressies opnieuw uit, inclusief oude 20.000/nieuwe 43.000 generatorparametersets, profiel D (tafels) en bestaande profiel-H-controles. De namen “oude/nieuwe” in die bestaande matrices betekenen v1/v2, niet de nog te bouwen 1a-generatorset. Snapshot-/exportfixtures en de huidige Rekenhuis-validator mogen leesbaar worden gebruikt voor compatibiliteit; er wordt geen Rekenhuis-code gewijzigd.

## E. Browser en oplevering van een latere code-PR

Test zes skills × vijf tiers × twee varianten op 1280 px en lage/hoge/gevaarlijke invoer op 390/768 px. Controleer toetsenbord, touch waar relevant, focus/feedback, sequence-instructie, tekens `< > =`, lange getallen, nulantwoord, hint/retry/stop, nieuwe modulekeuze, herladen en geblokkeerde localStorage. Geen nieuwe grafische of getalnaamcomponent in 1a.

Geen consolefouten, 404 of externe verzoeken; bestaande A/B/C-browsermatrix blijft slagen. Voer `tools/controleer.py`, de bestaande browser-/auditcontroles en bestaande CI uit. Rapporteer werkelijk geteste aantallen, bekende beperkingen en eventuele inrichting die niet uitvoerbaar was. Lever één begrensde code-PR pas na expliciet akkoord; geen automatische merge of publicatie.
