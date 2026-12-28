// Lab "Trappen van vergelijking". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/trappen-van-vergelijking.js';

export default {
  hulp: HULP,
  titel: 'Trappen van vergelijking',
  regels: {
    er: 'Vergrotende trap: zet <b>-er</b> achter het woord: diep → dieper.',
    der: 'Het woord eindigt op een <b>r</b>. Bij de vergrotende trap zet je er <b>-der</b> achter: duur → duurder.',
    spelling: 'Vergrotende trap met -er. Let op de spelling: soms verdubbel je de medeklinker (snel → sneller), haal je een klinker weg (leeg → leger) of wordt f een v (braaf → braver).',
    st: 'Overtreffende trap: zet <b>-st</b> achter het woord: diep → diepst.',
    meest: 'Het woord eindigt op <b>-st</b> of <b>-sch</b>. Bij de overtreffende trap gebruik je <b>meest</b>: meest fantastisch.',
    onr: 'Dit woord verandert helemaal: goed → beter → best, veel → meer → meest, weinig → minder → minst.',
    als: 'Bij de <b>stellende trap</b> (even … als, net zo … als) gebruik je <b>als</b>.',
    dan: 'Bij de <b>vergrotende trap</b> (groter, sneller, liever) gebruik je <b>dan</b>.',
    pv: 'Vul de zin in gedachten aan met de persoonsvorm: … dan <b>ik</b> (ben). Dan hoor je welk woord goed is.'
  },
  uitleg: {
    wat: 'Bijvoeglijke naamwoorden hebben drie <b>trappen van vergelijking</b>: de <b>stellende trap</b> (diep), de <b>vergrotende trap</b> (dieper) en de <b>overtreffende trap</b> (diepst). Bij het vergelijken gebruik je <b>als</b> of <b>dan</b>.',
    tabel: [['stellend', 'vergrotend', 'overtreffend'], ['diep', 'dieper', 'diepst'], ['duur', 'duurder', 'duurst'], ['snel', 'sneller', 'snelst'], ['fantastisch', 'fantastischer', 'meest fantastisch'], ['goed', 'beter', 'best']],
    stappen: ['Vergrotende trap: zet -er achter het woord. Eindigt het op een r? Dan -der.', 'Let op de spelling: sneller, leger, braver.', 'Overtreffende trap: zet -st erachter. Eindigt het woord op -st of -sch? Gebruik dan <i>meest</i>.', 'Vergelijk je met <i>even</i> of <i>net zo</i>? Gebruik <b>als</b>. Gebruik je de vergrotende trap? Gebruik <b>dan</b>.'],
    letop: ['Fout: <i>groter als</i>. Goed: <i>groter <b>dan</b></i>.', 'Welk woord komt na als of dan? Vul de zin aan met de persoonsvorm: <i>Hij is ouder dan ik (ben)</i>.', 'Sommige woorden veranderen helemaal: <i>goed, beter, best</i>.'],
    voorbeelden: [
      { id: 'vb-dieper', zin: 'Het meer is [dieper] dan het zwembad.', tekst: 'Vergrotende trap: diep + er = <b>dieper</b>. Daarna <b>dan</b>.' },
      { id: 'vb-duurder', zin: 'De ketting is [duurder] dan de armband.', tekst: 'Duur eindigt op een r. Daarom <b>-der</b>: duurder.' },
      { id: 'vb-diepst', zin: 'De zee is het [diepst].', tekst: 'Overtreffende trap: diep + st = <b>diepst</b>.' },
      { id: 'vb-als', zin: 'De boom is even hoog [als] het huis.', tekst: '<i>Even hoog</i> is de stellende trap. Dan gebruik je <b>als</b>.' },
      { id: 'vb-ik', zin: 'Femke rent sneller dan [ik].', tekst: 'Vul aan: sneller dan ik (ren). Dus <b>ik</b>, niet <i>mij</i>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord is een vergrotende of overtreffende trap?', vraag: 'Klik de vergrotende of overtreffende trap aan.', hint: 'Zoek een woord dat vergelijkt: vaak met -er of -st erachter.',
      zinnen: ['Mijn broer is [groter] dan ik.||spelling', 'Dit is de [mooiste] dag van het jaar.||st', 'De fiets is [duurder] dan de step.||der', 'Wie loopt er het [snelst]?||st', 'Vandaag is het [kouder] dan gisteren.||er', 'Dat was de [leukste] les van de week.||st', 'Mijn tas is [zwaarder] dan die van jou.||der', 'Hij is de [beste] keeper van de club.||onr', 'Deze vraag is [makkelijker] dan de vorige.||er', 'Het is het [meest] [fantastische] boek dat ik ken.||meest', 'Een olifant is [zwaarder] dan een paard.||der', 'Zij heeft het [langste] haar van de klas.||st', 'Deze soep is [lekkerder] dan gisteren.||der', 'Ik vind wiskunde [beter] dan Engels.||onr', 'De Mount Everest is de [hoogste] berg.||st', 'Mijn kamer is [lichter] dan de jouwe.||er', 'De zomer is het [warmst].||st', 'Vandaag ben ik [blijer] dan gisteren.||er', 'Dit is de [duurste] auto in de straat.||st', 'Hij praat [zachter] dan zijn zus.||er', 'Wij hebben [meer] tijd dan zij.||onr', 'Wie is het [oudst] in jullie gezin?||st', 'Mijn hond is [slimmer] dan jouw hond.||spelling', 'De trein is [sneller] dan de bus.||spelling'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm of als / dan.', vraag: 'Wat is goed?', hint: 'Vergrotende trap? Dan dan. Even of net zo? Dan als.',
      zinnen: ['Mijn zus is groter ___ ik.|dan|dan|als,dan', 'Hij is even oud ___ mijn broer.|als|als|als,dan', 'Een pizza is lekkerder ___ een broodje.|dan|dan|dan,als', 'De boom is net zo hoog ___ het huis.|als|als|dan,als', 'Jij kunt beter zingen ___ ik.|dan|dan|als,dan', 'Mijn fiets is even snel ___ die van jou.|als|als|dan,als', 'Het water is hier ___ dan in het zwembad. (diep)|dieper|er|diepper,dieper,diepst', 'Dit horloge is ___ dan die ketting. (duur)|duurder|der|duurer,duurder,duurst', 'De haas is ___ dan de schildpad. (snel)|sneller|spelling|sneller,sneler,snelder', 'Mijn glas is ___ dan het jouwe. (leeg)|leger|spelling|leeger,legger,leger', 'De hond is ___ dan de kat. (braaf)|braver|spelling|braafer,braver,brafer', 'Dit is het ___ cadeau van allemaal. (mooi)|mooiste|st|mooiste,mooist,meest mooie', 'Dat is het ___ verhaal dat ik ken. (fantastisch)|meest fantastische|meest|fantastischste,fantastischer,meest fantastische', 'Zij is de ___ zwemster van de club. (goed)|beste|onr|beste,goedste,betere', 'Ik heb ___ snoep dan jij. (veel)|meer|onr|meer,veeler,meest', 'Hij is ouder dan ___.|ik|pv|ik,mij', 'Femke is even lang als ___.|hij|pv|hem,hij', 'Ik vind jou aardiger dan ___. (dan ik haar vind)|haar|pv|haar,zij', 'Vandaag is het ___ dan gisteren. (warm)|warmer|er|warmmer,warmer,warmst', 'De rivier is ___ dan de sloot. (breed)|breder|spelling|breeder,bredder,breder', 'Dit is de ___ kamer van het huis. (klein)|kleinste|st|kleinste,kleinst,kleinere', 'Dit is de ___ weg naar school. (kort)|kortste|st|korste,kortste,kortst', 'Wij hebben ___ huiswerk dan vorige week. (weinig)|minder|onr|minder,weiniger,minst', 'Mijn opa is ___ dan mijn oma. (oud)|ouder|er|oudder,oudst,ouder'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm.', hint: 'Vergrotend: -er (of -der na r). Overtreffend: -st. Let op de spelling.',
      zinnen: ['De zee is ___ dan het meer. (groot)|groter|spelling', 'Mijn broer is ___ dan ik. (lang)|langer|er', 'Dit is de ___ dag van het jaar. (kort)|kortste|st', 'Een taxi is ___ dan de bus. (duur)|duurder|der', 'Hij is de ___ leerling van de klas. (goed)|beste|onr', 'De slak is ___ dan de mier. (traag)|trager|spelling', 'Vandaag is het ___ dan gisteren. (koud)|kouder|er', 'Dit is het ___ boek dat ik heb. (dik)|dikste|st', 'Mijn tas is ___ dan die van jou. (zwaar)|zwaarder|der', 'Jij bent ___ dan ik. (snel)|sneller|spelling', 'Zij heeft de ___ stem van het koor. (mooi)|mooiste|st', 'Ik eet ___ fruit dan vroeger. (veel)|meer|onr', 'De film was ___ dan het boek. (spannend)|spannender|er', 'Dit is de ___ berg van Nederland. (hoog)|hoogste|st', 'Hij is ___ dan zijn vader. (sterk)|sterker|er', 'Zij is net zo oud ___ ik. (als of dan)|als|als', 'Mijn huis is groter ___ jouw huis. (als of dan)|dan|dan', 'De kat is ___ dan de hond. (lief)|liever|spelling', 'Dat was het ___ moment van de dag. (fijn)|fijnste|st', 'Het is ___ dan je denkt. (makkelijk)|makkelijker|er', 'Zij rent harder dan ___. (ik of mij)|ik|pv', 'Wij hebben ___ tijd dan gisteren. (weinig)|minder|onr', 'Deze appel is ___ dan die peer. (zoet)|zoeter|er', 'Wie is het ___ van jullie? (jong)|jongst/jongste|st'] }
  ]
};
