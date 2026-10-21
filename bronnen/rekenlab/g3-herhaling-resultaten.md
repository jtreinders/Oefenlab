# G3 — herhaling, beheersing en resultaatregistratie

Status: **ter controle**. Uitvoering op `feature/rekenlab-g3-herhaling-resultaten`, vanaf main `c54c934`. PR #54 is op 21 oktober 2026 om 14:37 UTC gemergd; de implementatie begon pas na controle van die merge. Het eerdere vooronderzoek bleef uitsluitend analyse. G1 en G2 zijn behouden; geen wijzigingen aan Rekenhuis, generatoren, vaardigheids-ID’s, centrale bank, gedeelde sitebestanden of infrastructuur.

## Correcties en herhalingsregels

`review.mjs` bevat een kleine afzonderlijke herhalingscontrole, aangeroepen door de bestaande adaptieve kern en sessieplanner. De promotiestreak blijft alleen voor promotie/consolidatie. Twee oude successen plus één nieuw succes kunnen de herhalingsdatum niet langer vernieuwen.

- Standaard wordt een beheerste vaardigheid na zeven dagen opnieuw gevraagd. `reviewAfterDays` is configureerbaar; `reviewIntervals` kan dit per skillId overschrijven. De grens is inclusief: op de exacte vervaldatum is herhaling nodig. De ankerdatum is de laatste geslaagde controle, anders het moment van actuele beheersing, met de bestaande laatste-oefendatum als oude fallback.
- De controle start bij het uitgeven van een opgave. Ze bewaart een eigen ID, vervaldatum, startmoment en referentietier. Een eerder uitgegeven opgave, ook een oude herstelde pending zonder uitgiftemetadata, is geen nieuw herhalingsbewijs. De volgende passende opgave kan dat wel zijn.
- Standaard zijn minstens **drie opeenvolgende zelfstandige successen, drie verschillende inhoudssleutels en twee essentiële structuren** nodig. Hiervoor worden uitsluitend de bestaande G2-features gebruikt. `reviewSuccesses`, `reviewMinContents` en `reviewMinStructures` zijn configureerbaar. Op versie 1 ontbreekt dit inhoudsbewijs; een oude sessie kan correct worden afgerond, maar afronding van de nieuwe controle wacht op voldoende versie-2-bewijs.
- Een fout of hint op referentieniveau verbreekt de zelfstandige controlereeks en wist haar huidige inhoudsdekking. De poging, het aantal eerdere fouten en het gedeeltelijke verloop blijven zichtbaar in de interne registratie. Verbeterpogingen tellen niet opnieuw als zelfstandig bewijs.
- Vragen onder de referentietier tellen als ondersteuning en wissen reeds passend bewijs niet. Ze kunnen de controle niet afronden. Een promotie verhoogt zo nodig de referentietier en vereist nieuw passend bewijs; een verlaging verlaagt de oorspronkelijke controle-eis niet.
- Na voldoende bewijs én actuele beheersing wordt de controle `passed` en krijgt `reviewPassedAt` de bewijsdatum. Daar begint het volgende interval. De laatste tien geslaagde controles blijven bewaard, elk met maximaal twintig recente controlepogingen. Een onafgemaakte controle bewaart dezelfde begrensde pogingdetails, plus cumulatieve tellers en begrensde inhoudssleutels.
- Een open controle blijft `pending`, ook bij verlies van actuele beheersing, stoppen of een nieuwe sessie. Daardoor verdwijnt de herhalingsvraag niet doordat `mastered` onwaar wordt. De bestaande G1-prioriteit blijft begrensd; andere gekozen vaardigheden blijven bereikbaar. Er wordt geen nieuw statistisch leermodel ingevoerd.

Deze aantallen en intervallen zijn **experimentele ontwerpkeuzes**, geen officieel gevalideerde onderwijsnormen. Een korte geslaagde controle is geen bewijs van volledige of duurzame vaardigheidsdekking. De bestaande G2-eisen voor actuele beheersing blijven daarnaast gelden.

## Actueel, historisch en herhalingsresultaat

`skill.mastered` blijft de actuele voorlopige status en kan vervallen als nieuw bewijs onvoldoende is. `learner.firstMastery[skillId]` is het historische eerste feit. `skill.review` en `skill.reviewHistory` beschrijven de latere controle. Deze drie registraties zijn onafhankelijk: opnieuw voldoende presteren maakt geen tweede eerste gebeurtenis.

Bij een tierverlaging kan de leerling opnieuw voldoende bewijs op haar huidige lagere tier opbouwen, terwijl een eerdere herhalingscontrole op de hogere referentietier nog openstaat. Die situaties worden niet als dezelfde uitspraak geregistreerd. De engine oefent via de bestaande routes verder; er wordt geen onbeperkte voorvaardigheidsketen toegevoegd.

