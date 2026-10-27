# Reken & Bouw 6A-5C — visueel winkelontwerp

26 oktober 2026 · Eindcontrole 27 oktober 2026 · **Voorstel klaar; implementatie niet vrijgegeven.**
Branch: `ontwerp/reken-bouw-6a-5c-winkel`. Alleen overdrachtsdocumenten.
Geen applicatie-, afbeelding-, opslag-, workflow- of hostingwijzigingen.

## 1. Onderzoek en actuele basis

Gelezen: volledige `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`,
6A-5A-overdracht, 6A-5B-ontwerp/verificatie, 5B-leerlingroute,
5G-2-opslag/bonusoverdracht, `REKENHUIS-VISUELE-STANDAARD.md`,
4D-tuinoverdracht en de visuele LEESMIJ/referentieregisters.
Onderzocht: Rekenhuis app, HTML/CSS, catalogus, koopfunctie, transacties,
renderer/thumbnails, visuele profielen en inventaris-/plaatsingsbediening.
De goedgekeurde conceptfoto en tuinwinkelreferentie zijn visueel bekeken.

Lokale inhoudelijke basis: `dad972f0ff7ecc2e2a24bccf691dac661e4a3c06`.
GitHub-vergelijking met actuele main meldt 33 latere commits, met uitsluitend
Buffers-bestanden als netto verschil. Rekenhuis en deze projectafspraken zijn
daarmee actueel voor deze analyse. De ontwerpbranch is via GitHub rechtstreeks
vanaf main `b13870e8aaf70ce49d56935455955116973d41ac` gemaakt; bij de eindcontrole gelijk aan main. Lokale fetch faalde door proxyverbinding; GitHub-connector
is gebruikt voor branch, actuele PR-informatie en oplevering.

**PR #238:** open, draft, head `8385594ec77fc56c66dfb86a08f4d049cf402ba8`;
GitHub meldt `mergeable: false`. Geen discussiecommentaren aangetroffen.
De diff bevat navigatie, wachten op transacties, vertrek-/opslagwaarschuwingen,
terugkeerherstel, een eigen winkeltitel en uitgebreide browserproeven.
Niet als gemergd of volledig getest behandelen. #235 is via #243 teruggedraaid
(commit `9e93c7a`): de huidige main heeft nog het winkelzijpaneel; de zelfstandige
`#winkel`-weergave en gedeelde spelnavigatie zijn dus een afhankelijkheid,
geen reeds beschikbare productiefunctionaliteit. #238 eerst bijwerken tegen
de terugdraai, regressies afronden en inhoudelijk vrijgeven. Geen code uit die
branch kopiëren of oude #235-code terugzetten in deze ontwerp-PR.

Parallel gecontroleerd: #246 integreert vijf procentvaardigheden in Rekenlab;
behoud engine, beloningscontract en diens eigen acceptatie. #247 wijzigt sitebrede
niveau-/kwaliteitsstatus: bestaande status niet zelf vervangen. #241 betreft
sitebrede planning/navigatie; geen tweede algemene navigatie ontwerpen.
#237/#244 (Weerlab), #240 (Enzymen) hebben geen directe winkeloverlap.
Dit is een momentopname; vóór implementatie opnieuw open PR's, main en
bestandsdiffs controleren. Geen andere branch aangepast of gemergd.

## 2. Ontwerpbesluit: een warme winkelruimte

De winkel krijgt een eigen hoofdweergave binnen dezelfde Rekenhuis-controller,
voorkeur `wiskunde/rekenhuis/index.html#winkel` volgens 6A-5B. Geen tweede spel,
iframe, account of aparte save. De leerling ziet een verzorgd assortiment op
lichte houten presentatietafels, met grote herkenbare voorwerpen, warme
lichtval en amberkleurige selectieaccenten. De kamerbouwer staat niet naast
het assortiment: huisinrichting volgt na een expliciete keuze.

De rijkdom zit in materiaal, voorwerp en schaduw. Tekst en bediening staan op
rustige lichte vlakken. Geen donkere website, fotobehang, nieuwe winkelmascotte,
bewegende etalage, willekeurige aanbiedingen of fictieve voorraad.
Hardcore Gaming houdt zijn herkenbare antraciet/rode productkleuren binnen de
warme winkelomgeving; Neon & Cyber wordt niet ermee samengevoegd.

## 3. Informatiestructuur en schermschetsen

