# Elektrochemielab – afbouwplan na visuele goedkeuring

## Vastgesteld
De gebruiker heeft de high-fidelity ontwerpillustratie van de Daniellcel goedgekeurd als **visuele referentie**. Het beeld is een mock-up, geen functionerende applicatie of technisch uitvoerbare SVG. Bouw deze uitstraling na met toegankelijke HTML/CSS en getekende, chemisch nauwkeurige SVG-objecten. Gebruik geen onjuiste visuele details blind uit een AI-afbeelding.

## Huidige codebasis
PR #201, branch `codex/elektrochemielab-integratie-fase7`, bevat losse prototypes, centrale index en navigatie, redoxkern en animatiepaden. Geen productiecode in `site/`. De mock-up is nog niet omgezet naar de Daniellcel-UI.

## Implementatievolgorde
1. **Daniellcel grafische herbouw:** twee transparante bekerglazen, Zn en Cu met verschillende visuele materialen, kleurloze Zn²⁺- en blauwe Cu²⁺-oplossing, transparante gebogen KCl-zoutbrug, uitwendige kabels en digitale voltmeter. Opstelling dominant in scherm; onderliggende tekst als begeleide panelen. Mobiel herpositioneren zonder horizontaal schuiven.
2. **Deeltjespaden:** elektronen alleen in draad, K⁺ en Cl⁻ alleen in zoutbrug. Zachte beweging zonder sprong-effect, pauze/herstart, snelheidsregeling en reduced motion. Correcte state per aansluitingen, halfreacties en animatie.
3. **Keuzemenu's en feedback:** links Zn-oxidatie versus Zn-reductie, rechts Cu-reductie versus Cu-oxidatie. Werkende cel alleen bij chemisch correcte combinaties; geen willekeurige halfcelcombinaties zonder uitbreiding van de redoxkern.
4. **Didactische verdieping:** begeleide uitleg, analytische vragen, structureren van halfreacties en totaalreactie, redoxkoppels, E° en examengericht redeneren. Correcte causale feedback; geen uitsluitend meerkeuze.
5. **Overige modules:** pas gemeenschappelijke visuele taal toe op accu/brandstofcel, energiedichtheid/rendement en energietransitie. Behoud de zelfstandige controlekernen en valideer chemische aannames.
6. **Kwaliteitscontrole:** Node-tests daadwerkelijk draaien; browser desktop/tablet/mobiel waaronder iOS Safari, accessibility en reduced motion; schermafbeeldingen ter goedkeuring; integratie in `site/` en tegelregistratie alleen bij vrijgave.

## Acceptatie bij ontwerpimplementatie
- Visuele gelijkenis van het labgevoel met goedgekeurde mock-up, zonder te doen alsof de mock-up al code is.
- Correcte richting elektronen Zn→Cu via draad en ionen Cl⁻→Zn / K⁺→Cu via zoutbrug.
- Standaardbronspanning 1,10 V alleen onder de juiste omstandigheden.
- Niet aangesloten of onjuiste reactiekeuze resulteert niet in een zichtbare werkende cel.
- Alle bediening via toetsenbord en aanraken; contrast en benoemde tekstalternatieven; minimaal 44px.
- Alle belangrijke vaardigheden van hoofdstuk 18 blijven gedekt.
- Geen impliciete merges van de vervangen bronprototypes #195, #197, #198 en #200.

## Status
Plan vastgesteld op ontwikkelbranch; nog geen browser-golden-master, volledige UI-implementatie of productievrijgave.
