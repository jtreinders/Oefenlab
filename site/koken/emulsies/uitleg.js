/* Mayonaise, room en schuim – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
export const WALK = [
  {id: 'nietmengen', t: 'Olie en water mengen niet', p: 'Schud je olie met water, dan krijg je druppels. Zet je de fles neer, dan komen de druppels bij elkaar. Na een tijdje drijft er een laag olie op het water. Watermoleculen trekken elkaar sterk aan. Olie doet daar niet aan mee. Olie drijft, omdat de <b>dichtheid</b> kleiner is.',
    b: {scene: 'fles', emul: false}, zie: 'De druppels stijgen op en vloeien samen.'},
  {id: 'emulsie', t: 'Een emulsie', p: 'Soms blijven de druppels wel verdeeld. Kleine druppels van een vloeistof in een andere vloeistof heten een <b>emulsie</b>. Melk en mayonaise zijn emulsies. Het licht kaatst op al die druppels alle kanten op. Daarom zie je er niet doorheen.',
    b: {scene: 'fles', emul: true}, zie: 'Met een emulgator blijven de druppels klein en los van elkaar.'},
  {id: 'emulgator', t: 'De emulgator zit op de grens', p: 'Een <b>emulgator</b> heeft twee kanten. De kop zit graag bij water. De staart zit graag bij olie. Hij gaat dus precies op de grens zitten. Zo krijgt elke druppel een laagje. De druppels kunnen niet meer samenvloeien. In eigeel zit <b>lecithine</b>. Dat is een sterke emulgator.',
    b: {scene: 'grens'}, zie: 'Alle koppen steken naar buiten, in het water.'},
  {id: 'mayo', t: 'Mayonaise: vol met druppels', p: 'Olie is dun en water ook. Toch is mayonaise stevig. Dat komt doordat er heel veel druppels in zitten. Vanaf ongeveer <b>74% olie</b> raken ze elkaar aan alle kanten. Ze zitten klem en kunnen niet meer langs elkaar. Daarom wordt mayonaise dikker als je er olie bij doet, tot er te weinig water over is.',
    b: {scene: 'mayo', olie: 150, giet: 'druppels'}, zie: 'De druppels raken elkaar. Er is bijna geen ruimte meer.'},
  {id: 'schiften', t: 'Schiften', p: 'Giet je de olie er te snel bij, dan krijg je grote druppels. De emulgator kan ze niet op tijd bedekken. Ze vloeien samen en de saus <b>schift</b>. Begin dus met een paar druppels en blijf kloppen. Is het misgegaan? Klop de saus dan langzaam door een nieuwe dooier.',
    b: {scene: 'mayo', olie: 120, giet: 'ineens'}, zie: 'Er drijft olie boven. Rechts zie je grote druppels.'},
  {id: 'soort', t: 'Olie in water of water in olie', p: 'Er zijn twee soorten emulsies. In melk en mayonaise zitten druppels olie of vet in water. In <b>boter</b> is het andersom: kleine druppels water in vet. Dat merk je. Melk mengt met water, maar boter niet.',
    b: {scene: 'soort'}, zie: 'Kijk welke stof overal om de druppels heen zit.'},
  {id: 'room', t: 'Room kloppen', p: 'In room zitten kleine vetbolletjes in water. Klop je room, dan komen er luchtbellen in. De bolletjes gaan om de bellen zitten en plakken aan elkaar. Zo ontstaat een netwerk van vet dat de lucht vasthoudt. De room wordt ongeveer <b>twee keer zo groot</b>. Slagroom is dus een emulsie én een schuim.',
    b: {scene: 'room', m: 4, T: 5}, zie: 'De vetbolletjes zitten als een muurtje om de luchtbel.'},
  {id: 'koud', t: 'Koud kloppen, en niet te lang', p: 'In koude room is het vet half vast en half vloeibaar. Juist dan plakken de bolletjes aan elkaar. In warme room is het vet te vloeibaar. Dan lukt het niet. Klop je te lang, dan klonteren alle bolletjes samen. Je hebt dan <b>boter</b>. Het vocht dat overblijft is karnemelk.',
    b: {scene: 'room', m: 8, T: 5}, zie: 'De luchtbel is weg. Het vet is één klont.'},
  {id: 'etiket', t: 'Emulgatoren op het etiket', p: 'Kijk eens op een pak ijs, chocolade of margarine. Vaak staat er een emulgator bij, met een naam of een <b>E-nummer</b>. E322 is lecithine, uit soja, zonnebloem of ei. E471 wordt gemaakt uit vetten. Een E-nummer betekent dat de stof is onderzocht en in de Europese Unie is toegestaan.',
    b: {scene: 'grens'}, zie: 'Ook deze emulgatoren hebben een kop en een staart.'}
];