### A. Desktop — 1280 px; inhoud maximaal 1360 px

```text
┌────────────────────────────────────────────────────────────────────┐
│ Reken & Bouw  /  Winkel           Jouw munten: 25   Hoe werkt het?  │
│ Start        Rekenen        Huis        [Winkel]        Album       │
├────────────────────────────────────────────────────────────────────┤
│ WINKEL                                                             │
│ Kies iets voor jouw plek. Kopen zet het in je eigen inventaris.      │
│ Je winkelt voor: Binnen  [Wissel naar tuin]     [Naar inventaris]     │
├────────────────┬───────────────────────────────────────────────────┤
│ Categorie      │ Collectie [Alle collecties ▾]  20 artikelen         │
│ [Alle]         │ ┌───────────────┐ ┌───────────────┐ ┌─────────────┐ │
│ Zitten         │ │ bestaand beeld│ │ bestaand beeld│ │bestaand beeld│ │
│ Bureaus/tafels  │ │ Plant         │ │ Houten bed    │ │ Boekenkast  │ │
│ Opbergen       │ │ 4 munten      │ │ 15 munten     │ │ 9 munten    │ │
│ Slapen         │ │ Beschikbaar   │ │ Beschikbaar   │ │ Beschikbaar │ │
│ Planten        │ │ In bezit: 1   │ │ In bezit: 0   │ │ In bezit: 0 │ │
│ Verlichting    │ │ [Koop · 4]    │ │ [Koop · 15]   │ │ [Koop · 9]  │ │
│ Aankleding     │ └───────────────┘ └───────────────┘ └─────────────┘ │
│ Gamingapparat. │       [Meer voorwerpen]                            │
├────────────────┴───────────────────────────────────────────────────┤
│ Boosters: ×2 · 12 munten / ×3 · 24 munten [Bestaande bediening]      │
│ Bouwmogelijkheden → huis/landgoedpaneel; geen directe productkoop    │
└────────────────────────────────────────────────────────────────────┘
```

Schets toont voorbeeldinhoud; alle labels komen uit de bestaande configuratie.
Drie kaarten naast een categoriekolom van circa 200 px, tussenruimte 16–24 px,
kaarten minimaal circa 220 px breed. Bij 1920 px maximaal vier kaarten.
Geen eindeloos automatisch laden: behoud de bestaande stap van 24 artikelen.
Categorieën zijn filters, geen nieuwe artikelgroepen in de data.

Binnen: alle bestaande indoor-categorieën en beide actieve collecties.
Buiten: Tuin & buiten, Buitenspelen en Water in de tuin; collectie Tuin & buiten.
De lijst volgt `categories`, `catalogCollections` en `locations`; geen artikelen
verdwijnen door een handmatig verkorte categorielijst. Bij contextwisseling
filters expliciet terugzetten zoals de huidige controller doet. Een warm
amberkleurig streepje markeert de gekozen categorie, samen met tekst/markering.
Niet-bestaande collecties niet als verkoopbaar assortiment presenteren.

### B. Mobiel — 390 px, ook controleren op 320 px

```text
┌─────────────────────────────────┐
│ Winkel           [Hoe werkt het?]│
│ Jouw munten: 25                  │
│ Voor: Binnen  [Wissel naar tuin] │
│ [Naar mijn inventaris]           │
│ Categorie [Alle categorieën ▾]   │
│ Collectie [Alle collecties ▾]    │
│ ┌─────────────┐ ┌─────────────┐  │
│ │productbeeld │ │productbeeld │  │
│ │Plant        │ │Houten bed   │  │
│ │4 munten     │ │15 munten    │  │
│ │Beschikbaar  │ │Beschikbaar  │  │
│ │In bezit: 1  │ │In bezit: 0  │  │
│ │[Koop · 4]   │ │[Koop · 15]  │  │
│ └─────────────┘ └─────────────┘  │
│ [Meer voorwerpen]               │
│ Boosters / Naar bouwmogelijkh.  │
├─────────────────────────────────┤
│Start Rekenen Huis Winkel Album  │
└─────────────────────────────────┘
```

