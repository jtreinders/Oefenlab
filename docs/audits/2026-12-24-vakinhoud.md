# Audit Vakinhoud, uitleg en nakijken, 24-12-2026 (nulmeting natuurkunde en scheikunde)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 24 december 2026, regels V1 tot en met V11. De regels V12 tot en met V14 (hulpknoppen bij een uitlegstap, #2278) zijn dezelfde avond na deze meting toegevoegd en zijn niet beoordeeld.
- **Commit van main:** `b4376147` (eerste ronde) en `23c4bb65` (tweede ronde, dezelfde dag)
- **Bekeken:** alle 83 tegels van natuurkunde en scheikunde. 43 volledig, 37 deels en 3 alleen bekeken (Straling en twee keer Reflections). De tabel *Voortgang per onderdeel* onderaan zegt per tegel wat er is gedaan en wat niet.
- **Niet bekeken of niet te testen:**
  - Bij de 37 tegels met *deels* is de uitleg gelezen, maar zijn de oefenvragen niet of maar voor een deel nagerekend. Dat zijn vooral de labs van één groot bestand (Stoffen, Scheidingsmethoden, Atomen en ionen, Meten en eenheden, Gassen en druk, Materiaaleigenschappen, Druk, Hefbomen, Krachten) en de labs met een eigen opbouw (Buffers, Amfolyten, Elektrochemie, Quantummechanica, Stroomnet, Schakelingen).
  - In de browser is alleen de uitleg van 17 labs doorgeklikt. Antwoorden zijn niet in het invoerveld getypt; ze zijn rechtstreeks aan de nakijkfuncties van de labs gegeven.
  - Tijdens de twee rondes had ik geen Binas bij de hand. Daarna heeft JT Binas 7e editie aangeleverd en zijn vier tabellen ernaast gelegd: 40A (elektronegativiteit), 48 (V₀), 49 (Kz) en 56/57 (verbrandings- en vormingswarmten). Niet naast Binas gelegd: de nucliden (tabel 25, #1832), de band-gaps in Energiebanden en de Binas-edities voor het vmbo.
  - Relativiteit: de uitleg is niet gelezen, omdat #2233 daar op dat moment in werkte. Titreren: bekeken vóór PR #2000; die is daarna gemerged en lost het bekende punt (eindpunt en equivalentiepunt) op.
  - De vragenbanken van de oefentoetsen horen bij #2088 en zijn niet bekeken. Echte telefoon en schermlezer zijn niet gebruikt.

## Uitkomst in het kort

De uitleg is vakinhoudelijk bijna overal in orde: in ruim 1100 gelezen uitlegstappen staan drie echte fouten en een handvol slordigheden. De rekenopgaven kloppen: alle nagerekende sommen geven het goede antwoord en alle 106 reactievergelijkingen uit de gedeelde bank zijn kloppend. Het zwakke punt is het **nakijken van getallen**, op drie manieren. Labs met een eigen vaste marge rekenen netjes afgeronde antwoorden fout (3 tot 20% van de getalstappen bij afronden op twee cijfers). Vier labs lezen een decimale punt met drie decimalen als duizendtal, zodat 0.075 fout telt. En twee labs rekenen bij heel kleine uitkomsten het antwoord 0 goed. Verder tekent het gedeelde atoombeeld de elektronen vanaf scandium anders dan Binas. Er is geen eerdere meting om mee te vergelijken; dit is de nulmeting.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Scheikunde | 37 van 37 tegels (18 volledig, 19 deels) | 8 | 6 | 8 | #2269 |
| Natuurkunde | 46 van 46 tegels (25 volledig, 18 deels, 3 bekeken) | 17 | 3 | 8 | #2270 |

Van de 17 A-punten bij natuurkunde gaan er 16 over het nakijken van getallen; ze hebben drie gezamenlijke oorzaken (zie *Wat vaker voorkomt*). Daarnaast zijn er vier discussiepunten voor JT (koper edel of onedel, oudere schrijfwijze van namen, zeven reactieverschijnselen, niveau van Stroomnet en transformator) en één verzoek om getallen naast Binas te leggen.

## Punten

### Energie bij reacties (scheikunde, `scheikunde/energie/`)
- **A, regel V1** (klein): uitlegstap *Rendement* zegt "Bij een energieomzetting gaat altijd energie verloren". Energie gaat niet verloren (wet van behoud); een deel komt vrij in een vorm die je niet gebruikt, meestal warmte. → Herschrijf naar "wordt nooit alle energie nuttig gebruikt". _Bewijs: `app.js`, WALK-stap Rendement._
- **B, regel V4** (klein): naast Binas 7e tabel 56 en 57 gelegd. Vijf waarden wijken af: ethaan −0,85 (Binas −0,84), NO +0,90 (+0,913), N₂O₄ +0,09 (+0,111), CaCO₃ −12,07 (−12,08) en glucose, waar het lab met een verbrandingswarmte van −28,03 rekent (Binas −28,16). NH₃ en NO₂ zijn grover afgerond dan Binas. Octaan en glucose staan niet in tabel 57. De andere 20 waarden kloppen. → De vijf waarden gelijk maken aan Binas. _Bewijs: `model.js`, STOFFEN en HESS; Binas 7e, tabel 56, 57A en 57B._
- **C, regel V5** (klein): rendementsvraag combineert willekeurig brandstof en rendement, zodat een elektriciteitscentrale op waterstof met 90% rendement kan voorkomen. → Rendementen tot 0,60 voor centrales. _Bewijs: `model.js`, genRendement, 30 keer gegenereerd._
- **C, regel V2** (klein): marge is vast 2% zonder afrondregel; alle nagerekende antwoorden op drie cijfers vallen daarbinnen, dus geen fout gevonden. _Bewijs: `model.js` isGoed._

### Redoxreacties (scheikunde, `scheikunde/redox/`)
- **B, regel V10** (klein): uitlegstap *Halfreacties zelf opstellen* zegt "Cr₂O₇²⁻ → 2 Cr³⁺ geeft zo + 7 H₂O, + 14 H⁺ en + 6 e⁻ links". Zo lijkt ook het water links te staan; het staat rechts. → Schrijf de halfreactie voluit: Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O. _Bewijs: `app.js`, WALK-stap 11._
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
- **A, regel V4** (klein): vier zuurconstanten wijken af van Binas 7e tabel 49: azijnzuur 1,8 × 10⁻⁵ (Binas 1,7 × 10⁻⁵), H₂S 9,1 × 10⁻⁸ (8,9 × 10⁻⁸), HCN 6,2 × 10⁻¹⁰ (6,1 × 10⁻¹⁰) en Al(H₂O)₆³⁺ 1,0 × 10⁻⁵ (9,8 × 10⁻⁶). Het lab Buffers gebruikt wel 1,7 × 10⁻⁵. Het rekenvoorbeeld met azijnzuur in de uitleg (pH 2,87) wordt met de Binas-waarde 2,88. → Vier waarden en het voorbeeld aanpassen. _Bewijs: `vwo-model.js`, KOPPELS; `vwo-app.js` uitlegstap 12 en 15; Binas 7e, tabel 49._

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

### Radioactief verval (natuurkunde, `natuurkunde/radioactief-verval/index.html`)
- **C, regel V1** (klein): uitlegstap *Straling om je heen* noemt "uit de ruimte, uit de bodem en uit je eigen lichaam … gemiddeld ongeveer 2,8 mSv per jaar (RIVM)". In dat RIVM-gemiddelde zit volgens mij ook de medische straling en de straling uit bouwmaterialen. → Bij het RIVM nakijken en de opsomming aanvullen. _Bewijs: `inhoud.js`, uitlegstap 23; niet bij de bron nagekeken._

### Impuls en botsingen (natuurkunde, `natuurkunde/impuls-botsingen/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): marge 3%. Afgerond op twee cijfers telt 4,3% van de getalstappen fout (187 van 4310), bijvoorbeeld totale impuls 1,25 kg m/s → 1,3 terwijl de gegevens twee cijfers hebben. _Bewijs: `model.js` controleer (tol 0,03); `fam.mjs`._
- **C, regel V10** (klein): vraag *Wieg van Newton* geeft als antwoord "Er schieten 1 kogel weg, even snel". → "Er schiet 1 kogel weg". _Bewijs: `model.js`, generator i5Wieg._

### Relativiteit (natuurkunde, `natuurkunde/relativiteit/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): marge 3%. Afgerond op twee cijfers telt 19,6% van de getalstappen fout (518 van 2640). Bij γ is dat deels terecht (1,05 → 1,0 zegt niets meer), maar ook positie 105 m → 110 m en γ = 1,667 → 1,7 tellen fout. _Bewijs: `model.js` controleer; `fam.mjs`._
- **C, regel V10** (klein): vraag *Gelijktijdigheid* schrijft getallen met een punt: "t = 1.5 s … x = 0.5 ls … 0.5·c". → Komma's. _Bewijs: `model.js`, generator r5Gelijk._

### Gravitatie (natuurkunde, `natuurkunde/gravitatielab/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): marge 3%. Afgerond op twee cijfers telt 6,2% van de getalstappen fout (291 van 4716), bijvoorbeeld g = 1,35 m/s² → 1,4. _Bewijs: `model.js` controleer; `fam.mjs`._
- **C, regel V10** (klein): de vraag over de valversnelling begint met "Maan heeft een massa van …". → "De maan heeft …". _Bewijs: `model.js`, generator gGOpp._

### Kern- en deeltjesprocessen (natuurkunde, `natuurkunde/kern-deeltjesprocessen/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): afgerond op twee cijfers telt 16,6% van de getalstappen fout (359 van 2160), afgerond op drie cijfers 160. Bij massadefecten is veel cijfers eisen terecht; bij lorentzkracht en baanstraal (1,07 × 10⁻¹³ N → 1,1 × 10⁻¹³) niet. _Bewijs: `model.js` controleer; `fam.mjs`._

### Natuurwetten en modellen (natuurkunde, `natuurkunde/natuurwetten-modellen/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): marge 3%. Afgerond op twee cijfers telt 6,3% van de getalstappen fout (127 van 2014). _Bewijs: `model.js` controleer; `fam.mjs`._
- **C, regel V10** (klein): twee vraagteksten lopen niet: "Je modelleert planeetbaan: geldt de kwadratenwet?." en "In de grafiek staat Optrekken: x(t) = …". → Zinnen herschrijven. _Bewijs: `model.js`, generatoren e6Tijdstap en e4Raaklijn._

### Energiebanden en halfgeleiders (natuurkunde, `natuurkunde/energiebanden/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): marge 3%. Afgerond op twee cijfers telt 2,7% van de getalstappen fout (31 van 1140). _Bewijs: `model.js` controleer; `fam.mjs`._

### Spectrum van waterstof (natuurkunde, `natuurkunde/spectrumlab/`)
- **C, regel V5** (klein): de vraag over de energie per mol fotonen begint met "Een uv-lamp of laser zendt licht uit van 656 nm" (of 532 nm). Dat is rood of groen licht, geen uv. → "Een laser zendt licht uit van …". _Bewijs: `model.js`, niveau 7._

### Rekenen met formules (natuurkunde, `natuurkunde/rekenen-met-formules/`)
- **A, regel V3** (klein): bij vragen met een heel klein antwoord in SI-eenheden telt elk klein getal goed, ook 0. Dat komt door een vaste speling van 10⁻⁹ in `dichtbij`. Het speelt op havo en vwo bij fotonenergie, lorentzkracht, coulombkracht, versnellen en doppler. Voorbeeld: fotonenergie 3,54 × 10⁻¹⁹ J; de antwoorden 0, 10⁻³⁰ en 1,06 × 10⁻¹⁸ J worden goed gerekend. → De speling relatief maken. _Bewijs: `kern.js` regel 383; `kijkAntwoordNa` geprobeerd met vier antwoorden._
- **A, regel V2** (middel, zie *Wat vaker voorkomt*): marge 1,5%. Afgerond op twee cijfers telt 12,9% van de eindantwoorden fout (477 van 3700), bijvoorbeeld 10,5 km/h → 11 km/h. _Bewijs: `kern.js` regel 383; afrondproef._
- **B, regel V1** (klein, al bekend uit de ronde van 22-12, #1978): stap 2 zegt "De eenheid vertelt welke grootheid het is". Dat is te stellig: meter kan hoogte, lengte of afstand zijn. → "De eenheid helpt je de grootheid te vinden." _Bewijs: `index.html`, uitlegstap 2._

### Stroomnet en transformator (natuurkunde, `natuurkunde/elektriciteitsnetlab/`)
- **B, regel V9** (klein) en **discussiepunt voor JT:** de oefenvragen hebben de niveaus vmbo, mbo en hoger, met driefasenstroom, arbeidsfactor, blindvermogen en harmonischen. Dat staat niet in de examenprogramma's natuurkunde of NaSk1. De tegel staat bij natuurkunde, bovenbouw, "beide". → Tegel verplaatsen naar techniek, of op de tegel en in het lab zeggen welk deel examenstof is. _Bewijs: `questions.js` (makeQuestion); `onderdelen.js`._

### Quantummechanica (natuurkunde, `natuurkunde/quantummechanicalab.html`)
- **B, regel V10** (middel): de teksten zijn geen B1 en gebruiken veel vaktermen zonder uitleg: "faseordes", "verreveldverdeling", "Fresnelgetal", "kwadratische beginfase", "norm op de hele lijn". De tegel is voor havo/vwo bovenbouw. Het docentdeel mag zo; de leerlingteksten niet. → Leerlingteksten herschrijven en "faseorde" vervangen door "maximum" of "orde". _Bewijs: `lesstof.js`._

### Warmte (natuurkunde, `natuurkunde/warmtelab/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): een antwoord met een decimale punt en precies drie decimalen wordt als duizendtal gelezen. "0.075" wordt 75 en "3.905" wordt 3905, en telt dan fout. Met een komma gaat het goed. _Bewijs: `kern.js` leesGetal; `leesGetal('0.125')` geeft 125._

### Drijven en zinken (natuurkunde, `natuurkunde/drijvenlab/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): een antwoord met een decimale punt en precies drie decimalen wordt als duizendtal gelezen. "0.075" wordt 75 en "3.905" wordt 3905, en telt dan fout. Met een komma gaat het goed. In dit lab heeft 8% van de getalstappen zo'n antwoord (253 van 3071), bijvoorbeeld "Hoeveel m³ is dat?" met 0,075 als goed antwoord. _Bewijs: `kern.js` regel 40–46; `leesGetal('0.075')` geeft 75 en `klopt` geeft dan onwaar._

### Energie en vermogen (natuurkunde, `natuurkunde/energielab/index.html`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): een antwoord met een decimale punt en precies drie decimalen wordt als duizendtal gelezen. "0.075" wordt 75 en "3.905" wordt 3905, en telt dan fout. Met een komma gaat het goed. Voorbeeld: 1.375 kWh wordt 1375. _Bewijs: `kern.js` leesGetal._

### Bruggen en constructies (natuurkunde, `natuurkunde/constructielab/`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): een antwoord met een decimale punt en precies drie decimalen wordt als duizendtal gelezen. "0.075" wordt 75 en "3.905" wordt 3905, en telt dan fout. Met een komma gaat het goed. _Bewijs: `model.js` leesGetal; `leesGetal('2.435')` geeft 2435._

### Kracht, beweging en energie (natuurkunde, `natuurkunde/kracht-en-beweging/`)
- **A, regel V2** (klein, zie *Wat vaker voorkomt*): een antwoord met een decimale punt en precies drie decimalen wordt als duizendtal gelezen. "0.075" wordt 75 en "3.905" wordt 3905, en telt dan fout. Met een komma gaat het goed. Een getal dat met 0 begint (0.125) gaat hier wel goed. _Bewijs: `model.js` leesGetal; `leesGetal('2.435')` geeft 2435._

### Dichtheid (natuurkunde, `natuurkunde/dichtheid/index.html`)
- **C, regel V3** (klein): de invoer leest alleen het eerste getal en negeert de rest. "1 250" wordt 1 en "3,0·10⁻⁴" wordt 3. Zo kan een fout getypt antwoord toevallig goed tellen. In dit lab zijn de antwoorden klein, dus de kans is gering. → Alleen een eenheid na het getal toestaan. _Bewijs: `kern.js` leesGetal; `lees.mjs`._

### Bindingen en roosters (scheikunde, `scheikunde/bindingen/`)
- **A, regel V4** (klein): zes elektronegativiteiten wijken af van Binas 7e tabel 40A: zwavel 2,5 (Binas 2,6), chloor 3,0 (3,2), broom 2,8 (3,0), fosfor 2,1 (2,2), magnesium 1,2 (1,3) en jood 2,5 (2,7). Dat verandert antwoorden: een S–H-binding is met de Binas-waarden polair (verschil 0,5) en in het lab apolair (0,4). Uitlegstap 7 noemt S 2,5. → Tabel gelijk maken aan Binas 7e en de vragen over polaire bindingen opnieuw nalopen. _Bewijs: `model.js` regel 329; `app.js` uitlegstap 7; Binas 7e, tabel 40A (aluminium, boor, silicium en stikstof niet nagekeken)._

<!-- PUNTEN-EINDE -->
## Wat vaker voorkomt

1. **Getallen nakijken met een vaste marge (A, regel V2; middel werk).** Deze labs hebben een eigen functie met een vaste marge en geen afrondregel. Tussen haakjes staat welk deel van de getalstappen fout telt als de leerling het goede antwoord afrondt op twee cijfers: Relativiteit (19,6%), Kern- en deeltjesprocessen (16,6%), Rekenen met formules (12,9%), Drijven en zinken (12,5%), Warmte (7,8%), Energie en vermogen (7,4%), Natuurwetten en modellen (6,3%), Gravitatie (6,2%), Impuls en botsingen (4,3%), Lenzen (3,0%), Energiebanden (2,7%). Bij scheikunde: Energie bij reacties, Chemisch evenwicht, Reactiesnelheid (vwo) en Bindingen en roosters. Afronden op drie cijfers gaat bijna overal goed. De gedeelde controle `gedeeld/nakijken.js` helpt maar half: die rekent 0,11 goed bij 0,107, maar 12 nog steeds fout bij 11,58 (Magnetisme 6,5%, Elektromotoren 2,4%, Bruggen 1,9%). Chemisch rekenen doet het het best: dat rekent elk antwoord goed dat klopt in het aantal cijfers dat de leerling zelf intypt. → Die regel in `gedeeld/nakijken.js` zetten en alle labs daarmee laten nakijken.
2. **Decimale punt gelezen als duizendtal (A, regel V2; klein werk).** Warmte, Drijven en zinken, Energie en vermogen, Bruggen en constructies en (deels) Kracht, beweging en energie lezen "0.075" als 75 en "3.905" als 3905. De leerling krijgt dan fout, terwijl het lab zelf zegt dat een komma of een punt mag. → Eén punt altijd als decimaalteken lezen; alleen twee of meer punten (1.250.000) of een punt gevolgd door een komma (1.250,5) als duizendtal.
3. **Vaste absolute speling (A, regel V3; klein werk).** Chemisch evenwicht (Van 't Hoff) en Rekenen met formules (fotonenergie, lorentzkracht, coulombkracht, versnellen, doppler) rekenen bij heel kleine uitkomsten elk klein getal goed, ook 0. Dezelfde regel staat in Reactiesnelheid (vwo), Energie bij reacties, Bindingen, Warmte, Drijven, Lenzen en Energie en vermogen; daar zijn de antwoorden groot genoeg en gaat het niet mis. Lost vanzelf op met punt 1.
4. **Atoombeeld met schillen van 2-8-8-18 (A, regel V4 en V5; middel werk).** `gedeeld/kernbeeld.js` wordt gebruikt in Periodiek systeem, Atomen en ionen, Radioactief verval, Kernsplijting en kernfusie, Kern- en deeltjesprocessen en Natuurwetten en modellen. Tot en met calcium klopt het beeld met Binas; daarna niet.
5. **Getallen uit een oudere Binas (A en B, regel V4).** Naast Binas 7e gelegd: de redoxtabel klopt helemaal. Zuren en basen heeft vier oude Kz-waarden, Bindingen en roosters zes oude elektronegativiteiten en Energie bij reacties vijf afwijkende warmten. De waarden lijken uit de 6e editie te komen. Nog te doen: de nucliden (#1832) en de band-gaps.
6. **Wat de invoer wel en niet leest (C).** De labs lezen getallen elk op hun eigen manier. Een eenheid achter het getal ("12,5 N") geeft in de meeste labs de melding "vul een getal in". Het minteken − (in plaats van -) werkt niet in Dichtheid, Magnetisme, Zeep en schoonmaken en Zuren en basen (vmbo). Machten van tien werken in de bovenbouwlabs, behalve 1,25·10³ in Bindingen en roosters. Dichtheid leest alleen het eerste getal en negeert de rest. → Eén gedeelde functie om getallen te lezen, naast punt 1.
7. **Contexten met willekeurige getallen (C, regel V5).** Een centrale met 90% rendement, een magnetron die 8 uur per dag aan staat, keukenazijn met 9,7% azijnzuur, een verzonnen K bij een echte reactie, een "uv-lamp" van 656 nm. De sommen kloppen; de werkelijkheid niet.
8. **Slordige zinnen uit sjablonen (C, regel V10).** "Maan heeft een massa van", "Er schieten 1 kogel weg", "t = 1.5 s", "Je modelleert planeetbaan: geldt de kwadratenwet?.". Ze staan in de labs voor de bovenbouw vwo.

## Voorstel voor de standaard

1. **V2 preciezer maken.** Voorstel: "Een antwoord telt goed als het de juiste waarde is, afgerond op het aantal significante cijfers dat de leerling intypt, met een minimum van twee. Een komma en een punt zijn allebei een decimaalteken. Labs kijken getallen na met `gedeeld/nakijken.js`." Nu moet elke auditor zelf bepalen wat redelijk is.
2. **V3 aanvullen.** Voorstel: "Het antwoord 0 en een antwoord dat een factor 2 te groot of te klein is, tellen nooit goed."
3. **V4 preciezer maken.** Voorstel: "Getallen komen uit de Binas-editie van het niveau (vmbo-basis, vmbo-kgt 2e editie, havo/vwo 7e editie). Gebruikt een lab bewust een andere bron, dan staat dat in het docentblok en geeft de opgave de waarde zelf."
4. **Nieuwe controles bij *Zo controleer je*.** De afrondproef, de proef met het antwoord 0 en de invoerproef (vijftien schrijfwijzen van een getal) toevoegen aan stap 2; de scripts staan in `controles/audits/vakinhoud/`.
5. **Uitzondering vastleggen.** Bij afleesvragen (Meetinstrumenten) en bij gemiddelden (Onderzoeken) is een strenge marge juist goed. Voorstel: de standaard noemt dat, zodat een volgende audit het niet als punt telt.

## Besluiten van JT (24-12-2026, na het rapport)

| Nr. | Onderwerp | Besluit |
|---|---|---|
| 1 | Wat is redelijk afgerond | **Nog open.** JT: op het vmbo spelen significante cijfers bijna geen rol (alleen bij scheikunde). De regel geldt dus hooguit voor havo/vwo. Zie de open keuze hieronder. |
| 2 | Decimale punt | Akkoord: één punt is altijd een decimaalteken. |
| 3 | Atoombeeld | Akkoord: schillen volgens Binas. |
| 4 | Koper | **Nog open.** JT vraagt of *halfedel* ook kan. Dat kan; wacht op bevestiging. |
| 5 | Oudere namen | Akkoord: overal goed rekenen, met de melding welke naam de voorkeur heeft. Vervangt de beperking uit #1138. |
| 6 | Zeven reactieverschijnselen | Akkoord: telvraag schrappen, lijst blijft als voorbeelden. |
| 7 | Stroomnet en transformator | Akkoord: tegel blijft, met de melding dat het verdieping is. Extra van JT: de uitleg en de animatie van driefasenstroom zijn te beperkt (apart issue). |
| 8 | Quantummechanica | Akkoord: leerlingteksten herschrijven; vaktermen mogen tussen haakjes blijven. **Nog open:** het niveaulabel (zie hieronder). |
| 9 | Binas | Gedaan voor tabel 40A, 48, 49, 56 en 57; zie *Wat vaker voorkomt* punt 5. |
| 10 | Standaard | Akkoord op de voorstellen; voorstel 1 wacht op besluit 1. |
| 11 | Volgorde van herstel | Akkoord: eerst het gedeelde nakijken, dan het atoombeeld, dan de kleine punten per vak. |
| 12 | Drie fouten in de uitleg | Akkoord: direct herstellen. |
| 13 | Tegels met alleen uitleg | Nu meenemen, niet wachten tot maart. |

## Zo ga je verder

De nulmeting is rond: elke tegel is bekeken. Bij de volgende audit (maart 2027) geldt de gewone regel uit de README: alles wat nieuw of gewijzigd is, plus een kwart van de rest. Begin dat kwart bij de tegels met *deels* in de tabel hieronder, want daar zijn de oefenvragen nog niet nagerekend.

- Verander niets in `site/`. Herstel begint na akkoord van JT, eerst de A-punten.
- Per lab: uitleg lezen (`walk.py` of `uitleg.py`), vragen genereren (`gen.mjs`, `kern.mjs`, `kern2.mjs`, `fam.mjs`, `uni.mjs`, `ronde.mjs` of `maak.mjs`, afhankelijk van de opbouw), een steekproef met de hand narekenen, de afrondproef en de invoerproef doen (`rond.mjs`, `lees.mjs`) en het punt in de code bevestigen. Uitleg bij de scripts: [controles/audits/vakinhoud/](../../controles/audits/vakinhoud/README.md).
- Nog te doen in de browser: antwoorden echt in het invoerveld typen (komma, punt, eenheid, bekende denkfouten) en kijken welke hulp er komt. Dat is regel V7 en V8; die zijn in deze nulmeting niet beoordeeld, net als V12 tot en met V14.
- De labs van één groot bestand komen uit één bron: `bronnen/stoffenlab/`. Bekijk de bron één keer.
- Nieuwe punten komen in een nieuw rapport en als vinkje in het issue van het vak (#2269, #2270).

## Voortgang per onderdeel

Diepte: **volledig** = uitleg gelezen (of het lab heeft geen aparte uitleg), opgaven gegenereerd en een steekproef nagerekend, en de nakijkfunctie gelezen of geprobeerd. **deels** = zie de opmerking; meestal is alleen de uitleg gelezen. **bekeken** = geopend, maar er valt niets te toetsen of het mag niet in het rapport.

| Vak | Onderdeel | Pad | Stand | A/B/C | Opmerking |
|---|---|---|---|---|---|
| natuurkunde | Stroomnet en transformator | `natuurkunde/elektriciteitsnetlab/` | deels | 0/1/0 | vraaggenerator gelezen (transformator, transport, driefasen, faseverschil, arbeidsfactor): formules kloppen; uitleg en simulatie niet doorgelopen |
| natuurkunde | Het warme huis | `natuurkunde/warm-huis/index.html` | volledig | 0/0/0 | spel; rekenregels gelezen (U-waarden, gasprijs en besparingen, bron Milieu Centraal 2026), geen punten |
| natuurkunde | Warmte | `natuurkunde/warmtelab/index.html` | volledig | 2/0/0 | 13 uitlegstappen gelezen; 2250 vragen gegenereerd (496 keuzevragen, 47 soorten getalstappen), 12 sommen met Binas-waarden nagerekend; afrondproef en invoerproef |
| natuurkunde | Quantummechanica | `natuurkunde/quantummechanicalab.html` | deels | 0/1/0 | lesteksten en vragen van de onderdelen dubbelspleet, onbepaaldheid en golfpakket gelezen: inhoud klopt; tunneling, orbitalen en de simulaties niet doorgelopen |
| natuurkunde | Energiebanden en halfgeleiders | `natuurkunde/energiebanden/index.html` | volledig | 1/0/0 | 20 uitlegstappen gelezen; 18 generatoren elk 60×, 9 sommen nagerekend; band-gap germanium 0,720 eV niet naast Binas gelegd |
| natuurkunde | Spectrum van waterstof | `natuurkunde/spectrumlab/` | volledig | 0/0/1 | 16 soorten vragen (havo en vwo) gegenereerd en nagerekend (fotonenergie, Bohr-niveaus, golflengte, overgang); uitleg niet apart uitgelezen |
| natuurkunde | Geluid | `natuurkunde/geluidlab.html` | deels | 0/0/0 | 10 uitlegstappen gelezen, geen punten (343 m/s in de tabel en 340 m/s in rekenvragen staat uitgelegd); oefenvragen niet doorgelopen; docentblok noemt lesmethodes: zie #2153 |
| natuurkunde | Water | `natuurkunde/waterlab/index.html` | deels | 0/0/0 | 30 uitlegstappen gelezen, geen punten; oefenvragen niet doorgelopen; let op: PR #2006 wijzigt dit lab |
| natuurkunde | Starten met NaSk | `natuurkunde/nask-startlab/index.html` | volledig | 0/0/0 | 14 uitlegstappen gelezen; 1440 vragen (49 verschillende) gegenereerd, opties gecontroleerd; geen punten |
| natuurkunde | Veilig werken en practicummateriaal | `natuurkunde/veilig-werken/index.html` | volledig | 0/0/0 | 32 uitlegstappen gelezen; 2400 vragen (71 verschillende) gegenereerd; geen punten; veiligheidsregels nakijken door JT: #1787 |
| natuurkunde | Meetinstrumenten aflezen | `natuurkunde/meetinstrumenten/index.html` | volledig | 0/0/0 | 24 uitlegstappen gelezen; 1920 vragen (31 verschillende), geen punten; afleesvragen eisen terecht de afgelezen waarde; praktijkcheck door JT: #1792 |
| natuurkunde | Onderzoeken | `natuurkunde/onderzoeken/index.html` | volledig | 0/0/0 | 23 uitlegstappen gelezen; 2400 vragen (117 verschillende), gemiddelden exact nagekeken; geen punten; nakijken door JT: #1794 |
| natuurkunde | Dichtheid | `natuurkunde/dichtheid/index.html` | volledig | 0/0/1 | 8 uitlegstappen gelezen; 1750 vragen (41 keuzevragen, 6 soorten getalstappen) gegenereerd; invoerproef; telt ook voor de tegel bij scheikunde |
| natuurkunde | Rekenen met formules | `natuurkunde/rekenen-met-formules/` | volledig | 2/1/0 | 6 methodestappen gelezen; 3700 vragen over 62 formulefamilies en 5 niveaus gegenereerd, 16 sommen nagerekend; echte nakijkfunctie geprobeerd |
| natuurkunde | Oefenen in Binas | `natuurkunde/oefenen-in-binas/` | volledig | 0/0/0 | 450 verschillende vragen op vijf niveaus gegenereerd; tabelnummers per niveau vergeleken met de Binas-indeling die JT op 8-12 heeft doorgegeven (basis, kgt 2e editie, havo/vwo 7e editie); geen punten |
| natuurkunde | Schakelingen bouwen | `natuurkunde/schakelingenlab/schakelingenlab.html` | deels | 0/0/0 | simulatie; geen uitlegteksten met vakinhoud nagekeken; rekenmodel niet nagerekend (eigen tests in bronnen/schakelingenlab) |
| natuurkunde | Practicum elektriciteit | `natuurkunde/schakelingenlab/practicum.html` | deels | 0/0/0 | eerste 25 opdrachtteksten gelezen (serie, parallel, schakelaar, geleider/isolator): geen punten; meetopdrachten niet nagerekend |
| natuurkunde | Magnetisme | `natuurkunde/magnetismelab/` | volledig | 0/0/0 | 12 uitlegstappen gelezen; 1050 vragen (51 soorten), transformatorsommen nagerekend; nakijken met de gedeelde controle; geen punten |
| natuurkunde | Elektromotoren | `techniek/elektromotorlab/?route=nask` | volledig | 0/0/0 | 1050 vragen (12 soorten) gegenereerd; rechterhandregel, sterschakeling en stroom nagerekend; nakijken met de gedeelde controle; geen punten |
| natuurkunde | Energie en vermogen | `natuurkunde/energielab/index.html` | volledig | 2/0/1 | 12 uitlegstappen gelezen; 2250 vragen (417 keuzevragen, 73 soorten getalstappen), steekproef nagerekend (windvermogen, kWh, kosten); afrondproef en invoerproef |
| natuurkunde | Bewegingsdiagrammen | `natuurkunde/bewegingslab/` | deels | 0/0/0 | 9 uitlegstappen gelezen en rekenvoorbeelden nagerekend, geen punten; oefenvragen niet doorgelopen; let op: PR #2005 wijzigt dit lab |
| natuurkunde | Remweg en veiligheid | `natuurkunde/verkeerslab.html` | deels | 0/0/0 | 8 uitlegstappen gelezen, remweg nagerekend, geen punten; de APK-eis van 5,8 m/s² heb ik niet bij de RDW nagekeken; oefenvragen niet doorgelopen |
| natuurkunde | Kracht, beweging en energie | `natuurkunde/kracht-en-beweging/` | deels | 1/0/0 | 10 uitlegstappen gelezen, geen punten in de uitleg; invoerproef; oefenvragen niet doorgelopen; zie ook #2041 |
| natuurkunde | Krachten tekenen | `natuurkunde/krachten/krachten-tekenen.html` | deels | 0/0/0 | uitleg in de browser gelezen (19 stukken), geen punten; tekenopdrachten niet geprobeerd |
| natuurkunde | Veren en krachtmeters | `natuurkunde/krachten/veren-krachtmeters.html` | deels | 0/0/0 | 16 uitlegstappen gelezen, geen punten (g = 10 voor vmbo, 9,8 voor havo is bewust); oefenvragen niet doorgelopen |
| natuurkunde | Krachten samenstellen | `natuurkunde/krachten/krachten-samenstellen.html` | deels | 0/0/0 | uitleg in de browser gelezen, geen punten; opdrachten niet geprobeerd |
| natuurkunde | Bruggen en constructies | `natuurkunde/constructielab/` | volledig | 1/0/0 | 900 vragen (9 soorten) gegenereerd, rekensommen nagerekend; nakijken met de gedeelde controle; invoerproef; uitleg niet apart uitgelezen |
| natuurkunde | Hefbomen en katrollen | `natuurkunde/hefbomen-katrollen.html` | deels | 0/0/0 | eerste uitlegonderwerp (arm en werklijn) in de browser gelezen, geen punten; overige onderwerpen en opdrachten niet (wel eerdere natuurkundige controle in bronnen/hefbomen) |
| natuurkunde | Druk | `natuurkunde/druk.html` | deels | 0/0/0 | 4 uitlegstappen in de browser gelezen en nagerekend, geen punten; oefenopgaven niet geprobeerd |
| natuurkunde | Drijven en zinken | `natuurkunde/drijvenlab/index.html` | volledig | 2/0/0 | 10 uitlegstappen gelezen en nagerekend; 1750 vragen (436 keuzevragen, 23 soorten getalstappen), steekproef nagerekend; afrondproef en invoerproef; g = 10 (vmbo) en 9,81 (havo/vwo) is bewust per niveau |
| natuurkunde | Reflections | `natuurkunde/reflections.html` | bekeken | 0/0/0 | spel met spiegels; geen uitlegtekst met vakinhoud en geen nakijken van antwoorden, dus niets te toetsen aan V1 tot V5 |
| natuurkunde | Reflections Kleur | `natuurkunde/reflections-kleur.html` | bekeken | 0/0/0 | spel met spiegels en kleurfilters; geen uitlegtekst met vakinhoud, dus niets te toetsen aan V1 tot V5 |
| natuurkunde | Lenzen | `natuurkunde/lenzenlab/index.html` | volledig | 1/0/0 | 15 uitlegstappen gelezen, lenzenformule en vergroting nagerekend; 2250 vragen (348 keuzevragen, 25 soorten getalstappen) |
| natuurkunde | Straling | `natuurkunde/straling/index.html` | bekeken |  | beschermd lab: alleen de vraagpagina bekeken, de animatie zit achter de code; volgens de README komt er niets over in het rapport |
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
| scheikunde | Stoffen (onderbouw) | `scheikunde/stoffenlab.html?niveau=onder` | deels | 0/0/0 | eerste 9 uitlegonderwerpen in de browser gelezen, geen punten; het lab heeft veel meer uitleg en opgaven (bron: bronnen/stoffenlab), die zijn niet doorgelopen |
| scheikunde | Dichtheid | `natuurkunde/dichtheid/index.html` | volledig | 0/0/1 | 8 uitlegstappen gelezen; 1750 vragen (41 keuzevragen, 6 soorten getalstappen) gegenereerd; invoerproef; telt ook voor de tegel bij scheikunde |
| scheikunde | Stoffen | `scheikunde/stoffenlab.html?onderdeel=zm` | deels | 0/0/0 | eerste 8 uitlegonderwerpen in de browser gelezen, geen punten; rest niet doorgelopen |
| scheikunde | Scheidingsmethoden | `scheikunde/scheidingslab.html` | deels | 0/0/0 | eerste 8 uitlegonderwerpen in de browser gelezen (kookpunten nagelopen), geen punten; opgaven niet |
| scheikunde | Analysetechnieken | `scheikunde/analyse/` | volledig | 0/0/0 | 14 uitlegstappen gelezen en nagerekend; terugtitratie uit de generator nagerekend; geen punten |
| scheikunde | Materialen | `scheikunde/materialen/` | deels | 0/0/0 | 9 uitlegstappen gelezen, geen punten; oefenopgaven niet nagerekend |
| scheikunde | Atomen en ionen | `scheikunde/deeltjeslab.html` | deels | 0/0/0 | eerste 8 uitlegonderwerpen in de browser gelezen, geen punten; gebruikt het gedeelde atoombeeld (zie Wat vaker voorkomt); opgaven niet |
| scheikunde | Periodiek systeem: ontstaan en grenzen | `scheikunde/periodiek-systeem/index.html` | deels | 1/0/1 | 41 uitlegstappen gelezen en jaartallen, namen en getallen uit het hoofd nagelopen; oefenvragen niet doorgelopen; nuclidengegevens: zie #1832 |
| scheikunde | Bindingen en roosters | `scheikunde/bindingen/` | volledig | 1/0/0 | 29 uitlegstappen gelezen; 15 generatoren 150×, dichtheid uit de eenheidscel, formele ladingen en valentie-elektronen nagerekend; geen punten (nakijken: vaste marge 2%, zie Wat vaker voorkomt) |
| scheikunde | Formules en namen | `scheikunde/formulelab.html` | deels | 0/0/0 | uitleg (naamgeving zouten en moleculaire stoffen, ionenlijst) in de browser gelezen, geen punten; opgaven niet geprobeerd |
| scheikunde | Reactievergelijkingen | `scheikunde/reactielab.html` | deels | 0/0/0 | uitleg (kloppend maken) in de browser gelezen, geen punten; alle 106 reactievergelijkingen uit de gedeelde bank kloppen en hebben kleinste coëfficiënten |
| scheikunde | Reactiesnelheid | `scheikunde/reactiesnelheid/` | volledig | 1/0/0 | uitleg gelezen; vmbo-deel heeft geen rekenopgaven; vwo-generatoren 200× gedraaid |
| scheikunde | Chemisch evenwicht | `scheikunde/evenwicht/` | volledig | 2/0/1 | 17 uitlegstappen gelezen, 13 generatoren 300× gedraaid en steekproef nagerekend |
| scheikunde | Energie bij reacties | `scheikunde/energie/` | volledig | 1/1/2 | 16 reacties en alle generatoren nagerekend; vormings- en verbrandingswarmten naast Binas 7e tabel 56 en 57 gelegd |
| scheikunde | Verbranden en blussen | `scheikunde/verbranding/` | deels | 0/0/0 | 11 uitlegstappen gelezen (luchtsamenstelling en verbrandingsverschijnselen zijn sinds #1999 goed); oefenvragen niet doorgelopen |
| scheikunde | Ontleden en aantonen | `scheikunde/ontleden/` | volledig | 0/1/0 | 12 uitlegstappen gelezen; 2000 vragen gegenereerd (194 verschillende), opties en antwoordindex gecontroleerd, steekproef van 25 gelezen |
| scheikunde | Broeikaseffect | `scheikunde/broeikaseffect/` | volledig | 0/0/1 | 15 uitlegstappen gelezen, rekenvoorbeeld nagerekend; 1750 vragen gegenereerd (74 verschillende), steekproef gelezen en massaverhoudingen nagerekend |
| scheikunde | Meten en eenheden | `scheikunde/meetlab.html` | deels | 0/0/0 | eerste 6 uitlegonderwerpen in de browser gelezen, geen punten; opgaven niet |
| scheikunde | Massa en massapercentage | `scheikunde/massalab.html` | deels | 0/0/0 | uitleg (massapercentage, massaverhouding, overmaat) in de browser gelezen, geen punten; de rekenkern is dezelfde als in Chemisch rekenen (4000 opgaven nagerekend) |
| scheikunde | Industriële chemie | `scheikunde/industriele-chemie/` | volledig | 0/1/0 | uitleg gelezen, 6 generatoren 200× gedraaid, steekproef nagerekend |
| scheikunde | Chemisch rekenen | `scheikunde/chemisch-rekenlab/` | volledig | 1/0/1 | 16 uitlegstappen nagerekend; 12 vwo-generatoren 300× en 4000 vmbo-opgaven onafhankelijk nagerekend (0 afwijkend); nakijken accepteert juiste afronding |
| scheikunde | Zouten | `scheikunde/zouten/` | volledig | 0/0/0 | 18 uitlegstappen (vmbo en vwo) gelezen, molaire massa hydraat nagerekend; 2000 vmbo-vragen (1170 verschillende) en 4 vwo-generatoren gedraaid, steekproef gelezen; geen punten |
| scheikunde | Metalen | `scheikunde/metalen/` | volledig | 0/0/0 | 11 uitlegstappen gelezen; 2000 vragen (178 verschillende), karaatsommen nagerekend; zie discussiepunt koper bij Redoxreacties: dit lab noemt koper onedel |
| scheikunde | Zeep en schoonmaken | `scheikunde/schoonmaak/` | volledig | 0/0/0 | 17 uitlegstappen gelezen; 1750 vragen (112 verschillende) gegenereerd, steekproef gelezen; geen punten |
| scheikunde | Zuren en basen | `scheikunde/zuren-basen/` | volledig | 1/1/1 | 37 uitlegstappen (vmbo en vwo) gelezen; 13 vwo-generatoren 300× en vmbo-vragen 150× per niveau gedraaid, steekproef nagerekend; pH-marge ±0,02 dekt exact én benaderd |
| scheikunde | Aardolie en kunststoffen | `scheikunde/koolstof/` | volledig | 0/0/1 | 10 uitlegstappen gelezen; 1750 vragen (317 verschillende) gegenereerd, kraakvergelijkingen en omrekeningen nagerekend |
| scheikunde | Organische naamgeving | `scheikunde/naamgeving/` | volledig | 0/0/0 | 20 uitlegstappen gelezen; 700 gegenereerde moleculen: namen steekproefsgewijs gecontroleerd, hoofdletter/spatie/komma-varianten allemaal goed gerekend; 1 discussiepunt |
| scheikunde | Organische reacties | `scheikunde/organische-reacties/` | volledig | 0/0/0 | 9 uitlegstappen gelezen; 7 generatoren 3000× gedraaid, naamgeving van begin- en eindstoffen gecontroleerd op laagste plaatsnummers; geen punten |
| scheikunde | Reactiemechanismen | `scheikunde/reactiemechanismen/` | deels | 0/0/0 | 11 uitlegstappen gelezen, geen punten (carbokation in plaats van bromoniumion volgt de syllabus); oefenvormen niet doorgelopen |
| scheikunde | Polymeren | `scheikunde/polymeren/` | deels | 0/0/0 | 12 uitlegstappen gelezen, geen punten; 7 generatoren draaien zonder fouten, inhoud van de opgaven niet gelezen |
| scheikunde | Chemie van het leven | `scheikunde/biochemie/` | deels | 0/0/0 | 11 uitlegstappen gelezen, geen punten; 7 generatoren draaien zonder fouten, inhoud van de opgaven niet gelezen |
| scheikunde | Titreren | `scheikunde/titreerlab.html` | deels | 0/0/0 | uitleg in de browser gelezen op `23c4bb65`; het punt eindpunt/equivalentiepunt is daarna opgelost met PR #2000 (#1974) en is hier niet geteld; opgaven niet |
| scheikunde | Buffers | `scheikunde/buffers/` | deels | 0/0/0 | 21 uitlegstappen (buffer, titreren, bloed) gelezen en nagerekend; Kz- en pKz-waarden kloppen met Binas 7e tabel 49; oefenopgaven en examenopgaven niet nagerekend (wel eigen modeltests in bronnen/buffers) |
| scheikunde | Amfolyten | `scheikunde/amfolyten/` | deels | 0/0/0 | uitlegteksten gelezen (iso-elektrisch punt glycine 5,97 klopt); pKz-waarden en opgaven niet nagerekend |
| scheikunde | Elektrochemie | `scheikunde/elektrochemielab/` | deels | 0/1/0 | 14 uitlegstappen gelezen; oefenopgaven (Faraday, PEM-casus) niet nagerekend |
| scheikunde | Redoxreacties | `scheikunde/redox/` | volledig | 0/1/0 | uitleg gelezen, 4 generatoren 300× gedraaid; alle 27 V₀-waarden naast Binas 7e tabel 48 gelegd: ze kloppen |
| scheikunde | Enzymen | `scheikunde/enzymen/` | deels | 0/0/0 | 22 uitlegstappen gelezen, geen punten; oefenvragen niet doorgelopen |
