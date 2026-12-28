// Lab "Präteritum van sein en haben". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const S = 'war,warst,waren,wart', H = 'hatte,hattest,hatten,hattet';
const metOpties = z => `${z}|${z.includes('(sein)') ? S : H}`;
import HULP from './hulp/praeteritum-sein-haben.js';

export default {
  hulp: HULP,
  titel: 'Präteritum: war en hatte',
  regels: {
    ich: 'Bij <b>ich</b>: ich <b>war</b> (sein) en ich <b>hatte</b> (haben).', du: 'Bij <b>du</b>: du <b>warst</b> (sein) en du <b>hattest</b> (haben).',
    er: 'Bij <b>er</b>, <b>sie</b>, <b>es</b> en één persoon of ding: er <b>war</b> (sein) en er <b>hatte</b> (haben).', wir: 'Bij <b>wir</b>: wir <b>waren</b> (sein) en wir <b>hatten</b> (haben).',
    ihr: 'Bij <b>ihr</b>: ihr <b>wart</b> (sein) en ihr <b>hattet</b> (haben).', sie: 'Bij <b>sie</b> (meervoud) en meer personen of dingen: sie <b>waren</b> (sein) en sie <b>hatten</b> (haben).'
  },
  uitleg: {
    wat: 'Voor <i>sein</i> en <i>haben</i> gebruikt het Duits in de verleden tijd bijna altijd het <b>Präteritum</b>: <b>war</b> (was) en <b>hatte</b> (had). Dat is korter dan het Perfekt.',
    tabel: [['ich', '<b>war</b>', '<b>hatte</b>'], ['du', '<b>warst</b>', '<b>hattest</b>'], ['er, sie, es', '<b>war</b>', '<b>hatte</b>'], ['wir', '<b>waren</b>', '<b>hatten</b>'], ['ihr', '<b>wart</b>', '<b>hattet</b>'], ['sie (meervoud)', '<b>waren</b>', '<b>hatten</b>']],
    stappen: ['Welk werkwoord is het: <i>sein</i> (zijn) of <i>haben</i> (hebben)?', 'Zoek het onderwerp van de zin.', 'Kies de vorm uit de tabel.'],
    letop: ['<i>Ich</i> en <i>er</i> hebben dezelfde vorm: <i lang="de">ich war, er war</i>.', '<i lang="de">Ihr wart</i> schrijf je met een t.', 'Net als in het Nederlands: <i>ik was ziek</i> = <i lang="de">ich war krank</i>.'],
    voorbeelden: [
      { id: 'vb-war', zin: 'Ich [war] gestern krank.', tekst: '<i>Sein</i> bij <b>ich</b>: <b>war</b>.' },
      { id: 'vb-hattest', zin: 'Du [hattest] recht.', tekst: '<i>Haben</i> bij <b>du</b>: <b>hattest</b>.' },
      { id: 'vb-waren', zin: 'Wir [waren] im Kino.', tekst: '<i>Sein</i> bij <b>wir</b>: <b>waren</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van <i>sein</i> of <i>haben</i>.', vraag: 'Klik de verleden tijd van <i>sein</i> of <i>haben</i> aan.', hint: 'Zoek een vorm die begint met <b>war</b> of <b>hatt</b>.',
      zinnen: ['Ich [war] gestern krank.||ich', 'Du [hattest] recht.||du', 'Wir [waren] im Kino.||wir', 'Er [hatte] keine Zeit.||er', 'Ihr [wart] sehr laut.||ihr', 'Die Kinder [hatten] Hunger.||sie', 'Mia [war] in Berlin.||er', 'Ich [hatte] eine gute Idee.||ich', 'Du [warst] nicht in der Schule.||du', 'Wir [hatten] viel Spaß.||wir', 'Das Wetter [war] schön.||er', 'Ihr [hattet] Glück.||ihr', 'Meine Eltern [waren] im Urlaub.||sie', 'Tom [hatte] Angst.||er', 'Ich [war] sehr müde.||ich', 'Du [hattest] einen Hund.||du', 'Wir [waren] zu spät.||wir', 'Der Film [war] langweilig.||er', 'Die Schüler [hatten] einen Test.||sie', 'Ihr [wart] im Schwimmbad.||ihr'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm past? Het werkwoord staat tussen haakjes.', hint: 'Kijk welk werkwoord het is. Kijk daarna naar het onderwerp.',
      zinnen: ['Ich ___ (sein) gestern zu Hause.|war|ich', 'Du ___ (haben) ein rotes Fahrrad.|hattest|du', 'Er ___ (sein) mein Lehrer.|war|er', 'Wir ___ (haben) einen Test.|hatten|wir', 'Ihr ___ (sein) sehr nett.|wart|ihr', 'Die Kinder ___ (haben) Durst.|hatten|sie', 'Anna ___ (sein) im Garten.|war|er', 'Die Jungen ___ (sein) im Park.|waren|sie', 'Ich ___ (haben) Kopfschmerzen.|hatte|ich', 'Du ___ (sein) sehr schnell.|warst|du', 'Mein Vater ___ (haben) ein Motorrad.|hatte|er', 'Wir ___ (sein) in Hamburg.|waren|wir', 'Ihr ___ (haben) Ferien.|hattet|ihr', 'Meine Freunde ___ (haben) einen Hund.|hatten|sie', 'Es ___ (sein) sehr kalt.|war|er', 'Ich ___ (sein) im Bett.|war|ich', 'Du ___ (haben) keine Lust.|hattest|du', 'Jan und ich ___ (sein) Freunde.|waren|wir', '___ ihr auf der Party? (sein)|wart|ihr', 'Die Lehrer ___ (haben) viel Arbeit.|hatten|sie'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de verleden tijd van het werkwoord tussen haakjes.', hint: 'Sein: war, warst, war, waren, wart, waren. Haben: hatte, hattest, hatte, hatten, hattet, hatten.',
      zinnen: ['Ich ___ (sein) im Kino.|war|ich', 'Du ___ (haben) Glück.|hattest|du', 'Frau Berg ___ (sein) meine Lehrerin.|war|er', 'Wir ___ (haben) ein Problem.|hatten|wir', '___ ihr müde? (sein)|wart|ihr', 'Die Nachbarn ___ (haben) drei Katzen.|hatten|sie', 'Mein Bruder ___ (sein) krank.|war|er', 'Meine Freundinnen ___ (sein) lustig.|waren|sie', 'Ich ___ (haben) keine Zeit.|hatte|ich', 'Du ___ (sein) zu spät.|warst|du', 'Es ___ (sein) acht Uhr.|war|er', 'Wir ___ (sein) in der Stadt.|waren|wir', '___ ihr Hunger? (haben)|hattet|ihr', 'Die Kinder ___ (sein) draußen.|waren|sie', 'Paul ___ (haben) ein neues Handy.|hatte|er', 'Ich ___ (sein) nicht müde.|war|ich', '___ du meine Nummer? (haben)|hattest|du', 'Emma und ich ___ (haben) Musik.|hatten|wir', 'Ihr ___ (sein) im Team.|wart|ihr', 'Die Ferien ___ (sein) toll.|waren|sie'] }
  ]
};
