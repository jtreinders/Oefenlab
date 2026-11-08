# Onafhankelijke bronreview bouwronde 4J

**Bron-GO voor acht inactieve kandidaten, alle vijf tiers. Productie-NO-GO.**
De reviewer is een andere agent dan de bouwer. Er zijn geen generatoren of
antwoordverwachtingen geschreven door deze reviewer. De precieze beoordeelde
bronhashes en veertig tieroordelen staan in `review.json`. Productie blijft
60 vaardigheden / 2.8.0; dit rapport verleent geen activeringsvrijgave.

| Vaardigheid | T1 | T2 | T3 | T4 | T5 | Primaire claimgrens |
|---|---|---|---|---|---|---|
| g.012 product | GO | GO | GO | GO | GO | Uitkomst/deelproducten; geen zelfstandig gekozen splits- of kolomstrategie |
| g.014 exact delen | GO | GO | GO | GO | GO | Quotiënt; overgeschreven terugcontrole levert geen zelfstandig bewijs |
| g.022 deelbaarheid | GO | GO | GO | GO | GO | Rest/besluit of grensveelvoud; geen bewijs van gebruikte deelbaarheidsregel |
| g.023 ggd/kgv | GO | GO | GO | GO | GO | Gevraagd numeriek uiterste; geen factorisatie- of vrije modelkeuzeclaim |
| g.026 omzetten | GO | GO | GO | GO | GO | Gevraagde notatie/teken/gehelen/rest; geen algemeen beeldmodelbewijs |
| g.033 herhaald nemen | GO | GO | GO | GO | GO | Breukwaarde herhaald nemen; geen dubbele v.006/v.008-credit |
| g.034 product breuken | GO | GO | GO | GO | GO | Product en gevraagde componenten; geen zelfstandige keuze van verkorten |
| g.035 quotiënt breuken | GO | GO | GO | GO | GO | Quotiënt/omkeerfactor; algemene hoe-vaakbetekenis vraagt aanvullend bewijs |

GO in deze tabel betekent dat de vorm verantwoord als begrensde bronkandidaat
kan worden bewaard. Alle primaire credit en automatische beheersing staan uit.
De catalogusdoelen worden daarmee niet als volledig zelfstandig beheerst verklaard.

## Onafhankelijk uitgevoerd

`review.test.mjs` reconstrueert 320 antwoorden uit uitsluitend zichtbare
opgavetekst en veldlabels: acht vaardigheden × vijf tiers × twee vormen × vier
seeds, inclusief 0 en de maximale unsigned seed. Het gebruikt eigen BigInt-
breuken en voor ggd/kgv een brute-force zoekroute. Het importeert geen makerorakel,
privéantwoorden, oplossingen of rekenkern als antwoordoracle. De bestaande
antwoordcontrole is wel het te onderzoeken systeem.

Alle verplichte antwoordvelden zijn afzonderlijk leeggemaakt en fout ingevuld.
Gelijkwaardige grotere tellers/noemers zijn geaccepteerd, behalve bij de expliciete
noemer- en vereenvoudigingsopdrachten van g.026.
Aanvullende aanvallen/grensankers controleren een vaste-ratiostrategie,
overdragingsstructuur, negatieve gemengde waarden, nulproduct/nuldeeltal,
verplichte omkeerfactor en publieke tussenuitkomstgrenzen. De oorspronkelijke
#370-handankers zijn behouden in `../fase1-review/risicos.test.mjs`; uitsluitend
de inmiddels verplichte ondermarges A −1, B 13 en C 13 zijn toegevoegd.
**13/13 tests groen**, circa 0,23 seconde tijdens de definitieve gerichte proef.

```sh
node --test bronnen/rekenlab/bouwronde4j-review/review.test.mjs bronnen/rekenlab/fase1-review/risicos.test.mjs
```

