# Bouwronde 4J — acht inactieve rekenkandidaten

Selectie uit de actuele inventarisatie: rk.g.012/.014/.022/.023/.026/.033/.034/.035.
Productie blijft 60 vaardigheden / 2.8.0. Dit bronmateriaal registreert geen
vaardigheden, sessies, beheersing of beloning. Geen G1/G2/G3-wijziging.

De ontbrekende product-/deelprocedures sluiten aan op bestaande tafels en
plaatswaarde. Deelbaarheid en gemeenschappelijke noemers ondersteunen breuken.
Gemengd/onecht omzetten, herhaald nemen, product en quotiënt vullen aantoonbare
gaten; b.recognize of b.quantity worden niet als dekking voor deze doelen geteld.
Er zijn acht makers binnen één façade, geen nieuwe rekenengine. Rationale waarden,
vermenigvuldigen/delen en ieder antwoorddeel gebruiken bestaande kernhelpers en
de centrale corrector. Alleen het onafhankelijke testorakel rekent afzonderlijk.

## Leerdoelen, tiers en vormen

`definitions` in `index.mjs` bevat vijf expliciete descriptoren per vaardigheid.

| ID | Handeling | Vormen | Betekenisvolle tieropbouw |
|---|---|---|---|
| g.012 | Product buiten directe tafels uitrekenen | heel product; gegeven splitsing met deelproducten | plaatswaardeschaal; gegarandeerde overdracht; twee plaatswaarden; interne nul; drie deelproducten |
| g.014 | Exact geheel quotiënt uitrekenen | quotiënt; met expliciete terugcontrole | ronde tientallen; interne deelrest/overdracht; nul in quotiënt; tweecijferige deler; eerst som/verschil |
| g.022 | Deelbaarheid/rest en volgend veelvoud | rest + besluit; kleinste veelvoud vanaf inclusieve grens | 2/5/10; 3/9; 4/8; 6/12; twee delers onafhankelijk |
| g.023 | Ggd/kgv bepalen | grootste deler; kleinste positief veelvoud | volledige deelbaarheid; gedeelde factor; ook onderling ondeelbaar; drie waarden; groeps-/periodieke context |
| g.026 | Gemengde en onechte vorm omzetten | voorgeschreven noemer; teken/gehelen/echte rest | eenheidsrest; meerdere delen; ook rest nul; verkleinbare rest; negatief geheel teken |
| g.033 | Een breukwaarde herhaald nemen | symbolisch product; aantal gelijke herhalingen | eenheidsbreuk; meer delen/ook nul herhalingen; onecht; gemengd; twee aantallen samen |
| g.034 | Product van twee breukwaarden | product; gegeven teller-/noemerontleding | eenheidsbreuken; echte breuken; kruislings verkorten; onecht/gemengd; getekend/ook nul |
| g.035 | Quotiënt van breukwaarden | quotiënt; expliciete omkeerfactor + quotiënt | gehele verhouding eenheidsdelen; geheel door echte breuk; niet-geheel quotiënt; onecht/gemengd; getekend/ook nul deeltal |

Alle tiers en beide vormen zijn direct reproduceerbaar via de façade en de
broninterface (`python3 -m http.server 8253` vanuit de repositoryroot, daarna
`/bronnen/rekenlab/bouwronde4j/`). De makers zijn deterministisch op ID, tier,
variant en unsigned seed. De descriptoren zijn geen leerjaren of 1F/2F-claims.
De opbouw beschrijft verschillende bewerkingen/structuren; zij bewijst geen
empirische moeilijkheidsvolgorde voor iedere leerling. Hogere tiers bevatten
waar nodig ook eenvoudige of nulgevallen.

## Bewijsgrenzen en didactische reviewvragen

Een eerste correct antwoord bewijst uitsluitend de expliciet gevraagde
rekenuitkomst(en), onder de gegeven structuur. Geen gekozen algoritme,
kolomsgewijs werken, begrip van een beeldmodel of automatiseringssnelheid wordt
afgeleid. G.014-controle kan uit de opgave worden overgeschreven, maar het
quotiënt blijft verplicht; de controle alleen krijgt geen credit. G.026 vraagt
bij gemengde vorm drie delen zodat dezelfde onechte breuk niet als omzetting
kan slagen. Bij noemerproductie eist de bestaande corrector die noemer.

Voor g.012-deelproducten, g.034-ontleden en g.035-omkeerfactor staat de structuur
al in de opgave. Dit is een aparte ondersteunde vorm, geen bewijs dat de leerling
zelf die procedure koos. Bij g.033 blijft het herhaald nemen van een breukwaarde;
v.006 deel-van en v.008 schaalfactor krijgen geen secundaire of primaire credit.
G.023 vraagt een numeriek uiterste, geen factorisatiebewijs. Contexten leveren
geen onbeperkt modelleerbewijs. G.035 toetst procedure-uitkomsten; algemene
hoe-vaakbetekenis blijft aanvullende model-/docentbeoordeling vragen.

