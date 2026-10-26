/* De tekst boven het invoerveld en de code die een leerling moet invullen om de animatie te openen.

   De tekst zelf mag je hier gewoon aanpassen.

   De toegangscode staat hier niet leesbaar in, maar onherkenbaar gemaakt. Een andere toegangscode instellen:
   1. Open in je browser:  .../natuurkunde/straling/index.html#maak=DENIEUWECODE
   2. De pagina toont de onherkenbare vorm van die code.
   3. Zet die onherkenbare vorm hieronder tussen de aanhalingstekens bij "code". */
window.STRALING_VRAAG = {
  vraag: "Voer je toegangscode in",
  code: "1ob4nke1m9xqye"
};

/* Maakt van een antwoord een code. Niet aanpassen. */
window.STRALING_CODE = function (tekst) {
  var s = 'straling|' + String(tekst).toLowerCase().replace(/\s+/g, '');
  var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
};