Vanaf 360 px twee kaarten als prijs, naam en knop zonder afbreuk passen;
320–359 px één brede kaart. Geen kleiner lettertype om twee kolommen af te
dwingen. Lange namen mogen doorlopen; kaarten hebben een uitgelijnde knoprij.
Bij 760–1023 px twee of drie kaarten met filters bovenaan. Vanaf 1024 px
categoriekolom. Normaal verticaal scrollen, geen horizontale carrousel.
Muntenteller blijft bovenaan in een compacte sticky balk, onder de bestaande
header; samen mogen deze het scherm niet domineren. Geen tweede vaste koopbalk.
Onderste navigatie gebruikt de 6A-5B-balk en safe-area-ruimte. Bij tekstzoom
mag de kop meescrollen als sticky inhoud te veel zicht wegneemt.

### C. Product bekijken en aankoop

Tik op het beeld opent een detailblok in de leesvolgorde onder de kaartgroep,
met hetzelfde bestaande beeld, naam, prijs, collectie en logische tegelmaat.
Op mobiel staat dit direct na de gekozen kaart. Geen nieuwe afbeeldingen nodig.
Koopknop op kaart en detail gebruikt exact dezelfde koophandler.

```text
VOOR AANKOOP                 NA BEVESTIGDE AANKOOP
Plant · 4 munten              ✓ Plant gekocht voor 4 munten.
In bezit: 1                   Je hebt nu 21 munten.
[Koop Plant · 4 munten]       Je plant staat in je eigen inventaris.
                             [Naar mijn inventaris] [Verder winkelen]
```

Voorkeur: één expliciete koopklik met productnaam en prijs; bevestiging staat
**na** de transactie in de pagina. Geen extra bevestigingsdialoog, winkelwagen,
terugkoop of terugbetaling toevoegen. Tijdens verwerking: ‘Aankoop verwerken…’,
busy-status en bestaande transactieblokkering, zodat dubbeltikken geen twee
transacties start. Na afloop mag bewust nog een exemplaar worden gekocht.
Bij fout nooit alvast saldo, bezit of succes aanpassen.

## 4. Productstatus en inventarisovergang

| Feit | Tekst en vorm | Bediening |
| --- | --- | --- |
| Koopbaar, genoeg munten | ‘Beschikbaar’ + normale prijs | ‘Koop [naam] · [prijs] munten’ |
| Al één of meer gekocht | ‘✓ In bezit: n’ op zachte groene chip | Koop blijft mogelijk; bij n > 0 eventueel ‘Koop er nog één’ met naam/prijs |
| Saldo te laag | ‘! Je mist nog n munten’ + prijs | Koop uitgeschakeld; uitleg blijft leesbaar; link naar Rekenen |
| Niet beschikbaar gebied | ‘Nog niet beschikbaar’ met tekst | Geen koopactie; geen verzonnen prijs of voortgangseis |
| Bezig | ‘Aankoop verwerken…’ | Bestaande blokkering; één transactie |
| Onbevestigde opslag | ‘! Opslaan is niet bevestigd’ | Geen ‘veilig gekocht’; hersteladvies en export bereikbaar |

Bezit en betaalbaarheid zijn onafhankelijk: ‘In bezit: 2’ kan tegelijk met
‘Je mist nog 3 munten’ staan. Geen schaarste, voorraadlimiet of eigendomsslot
introduceren. Meubels tellen eigen instanties in `state.inventory`; geleende
voorbeeldmeubels tellen niet mee. Boostervoorraad komt uit `boosters.stock`,
geen meubeltelling. ‘Beschikbaar’ betekent koopbaar, niet passend op de huidige
vloer. Plaatsingscontrole blijft bij inrichten.

Na koop blijft de leerling in de winkel. ‘Naar mijn inventaris’ opent de eigen
inventaris in passende binnen-/buitencontext en kan de nieuw gekochte instantie
markeren met zijn bestaande instance-ID. Dit markeren is vluchtige UI-toestand,
geen saveveld. In voorbeeldkamer expliciet: ‘Dit zijn geleende meubels. Je aankoop
staat in je eigen inventaris.’ Overgang naar eigen huis gebeurt alleen op klik.
Geen automatische plaatsing, automatische kamerkeuze, camerareset of saldoactie
bij een routewissel. Daarna: kies instantie → kies vrije plek → bestaande
plaatsingscontrole → opslaan. Bij een volle kamer blijft het artikel opgeborgen.

Bouwkamers (800/1500), verdieping (2000), kavel (1500) en zes sportprojecten
blijven via hun bestaande panelen bereikbaar. Projectkaart noemt totaal en
faseprijzen uit de configuratie, met ‘Plan in mijn landgoed’; nooit ‘Koop’ voor
het totaal. Eerste fase wordt pas betaald bij geldige plaatsing; vervolgfases
blijven eigen acties. Boosters behouden aankoop én afzonderlijke activatie.

