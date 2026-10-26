# Rekenlab bouwronde 4B — overlaponderzoek en ontwerpbesluit

**Status:** concept voor inhoudelijke beoordeling, zonder wijzigingen aan productiecode. Startpunt: actuele GitHub-main na integratie-PR #182, generatorversie 2.4.0 en 40 actieve vaardigheden.

## Bronnen en afbakening

Gecontroleerd op main:
- `overdracht/rekenlab-vaardighedenbank-ontwerp/matrix.md` (doelen rk.v.005 t/m rk.v.008);
- `site/wiskunde/rekenlab/skills.mjs` (actieve registratie, inclusief `b.quantity`);
- `site/wiskunde/rekenlab/generators-v2.mjs` (daadwerkelijke taak `b.quantity`);
- `overdracht/rekenlab-bouwronde4a-integratie.md` (G1/G2/G3, bewijs en versiebeleid);
- `AGENTS.md` (branch, checks, scope en mergebeleid).

Dit document bevat een gecontroleerde bronvergelijking en ontwerpvoorstellen. Er zijn **geen** nieuwe generatoren gebouwd, tests gedraaid of leerlingmetingen gedaan in deze PR.

## Overlaponderzoek: b.quantity tegenover rk.v.006

**Huidige productie `b.quantity`:** de registry noemt 'Breuk van een hoeveelheid' met varianten `direct` en `context`. De v2-generator berekent `nn/d` van een hoeveelheid `amount`, die als veelvoud van de noemer wordt geconstrueerd. Het antwoord is `nn * (amount/d)`. De standaardhint luidt 'Deel eerst door de noemer en vermenigvuldig daarna met de teller.' De contextvariant gebruikt onder meer leerlingen/fietsers en appels. Op de hoogste tier kan `nn>d` zijn, dus meer dan één geheel. Het foutpatroon `quantity-divide-only` vangt delen door de noemer zonder met de teller te vermenigvuldigen. Dit is aantoonbaar één numeriek eindantwoord per opgave.

**Ontwerpbank `rk.v.006`:** 'Een breuk van een hoeveelheid bepalen'; eenheidsbreukdeel en niet-eenheidsbreukdeel; discrete en continue hoeveelheden; de bank verwijst expliciet naar `b.quantity` als bestaande implementatie.

**Conclusie:** de kernhandeling van `rk.v.006` is reeds actief in `b.quantity`. Het klakkeloos toevoegen van een tweede actieve generator zou semantische doublures, gefragmenteerd beheersingsbewijs en mogelijke dubbele beloningen/credit veroorzaken. Voor een zelfstandige nieuwe vaardigheid is onvoldoende niet-overlappende inhoud aangetoond.

**Besluitvoorstel 4B:** activeer **geen** afzonderlijk `rk.v.006` tijdens deze ronde. Leg `rk.v.006 -> b.quantity` vast als een ontwerpbank-naar-actieve-skill-mapping en onderzoek later of het bestaande doel didactisch uitgebreid moet worden met bijvoorbeeld onderscheiden aantallen en maten of expliciet tussenantwoord. Maak hiervan geen nieuwe skill-ID zonder aantoonbaar unieke inhoudsstructuur en een migratie-/cohortplan. Wijzig ook `b.quantity` nu niet: historische opgaven en voortgang blijven bytegelijk.

## Nieuwe kandidaatvaardigheden

| ID | Leerlijn volgens ontwerpbank | Onderscheidende handeling | Voorlopige aanbeveling |
| --- | --- | --- | --- |
| `rk.v.005` | Evenredig of niet-evenredig onderscheiden (vo12) | Uit twee of meer paren/contexten vaststellen of een vaste verhouding geldt; tegenvoorbeeld met vaste startkosten | **Nieuwe generator** |
| `rk.v.006` | Breuk van een hoeveelheid (po6) | Al afgedekt door `b.quantity`, numeriek deel van een hoeveelheid | **Mapping, geen tweede generator** |
| `rk.v.007` | Het geheel uit een breukdeel bepalen (po7) | Gegeven breukdeel terugrekenen naar het onbekende geheel; referentiegeheel expliciet | **Nieuwe generator** |
| `rk.v.008` | Hoeveelheden schalen met breukfactor (po8) | Een hoeveelheid vermenigvuldigen met factor kleiner of groter dan 1; schaalfactor niet met verschil verwarren | **Nieuwe generator, streng afbakenen** |

### rk.v.005 — evenredigheid

- Basis: bij 3 stuks voor 6 euro en 5 stuks voor 10 euro is de eenheidsprijs gelijk.
- Tegenvoorbeeld: parkeerkosten met 2 euro startgeld plus 3 euro per uur; 1 uur kost 5 euro en 2 uur 8 euro — geen rechtstreekse evenredigheid.
- Variaties: twee tabellen, een context met vaste startwaarde, meerdere meetparen met één afwijkend paar. Niet elk lineair verband is recht evenredig.
- Eigen primaire bewijs: herkent de leerling dat `y/x` constant moet zijn als `x` niet nul is; vermijd een kale verhoudingstabelinvulopgave die `rk.v.003` dupliceert.
- Gevraagde bewijsstructuren: **wel evenredig**, **niet evenredig wegens startwaarde**, **niet evenredig wegens veranderende factor**. Bouw zo dat alle relevante structuren per tier daadwerkelijk bereikbaar zijn.

