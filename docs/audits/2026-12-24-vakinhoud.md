# Audit Vakinhoud, uitleg en nakijken, 24-12-2026 (nulmeting natuurkunde en scheikunde)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 24 december 2026
- **Commit van main:** `b4376147`
- **Bekeken:** zie de voortgangstabel onderaan. Deze nulmeting is per onderdeel uitgevoerd; de tabel laat zien wat klaar is.
- **Niet bekeken of niet te testen:** zie *Wat niet bekeken is*.

> **Status: in uitvoering.** Een volgende chat gaat verder bij de eerste regel met *nog niet* in de voortgangstabel. Werkwijze en hulpscripts staan onder *Zo ga je verder*.

## Uitkomst in het kort

_Wordt ingevuld als de ronde af is._

## Punten

### Energie bij reacties (scheikunde, `scheikunde/energie/`)
- **A, regel V1** (klein): uitlegstap *Rendement* zegt "Bij een energieomzetting gaat altijd energie verloren". Energie gaat niet verloren (wet van behoud); een deel komt vrij in een vorm die je niet gebruikt, meestal warmte. → Herschrijf naar "wordt nooit alle energie nuttig gebruikt". _Bewijs: `app.js`, WALK-stap Rendement._
- **B, regel V4** (klein): vormings- en verbrandingswarmten komen uit de NBS-tabellen, niet uit Binas. Voor glucose rekent het lab met Ef = −12,74 × 10⁵ en een verbrandingswarmte van −28,03 × 10⁵ J mol⁻¹; uit mijn hoofd geeft Binas tabel 56 −28,16 × 10⁵. Het lab geeft de waarden wel altijd zelf en het docentblok meldt het verschil. → JT legt de 31 waarden één keer naast Binas 56/57 (ik heb Binas niet). _Bewijs: `model.js`, STOFFEN._
- **C, regel V5** (klein): rendementsvraag combineert willekeurig brandstof en rendement, zodat een elektriciteitscentrale op waterstof met 90% rendement kan voorkomen. → Rendementen tot 0,60 voor centrales. _Bewijs: `model.js`, genRendement, 30 keer gegenereerd._
- **C, regel V2** (klein): marge is vast 2% zonder afrondregel; alle nagerekende antwoorden op drie cijfers vallen daarbinnen, dus geen fout gevonden. Tussenstap *n* in de calorimetervraag geeft de molaire massa niet in de vraagtekst; de leerling moet die opzoeken. _Bewijs: `model.js` isGoed; `app.js` case calorimeter._

<!-- PUNTEN-EINDE -->

## Voortgang per onderdeel

Diepte: **volledig** = uitleg gelezen, opgaven nagerekend met een eigen script en het nakijken geprobeerd. **deels** = zie de opmerking. **nog niet** = niet bekeken.