## 5. Kleur- en componentrichtlijnen

| Onderdeel | Richtlijn |
| --- | --- |
| Basis | Bestaande `--ol-bg`, `--ol-ink`, `--ol-line`, `--vak` gebruiken; niet overschrijven |
| Warme winkelvlakken | Voorstel lokale tokens: crème `#fff8eb`, houtlicht `#edbd70`, houtdonker `#74411e` |
| Amber accent | `#d99a24` voor selectierand, muntaccent en ornament; donkere tekst, geen witte kleine tekst hierop |
| Amber actievlak | Voorstel `#8a5a00` met witte tekst, contrast circa 6:1; alleen na akkoord als lokale winkelvariant |
| Feedback | Bestaand goed `#17703f`, fout `#b3261e`, hint `#8a5a00`; altijd symbool en tekst |
| Focus | Bestaande donkere ink, 3 px outline en 3 px offset; nooit alleen schaduw |
| Kaarten | Licht vlak, 12–16 px radius, fijne rand; zachte schaduw 0 6px 18px met circa 10% warme donkere tint |
| Productbeeld | Rustige crème presentatie, geen extra objecten; contain, natuurlijke verhouding, volledige schaduw zichtbaar |
| Typografie | Atkinson Hyperlegible lokaal; tekst 17 px/1,5; prijs 20–24 px vet; kop 28–36 px; uitleg maximaal 68ch |
| Maten | 8 px ritme, kaarten 16 px padding; knoppen minstens 44 px hoog, bij voorkeur 48; minimaal 8 px tussen acties |

Amber is een voorstel binnen de gevraagde spelstijl; geen wijziging van de
sitebrede vakkleur. Tot akkoord blijft de bestaande gevulde vakkleur de standaard
actie. Geen knoppen als rasteruitsnede: HTML-tekst blijft schaalbaar en scherp.
Geen decoratieve animatie of muntenteller die aftelt; werkelijke saldo direct
weergeven. Reduced-motion blijft leidend voor bestaande lichtanimatie.

## 6. Beeldonderzoek: hergebruik en ontbrekende afwerking

![Bestaande goedgekeurde stijlreferentie](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg)

Dit is bestaand referentiemateriaal, geen nieuwe schermschets of productiebeeld.
Prijzen in referentiebeelden zijn niet leidend: bijvoorbeeld Bloemenperk kost
in de actuele code 20, Tuinbank 60, Parasol 150 en Vijver 450 munten.

| Bestaande bron | Bruikbaarheid | Begrenzing / ontbrekend |
| --- | --- | --- |
| `assets/cozy-*.svg`, `gaming-*.svg` | Alle 20 binnenartikelen, elk vier bestaande beelden; onmiddellijk herkenbare kaartinhoud | Minder materiaalrijk dan concept; geen claim dat huidige SVG's de semi-realistische eindkwaliteit halen |
| `assets/outdoor/*.svg` | Alle 16 tuinartikelen plus bestaande projectfasen; functionele volledige dekking | Kwaliteit/consistentie ten opzichte van rijke tuinproef wisselt |
| `assets/tree-quality/`, `garden-quality/` | Acht rijkere tuinobjecten via `garden-4d`: boom, struik, bloemenperk, bank, parasol, ligstoel, vijver, hek | Nu aparte proef; niet stil in gewone winkel activeren. Eerste richting circa 1,3 MB voor acht beelden; lazy laden evalueren |
| `assets/visual-quality/` | 18 bestaande vieraanzichten-proeven, warmere materialen | Optionele proef, geen algemene vrijgave; niet mengen zonder kwaliteitsbeoordeling |
| `visual-resolver.mjs`, `renderer.mjs: thumbnail` | Eén bestaande bronkeuze voor kaart, inventaris en wereld; bewaart anker/schaduwmarge | Geen CSS-vervorming of nieuwe parallelle beeldmapping maken |
| Conceptfoto en `referenties-4c/foto-2.jpg` (ook 3/8) | Materiaal, contactschaduw, productpresentatie | Referenties; geen hele winkelafbeelding als interface, geen afgebeelde prijzen overnemen |
| Hardcore Gaming-ZIP / bronregister | Richting voor materiaal en apparatuur | 38 PNG's hebben meegeknipte achtergrond, geen transparantie/vieraanzichten/ankers; geen directe spelassets |
| Bestaande startillustratie `site/rekenen/start/huis.svg` | Verbindt start en bouwen | Geen productkaart of nieuwe winkelachtergrond van maken |

