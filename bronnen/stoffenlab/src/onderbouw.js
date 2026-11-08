/* ============================================================
   ONDERBOUW (klas 1-2, Nova NaSk 1-2 vmbo-KGT hoofdstuk 2 Stoffen)
   Alleen in het Stoffenlab (tag :o in apps.js). Een onderbouw-onderdeel (ovw, oeig, …) gebruikt de
   opgaven, Vrij proberen en Uitleg van het vmbo-onderdeel waar het naar verwijst (ONDER_ALIAS in core.js).
   De opgaven krijgen daarom altijd niveau 'vmbo' mee: zo blijven ze precies gelijk aan die van vmbo.
   Nieuwe onderdelen die alleen bij de onderbouw horen, staan ook in dit bestand.
   ============================================================ */
for(const [o,b] of Object.entries(ONDER_ALIAS)) if(!GEN[o]) GEN[o]=(sup)=>GEN[b](sup,'vmbo');
