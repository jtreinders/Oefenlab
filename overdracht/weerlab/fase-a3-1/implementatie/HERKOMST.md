# Beeldherkomst en registratie

Nieuwe beeldgeneraties voor deze opdracht, 28 oktober 2026. De ongewijzigde originelen staan in `originelen/`, inclusief metadata. Geen externe beeldbron of nieuwe bibliotheek naar de site gekopieerd.

| Origineel | Generatie | Instructie / referentie |
| --- | --- | --- |
| `begroeiing-atlas.png` | `exec-97068a81-3954-461b-a8a1-c18249012baa.png` | Transparante atlas met eik, beuk, spar, den, struik, alpengras, rotsen en duingras. Eigen goedgekeurd concept A als stijlreferentie. |
| `relief.png` | `exec-06b7cc55-eeb6-4cf1-b608-94fe7428ec20.png` | Transparante geschilderde terreinstrook zonder bomen, water, lucht, sneeuw, tekst of pijlen. Eigen registratiegids plus concept A als invoer. |
| `registratiegids.svg` | Nieuwe vectorregistratie in deze opdracht | Ligging van kustvlakte, dal, ruggen en toppen; alleen invoer voor de generatie, geen productiebeeld. |

De atlasgeneratie volgde de gevraagde gelijke rijen niet exact. De renderer gebruikt daarom de werkelijke rijgrens op 64% van de beeldhoogte; vier kolommen per rij. Er worden geen bomen meegerekt met de berg. De terreingeneratie volgde de contourregistratie globaal: de export/renderer registreert brongebied `(100,140,1572,684)` op `(390,140,1210,620)`. Buiten die zone komen lucht, zee, kustvlakte en bodem uit eigen lagen. Alpha-contour: eerste pixel met alpha ≥160, iedere acht bronpixels. `export-assets.cjs` reproduceert de WebP's en contourdata uit de bewaarde originelen (Sharp nodig; dezelfde omgeving als eerdere assetexports).

Reliëf wordt WebP kwaliteit 90, atlas kwaliteit 88; geen nieuwe CDN of runtime-afhankelijkheid. Bestaande bodem- en weerassets behouden hun eerdere A1/A2-herkomst. Zonlicht is geschilderde/decoratieve belichting, geen stralingsmodel. Witte rotsaccenten zijn geen permanente sneeuwvoorraad. De oorspronkelijke concepten blijven apart en ongewijzigd bewaard.

De generatie zelf is niet bit-identiek reproduceerbaar. De bewaarde originelen en geregistreerde exports zijn dat met dezelfde exportversie wel. `manifest.json` bevat SHA-256, afmetingen en omvang van de nieuwe beeldbestanden en de contourregistratie. De statische Canvas-renders worden in de browser opgebouwd en niet als vaste achtergrond gepubliceerd.