Bestandscontrole: 36 catalogusartikelen × 4 standaardaanzichten bestaan lokaal;
geen ontbrekend pad in deze 144 beelden. Alle artikelen blijven dus toonbaar.
Ontbrekend voor de beoogde eindkwaliteit: uniforme rijke afwerking van de overige
artikelen (waaronder gaming en acht buitenartikelen buiten 4D), coherente
presentatie van bouw/boosterinformatie en definitieve winkelcomponenten.
Winkelachtergrond, nieuwe pictogrammen en nieuwe productrenders zijn niet
noodzakelijk voor de eerste implementatie met bestaande beelden. Gebruik tekst,
bestaande assets en CSS-vlakken; hier zijn geen nieuwe afbeeldingen gemaakt,
uitgesneden of gegenereerd. Nieuwe illustraties vragen een afzonderlijke opdracht.
Referentielicenties/herkomst zijn niet uitgebreid; niets extern hergebruikt.

## 7. Betrokken bestanden bij latere implementatie

| Bestand/groep | Verwachte wijziging na akkoord |
| --- | --- |
| `site/wiskunde/rekenhuis/index.html` | Zelfstandige winkelstructuur, status en filters; bestaande huis-/opslagbediening behouden |
| `style.css` | Alleen lokale winkelcomponenten, warm palet, responsive indeling, focus en safe-area |
| `app.mjs` | Presentatie van catalogus/status; bestaande kooptransactie aanroepen; expliciete inventarisovergang |
| `browser/app.js` | Uitsluitend via bestaande browserbouw opnieuw genereren |
| `renderer.mjs`, `visual-resolver.mjs` | Bij voorkeur ongewijzigd hergebruiken; alleen afgebakende thumbnail-aanpassing indien aantoonbaar nodig |
| `site/rekenen/navigatie.*` | Eigendom van #238-traject; deze fase consumeert contract, geen eigen implementatie |
| `bronnen/rekenhuis/tests/` | Bestaande regressies plus gerichte winkel-/toegankelijkheidsproeven |
| `config.mjs`, `estate-config.mjs`, `shop.mjs`, `storage*`, `transactions.mjs`, `world.mjs`, `house.mjs`, `estate.mjs`, bonus/rewardmodules | Behoudsgrens; geen regel-, catalogus- of opslagwijzigingen |

Deze PR voegt alleen dit document en `behoud-baseline.json` toe. De JSON is een
controleerbare momentopname van alle 36 artikelen, twee boosters, bouwprijzen,
kavelregels en zes projecten met faseprijzen en visuele metadata. Geen nieuwe
runtimeconfiguratie: nooit in de app importeren of in plaats van de catalogus gebruiken.

## 8. Behoudmatrix en risicoanalyse

| Te behouden | Contract / risico | Borging |
| --- | --- | --- |
| Assortiment/prijzen | Verborgen producten of prijzen uit concept overnemen | Configuratiegestuurde filters; volledige baselinevergelijking |
| Meervoudig eigendom | ‘Gekocht’ als eenmalige aankoop interpreteren | Aantal naast beschikbaarheid; herhaald kopen blijft geldig |
| Koopregels | Dubbelklik, late saldoverandering, inventorylimiet 1000 | Bestaande `buy` binnen `transact/updateGame`; geen eigen validatie-economie |
| Inventaris | Aankoop in geleende kamer plaatsen | Eigen instanties/voorbeeldinventaris gescheiden; expliciete overstap |
| Plaatsing | Formaat, rotaties, lagen of botsingen door beelden aanpassen | Logische maten/ankers behouden; bestaande place/fits gebruiken |
| Bouw/projecten | Volledig project meteen afrekenen | Bestaande plan-/plaats-/fase-acties; totaal is informatie |
| Boosters en setbonus | Koop automatisch activeren of nieuwe bonus claimen | Stock/activate en progression blijven gescheiden en ongewijzigd |
| Opslag | UI-succes vóór veilige bevestiging | Schema 6, `rekenhuis_v1`, Web Lock, expected/readback en storage fence behouden |
| Opslag niet beschikbaar | Huidige controller kan wijzigingen alleen in geheugen uitvoeren | ‘Alleen in dit venster’ expliciet, export bereikbaar; niet als veilig opgeslagen presenteren; geen nieuwe herstelregels |
| Oude save/import | Verlies van latere aankopen of beloningsbonnen | Migraties, mergegeschiedenis en export/import regressies behouden |
| Route/navigatie | #238 is nog niet geïntegreerd | Implementatie blokkeren op vastgesteld, getest routecontract |
| Prestaties | Alle rijke richtingen tegelijk laden | Alleen benodigde kaartaanzichten, lazy loading; geen nieuwe beeldkopieën |
| Toegankelijkheid | Kleine kaarttekst, kleur als enige signaal, focusverlies door render | 17 px, tekststatus, stabiele focus-ID, toetsenbord en zoom toetsen |
| Proefisolatie | `tuinproef`-save of beeldprofiel in gewoon spel mengen | Bestaande querycontext/sleutel zichtbaar; geen onbedoelde contextwissel |

