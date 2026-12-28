// Lab "Welk voorzetsel: naar". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/welk-voorzetsel.js';

export default {
  hulp: HULP,
  titel: 'Naar: nach, zu, in, an of auf?',
  regels: {
    nach: '<b>Nach</b> bij steden, landen en streken <b>zonder lidwoord</b> en bij richtingen: <i lang="de">nach Wien, nach Italien, nach links</i>.',
    zu: '<b>Zu</b> (met Dativ) bij <b>personen</b> en bij een <b>doel</b> waar je heen gaat: <i lang="de">zu Oma, zum Arzt, zur Haltestelle</i>. Zu dem = zum, zu der = zur.',
    in: '<b>In</b> (met Akkusativ) als je ergens <b>binnen</b> gaat, en bij landen <b>met lidwoord</b>: <i lang="de">ins Kino, in die Stadt, in die Schweiz</i>.',
    an: '<b>An</b> (met Akkusativ) als je naar een <b>rand of water</b> gaat: <i lang="de">ans Meer, an den Strand, an die Tafel</i>.',
    auf: '<b>Auf</b> (met Akkusativ) bij iets <b>open of hoogs</b>, bij een feest en bij een eiland: <i lang="de">auf den Berg, auf eine Party, auf die Insel</i>.',
    huis: 'Een vaste uitdrukking: <b>nach Hause</b> = naar huis, <b>zu Hause</b> = thuis.'
  },
  uitleg: {
    wat: 'Het Nederlandse <b>naar</b> heeft in het Duits vijf vertalingen: <b>nach, zu, in, an</b> en <b>auf</b>. Welke je kiest, hangt af van de plek waar je heen gaat.',
    tabel: [['waarheen?', 'voorbeeld'], ['stad, land, richting', '<b>nach</b> Paris, <b>nach</b> links'], ['persoon of doel', '<b>zum</b> Arzt, <b>zur</b> Post'], ['naar binnen', '<b>ins</b> Kino'], ['land met lidwoord', '<b>in</b> die Türkei'], ['water of rand', '<b>ans</b> Meer'], ['open, hoog, feest', '<b>auf</b> den Berg'], ['naar huis', '<b>nach</b> Hause'], ['thuis', '<b>zu</b> Hause']],
    stappen: ['Is het een stad, land of streek <b>zonder lidwoord</b>? <b>nach</b>.', 'Is het een <b>persoon</b>? <b>zu</b>.', 'Ga je ergens <b>binnen</b>, of heeft het land een lidwoord? <b>in</b>.', 'Is het <b>water of een rand</b>? <b>an</b>.', 'Is het <b>open of hoog</b>, een eiland of een feest? <b>auf</b>.', 'Is het gewoon het <b>doel</b> van je tocht? <b>zu</b>.'],
    letop: ['Soms kan er meer: <i lang="de">ich gehe in den Supermarkt</i> (naar binnen) en <i lang="de">ich gehe zum Supermarkt</i> (dat is mijn doel).', '<i lang="de">Zu</i> en <i lang="de">nach</i> krijgen altijd <b>Dativ</b>. <i lang="de">In, an</i> en <i lang="de">auf</i> krijgen bij <i>naar</i> <b>Akkusativ</b>.', 'Ben je er al? Dan wordt het <b>wo</b>: <i lang="de">in Wien, beim Arzt, im Kino, am Meer, auf dem Berg</i>.'],
    voorbeelden: [
      { id: 'vb-nach', zin: 'Wir fahren [nach] Wien.', tekst: 'Een stad zonder lidwoord: <b>nach</b>.' },
      { id: 'vb-zum', zin: 'Ich muss [zum] Zahnarzt.', tekst: 'Een persoon: <b>zu</b> + dem = <b>zum</b>.' },
      { id: 'vb-ans', zin: 'Im Juli fahren wir [ans] Meer.', tekst: 'Water: <b>an</b> + das = <b>ans</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het woord voor naar.', vraag: 'Klik het woord aan dat hier <i>naar</i> betekent (of bij <i>Hause</i> hoort).', hint: 'Zoek <b>nach, zu, zum, zur, in, ins, an, ans</b> of <b>auf</b>.',
      zinnen: ['Morgen fliegen wir [nach] Spanien.||nach', 'Lisa geht [zu] ihrer Freundin.||zu', 'Am Abend gehen wir [ins] Theater.||in', 'Die Familie fährt [an] den Bodensee.||an', 'Sie steigen [auf] den Turm.||auf', 'Ich gehe jetzt [nach] Hause.||huis', 'Biegen Sie hier [nach] rechts ab.||nach', 'Er bringt das Auto [zur] Werkstatt.||zu', 'Meine Tante fährt [in] die Türkei.||in', 'Der Lehrer geht [an] die Tafel.||an', 'Am Samstag gehe ich [auf] eine Hochzeit.||auf', 'Heute bleibt Papa [zu] Hause.||huis', 'Dieser Zug fährt [nach] Dresden.||nach', 'Lauf schnell [zum] Bus!||zu', 'Die Kinder rennen [in] den Garten.||in', 'Wir setzen uns [ans] Fenster.||an', 'Die Kühe kommen [auf] die Wiese.||auf', 'Wie komme ich [zum] Rathaus?||zu', 'Der Hund springt [ins] Wasser.||in', 'Im Sommer reisen sie [nach] Norwegen.||nach'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede voorzetsel.', vraag: 'Welk voorzetsel past in de zin?', hint: 'Stad of land: nach. Persoon: zu. Binnen: in. Water of rand: an. Open of hoog: auf.',
      zinnen: ['Im Herbst fahren wir ___ München.|nach|nach|nach,zu,in', 'Ich gehe heute ___ meinem Onkel.|zu|zu|zu,nach,auf', 'Fliegt ihr ___ die USA?|in|in|nach,in,an', 'Wir wollen ___ Strand.|an den|an|nach den,in den,an den', 'Er klettert ___ Baum.|auf den|auf|auf den,an der,nach dem', 'Um zehn muss ich ___ Hause sein.|zu|huis|nach,zu,in', 'Nach der Schule fahre ich sofort ___ Hause.|nach|huis|nach,zu,in', 'Der Bus fährt ___ links.|nach|nach|zu,nach,an', 'Sie geht mit Fieber ___ Arzt.|zum|zu|zum,nach dem,am', 'Heute Abend gehen wir ___ Disco.|in die|in|in die,nach die,an die', 'Kommst du mit ___ Party von Jonas?|auf die|auf|auf die,nach der,an die', 'Die Kinder laufen ___ Wasser und schwimmen.|ins|in|ins,nach,auf das', 'Wir fahren im Urlaub ___ Nordsee.|an die|an|an die,nach der,auf die', 'Meine Eltern ziehen ___ Schweiz.|in die|in|nach,in die,zu der', 'Unser Flugzeug fliegt ___ Griechenland.|nach|nach|nach,in,zu', 'Geh bitte ___ Frau Müller und frag sie.|zu|zu|zu,nach,an', 'Im Mai fahren wir ___ Insel Rügen.|auf die|auf|auf die,nach die,zu die', 'Der Schüler kommt ___ Tafel und schreibt.|an die|an|an die,nach die,in die', 'Mein Opa will ___ Afrika reisen.|nach|nach|nach,zu,auf', 'Es regnet, wir gehen schnell ___ Haus.|ins|in|ins,nach,ans'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het voorzetsel.', vraag: 'Typ <i>nach, zu, zum, zur, in, an</i> of <i>auf</i>. Kijk ook naar het lidwoord dat er al staat.', hint: 'Staat er al <b>den, die</b> of <b>das</b>? Dan is het in, an of auf. Staat er geen lidwoord? Dan nach, zu, zum of zur.',
      zinnen: ['Wir fahren mit dem Zug ___ Hamburg.|nach|nach', 'Im Winter fliegen viele Vögel ___ Afrika.|nach|nach', 'Gehen Sie zuerst ___ rechts.|nach|nach', 'Meine Freundin zieht ___ Österreich.|nach|nach', 'Am Sonntag gehen wir ___ unserer Oma.|zu|zu', 'Ich habe Zahnschmerzen und muss ___ Zahnarzt.|zum|zu', 'Mama ist krank und geht ___ Ärztin.|zur|zu', 'Kommst du heute ___ mir?|zu|zu', 'Im August reisen wir ___ die Türkei.|in|in', 'Die Katze läuft ___ das Haus und legt sich ins Bett.|in|in', 'Er packt die Hefte ___ die Tasche.|in|in', 'Wir fahren ___ das Meer und baden dort.|an|an', 'Sie hängt das Bild ___ die Wand.|an|an', 'Wir laufen ___ den Strand und bauen eine Burg.|an|an', 'Die Männer steigen ___ den Berg.|auf|auf', 'Stell die Teller ___ den Tisch!|auf|auf', 'Mein Bruder geht heute ___ eine Party.|auf|auf', 'Es ist spät, ich gehe ___ Hause.|nach|huis', 'Am Abend sitzen wir ___ Hause vor dem Fernseher.|zu|huis', 'Nächstes Jahr fliegt meine Klasse ___ Island.|nach|nach'] }
  ]
};
