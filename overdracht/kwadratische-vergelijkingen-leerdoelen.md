# Leerdoelendekking — Kwadratische vergelijkingen (3 vwo)

Status: audit op 24 oktober 2026. Bron: door eigenaar aangeleverde scan van *Moderne Wiskunde 12e editie, 3A vwo*, gedrukt p. 114–143, met name doelen p. 118, 122, 126, 130 en samenvatting p. 136–139, zelftest p. 140–141. Deze bronverwijzingen zijn **uitsluitend intern**; in de leerlinginterface komen geen methode-, hoofdstuk- of paragraafverwijzingen.

## Actuele dekking na basisuitbreiding PR #144

| Inhoud / vaardigheid | Dekking | Ontbreekt voor volledige dekking |
| --- | --- | --- |
| Merkwaardige producten | Basis aanwezig | Verschil van kwadraten en volledig kwadraat: voorbeelden, oefeningen, hints en feedback. Losse herkenning en algebraïsche tussenstappen nog niet getoetst |
| Ontbinden in factoren | Basis uitgebreid | Herleiden en gemeenschappelijke factor aanwezig, inclusief x=0 en negatieve a. Gebroken coëfficiënten en zelfstandige methodekeuze ontbreken |
| Kwadraat afsplitsen | Gedeeltelijk | Leerling voert tussenstappen uit; wortelantwoorden, D≤0, breukcoëfficiënten |
| Abc-formule | Gedeeltelijk | Zelf a,b,c en D bepalen; exacte wortelvorm en decimale benadering; nul en één oplossing |
| Discriminant en aantal oplossingen | Gedeeltelijk | Zelf D berekenen en 0/1/2 oplossingen aangeven; onafhankelijke oefeningen |
| Oplossingsmethode kiezen | Ontbreekt | Bordjes, productnulregel, factoren, kwadraat afsplitsen, abc-formule vergelijken en toepassen |
| Voorkennis: bordjes, haakjes, herleiden | Basis aanwezig | Bordjes met nul/positief kwadraat, herleiden met termen aan beide kanten. Geen adaptieve diagnostiek of invoer van tussenstappen |
| Gemengde vergelijkingen | Ontbreekt | Verschillende vormen en methoden zonder voorsortering |
| Grafische interpretatie | Gedeeltelijk | Snijpunten met x-as, lijn-parabool en koppeling naar vergelijking |
| Contextopgaven | Ontbreekt | Hoogte, beweging, opbrengst, brug; eenheden en domeinrestricties |
| Exact en afgerond antwoord | Ontbreekt | Exacte wortelvormen en opgegeven afrondnauwkeurigheid |

## Acceptatiecriteria vóór 'volledig leerdoeldekkend'
1. Voor elk van de zes expliciete vaardigheden zijn uitleg, minstens twee representatieve oefenvormen, feedback en toetsing aanwezig.
2. Generatoren dekken D<0, D=0 en D>0 waar relevant; herhaalde en niet-gehele oplossingen.
3. Opgaven bevatten zowel standaardvorm als herleidingsstappen, inclusief negatieve en gebroken coëfficiënten.
4. Methodekeuze wordt zelfstandig geoefend zonder de methode vooraf te verklappen.
5. Antwoordcontrole ondersteunt exacte vormen en waar gevraagd afronding; geen onterechte afkeuring van equivalent juiste antwoorden.
6. Contextopgaven toetsen interpreteren, eenheden en geldige oplossingsdomeinen.
7. Wiskundige, functionele, mobiele en toegankelijkheidstests slagen aantoonbaar.

## Werkvolgorde
A. Correctheid en robuuste antwoordrepresentatie/testbasis.
B. Ontbinden in factoren, merkwaardig product, bordjes en herleiden.
C. Kwadraat afsplitsen met echte tussenstappen, abc-formule en discriminant met alle oplossingsgevallen.
D. Methodekeuze en gemengde oefenreeksen.
E. Grafiek- en contexttoepassingen, eindcontrole tegen deze matrix.

## Afbakening
Dit document is een dekkingsaudit en geen bewijs dat ontbrekende functionaliteit al is geïmplementeerd. De PR blijft draft; niet mergen of publiceren zonder controles en expliciet akkoord.

## Testbewijs basisuitbreiding
Automatische rekencontroles omvatten 7.000 reproduceerbare opgaven over zeven onderwerpen, substitutie van oplossingen, antwoordcontrole, D<0/D=0/D>0, lineaire randgevallen en scoretelling zelfstandig/met hulp. Dit bewijst geen volledige dekking van de acceptatiecriteria hierboven. Zie het actuele TESTPLAN voor browserresultaten.

## Fase 1 onderwerpgerichte omgeving — 24 oktober 2026, PR #154

De acht onderwerpen hebben nu eigen uitleg met minimaal twee uitgewerkte voorbeelden
en directe oefening. Grafiek en methodekeuze zijn ondergebracht bij hun onderwerp.
Gemengd oefenen combineert de zeven bestaande generatoren. Voor discriminant is een
basisoefening toegevoegd: D en het aantal reële oplossingen, inclusief D < 0, D = 0,
D > 0 en negatieve a. Dit vervangt voor die basis de eerdere ontbrekende zelfstandige
discriminantoefening. Kwadraat afsplitsen heeft een gelabeld vierkantmodel.
De overige ontbrekende oefenvormen en acceptatiecriteria blijven gelden;
zie [fase-1-resultaat](kwadratische-fase1-resultaat.md). Geen volledige dekkingsclaim.

## Fase 2A/2B — actuele uitbreiding, concepten boven #154

