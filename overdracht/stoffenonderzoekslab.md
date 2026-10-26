# Overdracht: Stoffenonderzoekslab

## Herstel hostinginitialisatie — 17 oktober 2026

Actuele basis: main `042e111`. De openbare HTTP-respons voor `app.mjs` had status
200 maar geen Content-Type; dezelfde hosting leverde NaSk `js/app.js` wel als
`application/javascript`. Module-scripts vereisen een JavaScript MIME-type.
Een lokale Python-server verbergt dit probleem doordat die `.mjs` goed aanbiedt.
Lokaal slaagde de bestaande browsertest vóór de wijziging (226 schermen/vragen).

De bouw publiceert daarom extra `.js`-modules met overeenkomstige imports. Oude
`.mjs`-bestanden blijven bestaan. `start.js` vangt import-/initialisatiefouten op
en toont een Nederlandse foutmelding met herlaadknop. Het leerpad en de bediening
verschijnen pas na geslaagde initialisatie. Leerdoelen, simulaties en opslag zijn
behouden. `tests/loading.cjs` controleert verkeerde MIME-types, 2D/3D en uitval van
zowel de hoofdmodule als een afhankelijkheid. Publicatie naar de website is niet
uitgevoerd; de openbare hosting is alleen gelezen.

## Nieuwe functionaliteit

Een zelfstandig leerpad voor vmbo-KGT leerjaar 1/2, naast de bestaande labs voor hogere leerjaren. Vier inhoudelijke modules en Alles door elkaar. De kaart staat bij Scheikunde → Stoffen en mengsels. De bestanden staan volgens de bouwopdracht in `site/natuurkunde/stoffenonderzoekslab/`; `data-vak="scheikunde"` bepaalt de vakkleur. De bestaande teruglink wordt binnen deze app naar Scheikunde gericht.

Bron: `bronnen/stoffenonderzoekslab/`. Bouwen: `python bronnen/stoffenonderzoekslab/build.py`. Publicatie heeft geen bouwstap, servercode of externe runtimebronnen nodig.

## Architectuur en hergebruik

- Eén toestand in `engine.mjs`; 2D en 3D lezen dezelfde meetgegevens. Wisselen behoudt voorspelling, metingen en animatiepositie.
- SVG in `view2d.mjs`. Three.js wordt alleen bij de eerste 3D-keuze geladen. OrbitControls, raycasting, draaien en zoomen met knoppen. Zonder WebGL blijft de volledige 2D-activiteit beschikbaar.
- Gedeelde `oefenlab.css`, lokale lettertypen, `terug.js`, lokale Three.js r160 en OrbitControls hergebruikt zonder wijzigingen.
- Oplossing/suspensie-indeling en filtratiegedrag zijn afgeleid van de bestaande `MENG`/`SRES` in `bronnen/stoffenlab/src/verken.js`; het onafhankelijke deelmodel is klein overgenomen. De oude UI hangt samen met veel globale functies en wordt daarom niet opnieuw geladen of gekopieerd als complete app.
- Dichtheden uit bestaande `DENS` in `items2.js`; bestaande GHS-PNG’s uit `ghs.js` worden bij bouwen geselecteerd. De bestaande Meetlab-rekenmodule bevat vooral UI-gebonden functies, voorvoegsels, significante cijfers en chemisch rekenen. Massalab gaat over deeltjesmassa en massapercentage. Daarom gebruikt dit onderbouwlab een beperkte, geteste omrekentabel met dezelfde eenhedenverhoudingen.
- Geen bestaande labs, gedeelde bestanden of startpagina-HTML gewijzigd. Alleen één kaartblok toegevoegd aan `onderdelen.js` en een eigen JPG in `site/img/`.

## Leerdoelen en oefenen

Alle 18 oorspronkelijke codes staan in `data.mjs`. Zie `bronnen/stoffenonderzoekslab/DEKKING.md` voor de volledige leerdoel- en practicumdekkingsmatrix. De leerling ziet geen methode- of hoofdstuknummers.

Per module 6 vragen; minimaal 5 zelfstandig goed voor een geslaagde ronde. Gemengde ronde: 10 vragen, minimaal 8 zelfstandig goed. Elke inhoudelijke ronde behandelt eerst alle leerdoelen van die module en vult daarna aan. Getallen, materialen en situaties variëren. Vraagtypen: meerkeuze, pictogram aanwijzen, virtueel aflezen, volgorde met slepen of toetsenbordknoppen, koppelen via keuzelijsten en rekenen.

