// Lab "Meervouden". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/meervouden.js';

export default {
  hulp: HULP,
  titel: 'Meervouden',
  regels: {
    en: 'Je zet <b>-en</b> achter het enkelvoud. Verder verandert er niets: vriend → vrienden.',
    s: 'Je zet <b>-s</b> achter het enkelvoud: wielrenner → wielrenners. Dat doe je vaak bij woorden die eindigen op -el, -em, -en, -er en -je.',
    fv: 'Je zet <b>-en</b> erachter en de <b>f</b> wordt een <b>v</b>: brief → brieven.',
    sz: 'Je zet <b>-en</b> erachter en de <b>s</b> wordt een <b>z</b>: gans → ganzen.',
    dubbel: 'Je zet <b>-en</b> erachter en <b>verdubbelt</b> de laatste medeklinker. Zo blijft de klinker kort: jas → jassen.',
    klinker: 'Je zet <b>-en</b> erachter en <b>haalt een klinker weg</b>. De klank blijft lang: muur → muren.',
    'klinker-fv': 'Je haalt een klinker weg én de <b>f</b> wordt een <b>v</b>: neef → neven.',
    'klinker-sz': 'Je haalt een klinker weg én de <b>s</b> wordt een <b>z</b>: roos → rozen.'
  },
  uitleg: {
    wat: 'Is er van iets één, dan is het <b>enkelvoud</b>. Is er meer dan één, dan is het <b>meervoud</b>. Je maakt het meervoud meestal met <b>-en</b> of <b>-s</b>. Soms moet je daarbij een letter veranderen, verdubbelen of weghalen.',
    tabel: [['-en', 'vriend', 'vrienden'], ['-s', 'wielrenner', 'wielrenners'], ['f wordt v', 'brief', 'brieven'], ['s wordt z', 'gans', 'ganzen'], ['medeklinker dubbel', 'jas', 'jassen'], ['klinker weg', 'muur', 'muren']],
    stappen: ['Zeg het meervoud hardop: <i>één brief, twee brieven</i>.', 'Hoor je een v of z waar het enkelvoud een f of s heeft? Schrijf die v of z.', 'Is de klinker kort (jas)? Verdubbel dan de medeklinker: jassen.', 'Is de klinker lang en dubbel geschreven (muur)? Haal dan een klinker weg: muren.'],
    letop: ['Een lange klinker aan het eind van een lettergreep schrijf je met één letter: <i>mu-ren, bo-men</i>.', 'Bij <b>-s</b> verandert er niets aan het woord: <i>tafel → tafels</i>.', 'Twijfel je? Kijk in een woordenboek.'],
    voorbeelden: [
      { id: 'vb-brieven', zin: 'Ik heb twee [brieven] gekregen.', tekst: 'Brief → <b>brieven</b>. De f wordt een v.' },
      { id: 'vb-ganzen', zin: 'In de wei lopen veel [ganzen].', tekst: 'Gans → <b>ganzen</b>. De s wordt een z.' },
      { id: 'vb-jassen', zin: 'Aan de kapstok hangen drie [jassen].', tekst: 'Jas → <b>jassen</b>. De s verdubbelt, zodat de a kort blijft.' },
      { id: 'vb-muren', zin: 'De [muren] zijn wit geverfd.', tekst: 'Muur → <b>muren</b>. Er gaat een u weg. Mu-ren: de u blijft lang.' },
      { id: 'vb-wielrenners', zin: 'De [wielrenners] rijden heel snel.', tekst: 'Wielrenner → <b>wielrenners</b>. Er komt alleen een -s achter.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord staat in het meervoud?', vraag: 'Klik het zelfstandig naamwoord in het meervoud aan.', hint: 'Zoek een zelfstandig naamwoord. Gaat het over meer dan één?',
      zinnen: ['In de tuin staan hoge [bomen].||klinker', 'Ik heb een brief en twee [kaarten] gekregen.||en', 'De [duiven] zitten op het dak.||fv', 'Mijn oma heeft drie [katten].||dubbel', 'Op de markt koop ik [druiven].||fv', 'In het park zwemmen [eenden] in de vijver.||en', 'De [huizen] in deze straat zijn oud.||sz', 'Mijn broer heeft twee [sleutels].||s', 'Op tafel liggen vier [pennen].||dubbel', 'De [kamers] zijn groot.||s', 'In Nederland staan veel [kerken].||en', 'De [muizen] eten de kaas op.||sz', 'In de klas hangen twee [klokken].||dubbel', 'De [jongens] spelen basketbal.||s', 'Het museum heeft mooie [schilderijen].||en', 'Ik heb [uren] op de bus gewacht.||klinker', 'De [wolven] huilen in het bos.||fv', 'In de vaas staan rode [rozen].||klinker-sz', 'Mijn [neven] komen op bezoek.||klinker-fv', 'Ik heb drie [vragen] over de les.||klinker', 'De [prijzen] zijn erg hoog.||sz', 'Op de fiets hangen twee [tassen].||dubbel', 'De [appels] in de schaal zijn rijp.||s', 'De [stoelen] staan in een kring.||en'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede meervoud.', vraag: 'Welk meervoud is goed?', hint: 'Zeg het meervoud hardop. Hoor je een v of z? Is de klinker kort of lang?',
      zinnen: ['één brief, twee ___|brieven|fv|briefen,brieven,brievs', 'één gans, twee ___|ganzen|sz|gansen,ganssen,ganzen', 'één jas, twee ___|jassen|dubbel|jassen,jasen,jazen', 'één muur, twee ___|muren|klinker|muuren,muren,murren', 'één tekenaar, twee ___|tekenaars|s|tekenaaren,tekenaarren,tekenaars', 'één duif, twee ___|duiven|fv|duiven,duifen,duifs', 'één paleis, twee ___|paleizen|sz|paleisen,paleizen,palleizen', 'één pit, twee ___|pitten|dubbel|pitten,piten,pittens', 'één heer, twee ___|heren|klinker|heeren,herren,heren', 'één tafel, twee ___|tafels|s|tafels,tafelen,taffels', 'één wolf, twee ___|wolven|fv|wolfen,wolvens,wolven', 'één huis, twee ___|huizen|sz|huizen,huisen,huissen', 'één bus, twee ___|bussen|dubbel|bussen,busen,buzen', 'één boom, twee ___|bomen|klinker|bomen,boomen,bommen', 'één kamer, twee ___|kamers|s|kamers,kameren,kammers', 'één golf, twee ___|golven|fv|golfen,golven,golfs', 'één prijs, twee ___|prijzen|sz|prijsen,prijzen,prijssen', 'één bal, twee ___|ballen|dubbel|balen,balls,ballen', 'één naam, twee ___|namen|klinker|namen,naamen,nammen', 'één roos, twee ___|rozen|klinker-sz|roozen,rosen,rozen', 'één neef, twee ___|neven|klinker-fv|neven,neeven,neefen', 'één vriend, twee ___|vrienden|en|vriends,vriendden,vrienden', 'één kip, twee ___|kippen|dubbel|kipen,kips,kippen', 'één reis, twee ___|reizen|sz|reizen,reisen,reissen'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het meervoud.', vraag: 'Typ het meervoud van het woord tussen haakjes.', hint: 'Zeg het meervoud hardop. Moet er een letter veranderen, bij of weg?',
      zinnen: ['Ik heb drie ___ gelezen. (boek)|boeken|en', 'In de lucht vliegen twee ___. (duif)|duiven|fv', 'Op de boerderij lopen veel ___. (gans)|ganzen|sz', 'Hij heeft vier ___ in zijn tas. (pen)|pennen|dubbel', 'De ___ zijn heel hoog. (muur)|muren|klinker', 'Mijn ___ wonen in Delft. (oom)|ooms|s', 'Ik eet graag ___. (druif)|druiven|fv', 'In deze straat staan oude ___. (huis)|huizen|sz', 'Wij hebben twee ___. (kat)|katten|dubbel', 'Het duurt nog drie ___. (jaar)|jaren|klinker', 'Ik heb twee ___ op mijn fiets. (lamp)|lampen|en', 'De ___ zijn naar huis. (meisje)|meisjes|s', 'Er liggen twee ___ op de mat. (brief)|brieven|fv', 'Wij maken lange ___. (reis)|reizen|sz', 'In de kast staan vijf ___. (pot)|potten|dubbel', 'Ik heb al drie ___ gegeten. (peer)|peren|klinker', 'Hij heeft twee ___. (zus)|zussen|dubbel', 'Mijn opa heeft veel ___. (schoen)|schoenen|en', 'Op het meer drijven twee ___. (boot)|boten|klinker', 'De ___ staan op de plank. (vaas)|vazen|klinker-sz', 'Ik hoor de ___ van de kerk. (klok)|klokken|dubbel', 'In het bos wonen ___. (wolf)|wolven|fv', 'Al mijn ___ zijn gekomen. (neef)|neven|klinker-fv', 'De ___ zijn erg goedkoop. (prijs)|prijzen|sz'] }
  ]
};
