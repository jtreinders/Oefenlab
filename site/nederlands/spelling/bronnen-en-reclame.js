// Lab "Bronnen en reclame" (leerjaar 1 en 2, mediawijsheid): betrouwbare bronnen, reclametrucs, feit of reclameclaim. Eigen zinnen (geschreven voor Oefenlab, 2026). Alle merknamen zijn verzonnen. Zie taallab.js voor de notatie.
const zoemrAffiche = `<span id="zoemr-affiche" style="display:block;position:relative;max-width:620px;margin:12px 0 6px;border-radius:8px;overflow:hidden;color:#16233b">
  <img src="beelden/bronnen-en-reclame/zoemr-productbeeld.webp" width="1050" height="700"
    alt="Een smal turquoise drankblik op een gele achtergrond." style="display:block;width:100%;height:auto">
  <span style="display:block;position:absolute;left:5%;top:24%;width:43%;line-height:1.15">
    <strong style="font-size:clamp(1.35rem,5vw,2.4rem);display:block;margin-bottom:.3em">Zoemr</strong>
    <strong style="font-size:clamp(1rem,3.8vw,1.5rem)">De beste start van je dag!</strong>
  </span>
  <span style="position:absolute;left:62.5%;bottom:18%;transform:translateX(-50%);white-space:nowrap;
    background:#fff;color:#16233b;border-radius:3px;padding:2px 6px;font-size:.95rem;font-weight:700">250 ml</span>
</span>`;

