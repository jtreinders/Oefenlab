# Rekenlab in een losse rekenpagina

[Voorbeeldpagina: Rekenen, Breuken](voorbeelden/breuken.html). De pagina heeft een eigen titel en toont alleen breuken optellen en plaatsen op een getallenlijn.

## Link naar een vaardigheid

Gebruik bijvoorbeeld `wiskunde/rekenlab/index.html?module=B&vaardigheid=b.add&tab=oefenen`. Alle parameters zijn optioneel. Gebruik bij `module` een modulecode uit `skills.mjs` of `all`, en bij `vaardigheid` een runtime-ID uit datzelfde bestand. Een geldige vaardigheid kiest zo nodig haar eigen module. De tabwaarden zijn `oefenen`, `vrij` en `uitleg`. Onbekende waarden veranderen de beginselectie niet. Een link stelt de keuze in en start zelf geen opgaven.

## Inbouwen

Gebruik één Rekenlab per HTML-pagina. De functie vult het opgegeven element met dezelfde interface als `index.html`. Geef een titel en minstens één bestaand runtime-ID op. Andere teksten buiten het element blijven onderdeel van je eigen pagina. De voorbeeldpagina bevat de volledige HTML, inclusief laadmelding, foutmelding en teruglink. Voor een pagina direct onder `site/wiskunde/` gebruik je deze import:

```html
<main id="rekenen"></main>
<script type="module">
 import {mountRekenlab} from './rekenlab/browser/onderdeel.js';

 await mountRekenlab(document.getElementById('rekenen'), {
  titel: 'Rekenen, Breuken',
  vaardigheden: ['b.add', 'rk.g.025']
 });
</script>
```

Pas het relatieve importpad aan als de pagina in een submap staat. De webpagina importeert de gebouwde `.js`-versie zodat ook statische hosts zonder MIME-type voor `.mjs` de module kunnen laden. Na bronwijzigingen maakt `python3 bronnen/rekenlab/bouw-browser.py` de browserbestanden opnieuw.

Het onderdeel begint in Vrij proberen en accepteert dezelfde URL-parameters. Een oefenreeks blijft binnen de vaste set. Adaptieve voorvaardigheden kunnen worden aangeboden als ze in die set zitten. Oefenen, Vrij proberen en Uitleg houden de invoer in de geopende pagina bij tabwissels vast.

Open de pagina via HTTP(S) op dezelfde origin als Rekenlab en Rekenhuis. Dezelfde opslag bewaart niveaus en voortgang. Er kan één oefenreeks tegelijk lopen. Een reeks uit dit onderdeel kan je hier of in Rekenlab hervatten. Bij een reeks van buiten deze selectie kun je Vrij proberen en Uitleg gebruiken, en via de link de reeks in Rekenlab voortzetten of stoppen. Een afgeronde reeks wordt via de bestaande ontvangstpagina aan hetzelfde Rekenhuis doorgegeven. De ontvangstbevestiging toont hoeveel munten je hebt verdiend.

## Vakuitleg toevoegen

Voeg in `uitleg/getallen.mjs`, `uitleg/verhoudingen.mjs`, `uitleg/meten.mjs` of `uitleg/verbanden.mjs` een vermelding toe onder het onveranderde runtime-ID. Gebruik `titel`, `uitleg`, `voorbeeld` en `valkuil` als gewone Nederlandse tekst. Zie `rk.g.025` in `uitleg/getallen.mjs`. De algemene tekst ‘Zo werkt het’ is beschikbaar bij vaardigheden waarvoor nog geen vakuitleg met voorbeeld is.

Bij basisrekenen staat `voorkennis` vóór de uitleg. Zet de uitwerking in `stappen` als lijst met teksten. Gebruik `oefenen` om aan te geven welke opgaven en niveaus aansluiten, en `toepassen` en `herhalen` voor een korte toepassings- en herhaalopdracht. Zie `rk.g.008` voor een voorbeeld.

De knop *Ik snap het nog niet* onder het voorbeeld haalt zijn tekst uit `uitleg/hulp.mjs`. Zie `bronnen/uitleghulp/README.md`, *Een rekenlab*.

De beelden van de stappenspeler staan in `uitleg/beelden-*.mjs`. Besluit JT 27-12-2026: ze worden uitgebreider en laten de handeling zelf zien. De eisen staan in `bronnen/uitleghulp/README.md`, *Animaties in Rekenen* (#2455).

Het optionele veld `animatie: {bron, titel}` verwijst naar een lokale video, bijvoorbeeld `uitleg/breuken.webm`, gerekend vanaf de Rekenlab-map. De leerling start en pauzeert de video zelf. De tekst en het voorbeeld beschrijven de rekenstappen ook zonder video.
