// Lab "Voorzetsels met een vaste naamval". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const O = { m: 'den,dem', v: 'die,der', o: 'das,dem' };
const metOpties = z => `${z}|${O[z.match(/\((m|v|o)\)/)[1]]}`;
import HULP from './hulp/voorzetsels-vaste-naamval.js';

export default {
  hulp: HULP,
  titel: 'Voorzetsels met een vaste naamval',
  regels: {
    akk: 'Na <b>für, ohne, durch, gegen</b> en <b>um</b> komt altijd de <b>Akkusativ</b> (4e naamval): <b>den, die, das</b>.',
    dat: 'Na <b>mit, aus, nach, bei, von, zu</b> en <b>seit</b> komt altijd de <b>Dativ</b> (3e naamval): <b>dem, der, dem</b>.'
  },
  uitleg: {
    wat: 'Na een voorzetsel staat het woord in het Duits in een <b>naamval</b>. Bij een groep voorzetsels is dat altijd dezelfde. Die leer je uit je hoofd.',
    tabel: [['altijd Akkusativ', 'für, ohne, durch, gegen, um', '<b>den</b> / die / das'], ['altijd Dativ', 'mit, aus, nach, bei, von, zu, seit', '<b>dem</b> / <b>der</b> / <b>dem</b>']],
    stappen: ['Zoek het voorzetsel.', 'Hoort het bij de Akkusativ-groep of bij de Dativ-groep?', 'Kies het lidwoord dat bij de naamval en het geslacht hoort.'],
    letop: ['Ezelsbruggetje Dativ: <i lang="de">aus, bei, mit, nach, seit, von, zu</i>.', 'Vaak trekken voorzetsel en lidwoord samen: <i lang="de">zu dem → zum, zu der → zur, von dem → vom, bei dem → beim</i>.', 'Bij vrouwelijk en onzijdig zie je de Akkusativ niet: <i lang="de">für die Mutter, für das Kind</i>.'],
    voorbeelden: [
      { id: 'vb-fur', zin: 'Das Geschenk ist [für] den Vater.', tekst: '<b>Für</b> krijgt altijd Akkusativ. <i>Vater</i> is mannelijk: <b>den</b>.' },
      { id: 'vb-mit', zin: 'Ich fahre [mit] dem Bus.', tekst: '<b>Mit</b> krijgt altijd Dativ. <i>Bus</i> is mannelijk: <b>dem</b>.' },
      { id: 'vb-aus', zin: 'Sie kommt [aus] der Schule.', tekst: '<b>Aus</b> krijgt altijd Dativ. <i>Schule</i> is vrouwelijk: <b>der</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het voorzetsel.', vraag: 'Klik het voorzetsel aan.', hint: 'Zoek een woord als <b>für, ohne, durch, gegen, um, mit, aus, nach, bei, von</b> of <b>seit</b>.',
      zinnen: ['Das Geschenk ist [für] den Vater.||akk', 'Ich fahre [mit] dem Bus.||dat', 'Sie kommt [aus] der Schule.||dat', 'Wir gehen [ohne] den Hund.||akk', 'Er läuft [durch] den Park.||akk', '[Nach] dem Essen spielen wir.||dat', 'Das Auto fährt [gegen] den Baum.||akk', 'Ich wohne [bei] der Oma.||dat', 'Wir sitzen [um] den Tisch.||akk', 'Der Brief ist [von] der Lehrerin.||dat', 'Sie spielt [mit] der Katze.||dat', 'Ich lerne [für] den Test.||akk', '[Seit] dem Sommer wohne ich hier.||dat', 'Er geht [ohne] die Jacke.||akk', 'Wir fahren [durch] die Stadt.||akk', 'Das Kind kommt [aus] dem Haus.||dat', '[Nach] der Schule gehe ich nach Hause.||dat', 'Sie laufen [um] das Haus.||akk', 'Ich spiele [gegen] die Mannschaft.||akk', 'Er arbeitet [mit] dem Computer.||dat'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede lidwoord.', vraag: 'Welk lidwoord past achter het voorzetsel? (m), (v) of (o).', hint: 'Für, ohne, durch, gegen, um: Akkusativ. Mit, aus, nach, bei, von, seit: Dativ.',
      zinnen: ['Ich fahre mit ___ Bus (m).|dem|dat', 'Das ist für ___ Vater (m).|den|akk', 'Sie kommt aus ___ Küche (v).|der|dat', 'Wir gehen ohne ___ Jacke (v).|die|akk', 'Er spielt mit ___ Auto (o).|dem|dat', 'Ich gehe ohne ___ Handy (o).|das|akk', 'Wir laufen durch ___ Wald (m).|den|akk', 'Nach ___ Film (m) gehen wir essen.|dem|dat', 'Sie fährt durch ___ Stadt (v).|die|akk', 'Nach ___ Pause (v) haben wir Deutsch.|der|dat', 'Der Ball fliegt gegen ___ Fenster (o).|das|akk', 'Er kommt aus ___ Zimmer (o).|dem|dat', 'Wir sitzen um ___ Tisch (m).|den|akk', 'Seit ___ Unfall (m) fährt er nicht mehr.|dem|dat', 'Ich kaufe ein Buch für ___ Mutter (v).|die|akk', 'Sie spricht mit ___ Lehrerin (v).|der|dat', 'Wir laufen um ___ Haus (o).|das|akk', 'Nach ___ Spiel (o) duschen wir.|dem|dat', 'Er spielt gegen ___ Bruder (m).|den|akk', 'Der Brief ist von ___ Tante (v).|der|dat'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het lidwoord.', vraag: 'Typ het lidwoord: <i>den</i>, <i>die</i>, <i>das</i>, <i>dem</i> of <i>der</i>.', hint: 'Welke naamval hoort bij het voorzetsel? Welk geslacht heeft het woord?',
      zinnen: ['Ich spiele mit ___ Hund (m).|dem|dat', 'Das Eis ist für ___ Bruder (m).|den|akk', 'Er kommt aus ___ Stadt (v).|der|dat', 'Sie geht ohne ___ Tasche (v).|die|akk', 'Wir fahren mit ___ Fahrrad (o).|dem|dat', 'Ich trainiere für ___ Spiel (o).|das|akk', 'Der Zug fährt durch ___ Tunnel (m).|den|akk', 'Nach ___ Unterricht (m) gehe ich nach Hause.|dem|dat', 'Er geht durch ___ Tür (v).|die|akk', 'Seit ___ Party (v) sind wir Freunde.|der|dat', 'Sie schaut durch ___ Fenster (o).|das|akk', 'Wir kommen aus ___ Kino (o).|dem|dat', 'Ich laufe um ___ See (m).|den|akk', 'Sie fährt mit ___ Zug (m).|dem|dat', 'Das Auto fährt gegen ___ Wand (v).|die|akk', 'Ich wohne bei ___ Tante (v).|der|dat', 'Wir sitzen um ___ Feuer (o).|das|akk', 'Er spielt mit ___ Handy (o).|dem|dat', 'Ich gehe ohne ___ Mantel (m).|den|akk', 'Das Foto ist von ___ Oma (v).|der|dat'] }
  ]
};