Fout, hint of Opnieuw maakt de vraag geholpen. Alleen een eerste correct antwoord zonder hulp telt voor de zelfstandige rondescore. Na correct beantwoorden worden invoer en controleknop vergrendeld. Fouten laten opnieuw proberen toe; tweede hint geeft een concretere uitwerking. Dichtheidsvragen controleren overgenomen gegevens, formule, eenheid en berekening/afronding apart.

Voortgang staat uitsluitend lokaal onder `stoffenonderzoekslab_v1`: per leerdoel pogingen, goede antwoorden, zelfstandige antwoorden, proefconclusies en uitlegcontroles; daarnaast laatst gekozen module/tab. Opslag staat in try/catch. Een vinkje betekent zelfstandig geoefend, geen volledige beheersingsgarantie. Vrije tekstnotities en lopende proefinstellingen worden niet opgeslagen.

## Natuurkundige modellen en eenheden

- Massa in g; volume in mL/cm³; dichtheid in g/cm³; temperatuur in °C.
- Weegschaal: leeg glas 65 g; water 1 g per mL. Tarra trekt de lege massa van de aflezing af. Bij een los vast voorwerp wordt tarra gewist.
- Balk: exact lengte × breedte × hoogte. Optionele raster/kubusopbouw; geen afzonderlijke 3D-berekening.
- Maatcilinders: 100 mL met 2 mL-strepen; 200 mL met 5 mL-strepen; 500 mL met 10 mL-strepen. Ooghoogte toont parallax in 2D; de horizontale referentielijn is de afleeshoogte van de onderkant van de holle waterspiegel.
- Onderdompeling: cilinderdoorsnede 10 cm² en meetbereik 100 cm³. Beginstand 40–60 mL, zodat ieder gekozen voorwerp volledig onder kan. Knikker 10, steen 20, metaal 30 cm³. Een bol/ellipsoïde gebruikt de exacte bolkapfractie; het metaalmodel is een cilinder. Waterstand wordt tijdens het zakken impliciet opgelost uit beginvolume plus ondergedompeld voorwerpvolume. Objecten passen binnen de wand en de eindstand blijft onder 100 mL.
- Tank: vaste waterspiegel als vereenvoudigd groot reservoir. Drijven bij kleinere dichtheid, zweven bij gelijke, zinken bij grotere. De ondergedompelde volumefractie is rho_voorwerp/rho_vloeistof; blokhoogte en massa reageren op ingesteld volume. De beweging is een gecontroleerde overgang naar evenwicht, geen stromingsberekening of volledige krachtsimulatie.
- Bezinken: gestileerde verticale beweging van vaste deeltjes; snelheid is geen voorspelling in echte seconden. Oplossingen blijven verdeeld. Deeltjes zijn modelstippen, geen molecuulstructuren.
- Filtreren: onoplosbare korrels/blaadjes blijven achter; opgeloste suiker/zout gaat mee naar het filtraat. De animatie is schematisch. Thee vereist eerst extractie met water.
- Alcohol: modelgeurstof oplossen; alcohol verdampt, minder vluchtige geurstof kan deels achterblijven. Geen werkelijk experiment aanbevolen.
- Uitzetting aluminium: V(T) = 20 × [1 + 0,000069 × (T − 20)] cm³; massa 54 g. Dichtheid is 54/V. De geometrische verandering is expliciet 25× vergroot; dit is een didactisch model voor 20–200 °C zonder faseovergang.

| Materiaal | g/cm³ | Herkomst |
|---|---:|---|
| Aluminium | 2,70 | Bestaande Stoffenlab/Binas-tabel |
| IJzer | 7,87 | Idem; afgeronde boekwaarde 7,9 wordt niet gemengd |
| Koper | 8,96 | Bestaande tabel |
| Glas | 2,60 | Bestaande tabel |
| Eikenhout | 0,78 | Bestaande tabel |
| Kurk | 0,24 | Bestaande Stoffenlab-modelwaarde |
| IJs | 0,92 | Bestaande tabel |
| Perspex | 1,18 | Aanvullende afgeronde modelwaarde |
| Plastic | 1,00 | Expliciet neutraal model voor zweven in water |

## Bediening en toegankelijkheid

