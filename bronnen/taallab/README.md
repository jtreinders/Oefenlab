# Taallab — kleine grammaticalabs voor Engels, Frans en Duits

Eén onderdeel per lab, voor de onderbouw. Elk lab heeft Oefenen (drie stappen; meestal aanklikken, kiezen en invullen, de docenttekst noemt de werkelijke vormen),
Vrij proberen en Uitleg.

| Bestand | Wat |
|---|---|
| `site/gedeeld/taallab.js`, `taallab.css` | de motor, gedeeld door alle taallabs |
| `site/<vak>/grammatica/<lab>.html` | de pagina, **gebouwd** door `bouw.py` (niet met de hand aanpassen) |
| `site/<vak>/grammatica/<lab>.js` | uitleg, regels en zinnen van dat lab (met de hand geschreven) |
| `bronnen/taallab/bouw.py` | lijst van alle labs; bouwt de pagina's |
| `bronnen/taallab/controleer-zinnen.mjs` | controleert de zinnen tegen vervoegingstabellen |

```sh
python3 bronnen/taallab/bouw.py            # pagina's bouwen (of --check)
node bronnen/taallab/controleer-zinnen.mjs # zinnen controleren
python3 tools/controleer.py
```

## Grammatica: alles

Per taal bouwt `bouw.py` ook `site/<vak>/grammatica/index.html`: **Grammatica: alles**. Dat is dezelfde motor met
`<body data-labs="…">` en een keuzelijst van alle onderdelen (per groep, in de volgorde van `LABS`). Een nieuw lab komt
er vanzelf bij.

- De voortgang per onderdeel is dezelfde als in het kleine lab (`taallab_<vak>_<lab>`). Het laatst gekozen onderdeel
  staat in `taallab_<vak>_alles`.
- Deeplink naar één onderdeel: `index.html?onderdeel=<lab>`, eventueel met `&tab=oefen` of `&tab=uitleg`.
- De kleine labs linken onderaan naar Grammatica: alles. De kleine labs staan op een tussenpagina
  per onderwerp (`<vak>/overzicht/`), niet meer los op de startpagina (besluit JT 17-12-2026). Draai na een nieuwe of
  gewijzigde tegel `python3 bronnen/tussenpaginas/bouw.py`.

- **Bovenbouw:** labs in `BOVENBOUW` in `bouw.py` krijgen een eigen docenttekst en staan niet in Grammatica: alles, omdat dat lab
  voor de onderbouw is. Ze staan wel op de tussenpagina en in de lijst *Ander onderdeel oefenen*.

## Notatie van een zin

- Aanklikken: `She [is] my sister.||regel` (meer woorden tussen haken mag).
- Kiezen en invullen: `I ___ from Spain.|am|regel`. Bij kiezen eventueel eigen keuzes: `|play,plays`.
- Een gat mag aan een woord vastzitten: `J'___ un chien.|ai|je`.
- Twee gaten: `Ich ___ um sieben Uhr ___. (aufstehen)|stehe+auf|split`. De leerling typt de twee woorden met een spatie.
- Meer goede antwoorden: `a/b`.
- Elke stap heeft minstens 20 zinnen (de eerste vijftien labs 30). De `regel` verwijst naar `regels` in hetzelfde bestand; die tekst staat in de feedback.

