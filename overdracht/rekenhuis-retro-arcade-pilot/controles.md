# Uitgevoerde controles — 8 november 2026

| Controle | Werkelijk resultaat |
|---|---|
| Catalogus tegen actuele main | Opnieuw opgehaald bij oplevering: `68ea0e0c2450a38287a382d91d00943531fc9df9`. Geen verschil in config, world-projectie, renderer of visual-resolver met de onderzoeksbranch. Geen rebase/merge uitgevoerd. |
| Geëvalueerde 3D-geometrie | Vier identieke lokale geometriehashes; vier gegronde voetpads; volledige bounds binnen 2 × 1 / 1 × 2; vloeranker (640,720) bronpixels. |
| Projectie | Gemeten bronstappen (+160,+80)/(−160,+80); op spelcanvas (+40,+20)/(−40,+20). Elevatie 30°, vaste orthografische camera. |
| Afkeur behouden | Vier eerste camera-renders en vier renders vóór knob-clearance-correctie; scene-metingen en oorspronkelijke boundsfout bewaard. |
| Exports | 48 PNG/WebP-bestanden, 1280/640/320, objecten en echte schaduwen apart. Alle teruggedecodeerde RGBA-pixels gelijk aan de exportinvoer. Vast sRGB-profiel. |
| Objectalpha | Alle objectexportbuitenranden geheel transparant. Geen objectclipping aangetroffen. Technische randmeting sluit visuele antialiasingfouten niet volledig uit. |
| Schaduwalpha | **Afgekeurd:** maximum alpha op buitenrand 9–50 (schaal 0–255, afhankelijk van view/resolutie). Geen drempelmasker of retouche toegepast. |
| Exportherhaling | 48/48 bestandshashes byte-identiek uit dezelfde opgeslagen raw en hetzelfde opgeslagen kleurprofiel. Geen nieuwe AI-generatie of Blender-herbouw als reproduceerbaarheidstest geclaimd. |
| Browser | 390/768/1280 breed, hoogte 900, DPR 1, Chromium 156. Vier rotaties per breedte; 12 kameruitsneden en drie volledige paginacaptures. Geen overloop, ontbrekende HTML-/SVG-beelden, externe verzoeken of pagina-/HTTP-fouten. |
| Screenshotbeoordeling | Mobiele kamer en volledige mobiele vergelijking daadwerkelijk bekeken, evenals vier renders en de AI/3D-vergelijking. 3D-materialen/licht halen de referentie niet. |
| Rekenhuis-modelsuite | 101/101 geslaagd, circa 131,7 seconden. Geen volledige nachtelijke browsermatrix gedraaid. |
| Algemene controle | `python3 tools/controleer.py`: 121 HTML-bestanden, geen fouten; één bestaande Meetlab-waarschuwing (*Zo leer je dit*). |
| Python-bronnen | Alle scripts compileerbaar. |
| Scope | Uitsluitend `bronnen/rekenhuis/retro-arcade-pilot/` en `overdracht/rekenhuis-retro-arcade-pilot/`. Geen site/catalogus/saves/workflows gewijzigd. |

Eerste Playwright-defaultstart mislukte omdat het verwachte headless-shell-bestand ontbreekt. De reeds beschikbare `/usr/bin/chromium` werkte; alle gerapporteerde screenshots zijn daarmee echt gemaakt. Geen browserinstallatie nodig.

Geen onafhankelijke visuele beoordeling, fysieke telefoon/tablet, Safari, productie-interactie, performancebenchmark of bewezen schaalbare tweeroutenmethode. Route B blijft geblokkeerd wegens ontbrekende geometry/depth/normal-conditioning. Eindbesluit: **NO-GO voor opschaling**.