| Vak | Onderdeel | Pad | Stand | A/B/C | Opmerking |
|---|---|---|---|---|---|
| natuurkunde | Stroomnet en transformator | `natuurkunde/elektriciteitsnetlab/` | nog niet | | |
| natuurkunde | Het warme huis | `natuurkunde/warm-huis/index.html` | nog niet | | |
| natuurkunde | Warmte | `natuurkunde/warmtelab/index.html` | nog niet | | |
| natuurkunde | Quantummechanica | `natuurkunde/quantummechanicalab.html` | nog niet | | |
| natuurkunde | Energiebanden en halfgeleiders | `natuurkunde/energiebanden/index.html` | nog niet | | |
| natuurkunde | Spectrum van waterstof | `natuurkunde/spectrumlab/` | nog niet | | |
| natuurkunde | Geluid | `natuurkunde/geluidlab.html` | nog niet | | |
| natuurkunde | Water | `natuurkunde/waterlab/index.html` | nog niet | | |
| natuurkunde | Starten met NaSk | `natuurkunde/nask-startlab/index.html` | nog niet | | |
| natuurkunde | Veilig werken en practicummateriaal | `natuurkunde/veilig-werken/index.html` | nog niet | | |
| natuurkunde | Meetinstrumenten aflezen | `natuurkunde/meetinstrumenten/index.html` | nog niet | | |
| natuurkunde | Onderzoeken | `natuurkunde/onderzoeken/index.html` | nog niet | | |
| natuurkunde | Dichtheid | `natuurkunde/dichtheid/index.html` | nog niet | | |
| natuurkunde | Rekenen met formules | `natuurkunde/rekenen-met-formules/` | nog niet | | |
| natuurkunde | Oefenen in Binas | `natuurkunde/oefenen-in-binas/` | nog niet | | |
| natuurkunde | Schakelingen bouwen | `natuurkunde/schakelingenlab/schakelingenlab.html` | nog niet | | |
| natuurkunde | Practicum elektriciteit | `natuurkunde/schakelingenlab/practicum.html` | nog niet | | |
| natuurkunde | Magnetisme | `natuurkunde/magnetismelab/` | nog niet | | |
| natuurkunde | Elektromotoren | `techniek/elektromotorlab/?route=nask` | nog niet | | |
| natuurkunde | Energie en vermogen | `natuurkunde/energielab/index.html` | nog niet | | |
| natuurkunde | Bewegingsdiagrammen | `natuurkunde/bewegingslab/` | nog niet | | |
| natuurkunde | Remweg en veiligheid | `natuurkunde/verkeerslab.html` | nog niet | | |
| natuurkunde | Kracht, beweging en energie | `natuurkunde/kracht-en-beweging/` | nog niet | | |
| natuurkunde | Krachten tekenen | `natuurkunde/krachten/krachten-tekenen.html` | nog niet | | |
| natuurkunde | Veren en krachtmeters | `natuurkunde/krachten/veren-krachtmeters.html` | nog niet | | |
| natuurkunde | Krachten samenstellen | `natuurkunde/krachten/krachten-samenstellen.html` | nog niet | | |
| natuurkunde | Bruggen en constructies | `natuurkunde/constructielab/` | nog niet | | |
| natuurkunde | Hefbomen en katrollen | `natuurkunde/hefbomen-katrollen.html` | nog niet | | |
| natuurkunde | Druk | `natuurkunde/druk.html` | nog niet | | |
| natuurkunde | Drijven en zinken | `natuurkunde/drijvenlab/index.html` | nog niet | | |
| natuurkunde | Reflections | `natuurkunde/reflections.html` | nog niet | | |
| natuurkunde | Reflections Kleur | `natuurkunde/reflections-kleur.html` | nog niet | | |
| natuurkunde | Lenzen | `natuurkunde/lenzenlab/index.html` | nog niet | | |
| natuurkunde | Straling | `natuurkunde/straling/index.html` | nog niet | | |
| natuurkunde | Radioactief verval | `natuurkunde/radioactief-verval/index.html` | nog niet | | |
| natuurkunde | Kernsplijting en kernfusie | `natuurkunde/kernsplijting-kernfusie/index.html` | nog niet | | |
| natuurkunde | Kern- en deeltjesprocessen | `natuurkunde/kern-deeltjesprocessen/index.html` | nog niet | | |
| natuurkunde | Gassen en druk | `natuurkunde/gaslab.html` | nog niet | | |
| natuurkunde | Materiaaleigenschappen | `natuurkunde/materialenlab.html` | nog niet | | |
| natuurkunde | Schaal van het universum | `natuurkunde/schaal-universum/index.html` | nog niet | | |
| natuurkunde | Van atoom tot heelal | `natuurkunde/van-atoom-tot-heelal/index.html` | nog niet | | |
| natuurkunde | Zon, maan en sterren | `natuurkunde/heelallab/index.html` | nog niet | | |
| natuurkunde | Gravitatie | `natuurkunde/gravitatielab/index.html` | nog niet | | |
| natuurkunde | Natuurwetten en modellen | `natuurkunde/natuurwetten-modellen/index.html` | nog niet | | |
| natuurkunde | Impuls en botsingen | `natuurkunde/impuls-botsingen/index.html` | nog niet | | |
| natuurkunde | Relativiteit | `natuurkunde/relativiteit/index.html` | nog niet | | |
| scheikunde | Stoffen (onderbouw) | `scheikunde/stoffenlab.html?niveau=onder` | nog niet | | |
| scheikunde | Dichtheid | `natuurkunde/dichtheid/index.html` | nog niet | | |
| scheikunde | Stoffen | `scheikunde/stoffenlab.html?onderdeel=zm` | nog niet | | |
| scheikunde | Scheidingsmethoden | `scheikunde/scheidingslab.html` | nog niet | | |
| scheikunde | Analysetechnieken | `scheikunde/analyse/` | nog niet | | |
| scheikunde | Materialen | `scheikunde/materialen/` | nog niet | | |
| scheikunde | Atomen en ionen | `scheikunde/deeltjeslab.html` | nog niet | | |
| scheikunde | Periodiek systeem: ontstaan en grenzen | `scheikunde/periodiek-systeem/index.html` | nog niet | | |
| scheikunde | Bindingen en roosters | `scheikunde/bindingen/` | nog niet | | |
| scheikunde | Formules en namen | `scheikunde/formulelab.html` | nog niet | | |
| scheikunde | Reactievergelijkingen | `scheikunde/reactielab.html` | nog niet | | |
| scheikunde | Reactiesnelheid | `scheikunde/reactiesnelheid/` | nog niet | | |
| scheikunde | Chemisch evenwicht | `scheikunde/evenwicht/` | nog niet | | |
| scheikunde | Energie bij reacties | `scheikunde/energie/` | volledig | 1/1/2 | 16 reacties en alle generatoren nagerekend; Binas 56/57 niet naast gelegd |
| scheikunde | Verbranden en blussen | `scheikunde/verbranding/` | nog niet | | |
| scheikunde | Ontleden en aantonen | `scheikunde/ontleden/` | nog niet | | |
| scheikunde | Broeikaseffect | `scheikunde/broeikaseffect/` | nog niet | | |
| scheikunde | Meten en eenheden | `scheikunde/meetlab.html` | nog niet | | |
| scheikunde | Massa en massapercentage | `scheikunde/massalab.html` | nog niet | | |
| scheikunde | Industriële chemie | `scheikunde/industriele-chemie/` | nog niet | | |
| scheikunde | Chemisch rekenen | `scheikunde/chemisch-rekenlab/` | nog niet | | |
| scheikunde | Zouten | `scheikunde/zouten/` | nog niet | | |
| scheikunde | Metalen | `scheikunde/metalen/` | nog niet | | |
| scheikunde | Zeep en schoonmaken | `scheikunde/schoonmaak/` | nog niet | | |
| scheikunde | Zuren en basen | `scheikunde/zuren-basen/` | nog niet | | |
| scheikunde | Aardolie en kunststoffen | `scheikunde/koolstof/` | nog niet | | |
| scheikunde | Organische naamgeving | `scheikunde/naamgeving/` | nog niet | | |
| scheikunde | Organische reacties | `scheikunde/organische-reacties/` | nog niet | | |
| scheikunde | Reactiemechanismen | `scheikunde/reactiemechanismen/` | nog niet | | |
| scheikunde | Polymeren | `scheikunde/polymeren/` | nog niet | | |
| scheikunde | Chemie van het leven | `scheikunde/biochemie/` | nog niet | | |
| scheikunde | Titreren | `scheikunde/titreerlab.html` | nog niet | | |
| scheikunde | Buffers | `scheikunde/buffers/` | nog niet | | |
| scheikunde | Amfolyten | `scheikunde/amfolyten/` | nog niet | | |
| scheikunde | Elektrochemie | `scheikunde/elektrochemielab/` | nog niet | | |
| scheikunde | Redoxreacties | `scheikunde/redox/` | nog niet | | |
| scheikunde | Enzymen | `scheikunde/enzymen/` | nog niet | | |
