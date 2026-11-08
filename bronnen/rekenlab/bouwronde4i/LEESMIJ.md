# Rekenlab 4I — instrumentkeuze en eigen meetplan

Zelfstandige inactieve bronproef voor rk.m.001. Geen productie-integratie.
De bestaande 4G-vormen T1–T3 blijven ongewijzigd beschikbaar. Deze map vervangt
voor toekomstig gebruik de twee T4-vormen en levert een lokale T5-docentroute.
Open na `python3 -m http.server 8243` de map
`http://localhost:8243/bronnen/rekenlab/bouwronde4i/`.

## Instrumentvergelijking

De hele doelband, één aflezing, maximale resolutie en eventuele tijdvoorwaarde
zijn expliciet. Kaarten scheiden naam, bereik, resolutie, tijd en voorwaarden.
Er zijn nul tot drie geschikte instrumenten. Bij tijdgelijkheid mogen alle
snelste geschikte instrumenten als beste worden gemarkeerd. Zonder tijdvoorwaarde
is geen unieke beste keuze geforceerd. Het zijn specificatie-instrumenten A/B/C;
geen claim van herkenning of bediening van echt glaswerk of schuifmaten.

Per instrument produceert de leerling drie getallen: ruimte onder de laagste
doelwaarde, boven de hoogste doelwaarde en resolutiemarge. Daarna toetst die bereik, resolutie, geschiktheid
en eventueel snelst geschikt afzonderlijk. Negatieve marges kunnen nodig zijn;
een positief maximumoverschot alleen bewijst nog geen voldoende onderbereik.
De centrale exacte corrector beoordeelt de getallen. Alle verplichte onderdelen
moeten kloppen; alleen een geschikte letter of positieve reden is onvoldoende.
Vrije argumentatie is hiermee niet automatisch beoordeeld: dit is een expliciet
begrensde onderbouwing via criteria en berekeningen.

R01: beide oude optielekken zijn verwijderd. `review.mjs` herneemt de resterende
6.000 parameter-tuples uit #292 (1000 seeds × drie grootheden × twee vormen).
De eerste proef toonde “overal ja” als zwakke route bij uitsluitend beslissingen:
771/3000 vergelijkingen en 96/3000 beste-keuzes. Dit leidde tot verplichte eigen
numerieke marges. De definitieve proef staat in `antipatronen.json`. De daarin
getoonde uniforme binaire baseline geldt alleen voor de beslissingsvelden, niet
voor het volledige antwoord en is door correlaties geen realistische volledige
kansbaseline. Er is geen uniforme gokkans op eigen getallen. Geen enkele geteste
blinde route lost het volledige definitieve antwoord gegarandeerd op.

## Meetplan en lokaal beoordelingslogboek

`meetplan.mjs` hergebruikt het goede gesloten rekenmodel uit 4G. Het eigen plan
komt eerst. Het controlegeval wordt pas beschikbaar na een niet-lege eigen
methode, en markeert volgende versies als geholpen. De vloeistofvariant spreekt
consequent over gelijke porties, zonder stapelen van voorwerpen.

De zeven rubriccriteria zijn methode, bereik, resolutie, uitvoerbaarheid,
aannamen, foutgrenzen en conclusie. De docent kiest per criterium voldoende,
bespreken of onvoldoende en voegt feedback toe. Andere uitvoerbare methoden
kunnen slagen onder andere verdedigbare aannamen. De docent beoordeelt dat;
geen trefwoord- of AI-beoordelaar. De controleberekening blijft uitsluitend een
automatisch controleerbaar deelantwoord, ook als de docent nog niets beoordeeld
heeft of het plan heeft afgekeurd.

`review-record.mjs` is een klein inhoudsonafhankelijk versielogboek. Het kopieert
antwoorden bij indiening, bewaart de hulpstatus per versie en koppelt elke
docentnotitie aan een vaste versie-ID. De eerste versie wordt nooit vervangen.
JSON-download gaat rechtstreeks naar het eigen apparaat; geen leerlingdata naar
een server. Het prototype bewaart alleen in het tabblad, geen database/accounts
of automatische hervatting. De notitie is geen geverifieerde docentidentiteit of
geldig Rekenhuis-resultaat. Alle `evidenceEligible`-vlaggen blijven false.

## G2/G3: afzonderlijk bewijsbehoud

R08 is echt: actuele G2 filtert `tier >= state.tier`; alle lagere tiergebonden
signalen verplichten op T5 maakt beheersing onbereikbaar. Alleen T5 verplichten
laat de lagere handelingen onbewezen. Productieplanner en drempels blijven intact.

Voorstel: behoud een apart primair bewijsregister per inhoudssignaal, naast de
bestaande recente prestatie op doel-tier. Elk verplicht signaal vraagt voorlopig
twee verschillende zelfstandig juiste eerste antwoorden. Een signaalcontrole
mag op de eigen inhoudstier worden gepland, zonder promotie- of prestatiecredit
op de hogere doel-tier. Promotie blijft uit de actuele doel-tier komen. De
modelproef `bewijsvoorstel.mjs` kan daarom nooit promotie toekennen.

