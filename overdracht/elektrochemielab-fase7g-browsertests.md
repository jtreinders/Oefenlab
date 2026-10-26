# Daniellcel fase 7g – browsercontrole en animatiebediening

## Uitgevoerd in PR #201
- `daniellcel-prototype.html`: select voor animatiesnelheid 0,5×, 1×, 2×. Beweging van elektronen, K⁺ en Cl⁻ schaalt met één snelheid; reset herstelt 1×.
- De prefers-reduced-motion-instelling reageert nu ook wanneer de gebruiker deze tijdens de sessie wijzigt. Bij verminderde beweging stopt animatie, blijft de afbeelding statisch en wordt afspelen uitgeschakeld.
- `daniellcel-design.css`: toegankelijke styling en focusindicator voor snelheidskeuze.
- `browser_smoke.py`: concrete Playwright Chromium test via lokale HTTP-server. Controleert bij 1440×900 en 390×844 o.a. juiste halfreacties, bronspanning, play/pauze, foute halfreactie, reset en JavaScript-fouten; daarnaast reduced-motion.

## Uitvoeren (vanaf repo-hoofdmap)
```bash
python -m pip install playwright
python -m playwright install chromium
python bronnen/elektrochemielab/browser_smoke.py
```
Vereist Python en Playwright. Start uitsluitend een localhost HTTP-server. **Er zijn geen screenshots in deze test opgenomen**: maak voor visuele acceptatie afzonderlijk screenshots van werkende toestand en mobile viewport.

## Verificatie en beperkingen
JavaScript syntactisch gecontroleerd op de GitHub-bestanden en de bronspanning in `redoxkern.mjs` nagekeken (`formatVoltage` levert `1,10 V`). De Playwright-test is toegevoegd, maar **niet vanuit een volledige en actuele checkout uitgevoerd**, omdat die niet lokaal beschikbaar is via de huidige omgeving. Dit is geen groene browserbevestiging en PR #201 moet concept blijven.

## Volgende stap (Codex geschikt)
Laat een coding-agent met repo-checkout daadwerkelijk de browser-smoke uitvoeren, screenshots van de live DOM/animaties maken en wijzigingen aan de SVG toetsen aan de goedgekeurde visuele referentie. Corrigeer echte rendering-, overflow- en interactiefouten. Daarna CI en exameninhoud review.
