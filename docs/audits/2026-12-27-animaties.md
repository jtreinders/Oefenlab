# Audit Animaties en simulaties, 27-12-2026

- **Standaard:** [animaties.md](standaarden/animaties.md), versie 24 december 2026 met regel S13 van 27 december, bij de [simulatiestandaard](../SIMULATIESTANDAARD.md).
- **Commit van main:** `b45ae3cc`. Vorige audit: `073106c9` (23 december 2026).
- **Bekeken:**
  - **Nieuw, animaties onder de hulpknoppen:** alle 555 automatisch gemeten (scriptfouten, foute getallen, tekst buiten beeld, lettergrootte op een telefoon). Daarvan 444 zelf bekeken, elk op vijf momenten: natuurkunde 79, scheikunde 61, biologie 71, techniek 62, hoger onderwijs 6, wiskunde 40 en aardrijkskunde 125 (natuurlijke processen).
  - **Nieuwe labs:** 18 labs met 181 proeven, elk op twee momenten in de beginstand: 14 bij biologie, 4 bij aardrijkskunde.
  - **Kwart van de rest: techniek.** 38 van de 39 tegels, met hoogstens acht keuzes per lab. Vooral om te zien of de herstelde A-punten van 23 december standhouden.
- **Niet bekeken of niet te testen:**
  - Rekenen: de uitgebreide animaties van 27 december (regels S1, S3, S4, S7, S10, S11 en S13).
  - Aardrijkskunde over mensen en steden: 110 hulpanimaties alleen gemeten. De standaard geldt voor natuurlijke processen. Ook de ene animatie bij Frans is alleen gemeten.
  - De hoofdbeelden van natuurkunde, scheikunde, wiskunde, hoger onderwijs en de oudere labs van biologie en aardrijkskunde. Ook de labs die daar sinds 23 december zijn hersteld, zijn niet opnieuw bekeken.
  - De gewone uitlegstappen en de oefenvragen van de nieuwe labs. Ook alle schuiven en uiterste standen (S7): alleen de keuzes in een lijst of rij knoppen zijn geprobeerd.
  - Techniek: Gereedschap en machines, en de latere keuzes in labs met meer dan acht onderdelen (behalve Procestechniek en Storingzoeken).
  - Twee pull requests bij wiskunde die tijdens de audit zijn gemerged (#2550 en #2561).
  - Op 390 px is alleen de lettergrootte gemeten en het beginscherm van de nieuwe labs bekeken. Een echte telefoon en Safari zijn niet getest.
  - Bij *minder beweging* is niet apart gekeken.

## Uitkomst in het kort

De nieuwe animaties zijn over het algemeen goed: ze leggen echt iets uit en de sommen kloppen. Geen enkele animatie gaf een scriptfout. Bij techniek zijn in de hoofdbeelden geen A-punten gevonden. Wat daar op 23 december is hersteld en in de beginstand te zien is, klopt nog.

Er zijn wel 17 A-punten, bijna allemaal klein werk. Ze zitten vooral in twee dingen: de tekst loopt voor of achter op het beeld, en krachtpijlen zweven naast het voorwerp. Vergelijken met de vorige keer kan niet goed, want toen zijn andere beelden bekeken.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Natuurkunde | 79 animaties | 7 | 1 | 1 | #2566 |
| Scheikunde | 61 animaties | 2 | 0 | 1 | #2567 |
| Biologie | 71 animaties en 14 nieuwe labs (156 proeven) | 2 | 0 | 2 | #2568 |
| Techniek | 62 animaties en 38 van de 39 tegels (vaak alleen de beginstand) | 1 | 1 | 2 | #2569 |
| Aardrijkskunde | 125 animaties over natuurlijke processen en 4 nieuwe labs (25 proeven) | 5 | 0 | 3 | #2570 |
| Wiskunde | 40 animaties | 0 | 0 | 1 | #2571 |
| Hoger onderwijs | 6 animaties | 0 | 0 | 0 | |
| **Totaal** | | **17** | **2** | **10** | |

## Punten

*(hulp)* = de animatie onder *Ik snap het nog niet* of *Leg me meer uit*.

### Remweg en veiligheid (natuurkunde, `natuurkunde/verkeerslab.html`)
- **A, regel S3** (klein): *Telefoon achter het stuur* (hulp): onder het beeld staat al "na 5 s: 100 m" terwijl de auto nog halverwege het veld is. Hij komt daar pas ruim 2 seconden later aan. Bij "2,5 s: 50 m" gaat het net zo. → Laat de teller meelopen met de auto. _Bewijs: `verkeerslab-uitleghulp.js`, animatie `rv-telefoon`; gemeten op 9,0 van 12 s_
- **B, regel S9** (klein): *In de bus* (hulp): de pijlen bij de persoon en de bus hebben geen naam. Je kunt ze lezen als kracht, terwijl de tekst zegt dat niemand duwt. → Schrijf "snelheid" bij de pijlen. _Bewijs: `verkeerslab-uitleghulp.js`, animatie `rv-bus`_

### Impuls en botsingen (natuurkunde, `natuurkunde/impuls-botsingen/`)
- **A, regel S3** (klein): *Airbag en kreukelzone* (hulp): de tekst zegt 0,010 s en 60 000 N. In het beeld lopen de getallen intussen door naar 0,020 s en 30 000 N. Dat duurt ongeveer 5 seconden. → Wissel de tekst als de bult begint te veranderen, niet erna. _Bewijs: `stootvlak.js`, animatie `breder-en-lager`; gemeten van 1,8 tot 7 s_

### Kracht, beweging en energie (natuurkunde, `natuurkunde/kracht-en-beweging/`)
- **A, regel S1** (klein): *Winkelwagen* (hulp): in het eindbeeld staat de wagen stil (0,0 m/s), maar er werkt nog steeds een wrijving van 20 N. Dan zou hij achteruit gaan rijden. → Laat de wrijvingspijl verdwijnen als de wagen stilstaat. _Bewijs: `uitleghulp.js`, animatie `kb-kar`, eindbeeld_
- **A, regel S12** (klein): *Winkelwagen* (hulp): de pijl van de wrijving zweeft los vóór de wagen. → Begin de pijl bij de wielen, waar ze de vloer raken. _Bewijs: `uitleghulp.js`, animatie `kb-kar`_
- **A, regel S12** (klein): *Twee bootjes* (hulp): de twee krachtpijlen zweven boven de mensen. De stap gaat juist over op wie de kracht werkt. → Begin elke pijl op de persoon of het bootje. _Bewijs: `uitleghulp.js`, animatie `kb-bootjes`_

### Veren en krachtmeters (natuurkunde, `natuurkunde/krachten/veren-krachtmeters.html`)
- **A, regel S12** (klein): *Bungeespringer* (hulp): zwaartekracht en veerkracht staan naast de springer, in de lucht. Een schaal ontbreekt. → Laat beide pijlen op de springer beginnen en zet er een schaal bij. _Bewijs: `veren-uitleghulp.js`, animatie `vk-bungee`_

### Hefbomen en katrollen (natuurkunde, `natuurkunde/hefbomen-katrollen.html`)
- **A, regel S12** (klein): *De deur* (hulp): de pijl van de duwkracht eindigt op de deur in plaats van daar te beginnen. Een schaal ontbreekt. → Begin de pijl op de deur, op de plek waar je duwt. _Bewijs: `hefbomen-uitleghulp.js`, animatie `hk-deur`_

### Krachten samenstellen (natuurkunde, `natuurkunde/krachten/krachten-samenstellen.html`)
- **C, regel S12** (klein): *Gewicht* (hulp): de pijl "gewicht op je hand" staat naast de plek waar het hengsel op de hand drukt. → Verplaats de pijl naar het hengsel. _Bewijs: `krachten-samenstellen-uitleghulp.js`, animatie `ks-dragen`_

### Meten en eenheden (scheikunde, `scheikunde/meetlab.html`)
- **C, regel S3** (klein): *1000 blokjes* (hulp): de tekst zegt 100 blokjes terwijl de teller al tot 400 loopt. → Laat de teller per zin even stoppen. _Bewijs: animatie `kubus`; gemeten van 3,9 tot 5,9 van 9 s_

### Elektrochemie (scheikunde, `scheikunde/elektrochemielab/`)
- **A, regel S3** (klein): *Alleen een draad* (hulp): de tekst zegt "links is de lading nu 2+, rechts 2−". In het beeld loopt de lading intussen op naar 4+ en 6+. Dat duurt ongeveer 3 seconden. → Laat het beeld bij 2+ en 2− wachten tot de tekst wisselt. _Bewijs: `zoutbrug.js`, animatie `alleen-draad`; gemeten van 6,8 tot 9,7 s_

### Buffers (scheikunde, `scheikunde/buffers/`)
- **A, regel S3** (klein): *De spons raakt op* (hulp): de tekst zegt "er zijn nog 4 lege gaatjes". De leerling telt er 3, 2, 1 en dan 0. Dat duurt 3 seconden. → Laat het getal in de tekst meelopen, of noem geen getal. _Bewijs: `bronnen/buffers/uitleghulp.mjs`, animatie `spons-op`; gemeten van 9,4 tot 12,4 s_

### Temperatuurregeling (biologie, `biologie/ademhaling/temperatuurregeling.html`)
- **A, regel S3** (klein): *Koorts* (hulp): het woord "rillen" blijft ruim 3 seconden staan nadat de kern 39 °C is, gelijk aan de streefwaarde. Het staat er zelfs nog als de tekst al zegt dat je gaat zweten. → Toon "rillen" alleen als de kern onder de streefwaarde ligt. _Bewijs: `temperatuur-hulpbeelden.js`: het woord hangt af van de tijd (`p < 2.5`), niet van de temperatuur_

### Dissimilatie (biologie, `biologie/dissimilatie/`)
- **A, regel S3** (klein): *Meet de ademhaling*: onder het beeld staat meteen "er is 20 mL minder gas", terwijl de tellers en het waterpeil nog bezig zijn (bijvoorbeeld 9 mL). → Laat de zin meelopen met de tellers, of toon hem pas aan het eind. _Bewijs: `beeld.js` regel 47: tellers gebruiken `O * u`, de zin gebruikt `dv` zonder `u`_

### DNA kopiëren en lezen (biologie, `biologie/dna-kopieren/`)
- **C, regel S11** (klein): *Laat een gel lopen*: bij de start staan de lengtes links (1000 tot 200) over elkaar. → Toon de labels pas als de banden uit elkaar zijn. _Bewijs: proef 8, beginbeeld op 1280 px_

### Voortplanting (biologie, `biologie/voortplanting/voortplantingslab.html`)
- **C, regel S3** (klein): *Theezakje* (hulp): de thee komt minder hoog dan het water. Bovenin blijft een blauw laagje. → Geef thee en water hetzelfde peil. _Bewijs: `hulpbeelden.js`, animatie `vp-theezakje`_

### Kranen, takels en liften (techniek, `techniek/hijstechnieklab/`)
- **A, regel S12** (klein): *De tas* (hulp): de krachtpijl van 50 N staat naast de tas, in de lucht. Een schaal ontbreekt. → Begin de pijl op de tas. _Bewijs: `uitleganimaties.js`, animatie `hijs-tas`_

### Productielijn en kwaliteit (techniek, `techniek/productielab/`)
- **B, regel S3** (klein): *De afwas* (hulp): de tekst zegt "na 1 minuut: 10 gewassen". De teller loopt intussen door van 5 tot 15. → Laat de teller bij 10 even stilstaan. (B en geen A, omdat het getal halverwege wel klopt.) _Bewijs: `uitleganimaties.js`, animatie `prod-afwas`; gemeten van 4,5 tot 13,5 s_

### Vliegtuig en helikopter (techniek, `techniek/luchtvaarttechnieklab/`)
- **C, regel S11** (klein): *L5 Straalmotoren*: het onderschrift "Lucht → compressie → warmte → expansie" valt over andere namen en lijnen heen. → Zet het onderschrift lager of haal de dubbele namen weg. _Bewijs: `beeld.js` regel 181, op 1280 px_
- **C, regel S11** (klein): *L3 Stuurvlakken*: "Topas · gier" en "Dwarsas · stamp" staan bijna over elkaar. → Zet een van de twee aan de andere kant. _Bewijs: `beeld.js` regel 176, op 1280 px_

### Continenten op drift (aardrijkskunde, `aardrijkskunde/continenten-op-drift/`)
- **A, regel S2** (middel): *Wat maakt een plaat snel?* en dezelfde tekening in de hulp: het continent is getekend als een blok tot onderaan het beeld. De oceaanplaat duikt daardoor in het continent, terwijl de tekst zegt dat hij in de mantel zakt. → Laat het continent onder de korst ophouden en teken daar de asthenosfeer door. _Bewijs: `beeld.js`, functie `motor`: het blok loopt van y=104 tot y=430, het hele beeld_

### Gesteentekringloop (aardrijkskunde, `aardrijkskunde/gesteentekringloop/`)
- **A, regel S4** (klein): *Porfier* (hulp): de tekst zegt "in de magmakamer groeien langzaam grote kristallen". Het beeld ernaast toont 5 seconden lang een lavastroom boven de grond, met "dagen tot maanden". → Toon eerst de magmakamer in de diepte en daarna pas de uitbarsting. _Bewijs: `beeldspraak.js` regel 17: `KOEL[1]` staat vast_

### Hoogwater (aardrijkskunde, `aardrijkskunde/hoogwater/`)
- **A, regel S3** (klein): *Bos en stad* (hulp): de tekst zegt "de stad is het water al kwijt". In het beeld staat dan nog "Overstroming!" en het huis staat in het water, tot het eind. → Pas de tekst aan: het water is de stad uit, maar staat nu bij de buren. Of laat het peil zakken. _Bewijs: animatie `hoogwater-verschil`, van 9 tot 15 s_

### Van berg tot zandkorrel (aardrijkskunde, `aardrijkskunde/van-berg-tot-zandkorrel/`)
- **A, regel S1** (klein): *Vorst* (hulp): er staat de hele tijd −2 °C, ook als er "overdag" vloeibaar water in de scheur loopt. → Begin boven nul en laat de temperatuur daarna zakken. _Bewijs: `uitleghulp.js` regel 9 en `beeld.js`, animatie `berg-vorst`_
- **A, regel S2** (klein): *Grind en zand* (hulp): de tekst zegt dat het grind blijft liggen. Bij de volgende zin is de hele laag grind ineens weg en ligt er alleen zand. → Laat het zand boven op het grind zakken. _Bewijs: `uitleghulp.js` regel 10, animatie `berg-sorteren`, rond 8 van 12 s_

### Waterbalans en watertekort (aardrijkskunde, `aardrijkskunde/waterbalans/`)
- **C, regel S3** (klein): *Knikkers* (hulp): de tekst begint met "het glas is vol" terwijl het glas nog leeg is. → Begin met "je vult het glas met knikkers". _Bewijs: `beeldspraak.js` regel 22, animatie `water-knikkers`, eerste 2 s_

### Hoogwater (spons) (aardrijkskunde, `aardrijkskunde/hoogwater/`)
- **C, regel S3** (klein): *Spons en bord* (hulp): de kannen gieten lang, maar blijven even vol. → Laat het peil in de kan zakken. _Bewijs: animatie `hoogwater-spons`_

### Meer labs (aardrijkskunde, `aardrijkskunde/`)
- **C, regel S11** (middel): In 21 animaties onder de hulpknoppen zijn woorden op een telefoon kleiner dan 9 px, in 18 daarvan kleiner dan 8 px. Vooral Gesteentekringloop (6) en Van berg tot zandkorrel (3). De andere vakken hebben dit niet. → Grotere letters in de gezamenlijke tekenhulp, of minder woorden in het beeld. _Bewijs: gemeten op 390 px breed, alleen woorden van drie letters of meer_

### Poolvorm en Euler (wiskunde, `wiskunde/poolvorm-euler.html`)
- **C, regel S13** (klein): *Drie wijzers* (hulp): de derde wijzer is groen. Groen betekent op de site "goed" (LABSTIJL §8.5). → Neem een andere derde kleur, zoals roze. _Bewijs: `bronnen/wiskundelab/labs/poolvorm-euler/hulp.js`, animatie `drie-wijzers`_

## Wat vaker voorkomt

- **De tekst en het beeld wisselen niet tegelijk** (S3): Remweg, Impuls, Elektrochemie, Buffers, Temperatuurregeling, Dissimilatie, Productielijn en Meten en eenheden. In `site/scheikunde/uitlegbeeld.js` verschijnen de zin en de getallen van een scène meteen, terwijl de beweging nog bijna de helft van de scène duurt. Die tekenhulp wordt ook bij natuurkunde gebruikt. Eén aanpassing daar helpt bij Remweg. De andere labs hebben een eigen tekenaar en moeten apart.
- **Krachtpijlen naast het voorwerp** (S12): vijf A-punten en één C-punt in nieuwe hulpanimaties, terwijl de hoofdbeelden van dezelfde labs het goed doen.
- **Kleine letters op de telefoon** (S11): alleen bij aardrijkskunde. Daar is het tekenvlak meestal 900 breed, bij de andere vakken 360 of minder.

## Voorstel voor de standaard

- **Nieuwe regel S14:** een zin of getal in beeld hoort bij wat je op dat moment ziet. Verandert het beeld nog, dan loopt het getal mee of verschijnt het pas aan het eind. Bij afwijking A; B als het getal halverwege wel klopt. Nu valt dit onder S3, maar daar staat het niet duidelijk.
