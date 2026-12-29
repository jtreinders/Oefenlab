/* Hulpteksten bij Uitleg van Cellen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   De sleutel is de id van de stap in cellen-uitleg.js. Gewoon script, net als de andere bestanden van dit lab. */
window.HULP_CELLEN = {
  'inzoomen-cellen': { geen: 'inleiding met een verhaal' },
  'inzoomen-van-groot-naar-klein': {
    snap: '<p>Vergelijk het met een boek. Een boek bestaat uit hoofdstukken. Een hoofdstuk uit bladzijden. Een bladzijde uit woorden. Een woord uit <b>letters</b>.</p><p>Jij bent het boek. De cellen zijn de letters. Alles daartussen is steeds een groepje van iets kleiners.</p>'
  },
  'inzoomen-orgaan': { geen: 'noemt voorbeelden; het beeld laat ze zien' },
  'inzoomen-weefsel': {
    snap: '<p>Wat is het verschil met een orgaan? Denk aan een huis. Een <b>muur</b> bestaat uit allemaal dezelfde stenen. Dat is als een weefsel: allemaal dezelfde cellen.</p><p>Een <b>kamer</b> bestaat uit muren, een vloer en ramen. Dat is als een orgaan: verschillende weefsels samen, met één taak.</p>'
  },
  'inzoomen-planten': { geen: 'zelfde opbouw als bij de mens; het beeld laat het zien' },
  'inzoomen-eencellig': {
    meer: '<p>Heeft een olifant grotere cellen dan een muis? Bijna niet. De meeste cellen zijn ongeveer <b>even groot</b>. Een olifant heeft er alleen veel meer.</p><p>Een cel kan ook niet zomaar groter worden. Voedsel en zuurstof moeten van buiten naar het midden. In een heel grote cel duurt dat te lang.</p>'
  },
  'cel-dierlijk': {
    snap: '<p>Zie de cel als een fabriek:</p><ul><li>Het <b>celmembraan</b> is het hek met de poort. Niet alles mag naar binnen.</li><li>Het <b>cytoplasma</b> is de hal waar het werk gebeurt.</li><li>De <b>celkern</b> is het kantoor. Daar liggen de instructies.</li></ul>'
  },
  'cel-planten': {
    meer: '<p>Krijgt een plant te weinig water, dan hangt hij slap. Dat komt door de <b>vacuole</b>. Een volle vacuole duwt tegen de celwand, zoals lucht in een fietsband.</p><p>Loopt de vacuole leeg, dan valt die druk weg. Leg je slappe sla in koud water, dan wordt hij weer knapperig.</p>'
  },
  'cel-verschillen': { geen: 'zet de verschillen al kort naast elkaar' },
  'cel-korrels': {
    meer: '<p>Waarom wordt een groene tomaat rood? In de groene tomaat zitten bladgroenkorrels. Bij het rijpen <b>veranderen</b> die in kleurstofkorrels.</p><p>Zo laat de plant zien dat de vrucht rijp is. Dieren eten hem op en verspreiden de zaden.</p>'
  },
  'cel-echte-cellen': { geen: 'heeft al een vergelijking met een controlevraag' },
  'cel-mitochondrien': {
    snap: '<p>Verbranding in een cel gaat <b>zonder vuur</b>. Er komt wel energie vrij uit glucose, maar heel langzaam en in kleine beetjes.</p><p>Die energie gebruik je om te bewegen, te groeien en warm te blijven. Daarom adem je: je mitochondriën hebben zuurstof nodig.</p>'
  },
  'microscoop-beter-kijken': { geen: 'de schaal in het beeld laat het zien' },
  'microscoop-onderdelen': {
    snap: '<p>Twee namen lijken op elkaar. Zo onthoud je ze:</p><ul><li>Het <b>oculair</b> zit bij je <b>oog</b>. Een oculist is een oogarts.</li><li>Het <b>objectief</b> zit bij het <b>object</b>: het ding dat je bekijkt.</li></ul><p>Je kijkt dus van boven naar beneden: oog, oculair, objectief, object.</p>'
  },
  'microscoop-vergroting': {
    snap: '<p>Waarom keer, en niet plus? De eerste lens maakt een streepje van 1 mm bijvoorbeeld 3 keer zo groot: 3 mm. De tweede lens vergroot <b>dat beeld</b> nog eens 5 keer: 15 mm.</p><p>Samen is dat 3 × 5 = 15 keer. Met plus zou je op 8 uitkomen, en dat klopt niet.</p>'
  },
  'microscoop-preparaat': {
    snap: '<p>Waarom moet het zo <b>dun</b> zijn? Het licht komt van onderen en moet erdoorheen. Houd één vel papier voor een lamp: je ziet licht. Houd er een boek voor: het blijft donker.</p><p>In een dik stuk liggen ook veel cellen boven op elkaar. Dan zie je ze niet los van elkaar.</p>'
  },
  'microscoop-scherpstellen': {
    snap: '<p>Waarom begin je met het <b>kleinste</b> objectief? Je ziet dan een groter stuk van het preparaat. Je vindt je cellen veel sneller.</p><p>Een groot objectief komt heel dicht bij het glaasje. Draai je dan aan de grote schroef, dan kan het glaasje breken.</p>'
  },
  'klein-bacterien': { geen: 'noemt voorbeelden' }, 'klein-bouw': { geen: 'het beeld laat het zien' }, 'klein-schimmels': { geen: 'noemt voorbeelden' }, 'klein-eencelligen': { geen: 'noemt voorbeelden' },
  'klein-virussen': {
    snap: '<p>Zie een virus als een <b>recept zonder keuken</b>. Op het recept staat hoe je nieuwe virussen maakt. Maar het virus heeft geen pannen en geen fornuis.</p><p>Daarom dringt het een cel binnen. De cel volgt het recept en maakt nieuwe virussen. Buiten een cel gebeurt er niets.</p>'
  },
  'klein-hoe-groot': { voorkennis: [{ naar: '../../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je het omrekenen van lengtematen.' }],
    snap: '<p>Maak alles in gedachten 10 000 keer zo groot:</p><ul><li>Een <b>cel</b> van je wang is dan 60 cm: een flinke strandbal.</li><li>Een <b>bacterie</b> is dan 2 cm: een knikker.</li><li>Een <b>virus</b> is dan 1 mm: een korrel zand.</li></ul><p>Jijzelf zou dan meer dan 15 kilometer lang zijn.</p>'
  },
  'kern-dna': {
    meer: '<p>Rol je al het DNA uit één celkern uit, dan krijg je een draad van ongeveer <b>2 meter</b>. Toch past het in een kern die je zonder microscoop niet ziet.</p><p>Dat kan doordat de draad heel dun is en heel netjes is opgerold.</p>'
  },
  'kern-chromosomen': {
    snap: '<p>Een <b>chromosoom</b> is geen andere stof dan DNA. Het is DNA dat netjes is opgewonden, samen met eiwitten. Denk aan garen op een klosje.</p><p>Losse draden van 2 meter raken in de knoop. Op klosjes kun je ze eerlijk verdelen over twee nieuwe cellen.</p>'
  },
  'kern-deling': {
    snap: '<p>Waarom maakt de cel <b>eerst</b> een kopie? Stel, je hebt één recept en jullie zijn met z\'n tweeën. Scheur je het doormidden, dan heeft niemand een heel recept.</p><p>Maak je eerst een kopie, dan krijgt ieder een compleet recept. Zo krijgt elke nieuwe cel al het DNA.</p>'
  },
  'kern-worteltop': { geen: 'een kijkopdracht bij de foto' },
  'kern-specialiseren': {
    snap: '<p>Hoe kunnen cellen <b>verschillend</b> zijn met hetzelfde DNA? Twee koks hebben hetzelfde kookboek. De een maakt alleen soep, de ander alleen taart. Ze lezen andere bladzijden.</p><p>Een spiercel en een zenuwcel lezen ook andere stukken van hetzelfde DNA.</p>'
  },
  vervolg: [
    { naar: '../osmose/osmoselab.html', tekst: 'Osmose', waarom: 'Daar zie je hoe water een cel in en uit gaat.' },
    { naar: '../voortplanting/voortplantingslab.html', tekst: 'Voortplanting', waarom: 'Daar zie je hoe uit twee cellen een mens groeit.' },
    { naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Voor havo en vwo: daar zie je hoe een cel zijn DNA kopieert.' }
  ]
};
