# Lab-sjabloon

Een klein, werkend lab in de Oefenlab-labstijl (zie `LABSTIJL.md` in de root).
Gebruik het als startpunt voor een nieuw lab of als voorbeeld bij het ombouwen van een bestaand lab.

**Bekijken:** start in de root van de repository `python3 -m http.server 8000` en open
`http://localhost:8000/bronnen/lab-sjabloon/`.

**Wat erin zit**
- kop met titel (Kalam), losse tabknoppen *Oefenen · Vrij proberen · Uitleg* en *Zo leer je dit*;
- werkblad links, beeld rechts (plakkend); op de telefoon beeld bovenaan, klein tijdens een vraag;
- Oefenen: leerpad met drie niveaus, rondes van 6 (5 foutloos = beheerst), adaptieve hulp met stipjes,
  een vraag in twee stappen, feedback met ✓/✗, resultaatscherm, voortgang in `localStorage`;
- Vrij proberen: "geen opgaven en geen score", opvallende keuzelijst met ← →, voorspellen (mag overslaan), telling;
- Uitleg: Stap voor stap met stipjes, Vorige/Volgende/Speel alles af, pijltjestoetsen; het beeld loopt mee;
- het deeltjesvat uit `site/gedeeld/deeltjes.js`, met H⁺/H₃O⁺-schakelaar, pauzeknop en legenda;
- ?-knopje en het ingeklapte blok *Voor de docent*.
- Het beeld reageert pas nadat de leerling stap 1 goed heeft: zo verklapt het geen antwoord.

**Omzetten naar een echte app**
1. Kopieer `index.html` naar `site/<vak>/<naam>.html`.
2. Vervang `../../site/gedeeld/` door `../gedeeld/` (drie keer).
3. Zet vlak boven `</body>`: `<script src="../terug.js" defer></script>`.
4. Pas `data-vak`, titel, `APP` (voorvoegsel voor `localStorage`) en de inhoud aan.
5. Laat de link *Zo leer je dit* alleen staan als het lab in `site/leren/labs.js` staat.
6. Draai `python3 tools/controleer.py`.
