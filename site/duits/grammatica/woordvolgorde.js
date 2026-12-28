// Lab "Woordvolgorde". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/woordvolgorde.js';

export default {
  hulp: HULP,
  titel: 'Woordvolgorde: werkwoord op plaats twee',
  regels: {
    v2: 'In een hoofdzin staat het werkwoord altijd op de <b>tweede plaats</b>. Begint de zin met tijd of plaats, dan komt het onderwerp <b>achter</b> het werkwoord.',
    bijzin: 'In een bijzin met <b>weil</b>, <b>dass</b> of <b>wenn</b> staat het werkwoord helemaal <b>achteraan</b>.'
  },
  uitleg: {
    wat: 'De Duitse woordvolgorde lijkt veel op de Nederlandse. In een mededelende <b>hoofdzin</b> staat de persoonsvorm op de tweede <b>zinsdeelplaats</b>, niet noodzakelijk als tweede woord. In een <b>bijzin</b> (na <i lang="de">weil, dass, wenn</i>) gaat het werkwoord naar het einde.',
    tabel: [['hoofdzin', 'Ich <b>gehe</b> heute ins Kino.'], ['hoofdzin, begint met tijd', 'Heute <b>gehe</b> ich ins Kino.'], ['bijzin', '…, weil ich krank <b>bin</b>.'], ['bijzin', '…, dass er morgen <b>kommt</b>.']],
    stappen: ['Wat staat er vooraan: het onderwerp, of iets anders (tijd, plaats)?', 'Zet de persoonsvorm op zinsdeelplaats 2. Het eerste zinsdeel mag uit meerdere woorden bestaan.', 'Staat er iets anders vooraan? Dan komt het onderwerp direct na het werkwoord.', 'Bijzin met weil, dass of wenn: werkwoord achteraan.'],
    letop: ['Vóór <i lang="de">weil, dass</i> en <i lang="de">wenn</i> staat een komma.', 'Net als in het Nederlands: <i>Vandaag <b>ga</b> ik</i> = <i lang="de">Heute <b>gehe</b> ich</i>.', '<i lang="de">Weil</i> = omdat, <i lang="de">dass</i> = dat, <i lang="de">wenn</i> = als.'],
    voorbeelden: [
      { id: 'vb-gehe', zin: 'Heute [gehe] ich ins Kino.', tekst: '<i>Heute</i> staat vooraan. Het werkwoord <b>gehe</b> staat op plaats twee, daarna het onderwerp <i>ich</i>.' },
      { id: 'vb-spielen', zin: 'Am Montag [spielen] wir Fußball.', tekst: '<i>Am Montag</i> is samen plaats één. Dan de persoonsvorm <b>spielen</b>.<br><b>1</b> <span lang="de">Am frühen Morgen</span> · <b>2</b> <span lang="de"><b>gehe</b></span> · <span lang="de">ich zum Bahnhof.</span><br>Drie woorden vormen samen zinsdeel 1. In een bijzin met <i>weil</i> gaat de persoonsvorm juist achteraan.' },
      { id: 'vb-bin', zin: 'Ich bleibe zu Hause, weil ich krank [bin].', tekst: 'Bijzin met <i>weil</i>: het werkwoord <b>bin</b> staat achteraan.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het werkwoord op plaats twee.', vraag: 'Klik de persoonsvorm aan (het werkwoord dat bij het onderwerp hoort).', hint: 'In een hoofdzin staat het op de tweede plaats. De eerste plaats kan uit meer woorden bestaan.',
      zinnen: ['Heute [gehe] ich ins Kino.||v2', 'Am Montag [spielen] wir Fußball.||v2', 'Morgen [kommt] meine Oma.||v2', 'Jetzt [machen] wir Hausaufgaben.||v2', 'Im Sommer [fahren] wir nach Spanien.||v2', 'Dann [essen] wir Pizza.||v2', 'Um acht Uhr [beginnt] die Schule.||v2', 'Nach der Schule [spiele] ich Tennis.||v2', 'Am Wochenende [schlafe] ich lange.||v2', 'Heute Abend [sehen] wir einen Film.||v2', 'In Berlin [wohnt] mein Onkel.||v2', 'Gestern [war] ich krank.||v2', 'Manchmal [lese] ich ein Buch.||v2', 'Im Winter [ist] es kalt.||v2', 'Nächste Woche [haben] wir Ferien.||v2', 'Jeden Tag [lerne] ich Deutsch.||v2', 'Zu Hause [spricht] er Englisch.||v2', 'Am Abend [höre] ich Musik.||v2', 'Bald [kommt] der Bus.||v2', 'Hier [wohnen] meine Freunde.||v2'] },
    { id: 'orden1', vorm: 'orden', naam: 'Hoofdzin', kort: 'Zet een hoofdzin in de goede volgorde.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Begin met het woord met de hoofdletter. Daarna komt direct het werkwoord, dan het onderwerp.',
      zinnen: ['Heute gehe ich ins~Kino.||v2', 'Morgen spielen wir Tennis.||v2', 'Jetzt mache ich meine~Hausaufgaben.||v2', 'Am~Montag haben wir Sport.||v2', 'Im~Sommer fahren wir nach~Italien.||v2', 'Dann essen wir eine~Pizza.||v2', 'Um~acht~Uhr beginnt die~Schule.||v2', 'Nach~der~Schule spiele ich Fußball.||v2', 'Am~Wochenende schlafe ich lange.||v2', 'Heute~Abend sehen wir einen~Film.||v2', 'Gestern war ich krank.||v2', 'Manchmal lese ich ein~Buch.||v2', 'Im~Winter ist es kalt.||v2', 'Jeden~Tag lerne ich Deutsch.||v2', 'Am~Abend höre ich Musik.||v2', 'Morgen besuche ich meine~Oma.||v2', 'Heute bleibe ich zu~Hause.||v2', 'Am~Samstag gehen wir einkaufen.||v2', 'Jetzt trinke ich einen~Tee.||v2', 'Im~Juli haben wir Ferien.||v2'] },
    { id: 'orden2', vorm: 'orden', naam: 'Bijzin', kort: 'Zet een zin met weil, dass of wenn in de goede volgorde.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Begin met het deel met de hoofdletter. Na weil, dass of wenn: eerst het onderwerp; het werkwoord komt helemaal achteraan.',
      zinnen: ['Ich~bleibe~zu~Hause, weil ich krank bin.||bijzin', 'Er~kommt~nicht, weil er keine~Zeit hat.||bijzin', 'Ich~weiß, dass du müde bist.||bijzin', 'Wir~gehen~schwimmen, wenn das~Wetter schön ist.||bijzin', 'Sie~lernt~viel, weil sie einen~Test hat.||bijzin', 'Ich~glaube, dass er morgen kommt.||bijzin', 'Wir~spielen~draußen, wenn die~Sonne scheint.||bijzin', 'Er~isst~nichts, weil er keinen~Hunger hat.||bijzin', 'Ich~hoffe, dass du gewinnst.||bijzin', 'Sie~ruft~an, wenn sie zu~Hause ist.||bijzin', 'Ich~bin~froh, weil wir Ferien haben.||bijzin', 'Er~sagt, dass er Fußball spielt.||bijzin', 'Wir~bleiben~hier, weil es regnet.||bijzin', 'Ich~helfe~dir, wenn du Hilfe brauchst.||bijzin', 'Sie~weiß, dass ich in~Zwolle wohne.||bijzin', 'Ich~trinke~Wasser, weil ich Durst habe.||bijzin', 'Er~lacht, weil der~Film lustig ist.||bijzin', 'Wir~fahren~Rad, wenn es warm ist.||bijzin', 'Ich~denke, dass sie Deutsch lernt.||bijzin', 'Sie~schläft~lange, weil sie müde ist.||bijzin'] }
  ]
};
