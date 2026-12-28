// Lab "Sterk of zwak?". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import boom from './schema-werkwoordspelling.js';
import HULP from './hulp/sterk-zwak.js';

export default {
  hulp: HULP,
  titel: 'Sterk of zwak?',
  regels: {
    sterk: 'Dit werkwoord is <b>sterk</b>: de klank verandert in de verleden tijd. Je plakt er geen -de of -te achter.',
    zwak: 'Dit werkwoord is <b>zwak</b>: de klank blijft hetzelfde in de verleden tijd. Je zet -de of -te achter de ik-vorm.'
  },
  uitleg: {
    wat: 'Er zijn <b>sterke</b> en <b>zwakke</b> werkwoorden. Bij een <b>sterk</b> werkwoord verandert de klank in de verleden tijd: lopen → liep. Bij een <b>zwak</b> werkwoord blijft de klank hetzelfde. Je zet er dan -de of -te achter: spelen → speelde.',
    tabel: [['sterk', 'lopen → liep', 'kijken → keek', 'drinken → dronk'], ['zwak', 'spelen → speelde', 'werken → werkte', 'fietsen → fietste']],
    stappen: ['Neem het hele werkwoord, bijvoorbeeld <i>drinken</i>.', 'Zet het in de verleden tijd: gisteren … ik.', 'Verandert de klank (drinken → dronk)? Dan is het werkwoord <b>sterk</b>.', 'Blijft de klank hetzelfde en komt er -de of -te achter (werken → werkte)? Dan is het werkwoord <b>zwak</b>.'],
    letop: ['Je kunt een sterk werkwoord niet met een regel maken. Leer de vormen en kijk bij twijfel in een woordenboek.', 'Kijk naar de klank, niet alleen naar de letters: <i>spelen → speelde</i> is zwak. De klank blijft <i>ee</i>.', 'De meeste werkwoorden zijn zwak. Nieuwe werkwoorden, zoals <i>appen</i> en <i>vloggen</i>, zijn altijd zwak.'],
    voorbeelden: [
      { id: 'vb-liep', zin: 'Gisteren [liep] ik naar school.', tekst: '<i>Lopen</i> wordt <b>liep</b>. De klank verandert: dit werkwoord is <b>sterk</b>.' },
      { id: 'vb-speelde', zin: 'Gisteren [speelde] ik voetbal.', tekst: '<i>Spelen</i> wordt <b>speelde</b>. De klank blijft hetzelfde en er komt -de achter: <b>zwak</b>.' },
      { id: 'vb-dronk', zin: 'Mijn zus [dronk] een glas melk.', tekst: '<i>Drinken</i> wordt <b>dronk</b>. De i wordt een o: <b>sterk</b>.' },
      { id: 'vb-werkten', zin: 'Wij [werkten] de hele dag in de tuin.', tekst: '<i>Werken</i> wordt <b>werkten</b>. De klank blijft hetzelfde: <b>zwak</b>.' },
      { id: 'vb-schreef', zin: 'Hij [schreef] een lange brief.', tekst: '<i>Schrijven</i> wordt <b>schreef</b>. De ij wordt ee: <b>sterk</b>.' }
    ],
    boom
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk werkwoord staat in de verleden tijd?', vraag: 'Klik het werkwoord in de verleden tijd aan.', hint: 'Zoek het werkwoord dat vertelt wat er gebeurde. Het staat in de verleden tijd.',
      zinnen: ['Gisteren [keek] ik een film.||sterk', 'Vorige week [fietste] ik naar Amsterdam.||zwak', 'De hond [sliep] de hele middag.||sterk', 'Mijn vader [kookte] spaghetti.||zwak', 'Wij [zwommen] in het meer.||sterk', 'Zij [woonde] vroeger in Groningen.||zwak', 'Het kind [viel] van zijn fiets.||sterk', 'De leraar [legde] de som uit.||zwak', 'Ik [vond] een euro op straat.||sterk', 'Mijn broer [speelde] gitaar.||zwak', 'Jullie [zongen] een lied voor oma.||sterk', 'De kinderen [dansten] op het schoolplein.||zwak', 'Na de les [at] ik een appel.||sterk', 'Zij [wachtte] lang op de bus.||zwak', 'De trein [reed] te laat.||sterk', 'Wij [luisterden] naar de radio.||zwak', 'Hij [gaf] mij een cadeautje.||sterk', 'Ik [belde] mijn tante.||zwak', 'Het vliegtuig [vloog] boven de wolken.||sterk', 'Mijn moeder [werkte] in een ziekenhuis.||zwak', 'Wij [lazen] een spannend verhaal.||sterk', 'De vogels [floten] in de boom.||sterk', 'Ik [maakte] een tekening.||zwak', 'De jongen [won] de wedstrijd.||sterk'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Is het werkwoord sterk of zwak?', vraag: 'Is dit werkwoord sterk of zwak?', opties: ['sterk', 'zwak'], hint: 'Verandert de klank in de verleden tijd? Dan is het sterk.',
      zinnen: ['lopen → liep: ___|sterk|sterk', 'spelen → speelde: ___|zwak|zwak', 'drinken → dronk: ___|sterk|sterk', 'werken → werkte: ___|zwak|zwak', 'kijken → keek: ___|sterk|sterk', 'fietsen → fietste: ___|zwak|zwak', 'zingen → zong: ___|sterk|sterk', 'wonen → woonde: ___|zwak|zwak', 'eten → at: ___|sterk|sterk', 'maken → maakte: ___|zwak|zwak', 'rijden → reed: ___|sterk|sterk', 'dansen → danste: ___|zwak|zwak', 'vinden → vond: ___|sterk|sterk', 'leren → leerde: ___|zwak|zwak', 'slapen → sliep: ___|sterk|sterk', 'hopen → hoopte: ___|zwak|zwak', 'lezen → las: ___|sterk|sterk', 'bellen → belde: ___|zwak|zwak', 'geven → gaf: ___|sterk|sterk', 'leven → leefde: ___|zwak|zwak', 'vallen → viel: ___|sterk|sterk', 'wandelen → wandelde: ___|zwak|zwak', 'schrijven → schreef: ___|sterk|sterk', 'praten → praatte: ___|zwak|zwak'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de verleden tijd.', vraag: 'Typ het werkwoord in de verleden tijd.', hint: 'Is het werkwoord sterk (klank verandert) of zwak (-de of -te erachter)?',
      zinnen: ['Gisteren ___ ik naar de winkel. (lopen)|liep|sterk', 'Vorige week ___ ik tennis. (spelen)|speelde|zwak', 'Hij ___ een glas sap. (drinken)|dronk|sterk', 'Zij ___ een vlog over haar vakantie. (maken)|maakte|zwak', 'Ik ___ een boek over dino’s. (lezen)|las|sterk', 'Mijn oom ___ in een fabriek. (werken)|werkte|zwak', 'De kat ___ op de bank. (slapen)|sliep|sterk', 'Ik ___ mijn oma op haar verjaardag. (bellen)|belde|zwak', 'Het meisje ___ een mooi lied. (zingen)|zong|sterk', 'Hij ___ de hele avond. (dansen)|danste|zwak', 'Ik ___ een kaart aan mijn vriendin. (schrijven)|schreef|sterk', 'Zij ___ vroeger in Zwolle. (wonen)|woonde|zwak', 'De jongen ___ een doelpunt. (maken)|maakte|zwak', 'Ik ___ mijn telefoon onder de bank. (vinden)|vond|sterk', 'De vrouw ___ op een paard. (rijden)|reed|sterk', 'Mijn zus ___ voor haar toets. (leren)|leerde|zwak', 'Ik ___ een broodje kaas. (eten)|at|sterk', 'Hij ___ op een zesje. (hopen)|hoopte|zwak', 'Het glas ___ op de grond. (vallen)|viel|sterk', 'Zij ___ met haar buurvrouw. (praten)|praatte|zwak', 'Ik ___ mijn vriend een cadeau. (geven)|gaf|sterk', 'De klas ___ door het bos. (wandelen)|wandelde|zwak', 'Wie ___ er naar de film? (kijken)|keek|sterk', 'Hij ___ de bal over de schutting. (schieten)|schoot|sterk'] }
  ]
};
