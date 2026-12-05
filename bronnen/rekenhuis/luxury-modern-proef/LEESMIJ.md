# Luxury & Modern: afgeschermde kamerproef met afwerkingswinkel

Acht vloervoorwerpen en één losse wanddecoratie op een 6×6-spelraster, plus
een koopbaar raam met stijlgebonden stadsuitzicht. Marmer, messing, donker
walnoot en blauw fluweel. Het dekbed heeft zachte contouren, echt stofvolume,
zichtbare stiksels en diepe tinten.

- Start met 70 proefmunten; het vaste bronzen raam kost 32, de wandkunst 18.
  Niets gebruikt echte voortgang, catalogus of gebruikerssaldo.
- Een voorbereid paneel vult de positie vóór aankoop. Na aankoop verschijnt
  het raam met stadsuitzicht in de vaste linker buitenwand, zonder draaiknop.
- Wandkunst is apart koopbaar, vlak in de rechterwand, te verplaatsen langs
  die wand maar niet vrij draaibaar. Koopknoppen en model voorkomen dubbelaankoop.
- De onafhankelijke winkelmodule accepteert ramen, decoratie en vaste
  afscheidingen; andere stijlen kunnen eigen artikelen en afmetingen toepassen.
  Deze PR implementeert de winkel alleen in Luxury.
- 36 gedetailleerde animatievrije sprites, 33 bruikbare standen en vier vloerankers.
- Test: node bronnen/rekenhuis/luxury-modern-proef/controleer-luxury.mjs.
  Afspelen via een lokale HTTP-server vanuit de checkout-root:
  bronnen/rekenhuis/luxury-modern-proef/index.html.
- In Chrome saldo 70 → 38 → 20, vensteropening, gekocht-status, ontbrekende
  draaiknop bij wandkunst, wandblokkeerfunctie, verplaatsen en drie meubels in
  vier standen gecontroleerd. Beelden vóór en na aankoop vergeleken.
- Duidelijk afzonderlijke proef; geen wijzigingen aan site/.
