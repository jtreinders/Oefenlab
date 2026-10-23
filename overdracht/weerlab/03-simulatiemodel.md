# 3. Wetenschappelijke modelbeschrijving

Uitgangspunt: **liever een klein model dat klopt dan een groot model dat er mooi uitziet.** Elk proces krijgt hieronder: wat het model doet, met welke formule, welke aannames, en wat het níet kan.

## 3.1 Drie soorten uitkomsten

Elk getal of effect in de app valt in één van drie soorten. De app toont welke.

| Soort | Betekenis | Voorbeeld |
|---|---|---|
| **Berekend** | Volgt uit natuurkundige formules in de rekenkern, met vermelde aannames | Wolkenbasis 420 m; temperatuur aan de lijzijde 19,8 °C |
| **Klimaatgemiddelde** | Gemeten waarde met bron en periode | Jaarneerslag De Bilt 1991–2020 (KNMI) |
| **Schematisch** | Richting van het effect klopt, de grootte is niet berekend | Pijldikte van infiltratie bij kale of begroeide bodem |

Regel: **geen getal zonder soort**. Schematische effecten krijgen geen getal, alleen een woord ("meer", "minder").

## 3.2 Het kernmodel: een luchtpakketje over de berg

Dit is het hart van versie 1.0 en het enige deel dat echt rekent. Het is het standaardmodel voor stuwingsregen en föhn uit de meteorologie (bijvoorbeeld Wallace & Hobbs, *Atmospheric Science*, 2006, hoofdstuk 3).

**Idee.** Een pakketje lucht van 1 kg begint boven zee. De wind duwt het over het landschap. Waar het terrein stijgt, stijgt het pakketje mee. Bij stijgen zet het uit en koelt het af. Koude lucht kan minder waterdamp bevatten. Is de lucht verzadigd, dan condenseert damp tot wolkendruppels. Een deel daarvan valt als regen. Aan de andere kant daalt het pakketje, wordt warmer en droger.

**Toestand van het pakketje:** temperatuur *T* (°C), hoogte *z* (m), waterdamp *r* (g per kg droge lucht), wolkenwater *c* (g/kg), gevallen regen *P* (g/kg, opgeteld per plek).

**Formules**

