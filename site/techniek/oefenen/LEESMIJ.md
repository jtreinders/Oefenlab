# Oefenen op het model — de oefenmotor voor techniek

Deze map bevat het tabblad **Oefenen** voor de techniek-labs. De vragen komen uit het model van de proef
zelf. De leerling ziet dus hetzelfde beeld als in Vrij proberen. Alleen de meetwaarde die het antwoord geeft,
is afgedekt.

| Bestand | Wat het doet |
|---|---|
| `motor.js` | Rekenkern zonder DOM: vragen maken, nakijken, rondes, aanpassende hulp. Getest met `node --test bronnen/tests/oefenen-techniek.test.mjs`. |
| `oefenen.js` | Het tabblad: leerpad, vraag in stappen, hint, tweede kans, resultaat, genummerde punten in de tekening. |
| `getal.js` | Gedeelde, afrondingsbewuste getalcontrole (ook voor de kern.js-labs). Getest met `node --test bronnen/tests/techniek-getal.test.mjs`. |
| `oefenen.css` | Alleen wat `gedeeld/lab.css` nog niet heeft (punten in de tekening, afgedekte meetwaarde, telefoon). |

De motor is techniekcode; hij staat bewust niet in `site/gedeeld/`.

## Wat de leerling krijgt

- Een **leerpad** per onderdeel (LABSTIJL §5): *Kijk en benoem* · *Voorspel en test* · *Stel in* · *Reken in stappen* ·
  *Alles door elkaar*. Een stap zonder vragen valt weg.
- Een ronde heeft **6 vragen; 5 foutloos = beheerst**. *Alles door elkaar* heeft **10 vragen; 8 foutloos**.
- **Hulp past zich aan** (Met hulp → Minder hulp → Zelfstandig): 2 goed op rij vanaf Met hulp of 3 goed op rij vanaf
  Minder hulp geeft minder hulp; één fout geeft weer meer hulp. De leerling kan de hulp ook vast zetten.
  Met hulp krijgt een vraag extra tussenstappen (eerst aflezen, eerst de richting kiezen, eerst de formule kiezen,
  het invullen voorgedaan). Bij Zelfstandig blijft alleen de eindvraag over.
- De **hint** staat achter een knop en verklapt het antwoord niet.
- Een fout antwoord krijgt **feedback per denkfout** en een **tweede kans**. Na de tweede fout toont de motor het
  goede antwoord. Daarna laat het model de situatie zien (*Getest met het model: …*).
- **Voortgang** staat in `localStorage` onder `<lab>-oefenen` (bijvoorbeeld `pompenlab-oefenen`), altijd in try/catch.
- De moeilijkheid (Basis/Gevorderd/Verdieping; de keuze staat alleen bij Oefenen, zie LABSTIJL §4a) bepaalt welke reken- en begripvragen meedoen (`niveau` 0, 1 of 2).

## Vraagsoorten

| Soort | Hoe hij ontstaat | Stap |
|---|---|---|
| Wijs aan | Vanzelf uit de labels in de tekening (`label()` uit `machines/beeld.js`). De labels worden genummerde punten (ook met het toetsenbord te kiezen). Nodig: minstens 3 labels. | Kijk en benoem |
| Voorspel en test | Vanzelf: één schuif of keuzelijst verandert, de leerling voorspelt of een meetwaarde toeneemt, afneemt of gelijk blijft. Het model beslist. | Voorspel en test |
| Voorspel (tekst) | Vanzelf voor meetwaarden die tekst geven (bijv. *Foutsignalen*), als er minstens 3 verschillende teksten zijn. | Voorspel en test |
| Stel in | Vanzelf voor schuiven die een meetwaarde steeds één kant op duwen. De leerling stelt in tot de meting binnen het doel ligt. | Stel in |
| Reken in stappen | Uit `oefenen.reken` van de module (zie hieronder). | Reken in stappen |
| Eigen vraag | Uit `oefenen.vragen` van de module (zie hieronder), bijvoorbeeld voor bouwers en CNC. | naar keuze |
| Begrip | De bestaande meerkeuzevragen (`module.questions`). Ze tellen niet mee als modelvraag. | Kijk en benoem |

