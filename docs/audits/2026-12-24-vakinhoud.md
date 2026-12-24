# Audit Vakinhoud, uitleg en nakijken, 24-12-2026 (nulmeting natuurkunde en scheikunde)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 24 december 2026
- **Commit van main:** `b4376147`
- **Bekeken:** 43 van de 83 tegels van natuurkunde en scheikunde: 19 volledig en 24 deels. Scheikunde 28 van 37, natuurkunde 15 van 46. De tabel *Voortgang per onderdeel* onderaan zegt per tegel wat er is gedaan.
- **Niet bekeken of niet te testen:** 40 tegels nog niet (zie de tabel). Niets is in de browser als leerling doorgeklikt; alles is in de code gelezen en met scripts nagerekend. Ik had geen Binas bij de hand: getallen zijn uit het hoofd en met de eigen bronvermelding van de labs vergeleken. Waar dat ertoe doet, staat het bij het punt. De vragenbanken van de oefentoetsen horen bij #2088 en zijn niet bekeken.

> **Status: deels uitgevoerd.** De nulmeting is niet af. Een volgende chat gaat verder bij de regels met *nog niet* en *deels* in de voortgangstabel; zie *Zo ga je verder*.

## Uitkomst in het kort

De uitleg is op de bekeken labs bijna overal vakinhoudelijk in orde: in ruim 600 gelezen uitlegstappen vond ik drie echte fouten en een handvol slordigheden. De rekenopgaven kloppen: alle nagerekende generatoren geven het goede antwoord. Het zwakke punt is het **nakijken van getallen**. Minstens acht labs hebben een eigen controle met een vaste marge van 2 tot 3%, zonder afrondregel. Een leerling die goed rekent en netjes afrondt op twee cijfers, krijgt daar in 3 tot 13% van de getalstappen fout. De gedeelde controle `gedeeld/nakijken.js` lost dat op, maar alleen vijf labs van deze twee vakken gebruiken die. Verder tekent het gedeelde atoombeeld de elektronen vanaf scandium anders dan Binas. Er is geen eerdere meting om mee te vergelijken; dit is de nulmeting.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Scheikunde | 28 van 37 tegels (14 volledig, 14 deels) | 6 | 8 | 8 | #2269 |
| Natuurkunde | 15 van 46 tegels (5 volledig, 10 deels) | 4 | 1 | 2 | #2270 |

Daarnaast drie discussiepunten voor JT (koper edel of onedel, oudere schrijfwijze van namen, zeven reactieverschijnselen) en één verzoek om getallen naast Binas te leggen.

## Punten

### Energie bij reacties (scheikunde, `scheikunde/energie/`)
- **A, regel V1** (klein): uitlegstap *Rendement* zegt "Bij een energieomzetting gaat altijd energie verloren". Energie gaat niet verloren (wet van behoud); een deel komt vrij in een vorm die je niet gebruikt, meestal warmte. → Herschrijf naar "wordt nooit alle energie nuttig gebruikt". _Bewijs: `app.js`, WALK-stap Rendement._
- **B, regel V4** (klein): vormings- en verbrandingswarmten komen uit de NBS-tabellen, niet uit Binas. Voor glucose rekent het lab met Ef = −12,74 × 10⁵ en een verbrandingswarmte van −28,03 × 10⁵ J mol⁻¹; uit mijn hoofd geeft Binas tabel 56 −28,16 × 10⁵. Het lab geeft de waarden wel altijd zelf en het docentblok meldt het verschil. → JT legt de 31 waarden één keer naast Binas 56/57 (ik heb Binas niet). _Bewijs: `model.js`, STOFFEN._
- **C, regel V5** (klein): rendementsvraag combineert willekeurig brandstof en rendement, zodat een elektriciteitscentrale op waterstof met 90% rendement kan voorkomen. → Rendementen tot 0,60 voor centrales. _Bewijs: `model.js`, genRendement, 30 keer gegenereerd._
- **C, regel V2** (klein): marge is vast 2% zonder afrondregel; alle nagerekende antwoorden op drie cijfers vallen daarbinnen, dus geen fout gevonden. _Bewijs: `model.js` isGoed._

### Redoxreacties (scheikunde, `scheikunde/redox/`)
- **B, regel V10** (klein): uitlegstap *Halfreacties zelf opstellen* zegt "Cr₂O₇²⁻ → 2 Cr³⁺ geeft zo + 7 H₂O, + 14 H⁺ en + 6 e⁻ links". Zo lijkt ook het water links te staan; het staat rechts. → Schrijf de halfreactie voluit: Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O. _Bewijs: `app.js`, WALK-stap 11._
- **B, regel V4** (klein): 27 waarden van V₀ in de redoxtabel. Uit mijn hoofd wijken enkele 0,01 à 0,03 V af van Binas 48 (O₂/H₂O₂ 0,70, MnO₄⁻/MnO₂ 0,60, Fe²⁺/Fe −0,45, Al −1,66, K −2,93). De volgorde verandert er niet door. → JT legt de tabel één keer naast Binas 48. _Bewijs: `model.js`, TABEL._
- **Discussiepunt voor JT:** stap *Metalen en zuren* noemt koper een edel metaal. Sommige methodes noemen koper halfedel. Welke indeling wil je?