1. Verzadigingsdampdruk (Bolton, 1980): *e*ₛ(*T*) = 6,112 · exp(17,67·*T* / (*T* + 243,5)) hPa. Vuistregel voor leerlingen: per 10 °C warmer ongeveer twee keer zoveel damp mogelijk.
2. Luchtdruk met hoogte, vereenvoudigd: *p*(*z*) = 1013,25 · exp(−*z* / 8400 m) hPa.
3. Verzadigde mengverhouding: *r*ₛ = 622 · *e*ₛ / (*p* − *e*ₛ) g/kg.
4. Relatieve luchtvochtigheid: RV = *r* / *r*ₛ · 100 %.
5. Onverzadigd stijgen of dalen (droogadiabatisch): *T* verandert met *g*/*c*ₚ = 9,8 °C per km. *r* blijft gelijk.
6. Verzadigd stijgen (natadiabatisch): standaardformule
   Γₙ = *g* · (1 + *L*·*r*ₛ / (*R*·*T*)) / (*c*ₚ + *L*²·*r*ₛ·0,622 / (*R*·*T*²)),
   met *L* = 2,501·10⁶ J/kg, *R* = 287 J/(kg·K), *c*ₚ = 1004 J/(kg·K), *T* in kelvin.
   Uitkomst: ± 6,5 °C/km bij 0 °C, 5,3 bij 10 °C, 4,2 bij 20 °C (zeeniveau). De damp boven *r*ₛ condenseert.
7. Neerslagefficiëntie *E* (0–1): dat deel van het nieuw gevormde wolkenwater valt meteen als regen; de rest blijft als wolk mee.
8. Dalen met wolkenwater: eerst verdampt het wolkenwater (natadiabatisch opwarmen), daarna droogadiabatisch.

Stapgrootte 1–10 m hoogte; de uitkomst verschilt dan minder dan 0,1 °C (testbaar).

**Wat het oplevert** (zie [referentieberekening](referentie-regenschaduw.md)): wolkenbasis, plek en hoeveelheid regen per kg lucht, temperatuur en RV langs de hele doorsnede, föhn aan de lijzijde.

**Aannames en grenzen** (in de app zichtbaar onder "Wat het model níet doet"):
- Lucht gaat óver de berg, niet eromheen. Bij echte bergen stroomt een deel eromheen.
- Het pakketje mengt niet met de lucht eromheen.
- Er is geen zon en geen nacht; de temperatuur verandert alleen door stijgen en dalen.
- Neerslagefficiëntie is een **gekozen** getal, geen natuurwet. Standaard 1,0 (alles valt, het klassieke föhn-voorbeeld). In Verdieping instelbaar, met uitleg.
- Regen in **gram per kilogram lucht**, niet in millimeter. Millimeters vragen een luchtstroom per seconde en een tijdsduur; die rekent het model niet. Op Basis en Gevorderd vertalen we naar woorden: geen / weinig / matig / veel, met vaste grenzen.
- Ijs en sneeuw: boven het vriespunt-niveau tekenen we sneeuw op de berg, maar de rekenkern rekent zonder smeltwarmte en zonder ijsfase. Fout daardoor: klein (< 1 °C) voor deze toepassing; vermelden.

## 3.3 Windrichting: aanlandig en aflandig

- **Aanlandig:** het pakketje start boven zee met de ingestelde temperatuur en luchtvochtigheid.
- **Aflandig:** het pakketje start in het binnenland en beweegt naar zee. Het begint met landlucht (lagere RV; standaard 50 %, schematisch gekozen en zo gelabeld). De berg ligt nu "verkeerd om": de kust ligt aan de lijzijde.
- Wat de leerling ziet: bij aflandige wind komt zeevocht het land niet op. De kust is droog, ook al ligt hij naast de zee.
- Grens: in werkelijkheid hangt de luchtvochtigheid van landlucht af van bodem, planten en seizoen. Het model kiest één waarde.

## 3.4 Verdamping boven zee

**Versie 1.0: schematisch, met de juiste richting.** Formule (Dalton-type, gangbaar in de hydrologie):

*E* ∝ (1 + *b*·*u*) · (*e*ₛ(*T*ₓₑₑ) − *e*ₐ)

- *E* stijgt als het zeewater warmer is, de lucht droger, of de wind harder.
- Bij verzadigde lucht met dezelfde temperatuur als het water: geen netto verdamping.
- Als de lucht vochtiger is dan het water aankan (warme vochtige lucht boven koud water): netto condensatie (dauw, zeemist). Dat moet het model ook laten zien; anders leren leerlingen dat zee altijd verdampt.

De constanten *b* en de schaal worden pas in fase 3 vastgelegd en gekalibreerd op de orde van grootte van zeeverdamping (wereldgemiddeld ruim 1 m per jaar, Trenberth e.a., 2007). Tot die tijd: woorden, geen millimeters.

**Koppeling met het pakketje:** in versie 1.0 bepaalt de leerling de luchtvochtigheid boven zee rechtstreeks. Verdamping is dan uitleg (waar komt die damp vandaan?), geen rekenstap. Later kan de verdamping de luchtvochtigheid zelf opbouwen.

## 3.5 Condensatie en wolkenvorming

- Rekenkern: condensatie gebeurt waar RV 100 % bereikt (formule 6). Onderkoeling, condensatiekernen en druppelgroottes rekent het model niet.
- Zoom (didactisch deelmodel): damp condenseert op een **condensatiekern** (stofje, zoutkristal). Zonder kernen geen wolkendruppels. Dat is wetenschappelijk juist en in veel schoolplaten afwezig.
- Wolkendruppels ≈ 0,01 mm. Ze vallen bijna niet. Wolk = druppels en/of ijskristallen, **geen** waterdamp.

## 3.6 Neerslagvorming

- Rekenkern: alleen de neerslagefficiëntie (3.2, punt 7).
- Zoom: van wolkendruppel naar regendruppel door botsen en samensmelten (warme wolken). Een regendruppel van 1–2 mm bevat het water van ongeveer een miljoen tot enkele miljoenen wolkendruppels. Het ijskristalproces (Bergeron) komt bij de sneeuw-zoom, later.

## 3.7 Infiltratie, grondwater en rivier

**Versie 1.0: schematisch emmermodel.** Regen op land verdeelt zich over drie routes: afstroming over de grond, infiltratie in de bodem, verdamping. Bodem lekt naar grondwater; grondwater voedt langzaam de rivier.

- Begroeiing: meer infiltratie, minder snelle afstroming, meer verdamping door planten.
- Bodemsoort: niet instelbaar in versie 1.0 (één bodem).
- Getoond als pijldiktes in drie standen (weinig/matig/veel), gelabeld "schematisch".
- Wel streng: de waterbalans per voorraad, ΔS = aanvoer − afvoer, moet kloppen. Wat erin komt, komt er ergens uit of blijft opgeslagen. Dat test de rekenkern.

**Later (fase 4):** emmermodel met getallen per jaar (bodemvocht met maximum, grondwater als lineair reservoir *Q* = *S*/*k*).