De motor gooit sjablonen weg die met willekeurige startwaarden geen goede vraag opleveren.

## Een volgend lab aansluiten

### 1. Labs op `machines/app.js` (familie A)

Niets te doen aan de app: `machines/app.js` gebruikt de motor al. Zet in `index.html` na `../machines/stijl.css`:

```html
<link rel="stylesheet" href="../oefenen/oefenen.css">
```

Maak `oefenvragen.js` in de map van het lab en koppel het in `modules.js`:

```js
import {oefenvragen} from './oefenvragen.js';
modules.forEach(module => { module.oefenen = oefenvragen[module.id]; });
```

### 2. Labs met een eigen app (familie B, bijvoorbeeld de andere motoren)

De app moet drie dingen doen:

```js
import {maakOefenen} from '../oefenen/oefenen.js';
const oefen = maakOefenen({panel, lab: 'hydraulieklab', niveau: () => niveau, vernieuw: () => tekenOpnieuw()});

// Bij het tabblad Oefenen:
oefen.toon(module);

// Bij het tekenen in het tabblad Oefenen:
const ov = oefen.view();           // null = geen vraag; teken dan gewoon
// ov.params, ov.t   → teken het model met deze instellingen en deze tijd
// ov.svg            → (soms) een eigen tekening van de vraag; gebruik die in plaats van module.draw
// ov.dek            → Set met meetwaarden die je als "? afgedekt" toont
// ov.markeer        → naam van de meetwaarde die je na het antwoord laat oplichten
// ov.punten / ov.labelsUit → roep na het tekenen oefen.decoreer(svg) aan (labels → genummerde punten)
```

De module moet hetzelfde vormen hebben als in de machines-labs: `inputs` (`range`/`choice` uit
`machines/gegevens.js`), `model(params, t)`, `metrics(resultaat, params)` met `metric(naam, waarde, eenheid, decimalen)`,
en eventueel `draw(params, resultaat, t, view)` met `label()` voor de onderdelen. Kijk naar `machines/app.js` (functie `redraw`)
als voorbeeld.

### 3. Instellingen in `oefenvragen.js`

```js
export const oefenvragen = {
  'module-id': {
    tijd: 7,                    // modeltijd waarop vragen gesteld worden (standaard: laatste uitlegstap)
    uitsluiten: ['Modeltijd'],  // meetwaarden of schuiven die niet in vragen mogen ("Fase" valt altijd weg)
    meetniveaus: {'X-positie': 1}, // optioneel: vanaf welk onderwijsniveau een gegenereerde vraag over deze meting meedoet
    metingen: ['Debiet', 'Opvoerhoogte'], // optioneel: alleen deze meetwaarden (scheelt rekentijd bij zware modellen)
    vast: ['aanvoer'],          // schuiven die niet willekeurig mogen variëren
    waarom: {'n:Debiet': 'Uitleg na een goede voorspelling.'},   // veld-id:meetwaarde
    hints: {n: 'Eigen hint bij voorspelvragen over deze schuif.'},
    voorbeelden: {kijk: 'Waar zit de persklep?'},  // optioneel: eigen voorbeeldzin per leerpadstap; anders maakt de motor er een uit dit onderdeel
    reken: [ /* rekensjablonen */ ],
    vragen: [ /* eigen sjablonen */ ],
    beeld: () => '<g>…</g>'     // tekening voor vragen zonder eigen beeld (alleen als de module geen draw heeft)
  }
};
```

**Rekensjabloon.** Het antwoord is een meetwaarde van het model. De motor dekt die af en zet de gegeven waarden in de vraag.