Een recent onjuist signaalantwoord maakt dat signaal opnieuw open; hulp en
verbeteringen leveren geen zelfstandig nieuw bewijs. Andere skillIds tellen
niet mee. Voor open plannen is een echte docentbeslissing vereist, niet alleen
een rekenantwoord. De voorgestelde termijn van zeven dagen is experimenteel:
geen formele norm. G3 vereist bewijs na de start van de afzonderlijke controle,
ook voor lagere signalen; oud bewijs laat G3 niet automatisch slagen. Dit kan
meer dan tien beurten vragen en moet over sessies heen kunnen doorlopen.

De onafhankelijke handgeschreven modeltests tonen bereikbaarheid én afwijzing
van verouderd, geholpen, secundair, verbeterd en onbeoordeeld bewijs. Ze wijzigen
de productieplanner niet en bewijzen geen budgetneutrale toekomstige planning.
Nog te besluiten: vereiste signalen per vaardigheid, geldigheidsduur, frequentie,
ondersteuningsroutes, maximale wachttijd en docentidentiteit in een lokale app.

## Acceptatie en testen

T4: GO voor de begrensde bronvergelijking, onder voorbehoud van onafhankelijke
didactische beoordeling. T5: GO als lokale docentopdracht, NO-GO voor volledige
automatische beheersing. Hele vaardigheid: NO-GO voor productie tot de docent-
en bewijsroute expliciet zijn besloten, geïntegreerd en gecontroleerd.

```sh
node --test bronnen/rekenlab/bouwronde4i/tests/model.test.mjs
node bronnen/rekenlab/bouwronde4i/review.mjs
```

De tests zijn aangesloten op de bestaande modeltest-ingang; geen nieuwe workflow.

## Uitgevoerde controle en beelden

Snelle bestaande set plus 4I: **188/188 in 70,81 s**. De drie gerichte modeltests
zijn na aanscherping van hulpstatus, leesbare docentpreview en minimale
signaaltier opnieuw geslaagd. Bronbouw 57 / browserbouw 75 bestanden in orde;
repositorycontrole geen fouten, bestaand aandachtspunt Meetlab ongewijzigd.
Geen volledige historische of productiebrowsermatrix herhaald.

De ene beperkte bronbrowsercampagne omvatte 390/1280 px: vergelijk/beste en het
meetplan, inclusief eerste plan vóór controleberekening, toetsenbordindiening,
correcte deelberekening zonder planbewijs en versiegebonden docentfeedback.
Na visuele inspectie is alleen de docentweergave leesbaarder gemaakt en gericht
bijgewerkt, zonder brede herhaling. Geen pagina-/HTTP-fouten, externe requests of
overloop. Beelden zijn daadwerkelijk beoordeeld op invoerbaarheid en leesbaarheid.
Lange mobiele formulieren vragen veel scrollen; dit blijft een productiepunt.

- Instrumentvergelijking: [mobiel](beelden/instrumentvergelijking-390.png),
  [desktop](beelden/instrumentvergelijking-1280.png).
- Zelfstandig meetplan: [mobiel](beelden/zelfstandig-meetplan-390.png),
  [desktop](beelden/zelfstandig-meetplan-1280.png).

Volledig browserresultaat staat bij 4H; de scriptinvoer kan afzonderlijke
checkouts A/B/C gebruiken. Geen WebKit, fysieke apparaten, schermlezer of
onafhankelijke docent-/leerlingvrijgave geclaimd. Draft-CI is geen groen bewijs.
Zie [integratievoorstel](integratievoorstel.md) voor D en de vrijgavevoorwaarden.

## Afzonderlijk herstel uit #370, 8 november 2026

Alleen de 4I-correcties zijn overgenomen: hulp- en feedbackinhoud met
antwoordgrens, taakversie en logboek `local-review-2`, rubricratings per versie,
conceptbehoud bij taakwissels, portietekst in de controleberekening en expliciet
primair bewijs in het bewijsvoorstel. De importcorrecties horen bij #350;
#348 en de gecombineerde reviewbranch zijn niet in deze branch opgenomen.

Bronversie `ontwerp-4i-2` vereist drie eigen marges: ook de ruimte onder de
laagste doelwaarde. Daardoor moet een leerling een tekort aan onderbereik
zelf numeriek onderbouwen. Alle bestaande beslissingen blijven verplicht.
De gerichte onafhankelijke specificatietoets berekent dit uit publieke kaarten,
inclusief nul tot drie geschikte instrumenten en twee/drie gelijke winnaars.
Geen automatische beoordeling van het eigen meetplan of geverifieerde identiteit.

Herstelacceptatie: snelle modelingang na samenvoegen van actuele main 195/195
(44,37 s), vijf gerichte modeltests groen, 6.000 aanvalstuples opnieuw uitgevoerd,
beide bouwcontroles 57/75 en repositorycontrole zonder fouten. De gerichte
Chromium-proef op de bytegelijke instrumentmodule in de dossierwerkboom slaagt
op 390/1280: drie marges, alle geschiktheidskeuzes en toetsenbordindiening.
Een onafhankelijke review vond de logboeklimiet; die wordt nu vóór mutatie bewaakt
(100 antwoorden, 200 notities, 500 gebeurtenissen, omvangsgrens). Bij weigering
blijft de vorige versie downloadbaar. Het eigen meetplan blijft docentgestuurd.