Fase 2A (#157, `a3ecd5a`) levert gecontroleerde tussenstappen voor ontbinden,
afsplitsen en abc, met exacte equivalentie, vier hints per stap en een score per
hele opgave. Fase 2B bouwt op die ontwikkelbranch voort; geen productieclaim.

| Vaardigheid | Toegevoegd in fase 2B | Nog geen volledige dekking |
| --- | --- | --- |
| Ontbinden | Rationale breukoplossingen, negatieve a, fractionele presentatie en gecontroleerd herleiden | Meer zelfstandige methodekeuze en gerichte diagnostiek |
| Kwadraat afsplitsen | Breukcoëfficiënten, irrationale wortelvergelijkingen, D < 0/D = 0/D > 0, eerst herleiden | Algemene algebra-invoer en volledige foutadaptiviteit |
| Abc-formule | Gehele en gebroken coëfficiënten, rationaal/irrationaal, 0/1/2 oplossingen, negatieve tekens | Voorgeschreven afronding en interpretatie in context |
| Merkwaardige producten | Volledige kwadraten en verschil van kwadraten op drie niveaus | Afzonderlijke stapcontrole van de herkenning |
| Voorkennis en gemengd | Herleiden van beide kanten, breuken wegwerken, complexere exacte antwoorden; gemengd zonder methode vooraf | Adaptieve diagnostiek en beheersing per deelvaardigheid |
| Discriminant | Alle tekens worden onafhankelijk in de nieuwe banken getoetst; aparte bestaande oefening behouden | Nieuwe niveauvarianten van de zelfstandige discriminantwerkvorm |

De niveaus Basis/Gevorderd/Uitdaging verschillen in benodigde bewerkingen,
herleidingsstappen en antwoordcomplexiteit. Getallen blijven klein. Ontbinden
krijgt geen opgaven zonder reële lineaire factoren; die gevallen horen bij de
passende andere onderwerpen. Zie [fase-2B-overdracht](kwadratische-fase2b-resultaat.md)
voor testbewijs en invoergrenzen. Contexten, domeinrestricties, afronding,
praktijkvalidatie en de open boekvergelijking blijven expliciete vervolgstappen.

## Fase 3 — zelfstandig toepassen (concept boven fase 2B)

| Vaardigheid | Nieuwe dekking | Beperking |
| --- | --- | --- |
| Methode kiezen én toepassen | Eigen methodekeuze, geselecteerde wiskundige onderbouwing, controle van een methodestap en alle oplossingen; feedback over andere geldige/efficiënte aanpakken | Vrije toelichting en volledig handgeschreven bewijs niet automatisch beoordeeld |
| Gemengde vergelijkingen | Geschudde reeksen op drie niveaus; hogere niveaus bevatten 0/1/2 oplossingen, meerdere vormen en herleiden; geen methode vooraf | Geen adaptieve beheersingsregistratie per vaardigheid |
| Contextopgaven | Oorspronkelijke oppervlakte-, bewegings- en opbrengstmodellen: vergelijking, alle wortels, domein, antwoord met eenheid | Drie families; geen brede contextbank of discrete opbrengstoptimalisatie |
| Exact en afgerond | Exacte oplossingsstap blijft exact; expliciete benaderingsopgaven op 1/2 decimalen met komma/punt | Geen significante cijfers, meetonzekerheid of algemene afrondvoorschriften |
| Domeinrestricties | Negatieve lengte/tijd/prijsverhoging afwijzen waar nodig; verwacht aantal kaarten niet negatief; onbereikbare doelen | Nieuwe contexttypen vragen eigen domeincontroles |

Zie [fase-3-overdracht](kwadratische-fase3-resultaat.md) voor onafhankelijk testbewijs,
interfacecontroles en resterende beperkingen. Deze conceptfase bouwt op `296ed65`
uit #158; #154/#157/#158 blijven ongewijzigd. Volledige leerdoeldekking, directe
boekvergelijking en praktijkacceptatie blijven afzonderlijk te beoordelen.

## Fase 4 — interactieve grafieken (concept boven fase 3)

| Vaardigheid | Nieuwe dekking | Beperking |
| --- | --- | --- |
| Functie onderzoeken | Formule of a/b/c, meerdere parabolen, y = k, vaste of automatische schaal, zoom | Maximaal zes functies, begrensde rationale invoer |
| Grafiek lezen | Numerieke assen, rooster, nulpunten, top, symmetrieas, snijpunten; tekstalternatieven | Coördinaten zijn benaderingen; grote schaalverschillen vragen afzonderlijk inpassen |
| Verband algebra/grafiek | Voorspellen vóór onthullen, D₀ versus Dₖ, ax² + bx + c = k en exacte oplossingen | Geen algemene CAS of willekeurige functies |
| Grafisch oefenen | Aantal snijpunten, top/symmetrie/opening, vergelijking opstellen en exact oplossen; drie niveaus | Overzichtelijke topvormbank, nog geen brede grafische contextbank |
| Zelfstandig versus met hulp | Vier hints per stap, eerste poging en hulphistorie, behoud bij wissels | Geen adaptieve beheersingsdiagnose per grafische deelvaardigheid |

Zie [fase-4-overdracht](kwadratische-fase4-resultaat.md) voor onafhankelijk
rekenbewijs, UI-controles, screenshots en grenzen. Basis is `4f443bd` uit #159;
de eerdere Draft-PR's blijven ongewijzigd. Boek-/lesacceptatie, echte schermlezer
en Safari blijven afzonderlijke beoordelingen vóór publicatie.
