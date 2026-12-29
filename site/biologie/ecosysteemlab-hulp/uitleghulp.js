/* Hulpteksten bij Uitleg van Ecosystemen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   De sleutel is de id van de stap: data-hulp in bron/shell.html, en keten-1, keten-2 en keten-3 voor de voedselketen in bron/app.js. */
window.HULP_ECOSYSTEMEN = {
  'spel': { geen: 'legt uit hoe het spel werkt' },
  'keten-1': { geen: 'benoemt de eerste schakel' },
  'keten-2': {
    snap: '<p>Veel mensen tekenen de pijl <b>verkeerd om</b>, van de eter naar het eten. Lees de pijl daarom als “wordt gegeten door”:</p><p class="uh-som">wortel → haas → arend</p><p>De wortel wordt gegeten door de haas. De haas wordt gegeten door de arend. Zo kan de pijl maar één kant op.</p>'
  },
  'keten-3': { geen: 'zelfde regel als in de stap ervoor' },
  'web-lezen': { geen: 'noemt de groepen; de pijl is uitgelegd bij de voedselketen' },
  'tien-procent': {
    snap: '<p>Waar blijft de rest van de energie? Het dier gebruikt die zelf, om te bewegen en warm te blijven. Een deel gaat ook weg met de poep.</p><div data-uh-anim="eco-tien"></div><p>Dit voorbeeld rekent met de vuistregel van 10%.</p>'
  },
  'verzadiging': { geen: 'gewone woorden; vol zitten en honger ken je zelf' },
  'schuifjes': { geen: 'zegt per schuifje wat het doet' },
  'kringlopen': {
    snap: '<p>Bij een kringloop komt er niets bij en raakt er niets op. De deeltjes worden steeds <b>opnieuw gebruikt</b>, zoals legosteentjes.</p><div data-uh-anim="eco-lego"></div><p>In het echt zijn de steentjes koolstof en stikstof.</p>',
    voorkennis: [{ naar: 'fotosynthese/fotosyntheselab.html', tekst: 'Fotosynthese', waarom: 'Daar zie je hoe een plant CO₂ opneemt en er suiker van maakt.' }]
  },
  'zuurstof': {
    snap: '<p>Algen maken toch juist zuurstof? Ja, zolang ze leven en <b>licht</b> krijgen. Dat is bovenin het water.</p><p>Op de bodem is het donker. Daar maakt bijna niets nieuwe zuurstof. In een warme, rustige zomer mengt het water boven en onder nauwelijks. Wat onderin op is, wordt dan niet aangevuld.</p>'
  },
  'weide-sloot': { geen: 'beschrijft dit leefgebied; de begrippen staan bij de stappen hierboven' },
  'model': { geen: 'achtergrond bij het rekenmodel' },
  vervolg: [
    { naar: 'simmier/index.html', tekst: 'Simmier', waarom: 'Bestuur zelf een mierenkolonie die voedsel zoekt.' },
    { naar: '../scheikunde/broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je wat er gebeurt als er te veel CO₂ in de lucht komt.' },
    { naar: 'kringlopen/index.html', tekst: 'Kringlopen en omslagpunten', waarom: 'Voor havo en vwo: daar reken je aan koolstof en stikstof.' }
  ]
};
