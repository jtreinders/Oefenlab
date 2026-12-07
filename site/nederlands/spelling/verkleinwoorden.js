// Lab "Verkleinwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
export default {
  titel: 'Verkleinwoorden',
  regels: {
    je: 'Je zet <b>-je</b> achter het woord: haak → haakje, hond → hondje.',
    tje: 'Je zet <b>-tje</b> achter het woord. Dat doe je vaak na een klinker of na l, n, r of w: stoel → stoeltje.',
    pje: 'Je zet <b>-pje</b> achter het woord. Dat doe je vaak na een m: duim → duimpje.',
    etje: 'Je zet <b>-etje</b> achter het woord. Na een korte klinker verdubbel je eerst de medeklinker: zon → zonnetje.',
    nk: 'Het woord eindigt op <b>-ng</b>. De g wordt een <b>k</b> en er komt <b>-je</b> achter: ketting → kettinkje.',
    lang: 'De korte klank wordt een <b>lange</b> klank: blad → blaadje, gat → gaatje.',
    klinker: 'Het woord eindigt op <b>a, é, o of u</b>. Die klinker verdubbelt en er komt <b>-tje</b> achter: foto → fotootje.',
    ie: 'Het woord eindigt op een medeklinker + <b>i</b>. De i wordt <b>ie</b> en er komt <b>-tje</b> achter: taxi → taxietje.',
    apostrof: 'Het woord eindigt op een medeklinker + <b>y</b>. Er komt een <b>apostrof</b> en <b>-tje</b> achter: baby → baby’tje.'
  },
  uitleg: {
    wat: 'Van een zelfstandig naamwoord kun je een <b>verkleinwoord</b> maken. Je zet er meestal <b>-je</b>, <b>-tje</b>, <b>-pje</b> of <b>-etje</b> achter. Soms moet je ook nog iets anders aan het woord veranderen.',
    tabel: [['-je', 'haak', 'haakje'], ['-tje', 'stoel', 'stoeltje'], ['-pje', 'duim', 'duimpje'], ['-etje', 'zon', 'zonnetje'], ['ng → nk', 'ketting', 'kettinkje'], ['kort → lang', 'blad', 'blaadje'], ['klinker dubbel', 'foto', 'fotootje'], ['i → ie', 'taxi', 'taxietje'], ['y → y’', 'baby', 'baby’tje']],
    stappen: ['Zeg het verkleinwoord hardop. Hoor je -je, -tje, -pje of -etje?', 'Hoor je -etje na een korte klank (zon)? Verdubbel dan de medeklinker: zonnetje.', 'Eindigt het woord op -ng (ketting)? Dan schrijf je -nkje.', 'Eindigt het woord op een klinker? Kijk dan in de tabel: fotootje, taxietje, baby’tje.'],
    letop: ['Sommige woorden krijgen een lange klank: <i>blad → blaadje, pad → paadje</i>.', 'Een verkleinwoord is altijd een het-woord: <i>de stoel, het stoeltje</i>.', 'Twijfel je? Kijk in een woordenboek.'],
    voorbeelden: [
      { zin: 'Ik zit op een klein [stoeltje].', tekst: 'Stoel → <b>stoeltje</b>. Na een l komt -tje.' },
      { zin: 'Het [zonnetje] schijnt.', tekst: 'Zon → <b>zonnetje</b>. De n verdubbelt, zodat de o kort blijft.' },
      { zin: 'Zij draagt een gouden [kettinkje].', tekst: 'Ketting → <b>kettinkje</b>. De g wordt een k.' },
      { zin: 'Er ligt een groen [blaadje] op de grond.', tekst: 'Blad → <b>blaadje</b>. De korte a wordt een lange aa.' },
      { zin: 'Ik maak een [fotootje] van de hond.', tekst: 'Foto → <b>fotootje</b>. De o verdubbelt.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord is een verkleinwoord?', vraag: 'Klik het verkleinwoord aan.', hint: 'Een verkleinwoord eindigt op -je.',
      zinnen: ['Mijn zus heeft een [hondje].||je', 'Wij kopen een [ijsje] op het strand.||je', 'Er zit een [vogeltje] in de boom.||tje', 'Ik krijg een [kusje] van mijn moeder.||je', 'Het [boompje] in de tuin groeit snel.||pje', 'Doe het [lampje] maar aan.||je', 'Hij geeft mij een [balletje].||etje', 'Zij draagt een [ringetje] aan haar vinger.||etje', 'Ik schrijf een [briefje] aan mijn vriend.||je', 'Het [kettinkje] is van zilver.||nk', 'Wij lopen over een smal [paadje].||lang', 'Ik eet een [pizzaatje] als lunch.||klinker', 'Hij neemt een [taxietje] naar het station.||ie', 'Het [baby’tje] slaapt in de wieg.||apostrof', 'Mag ik een [koekje]?||je', 'Er staat een [bloemetje] op tafel.||etje', 'De kat speelt met een [bolletje] wol.||etje', 'Ik heb een [gaatje] in mijn sok.||lang', 'Mijn broertje heeft een [autootje].||klinker', 'Zij zingt een [liedje].||je', 'Op de foto zie je een [mannetje].||etje', 'Het [deurtje] van de kast is open.||tje', 'Ik koop een [lolly’tje].||apostrof', 'Zet het [glaasje] op tafel.||lang'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede verkleinwoord.', vraag: 'Welk verkleinwoord is goed?', hint: 'Zeg het verkleinwoord hardop. Hoor je -je, -tje, -pje of -etje?',
      zinnen: ['de stoel → het ___|stoeltje|tje|stoeltje,stoelje,stoeletje', 'het raam → het ___|raampje|pje|raampje,raamtje,raamje', 'de bal → het ___|balletje|etje|balletje,baletje,baltje', 'de ketting → het ___|kettinkje|nk|kettinkje,kettingje,kettingetje', 'het blad → het ___|blaadje|lang|blaadje,bladje,bladdetje', 'de foto → het ___|fotootje|klinker|fotootje,fototje,foto’tje', 'de taxi → het ___|taxietje|ie|taxietje,taxitje,taxi’tje', 'de baby → het ___|baby’tje|apostrof|baby’tje,babytje,babietje', 'de boom → het ___|boompje|pje|boompje,boomtje,boomje', 'de zon → het ___|zonnetje|etje|zonnetje,zonetje,zontje', 'de schoen → het ___|schoentje|tje|schoentje,schoenje,schoenetje', 'de koning → het ___|koninkje|nk|koninkje,koningje,koningetje', 'het gat → het ___|gaatje|lang|gaatje,gatje,gattetje', 'de pizza → het ___|pizzaatje|klinker|pizzaatje,pizzatje,pizza’tje', 'de duim → het ___|duimpje|pje|duimpje,duimtje,duimje', 'de pen → het ___|pennetje|etje|pennetje,penetje,pentje', 'het boek → het ___|boekje|je|boekje,boektje,boekpje', 'de kiwi → het ___|kiwietje|ie|kiwietje,kiwitje,kiwi’tje', 'de pony → het ___|pony’tje|apostrof|pony’tje,ponytje,ponietje', 'de deur → het ___|deurtje|tje|deurtje,deurje,deuretje', 'het pad → het ___|paadje|lang|paadje,padje,paddetje', 'de bloem → het ___|bloemetje|etje|bloemetje,bloempje,bloemtje', 'de film → het ___|filmpje|pje|filmpje,filmtje,filmje', 'de paraplu → het ___|parapluutje|klinker|parapluutje,paraplutje,paraplu’tje'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het verkleinwoord.', vraag: 'Typ het verkleinwoord van het woord tussen haakjes.', hint: 'Zeg het verkleinwoord hardop. Moet er iets aan het woord veranderen?',
      zinnen: ['Ik krijg een ___ van mijn opa. (kaart)|kaartje|je', 'Er staat een ___ voor het raam. (stoel)|stoeltje|tje', 'Hij heeft een ___ in de tuin. (boom)|boompje|pje', 'Kijk, een klein ___! (kat)|katje|je', 'Het ___ schijnt vandaag. (zon)|zonnetje|etje', 'Zij draagt een ___ om haar nek. (ketting)|kettinkje|nk', 'Er ligt een ___ op de stoep. (blad)|blaadje|lang', 'Ik maak een ___ van jou. (foto)|fotootje|klinker', 'Wij nemen een ___ naar huis. (taxi)|taxietje|ie', 'Wat een lief ___! (baby)|baby’tje|apostrof', 'Mag ik een ___ water? (glas)|glaasje|lang', 'Ik zing een ___ voor je. (lied)|liedje|je', 'De kinderen spelen met een ___. (bal)|balletje|etje', 'Ik kijk een kort ___. (film)|filmpje|pje', 'Hij geeft haar een ___. (bloem)|bloemetje|etje', 'Het ___ van de kast klemt. (deur)|deurtje|tje', 'Ik eet een ___ als toetje. (kiwi)|kiwietje|ie', 'Er zit een ___ in mijn broek. (gat)|gaatje|lang', 'Zij rijdt op een ___. (pony)|pony’tje|apostrof', 'Hij koopt een ___ op de markt. (vis)|visje|je', 'Ik heb een ___ geschreven. (brief)|briefje|je', 'Wij wonen in een klein ___. (huis)|huisje|je', 'Het ___ zit op een gouden troon. (koning)|koninkje|nk', 'Mijn zusje heeft een ___ in haar haar. (strik)|strikje|je'] }
  ]
};