Bij write gelukt maar readback mislukt kan de aankoop al bestaan. Daarom geen
blinde ‘Koop opnieuw’-aanbeveling: eerst herladen/herstel volgens bestaande
opslagroute en bezit/saldo controleren. Koop heeft geen sessiebon-deduplicatie
zoals resultaatontvangst. Dit onderscheid moet ook in foutteksten blijven staan.

## 9. Toegankelijke uitleg en fouten

Inline uitleg boven assortiment: ‘Kies een voorwerp. Klik op Koop. Je vindt het
daarna in je eigen inventaris. Daar kies je een plek.’ Volledige hulp blijft
via ‘Hoe werkt het?’ bereikbaar; geen popup bij binnenkomst.

- Te weinig: ‘Je mist nog 3 munten. Maak een reeks af bij Rekenen.’ Bestaande
  reeks-/beloningsvoorwaarden blijven gelden; geen bepaald verdienbedrag beloven.
- Leeg filter: ‘Geen artikelen met deze filters. Kies Alle categorieën.’
- Ander tabblad: ‘Je spel is in een ander tabblad gewijzigd. Herlaad deze pagina
  voordat je koopt.’ Geen automatische overschrijving.
- Opslagfout: ‘Opslaan is niet bevestigd. Controleer na herladen je munten en
  inventaris voordat je opnieuw koopt. Bewaar waar mogelijk eerst een export.’
- Volle inventaris: ‘Je inventaris is vol. Deze aankoop is niet uitgevoerd.’
  Geen verkoop/verwijderfunctie suggereren die niet bestaat.
- Ongeldige plek: bestaande plaatsingsmelding bij de vloer, geen winkelkoopfout.

Succes als `role=status`/polite; fouten op de plaats van de actie, ernstig falen
als alert zonder dubbele voorlezing. Zichtbare prijs/naam vormen de toegankelijke
knopnaam. Dubbele decoratieve productbeelden mogen aria-hidden zijn wanneer
naam/inhoud elders volledig beschikbaar is; betekenisvolle losse beelden krijgen
alt-tekst. Categoriefilters als gewone knoppen met aria-pressed, of gelabelde
selects; geen tabpatroon zonder bijbehorend toetsenbordgedrag. Na koop focus op
dezelfde kaart houden; geen automatische navigatie. Bij overgang focus naar
inventariskop en daarna gekozen instantie; bij terugkeer naar de winkelkaart.

## 10. Testplan en acceptatie

**Voor deze documentatie-PR:** verplichte `python3 tools/controleer.py`,
JSON-parse/vergelijking met actuele configuratie, controle van bestaande
beeldpaden en documentlinks, diff uitsluitend binnen deze overdrachtsmap.
Geen browserresultaten of leerlingacceptatie claimen voor een niet gebouwde UI.

**Vóór vrijgave van een implementatie:**

1. Exacte baselinevergelijking op ID, prijs, categorie, collectie, locations,
   voetafdruk, rotaties, laag, views; boosters, bouwprijzen, projectfasen en
   kavelregels. Alle 36 artikelen bereikbaar via filters; geen nieuwe IDs.
2. Bestaande modeltests via `node --test bronnen/rekenhuis/tests/*.test.mjs`;
   bestaande Rekenhuis-browserentrypoints en relevante Rekenlab-/transporttests.
   Reproduceerbare commando's/browserpaden bij implementatie vastleggen.