### Chemisch evenwicht (scheikunde, `scheikunde/evenwicht/`)
- **A, regel V3** (klein, alleen hbo/wo): bij de vraag *Van 't Hoff* telt elk heel klein getal als goed zodra K₂ kleiner is dan ongeveer 10⁻¹⁴. Dat komt door een vaste speling van 10⁻¹⁵ in `isGoed`. Voorbeeld: K₂ = 4,75 × 10⁻¹⁹; het antwoord 0 wordt goed gerekend. Dit speelt bij ongeveer 5% van de gegenereerde vragen (254 van 5000). → De speling relatief maken, zoals in `gedeeld/nakijken.js`. _Bewijs: `model.js` regel 199; `isGoed(0, 4,75e-19, 0,03)` geeft waar._
- **A, regel V2** (klein, alleen hbo/wo): dezelfde vraag rekent K₂ alleen goed binnen 3%. Is de exponent groot, dan geeft gewoon afronden al meer verschil. Voorbeeld: ΔH° = +178 kJ/mol, K₁ = 60, 298 → 600 K. Met R = 8,31 en 1/T op drie cijfers komt de leerling 3,9% hoger uit en krijgt fout. → Marge op ln K₂ leggen (binnen 0,1) of 10% toestaan. _Bewijs: `app.js` case vanthoff (marge 0,03); nagerekend met `isGoed`._
- **C, regel V5** (klein): vraag *Ligging* zet een willekeurige K bij een echte reactie, bijvoorbeeld K = 4,8 × 10⁸ bij PCl₅ ⇌ PCl₃ + Cl₂ en K = 8,7 × 10⁻⁸ bij 2 NO + O₂ ⇌ 2 NO₂. → Zeg "bij een bepaalde temperatuur is K = …" of gebruik echte waarden. _Bewijs: `model.js` genLigging, regel 299–304._

### Reactiesnelheid (scheikunde, `scheikunde/reactiesnelheid/`)
- **A, regel V2** (klein): getalvragen (vwo-pagina) tellen alleen binnen 2%. Een antwoord in het juiste aantal significante cijfers valt daar soms buiten. Voorbeeld uit de generator: 0,0032 mol gas in 0,05 L in 60 s geeft 0,001067 mol L⁻¹ s⁻¹; de leerling die 1,1 × 10⁻³ invult (twee cijfers, zoals de gegevens) zit 3,1% ernaast en krijgt fout. → Gebruik `gedeeld/nakijken.js`; zie *Wat vaker voorkomt*. _Bewijs: `vwo-app.js` regel 296 (marge 0,02), `vwo-model.js` regel 97; `genGas` nagerekend._

### Industriële chemie (scheikunde, `scheikunde/industriele-chemie/`)
- **B, regel V5** (klein): uitlegstap *Atoomeconomie* eindigt met "Bij vergisting komt bijna de helft in CO₂ terecht: 51,1 %." Die 51,1% is de atoomeconomie voor ethanol; in CO₂ komt 48,9%. Zo lees je het verkeerde getal bij CO₂. → "De atoomeconomie is 51,1%: bijna de helft van de massa komt in CO₂ terecht." _Bewijs: `app.js`, WALK-stap 6; 2 × 46,07 / 180,16 = 51,1%._

### Chemisch rekenen (scheikunde, `scheikunde/chemisch-rekenlab/`)
- **A, regel V5** (klein): uitlegstap *Behoud van massa* zegt "Uit 53,4 g water ontstaat 5,97 g waterstof". Het lab rekent zelf 5,975 g uit en toont afgerond 5,98 g. Tekst en schema spreken elkaar tegen. → 5,98 g in de tekst (47,4 g zuurstof blijft goed). _Bewijs: `vwo-app.js` WALK-stap 10; `doorrekenen(elektrolyse, h2o, 53,4)` geeft 5,9755._
- **C, regel V1** (klein): zwaveltrioxide staat in de stoffenlijst als gas met dichtheid 3,57 g/L bij 273 K. SO₃ is bij 273 K geen gas (smeltpunt 17 °C). → Fase en dichtheid weglaten voor de dichtheidsvragen, of een ander gas kiezen. _Bewijs: `vwo-model.js` regel 44._

### Zuren en basen (scheikunde, `scheikunde/zuren-basen/`)
- **B, regel V5** (klein): vmbo-uitleg stap 7 zegt "Voeg je precies genoeg base toe, dan wordt de oplossing neutraal. Fenolftaleïne kleurt dan net roze." Volgens Binas vmbo-kgt tabel 36 (en `gedeeld/indicatoren.js`) slaat fenolftaleïne pas om tussen pH 8,2 en 10. Bij pH 7 is het nog kleurloos. Hoort bij het punt eindpunt/equivalentiepunt uit #1974. → "Eén druppel te veel base: fenolftaleïne kleurt roze." _Bewijs: `index.html`, uitlegstap 7 (tweede reeks)._
- **C, regel V5** (klein): de titratiesommen kiezen het gehalte willekeurig. Keukenazijn komt uit op 1,4 tot 9,7 g azijnzuur per 100 mL (echt: ongeveer 4 g) en schoonmaakazijn soms lager dan keukenazijn. De som zelf klopt. → Bereik per product vastleggen. _Bewijs: `kern.js` titratieSom, 150 vragen per niveau gegenereerd._

### Buffers (scheikunde, `scheikunde/buffers/`)
- **B, regel V4** (klein): Buffers rekent met Kz(azijnzuur) = 1,7 × 10⁻⁵ (pKz 4,76); Zuren en basen rekent met 1,8 × 10⁻⁵. Een leerling die beide labs doet, ziet twee waarden. → JT kiest de waarde uit de Binas-editie die de leerlingen gebruiken; daarna in alle labs gelijk. _Bewijs: `buffers/bronwaarden.js` regel 21; `zuren-basen/vwo-app.js` uitlegstap 12 en 15._