export default {
  titel: 'Bronnen en reclame',
  regels: {
    betrouwbaar: 'Deze bron is <b>betrouwbaar</b>: de schrijver is bekend en deskundig, de informatie is actueel, er zit geen verkoopbelang achter en je kunt het controleren.',
    schrijver: 'Je weet niet <b>wie de schrijver</b> is. Dan weet je ook niet of hij deskundig is of een belang heeft. Wees voorzichtig.',
    deskundig: 'Kijk of de schrijver <b>deskundig</b> is: weet hij veel van dit onderwerp, door zijn opleiding of zijn werk? Een arts weet veel van ziektes, een zanger of voetballer niet.',
    actueel: 'Kijk of de informatie <b>actueel</b> is. Bij nieuws, techniek, regels en cijfers heb je nieuwe informatie nodig. Oude informatie kan niet meer kloppen.',
    belang: 'Let op het <b>belang</b>: wil de schrijver iets verkopen? Een fabrikant of verkoper schrijft altijd positief over zijn eigen product. Een onafhankelijke bron heeft dat belang niet.',
    controleren: 'Kun je het <b>controleren</b>? Er staat geen schrijver en geen bron bij. Zoek dezelfde informatie in andere bronnen voordat je het gelooft.',
    bekend: '<b>Bekend gezicht</b>: een beroemd persoon of een influencer laat het product zien. Je wilt lijken op iemand die je leuk vindt.',
    schaarste: '<b>Schaarste of tijdsdruk</b>: er is nog maar weinig, of het kan maar kort. Je bent bang dat je iets mist en beslist snel.',
    iedereen: '<b>Iedereen doet het</b>: de reclame laat zien dat veel mensen het product al hebben. Je wilt erbij horen.',
    humor: '<b>Humor</b>: de reclame is grappig. Je onthoudt het merk en je krijgt er een goed gevoel bij.',
    deskundige: '<b>Deskundige</b>: een expert, of iemand in een witte jas, raadt het product aan. Je vertrouwt een expert. Maar het kan ook een acteur zijn.',
    belofte: '<b>Mooie belofte</b>: de reclame belooft iets fantastisch of overdrijft. Je hoopt dat het waar is.',
    feit: 'Dit is een <b>feit</b>: je kunt het controleren, bijvoorbeeld door te meten, te wegen of op het etiket te kijken.',
    claim: 'Dit is een <b>reclameclaim</b>: een mening of belofte van de maker. Woorden als <i>lekkerste, beste, mooiste</i> en <i>fantastisch</i> kun je niet controleren.',
    informatie: 'Dit is <b>informatie</b>: de tekst wil je iets laten weten. Niemand probeert je iets te verkopen.',
    gesponsord: 'Dit is <b>gesponsorde content</b>: een merk betaalt de maker of geeft het product. Het is dus reclame. Let op <i>#ad</i>, <i>#gesponsord</i> of <i>in samenwerking met</i>.',
    advertorial: 'Dit is een <b>advertorial</b>: het ziet eruit als een gewoon artikel, maar het is reclame. Een bedrijf heeft ervoor betaald.'
  },
  uitleg: {
    wat: '<b>Leerjaar 1 en 2.</b> Een <b>bron</b> is de plek waar informatie vandaan komt: een website, een boek, een filmpje of een bericht. Niet elke bron is <b>betrouwbaar</b>. Controleer daarom wie de schrijver is en waarom hij schrijft. <b>Reclame</b> wil dat je iets koopt of doet. Reclame werkt omdat de maker op je <b>gevoel</b> speelt: je wilt erbij horen, je wilt niets missen en je vertrouwt bekende mensen en experts. Dan beslis je snel, zonder goed na te denken. Daarvoor gebruikt de maker <b>reclametrucs</b>. Kijk naar het oefenvoorbeeld hieronder.' + zoemrAffiche +
      'De <b>250 ml</b> op het blikje kun je nameten. <b>De beste start van je dag</b> is een reclameclaim. Het merk is verzonnen en het productbeeld is gemaakt met AI. In de tabel zie je meer reclametrucs.',
    tabel: [
      ['bekend gezicht', '<i>Een bekende voetballer drinkt Zoemr.</i><br>Je wilt lijken op iemand die je leuk vindt.'],
      ['schaarste of tijdsdruk', '<i>Nog maar 3! Alleen vandaag!</i><br>Je bent bang dat je iets mist.'],
      ['iedereen doet het', '<i>Al een miljoen mensen gingen je voor.</i><br>Je wilt erbij horen.'],
      ['humor', '<i>Een hond leest de krant.</i><br>Je onthoudt het merk en voelt je goed.'],
      ['deskundige', '<i>Een huidarts raadt de crème aan.</i><br>Je vertrouwt een expert.'],
      ['mooie belofte', '<i>In één week vijf kilo lichter!</i><br>Je hoopt dat het waar is.']
    ],
    stappen: [
      '<b>Wie is de schrijver?</b> Zoek een naam of een organisatie. Staat er geen schrijver bij? Wees dan voorzichtig.',
      '<b>Is de schrijver deskundig?</b> Weet hij veel van het onderwerp, door zijn opleiding of zijn werk? Een arts weet veel van ziektes, een voetballer niet.',
      '<b>Is de informatie actueel?</b> Kijk naar de datum. Bij nieuws, techniek en regels heb je nieuwe informatie nodig.',
      '<b>Zit er een belang achter?</b> Wil de schrijver iets verkopen? Een fabrikant schrijft altijd positief over zijn eigen product.',
      '<b>Kun je het controleren?</b> Zoek dezelfde informatie in minstens twee andere bronnen. Kijk ook of er een bronvermelding bij staat.'
    ],
    letop: [
      'Een <b>feit</b> kun je controleren: een prijs, een gewicht, een datum. Een <b>reclameclaim</b> is een mening of belofte van de maker: <i>de lekkerste</i>, <i>de beste</i>, <i>je voelt je fantastisch</i>.',
      'Verborgen reclame is ook reclame. Bij <b>gesponsorde content</b> betaalt een merk een vlogger of influencer. Let op <i>#ad</i>, <i>#gesponsord</i> of <i>in samenwerking met</i>.',
      'Een <b>advertorial</b> ziet eruit als een gewoon artikel, maar het is reclame. Vaak staat er klein <i>advertorial</i> of <i>advertentie</i> bij.',
      'Een witte jas maakt iemand nog geen deskundige. In een reclame kan het ook een acteur zijn.',
      'Alle merken in dit lab zijn verzonnen.'
    ],
    voorbeelden: [
      { zin: 'Nog maar [3] [op] [voorraad]!', tekst: 'Schaarste: je denkt dat je snel moet kopen.' },
      { zin: 'Al een [miljoen] [mensen] gingen je voor.', tekst: 'Iedereen doet het: je wilt erbij horen.' },
      { zin: 'Knapperz: de [lekkerste] chips van Nederland.', tekst: 'Reclameclaim: <i>lekkerste</i> is een mening. Je kunt het niet controleren.' },
      { zin: 'Een blikje Zoemr bevat [250] [milliliter].', tekst: 'Feit: dit kun je nameten of op het blikje lezen.' },
      { zin: 'Volgens de [fabrikant] is dit sap supergezond.', tekst: 'Let op het belang: de fabrikant wil zijn sap verkopen.' }
    ]
  },
  stappen: [
    { id: 'kies-bron', vorm: 'kies', naam: 'Betrouwbare bron?', kort: 'Is de bron betrouwbaar? Welke bron is het beste?', vraag: 'Is deze bron betrouwbaar?', hint: 'Gebruik het stappenplan: wie is de schrijver, is hij deskundig, is het actueel, zit er een belang achter en kun je het controleren?', opties: ['betrouwbaar', 'niet betrouwbaar'],
      zinnen: [
        'Een arts legt op de website van een ziekenhuis uit hoe je griep herkent. De tekst is van dit jaar. → ___|betrouwbaar|betrouwbaar',
        'Een chipsfabrikant schrijft op zijn eigen website dat chips gezond zijn. → ___|niet betrouwbaar|belang',
        'Iemand zonder naam schrijft op een forum dat er haaien in de Noordzee zwemmen die mensen aanvallen. Hij noemt geen bron. → ___|niet betrouwbaar|controleren',
        'Een natuurmuseum legt op zijn website uit hoe de dinosaurussen uitstierven. Onder de tekst staan de bronnen. → ___|betrouwbaar|betrouwbaar',
        'Je zoekt de nieuwste regels voor scooters. Je vindt een website over verkeer uit 2005. → ___|niet betrouwbaar|actueel',
        'Een bekende zanger zegt in een filmpje dat je van zonnebrandcrème ziek wordt. → ___|niet betrouwbaar|deskundig',
        'Het nationale weerinstituut voorspelt op zijn website voor morgen regen. → ___|betrouwbaar|betrouwbaar',
        'Een merk vitaminepillen zegt in een advertentie dat je met zijn pillen nooit meer ziek wordt. → ___|niet betrouwbaar|belang',
        'Je maakt een werkstuk over vulkanen. → ___|een boek van een vulkaanonderzoeker|deskundig|een filmpje van een gamer over vulkanen,een boek van een vulkaanonderzoeker,een reactie onder een vakantiefoto|Welke bron is het betrouwbaarst?',
        'Je wilt weten hoeveel suiker er in frisdrank zit. → ___|de site van een onafhankelijk voedingscentrum|belang|een advertentie van een frisdrankmerk,een quiz op sociale media,de site van een onafhankelijk voedingscentrum|Welke bron is het betrouwbaarst?',
        'Je wilt weten welke smartphone nu het beste is. → ___|een test van deze maand op een onafhankelijke testsite|actueel|een test van deze maand op een onafhankelijke testsite,een tijdschrift over telefoons uit 2012,een folder van één telefoonwinkel|Welke bron is het betrouwbaarst?',
        'Je wilt weten of het morgen gaat stormen. → ___|het weerbericht van het nationale weerinstituut|deskundig|een bericht van je buurman in de groepsapp,het weerbericht van het nationale weerinstituut,een weerbericht van vorige maand|Welke bron is het betrouwbaarst?',
        'Je houdt een spreekbeurt over de Tweede Wereldoorlog. → ___|een boek van een historicus met bronnen|deskundig|een stripverhaal over een oorlogsheld,een filmpje zonder maker en zonder bron,een boek van een historicus met bronnen|Welke bron is het betrouwbaarst?',
        'Je wilt weten of een nieuwe crème tegen puistjes werkt. → ___|een onderzoek van huidartsen in een medisch tijdschrift|belang|de website van het merk van de crème,een onderzoek van huidartsen in een medisch tijdschrift,een advertentie met een bekende zangeres|Welke bron is het betrouwbaarst?',
        'Je wilt weten hoe laat je trein vandaag vertrekt. → ___|de reisplanner van de spoorwegen|actueel|een oude dienstregeling uit een la thuis,een tip van een klasgenoot van vorig jaar,de reisplanner van de spoorwegen|Welke bron is het betrouwbaarst?',
        'Een arts zegt in een filmpje van een energiedrankmerk dat energiedrank goed is voor je concentratie. Het merk betaalt de arts. → ___|er zit een belang achter|belang|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?',
        'Een schoolboek uit 1998 legt uit welke computer je het beste kunt kopen. → ___|niet actueel|actueel|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?',
        'Een voetballer geeft in een interview advies over medicijnen tegen hoofdpijn. → ___|niet deskundig|deskundig|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?',
        'Een tekst op internet zegt dat er een krokodil in het meer bij jou in de buurt zwemt. Er staat geen naam van een schrijver bij. → ___|onbekende schrijver|schrijver|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?',
        'Een kapper schrijft op zijn website dat alleen zijn eigen shampoo je haar gezond houdt. Hij verkoopt die shampoo zelf. → ___|er zit een belang achter|belang|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?',
        'Je zoekt hoeveel inwoners Nederland nu heeft. Je vindt een atlas uit 1990. → ___|niet actueel|actueel|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?',
        'Een vlogger van twaalf jaar legt uit hoe je iemand met een hartaanval moet behandelen. → ___|niet deskundig|deskundig|onbekende schrijver,niet deskundig,niet actueel,er zit een belang achter|Waarom is deze bron niet betrouwbaar?'
      ] },
    { id: 'kies-truc', vorm: 'kies', naam: 'Welke reclametruc?', kort: 'Bekend gezicht, schaarste, iedereen doet het, humor, deskundige of mooie belofte?', vraag: 'Welke reclametruc gebruikt deze reclame?', hint: 'Een beroemd persoon? Weinig tijd of weinig voorraad? Veel mensen? Iets grappigs? Een expert of witte jas? Of een belofte die te mooi klinkt?', opties: ['bekend gezicht', 'schaarste of tijdsdruk', 'iedereen doet het', 'humor', 'deskundige', 'mooie belofte'],
      zinnen: [
        'Een bekende voetballer houdt in een reclame een blikje Zoemr omhoog en lacht. → ___|bekend gezicht|bekend',
        'Een populaire vlogger laat in haar filmpje haar nieuwe Sportiq-sneakers zien. → ___|bekend gezicht|bekend',
        'Op een poster staat een bekende zangeres met een zak Knapperz-chips in haar hand. → ___|bekend gezicht|bekend',
        'Een bekende gamer met een miljoen volgers speelt in zijn stream alleen op een Gamex-toetsenbord. → ___|bekend gezicht|bekend',
        'Op een webwinkel staat bij een spijkerbroek: Nog maar 3 op voorraad! → ___|schaarste of tijdsdruk|schaarste',
        'Alleen vandaag: Pixo-oordopjes voor de halve prijs! → ___|schaarste of tijdsdruk|schaarste',
        'Bij een aanbieding loopt een klok af: nog 10 minuten om te bestellen. → ___|schaarste of tijdsdruk|schaarste',
        'Er worden maar 500 paar van deze Sportiq-sneakers gemaakt. Op is op! → ___|schaarste of tijdsdruk|schaarste',
        'Al twee miljoen Nederlanders drinken elke ochtend Plukvers-sap. → ___|iedereen doet het|iedereen',
        'In de reclame heeft een hele klas dezelfde Pixo-telefoon. De tekst: Heb jij hem al? → ___|iedereen doet het|iedereen',
        'De meest gekochte tandpasta van het land: kies ook voor Glimtand! → ___|iedereen doet het|iedereen',
        'Jouw vrienden zitten allemaal al op de app Kletz. Waar blijf jij? → ___|iedereen doet het|iedereen',
        'In een reclame skiet een pinguïn een berg af en eet daarna een Knapperz-chip. → ___|humor|humor',
        'Een opa doet in een reclame een gekke breakdance met een blikje Bubbelz. → ___|humor|humor',
        'Een hond leest in een reclame de krant en drinkt koffie. Daarna zie je het merk van het hondenvoer. → ___|humor|humor',
        'Een vrouw in een witte jas zegt: Ik ben huidarts en ik gebruik alleen Zonnig-crème. → ___|deskundige|deskundige',
        'Een man in een laboratoriumjas wijst naar een grafiek en zegt dat Snelwas getest is door wetenschappers. → ___|deskundige|deskundige',
        'Een dierenarts zegt in de reclame: Mijn eigen honden krijgen alleen Brokkie-voer. → ___|deskundige|deskundige',
        'Met Vlotfit-shakes ben je in één week vijf kilo lichter! → ___|mooie belofte|belofte',
        'Met Haarlux-shampoo krijg je het mooiste haar van de wereld. → ___|mooie belofte|belofte',
        'Drink Zoemr en je kunt de hele dag alles aan! → ___|mooie belofte|belofte',
        'Met Slimstudie-pillen haal je alleen nog maar tienen. → ___|mooie belofte|belofte'
      ] },
    { id: 'kies-claim', vorm: 'kies', naam: 'Feit of reclameclaim?', kort: 'Feit of reclameclaim? Reclame of informatie?', vraag: 'Is dit een controleerbaar feit of een reclameclaim?', hint: 'Kun je het meten, wegen, tellen of op het etiket lezen? Dan is het een feit. Is het een mening of belofte van de maker? Dan is het een reclameclaim. Wil de tekst je iets verkopen? Dan is het reclame.', opties: ['feit', 'reclameclaim'],
      zinnen: [
        'Een blikje Zoemr bevat 250 milliliter. → ___|feit|feit',
        'Knapperz-chips kosten deze week 1,99 euro per zak. → ___|feit|feit',
        'De Sportiq-sneaker is er in vier kleuren. → ___|feit|feit',
        'Plukvers-sap wordt gemaakt van sinaasappels uit Spanje. → ___|feit|feit',
        'De Pixo-telefoon weegt 180 gram. → ___|feit|feit',
        'Glimtand-tandpasta bevat fluoride. → ___|feit|feit',
        'De winkel van Sportiq is elke dag open van negen tot zes uur. → ___|feit|feit',
        'Knapperz: de lekkerste chips van Nederland! → ___|reclameclaim|claim',
        'Met Haarlux voelt je haar weer zijdezacht. → ___|reclameclaim|claim',
        'Zoemr: de beste start van je dag! → ___|reclameclaim|claim',
        'De Pixo-telefoon is de mooiste telefoon die er is. → ___|reclameclaim|claim',
        'Sportiq: voor echte winnaars. → ___|reclameclaim|claim',
        'Plukvers smaakt als vers geplukt. → ___|reclameclaim|claim',
        'Met Vlotfit voel je je fantastisch. → ___|reclameclaim|claim',
        'Een artikel in een tijdschrift prijst een nieuwe crème aan. Bovenaan staat klein: advertorial. → ___|reclame|advertorial|reclame,informatie|Is dit reclame of informatie?',
        'Een vlogger vertelt hoe blij ze is met haar nieuwe koptelefoon. In beeld staat: in samenwerking met Pixo. → ___|reclame|gesponsord|informatie,reclame|Is dit reclame of informatie?',
        'Een nieuwsbericht meldt dat de bibliotheek in jouw dorp een week dicht is voor een verbouwing. → ___|informatie|informatie|reclame,informatie|Is dit reclame of informatie?',
        'Een filmpje over gezond ontbijten eindigt met: Dit filmpje is mogelijk gemaakt door Plukvers. → ___|reclame|gesponsord|informatie,reclame|Is dit reclame of informatie?',
        'In de krant staat een tekst die eruitziet als een artikel over een vakantiepark. Onderaan staan de prijs en een kortingscode. → ___|reclame|advertorial|reclame,informatie|Is dit reclame of informatie?',
        'De gemeente meldt op haar website dat het oud papier voortaan op dinsdag wordt opgehaald. → ___|informatie|informatie|informatie,reclame|Is dit reclame of informatie?',
        'In een schoolboek staat een tekst die uitlegt hoe een regenboog ontstaat. → ___|informatie|informatie|reclame,informatie|Is dit reclame of informatie?',
        'Een influencer post een foto met een tas van een merk en schrijft erbij: #gesponsord. → ___|reclame|gesponsord|informatie,reclame|Is dit reclame of informatie?'
      ] }
  ]
};
