// Lab "De- en het-woorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/de-het.js';

export default {
  hulp: HULP,
  titel: 'De- en het-woorden',
  regels: {
    de: 'Dit is een <b>de-woord</b>. De-woorden zijn mannelijk of vrouwelijk. Twijfel je? Kijk in een woordenboek: daar staat <i>de</i> of <i>het</i> achter het woord.',
    het: 'Dit is een <b>het-woord</b>. Het-woorden zijn onzijdig. Twijfel je? Kijk in een woordenboek.',
    mv: 'Het woord staat in het <b>meervoud</b>. In het meervoud is het lidwoord altijd <b>de</b>: het boek → de boeken.',
    verklein: 'Het woord is een <b>verkleinwoord</b>. Een verkleinwoord is altijd een <b>het-woord</b>: de stoel → het stoeltje.',
    ing: 'Woorden op <b>-ing</b>, <b>-heid</b> en <b>-tie</b> zijn altijd <b>de-woorden</b>: de wandeling, de vrijheid, de vakantie.'
  },
  uitleg: {
    wat: 'Een zelfstandig naamwoord heeft het lidwoord <b>de</b> of <b>het</b>. De-woorden zijn <b>mannelijk</b> of <b>vrouwelijk</b>. Het-woorden zijn <b>onzijdig</b>. Dat heet het <b>woordgeslacht</b>. Je kunt het opzoeken in een woordenboek.',
    tabel: [['de-woord', 'mannelijk (m)', 'de kano'], ['de-woord', 'vrouwelijk (v)', 'de regering'], ['het-woord', 'onzijdig (o)', 'het cadeau'], ['meervoud', 'altijd de', 'de cadeaus'], ['verkleinwoord', 'altijd het', 'het kanootje']],
    stappen: ['Staat het woord in het meervoud? Dan is het altijd <b>de</b>.', 'Is het een verkleinwoord? Dan is het altijd <b>het</b>.', 'Eindigt het woord op -ing, -heid of -tie? Dan is het <b>de</b>.', 'Twijfel je nog? Zoek het woord op. In het woordenboek staat <i>de</i> of <i>het</i>, en vaak ook (m), (v) of (o).'],
    letop: ['Bij een de-woord gebruik je <i>deze</i> en <i>die</i>, bij een het-woord <i>dit</i> en <i>dat</i>: deze fiets, dit boek.', 'Het woordgeslacht bepaalt ook de vorm van het bijvoeglijk naamwoord: <i>een groot huis</i>, maar <i>een grote tuin</i>.', 'Sommige woorden zijn in België anders dan in Nederland. Volg het woordenboek.'],
    voorbeelden: [
      { id: 'vb-de', zin: '[De] fiets staat in de schuur.', tekst: 'Fiets is een <b>de-woord</b>.' },
      { id: 'vb-het', zin: '[Het] boek ligt op tafel.', tekst: 'Boek is een <b>het-woord</b>: onzijdig.' },
      { id: 'vb-de-2', zin: '[De] boeken liggen op tafel.', tekst: 'Boeken is <b>meervoud</b>. Dan is het altijd <b>de</b>.' },
      { id: 'vb-het-2', zin: '[Het] stoeltje is te klein.', tekst: 'Stoeltje is een <b>verkleinwoord</b>. Dat is altijd een het-woord.' },
      { id: 'vb-de-3', zin: '[De] wandeling duurt een uur.', tekst: 'Woorden op <b>-ing</b> zijn altijd de-woorden.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord is een het-woord?', vraag: 'Klik het zelfstandig naamwoord aan dat een <b>het-woord</b> is.', hint: 'Zet er de of het voor. Welk woord klinkt goed met <i>het</i>?',
      zinnen: ['Ik zie een [paard] en een koe.||het', 'Mijn zus heeft een [konijn] en een kat.||het', 'In mijn tas zit een pen en een [schrift].||het', 'Op tafel staat een [bord] naast een beker.||het', 'Ik eet een appel en een [ei].||het', 'Er staat een [huis] aan de rivier.||het', 'Zij leest een [boek] in de trein.||het', 'Wij zitten in een klein [stoeltje].||verklein', 'Hij koopt een broek en een [shirt].||het', 'Er ligt een [kussen] op de bank.||het', 'Ik heb een vraag over het [werk].||het', 'Mijn vader heeft een auto en een [fietsje].||verklein', 'De vogel zit op het [dak].||het', 'Hij zwemt in het [water].||het', 'Wij spelen een [spel] aan tafel.||het', 'Zij draagt een jas en een [vest].||het', 'Er hangt een [schilderij] aan de muur.||het', 'Ik luister naar een [liedje] op de radio.||verklein', 'De juf schrijft op het [bord].||het', 'Mijn broer heeft een [plan].||het', 'Wij wonen in een [dorp].||het', 'Er ligt een [blad] op de grond.||het', 'Ik krijg een [cadeau] van oma.||het', 'De kat ligt op het [bed].||het'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de of het.', vraag: 'Kies <i>de</i> of <i>het</i>.', opties: ['de', 'het'], hint: 'Meervoud of -ing, -heid, -tie? Dan de. Verkleinwoord? Dan het.',
      zinnen: ['Ik pak ___ fiets.|de|de', 'Waar ligt ___ boek?|het|het', 'Ik zoek ___ sleutels.|de|mv', 'Kijk eens naar ___ hondje!|het|verklein', '___ wandeling was lang.|de|ing', 'Zet ___ glas op tafel.|het|het', 'Ik lees ___ krant.|de|de', 'Doe ___ raam dicht.|het|het', '___ vakantie begint morgen.|de|ing', 'Ik vind ___ meisje aardig.|het|verklein', 'Waar is ___ station?|het|het', 'Ik eet ___ appel op.|de|de', 'Wij gaan naar ___ strand.|het|het', '___ kinderen spelen buiten.|de|mv', 'Hoe laat begint ___ film?|de|de', 'Ik hou van ___ vrijheid.|de|ing', 'Geef mij ___ zout eens.|het|het', 'Ik zie ___ huisjes aan de dijk.|de|mv', 'Wie heeft ___ wedstrijd gewonnen?|de|de', 'Ik vind ___ weer mooi vandaag.|het|het', '___ tekening hangt aan de muur.|de|ing', 'Ik hoor ___ geluid van de trein.|het|het', 'Pak ___ potlood even.|het|het', 'Ik vind ___ oefening moeilijk.|de|ing'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de of het.', vraag: 'Typ <i>de</i> of <i>het</i>.', hint: 'Meervoud? Verkleinwoord? Op -ing, -heid of -tie? Of zoek het woord op.',
      zinnen: ['Ik zet ___ tas in de kast.|de|de', 'Ik drink ___ water.|het|het', '___ honden blaffen hard.|de|mv', 'Ik heb ___ boekje uit.|het|verklein', '___ regering neemt een besluit.|de|ing', 'Wij spelen op ___ plein.|het|het', 'Ik maak ___ deur open.|de|de', 'Waar is ___ feest?|het|het', '___ uitnodiging ligt op tafel.|de|ing', 'Ik koop ___ brood.|het|het', 'Hij poetst ___ schoenen.|de|mv', 'Ik geef ___ katje eten.|het|verklein', 'Wij gaan met ___ bus.|de|de', 'Ik zie ___ vliegtuig in de lucht.|het|het', '___ gezondheid is belangrijk.|de|ing', 'Ik woon in ___ straat naast de school.|de|de', 'Hij leest ___ verhaal voor.|het|het', 'Wij zitten in ___ klas.|de|de', 'Ik pak ___ kopje.|het|verklein', 'Waar staat ___ auto?|de|de', '___ jaar is bijna voorbij.|het|het', 'Ik hoor ___ vogels zingen.|de|mv', 'Hij doet ___ licht aan.|het|het', 'Ik ken ___ informatie al.|de|ing'] }
  ]
};