```js
{
  id: 'hydraulisch-vermogen', niveau: 0,
  doel: 'Hydraulisch vermogen', eenheid: 'W', digits: 0,
  gegeven: ['Drukverschil', 'Debiet'],     // namen van meetwaarden of id's van schuiven
  vraag: g => 'Bereken het hydraulisch vermogen.',
  formule: {juist: 'P = Δp × Q', fout: [['P = Δp / Q', 'Denkfout: …'], ['P = Δp + Q', 'Denkfout: …']]},
  bereken: g => g.Drukverschil * 1000 * g.Debiet / 3600,
  invullen: g => `P = … × …`,               // getoond bij Met hulp, anders als hint
  fouten: [[g => g.Drukverschil * g.Debiet, 'Je vermenigvuldigt kPa met m³/h. Reken eerst om.']],
  kies: (rng, p) => ({...p, type: 'Dubbelwerkend'}),   // optioneel: startwaarden aanpassen
  geldig: (g, p, antwoord) => antwoord > 0,             // optioneel
  tol: 0.03, absTol: 0.5                                // relatieve en absolute marge
}
```

De modeltest controleert dat `bereken` hetzelfde geeft als het model. Fouten met een factor 10, 60, 100, 1000 of
3600 en een verkeerd teken krijgen vanzelf feedback over eenheden.

**Eigen sjabloon.** Voor alles wat niet vanzelf gaat (bouwers, CNC, storingen):

```js
import {keuzeStap, getalStap, schud, kies} from '../oefenen/motor.js';
{
  id: 'kamer-1', stap: 'voorspel', soort: 'voorspel', niveau: 0,
  maak: (rng, ctx) => ({                       // ctx: {module, hulp, standaard, t, analyse}
    tag: 'voorspel en test',
    vraag: 'Tekst boven de vraag (HTML mag).', groot: 'De korte vraag',
    params: {...}, t: 0, dek: ['Meetwaarde'],   // wat het beeld toont en wat afgedekt is
    svg: '<g>…</g>',                           // of een eigen tekening (zonder <defs> van machines/beeld.js)
    na: {params: {...}, t: 9, svg: '…', tekst: 'Getest met het model: …', markeer: 'Meetwaarde'},
    stappen: [
      keuzeStap('Voorspel', 'Instructie', 'Goed antwoord', [['Fout', 'Denkfout']], {hint, goedTekst, minHulp: 2}),
      getalStap('Reken uit', 'Geef je antwoord in N.', 1178, 'N', {tol, fouten: [{waarde, tekst}], hint})
    ]
  })
}
```

`minHulp: 1` of `2` maakt een stap een tussenstap: hij valt weg bij minder hulp. Geef `null` terug als de
startwaarden geen goede vraag geven; de motor probeert het dan opnieuw.

## Afspraken

- Elke module moet minstens **12 modelvragen** hebben (sjablonen zonder de begripvragen). De test in
  `bronnen/tests/oefenen-techniek.test.mjs` controleert dat, en ook: één goed antwoord, feedback bij elk fout
  antwoord, een hint die het antwoord niet noemt, een bereikbaar doel bij *Stel in* en rekenantwoorden die
  kloppen met het model. Voeg een nieuw lab toe aan de lijst `LABS` in die test.
- Browsercontrole: `bronnen/tests/techniek-oefenen-browser.py` (zie de uitleg bovenin dat bestand).
- Taal B1, je-vorm, korte zinnen. Een denkfout zegt wat er mis is en waarom, niet alleen "fout".
- Zware modellen (tijdlijnen): gebruik `metingen` en `vast` om het aantal modelberekeningen klein te houden.
  De motor onthoudt uitkomsten per instelling.

## Onderzoek in de machine-labs

Geef een module optioneel een `onderzoek` met `vraag`, `invoer` (veld-ID), `uitvoer`
(naam van een numerieke meetwaarde), oplopende `punten` voor de instelbare invoer en
`constant` (de omstandigheden in leerlingtaal). Leg met `vast` eventuele afwijkingen
van de standaardinstellingen vast. Met `tijd` en `weergave` kies je hoe ver de proef
gegaan is en wat het model op dat moment laat zien.

De leerling voert een modelmeting uit per gekozen instelling. De grafiek gebruikt
de cijfers die de leerling zelf invult. Het meetblad bewaart voorspelling, meetreeks
en conclusie. De instellingen van Vrij proberen hebben hun eigen toestand.