3. Saldo precies prijs, prijs min één, nul, bezit 0/1/meer: juiste status;
   tweemaal bewust kopen geeft twee eigen instanties. Dubbeltik tijdens busy
   geeft één aankoop; tekort geeft geen mutatie. 1000-inventarisgrens behouden.
4. Plant 4 kopen bij 25 → 21; via inventaris plaatsen → herladen → dezelfde
   instantie/positie. Voorbeeldkamer, binnen/buiten, terug/vooruit en refresh
   veranderen eigendom/saldo niet. Buitenobjecten en projecten apart testen.
5. Boosters kopen en later activeren; kamer/verdieping/kavel en iedere sportfase
   behouden prijs, voorwaarden en afschrijving. Album/claims/bonus ongewijzigd.
6. Opslag geblokkeerd, quota, stil genegeerde write, write-zonder-readback,
   ontbrekende Web Locks/fence, beschadigde save en twee echte tabs. Geen
   onterecht veilig succes, geen blinde dubbele aankoop, export bereikbaar.
   Schema 1–5 migratie en schema 6 import/export, latere aankopen behouden.
7. Chromium en WebKit: 320/375/390/430/759/760/768/1024/1280/1920 px;
   portret/landschap, touch, 200% tekstzoom en 400% reflow. Geen horizontale
   scroll; vaste navigatie bedekt geen prijs, fout of focus.
8. Alleen toetsenbord: filters, detail, koop, inventaris, plaatsing en terug;
   focusherstel na render. Axe plus handmatige contrastmeting op werkelijke
   vlakken; schermlezer controleert naam/prijs/status één keer. Reduced-motion,
   geen externe verzoeken, 404 of consolefouten. Trage verbinding/beeldfout
   laat naam, prijs en bediening bruikbaar; layoutreserve voorkomt verspringen.
9. Visuele beoordelingsbeelden desktop/tablet/mobiel van beschikbaar, gekocht,
   tekort, bezig, fout, eigen/voorbeeldcontext en koop→inventaris→huis.
   Beoordeel herkenbaarheid, schaduwen en materiaal naast de bestaande
   referentie. Technisch groen is geen visueel akkoord. Fysieke telefoon/tablet
   en korte leerlingproef blijven afzonderlijke acceptatie, geen simulatieclaim.

## 11. Goedkeuring vóór implementatie

De opdracht autoriseert het ontwerp en de concept-PR. Zij autoriseert geen
applicatiebouw of nieuwe afbeeldingen. Beslissingen voor de eigenaar:

1. **Schermopbouw:** zelfstandige winkel met bovenstaande categorieën, kaarten,
   lichte houten presentatie en mobiele één-/tweekolomsindeling.
2. **Kleurcomponenten:** lokale amber actievariant versus bestaande vakkleur;
   gedeelde variabelen blijven intact. Stijlrichting is al goedgekeurd,
   deze concrete interface-uitwerking nog niet.
3. **Aankoopflow:** expliciete koopklik en bevestiging achteraf, daarna vrijwillig
   naar eigen inventaris; geen extra bevestigingsdialoog of automatisch plaatsen.
4. **Beeldscope:** eerst bestaande standaardbeelden gebruiken; apart besluiten
   of de acht 4D-proefbeelden ook in gewone winkel én bijbehorende inventaris/
   wereld worden vrijgegeven. Geen winkelbeeld tonen dat het gekochte object
   visueel onjuist belooft. Resterende kwaliteitsverbetering vraagt aparte opdracht.
5. **Implementatiepakket:** alleen de genoemde winkel-UI en gerichte tests;
   eerst afhankelijkheid #238 oplossen en actuele main opnieuw onderzoeken.

Deze goedkeuring is geen nieuwe mergevraag: dit document levert de gevraagde
keuzes ter beoordeling. De ontwerp-PR blijft concept, wordt niet gemergd en
verandert de werkende applicatie niet.

## 12. Uitgevoerde documentcontrole

27 oktober 2026: `python3 tools/controleer.py` geslaagd: 113 HTML-bestanden,
44 onderdelen, ‘Alles in orde’. Baseline via Node `assert.deepEqual` exact
vergeleken met catalogus, boosters, building, estateRules en outdoorProjects;
geslaagd. Alle 144 standaardcatalogusbeelden bestaan. De relatieve afbeeldingslink
in dit document bestaat. `git diff --check` geeft geen fouten. Geen applicatiepagina
gewijzigd; de toekomstige browser-/visuele acceptatie uit §10 is niet uitgevoerd.
