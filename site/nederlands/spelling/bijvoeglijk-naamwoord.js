// Lab "Bijvoeglijk naamwoord" (spelling van de lange vorm). Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/bijvoeglijk-naamwoord.js';

export default {
  hulp: HULP,
  titel: 'Bijvoeglijk naamwoord',
  regels: {
    e: 'Lange vorm: zet een <b>-e</b> achter het woord. Verder verandert er niets: klein → kleine.',
    fv: 'Lange vorm: zet een -e erachter en de <b>f</b> wordt een <b>v</b>: lief → lieve.',
    sz: 'Lange vorm: zet een -e erachter en de <b>s</b> wordt een <b>z</b>: grijs → grijze.',
    dubbel: 'Lange vorm: zet een -e erachter en <b>verdubbel</b> de laatste medeklinker. Zo blijft de klinker kort: fris → frisse.',
    klinker: 'Lange vorm: zet een -e erachter en <b>haal een klinker weg</b>. De klank blijft lang: zuur → zure.',
    'klinker-sz': 'Lange vorm: zet een -e erachter, <b>haal een klinker weg</b> en de <b>s</b> wordt een <b>z</b>: boos → boze.',
    'klinker-fv': 'Lange vorm: zet een -e erachter, <b>haal een klinker weg</b> en de <b>f</b> wordt een <b>v</b>: braaf → brave.',
    kort: 'Hier hoort de <b>korte vorm</b>, zonder -e. Dat is zo bij <i>een</i> + het-woord (een lekker toetje) en als het bijvoeglijk naamwoord achter het zelfstandig naamwoord staat (het toetje is lekker).',
    stof: 'Een <b>stoffelijk</b> bijvoeglijk naamwoord zegt van welke stof iets is gemaakt. Het heeft maar <b>één vorm</b>, meestal op -en: een houten hek, de houten hekken.'
  },
  uitleg: {
    wat: 'Een <b>bijvoeglijk naamwoord</b> zegt iets over een zelfstandig naamwoord: <i>een spannende film</i>. Het heeft een <b>korte vorm</b> (zonder -e) en een <b>lange vorm</b> (met -e). Bij de lange vorm verandert de spelling soms.',
    tabel: [['-e', 'klein', 'kleine'], ['f wordt v', 'lief', 'lieve'], ['s wordt z', 'grijs', 'grijze'], ['medeklinker dubbel', 'fris', 'frisse'], ['klinker weg', 'zuur', 'zure'], ['stoffelijk: één vorm', 'houten', 'houten']],
    stappen: ['Zoek het bijvoeglijk naamwoord: welk woord zegt iets over het zelfstandig naamwoord?', 'Hoort er een -e achter? Zeg de zin hardop: <i>een lekkere taart</i>.', 'Hoor je een v of z? Schrijf die: <i>lieve, grijze</i>.', 'Korte klank (fris)? Verdubbel: frisse. Lange klank met dubbele letter (zuur)? Haal er een weg: zure.'],
    letop: ['Bij <i>een</i> + het-woord gebruik je de korte vorm: <i>een groot huis</i>, maar <i>het grote huis</i>.', 'Staat het bijvoeglijk naamwoord achter het zelfstandig naamwoord? Dan de korte vorm: <i>het huis is groot</i>.', 'Stoffelijke bijvoeglijke naamwoorden veranderen nooit: <i>een gouden ring, de gouden ringen, de plastic tas</i>.'],
    voorbeelden: [
      { id: 'vb-lieve', zin: 'Zij heeft een [lieve] hond.', tekst: 'Lief → <b>lieve</b>. De f wordt een v.' },
      { id: 'vb-grijze', zin: 'Hij draagt een [grijze] trui.', tekst: 'Grijs → <b>grijze</b>. De s wordt een z.' },
      { id: 'vb-frisse', zin: 'Ik drink een [frisse] limonade.', tekst: 'Fris → <b>frisse</b>. De s verdubbelt, zodat de i kort blijft.' },
      { id: 'vb-zure', zin: 'Dat is een [zure] appel.', tekst: 'Zuur → <b>zure</b>. Er gaat een u weg. Zu-re: de u blijft lang.' },
      { id: 'vb-houten', zin: 'Wij hebben een [houten] tafel.', tekst: '<b>Houten</b> zegt waarvan de tafel gemaakt is. Het heeft maar één vorm.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord is het bijvoeglijk naamwoord?', vraag: 'Klik het bijvoeglijk naamwoord aan.', hint: 'Welk woord zegt iets over een zelfstandig naamwoord? Wat voor …?',
      zinnen: ['Ik heb een [nieuwe] fiets.||e', 'Mijn oma heeft een [lieve] kat.||fv', 'Hij draagt [grijze] sokken.||sz', 'Wij zwemmen in het [frisse] water.||dubbel', 'Dit is een [zure] citroen.||klinker', 'Zij woont in een [groot] huis.||kort', 'Mijn tante draagt een [zilveren] armband.||stof', 'De [actieve] leerlingen doen mee.||fv', 'Wat een [vieze] schoenen!||sz', 'De vloer is [glad].||kort', 'Ik eet een [rode] appel.||klinker', 'Wij spelen op een [stenen] plein.||stof', 'Hij is een [boze] man.||klinker-sz', 'Mijn broer heeft [dikke] boeken.||dubbel', 'Het is een [mooi] verhaal.||kort', 'Ik heb een [gele] jas.||klinker', 'De [witte] muur is net geverfd.||dubbel', 'Zij heeft een [serieuze] vraag.||sz', 'Wij wonen in een [oude] straat.||e', 'Ik drink uit een [glazen] fles.||stof', 'Hij heeft [dure] schoenen gekocht.||klinker', 'De hond is erg [braaf].||kort', 'Mijn vader is een [sterke] man.||e', 'Wat een [domme] fout!||dubbel'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm is goed?', hint: 'Hoort er een -e achter? Hoor je een v of z? Is de klank kort of lang?',
      zinnen: ['Ik heb een ___ hond. (lief)|lieve|fv|liefe,lieve,lief', 'Zij draagt een ___ jas. (grijs)|grijze|sz|grijze,grijse,grijsse', 'Wij drinken ___ melk. (fris)|frisse|dubbel|frisse,frise,frize', 'Dat is een ___ snoepje. (zuur)|zuur|kort|zuur,zure,zuure', 'De ___ citroen ligt op tafel. (zuur)|zure|klinker|zuure,zure,zurre', 'Hij is een ___ jongen. (actief)|actieve|fv|actieve,actiefe,actief', 'Ik heb een ___ vraag. (serieus)|serieuze|sz|serieuse,serieusse,serieuze', 'Het is een ___ weg. (glad)|gladde|dubbel|glade,gladen,gladde', 'Wij lopen in het ___ bos. (donker)|donkere|e|donkerre,donker,donkere', 'Ik zit op een ___ stoel. (houten)|houten|stof|houtene,houten,houtte', 'De ___ auto rijdt hard. (rood)|rode|klinker|roode,rode,rodde', 'Zij heeft een ___ fiets. (nieuw)|nieuwe|e|nieuwwe,nieuw,nieuwe', 'Wat een ___ dag! (mooi)|mooie|e|mooie,mooije,mooi', 'Ik koop ___ brood. (vers)|vers|kort|verse,verze,vers', 'De ___ hond blaft. (boos)|boze|klinker-sz|booze,boze,bose', 'Hij heeft een ___ ring. (goud)|gouden|stof|gouden,goude,goudene', 'Wij eten ___ soep. (heet)|hete|klinker|heete,hette,hete', 'Het is een ___ film. (spannend)|spannende|e|spannente,spannend,spannende', 'Ik ken een ___ man. (wijs)|wijze|sz|wijze,wijse,wijsse', 'De ___ broek is te kort. (dun)|dunne|dubbel|dune,dunne,dunnen', 'Het meisje is erg ___. (lief)|lief|kort|lief,lieve,liefe', 'Ik heb een ___ trui. (wol)|wollen|stof|wolle,wolen,wollen', 'De ___ straat is leeg. (stil)|stille|dubbel|stile,stille,stil', 'Hij heeft ___ ogen. (blauw)|blauwe|e|blauwe,blauwwe,blauw'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm van het woord tussen haakjes.', hint: 'Zeg de zin hardop. Hoort er een -e achter? Moet er een letter veranderen?',
      zinnen: ['Ik heb een ___ broer. (lief)|lieve|fv', 'Hij draagt ___ schoenen. (grijs)|grijze|sz', 'Wij zwemmen in het ___ meer. (fris)|frisse|dubbel', 'Ik eet een ___ appel. (zuur)|zure|klinker', 'De ___ kinderen spelen buiten. (klein)|kleine|e', 'Wat een ___ vraag! (serieus)|serieuze|sz', 'Zij heeft ___ haar. (glad)|glad|kort', 'Ik heb een ___ jas. (rood)|rode|klinker', 'Hij is een ___ leerling. (actief)|actieve|fv', 'Wij hebben een ___ tafel. (hout)|houten|stof', 'De ___ hond blaft hard. (boos)|boze|klinker-sz', 'Het is een ___ dag. (heet)|hete|klinker', 'Ik lees een ___ boek. (dik)|dik|kort', 'Mijn ___ fiets is kapot. (oud)|oude|e', 'Zij heeft een ___ jurk. (wit)|witte|dubbel', 'De vaas is ___. (vies)|vies|kort', 'Wij wonen in een ___ straat. (stil)|stille|dubbel', 'Ik draag een ___ ketting. (zilver)|zilveren|stof', 'De ___ muren zijn net geverfd. (geel)|gele|klinker', 'Wat een ___ hond! (braaf)|brave|klinker-fv', 'Ik heb een ___ idee. (gek)|gek|kort', 'Het is een ___ verhaal. (spannend)|spannend|kort', 'Hij heeft ___ handen. (vies)|vieze|sz', 'Ik drink uit een ___ beker. (plastic)|plastic|stof'] }
  ]
};