## 3.8 Transpiratie door planten

- Versie 1.0: schematisch. Meer begroeiing → meer water van land terug de lucht in → iets meer vocht verderop. Op een kale helling: meer afstroming, minder verdamping.
- **Wat de app niet mag suggereren:** "meer bos = meer regen" als vaste regel. Vochtrecycling bestaat (Amazonegebied), maar de grootte hangt van veel af. Tekst in de app: "Bossen geven water terug aan de lucht. Of het daardoor verderop meer regent, hangt af van de wind en de temperatuur."
- Later (fase 4–5): transpiratie als rekenstap die vocht aan het pakketje toevoegt boven land, met een bovengrens door bodemvocht.

## 3.9 Windtransport

- Rekenkern: het pakketje beweegt langs de doorsnede. Er is geen windsnelheid nodig voor de uitkomst per kg lucht.
- Grens: geen luchtdruk, geen stroming om de berg, geen opstijgende warme lucht (convectie). Dit zijn onderdelen voor de module Weersystemen.

## 3.10 Wat al dan niet kwantitatief is (overzicht)

| Proces | Versie 1.0 | Later |
|---|---|---|
| Afkoelen bij stijgen | **Berekend** (droog- en natadiabatisch) | — |
| Wolkenbasis | **Berekend** | — |
| Stuwingsregen loefzijde | **Berekend** per kg lucht; woorden op Basis | mm/jaar met klimaatnormalen |
| Föhn / regenschaduw lijzijde | **Berekend** | — |
| Verdamping zee | Schematisch (juiste richting, incl. condensatie) | Berekend (Dalton, gekalibreerd) |
| Infiltratie, afstroming, grondwater | Schematisch, waterbalans sluitend | Emmermodel per jaar |
| Transpiratie | Schematisch | Rekenstap boven land |
| Moleculaire zoom | Didactisch deelmodel (kwalitatief juist) | Energieverdeling (Verdieping) |

## 3.11 Moleculaire deelmodellen

- **Los van de rekenkern.** De deeltjes zijn geen echte moleculen uit het landschap en lopen op een eigen tijdschaal. Ze moeten wel in **dezelfde richting** reageren: warmer zeewater → meer ontsnappende moleculen.
- H₂O-model gelijk aan Waterlab (hoek 104,5°, vaste afstanden, starre moleculen). Een test controleert dat de definities gelijk zijn.
- Verdamping: snelheden uit een eenvoudige verdeling die breder wordt bij hogere temperatuur. Ontsnappen gebeurt alleen aan het oppervlak, en alleen bij voldoende snelheid naar boven. Moleculen uit de lucht kunnen terugkeren. Netto verdamping = ontsnappen − terugkeren; dat kan nul of negatief zijn.
- Verdieping: een histogram van de snelheden met een grens "snel genoeg om los te komen". Geen volledige moleculaire dynamica.
- Aantallen: 30–60 moleculen. Meer maakt het niet duidelijker en kost rekenkracht op telefoons.

## 3.12 Klimaatgegevens (voor later)

- Vier voorbeeldgebieden: Nederland, Atacama, Amazonegebied, Himalaya.
- Alleen **gemeten klimaatnormalen** met bron en periode, bijvoorbeeld KNMI (De Bilt, 1991–2020) en WMO/NOAA-klimaatnormalen voor de andere stations. Elke waarde met bron in een databestand.
- Een gebied zet de schuiven van het model op passende waarden. Belangrijk: het **model** blijft het luchtpakketje. Waar het model iets niet verklaart (Atacama: koude zeestroom en hogedrukgebied), zegt de app dat eerlijk in plaats van het model op te rekken.