Bij herstel worden geldige historische feiten behouden en zo nodig uit een aanwezige geldige sessiegebeurtenis teruggevonden. Wanneer een bewaarde vaardigheid wel `mastered=true` zegt maar geen historisch eerste feit meer beschikbaar is, wordt geen nieuwe historische datum verzonnen. `firstMasteryUnknown` onderdrukt een nieuw eerste feit. De interface meldt herstelproblemen en bewaart waar mogelijk de oorspronkelijke opslag als herstelkopie.

## Identiteit en eerste antwoorden

Nieuwe sessies krijgen standaard een UUID. De kern wijst een ongeldig of reeds gebruikt expliciet sessie-ID af. Een interne lokale lijst bewaart gebruikte sessie-ID’s; bij oudere opslag worden beschikbare historische vraag-ID’s en de huidige sessie als bron gebruikt. Nieuwe expliciete IDs zijn maximaal tachtig tekens, zodat afgeleide resultaat-/antwoord-ID’s binnen de bestaande ontvangergrens blijven. Geldige oudere sessie-ID’s worden bij herstel niet herschreven.

Vraag-ID’s blijven `sessionId:qN`, één per eerste antwoord. De werkelijk bevraagde vaardigheid, generatorversie, seed en vooraf vastgelegde moeilijkheidsrelatie blijven op de eigen rij staan. Een latere tierwijziging past die relatie niet aan. Dubbele indiening van dezelfde vraag retourneert de reeds verwerkte rij, ook na herladen, zonder extra geschiedenis, controlepoging of eerste gebeurtenis.

Tien eerste antwoorden maken de sessie afgerond; een verbetering is geen elfde antwoord. `retry()` beoordeelt de oorspronkelijke opgeslagen opgave, niet door de aanroeper gewijzigde parameters. Verbeteringen krijgen een aparte registratie met poging-ID, vraag-/skill-ID, datum en beoordeling in `session.improvements`. Dezelfde poging-ID wordt binnen de behouden sessie slechts eenmaal opgeslagen. Deze registratie blijft in de lokale snapshot; zij verandert de eerste antwoorden, beheersingsberekening of Rekenhuis-export niet. De UI bewaart geen ruwe leerlinginvoer in deze registratie.

## Actieve en definitieve resultaat-ID’s

Een actieve `summary()` krijgt `sessionId:result:active:N`, waarbij N het aantal verwerkte eerste antwoorden is. De inhoud van de samenvatting verandert alleen door zo’n antwoord; hintgebruik op een nog niet ingediende vraag en verbeteringen veranderen die geëxporteerde inhoud niet. Dezelfde inhoud houdt bij herladen/herhaalde export dezelfde identiteit. Een nieuw eerste antwoord levert andere inhoud én een andere actieve identiteit op.

Bij nieuwe sessies wordt de definitieve uitvoer `sessionId:result:completed` of `sessionId:result:aborted`. De voltooiingsmarker in `events` blijft afzonderlijk `sessionId:completed`. Hiermee hebben de samenvatting en de marker verschillende rollen en IDs. Bij reeds opgeslagen oudere definitieve sessies blijft de oude buitenste ID behouden; die vorm wordt niet achteraf herschreven. Daar is de buitenste ID de verwijzing naar dezelfde oude voltooiingsgebeurtenis, niet een tweede beloonbare gebeurtenis.

De uitvoer bevat nog exact dezelfde negen bovenste contractvelden. `review`-informatie kan als bestaande aanvullende adaptatiegegevens in een antwoordrij staan; de interne controlehistorie, gebruikte-sessie-ID-lijst en verbeterlog worden niet aan Rekenhuis geleverd. Herhaald exporteren of het verbeteren na afronding verandert het definitieve resultaat niet.

## Contract 1.0 en Rekenhuis

`resultaat.schema.json` en de Rekenhuis-bronnen zijn ongewijzigd. De huidige validator accepteert afgeronde en afgebroken sessies en weigert actieve voortgang. Dat gedrag is behouden. Rekenhuis ontdubbelt beloningen op sessie-ID en historische beheersing op skill-/event-ID. Er wordt geen livebezorging, muntberekening of beloningsautoriteit aan de rekenengine toegevoegd.

De aanvullende semantische validatie in `recovery.mjs` controleert onder meer status/tien antwoorden, alles-goed, unieke antwoord-ID’s, bestaande skillIds, tiers, moeilijkheidsrelatie en historische gebeurtenissen. Deze controle vult het bestaande schema aan; er wordt geen uitgebreidere dekking van het JSON-schema geclaimd dan daadwerkelijk getest. De tests voeren positieve en negatieve tegenvoorbeelden ook door de echte ongewijzigde Rekenhuis-validator. Een contractwijziging of aanpassing van de ontvanger was niet nodig.

## Opslag en compatibiliteit

Opslag blijft schema 1 en `rekenlab_v1`. `recovery.mjs` valideert voor gebruik en isoleert defecte onderdelen. Een ongeldige lopende sessie hoeft geen geldige vaardigheidshistorie of eerste-feitenledger te wissen. Ongeldige planning, controlegegevens of verbeterlog worden afzonderlijk verwijderd met een herstelmelding. De app bewaart zo mogelijk de oorspronkelijke tekst in `rekenlab_recovery_v1`, ook bij onleesbare JSON. Bij geblokkeerde opslag blijft oefenen in het geopende venster mogelijk.