### rk.v.007 — geheel uit een breukdeel

- Voorbeeld: 3/4 van een onbekend aantal is 18; het geheel is 24.
- Onderscheid met `b.quantity`: daar is het geheel gegeven en wordt het deel gezocht; hier is het deel gegeven en het geheel onbekend.
- Varieer eenheidsbreuk, niet-eenheidsbreuk, bedragen/lengtes/aantallen, en niet-triviale omgekeerde gevallen; het geheel en de bijbehorende breuk worden in iedere opgave eenduidig geformuleerd.
- Foutpatronen: delen door teller overslaan, vermenigvuldigen met teller in verkeerde richting, gegeven deel voor geheel aanzien.
- Zorg voor exact rationaal antwoord en ondubbelzinnige eenheid.

### rk.v.008 — schalen met breukfactor

- Voorbeeld: 12 liter bij factor 3/2 wordt 18 liter; bij factor 2/3 wordt dat 8 liter.
- Verschil met `b.quantity`: taak formuleert de verhouding als een *transformatie van beginhoeveelheid naar eindhoeveelheid*, inclusief vergelijking van begin- en eindgrootte. De breukfactor kan onder en boven 1 liggen.
- Bewijsstructuren: toepassen factor < 1, toepassen factor > 1, factor herkennen uit begin/eind, verschil met procentuele toe-/afname. Vermijd uitsluitend 'bereken n/d van A' in nieuwe verpakking.
- **Inhoudelijke beslispoort:** indien de generator in de praktijk toch alleen dezelfde `n/d van A`-opgaven als `b.quantity` produceert, niet activeren. Eerst alternatieve echte schaal-/factorhandelingen ontwerpen.

## Voorgestelde generator- en versieaanpak

1. Ontwikkel drie **niet-geactiveerde** makers (`rk.v.005`, `rk.v.007`, `rk.v.008`) op eigen implementatiebranch onder `bronnen/rekenlab/bouwronde4b/`; `rk.v.006` blijft een dokumentaire mapping.
2. Iedere maker: vijf **vaardigheidsspecifieke** tiers, meerdere inhoudelijke varianten, drie oplopende hints en concrete foutfeedback; geen harde mapping van tiers naar leerjaar.
3. Gebruik `site/wiskunde/rekenlab/rational.mjs` en bestaande centrale check waar mogelijk; onafhankelijke BigInt-orakels lezen de *zichtbare opgave* en reconstrueren het antwoord zonder makerimport.
4. Publiceer per vaardigheid een dekkingsmatrix, inclusief gesloten content-/coverageKeys; contextwissel zonder nieuwe denkhandeling telt niet als extra bewijs.
5. Exacte rekenvalidatie over alle tiers/varianten en meerdere deterministische seeds; test foutpatronen, afleiders, gelijkwaardige antwoordnotaties, taal en afscherming van antwoorden in de publieke vraag.
6. Gebruik `b.quantity` in regressies als **overlapcontrole**, niet als stilzwijgende tweede bron van beheersingsbewijs.
7. Voor een later afzonderlijke integratie-PR geldt: nieuwe runtimeversie **pas na historische compatibiliteitscontrole**; behoud bestaande cohorten (t/m 2.4.0), eigen skills, G1/G2/G3, eerste zelfstandige antwoorden, resultaatcontract 1.0 en Rekenhuis-ontvangst.
8. Na deze ontwerpbeslissing kunnen drie unieke vaardigheden leiden tot **43 actieve vaardigheden**, niet 44. Een vierde kandidaat is pas gerechtvaardigd na een afzonderlijk inhoudelijk besluit.

## Didactische risico's en beslispunten

- `rk.v.005` moet zuivere (rechtstreekse) evenredigheid onderscheiden van lineaire relaties met startwaarde, zonder schooltaal onnodig abstract te maken.
- `rk.v.007` moet onderscheid in invoer maken tussen **deel gegeven** en **geheel gezocht**; eenvoudige getallen mogen complexe strategie niet verhullen.
- `rk.v.008` kan overlappen met `b.quantity` én `rk.v.003`; een herkende of uitgelegde **factortransformatie** is vereist om zelfstandig bewijs te rechtvaardigen.
- Hints en correcties blijven geregistreerd en geven geen zelfstandig eerste-antwoordbewijs; geen inhoudscredit voor twee skills op één vraag.
- Open fase-3A-didactiek (hinttaal, notatie bij breuk→decimaal, grafiekbelasting) mag niet ongemerkt worden afgesloten omdat de gebruiker een proef als geslaagd heeft beoordeeld.
- Formele PO-/vmbo-normering en fysieke mobiele tests blijven aparte acceptatiestappen.

## Vrijgavevoorwaarden

**GO voor drie zelfstandige ontwerpgeneratoren na review van dit overlapbesluit. NO-GO voor een nieuwe actieve `rk.v.006` zolang geen onderscheidend bewijs is geleverd. NO-GO voor brede activering/nieuwe sessieversie vanuit alleen deze ontwerp-PR.**

Alle implementatie-PR's eerst draft, daarna checks en inhoudelijke review volgens `AGENTS.md`. Geen productiewijzigingen, geen publicatiewijzigingen en geen automatische activering in deze ronde.
