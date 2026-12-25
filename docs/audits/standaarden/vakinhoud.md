# Standaard: vakinhoud, uitleg en nakijken

Versie 25 december 2026, met JT doorgelopen en akkoord (V2, V3 en V4 aangescherpt na de nulmeting van 24-12-2026, besluiten 1, 2, 9 en 10). Geldt voor de labs zelf. Vragen in de oefentoetsen vallen onder [oefentoetsen](oefentoetsen.md), bewegend beeld onder [animaties](animaties.md). De regels komen uit AGENTS.md §7, LABSTIJL.md §5, §7, §9 en §12 en de kwaliteitsrondes van 14 en 22 december 2026. ★ = nieuwe regel.

## Regels

| Nr. | Regel | Bij afwijking |
|---|---|---|
| V1 | De uitleg klopt vakinhoudelijk. | A |
| V2 | Elk goed antwoord telt als goed, ook als het redelijk is afgerond of anders is geschreven. ★ Mogen twee vormen allebei, zoals *hou* en *houd*, dan zijn beide goed (besluit JT 14-12-2026). ★ **Getallen (besluit JT 25-12-2026):** op havo en vwo telt een antwoord goed als het de juiste waarde is, afgerond op het aantal significante cijfers dat de leerling intypt, met een minimum van twee. Op het vmbo is de marge minstens 5%. Een komma en een punt zijn allebei een decimaalteken; één punt is nooit een duizendtal. Labs lezen en kijken getallen na met `site/gedeeld/nakijken.js`. ★ Een oudere schrijfwijze van een naam (2-propanol, azijnzuur) telt goed, met de melding welke naam de voorkeur heeft. | A |
| V3 | ★ Een fout antwoord wordt nooit goed gerekend. Het antwoord 0 en een antwoord dat een factor 2 te groot of te klein is, tellen nooit goed bij een antwoord dat niet 0 is. | A |
| V4 | Getallen en constanten kloppen met Binas en zijn overal in het lab gelijk. ★ Ze komen uit de Binas-editie van het niveau: vmbo-basis, vmbo-kgt (2e editie) of havo/vwo (7e editie). Gebruikt een lab bewust een andere bron, dan staat dat in het docentblok en geeft de opgave de waarde zelf. | A |
| V5 | ★ Tekst, beeld en vraag spreken elkaar niet tegen. ★ Een lab schrijft getallen zoals het ze leest: een komma als decimaalteken en een spatie als duizendtal (20 000), geen punt (besluit JT 25-12-2026). | A |
| V6 | Er is minstens één uitgewerkt voorbeeld. | B |
| V7 | De hulp past bij de gemaakte fout en zegt wat de leerling nu moet doen. | B |
| V8 | De hulp neemt af als het goed gaat en neemt toe na een fout. | B |
| V9 | ★ Niveau en leerdoelen passen bij het examenprogramma. | B |
| V10 | Vaktermen worden bij eerste gebruik uitgelegd. De taal is B1. | B |
| V11 | ★ De opgaven variëren genoeg. | C |
| V12 | ★ De hulp achter *Ik snap het nog niet* en *Leg me meer uit* (LABSTIJL.md §7a) klopt vakinhoudelijk en spreekt de gewone uitleg niet tegen. | A |
| V13 | ★ Die hulp verklapt geen antwoord van een oefen- of toetsvraag. | A |
| V14 | ★ *Ik snap het nog niet* legt dezelfde stof echt anders uit. *Leg me meer uit* is echte verdieping. Een stap zonder knop heeft een vastgelegde reden. | B |

Spellen, hulpmiddelen en Proefjes: alleen V1 tot en met V5 en V10, voor zover ze van toepassing zijn. De Speelhal niet.

**Uitzonderingen bij V2 (geen punt in een audit):**
- Bij **afleesvragen** (Meetinstrumenten) en bij **gemiddelden** (Onderzoeken) is een strenge marge juist goed. In `nakijken.js` heet dat `streng`.
- Een stap die bewust veel cijfers vraagt, zoals een massadefect, mag streng blijven. Een stap met een exact antwoord (een aantal) ook.
- Een herkende denkfout mag vóór de ruimere marge gaan: wie op havo met g = 10 rekent, krijgt de aanwijzing over g, ook als het antwoord toevallig de goede afronding is.

## Zo controleer je

1. **Narekenen met een script.** Laat elk lab dat opgaven maakt er veel genereren en reken ze apart na, niet met de code van het lab zelf.
2. **Antwoorden proberen.** Vul goede antwoorden in op verschillende manieren (komma of punt, afronding, met of zonder eenheid, volgorde). Maak ook bewust bekende denkfouten en kijk of ze fout worden gerekend en welke hulp er komt. Doe daarbij drie vaste proeven; de scripts staan in [controles/audits/vakinhoud/](../../../controles/audits/vakinhoud/README.md):
   - de **afrondproef** (`rond.mjs`, `fam.mjs`, `uni.mjs`): het goede antwoord afgerond op drie cijfers, twee cijfers en één decimaal moet goed tellen;
   - de **proef met het antwoord 0** (`fam.mjs`, `uni.mjs`): 0 en een heel klein getal mogen nooit goed tellen;
   - de **invoerproef** (`lees.mjs`): vijftien schrijfwijzen van een getal (0.075, 1.250.000, −3, 1,25·10³, 12,5 N …) moeten worden gelezen zoals bedoeld.
   Typ bij een steekproef de antwoorden ook echt in het invoerveld in de browser.
   Zoek ook in de leerlingtekst naar getallen van de vorm 1.000. Lees elke treffer: getallen in de code (atoommassa's, 1.013e5) tellen niet.
3. **Uitleg lezen naast een bron:** Binas van het juiste niveau, het examenprogramma of een andere betrouwbare bron. Noem de bron bij het punt.
4. **Discussiepunten** waarover lesmethodes verschillen, leg je voor aan JT. Kies niet zelf.

Deze audit loopt in dezelfde maanden als de oefentoetsen. De leerstof en Binas liggen er dan al bij. Leg de uitkomst wel apart vast.
