# Inventarisatie vakinhoudelijke kwaliteitsbewaking

Stand 14-11-2026, main `30122742`. Alleen lezen en draaien van bestaande tests; geen inhoudelijke wijzigingen.
Uitkomsten van de bron-outputcontrole staan in [BRON-OUTPUT-CONTROLE.md](BRON-OUTPUT-CONTROLE.md).

## Testresultaten (lokaal, geen browser)

| Test | Resultaat | CI |
|---|---|---|
| `node --test bronnen/rekenlab/tests/model.test.mjs` | 358/358 | `rekenlab.yml` |
| `sh bronnen/rekenlab/tests/snel.sh`, `bouw-browser.py --check` | geslaagd (81 browsermodules) | `rekenlab.yml` |
| `node bronnen/toetslab/tests/vergelijkingen.cjs` | geslaagd (110.000 instanties, 112.560 tekstorakels, 800 foutmodellen afgewezen) | nee |
| `node bronnen/toetslab/tests/krachten.cjs` | geslaagd (136.000 instanties, 92.000 orakels, 1.120 foutmodellen) | nee |
| `node bronnen/toetslab/tests/talen-antwoorden.cjs` | is een referentiebestand, geen zelfstandige test; wordt gebruikt door `talen.cjs` | nee |
| `node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs` | 5/5 | nee |

## Per applicatie

| | Rekenlab | Vergelijkingen oplossen | Toetslab | Grammaticalab |
|---|---|---|---|---|
| Generatoren | `generate()` in `site/wiskunde/rekenlab/generators.mjs`, `generators-v2.mjs`, `skills.mjs` (v1, v2 A/B/C, procent, verhoudingen, decimalen, lezen, gehele getallen, precisie) | `bronnen/vergelijkingen/gen.js` (`genEq`, `twoStep`, …); `kwadratische-methodekeuze/generator.js`; Toetslab-modellen 04–06 | Algebra- en krachtenmodellen (`src/modellen/`), vraagbanken `src/banken/*.vragen.js` (handmatig geschreven) | Geen generator: geannoteerde zinnenbank (`zinnen-1F/2F/3F.js`, gebouwd met `bouw_bank.py`) |
| Onafhankelijke controle | `oracle-integers/reading/ratios/v2.mjs`, historische fixtures; niet voor elke familie aangetoond | Methodekeuze: `solve`/`evaluate` + substitutie; Toetslab: eigen breuken en shunting-yard-orakel op getoonde tekst | Orakels voor vergelijkingen en krachten, foutmodellen; talenbanken alleen antwoordreferentie | Interne consistentie van annotaties; geen onafhankelijke taalkundige controle |
| Grensgevallen | tiers 1–5, ongeldige seeds/varianten, afronden, rest, breukschrijfwijze | discriminant <0/0/>0, dubbele wortel, volgorde, 64 min/max-patronen, negatieve/gebroken coëfficiënten | 1.000 seeds per jaar/niveau, filtercombinaties, nulvector, toleranties | alle niveaus en onderwerpen, minimale banken, interpunctie, ontbrekende afhankelijkheden |
| Mogelijk gemist | Generator en orakel met dezelfde verkeerde interpretatie; zeldzame seeds; dubbelzinnige formulering | Orakel evalueert lineair slechts op x=0,1,2; kwadratische suites en lineaire generator niet beoordeeld; zwevende komma bij extreme coëfficiënten | Verkeerde context of eenheid die consistent is gecodeerd; inhoud van de overige banken (o.a. biologie, talen) niet geverifieerd | Consistent maar fout geannoteerde zin; alleen exacte bronzin-uitsluiting; geen balans per onderwerp |
| Docent nodig | niveau-opbouw, hints, context, afleiders | gekozen methode, hints, moeilijkheidsopbouw | afleiders, deelpunten, toleranties, contexten, niveau | juistheid analyses, niveau, onderwerpdekking; *Vrij proberen* bevat niet-beoordeelde zinnen |

Beperking: de inventarisatie is gebaseerd op een leesronde van bronbestanden en testkoppen; de kwadratische-vergelijkingensuites (`bronnen/kwadratische-vergelijkingen`) en de lineaire generator zijn niet inhoudelijk doorgelezen.

## Geprioriteerd voorstel

1. **CI voor bestaande orakeltests** (Toetslab `vergelijkingen.cjs`/`krachten.cjs`, Grammaticalab, vier `--check`s). Weinig werk, grote winst; vraagt toestemming voor wijziging van workflows.
2. **Toetslab-banken: antwoordsleutelvalidator voor alle banken** (unieke opties, precies één juist antwoord, niet-lege teksten, koppel-/volgordeparen), uitbreiding van het bestaande bankvalidatiepatroon naar de handmatige banken.
3. **Vergelijkingen: uitbreiding orakel** met meer testpunten (bv. 7 vaste + willekeurige) en een substitutiecontrole voor alle gegenereerde oplossingen, ook in de lineaire generator en de kwadratische oefeningen.
4. **Rekenlab: tweede interpretatie** (onafhankelijk geschreven orakel door een andere agent of op papier) voor de families zonder orakel; zoek systematisch naar dubbelzinnige antwoorden over veel seeds.
5. **Grammaticalab: steekproef door docent** op de niet-beoordeelde zinnen, plus statistische balanscontrole per onderwerp en niveau.
6. **Docentbeoordeling** van afleiders, hints, toleranties en niveau-opbouw, gebundeld per app in een korte checklist; dit blokkeert geen merge.

## Advies eerste kwaliteitsronde

Begin met stap 1 en 2 (automatisering en antwoordsleutelvalidatie): ze vragen geen didactische besluiten en vangen de goedkoopste fouten. Doe daarna Vergelijkingen (stap 3) omdat daar al de sterkste orakelinfrastructuur staat.
