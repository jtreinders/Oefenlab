# Buffers 6 vwo — ontwikkelversie v1.2

Gebaseerd op v1.0, alle uitleg, experimenten, opgaven en rekentests behouden.

## Deze ronde
- Acht schematische 2D-structuurtekeningen voor de zuur- en basevorm, inclusief markering van het afgestane proton; `structuren.mjs`.
- Het formulevak onderscheidt nu de numerieke evenwichtsberekening, algebraïsche evenwichtsrelatie en de bufferbenadering op basis van bereiding. Niet langer wordt de bufferbenadering als exacte uitkomst gepresenteerd.
- Drie tests voor de structuurcatalogus toegevoegd; 73/73 Node-tests geslaagd (25 oktober 2026).

## Openstaande blokkades voor publicatie
- BINAS-editie en bronwaarden (Kz/pKz, temperatuur) nog verifiëren.
- Polyprotische fosfaat- en carbonaatsystemen gebruiken slechts een geselecteerde dissociatiestap; daarvoor is het model onvoldoende als volledige kwantitatieve voorspeller.
- Het 2D-model is didactisch schematisch, met onvolledige resonantiestructuren; geen formele structuurvalidatie door externe chemische structuurtool.
- Browsertests konden niet plaatsvinden: Chromium geeft `net::ERR_BLOCKED_BY_ADMINISTRATOR` op lokale bestanden.
- Geen GitHub-codeupload, merge of publicatie in deze ronde. Ontwerp-PR #196 blijft draft.

## Uitvoeren
Vanuit `site/scheikunde/buffers`: `node --test *.test.mjs`.
Alleen `site/` wordt gepubliceerd op Plesk. Voor GitHub-integratie bronbestanden en sitebestanden conform `AGENTS.md` indelen en de bestaande website-elementen verbinden.

## v1.2 — evenwichtscorrectie (25 oktober 2026)
- Fosfaat: H3PO4, H2PO4−, HPO4²−, PO4³− worden simultaan berekend met een volledige concentratie- en ladingsbalans.
- Carbonaat: H2CO3, HCO3−, CO3²− worden simultaan berekend. **Geen open CO₂-systeem**; gasuitwisseling en de omzetting tussen opgelost CO₂ en werkelijk H2CO3 zijn niet als aparte kinetische/thermodynamische stappen gemodelleerd.
- Tegenionen bij bereiding en toegevoegd sterk zuur/base tellen mee in de ladingsbalans.
- Bestaande test voor componentenbalans uitgebreid zodat ook overige protolysevormen worden meegeteld. Drie tests extra; 76/76 geslaagd.
- pKz-getallen zijn **voorlopige referenties** en nog niet met de editie van BINAS van JT vergeleken. Dit blokkeert publicatie.
- Echte browsertest ontbreekt; ZIP is geen gemergede GitHub-versie.

## v1.3 — broncontrole en didactische precisering
- BINAS-waarden zijn nog niet aan de editie van de docent getoetst. De getallen zijn dus voorlopige referenties; er worden geen claims gemaakt dat ze exact de BINAS-tabel volgen.
- Koolzuur: pKz1 ≈ 6,35 is de *schijnbare* pKz voor CO₂(aq) + H₂CO₃ samen, niet uitsluitend H₂CO₃. De rekenkern en uitleg benoemen dit nu expliciet. Gesloten systeem, zonder CO₂-gasuitwisseling.
- Een aanvullende automatische test controleert de vermelding.
- Browsercontrole en upload naar GitHub blijven open.
