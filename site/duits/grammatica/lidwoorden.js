// Lab "Lidwoorden": der, die, das en ein, eine. Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// (m) = mannelijk, (v) = vrouwelijk, (o) = onzijdig, (mv) = meervoud. Alleen de eerste naamval (het onderwerp).
import HULP from './hulp/lidwoorden.js';

export default {
  hulp: HULP,
  titel: 'Lidwoorden: der, die, das, ein, eine',
  regels: {
    m: 'Het woord is <b>mannelijk</b>: <b>der</b> (de/het) of <b>ein</b> (een).',
    v: 'Het woord is <b>vrouwelijk</b>: <b>die</b> (de/het) of <b>eine</b> (een).',
    o: 'Het woord is <b>onzijdig</b>: <b>das</b> (de/het) of <b>ein</b> (een).',
    mv: 'Het woord staat in het <b>meervoud</b>. Dan is het altijd <b>die</b>.'
  },
  uitleg: {
    wat: 'In het Duits is elk zelfstandig naamwoord <b>mannelijk</b>, <b>vrouwelijk</b> of <b>onzijdig</b>. Daar hoort <b>der</b>, <b>die</b> of <b>das</b> bij. <i>Een</i> is <b>ein</b> of <b>eine</b>. In dit lab is het woord steeds het onderwerp van de zin.',
    tabel: [['mannelijk', '<b>der</b> Hund', '<b>ein</b> Hund'], ['vrouwelijk', '<b>die</b> Katze', '<b>eine</b> Katze'], ['onzijdig', '<b>das</b> Buch', '<b>ein</b> Buch'], ['meervoud', '<b>die</b> Bücher', 'Bücher']],
    stappen: ['Zoek het zelfstandig naamwoord. Je herkent het aan de hoofdletter.', 'Staat het in het meervoud? Kies <b>die</b>.', 'Enkelvoud: is het mannelijk (m), vrouwelijk (v) of onzijdig (o)?', 'Kies <b>der</b>, <b>die</b> of <b>das</b>. Voor <i>een</i>: <b>eine</b> bij vrouwelijk, anders <b>ein</b>.'],
    letop: ['Leer elk woord met zijn lidwoord: <i lang="de">der Tisch, die Lampe, das Fenster</i>.', 'Het geslacht is vaak anders dan in het Nederlands: <i lang="de">das Auto, das Mädchen, die Uhr</i>.', 'In het meervoud is er geen woord voor <i>een</i>: <i lang="de">Das sind Bücher.</i>'],
    voorbeelden: [
      { id: 'vb-der', zin: '[Der] Hund schläft.', tekst: '<i>Hund</i> is mannelijk. Dus <b>der</b>.' },
      { id: 'vb-die', zin: '[Die] Katze trinkt Milch.', tekst: '<i>Katze</i> is vrouwelijk. Dus <b>die</b>.' },
      { id: 'vb-das', zin: '[Das] Buch ist neu.', tekst: '<i>Buch</i> is onzijdig. Dus <b>das</b>.' },
      { id: 'vb-die-2', zin: '[Die] Kinder spielen draußen.', tekst: '<i>Kinder</i> staat in het meervoud. Dus <b>die</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het lidwoord in de zin.', vraag: 'Klik het lidwoord aan.', hint: 'Zoek <b>der, die, das, ein</b> of <b>eine</b>. Het staat vóór een woord met een hoofdletter.',
      zinnen: ['[Der] Hund schläft.||m', '[Die] Katze trinkt Milch.||v', '[Das] Buch ist neu.||o', '[Die] Kinder spielen draußen.||mv', '[Der] Lehrer kommt später.||m', '[Die] Schule ist groß.||v', '[Das] Auto ist rot.||o', '[Die] Schuhe sind schmutzig.||mv', 'Hier wohnt [ein] Arzt.||m', 'Hier liegt [eine] Tasche.||v', 'Dort steht [ein] Fahrrad.||o', '[Der] Tisch ist rund.||m', '[Die] Lampe ist kaputt.||v', '[Das] Mädchen lacht.||o', '[Die] Bücher sind schwer.||mv', '[Der] Zug fährt um acht Uhr.||m', '[Die] Tür ist offen.||v', '[Das] Haus ist alt.||o', 'Dort steht [ein] Baum.||m', 'Hier ist [eine] Bank.||v', '[Der] Apfel schmeckt süß.||m', '[Die] Lehrerin ist nett.||v', '[Das] Wetter ist schön.||o', '[Die] Eltern arbeiten heute.||mv', 'Hier liegt [ein] Geschenk.||o', '[Der] Film beginnt jetzt.||m', '[Die] Musik ist laut.||v', '[Das] Kind weint.||o', '[Die] Blumen sind schön.||mv', 'Hier ist [eine] Apotheke.||v'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>der</i>, <i>die</i> of <i>das</i>.', vraag: 'Welk lidwoord past? (m) = mannelijk, (v) = vrouwelijk, (o) = onzijdig, (mv) = meervoud.', opties: ['der', 'die', 'das'], hint: 'Kijk eerst of het meervoud is. Kijk daarna naar (m), (v) of (o).',
      zinnen: ['___ Hund (m) ist klein.|der|m', '___ Katze (v) ist schwarz.|die|v', '___ Buch (o) ist spannend.|das|o', '___ Kinder (mv) sind müde.|die|mv', '___ Stuhl (m) ist kaputt.|der|m', '___ Tasche (v) ist schwer.|die|v', '___ Fenster (o) ist offen.|das|o', '___ Schüler (mv) lernen Deutsch.|die|mv', '___ Junge (m) heißt Jan.|der|m', '___ Frau (v) ist Ärztin.|die|v', '___ Zimmer (o) ist klein.|das|o', '___ Äpfel (mv) sind rot.|die|mv', '___ Computer (m) ist langsam.|der|m', '___ Küche (v) ist sauber.|die|v', '___ Handy (o) ist neu.|das|o', '___ Freunde (mv) kommen heute.|die|mv', '___ Garten (m) ist schön.|der|m', '___ Straße (v) ist lang.|die|v', '___ Pferd (o) läuft schnell.|das|o', '___ Ferien (mv) beginnen morgen.|die|mv', '___ Bus (m) kommt zu spät.|der|m', '___ Uhr (v) ist teuer.|die|v', '___ Brot (o) ist frisch.|das|o', '___ Hausaufgaben (mv) sind schwer.|die|mv', '___ Lehrer (m) ist streng.|der|m', '___ Stadt (v) ist alt.|die|v', '___ Spiel (o) macht Spaß.|das|o', '___ Tage (mv) sind kurz.|die|mv', '___ Ball (m) ist rund.|der|m', '___ Blume (v) ist gelb.|die|v'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>ein</i> of <i>eine</i>.', vraag: 'Typ <i>ein</i> of <i>eine</i>.', hint: 'Bij vrouwelijk (v): eine. Bij mannelijk (m) en onzijdig (o): ein.',
      zinnen: ['Das ist ___ Hund (m).|ein|m', 'Das ist ___ Katze (v).|eine|v', 'Das ist ___ Buch (o).|ein|o', 'Hier ist ___ Stuhl (m).|ein|m', 'Das ist ___ Lampe (v).|eine|v', 'Das ist ___ Auto (o).|ein|o', 'Dort steht ___ Baum (m).|ein|m', 'Dort ist ___ Schule (v).|eine|v', 'Das ist ___ Haus (o).|ein|o', 'Er ist ___ Freund (m) von mir.|ein|m', 'Sie ist ___ Freundin (v) von mir.|eine|v', 'Das ist ___ Geschenk (o).|ein|o', 'Hier liegt ___ Ball (m).|ein|m', 'Hier liegt ___ Jacke (v).|eine|v', 'Das ist ___ Pferd (o).|ein|o', 'Das ist ___ Fehler (m).|ein|m', 'Das ist ___ Frage (v).|eine|v', 'Das ist ___ Spiel (o).|ein|o', 'Dort wohnt ___ Lehrer (m).|ein|m', 'Dort wohnt ___ Ärztin (v).|eine|v', 'Das ist ___ Fahrrad (o).|ein|o', 'Hier ist ___ Tisch (m).|ein|m', 'Hier ist ___ Tür (v).|eine|v', 'Das ist ___ Zimmer (o).|ein|o', 'Das ist ___ Apfel (m).|ein|m', 'Das ist ___ Banane (v).|eine|v', 'Das ist ___ Brot (o).|ein|o', 'Im Garten sitzt ___ Vogel (m).|ein|m', 'Im Garten sitzt ___ Maus (v).|eine|v', 'Das ist ___ Foto (o).|ein|o'] }
  ]
};
