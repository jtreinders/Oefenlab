# Kritieke fouten — overzicht kwaliteitsronde 1

"Kritiek" = een leerling krijgt een onjuist goed/fout-oordeel of een onjuiste uitleg, of een licentie-/herkomstprobleem dreigt.
Stand: `main` (vóór PR #480). Alle fouten in de tabel zijn met een regressietest vastgelegd in
`bronnen/grammaticalab/tests/kwaliteitsronde1.test.mjs`; die tests falen op de oude code en slagen na #480.

| # | Fout | Waar | Omvang | Ernst | Status |
|---|---|---|---|---|---|
| 1 | Werkwoord buiten het gezegde (of zelfstandig naamwoord als ww gelabeld): wg/og/lv/mv/zn-antwoord klopt niet. Voorbeelden: "Ik wil met haar praten", "Ik lees boeken", "Iedereen houdt van gratis eten". | generator `compact()` | 65 zinnen (1 in Oefenen: 2F) | kritiek in Oefenen, hard in Vrij proberen | opgelost in #480 |
| 2 | "Het meer" met telwoord-label: zn/lw-antwoord mist het zelfstandig naamwoord. "De buis voert water uit het meer naar de fabriek" (3F). | generator + data | 4 zinnen (1 in Oefenen) | kritiek in Oefenen | opgelost in #480 (zn/lw/bn vervalt voor deze zinnen) |
| 3 | Naam aan zinsbegin die niet in de namenlijst staat, wordt als soortnaam beoordeeld (Alice, Betty, Belgrado, Heerenveen). Feedback zegt "soortnaam" en strijdt met de regel uit #457. | generator `naam_soort()` | 118 zinnen (7 in Oefenen) | hoog | opgelost in #480 (wordt "twijfel", zn/lw/bn vervalt) |
| 4 | pv-controletekst zegt bij een opdracht "Dit is een vraag" ("Kom hier."). | `uitleg.js` | 147 zinnen (18 in Oefenen) | middel (onjuiste uitleg) | opgelost in #480 |
| 5 | Subtype *bezittelijk* bij *haar/hun/zijn/ons/je/jullie* zonder zelfstandig naamwoord erachter ("met haar praten", "We geven hun niets"). | generator `compact()` | ± 36 zinnen (3 in Oefenen) | middel | opgelost in #480 |

## Open punten (geen codefout, wel beslispunten voor JT)

1. **Taalnamen** (*Frans, Engels, Duits…*) zijn als eigennaam gelabeld (31 zinnen in de bank, 4 in Oefenen), terwijl *Nederlands* in een test als bn is gelabeld.
   Besluit nodig: wel of niet als eigennaam leren.
2. **Feestdagen** (*Kerstmis, Pasen, Valentijnsdag*; 77 zinnen) zijn eigennaam, en onderdelen van meerwoordnamen (*New, Los, Verenigde*) ook.
3. **1F-naamroute:** lw/bn in Oefenen vraagt de zn-stap ook bij zinnen waar de zn-vraag voor namen is weggelaten (26 nagekeken, 288 niet-nagekeken).
4. **Hoofdletter in feedback** bij og-antwoorden ("Antwoord: Honden"; 144 zinnen, 12 nagekeken): cosmetisch.
5. **Dubbele zinnen** in de bank (62 teksten, 124 zinnen; zelfde tekst op 1F en 2F).

## Nieuw corpus

Geen kritieke fout in de bank door het nieuwe corpus, want er is niets geactiveerd. Voor activatie gelden:

- 1 zin in het corpus staat ook in de auteursrechtelijk beschermde lesmethode-csv (`zc-38ae11b304`, "Dit moet je zien."); die mag nooit mee.
- 355 zinnen staan dubbel in het corpus.
- 452 zinnen met een harde fout (zie `CORPUSRAPPORT.md`). Geen daarvan mag zonder beoordeling naar de bank.

## Status na afronding

- #480 is gemerged: de 115 verdwenen zinnen (voor de laatste verfijning) waren allemaal niet-nagekeken (alleen Vrij proberen); geen nagekeken Oefenen-zin verdween. De wg-regel geldt nu alleen als er een gezegde is gemarkeerd.
- Punt 1-3 hierboven zijn ontwerpbesluiten voor de docent, geen aantoonbare codefouten; er is niets aan de code veranderd.
- De ontleding van de 1.545 nagekeken zinnen is door AI gecontroleerd, niet door de docent. `LICENTIES.md` is hierop gecorrigeerd.
- CC0: 50 (bronbestand) tegen 33 (`data/`) is niet individueel nagegaan; zie `corpus/LICENTIES.md`.
