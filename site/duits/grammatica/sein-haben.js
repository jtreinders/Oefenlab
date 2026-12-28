// Lab "sein en haben". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const S = 'bin,bist,ist,sind,seid', H = 'habe,hast,hat,haben,habt';
const metOpties = z => `${z}|${z.includes('(sein)') ? S : H}`;
import HULP from './hulp/sein-haben.js';

export default {
  hulp: HULP,
  titel: 'sein en haben',
  regels: {
    ich: 'Bij <b>ich</b>: ich <b>bin</b> (sein) en ich <b>habe</b> (haben).', du: 'Bij <b>du</b>: du <b>bist</b> (sein) en du <b>hast</b> (haben).',
    er: 'Bij <b>er</b>, <b>sie</b>, <b>es</b> en één persoon of ding: er <b>ist</b> (sein) en er <b>hat</b> (haben).', wir: 'Bij <b>wir</b>: wir <b>sind</b> (sein) en wir <b>haben</b> (haben).',
    ihr: 'Bij <b>ihr</b>: ihr <b>seid</b> (sein) en ihr <b>habt</b> (haben).', sie: 'Bij <b>sie</b> (meervoud) en meer personen of dingen: sie <b>sind</b> (sein) en sie <b>haben</b> (haben).'
  },
  uitleg: {
    wat: '<i>Sein</i> betekent <b>zijn</b> en <i>haben</i> betekent <b>hebben</b>. Het zijn de twee belangrijkste werkwoorden van het Duits. Ze zijn onregelmatig: de vormen leer je uit je hoofd.',
    tabel: [['ich', '<b>bin</b>', '<b>habe</b>'], ['du', '<b>bist</b>', '<b>hast</b>'], ['er, sie, es', '<b>ist</b>', '<b>hat</b>'], ['wir', '<b>sind</b>', '<b>haben</b>'], ['ihr', '<b>seid</b>', '<b>habt</b>'], ['sie (meervoud)', '<b>sind</b>', '<b>haben</b>']],
    stappen: ['Welk werkwoord is het: <i>sein</i> (zijn) of <i>haben</i> (hebben)?', 'Zoek het onderwerp van de zin.', 'Kies de vorm uit de tabel.'],
    letop: ['<b>Ihr seid</b> schrijf je met een d. <i>Seit</i> met een t betekent <i>sinds</i>.', 'Bij <i>du</i> en <i>er</i> valt de b van haben weg: <i lang="de">du hast, er hat</i>.', 'Honger, dorst en gelijk heb je met haben: <i lang="de">ich habe Hunger, du hast recht</i>.'],
    voorbeelden: [
      { id: 'vb-bin', zin: 'Ich [bin] müde.', tekst: '<i>Sein</i> bij <b>ich</b>: <b>bin</b>.' },
      { id: 'vb-hast', zin: 'Du [hast] einen Hund.', tekst: '<i>Haben</i> bij <b>du</b>: <b>hast</b>.' },
      { id: 'vb-seid', zin: 'Ihr [seid] zu spät.', tekst: '<i>Sein</i> bij <b>ihr</b>: <b>seid</b>.' },
      { id: 'vb-haben', zin: 'Die Kinder [haben] Durst.', tekst: '<i>Die Kinder</i> zijn er meer (sie). <i>Haben</i>: <b>haben</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van <i>sein</i> of <i>haben</i>.', vraag: 'Klik de vorm van <i>sein</i> of <i>haben</i> aan.', hint: 'Zoek een vorm uit de tabel, zoals <b>bin, ist, sind, habe, hat</b> of <b>habt</b>.',
      zinnen: ['Ich [bin] müde.||ich', 'Du [hast] einen Hund.||du', 'Er [ist] mein Bruder.||er', 'Wir [haben] Hunger.||wir', 'Ihr [seid] zu spät.||ihr', 'Die Nachbarn [haben] zwei Kinder.||sie', 'Sie [ist] sehr nett.||er', 'Meine Eltern [sind] zu Hause.||sie', 'Ich [habe] eine Frage.||ich', 'Du [bist] sehr schnell.||du', 'Das Auto [ist] neu.||er', 'Wir [sind] in der Schule.||wir', 'Ihr [habt] Glück.||ihr', 'Die Kinder [haben] Durst.||sie', 'Es [ist] kalt.||er', 'Ich [bin] zwölf Jahre alt.||ich', 'Du [hast] recht.||du', 'Meine Schwester [hat] ein Pferd.||er', 'Wir [haben] heute Sport.||wir', 'Ihr [seid] meine Freunde.||ihr', 'Die Schuhe [sind] zu klein.||sie', 'Tom [hat] keine Zeit.||er', 'Ich [habe] Angst.||ich', '[Bist] du fertig?||du', '[Habt] ihr ein Auto?||ihr', 'Wir [sind] gute Freunde.||wir', 'Meine Großeltern [sind] aus Berlin.||sie', '[Hast] du Geschwister?||du', 'Der Film [ist] langweilig.||er', 'Lisa und Max [haben] einen Garten.||sie'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm van <i>sein</i> of <i>haben</i>.', vraag: 'Welke vorm past? Het werkwoord staat tussen haakjes.', hint: 'Kijk welk werkwoord het is. Kijk daarna naar het onderwerp.',
      zinnen: ['Ich ___ (sein) krank.|bin|ich', 'Du ___ (haben) ein neues Handy.|hast|du', 'Er ___ (sein) Lehrer.|ist|er', 'Wir ___ (haben) einen Test.|haben|wir', 'Ihr ___ (sein) sehr laut.|seid|ihr', 'Die Schüler ___ (haben) viele Bücher.|haben|sie', 'Anna ___ (sein) meine Freundin.|ist|er', 'Die Jungen ___ (sein) im Park.|sind|sie', 'Ich ___ (haben) Durst.|habe|ich', 'Du ___ (sein) mein bester Freund.|bist|du', 'Mein Vater ___ (haben) ein Motorrad.|hat|er', 'Wir ___ (sein) im Kino.|sind|wir', 'Ihr ___ (haben) Ferien.|habt|ihr', 'Meine Freunde ___ (haben) einen Hund.|haben|sie', 'Es ___ (sein) spät.|ist|er', 'Ich ___ (sein) im Garten.|bin|ich', '___ du Hunger? (haben)|hast|du', 'Das Haus ___ (haben) einen Garten.|hat|er', 'Jan und ich ___ (sein) Brüder.|sind|wir', 'Ihr ___ (sein) herzlich willkommen.|seid|ihr', 'Die Mädchen ___ (haben) ein Geheimnis.|haben|sie', 'Ich ___ (haben) zwei Schwestern.|habe|ich', 'Du ___ (sein) dran.|bist|du', 'Wir ___ (haben) keine Zeit.|haben|wir', 'Die Katze ___ (sein) unter dem Tisch.|ist|er', 'Oma und Opa ___ (sein) im Garten.|sind|sie', 'Ihr ___ (haben) recht.|habt|ihr', 'Mia ___ (haben) lange Haare.|hat|er', 'Ich ___ (sein) dreizehn.|bin|ich', 'Die Lehrer ___ (sein) freundlich.|sind|sie'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm van het werkwoord tussen haakjes.', hint: 'Kijk welk werkwoord het is en zoek het onderwerp. De vormen staan in de tabel bij Uitleg.',
      zinnen: ['Ich ___ (sein) zu Hause.|bin|ich', '___ du einen Bruder? (haben)|hast|du', 'Frau Berg ___ (sein) meine Lehrerin.|ist|er', 'Wir ___ (haben) ein Problem.|haben|wir', '___ ihr müde? (sein)|seid|ihr', 'Die Nachbarn ___ (haben) drei Katzen.|haben|sie', 'Mein Bruder ___ (sein) vierzehn.|ist|er', 'Meine Freundinnen ___ (sein) lustig.|sind|sie', 'Ich ___ (haben) Zeit.|habe|ich', 'Du ___ (sein) spät dran.|bist|du', 'Es ___ (sein) acht Uhr.|ist|er', 'Wir ___ (sein) Freunde.|sind|wir', '___ ihr Hunger? (haben)|habt|ihr', 'Die Kinder ___ (sein) draußen.|sind|sie', 'Paul ___ (haben) ein Fahrrad.|hat|er', 'Ich ___ (sein) nicht müde.|bin|ich', '___ du meine Nummer? (haben)|hast|du', 'Emma und ich ___ (haben) Musik.|haben|wir', 'Ihr ___ (sein) im Team.|seid|ihr', 'Die Bücher ___ (sein) alt.|sind|sie', 'Die Schule ___ (haben) eine Mensa.|hat|er', 'Ich ___ (haben) eine Idee.|habe|ich', '___ du aus den Niederlanden? (sein)|bist|du', 'Wir ___ (haben) viel Spaß.|haben|wir', 'Meine Großeltern ___ (haben) einen Bauernhof.|haben|sie', '___ ihr Deutsch? (haben)|habt|ihr', 'Er ___ (sein) im Bad.|ist|er', 'Die Fenster ___ (sein) zu.|sind|sie', 'Deine Mutter ___ (haben) ein Auto?|hat|er', 'Ich ___ (sein) fertig.|bin|ich'] }
  ]
};
