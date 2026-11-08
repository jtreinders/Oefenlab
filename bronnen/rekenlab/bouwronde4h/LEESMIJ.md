# Rekenlab 4H — meetprecisie

Inactieve, zelfstandige bronkandidaat voor rk.m.010. Productie blijft 60 / 2.8.0.
Start in de repositoryroot `python3 -m http.server 8242` en open
`http://localhost:8242/bronnen/rekenlab/bouwronde4h/`.
Geen accounts, netwerkbeoordeling, resultaat-export of aanpassing van productie.

De façade gebruikt de bestaande RNG, rationale kern en centrale getalcorrector.
De antwoordbundel is een lokaal prototypecontract: elk getal wordt afzonderlijk
exact beoordeeld; elk vereist veld moet kloppen. Dit is geen tweede sessieplanner.
`publicQuestion` bevat geen verwachte antwoorden, hints of oplossingen. De bron
is openbaar: dit is geen beveiligde toets. Seeds zijn unsigned 32-bit integers.

## Leerdoelenmatrix en bronacceptatie

| Tier | Zelfstandige vormen | Vereiste handelingen | Rekenkundig bewijs / grens | Bronbesluit |
|---|---|---|---|---|
| 1 | horizontale wijzer; verticale verschoven schaal | intervalschaal bepalen én pijlwaarde aflezen | twee eigen getallen; geen tekst die het aantal stappen naar de pijl geeft | Afbeelding en seriële schaal afzonderlijk; onafhankelijke herbeoordeling vereist |
| 2 | directe afronding; bekende systematische afwijking corrigeren vóór afronden | aangrenzende stappen, eventueel correctie, rapportage | geen notatie-/significantecijferclaim | GO bron |
| 3 | interval en breedte; interval en toetswaarde | grenzen uit totale fout afleiden; interpreteren | Ja/Nee alléén nooit voldoende | GO bron |
| 4 | afrondband plus instrumentfout; maximaal toegestane stap | grenzen combineren inclusief grensconventie; inverse budgetberekening | open bovengrens apart; geen statistische onzekerheid | GO bron |
| 5 | verschil met extremen en besluit; drie instrumentbudgetten | extremen produceren, besluit onderbouwen met getallen; bereik en vier bijdragen toetsen | besluit en berekeningen samen nodig; vrije argumentatie niet automatisch beoordeeld | GO voor begrensde rekenbesluiten; NO-GO voor onbeperkt open betoog |

GO bron betekent dat de gevraagde uitkomsten inhoudelijk passen. Het is een
zelfbeoordeling van de maker, geen onafhankelijke docentacceptatie. Voor elke tier
blijft productie NO-GO tot afzonderlijke didactische vrijgave, integratie en
vereiste controles. Een juist antwoord bewijst geen waargenomen denkstrategie.
Wie buiten de app rekent kan evenzeer juist antwoorden; dat geldt ook voor open
getalinvoer. Er wordt geen volledige beheersing toegekend.

De variatie is inhoudelijk: beeldoriëntatie en verschoven nulpunt; corrigeren
vóór afronden; intervalbreedte versus grenslidmaatschap; voorwaarts interval
versus inverse resolutie; verschilbewijs versus foutbudget. Andere eenheden,
getallen of seeds tellen niet als nieuwe denkhandeling. Zie de reproduceerbare
[120 docentvoorbeelden](voorbeelden.md), tien vormen × drie dimensies × vier seeds.

## Fysisch model

Resolutie is de kleinste schaalstap, geen garantie voor nauwkeurigheid. Afronden
naar een dichtstbijzijnde positieve stap met halfgevallen naar boven geeft
[x−s/2;x+s/2). Een aparte gesloten instrumentfoutband ±e verruimt dit tot
[x−s/2−e;x+s/2+e). Een totale gegeven grens wordt niet nogmaals met afronding
uitgebreid. In T2 is een bekende constante afwijking corrigeerbaar; dat is geen
willekeurige onzekerheidsbijdrage. Een onbekende gedeelde offset kan bij een
verschil wegvallen; T5 sluit die expliciet uit. Alle combinaties van opgegeven
begrensde fouten zijn toegestaan: worst-case optellen, geen wortelsom,
standaardafwijking of betrouwbaarheidspercentage. De term meetonzekerheid is
breder dan dit deterministische model. Meer decimalen bewijzen geen kleinere fout.

Bij gesloten verschilbanden is een strikt positieve ondergrens noodzakelijk voor
B>A. Een raakpunt bij nul bewijst dat niet; het bewijst ook geen gelijkheid.
T5-instrumenten hebben een verschilgrens s+2e: twee halve stappen plus twee
instrumentgrenzen. Bereik en foutbudget zijn afzonderlijke voorwaarden.

