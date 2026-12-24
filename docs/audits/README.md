# Audits van Oefenlab

Met een audit kijken we of de site als geheel nog op niveau is. Hier staat welke audits er zijn, langs welke standaard ze gaan, wanneer ze aan de beurt zijn en hoe we de uitkomst vastleggen. Vastgelegd op 24 december 2026, op verzoek van JT.

Een audit is iets anders dan de controle bij een pull request. Die controle kijkt alleen naar wat er verandert. Een audit kijkt ook naar wat al langer online staat.

## 1. De audits

| Audit | Hoofdvraag | Standaard | Rooster |
|---|---|---|---|
| Knoppen en bediening | Doet elke knop wat erop staat? | [knoppen.md](standaarden/knoppen.md) | januari en juli |
| Informatie voor de docent | Klopt het blok *Voor de docent* en heeft een collega er iets aan? | [docentinformatie.md](standaarden/docentinformatie.md) | februari en augustus |
| Oefentoetsen | Is elk lab verwerkt in de oefentoetsen en kloppen de vragen? | [oefentoetsen.md](standaarden/oefentoetsen.md) | maart en september |
| Vakinhoud, uitleg en nakijken | Leert de leerling het juiste en telt elk goed antwoord als goed? | [vakinhoud.md](standaarden/vakinhoud.md) | maart en september |
| Afbeeldingen en media | Is elk beeld juist, scherp, nuttig en vrij te gebruiken? Ziet het er professioneel uit? | [afbeeldingen.md](standaarden/afbeeldingen.md) en, in dezelfde ronde, [beeldkwaliteit.md](standaarden/beeldkwaliteit.md) | april en oktober |
| Toegankelijkheid | Kan iedereen de site gebruiken, ook met toetsenbord of schermlezer? | [toegankelijkheid.md](standaarden/toegankelijkheid.md) | mei en november |
| Animaties en simulaties | Klopt het beeld en zie je hoe het werkt? | [animaties.md](standaarden/animaties.md), bij de [simulatiestandaard](../SIMULATIESTANDAARD.md) | juni en december |

De volgorde heeft een reden. Knoppen gaan eerst, want een kapotte knop houdt een leerling meteen tegen. Animaties gaan als laatste, want die zijn in december 2026 bij 145 labs nagekeken.

**Dit loopt al en hoeft niet in het rooster:**
- `tools/controleer.py` bij elke pull request: bestanden, links, titels, labstijl, sitemap en niets van buiten laden.
- De browsertest bij publicatie en 's nachts: scriptfouten, ontbrekende bestanden, smal scherm en axe-core voor toegankelijkheid.
- De maandelijkse controle van de afspraken (AGENTS.md, LABSTIJL.md en workflows) op de 3e van de maand.

## 2. Rooster

- **Eén audit per maand**, op de 15e. In maart en september zijn het er twee, omdat oefentoetsen en vakinhoud bij elkaar horen. Zo komt elke audit twee keer per jaar langs. Een geplande taak van Claude voert de audit van die maand uit. Die taak maakt alleen een rapport en herstelpunten en verandert niets aan de site.
- **Eerst herstellen, dan opnieuw meten.** Staan er van dezelfde audit nog A-punten open, dan gaat herstel voor. De audit schuift een maand op. Zet dat in het logboek.
- **Extra audit** als daar een reden voor is: een nieuwe standaard, een grote wijziging aan `site/gedeeld/`, of meer klachten over hetzelfde.

**Wat bekijk je?**
1. De eerste keer langs een nieuwe standaard: alle onderdelen uit `site/onderdelen.js`.
2. Daarna: alles wat nieuw of gewijzigd is sinds de vorige audit, plus een kwart van de rest. Neem steeds een ander kwart en noteer welk.

De commit in het logboek laat zien wat er sindsdien is gewijzigd: `git diff --name-only <commit> origin/main -- site bronnen`.

## 3. Zo gaat een audit

1. **Voorbereiden.** Lees de standaard, het vorige rapport en de open issues van deze audit. Noteer de commit van `main`.
2. **Meten.** Doe eerst wat een script kan. Bekijk daarna met eigen ogen wat overblijft. Een scriptmelding is een aanwijzing, nog geen fout.
3. **Bevestigen.** Zet een punt pas in het rapport als je het in de browser of in de code hebt gezien. Geef bij elk punt het bewijs.
4. **Vastleggen.** Zie §4.
5. **Voorleggen aan JT.** Een audit verandert niets aan de site. Herstel begint pas na akkoord van JT.
6. **Herstellen.** Eerst de A-punten. Eén pull request per vak of onderwerp. Vink een punt in het issue af als het online staat.

**Elk punt krijgt een letter:**
- **A: fout.** De leerling of docent krijgt iets verkeerds te zien, of komt niet verder.
- **B: tekort.** Het werkt, maar het voldoet niet aan de standaard.
- **C: klein.** Slordig, maar niemand heeft er echt last van.

Elk punt krijgt ook een grootte: klein, middel of groot werk.

Straling (`natuurkunde/straling/`) mag je bekijken, maar het antwoord komt in geen enkel rapport. De Speelhal volgt haar eigen regels uit AGENTS.md §10.

## 4. Vastleggen

| Wat | Waar |
|---|---|
| Eén regel per audit | [LOGBOEK.md](LOGBOEK.md) |
| Rapport: aanpak, uitkomst en wat niet bekeken is | `docs/audits/JJJJ-MM-DD-<audit>.md`, volgens [SJABLOON.md](SJABLOON.md) |
| Punten om te herstellen | GitHub Issues, één issue per vak. Titel: `[Audit <naam>] <vak>: herstelpunten`, met label `wacht-op-JT` tot er akkoord is |
| Script dat vaker bruikbaar is | `controles/audits/` |

- Issues blijven het enige register van open werk. Het rapport is een momentopname.
- Geen schermfoto's of grote meetbestanden in de repository.
- Het logboek van de audits is voor intern gebruik. Merkt een bezoeker iets van het herstel, dan komt dat zoals altijd in het ontwikkellogboek op de site.

## 5. Een standaard veranderen

Vindt een audit een nieuw soort fout, stel dan een extra regel voor in het rapport. Na akkoord van JT komt die in de standaard. Noteer in het logboek welke versie (datum) je hebt gebruikt, want een strengere standaard geeft vanzelf meer punten.

In de standaarden betekent **★** dat de regel op 24 december 2026 nieuw is. De andere regels komen uit AGENTS.md, LABSTIJL.md of een eerder besluit van JT. Spreken ze elkaar tegen, dan gaan AGENTS.md en LABSTIJL.md voor.