Oefenen · Vrij proberen · Uitleg per module. Uitleg per leerdoel met eigen controlevraag en passende opstelling. Vorige/Volgende, Speel alles af, Pauze en Opnieuw. Bij automatische uitleg staat elke stap 12 seconden in beeld; leerlingen kunnen altijd pauzeren.

Animaties hebben Start, Pauze, Opnieuw, een knop rechtsboven en tijdsversnelling. Bij minder beweging wordt de eindtoestand direct getoond. Buiten beeld of op een verborgen browsertab stopt het afspelen. Statische illustraties hebben geen actief afspeelknopje. Toetsenbordfocus, native velden, radiokeuzes, pijltjesbediening voor tabbladen en alternatieven voor slepen/3D-gebaren. Op 390 px worden de kolommen onder elkaar geplaatst.

## Assets en rechten

Alle teksten, opgaven, SVG’s en geometrische modellen zijn nieuw eigen werk. Geen afbeeldingen, opgaven of uitgebreide teksten uit Nova gekopieerd. Alleen de leerdoelen/terminologie uit de bouwopdracht gebruikt.

GHS-vlam, doodskop en uitroepteken: exact de bestaande repo-PNG’s, afkomstig uit de bestaande Binas/GHS-bron. De internationale pictogrammen worden hergebruikt; er is geen nieuwe boekscan toegevoegd. Three.js r160 en OrbitControls: bestaande MIT-distributie. Atkinson Hyperlegible: bestaande lokale SIL OFL-lettertypen. Kaart-JPG: schermafbeelding van de eigen app.

## Controle en grenzen

Zie `bronnen/stoffenonderzoekslab/tests/` en het testrapport naast deze overdracht. De modeltest controleert 909 onderdompelposities, alle omrekenrelaties, volume, dichtheid, constante massa, filtratie en alle leerdoelconfiguraties. De browsertest doorloopt alle modules/tabs, alle experimentkeuzes en 2D/3D in 1280×900 en 390×800, volledige rondes voor alle 18 doelen, alle kernproeven, opslag en fallback. De animatietest gebruikt echte beweging en controleert pauze/hervatten en behoud van toestand.

Niet getest op een fysiek digibord, een echte telefoon/Chromebook of met een schermlezer; 3D is met software-WebGL getest. De bron geeft schematische, controleerbare modellen, geen laboratoriumprecisie voor bezinksnelheid, stroming of chemische risico’s. De geteste gegevens zijn de aangeleverde leerdoelen en de repo-bronnen; de complete Nova/Binas-boeken zijn niet meegeleverd.


## Versie 1.1 — 19 oktober 2026

Onderzoekscyclus, bewaard onderzoeksblad, experimentkaarten, meerdere meetregels en drie opdrachten met niveauverschil toegevoegd binnen de bestaande proeven. De 18 leerdoelen en bestaande modellen, oefeningen, score en 2D/3D-bediening blijven behouden. Bron en publicatie worden samen gebouwd. Volledige uitwerking, bestandsverantwoording, opslagversie en grenzen: [stoffenonderzoekslab-v1-1.md](stoffenonderzoekslab-v1-1.md).

Deze aanvulling vervangt voor v1.1 de oudere opmerking dat vrije tekst en lopende proefinstellingen niet worden opgeslagen. De bestaande voortgang blijft onder dezelfde sleutel behouden. Alleen de actieve onderzoeksmomentopname wordt lokaal bewaard. Een nieuwe proef of ander experiment krijgt een leeg onderzoeksblad.


## H2-verbeteringsronde — 22 oktober 2026

Status: **Ter controle**, niet gepubliceerd of samengevoegd. De zes werkpunten zijn door de eigenaar goedgekeurd. Uitwerking, leerdoeldekking, gewijzigde tests, beeldverantwoording en screenshots: [stoffenonderzoekslab-h2.md](stoffenonderzoekslab-h2.md).

Deze ronde vervangt de eerdere betekenis van het leerdoelvinkje: nu zijn twee inhoudelijk verschillende vragen nodig, zelfstandig correct in de eerste poging zonder hint, met de laatste zelfstandige poging correct. Oude tellingen blijven behouden onder dezelfde opslagsleutel; zonder variantbewijs leveren zij geen nieuw vinkje op. De 6/10-vraagrondes, 5/8-slaaggrenzen, veertien proeven, onderzoeksbladen en drie opdrachten blijven bestaan.