### Elektrochemie (scheikunde, `scheikunde/elektrochemielab/`)
- **B, regel V1** (klein): uitlegstap 14 *Minder CO₂* eindigt met "Duurzame energie is onuitputtelijk, niet schadelijk en betaalbaar: dat is de energietransitie." De energietransitie is de overgang van fossiele naar duurzame energie, niet de omschrijving van duurzame energie. → Twee zinnen: wat duurzame energie is, en wat de energietransitie is. _Bewijs: `index.html`, uitlegstap 14._

### Ontleden en aantonen (scheikunde, `scheikunde/ontleden/`)
- **B, regel V1** (klein) en **discussiepunt voor JT:** het lab leert "er zijn zeven reactieverschijnselen: kleur, geur, smaak, warmte, rook, vlammen en licht" en vraagt daarna "Hoeveel reactieverschijnselen ken je uit de lijst?" met als goed antwoord *zeven*. Dat aantal is een indeling van één lesmethode, geen vakinhoud. → De telvraag schrappen; de lijst kan blijven als "voorbeelden". _Bewijs: `kern.js` regel 119–123; `index.html` uitlegstap 2._

### Broeikaseffect (scheikunde, `scheikunde/broeikaseffect/`)
- **C, regel V4** (klein): de gemiddelde temperatuur op aarde staat er als "15 °C" (korte uitleg en vraag) en als "14 à 15 °C" (lange uitleg). → Eén waarde kiezen. _Bewijs: `kern.js` WALK-stap 3; `index.html` uitlegstap 4._

### Aardolie en kunststoffen (scheikunde, `scheikunde/koolstof/`)
- **C, regel V1** (klein): uitlegstap 3 zegt "Bovenin de kolom (koud) condenseren kleine moleculen: flessengas en benzine." Flessengas condenseert niet in de kolom; het verlaat de kolom bovenin als gas. → "Bovenin komt flessengas er als gas uit; iets lager condenseert benzine." _Bewijs: `index.html`, uitlegstap 3._

