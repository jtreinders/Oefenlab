# Franse teksten door de eeuwen

Het lab staat in `site/frans/teksten-door-de-eeuwen/`. Er is geen bouwstap.

- `inhoud.js`: twaalf fragmenten met woordhulp, vertaling en vragen. `vragen.js`: maakt de vragen. `uitleghulp.js`: de hulpknoppen bij Uitleg.
- De beelden per periode komen uit `site/frans/literatuur/beeld/` (gedeeld, met bronvermelding in `beelden.js`).
- Alleen teksten van schrijvers die vóór 1956 zijn overleden. Vergelijk een nieuw fragment woord voor woord met de bron.
- De fragmenten zijn op 26-12-2026 vergeleken met onder meer Wikisource (Perrault, La Fontaine, Apollinaire, Zola, Roland), Gutenberg (Proust) en onderwijsuitgaven (Labé, Molière, Montesquieu, Voltaire, De Gouges, Hugo).
- Test: `node --test bronnen/franse-teksten/test.mjs`
- Audio: `OEFENLAB_PIPER_STEMMEN=<map> node bronnen/franse-teksten/bouw-audio.mjs` (of `--check`).
