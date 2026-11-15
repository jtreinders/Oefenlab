# Presentatielab: Hart en bloedvaten — 15 november 2026

Gestart vanaf actuele main `e8260b89351a885b144febc88e274deceda861b7`.
Voor oplevering bijgewerkt naar main `8d6c65df`, inclusief de inmiddels
gemergde Claude-PR’s #490/#491: Oppervlakte heeft nu zestien leerdoelen,
86 dia’s en tien live-dia’s. Ook die actuele presentatie is gecontroleerd;
het presentatiebestand en het lab zijn exact gelijk aan main.

Vooraf gecontroleerd: Claude-PR's #56, #464, #484 (hart V3 en toetsfiguren),
#487 (ziekteverschijnselen), #485/#486 (Oppervlaktelab en presentatie),
#488 (onderwijsvisie), Codex-PR's #446 (antwoordcontrole) en #460
(taalbanken), en de bron-outputcontrole #469. Open #489 betreft Rekenlab,
zonder bestandsoverlap. Geen oude implementatie opnieuw opgebouwd.

## Architectuur en keuzes

- Registratie via `site/presentatielab/index.html`, inhoud in
  `dias/hart-en-bloedvaten.dias.js`. De bestaande motor verzorgt doelen,
  stappen, onthulbare antwoorden, overzicht, hervatten en slotlinks.
- Alle zeven leerdoel-ID's **en teksten** komen overeen met de bank:
  `nodig`, `omloop`, `hart`, `bloed`, `transport`, `afweer`, `ehbo`.
  De vijf bestaande leerstrategiegroepen blijven ongewijzigd.
- Niveau-indeling van de **bank**: BB/vmbo-bk, Kader/vmbo-kgt,
  TL/vmbo-gt, havo. Havo gebruikt het TL-schema, zoals de bestaande bank.
  De poortadervraag staat vanaf Kader. Vwo blijft een afzonderlijke
  uitbreiding in het lab; de toetsbank heeft geen vwo-niveau.
- Schema, hart, bloedbeelden, eerste verdedigingslinie en afweergrafiek
  draaien live vanuit het lab. Geen afbeeldingen, SVG-schema's, hartcode
  of animatiegegevens gekopieerd. De hartfasen A/B/C en hun verdeling
  (0–0,15 / 0,15–0,5 / 0,5–1) zijn ongewijzigd.
- Klassikaal: denk–overleg–deel, stemmen met argument, samen routes tekenen,
  bloedcel sturen/kleuren en voorspellen vóór fase/inspanning/besmetting.
- De zichtbare link **Zo leer je dit** staat buiten de drie werkvormtabs.

## Aangetoonde navigatiefouten hersteld

`leren/` maakt voor dit lab links met `#oefen`, maar het lab las alleen
`?tab=` en opslag. Die link opende dus niet betrouwbaar Oefenen.
De bank verwees bovendien vanuit elk van de vijf hoofdleerdoelen naar
het algemene lab zonder onderwerp. Nu heeft elk doel een link met
`?tab=uitleg&onderwerp=<id>` en verwerkt het lab deze keuzen vóór de eerste
werkvormrender. `#oefen` gaat vóór `tab=uitleg`, zodat de bestaande
leerstrategie-link zowel het onderwerp als Oefenen opent.

Ondersteunde expliciete keuzen: `tab=oefenen|oefen|vrij|uitleg`,
`onderwerp=<bestaand id>`, `niveau=bb|k|tl|vwo`, `deel=kaart|hart|bloed|afweer`,
`stap=<1-gebaseerd nummer>` en `#oefen|#oefenen|#uitleg|#vrij`.
Ongeldige keuzen vallen terug op bestaande keuzen of een veilige standaard. Zonder expliciete keuze blijft hervatten
of standaard Vrij proberen gelden. Bestaande opslag- en scorecontracten
blijven behouden. Alle vragen en figuren in de bank blijven exact behouden;
alleen de vijf lablinks zijn aangepast in de bron en herbouwde sitebank.

## Controle en beperkingen

Reproduceerbare gerichte controles:

```sh
node bronnen/presentatielab/tests/hart-en-bloedvaten.cjs
python3 bronnen/presentatielab/tests/hart-en-bloedvaten-browser.py
python3 tools/controleer.py
python3 bronnen/toetslab/build.py --check
python3 bronnen/toetslab/tests/build-check.py
node bronnen/toetslab/tests/talen.cjs
node bronnen/toetslab/tests/acceptatie.cjs
```

De browsertest gebruikt een lokale HTTP-server en Chromium op 390, 768,
1280 en 1920 pixels, met minder beweging en touch-emulatie op de twee
smalle breedtes. Oppervlakte wordt volledig gecontroleerd, inclusief alle
tien live-dia’s en de zeven soorten ruimtefiguren; de bestaande presentatie en het lab worden behouden.
Geslaagd: 916 diaweergaven (inclusief alle niveaus), 256 antwoordonthullingen,
136 live-labweergaven, 28 sleepcontroles (muis/touch) plus toetsenbord,
952 vraagweergaven/beoordelingen (53 BB, 61 Kader, 62 TL en 62 havo per breedte).
De open vragen tonen het antwoordmodel voor zelfbeoordeling; ze worden niet
als automatisch inhoudelijk nagekeken geclaimd. De vraagmodellen en figuren
zijn exact gelijk aan main; alleen vijf navigatielinks verschillen.
Geen pagina-/consolefouten, 404's, externe verzoeken of horizontale overloop.
De vijf leerstrategiegroepen en hun gegenereerde Uitleg-/Oefenen-links zijn
gecontroleerd, inclusief een hashwijziging binnen een al geopende labpagina.
Opslagblokkade, verminderde beweging, pauze, A/B/C, hartslag en namen zijn getest.
Volledig scherm is op 1280/1920 getest. Aanvullende echte invoer controleert
polsslag (19 fout, 76 goed), longslagader, hemoglobine, zelfbeoordeling van
een open vraag en inleveren in toetsmodus. De zestien huidige oppervlakte-
doelen zijn inhoudelijk vergeleken met de labuitleg; de formuleringen zijn
niet overal letterlijk gelijk (bijvoorbeeld de samengestelde figuur en de
gegroepeerde doelen voor cilinder/kegel/bol).

Statisch: repositorycontrole (188 HTML), bron-outputcontrole, 10 bouwtests,
120 taalreferenties/1222 beoordelingsgevallen/1116 filters en de bestaande
acceptatieregressie (3294 beoordelingsgevallen over 96 families) geslaagd.
Ook de bestaande audit-, SEO-, indexerings- en crawlercontroles zijn groen.
De volledige sitebrede browsersuite is niet lokaal uitgevoerd; de gerichte
matrix hierboven is wel uitgevoerd. CI- en publicatiestatus staan in de PR.

Niet getest: fysieke telefoon/tablet/digibord, echte pen, fysieke schermlezer,
Firefox/Safari/WebKit, praktijk met leerlingen en medische/anatomische
vakdocentreview. Geen WCAG-certificering geclaimd. De bestaande beperkingen
van het hartbeeld en de onopgehelderde torso-orgaanlicentie blijven staan
(zie `bloedsomlooplab.md`); deze presentatie gebruikt geen 3D-model.
Geen workflows, instellingen of secrets gewijzigd. Niet gepubliceerd;
publicatie vereist uitdrukkelijke toestemming van JT.