### Organische naamgeving (scheikunde, `scheikunde/naamgeving/`)
- **Discussiepunt voor JT (regel V2):** de oudere schrijfwijze met het plaatsnummer vooraan telt alleen goed bij 2-propanol (besluit #1138). 1-propanol, 2-butanol, 2-buteen en 2-butanon worden fout gerekend, net als azijnzuur en methylamine. De nieuwe regel V2 zegt dat een anders geschreven goed antwoord goed telt. Wil je de oudere schrijfwijze voor alle stoffen goed rekenen (met de melding dat de nieuwe naam de voorkeur heeft), of blijft #1138 zoals het is? _Bewijs: `model.js` controleerNaam; 11 namen geprobeerd._

### Periodiek systeem: ontstaan en grenzen (scheikunde, `scheikunde/periodiek-systeem/index.html`)
- **A, regel V4 en V5** (middel, gedeeld bestand): het atoombeeld verdeelt de elektronen over schillen van 2, 8, 8, 18, 18, 32 en 32, en uitlegstap 18 zegt dat ook zo. Dat zijn de lengtes van de perioden, niet de schillen. Vanaf scandium (Z = 21) wijkt het beeld af van de elektronenverdeling in Binas: ijzer staat er als 2-8-8-8, Binas geeft 2-8-14-2. → Schillen vullen volgens Binas (K 2, L 8, M 18, N 32), of in het beeld en de tekst zeggen dat het een vereenvoudiging is. Zie *Wat vaker voorkomt*. _Bewijs: `gedeeld/kernbeeld.js` regel 98–100; `inhoud.js` uitlegstap 18._
- **C, regel V4** (klein): elektronegativiteit van fluor is hier 3,98 (Pauling); Bindingen en roosters gebruikt 4,0 zoals Binas. → Eén bron kiezen. _Bewijs: `inhoud.js` uitlegstap 22; `bindingen/app.js` uitlegstap 9._

### Warmte (natuurkunde, `natuurkunde/warmtelab/index.html`)
- **A, regel V2** (middel, zie *Wat vaker voorkomt*): vaste marge van 2%. Rondt de leerling het goede antwoord af op twee cijfers, dan wordt 7,8% van de getalstappen fout gerekend (256 van 3297); bij afronden op één decimaal 95 stappen. Voorbeeld: Q = 14 580 J, antwoord 15 000 J telt fout. _Bewijs: `kern.js` regel 53 (`klopt`, rel 0,02); `rond.mjs` op 2250 vragen._

### Drijven en zinken (natuurkunde, `natuurkunde/drijvenlab/index.html`)
- **A, regel V2** (middel, zie *Wat vaker voorkomt*): vaste marge van 2%. Afgerond op twee cijfers telt 12,5% van de getalstappen fout (385 van 3084), afgerond op één decimaal 280 stappen. Voorbeeld: dichtheid 11,35 g/cm³, antwoord 11 g/cm³ telt fout terwijl de gegevens (bijvoorbeeld 25 cm³) twee cijfers hebben. _Bewijs: `kern.js` regel 49; `rond.mjs`._

### Lenzen (natuurkunde, `natuurkunde/lenzenlab/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): marge 1,5 tot 3%. Afgerond op twee cijfers telt 3,0% van de getalstappen fout (32 van 1067), bijvoorbeeld beeldgrootte 144 cm → 140 cm. _Bewijs: `kern.js` regel 42; `rond.mjs`._

### Energie en vermogen (natuurkunde, `natuurkunde/energielab/index.html`)
- **A, regel V2** (middel, zie *Wat vaker voorkomt*): alleen bedragen in euro gebruiken de gedeelde afrondregel; de andere getalstappen hebben een vaste marge van 2%. Afgerond op twee cijfers telt 7,4% fout (233 van 3170), bijvoorbeeld E = 1,35 kWh → 1,4 kWh. _Bewijs: `kern.js` regel 64–66; `rond.mjs`._
- **C, regel V5** (klein): de contexten zijn niet altijd geloofwaardig: een magnetron die elke dag 8 uur aan staat, een föhn 6 uur, een stofzuiger elke dag 3 uur. De sommen kloppen. → Gebruiksduur per apparaat begrenzen. _Bewijs: gegenereerde vragen, niveau kWh en kosten._

### Rekenen met formules (natuurkunde, `natuurkunde/rekenen-met-formules/`)
- **B, regel V1** (klein, al bekend uit de ronde van 22-12, #1978): stap 2 zegt "De eenheid vertelt welke grootheid het is". Dat is te stellig: meter kan hoogte, lengte of afstand zijn. → "De eenheid helpt je de grootheid te vinden." _Bewijs: `index.html`, uitlegstap 2; staat nog zo op `b4376147`._

### Radioactief verval (natuurkunde, `natuurkunde/radioactief-verval/index.html`)
- **C, regel V1** (klein): uitlegstap *Straling om je heen* noemt "uit de ruimte, uit de bodem en uit je eigen lichaam … gemiddeld ongeveer 2,8 mSv per jaar (RIVM)". In dat RIVM-gemiddelde zit volgens mij ook de medische straling en de straling uit bouwmaterialen. → Bij het RIVM nakijken en de opsomming aanvullen. _Bewijs: `inhoud.js`, uitlegstap 23; niet bij de bron nagekeken._

## Wat vaker voorkomt

1. **Getallen nakijken met een vaste marge (A, regel V2; middel werk).** Deze labs hebben een eigen functie (`isGoed` of `klopt`) met een vaste marge en geen afrondregel: Energie bij reacties, Chemisch evenwicht, Reactiesnelheid (vwo), Bindingen en roosters, Warmte, Drijven en zinken, Lenzen, Energie en vermogen, en waarschijnlijk meer labs die nog niet bekeken zijn. De afrondproef (`controles/audits/vakinhoud/rond.mjs`) geeft bij afronden op twee cijfers: Drijven 12,5% fout gerekend, Warmte 7,8%, Energie en vermogen 7,4%, Lenzen 3,0%. Afronden op drie cijfers gaat overal goed. → Eén keer oplossen: alle labs laten nakijken met `gedeeld/nakijken.js` (`getalGoed`), dat goed afgeronde antwoorden goed rekent. Chemisch rekenen en de pH-vragen in Zuren en basen doen het al goed en kunnen als voorbeeld dienen.
2. **Vaste absolute speling in `isGoed` (A, regel V3; klein werk).** Chemisch evenwicht telt bij heel kleine uitkomsten elk klein getal goed, ook 0. Dezelfde regel staat in Reactiesnelheid (vwo), Energie bij reacties en Bindingen; daar zijn de antwoorden groot genoeg en gaat het niet mis. Lost vanzelf op met punt 1.
3. **Atoombeeld met schillen van 2-8-8-18 (A, regel V4 en V5; middel werk).** `gedeeld/kernbeeld.js` wordt gebruikt in Periodiek systeem, Atomen en ionen, Radioactief verval, Kernsplijting en kernfusie, Kern- en deeltjesprocessen en Natuurwetten en modellen. Tot en met calcium klopt het beeld met Binas; daarna niet.
4. **Getallen die niet uit Binas komen (B, regel V4).** Vormingswarmten (Energie bij reacties), V₀-waarden (Redoxreacties), Kz van azijnzuur (1,7 of 1,8 × 10⁻⁵) en de elektronegativiteit van fluor (3,98 of 4,0) komen uit andere tabellen of verschillen tussen labs. Samen met #1832 (nucliden) is dit één klus: de getallen één keer naast de Binas-editie van de leerlingen leggen. Dat kan ik niet zonder Binas.
5. **Contexten met willekeurige getallen (C, regel V5).** Een centrale met 90% rendement, een magnetron die 8 uur per dag aan staat, keukenazijn met 9,7% azijnzuur, een verzonnen K bij een echte reactie. De sommen kloppen; de werkelijkheid niet.

## Voorstel voor de standaard

1. **V2 preciezer maken.** Voorstel: "Redelijk afgerond betekent: afgerond op minstens twee significante cijfers, of op het aantal cijfers van de gegevens. Labs kijken getallen na met `gedeeld/nakijken.js`." Nu moet elke auditor zelf bepalen wat redelijk is.
2. **V4 preciezer maken.** Voorstel: "Getallen komen uit de Binas-editie van het niveau (vmbo-basis, vmbo-kgt 2e editie, havo/vwo 7e editie). Gebruikt een lab bewust een andere bron, dan staat dat in het docentblok en geeft de opgave de waarde zelf."
3. **Nieuwe controle bij *Zo controleer je*.** De afrondproef en de test met het antwoord 0 toevoegen aan stap 2 (*Antwoorden proberen*); de scripts staan in `controles/audits/vakinhoud/`.

## Zo ga je verder

- Werk op branch `audit/vakinhoud-nask-20261224` (of een nieuwe branch vanaf `main` als deze gemerged is). Verander niets in `site/`.
- Neem de tabel hieronder van boven naar beneden. Eerst de regels met *nog niet*, daarna *deels*.
- Per lab: uitleg lezen (`walk.py`), generatoren draaien (`gen.mjs`, `kern.mjs` of `kern2.mjs`), een steekproef met de hand narekenen, de afrondproef doen (`rond.mjs`) en het punt in de code bevestigen. De scripts en hun uitleg staan in [controles/audits/vakinhoud/](../../controles/audits/vakinhoud/README.md).
- Nog niets is in de browser geprobeerd. Stap 2 van de standaard (antwoorden intypen met komma of punt, met of zonder eenheid, bekende denkfouten) is alleen via de controlefuncties gedaan, niet via het invoerveld. Doe dat bij een steekproef van labs met Playwright.
- De grote labs van één bestand (Stoffen, Scheidingsmethoden, Atomen en ionen, Meten en eenheden, Gassen en druk, Materiaaleigenschappen) komen uit één bron: `bronnen/stoffenlab/`. Bekijk de bron één keer.
- Houd rekening met ander werk: #2091 stap 2 (vragenbanken, #2088, met #1974), #2233 (proef uitlegknoppen in zes labs) en de open pull requests #2000, #2005, #2006 en #2010.
- Nieuwe punten komen in dit rapport en als vinkje in het issue van het vak. Werk de telling bovenaan en de regel in het [logboek](LOGBOEK.md) bij.


## Voortgang per onderdeel

Diepte: **volledig** = uitleg gelezen, opgaven gegenereerd en een steekproef nagerekend, en de nakijkfunctie gelezen of geprobeerd (niet in de browser). **deels** = zie de opmerking. **nog niet** = niet bekeken.

| Vak | Onderdeel | Pad | Stand | A/B/C | Opmerking |
|---|---|---|---|---|---|
| natuurkunde | Stroomnet en transformator | `natuurkunde/elektriciteitsnetlab/` | deels | 0/1/0 | vraaggenerator gelezen (transformator, transport, driefasen, faseverschil, arbeidsfactor): formules kloppen; uitleg en simulatie niet doorgelopen |
| natuurkunde | Het warme huis | `natuurkunde/warm-huis/index.html` | volledig | 0/0/0 | spel; rekenregels gelezen (U-waarden, gasprijs en besparingen, bron Milieu Centraal 2026), geen punten |
| natuurkunde | Warmte | `natuurkunde/warmtelab/index.html` | volledig | 1/0/0 | 13 uitlegstappen gelezen; 2250 vragen gegenereerd (496 keuzevragen, 47 soorten getalstappen), 12 sommen met Binas-waarden nagerekend; afrondproef op 3297 getalstappen |
| natuurkunde | Quantummechanica | `natuurkunde/quantummechanicalab.html` | deels | 0/1/0 | lesteksten en vragen van de onderdelen dubbelspleet, onbepaaldheid en golfpakket gelezen: inhoud klopt; tunneling, orbitalen en de simulaties niet doorgelopen |
| natuurkunde | Energiebanden en halfgeleiders | `natuurkunde/energiebanden/index.html` | volledig | 1/0/0 | 20 uitlegstappen gelezen; 18 generatoren elk 60×, 9 sommen nagerekend; band-gap germanium 0,720 eV niet naast Binas gelegd |
| natuurkunde | Spectrum van waterstof | `natuurkunde/spectrumlab/` | volledig | 0/0/1 | 16 soorten vragen (havo en vwo) gegenereerd en nagerekend (fotonenergie, Bohr-niveaus, golflengte, overgang); uitleg niet apart uitgelezen |
| natuurkunde | Geluid | `natuurkunde/geluidlab.html` | deels | 0/0/0 | 10 uitlegstappen gelezen, geen punten (343 m/s in de tabel en 340 m/s in rekenvragen staat uitgelegd); oefenvragen niet doorgelopen; docentblok noemt lesmethodes: zie #2153 |
| natuurkunde | Water | `natuurkunde/waterlab/index.html` | deels | 0/0/0 | 30 uitlegstappen gelezen, geen punten; oefenvragen niet doorgelopen; let op: PR #2006 wijzigt dit lab |
| natuurkunde | Starten met NaSk | `natuurkunde/nask-startlab/index.html` | volledig | 0/0/0 | 14 uitlegstappen gelezen; 1440 vragen (49 verschillende) gegenereerd, opties gecontroleerd; geen punten |
| natuurkunde | Veilig werken en practicummateriaal | `natuurkunde/veilig-werken/index.html` | volledig | 0/0/0 | 32 uitlegstappen gelezen; 2400 vragen (71 verschillende) gegenereerd; geen punten; veiligheidsregels nakijken door JT: #1787 |
| natuurkunde | Meetinstrumenten aflezen | `natuurkunde/meetinstrumenten/index.html` | volledig | 0/0/0 | 24 uitlegstappen gelezen; 1920 vragen (31 verschillende), geen punten; afleesvragen eisen terecht de afgelezen waarde; praktijkcheck door JT: #1792 |
| natuurkunde | Onderzoeken | `natuurkunde/onderzoeken/index.html` | volledig | 0/0/0 | 23 uitlegstappen gelezen; 2400 vragen (117 verschillende), gemiddelden exact nagekeken; geen punten; nakijken door JT: #1794 |
| natuurkunde | Dichtheid | `natuurkunde/dichtheid/index.html` | volledig | 0/0/0 | 8 uitlegstappen gelezen; 1750 vragen (41 keuzevragen, 6 soorten getalstappen) gegenereerd, geen punten; telt ook voor de tegel bij scheikunde |
| natuurkunde | Rekenen met formules | `natuurkunde/rekenen-met-formules/` | volledig | 2/1/0 | 6 methodestappen gelezen; 3700 vragen over 62 formulefamilies en 5 niveaus gegenereerd, 16 sommen nagerekend; echte nakijkfunctie geprobeerd |
| natuurkunde | Oefenen in Binas | `natuurkunde/oefenen-in-binas/` | volledig | 0/0/0 | 450 verschillende vragen op vijf niveaus gegenereerd; tabelnummers per niveau vergeleken met de Binas-indeling die JT op 8-12 heeft doorgegeven (basis, kgt 2e editie, havo/vwo 7e editie); geen punten |
| natuurkunde | Schakelingen bouwen | `natuurkunde/schakelingenlab/schakelingenlab.html` | deels | 0/0/0 | simulatie; geen uitlegteksten met vakinhoud nagekeken; rekenmodel niet nagerekend (eigen tests in bronnen/schakelingenlab) |
| natuurkunde | Practicum elektriciteit | `natuurkunde/schakelingenlab/practicum.html` | deels | 0/0/0 | eerste 25 opdrachtteksten gelezen (serie, parallel, schakelaar, geleider/isolator): geen punten; meetopdrachten niet nagerekend |
| natuurkunde | Magnetisme | `natuurkunde/magnetismelab/` | volledig | 0/0/0 | 12 uitlegstappen gelezen; 1050 vragen (51 soorten), transformatorsommen nagerekend; nakijken met de gedeelde controle; geen punten |
| natuurkunde | Elektromotoren | `techniek/elektromotorlab/?route=nask` | volledig | 0/0/0 | 1050 vragen (12 soorten) gegenereerd; rechterhandregel, sterschakeling en stroom nagerekend; nakijken met de gedeelde controle; geen punten |
| natuurkunde | Energie en vermogen | `natuurkunde/energielab/index.html` | volledig | 1/0/1 | 12 uitlegstappen gelezen; 2250 vragen (417 keuzevragen, 73 soorten getalstappen), steekproef nagerekend (windvermogen, kWh, kosten) |
| natuurkunde | Bewegingsdiagrammen | `natuurkunde/bewegingslab/` | deels | 0/0/0 | 9 uitlegstappen gelezen en rekenvoorbeelden nagerekend, geen punten; oefenvragen niet doorgelopen; let op: PR #2005 wijzigt dit lab |
| natuurkunde | Remweg en veiligheid | `natuurkunde/verkeerslab.html` | deels | 0/0/0 | 8 uitlegstappen gelezen, remweg nagerekend, geen punten; de APK-eis van 5,8 m/s² heb ik niet bij de RDW nagekeken; oefenvragen niet doorgelopen |
| natuurkunde | Kracht, beweging en energie | `natuurkunde/kracht-en-beweging/` | deels | 0/0/0 | 10 uitlegstappen gelezen, geen punten; oefenvragen niet doorgelopen; zie ook #2041 |
| natuurkunde | Krachten tekenen | `natuurkunde/krachten/krachten-tekenen.html` | deels | 0/0/0 | uitleg in de browser gelezen (19 stukken), geen punten; tekenopdrachten niet geprobeerd |
| natuurkunde | Veren en krachtmeters | `natuurkunde/krachten/veren-krachtmeters.html` | deels | 0/0/0 | 16 uitlegstappen gelezen, geen punten (g = 10 voor vmbo, 9,8 voor havo is bewust); oefenvragen niet doorgelopen |
| natuurkunde | Krachten samenstellen | `natuurkunde/krachten/krachten-samenstellen.html` | deels | 0/0/0 | uitleg in de browser gelezen, geen punten; opdrachten niet geprobeerd |
| natuurkunde | Bruggen en constructies | `natuurkunde/constructielab/` | volledig | 0/0/0 | 900 vragen (9 soorten) gegenereerd, rekensommen nagerekend; nakijken met de gedeelde controle; uitleg niet apart uitgelezen; geen punten |
| natuurkunde | Hefbomen en katrollen | `natuurkunde/hefbomen-katrollen.html` | deels | 0/0/0 | eerste uitlegonderwerp (arm en werklijn) in de browser gelezen, geen punten; overige onderwerpen en opdrachten niet (wel eerdere natuurkundige controle in bronnen/hefbomen) |
| natuurkunde | Druk | `natuurkunde/druk.html` | deels | 0/0/0 | 4 uitlegstappen in de browser gelezen en nagerekend, geen punten; oefenopgaven niet geprobeerd |
| natuurkunde | Drijven en zinken | `natuurkunde/drijvenlab/index.html` | volledig | 1/0/0 | 10 uitlegstappen gelezen en nagerekend; 1750 vragen (436 keuzevragen, 23 soorten getalstappen), steekproef nagerekend; g = 10 (vmbo) en 9,81 (havo/vwo) is bewust per niveau |
| natuurkunde | Reflections | `natuurkunde/reflections.html` | nog niet | | |
| natuurkunde | Reflections Kleur | `natuurkunde/reflections-kleur.html` | nog niet | | |
| natuurkunde | Lenzen | `natuurkunde/lenzenlab/index.html` | volledig | 1/0/0 | 15 uitlegstappen gelezen, lenzenformule en vergroting nagerekend; 2250 vragen (348 keuzevragen, 25 soorten getalstappen) |
| natuurkunde | Straling | `natuurkunde/straling/index.html` | nog niet |  | beschermd; mag bekeken worden, komt niet in het rapport |
| natuurkunde | Radioactief verval | `natuurkunde/radioactief-verval/index.html` | volledig | 0/0/1 | 27 uitlegstappen gelezen; 900 vragen (105 soorten, 11 niveaus) gegenereerd; vervalvergelijkingen, halveringstijden, dosis en massadefect nagerekend; halveringstijden naast Binas: zie #1832 |
| natuurkunde | Kernsplijting en kernfusie | `natuurkunde/kernsplijting-kernfusie/index.html` | volledig | 0/0/0 | 10 uitlegstappen gelezen; 375 vragen (26 soorten); splijtingsvergelijkingen en massadefecten nagerekend; geen punten |
| natuurkunde | Kern- en deeltjesprocessen | `natuurkunde/kern-deeltjesprocessen/index.html` | volledig | 1/0/0 | 26 uitlegstappen gelezen; 28 generatoren elk 80×, 16 sommen nagerekend (lorentzkracht, massadefect, bindingsenergie) |
| natuurkunde | Gassen en druk | `natuurkunde/gaslab.html` | deels | 0/0/0 | eerste uitlegstappen in de browser gelezen, geen punten; rest van de uitleg en de opgaven niet (zelfde bron als Stoffen) |
| natuurkunde | Materiaaleigenschappen | `natuurkunde/materialenlab.html` | deels | 0/0/0 | eerste uitlegstappen in de browser gelezen, geen punten; rest niet (zelfde bron als Stoffen) |
| natuurkunde | Schaal van het universum | `natuurkunde/schaal-universum/index.html` | deels | 0/0/0 | 12 uitlegstappen in de browser gelezen en alle getallen nagerekend (afstanden, vliegtijden, Voyager, lichtjaar): geen punten; proeven en baanmodellen niet |
| natuurkunde | Van atoom tot heelal | `natuurkunde/van-atoom-tot-heelal/index.html` | volledig | 0/0/0 | 378 voorwerpen met maat: 70 maten uit het hoofd nagelopen (atomen, cellen, planeten, sterren, stelsels), geen afwijkingen |
| natuurkunde | Zon, maan en sterren | `natuurkunde/heelallab/index.html` | deels | 0/0/0 | 10 uitlegstappen in de browser gelezen en getallen nagelopen, geen punten; oefenvragen niet |
| natuurkunde | Gravitatie | `natuurkunde/gravitatielab/index.html` | volledig | 1/0/1 | 24 uitlegstappen gelezen; 41 generatoren elk 100×, 22 sommen nagerekend; afrondproef op 4716 getalstappen |
| natuurkunde | Natuurwetten en modellen | `natuurkunde/natuurwetten-modellen/index.html` | volledig | 1/0/1 | 31 uitlegstappen gelezen; 38 generatoren elk 60×, 12 sommen nagerekend |
| natuurkunde | Impuls en botsingen | `natuurkunde/impuls-botsingen/index.html` | volledig | 1/0/1 | 21 uitlegstappen gelezen; 23 generatoren elk 150×, per generator één som nagerekend; afrondproef op 4310 getalstappen |
| natuurkunde | Relativiteit | `natuurkunde/relativiteit/index.html` | volledig | 1/0/1 | 20 generatoren elk 120×, per generator één som nagerekend (γ, tijdrek, lorentztransformatie, Ek); uitleg niet gelezen: #2233 werkt in dit lab |
| scheikunde | Stoffen (onderbouw) | `scheikunde/stoffenlab.html?niveau=onder` | nog niet | | |
| scheikunde | Dichtheid | `natuurkunde/dichtheid/index.html` | volledig | 0/0/0 | 8 uitlegstappen gelezen; 1750 vragen (41 keuzevragen, 6 soorten getalstappen) gegenereerd, geen punten; telt ook voor de tegel bij scheikunde |
| scheikunde | Stoffen | `scheikunde/stoffenlab.html?onderdeel=zm` | nog niet | | |
| scheikunde | Scheidingsmethoden | `scheikunde/scheidingslab.html` | nog niet | | |
| scheikunde | Analysetechnieken | `scheikunde/analyse/` | deels | 0/0/0 | 14 uitlegstappen gelezen en rekenvoorbeelden nagerekend, geen punten; oefenopgaven niet nagerekend |
| scheikunde | Materialen | `scheikunde/materialen/` | deels | 0/0/0 | 9 uitlegstappen gelezen, geen punten; oefenopgaven niet nagerekend |
| scheikunde | Atomen en ionen | `scheikunde/deeltjeslab.html` | nog niet | | |
| scheikunde | Periodiek systeem: ontstaan en grenzen | `scheikunde/periodiek-systeem/index.html` | deels | 1/0/1 | 41 uitlegstappen gelezen en jaartallen, namen en getallen uit het hoofd nagelopen; oefenvragen niet doorgelopen; nuclidengegevens: zie #1832 |
| scheikunde | Bindingen en roosters | `scheikunde/bindingen/` | deels | 0/0/0 | 29 uitlegstappen gelezen, dichtheid NaCl uit de eenheidscel en formele ladingen nagerekend, geen punten; oefenopgaven niet nagerekend (nakijken: vaste marge 2%, zie Wat vaker voorkomt) |
| scheikunde | Formules en namen | `scheikunde/formulelab.html` | nog niet | | |
| scheikunde | Reactievergelijkingen | `scheikunde/reactielab.html` | nog niet | | |
| scheikunde | Reactiesnelheid | `scheikunde/reactiesnelheid/` | volledig | 1/0/0 | uitleg gelezen; vmbo-deel heeft geen rekenopgaven; vwo-generatoren 200× gedraaid |
| scheikunde | Chemisch evenwicht | `scheikunde/evenwicht/` | volledig | 2/0/1 | 17 uitlegstappen gelezen, 13 generatoren 300× gedraaid en steekproef nagerekend |
| scheikunde | Energie bij reacties | `scheikunde/energie/` | volledig | 1/1/2 | 16 reacties en alle generatoren nagerekend; Binas 56/57 niet naast gelegd |
| scheikunde | Verbranden en blussen | `scheikunde/verbranding/` | deels | 0/0/0 | 11 uitlegstappen gelezen (luchtsamenstelling en verbrandingsverschijnselen zijn sinds #1999 goed); oefenvragen niet doorgelopen |
| scheikunde | Ontleden en aantonen | `scheikunde/ontleden/` | volledig | 0/1/0 | 12 uitlegstappen gelezen; 2000 vragen gegenereerd (194 verschillende), opties en antwoordindex gecontroleerd, steekproef van 25 gelezen |
| scheikunde | Broeikaseffect | `scheikunde/broeikaseffect/` | volledig | 0/0/1 | 15 uitlegstappen gelezen, rekenvoorbeeld nagerekend; 1750 vragen gegenereerd (74 verschillende), steekproef gelezen en massaverhoudingen nagerekend |
| scheikunde | Meten en eenheden | `scheikunde/meetlab.html` | nog niet | | |
| scheikunde | Massa en massapercentage | `scheikunde/massalab.html` | nog niet | | |
| scheikunde | Industriële chemie | `scheikunde/industriele-chemie/` | volledig | 0/1/0 | uitleg gelezen, 6 generatoren 200× gedraaid, steekproef nagerekend |
| scheikunde | Chemisch rekenen | `scheikunde/chemisch-rekenlab/` | volledig | 1/0/1 | 16 uitlegstappen nagerekend; 12 vwo-generatoren 300× en 4000 vmbo-opgaven onafhankelijk nagerekend (0 afwijkend); nakijken accepteert juiste afronding |
| scheikunde | Zouten | `scheikunde/zouten/` | volledig | 0/0/0 | 18 uitlegstappen (vmbo en vwo) gelezen, molaire massa hydraat nagerekend; 2000 vmbo-vragen (1170 verschillende) en 4 vwo-generatoren gedraaid, steekproef gelezen; geen punten |
| scheikunde | Metalen | `scheikunde/metalen/` | volledig | 0/0/0 | 11 uitlegstappen gelezen; 2000 vragen (178 verschillende), karaatsommen nagerekend; zie discussiepunt koper bij Redoxreacties: dit lab noemt koper onedel |
| scheikunde | Zeep en schoonmaken | `scheikunde/schoonmaak/` | deels | 0/0/0 | 17 uitlegstappen gelezen, geen punten; oefenvragen niet doorgelopen |
| scheikunde | Zuren en basen | `scheikunde/zuren-basen/` | volledig | 0/1/1 | 37 uitlegstappen (vmbo en vwo) gelezen; 13 vwo-generatoren 300× en vmbo-vragen 150× per niveau gedraaid, steekproef nagerekend; pH-marge ±0,02 dekt exact én benaderd |
| scheikunde | Aardolie en kunststoffen | `scheikunde/koolstof/` | deels | 0/0/1 | 10 uitlegstappen gelezen; oefenvragen niet doorgelopen |
| scheikunde | Organische naamgeving | `scheikunde/naamgeving/` | volledig | 0/0/0 | 20 uitlegstappen gelezen; 700 gegenereerde moleculen: namen steekproefsgewijs gecontroleerd, hoofdletter/spatie/komma-varianten allemaal goed gerekend; 1 discussiepunt |
| scheikunde | Organische reacties | `scheikunde/organische-reacties/` | volledig | 0/0/0 | 9 uitlegstappen gelezen; 7 generatoren 3000× gedraaid, naamgeving van begin- en eindstoffen gecontroleerd op laagste plaatsnummers; geen punten |
| scheikunde | Reactiemechanismen | `scheikunde/reactiemechanismen/` | deels | 0/0/0 | 11 uitlegstappen gelezen, geen punten (carbokation in plaats van bromoniumion volgt de syllabus); oefenvormen niet doorgelopen |
| scheikunde | Polymeren | `scheikunde/polymeren/` | deels | 0/0/0 | 12 uitlegstappen gelezen, geen punten; 7 generatoren draaien zonder fouten, inhoud van de opgaven niet gelezen |
| scheikunde | Chemie van het leven | `scheikunde/biochemie/` | deels | 0/0/0 | 11 uitlegstappen gelezen, geen punten; 7 generatoren draaien zonder fouten, inhoud van de opgaven niet gelezen |
| scheikunde | Titreren | `scheikunde/titreerlab.html` | nog niet |  | PR #2000 (eindpunt en equivalentiepunt) staat open; daarna bekijken |
| scheikunde | Buffers | `scheikunde/buffers/` | deels | 0/1/0 | 21 uitlegstappen (buffer, titreren, bloed) gelezen en nagerekend; oefenopgaven en examenopgaven niet nagerekend (wel eigen modeltests in bronnen/buffers) |
| scheikunde | Amfolyten | `scheikunde/amfolyten/` | deels | 0/0/0 | uitlegteksten gelezen (iso-elektrisch punt glycine 5,97 klopt); pKz-waarden en opgaven niet nagerekend |
| scheikunde | Elektrochemie | `scheikunde/elektrochemielab/` | deels | 0/1/0 | 14 uitlegstappen gelezen; oefenopgaven (Faraday, PEM-casus) niet nagerekend |
| scheikunde | Redoxreacties | `scheikunde/redox/` | volledig | 0/2/0 | uitleg gelezen, 4 generatoren 300× gedraaid; V₀-waarden niet naast Binas 48 gelegd |
| scheikunde | Enzymen | `scheikunde/enzymen/` | deels | 0/0/0 | 22 uitlegstappen gelezen, geen punten; oefenvragen niet doorgelopen |
