// Lab "Persoonlijke voornaamwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const T = { ik: 'ich,mich,mir', jij: 'du,dich,dir', hij: 'er,ihn,ihm', 'zij': 'sie,ihr', wij: 'wir,uns', jullie: 'ihr,euch', 'zij, meervoud': 'sie,ihnen' };
const metOpties = z => `${z}|${T[z.match(/\((ik|jij|hij|zij, meervoud|zij|wij|jullie)\)/)[1]]}`;
import HULP from './hulp/persoonlijke-voornaamwoorden.js';

export default {
  hulp: HULP,
  titel: 'Persoonlijke voornaamwoorden: ich, mich, mir …',
  regels: {
    nom: 'Het voornaamwoord is het <b>onderwerp</b> (1e naamval): <b>ich, du, er, sie, es, wir, ihr, sie</b>.',
    akk: 'Het voornaamwoord is het <b>lijdend voorwerp</b>, of staat na <i lang="de">für, ohne, gegen</i> (4e naamval): <b>mich, dich, ihn, sie, es, uns, euch, sie</b>.',
    dat: 'Het voornaamwoord is het <b>meewerkend voorwerp</b>, of staat na <i lang="de">helfen, danken, mit, bei, von, zu</i> (3e naamval): <b>mir, dir, ihm, ihr, uns, euch, ihnen</b>.'
  },
  uitleg: {
    wat: 'Een persoonlijk voornaamwoord verandert met zijn <b>functie</b> in de zin, net als in het Nederlands: <i>ik – mij</i>, <i>hij – hem</i>. Het Duits heeft drie vormen: voor het onderwerp, voor de 4e naamval en voor de 3e naamval.',
    tabel: [['', 'onderwerp', '4e naamval', '3e naamval'], ['ik', 'ich', '<b>mich</b>', '<b>mir</b>'], ['jij', 'du', '<b>dich</b>', '<b>dir</b>'], ['hij', 'er', '<b>ihn</b>', '<b>ihm</b>'], ['zij (ev.)', 'sie', '<b>sie</b>', '<b>ihr</b>'], ['wij', 'wir', '<b>uns</b>', '<b>uns</b>'], ['jullie', 'ihr', '<b>euch</b>', '<b>euch</b>'], ['zij (mv.)', 'sie', '<b>sie</b>', '<b>ihnen</b>']],
    stappen: ['Is het voornaamwoord het onderwerp? Eerste kolom.', 'Hoort er de 3e naamval bij (helfen, danken, antworten, gehören, gefallen, geben; mit, bei, von, zu)? Derde kolom.', 'Anders, bij een lijdend voorwerp of na für, ohne, gegen: tweede kolom.'],
    letop: ['<i lang="de">Ich helfe <b>dir</b></i> (3e naamval), maar <i lang="de">ich sehe <b>dich</b></i> (4e naamval).', '<i lang="de">Ihr</i> kan <i>jullie</i> (onderwerp) zijn, of <i>haar</i> (3e naamval).', 'Bij <i>wir</i> en <i>ihr</i> zijn de 3e en 4e naamval gelijk: <i lang="de">uns, euch</i>.'],
    voorbeelden: [
      { id: 'vb-mich', zin: 'Der Lehrer sieht [mich].', tekst: 'Lijdend voorwerp bij <i>sehen</i>: 4e naamval van ich: <b>mich</b>.' },
      { id: 'vb-mir', zin: 'Meine Oma hilft [mir].', tekst: 'Na <i>helfen</i> komt de 3e naamval: <b>mir</b>.' },
      { id: 'vb-dich', zin: 'Das Geschenk ist für [dich].', tekst: 'Na <i>für</i> komt de 4e naamval: <b>dich</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het persoonlijk voornaamwoord.', vraag: 'Klik het persoonlijk voornaamwoord aan.', hint: 'Zoek een woord als <b>mich, mir, dich, dir, ihn, ihm, uns, euch</b> of <b>ihnen</b>.',
      zinnen: ['Der Lehrer sieht [mich].||akk', 'Meine Oma hilft [mir].||dat', 'Das Geschenk ist für [dich].||akk', 'Tom spielt mit [ihm].||dat', 'Die Lehrerin fragt [ihn].||akk', 'Das Buch gehört [ihr].||dat', 'Papa besucht [uns] morgen.||akk', 'Die Nachbarn danken [uns].||dat', 'Lisa kennt [euch] gut.||akk', 'Der Film gefällt [ihnen].||dat', 'Mama sucht [dich].||akk', 'Anna schreibt [dir] einen Brief.||dat', 'Der Hund liebt [sie] sehr.||akk', 'Der Arzt hilft [ihm].||dat', 'Die Kinder hören [mich] nicht.||akk', 'Opa gibt [mir] ein Eis.||dat', 'Das Auto fährt ohne [uns].||akk', 'Max kommt zu [euch].||dat', 'Die Katze mag [ihn].||akk', 'Die Schüler antworten [ihr].||dat'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm past? Het Nederlandse woord staat tussen haakjes.', hint: 'Onderwerp, 4e naamval of 3e naamval? Let op het werkwoord en het voorzetsel.',
      zinnen: ['Der Lehrer fragt ___. (ik)|mich|akk', 'Meine Schwester hilft ___. (ik)|mir|dat', '___ wohne in Zwolle. (ik)|ich|nom', 'Ich sehe ___. (jij)|dich|akk', 'Ich helfe ___. (jij)|dir|dat', '___ bist mein Freund. (jij)|du|nom', 'Wir besuchen ___. (hij)|ihn|akk', 'Wir danken ___. (hij)|ihm|dat', '___ spielt Fußball. (hij)|er|nom', 'Ich kenne ___ gut. (zij)|sie|akk', 'Ich gebe ___ ein Buch. (zij)|ihr|dat', 'Die Lehrerin sieht ___. (wij)|uns|akk', '___ gehen ins Kino. (wij)|wir|nom', 'Der Trainer sucht ___. (jullie)|euch|akk', 'Das Spiel gefällt ___. (jullie)|euch|dat', 'Ich höre ___ nicht. (zij, meervoud)|sie|akk', 'Wir helfen ___. (zij, meervoud)|ihnen|dat', 'Das Geschenk ist für ___. (hij)|ihn|akk', 'Ich spiele mit ___. (hij)|ihm|dat', 'Kommst du mit ___? (ik)|mir|dat'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het voornaamwoord.', vraag: 'Typ het persoonlijk voornaamwoord. Het Nederlandse woord staat tussen haakjes.', hint: 'Welke naamval hoort bij het werkwoord of voorzetsel? Zoek de vorm in de tabel bij Uitleg.',
      zinnen: ['Meine Mutter sucht ___. (ik)|mich|akk', 'Mein Vater hilft ___. (ik)|mir|dat', 'Der Hund mag ___. (jij)|dich|akk', 'Das Buch gehört ___. (jij)|dir|dat', 'Ich besuche ___ morgen. (hij)|ihn|akk', 'Ich antworte ___. (hij)|ihm|dat', 'Wir fragen ___. (zij)|sie|akk', 'Wir danken ___. (zij)|ihr|dat', 'Oma besucht ___. (wij)|uns|akk', 'Opa schreibt ___. (wij)|uns|dat', 'Ich sehe ___ morgen. (jullie)|euch|akk', 'Ich helfe ___. (jullie)|euch|dat', 'Der Lehrer kennt ___. (zij, meervoud)|sie|akk', 'Der Film gefällt ___. (zij, meervoud)|ihnen|dat', 'Das ist für ___. (ik)|mich|akk', 'Sie geht mit ___. (ik)|mir|dat', 'Ohne ___ gehe ich nicht. (jij)|dich|akk', 'Ich komme zu ___. (jij)|dir|dat', 'Wir spielen gegen ___. (hij)|ihn|akk', 'Ich wohne bei ___. (zij)|ihr|dat'] }
  ]
};