**Frans: spatie vóór ? ! :** (besluit JT 22-12-2026, #1570). Schrijf de zinnen in de databestanden zonder spatie vóór het leesteken. `gedeeld/taallab.js` zet bij het tonen van Franse tekst een smalle vaste spatie (U+202F) vóór `?`, `!` en `:`. Wat de leerling typt, wordt niet op die spatie gecontroleerd.

## Een lab toevoegen

1. Schrijf `site/<vak>/grammatica/<lab>.js` (kopieer een bestaand lab).
2. Zet het lab in `LABS` in `bouw.py` en bouw.
3. Voeg in `controleer-zinnen.mjs` bij `VERWACHT` een controle toe als het antwoord uit een tabel af te leiden is.
4. Tegel in `site/onderdelen.js` en kaartplaatje `site/img/<vak>-<lab>.jpg` (480 × 240, het beeld uit Uitleg).

## Grenzen

- De zinnen zijn voor Oefenlab geschreven met een AI-assistent en nog niet door een vakdocent nagekeken.
  De automatische controle vangt een fout antwoord, niet een onnatuurlijke zin.
- Bij zelfstandige naamwoorden staat het geslacht erbij, (m), (v), (o) of (mv): het lab oefent de regel, niet de woordenschat.
- Er is nog geen vierde oefenvorm *zet in volgorde* (nodig voor woordvolgorde).
- Plan en volgorde van alle labs: projectdocument `claude/taallabs-voorstel.md`.

## Zinnen uit Tatoeba

Een lab kan extra zinnen krijgen uit Tatoeba (tatoeba.org, licentie CC BY 2.0 FR). Ze staan in `<lab>.tatoeba.js` naast het lab.
Bij zo'n zin ziet de leerling de Nederlandse vertaling als hulp en, na het antwoord, het nummer van de zin en de maker.

- `python3 -I bronnen/taallab/tatoeba/kies.py <map met de Tatoeba-bestanden>` kiest de zinnen en schrijft de bestanden. Met `--kandidaten` toont het alleen de keuze.
- De grote Tatoeba-bestanden staan niet in de repository (zie de uitleg bovenin `kies.py`).
- Het script kiest alleen korte zinnen met veelgebruikte woorden, waarin de vorm direct achter een persoonlijk voornaamwoord staat en waarvan de Nederlandse vertaling hetzelfde onderwerp en werkwoord heeft.
- **Lees elke gekozen zin na.** Wat niet geschikt is, zet je met het nummer en de reden in `tatoeba/afgekeurd.txt`. Draai het script daarna opnieuw.
- Bouw daarna opnieuw (`bouw.py` zet `data-extra="tatoeba"` op de pagina) en draai `controleer-zinnen.mjs`: dat controleert ook deze zinnen.
- Een nieuw lab aansluiten: voeg het toe aan `LABS` in `kies.py` (onderwerpen, vorm, regel en een eis aan de rest van de zin).

## Voorlezen

Na het antwoord kan de leerling de goede zin beluisteren (knop **Luister naar de zin**). Ook de voorbeelden in Uitleg hebben zo'n knop.

- De audio staat per lab in `site/<vak>/<map>/audio/<lab>/<sleutel>.mp3`. In `audio/<lab>.js` staat de lijst met sleutels.
  De sleutel is een hash van de volledige zin (`zinSleutel` in `site/gedeeld/taallab-zin.js`). De motor rekent dezelfde sleutel uit, dus een veranderde zin krijgt vanzelf een nieuw bestand.
- Zonder bestand voor een zin is er geen knop. Een nieuw of gewijzigd lab heeft dus pas een luisterknop na het maken van de audio.
- Eén Piper-stem per taal: Pim (nl), Cori (en), Siwis (fr), Thorsten (de). Zinnen met `→` (begrip → betekenis) worden niet voorgelezen.

```sh
OEFENLAB_PIPER_STEMMEN=<map met stemmodellen> node bronnen/taallab/bouw-audio.mjs   # ontbrekende zinnen maken, oude opruimen
node bronnen/taallab/bouw-audio.mjs --check                                          # controleren
```

Ongeveer 6.200 zinnen kosten met twee processen naast elkaar (`--taal=nl,en` en `--taal=fr,de`) zo'n 35 minuten.
Waar de stemmodellen vandaan komen, staat in `bronnen/taallabs/piper-stemmen.py`.

## Begrippen voor Nederlands (besluit JT 27-12-2026, #1512)

De labs volgen gangbare schoolbegrippen uit algemene bronnen, niet één methode. Gebruik ze overal hetzelfde, ook in *Stijlfiguren in gedichten* en Oefentoetsen.

| begrip | keuze | bron |
|---|---|---|
| bijvoeglijke bepaling | lidwoorden, voornaamwoorden (*mijn, die*) en telwoorden (*drie*) tellen niet mee; het lab zegt dat sommige boeken dat anders doen | [LessonUp havo 2](https://www.lessonup.com/nl/lesson/rnBjfRZu2YhQ8wNiC); anders: [Numo grammatica 3F](https://assets.numo.nl/wp/LesstofGrammatica3F-Numo.pdf) |
| vergelijking zonder *als* | object en beeld staan er allebei (*Je kamer is een zwijnenstal*); bij een metafoor staat alleen het beeld. Zet in een toets niet *metafoor* als fout antwoord bij zo'n zin | [Letterlievend](https://www.letterlievend.nl/poeezie/literaire-termen/beeldspraak), [Algemeen letterkundig lexicon](https://www.dbnl.org/tekst/dela012alge01_01/dela012alge01_01_02020.php) |
| drieslag | vaste combinatie van drie (*geloof, hoop en liefde*); ruimer gebruik (elke opsomming van drie) wordt genoemd | [LessonUp](https://www.lessonup.com/nl/lesson/TdJ4SA6ix37EmzyyC); ruimer: [Wikiwijs](https://maken.wikiwijs.nl/bestanden/707365/Stijlmiddelen.pdf) |
| tangconstructie | stijladvies, geen fout | [SLO](https://www.slo.nl/publish/pages/19758/tangconstructie_woordgroepen_bbvo.pdf) |

## Eigen beeld en draaibaar beeld

- `beeld: item => svg` bij een stap zet een tekening boven de oefenzin, zoals de klok in `duits/grammatica/kloktijden.js`. Zorg dat de vraag ook zonder de tekening te begrijpen is, met een `aria-label` in de svg.
- `interactief: {titel, html(), start(el)}` in `uitleg` zet een blok met een bedienbaar beeld onder de eerste uitlegkaart. Klokken en Duitse getallen komen uit `site/gedeeld/taalklok.js`.
- `exact: true` bij een stap laat hoofdletters meetellen.
