# Publicatievoorbereiding #99 — controleerbare tussenstand (18 november 2026)

Deze inventaris is gebaseerd op de actuele GitHub-bestanden op `main`, niet op een bevestigde live publicatie. Het is **geen** volledige privacy- of beveiligingsaudit.

## Vastgesteld in de code

| Onderdeel | Bevinding | Nog nodig |
| --- | --- | --- |
| Homepagefooter | `site/index.html` heeft links naar Over Oefenlab, Voor docenten, Disclaimer & privacy en Contact, plus een element `#siteversie`. | Controleer zichtbaarheid en mobiele weergave in een echte browser. |
| Disclaimer | `site/disclaimer.html` bestaat met educatief gebruik, auteursrecht, privacy, externe links en de beperkte Straling-toestemming. | Controleer juridische formulering en hostingfeiten; niet als volledige verklaring presenteren. |
| Privacy | Disclaimer vermeldt browseropslag en mogelijke hostinglogs en noemt expliciet dat de technische controle nog niet af is. | Sitebrede inventarisatie van localStorage, sessionStorage, IndexedDB, cookies, externe scripts, netwerkverzoeken, analytics en hostinglogs. |
| Siteversie | `site/homepage.js` vraagt uitsluitend op jtreinders.nl `versie.json` op en toont `siteversie` indien aanwezig. `site/versie.json` bestaat niet in de actuele repository. | Publicatieversie uitsluitend vaststellen uit de daadwerkelijk geslaagde deploy en de bijbehorende releasegegevens; geen PR-nummer van `main` tonen als live versie. |
| Straling | `site/natuurkunde/straling/index.html` vraagt een gemaskeerde toegangscode en noemt eigen leerlingen. | De feitelijke serverzijdige toegangsbeperking en rechthebbenden/bronvermeldingen afzonderlijk controleren; geen publieke vrijgave afleiden uit de les-toestemming. |
| Labfooters | `site/terug.js` maakt een teruglink, maar is geen gedeelde footermodule. De homepagefooter bewijst geen sitebrede footer. | Inventariseer de labs en kies een oplossing die schermvullende simulaties niet verstoort. |

## Uitvoeringsgrenzen

- Geen automatische publicatie, secrets of hostinginstellingen wijzigen.
- Geen stellige claim dat geen gegevens worden opgeslagen zolang de audit ontbreekt.
- Geen versie in de publieke footer afleiden uit ongepubliceerde merges.
- Straling: toegang en auteursrechtelijke beperkingen handhaven; geen algemene verspreiding veronderstellen.
- Issue #99 pas afsluiten na browsercontrole, privacy-/hostingcontrole en verificatie van de werkelijk gepubliceerde versie.

## Vervolg

1. Voer een reproduceerbare code- en browseraudit van opslag, cookies en externe verzoeken uit.
2. Verifieer hostinglogs en daadwerkelijk gepubliceerde `versie.json` via de publicatiebeheerder.
3. Beoordeel de footer op representatieve labs (desktop, mobiel, fullscreen) en voer pas daarna gerichte aanpassingen door.
4. Documenteer en test de publicatieversieconventie en de evaluatiemijlpalen van #100, zonder automatisch SemVer in te voeren.