## Antwoordlekken en onafhankelijke rekentoets

R02/R03/R04: geen aangeboden berekende intervalopties, minderheidsgroep of vaste
instrumentrang. Eigen grenzen plus aparte beslissingen zijn verplicht.
R05: uitsluitend de laatste waarde wordt afgerond; geen “Rond niet af”-conflict.
R06: SVG-schaal met variabel begin, stap, pijl en oriëntering. De afbeelding is
statisch; alle invoer en bediening gebruikt native toetsenbordbediening. Naast de SVG staat de vorm **Streep voor streep lezen**. Deze toont in volgorde
alle streepjes, uitsluitend de oorspronkelijke drie labels en de wijzer. Geen
berekende stap, pijlwaarde of afstandsaantal wordt toegevoegd. De leerling telt
zelf intervallen. Dit beoordeelt seriële schaalinterpretatie en rekenkundig
afleiden; het bewijst geen visuele plaatswaarneming. Vormwissels worden bij het
eerste antwoord als meerdere gebruikte representaties vastgelegd. De beide
vormen geven geen automatisch uitwisselbaar beheersingsbewijs. Alle primaire
credit blijft uitgeschakeld. Native select en een semantische lijst maken de
route bruikbaar met toetsenbord en toegankelijkheidsboom; echte schermlezer- en
leerlingacceptatie moeten afzonderlijk worden vastgesteld.
R08 is geen generatorfix: zie het afzonderlijke bewijsontwerp in 4I.

Het eigen fixed-point-orakel leest alleen publieke gegevens en importeert geen
makerrekenfuncties. Veldmutaties toetsen dat geen verplicht deel kan worden
overgeslagen. `review.mjs` herneemt 12.000 .010-tuples uit de 18.000-aanvalsbasis
van #292; de overige 6.000 horen bij .001 in 4I. Dit controleert het verdwijnen
van de lekvorm, geen leerlingprestatie. `antipatronen.json` bevat daarnaast
acht blinde strategieën per tier en een empirische, naar vorm gestratificeerde
kansbaseline uit een apart trainingsdeel. Er is geen uniforme gokkans op open
getallen. Nul successen is bewijs binnen deze steekproef, geen universele garantie.

## Reproductie

```sh
node --test --test-skip-pattern='\(volledig\)' bronnen/rekenlab/bouwronde4h/tests/*.test.mjs
node --test --test-name-pattern='\(volledig\)' bronnen/rekenlab/bouwronde4h/tests/*.test.mjs
node bronnen/rekenlab/bouwronde4h/review.mjs
node bronnen/rekenlab/bouwronde4h/voorbeelden.mjs --check
```

De volledige gerichte test heeft `(volledig)` in de naam en wordt via een import
in de bestaande modeltest-ingang aan de volledige workflow aangeboden. De
snelle set slaat deze over. Er zijn geen workflow- of timeoutwijzigingen.

## Herstel en onafhankelijke hercontrole 8 november 2026

Bronversie `ontwerp-4h-2` sluit pijlposities op hoofdlabels uit; de 120 voorbeelden
zijn opnieuw gegenereerd. De productieversie blijft 2.8.0. De drie hints zijn nu
achtereenvolgens bereikbaar; het eerste antwoord bewaart ook alle gebruikte
schaalrepresentaties. Een latere vormwisseling herschrijft dat antwoord niet.

Een afzonderlijke reviewagent beoordeelde de concrete code en gaf **bron-GO**
voor alle vijf tiers binnen bovenstaande grenzen. Eigen reconstructie vanuit
uitsluitend seriële labels en rijposities: 200 T1-gevallen groen, nul pijlen op
hoofdlabels. Vijf gerichte tests en voorbeeldencheck door deze reviewer groen;
mobiele screenshot daadwerkelijk bekeken. Dit is geen leerlingvalidatie.

Uitgevoerd door de implementatieagent: snelle modelingang 190/190; gerichte
4H-tests 5/5; 12.000 historische aanvalstuples en acht blinde strategieën per tier;
57 bronbestanden en 75 browsermodules met `--check`; repositorycontrole zonder
fouten. `tests/browser-schaal.cjs`: vier Chromium-gevallen op 390/1280 met beide
schaalvormen, toetsenbordindiening, toegankelijkheidsboom, eerste antwoord en
geen pagina-/HTTP-fouten, externe verzoeken of overloop. Mobiel beeld bekeken.
Geen fysieke schermlezer-/leerlingproef, WebKit of volledige historische
browsermatrix uitgevoerd. Bron-GO is geen productie-GO: G2/G3-bewijsbeleid,
versiebehoud, runtime-interface en volledige integratieacceptatie blijven nodig.
