/* De vraag die een leerling moet beantwoorden om de animatie te openen.

   De vraag zelf mag je hier gewoon aanpassen.

   Het antwoord staat hier niet leesbaar in, maar als code. Een ander antwoord instellen:
   1. Open in je browser:  .../natuurkunde/straling/index.html#maak=HETNIEUWEANTWOORD
   2. De pagina toont de code die bij dat antwoord hoort.
   3. Zet die code hieronder tussen de aanhalingstekens bij "code". */
window.STRALING_VRAAG = {
  vraag: "Wat is het huisnummer van jouw school?",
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