G1-routes, G2-voortgang, de begrensde G2-overgang voor bestaand beheersingsbewijs en oude generatorversies blijven ondersteund. Alle oude wiskundige opgaven blijven dezelfde uitkomst houden. Ontbrekende nieuwe herhalingsvelden leveren geen verzonnen nieuw bewijs op. Eerste historische IDs worden niet gemigreerd naar nieuwe IDs.

Een volledig gewiste of teruggezette lokale opslag kan geen absolute apparaatoverschrijdende uniciteit garanderen. Ook gelijktijdige tabbladen hebben geen centrale transacties of gemeenschappelijke serveridentiteit. De sessie-ID-lijst groeit mee met het aantal gebruikte sessies; alleen de huidige sessie, inclusief haar verbeterlog, blijft inhoudelijk bewaard. De herstelkopie bevat dezelfde lokale voortgang en mag alleen met kennis van deze beperking handmatig worden gebruikt. Er zijn geen accounts, servers of database toegevoegd.

## Testen en resultaten

- **70/70 modeltestgroepen**: de bestaande acht basisgroepen, zestien G1-groepen, 23 G2-groepen en 23 G3-groepen. De generatorcontrole omvat nog steeds 20.000 oude en 43.000 nieuwe parametersets met onafhankelijke verwachte antwoorden, plus de bestaande aanvullende checks. Er zijn geen nieuwe generatorfamilies toegevoegd.
- G3: exacte datumgrenzen en 1/7/30-dagenintervallen; een vaardigheidseigen interval; oude streak; nieuwe en gedeeltelijk mislukte controles; hints; oude uitgifte; lager/hoger niveau; vrijwel identieke vragen; verlies/herwinnen; meerdere cycli; gemengde en afgebroken sessies; herstel; actieve/definitieve IDs; herhaalde indiening/export; verbeterlog; ID-hergebruik; oude snapshots; beschadigde gegevens; ontbrekende/tegenstrijdige historische feiten; positieve en negatieve contractgevallen.
- De G1/G2-speelhulpen gebruiken nu expliciet hun bestaande gesimuleerde tijd bij sessiestart. De G1-plannerstresstest stelt ook de nieuwe eigen herhalingsdrempel hoog in om de oorspronkelijke blijvende-voorrangsconditie te behouden. Geen verwachting of garantie is afgezwakt en geen test uitgeschakeld.
- **28/28 actuele Rekenhuis-modelgroepen** geslaagd, uitsluitend als compatibiliteitscontrole; Rekenhuis is niet aangepast.
- `controleer.py`: **76 HTML-bestanden, 36 onderdelen in acht vakken**, alles in orde. `audit-controles.py`: geslaagd.
- Bestaande algemene browsercontrole: **61 pagina’s in orde**, met alleen de twee bekende Schakelingenlab-scrollwaarschuwingen. De repositorytool is ongewijzigd; een lokale runner kiest de geïnstalleerde Edge-browser.
- De gerichte browserproef gebruikt echte module-workers voor gedeeltelijke herhaling, verbeterlog na herladen, actieve resultaat-ID’s, kapotte sessies met behoud van historische feiten en een herstelkopie bij onleesbare JSON. De volledige matrix omvat 295 combinaties en is geslaagd; de definitieve GitHub-status wordt bij de PR vastgelegd. Een eerste volledige run had een feedback-time-out; een herhaling slaagde. De testhulp wacht nu ook op de voltooide herstel-/next-route voordat zij nieuwe fixture-opslag injecteert, en meldt bij een fout de opgave en feedback. Assertions zijn niet gewijzigd; de precieze oorzaak van de eerste time-out is niet bewezen.
- De technische demo gebruikt nu ook bij sessiestart een expliciete testtijd en is opnieuw uitgevoerd. Modelantwoorden in die demo zijn geen leerlingproef.

## Grenzen en eerste klassentest

Niet uitgevoerd: echte leerlingen, fysieke tablets, Safari/Firefox en volledige schermlezerproef. Lokale opslag is geen beveiligd toets- of beloningssysteem. De onafhankelijke wiskundige generatorcontroles valideren berekeningen, geen onderwijsnormen.

Advies: laat een docent eerst met enkele leerlingen twee korte gemengde sessies en een later herhalingsmoment proberen. Neem een sterke, wisselende en hulpafhankelijke route mee. Onderbreek en herlaad één reeks; laat één eerste fout verbeteren. Controleer dat de docent actuele beheersing, een historisch eerste feit en een gedeeltelijke/geslaagde herhaling uit elkaar kan houden. Gebruik geen claim van duurzame beheersing en koppel er nog geen automatische echte beloning aan.

De oplevering bestaat uit één pullrequest ter beoordeling. Geen automatische merge of publicatie.