Alle `primaryEvidenceEligible` en `automaticMasteryAllowed` zijn false. Een
productie-GO vereist onafhankelijke inhoudelijke beoordeling per tier én een
afzonderlijke integratie met passend bewijsbeleid. Groene rekentests activeren
niets. Er is geen historische a/b/c-migratie of nieuwe generatorproductieversie.

Gokken: een los ja/nee-antwoord bij deelbaarheid is onvoldoende; de rest is
verplicht. Op g.023 T1 kan een van de twee getoonde waarden goed zijn; een vaste
positie scoort in de test maximaal de helft. T3 mengt onderling ondeelbare en
andere waarden zodat 'altijd 1' niet de hele tier oplost. De kruislings
verkortbare producttier heeft wisselende uitkomsten, geen vaste 1. Numerieke
constanten en eerste/laatste getalposities zijn apart tegen alle tiers getoetst.
Dit is een begrensde aanvalstoets, geen universele kans- of leerlingnorm.

Diagnostisch relevant zijn vergeten plaatswaarden/overdracht, verwisselde
inverse, rest groter dan deler, exclusieve grensverwarring, deler versus
veelvoud, teken op alleen de rest, tellers/noemers optellen en de verkeerde
breuk omkeren. Feedback verwijst naar de betreffende handeling. Zij is een
vermoeden, geen zekere strategie-diagnose uit één fout. Gelijkwaardige exacte
antwoorden blijven geldig, behalve waar noemer of vereenvoudiging expliciet
het leerdoel is. Rest nul wordt in g.026 als 0/1 gevraagd en gecontroleerd.

De drie hulpniveaus geven strategie, concrete rekenopzet en volledige
uitwerking. Niveau twee kan bijvoorbeeld de omkeerfactor al weggeven.
Hintgebruik en correctiefeedback maken volgende invoer geholpen; het eerste
antwoord blijft in de broninterface onveranderd. De bron bewaart alleen dit
huidige voorbeeld in het tabblad en doet geen voortgangsclaim bij herladen.

## Reproductie en tests

- `node --test --test-skip-pattern='\(volledig\)' bronnen/rekenlab/bouwronde4j/tests/model.test.mjs`
- `node --test --test-name-pattern='\(volledig\)' bronnen/rekenlab/bouwronde4j/tests/model.test.mjs`
- `node bronnen/rekenlab/bouwronde4j/voorbeelden.mjs --check`

Het eigen orakel importeert geen maker, kernrekenfuncties of privéantwoorden.
320 snelle ankers controleren alle tiers/vormen, determinisme, veldmutaties en
bewijsuitschakeling. De afzonderlijk gemarkeerde volumeproef bevat 8.000
parametersets met gespreide seeds. Verder equivalentie, vereiste noemer,
vereenvoudigde nulrest, negatieve gemengde waarde, inclusieve veelvoudgrens,
verplichte overdracht, nulproduct/nuldeeltal, ongeldige parameters en vijf blinde
antwoordstrategieën over alle tiers. `voorbeelden.json` bevat 240 reproduceerbare
docentvoorbeelden (acht × vijf × twee × drie seeds), inclusief hulp en antwoorden.
Dit docentbestand is geen leerlingopgave of geheime toetsinhoud.

## Werkelijk uitgevoerde bronacceptatie

Snelle modelingang met de nieuwe import: 203/203 (37,61 s). Vier gerichte
4J-tests groen, inclusief de afzonderlijke 8.000-gevallenproef; voorbeeldencheck
240 actueel. Beide bestaande bouwcontroles 57/75; repositorycontrole zonder
fouten. Gerichte Chromium-proef `tests/browser.cjs`: 32 gevallen (acht skills,
T1/T5, 390/1280), juiste invoer via Enter, drie hints en behoud eerste antwoord;
geen pagina-/HTTP-fouten, externe verzoeken of overloop. Mobiele screenshot
werkelijk bekeken. Geen volledige historische of productie-browsermatrix,
WebKit, echte schermlezer of leerlingproef geclaimd.

De onafhankelijke review gebruikt eigen zichtbare-promptorakels (geen privédata)
en krijgt een afzonderlijke PR. Gevonden ratio-/overdrachtpatronen zijn hersteld:
g.023 T2 varieert vijf basisparen; g.012 T5 garandeert twee overdrachten in het
eerste deelproduct. Het derde hulpniveau werkt ieder verplicht deelveld uit.
Dit levert bronmateriaal op; de bestaande productie blijft ongewijzigd.
