# Bewijsgrenzen en integratie van 4Q

## Bewijs per vaardigheid

| Vaardigheid | Zelfstandige handeling | Automatische bewijsgrens |
| --- | --- | --- |
| rk.b.003 | Turven, een frequentietabel invullen en een onjuiste telling herstellen. | Alleen ingevulde turven, categorieën, aantallen en totaal worden beoordeeld. Correcte strepen bewijzen de uitkomst van het turven. De feitelijke telstrategie blijft onbekend. |
| rk.b.020 | Symbolen tellen, de legenda toepassen en werkelijke aantallen vergelijken. | Markeringsknoppen ondersteunen het tellen. Alleen de gevraagde getallen worden beoordeeld. Een correct aantal symbolen levert zonder juiste omrekening geen bewijs voor de legenda. |
| rk.b.021 | Hoogten aflezen, aantallen vergelijken, schaal beoordelen en staven instellen. | `lezen` draagt afleesbewijs. `maken` vraagt per staaf eigen invoer via het diagram of het bijbehorende hoogteveld. Een los getal geldt niet als plaatsing. Vanaf tier 3 vraagt constructiebewijs alle staven op het gegeven raster. Een eigen as tekenen, vrij schalen of labels bedenken valt buiten dit ontwerpdoel. |
| rk.b.026 | Som, aantal en gemiddelde berekenen, wegen, een waarde terugvinden en een gemiddelde duiden. | In meerledige opgaven moet elk gevraagd veld kloppen. Een exact eindgetal zonder gevraagde som, telling of interpretatie volstaat daar niet. Een juist antwoord geeft geen inzicht in de werkelijk gebruikte aanpak. |

De voorgestelde beleidsregels gebruiken de bestaande signaalregistratie.
Elk vereist signaal vraagt twee verschillende inhoudsgevallen met een correct
eerste antwoord zonder hulp binnen zeven dagen. G2 houdt daarnaast de gewone
drempels voor recente prestaties, inhoud en variatie op de actuele tier.
Herkansingen, hulp en eerdere resultaten op verwante IDs leveren geen nieuw
bewijs. Eén opgave blijft één resultaat, ook als die meer antwoordvelden
of signalen heeft.

| Vaardigheid | Vereiste signalen voor G2 en G3 | Doelroute voor de planner bij ontbrekend bewijs |
| --- | --- | --- |
| rk.b.003 | Tabelleren, herstellen, turven | T1 ordenen voor tabelleren en turven, T1 controleren voor herstellen |
| rk.b.020 | Legenda, vergelijken, halve symbolen | T1 omrekenen of vergelijken, T3 omrekenen voor halve symbolen |
| rk.b.021 | Aflezen, alle staven construeren, schaal kiezen | T1 lezen voor aflezen, T3 maken voor constructie, T3 lezen voor schaalkeuze |
| rk.b.026 | Berekenen, redeneren, wegen, interpreteren, ontbrekende waarde terugvinden en uitschieter beoordelen | T1 berekenen, T1 redeneren, T2 redeneren, T3 berekenen en T3 redeneren |

De nulbasis en het opsporen van een fout schaallabel hebben eigen signalen op
tier 4 en 5. G2 kan vanaf tier 3 beginnen. Een G2-registratie alleen geeft daarom
geen uitspraak over beheersing van die twee hogere-tierhandelingen. Het kiezen
van relevante gegevens en het apart invullen van som, aantal en gemiddelde
hebben eveneens afzonderlijke signalen waar ze worden gevraagd.

G1 kan dezelfde tiers en varianten gebruiken. De brondefinities leggen geen
drempel op met voorlopige voorvaardigheden uit de catalogus. G3 heeft dezelfde
vereiste signalen als G2, opnieuw opgebouwd met opgaven die tijdens de huidige
herhaling zijn uitgegeven. De reguliere reeks op de referentietier blijft
vereist. De bronproef gebruikt de bestaande G2- en G3-functies met de voorgestelde
regels. De volledige G1-route, sessieplanning en resultaatregistratie worden
getoetst op de afzonderlijke integratiebranch.

## Aansluiten na inhoudelijke vrijgave

1. Vertrek van actuele `main`. Controleer de stand van 4O en overige lopende
   integraties. Gebruik de geaccepteerde broncommit uit deze PR en kies de
   volgende generatorversie uit de werkelijk geldende registry.
2. Leg vóór de aansluiting het actieve cohort met variantvolgorde, policies,
   vraagmodellen en hervatbare sessies vast. Gebruik de bestaande
   [4N-baselineaanpak](../integratie4n/) en de opvolger van 4O als leidraad.
   Bevries ook sessies die na 4O zijn gestart zodra die versie op `main` staat.
3. Registreer de vier IDs in module C bij Verbanden voor de nieuwe versie.
   Sluit de twee varianten per tier en de dekkingsregels aan op de vertrouwde
   seedgenerator. Gebruik een eigen generator-ID. Laat de publieke vraag
   de 4Q-inhoudssleutel, antwoorddelen en hints weglaten. Laat `Practice`
   de samengestelde inzending beoordelen met de bestaande corrector en
   de drie hints uit het interne antwoordmodel aanbieden.
4. Distribueer de canonieke modules, presentatie en CSS via het bestaande
   bouwproces. Herleid bij het spiegelen de twee imports voor `random.mjs`
   en `rational.mjs` naar de bestaande lokale distributiemodules. Laat
   `bouw-browser.py` de browserimports bouwen. Koppel de component aan
   tonen, antwoorden, feedback en reset in de app. Koppel een concept met
   de volledige vraag-ID aan de actieve opgave en herstel het binnen de
   bestaande opslagafhandeling. Bij geblokkeerde opslag werkt invoer voor
   de huidige pagina. Vrij proberen, werkvormwissels en een herhaalde
   controle mogen geen tweede bewijsrecord maken.
5. Vergelijk de bevroren oude cohorten en uitvoer. Neem alle bestaande
   tabel- en grafiekmakers mee, inclusief `c.read`, `c.fill`, `c.point`,
   `c.formula`, `c.graph` en `c.interpret`. Controleer vaste vraag-ID's,
   seed, hints, teruggezette invoer, voortgang, resultaatcontract en de afwezigheid
   van nieuw 4Q-bewijs uit een historische sessie.
6. Neem de bronproeven op in de integratiecontroles en voer de daadwerkelijke
   browser- en modelregressie uit volgens `AGENTS.md`. Controleer in de echte
   app laden en herladen op mobiel, opslagblokkade, keyboardfocus, hints,
   opnieuw proberen, alle vier G1-routes, G2 zonder valse constructiecredit en
   G3 met verse uitgifte. Bevestig de inhoudelijke beoordeling voordat de
   productie-PR wordt gemaakt. De productie-PR krijgt eigen CI en vrijgave.