De eerste lokale proef vond een fout in de eigen promptparser: een optionele
slotzin werd als onderdeel van een breuk gelezen. Alleen de reviewparser is
hersteld; dit was geen generatorfout. Daarna zijn alle tests opnieuw geslaagd.
De snelle bestaande modelingang met deze reviewimports slaagde: **213/213**,
37,13 seconde, met een lokale verwijzing naar de afzonderlijke 4J-bronwerkboom.
Beide bouwcontroles: **57 bronbestanden / 75 browsermodules** actueel.
`tools/controleer.py`: **Alles in orde**.
De tests worden via de bestaande modelingang aangeboden. Deze review-PR is
inhoudelijk afhankelijk van de afzonderlijke 4J-bronlevering.

## Gevonden en door de bouwer hersteld

1. G.023 T2 bestond uitsluitend uit `2f` en `3f`. Zonder de algemene relatie te
   onderzoeken leverden `min/2` en `max×2` altijd het antwoord. Vijf verschillende
   coprime basisparen vervangen dit vaste patroon; de eigen aanval faalt nu
   voldoende vaak en controleert ten minste vier zichtbare verhoudingen.
2. G.012 T5 beloofde meerdere overdrachten terwijl bijvoorbeeld `112 × 42`
   slechts één standaardoverdracht had. De eerste deelvermenigvuldiging heeft
   nu gegarandeerd minstens twee overdrachten; dit is onafhankelijk herhaald.
3. Hulpniveau drie noemde aanvankelijk alleen de totaaluitkomst bij enkele
   samengestelde antwoorden. De bouwer heeft alle gevraagde deelproducten,
   teller-/noemerproducten, T5-tussenuitkomst en omkeerfactor toegevoegd.

De tiers verschillen inhoudelijk: plaatswaardestructuur, nulplaatsen,
restvoorwaarden, aantal gezamenlijke relaties, representatie/teken en
samengestelde bewerkingen. Hun volgorde is geen empirisch bewezen
moeilijkheidsschaal. Niet ieder bovenliggend geval is moeilijker dan ieder
onderliggend geval. G.012 T1 heeft slechts één niet-nul deelproduct; twee labels
maken daarvan geen tweede onafhankelijke denkstructuur. G.014-terugcontrole
staat grotendeels al in de opgave. G.023 T1 mag met min/max opgelost worden
omdat de ene waarde de andere deelt; dat rechtmatige kortere pad bewijst geen
algemene ggd/kgv-procedure. De inhoudelijke grens staat per vaardigheid in JSON.

## Hulp, feedback en toegankelijkheid

De code bewaart het eerste antwoord en de hulpstatus in het huidige tabblad.
Een verbetering na feedback is geholpen. Gegeven ontledingen en de omkeerfactor-
vorm zijn ondersteunde procedures. Hulpniveau twee kan de beslissende rekenopzet
al tonen; hulpniveau drie geeft antwoorden weg. Dat mag geen zelfstandig bewijs
worden bij latere integratie. Foutfeedback wijst op de betreffende handeling;
zij bewijst geen waargenomen leerlingstrategie of zekere diagnose.

De bron gebruikt tekst, native invoervelden/selects, expliciete labels en
native formulierindiening. De reviewer heeft de UI-code gelezen, geen eigen
browser- of schermlezerkampagne uitgevoerd. De bouwagent levert afzonderlijk
32 geslaagde Chromium-scenario's op 390/1280: alle acht vaardigheden op T1/T5,
Enter, drie hints en behoud van het eerste antwoord; geen gemelde fouten,
externe verzoeken of overloop. Dat is aangeleverd bewijs, geen hier opnieuw
uitgevoerde browserproef. Geen fysieke apparaten, schermlezeracceptatie,
volledige historische matrix of algemene WCAG-conformiteit geclaimd.

## Productiepoort blijft dicht

Een bronmerge activeert niets. Een afzonderlijke integratie moet bewijssignalen
per tier en representatie, G2/G3-bereikbaarheid, historische generatorversies,
sessies, hulpstatus, antwoordtypen, browserinterface, toegankelijkheid en
resultaatcontract 1.0 controleren. De bestaande technische Rekenhuis-ontvanger
blijft behouden; er wordt geen economie gewijzigd. Zonder deze controles en
werkelijke verplichte GitHub-CI geldt voor alle veertig tiers productie-NO-GO.
