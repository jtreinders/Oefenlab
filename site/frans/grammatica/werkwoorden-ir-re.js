// Lab "Werkwoorden op -ir en -re". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// Keuzes: drie vormen van hetzelfde werkwoord.
const metOpties = z => {
  const v = z.match(/\((.+?)\)/)[1], a = z.split('|')[1], st = v.slice(0, -2), ir = v.endsWith('ir');
  const u = /(ons|ez)$/.test(a) ? (ir ? ['issons', 'ons', 'issez'] : ['ons', 'ez', 'ent']) : ir ? ['is', 'it', 'issent'] : ['s', '', 'ent'];
  if (ir && a.endsWith('ez')) u[1] = 'ez';
  return `${z}|${u.map(x => st + x).join(',')}`;
};
import HULP from './hulp/werkwoorden-ir-re.js';

export default {
  hulp: HULP,
  titel: 'Werkwoorden op -ir en -re',
  regels: {
    ir_ev: 'Werkwoord op <b>-ir</b>, enkelvoud: stam + <b>-is, -is, -it</b>: <i lang="fr">je finis, tu finis, il finit</i>.',
    ir_mv: 'Werkwoord op <b>-ir</b>, meervoud: er komt <b>-iss-</b> tussen: <i lang="fr">nous finissons, vous finissez, ils finissent</i>.',
    re_ev: 'Werkwoord op <b>-re</b>, enkelvoud: stam + <b>-s, -s, niets</b>: <i lang="fr">je vends, tu vends, il vend</i>.',
    re_mv: 'Werkwoord op <b>-re</b>, meervoud: stam + <b>-ons, -ez, -ent</b>: <i lang="fr">nous vendons, vous vendez, ils vendent</i>.'
  },
  uitleg: {
    wat: 'Naast de werkwoorden op -er zijn er twee kleinere groepen: werkwoorden op <b>-ir</b> (<i lang="fr">finir</i> = eindigen, afmaken) en op <b>-re</b> (<i lang="fr">vendre</i> = verkopen). Elke groep heeft eigen uitgangen.',
    tabel: [['', '<b>finir</b>', '<b>vendre</b>'], ['je', 'fin<b>is</b>', 'vend<b>s</b>'], ['tu', 'fin<b>is</b>', 'vend<b>s</b>'], ['il, elle, on', 'fin<b>it</b>', 'vend'], ['nous', 'fin<b>issons</b>', 'vend<b>ons</b>'], ['vous', 'fin<b>issez</b>', 'vend<b>ez</b>'], ['ils, elles', 'fin<b>issent</b>', 'vend<b>ent</b>']],
    stappen: ['Kijk naar het hele werkwoord: eindigt het op <b>-ir</b> of <b>-re</b>?', 'Haal die letters eraf. Je houdt de stam over: <i lang="fr">fin-, vend-</i>.', 'Zet de uitgang erachter die bij het onderwerp hoort.'],
    letop: ['Bij <i lang="fr">il vend</i> komt er <b>geen t</b> achter de d.', 'Niet alle werkwoorden op -ir doen zo. <i lang="fr">Partir, dormir, venir</i> en <i lang="fr">ouvrir</i> hebben eigen vormen.', 'Ook <i lang="fr">prendre</i> is onregelmatig: <i lang="fr">nous prenons</i>.', 'Net zo als finir: <i lang="fr">choisir, réussir, grandir, remplir, réfléchir, obéir</i>. Net zo als vendre: <i lang="fr">attendre, perdre, répondre, entendre, descendre, rendre</i>.'],
    voorbeelden: [
      { id: 'vb-choisissons', zin: 'Nous [choisissons] un cadeau.', tekst: '<i>Choisir</i>: stam <i>chois-</i> + <b>-issons</b>.' },
      { id: 'vb-attend', zin: 'Il [attend] le bus.', tekst: '<i>Attendre</i>: stam <i>attend-</i>. Bij <i>il</i> komt er niets achter.' },
      { id: 'vb-finissent', zin: 'Elles [finissent] à cinq heures.', tekst: '<i>Finir</i>: stam <i>fin-</i> + <b>-issent</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het werkwoord op -ir of -re.', vraag: 'In elke zin staan twee werkwoorden. Klik het werkwoord op <b>-ir</b> of <b>-re</b> aan.', hint: 'Bedenk het hele werkwoord. Eindigt dat op <b>-er</b>, dan is het niet goed.',
      zinnen: ['Je [finis] mes devoirs et je regarde la télé.||ir_ev', 'Tu parles et tu [réfléchis] en même temps.||ir_ev', 'Elle [choisit] une robe et elle paie.||ir_ev', 'Nous [remplissons] les verres et nous chantons.||ir_mv', 'Vous travaillez bien et vous [réussissez] vos examens.||ir_mv', 'Les enfants mangent et ils [grandissent] vite.||ir_mv', 'Il [rougit] quand il parle.||ir_ev', 'Elles [obéissent] quand le professeur parle.||ir_mv', 'On [finit] le repas et on range la cuisine.||ir_ev', 'Nous cherchons un film et nous [choisissons] une comédie.||ir_mv', '[J\'attends] le bus et j\'écoute de la musique.||re_ev', 'Tu [perds] tes clés et tu cherches partout.||re_ev', 'Il [vend] son vélo et il achète un scooter.||re_ev', 'Nous [répondons] quand il pose une question.||re_mv', 'Vous [entendez] le chat qui joue.||re_mv', 'Elles [descendent] du train et elles téléphonent.||re_mv', 'Le téléphone sonne et Marie [répond].||re_ev', 'Mes parents [vendent] la maison où nous habitons.||re_mv', 'On joue bien, mais on [perd] le match.||re_ev', 'Vous [rendez] les livres et vous rentrez.||re_mv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm past bij het onderwerp?', hint: 'Kijk eerst naar het hele werkwoord en dan naar het onderwerp.',
      zinnen: ['Je ___ (finir) mes devoirs.|finis|ir_ev', 'Tu ___ (choisir) un dessert.|choisis|ir_ev', 'Elle ___ (réussir) son examen.|réussit|ir_ev', 'Nous ___ (remplir) la bouteille.|remplissons|ir_mv', 'Vous ___ (grandir) vite.|grandissez|ir_mv', 'Ils ___ (réfléchir) longtemps.|réfléchissent|ir_mv', 'Mon frère ___ (rougir) facilement.|rougit|ir_ev', 'Les élèves ___ (obéir) au professeur.|obéissent|ir_mv', 'On ___ (finir) à midi.|finit|ir_ev', 'Nous ___ (choisir) un film.|choisissons|ir_mv', 'J\'___ (attendre) le bus.|attends|re_ev', 'Tu ___ (perdre) tes clés.|perds|re_ev', 'Il ___ (vendre) son vélo.|vend|re_ev', 'Nous ___ (répondre) à la question.|répondons|re_mv', 'Vous ___ (entendre) la musique?|entendez|re_mv', 'Elles ___ (descendre) du train.|descendent|re_mv', 'Ma mère ___ (attendre) devant l\'école.|attend|re_ev', 'Mes amis ___ (vendre) des gâteaux.|vendent|re_mv', 'On ___ (perdre) du temps.|perd|re_ev', 'Vous ___ (rendre) les livres.|rendez|re_mv'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Zet het werkwoord tussen haakjes in de tegenwoordige tijd.', hint: 'Haal <b>-ir</b> of <b>-re</b> eraf en zet de uitgang erachter.',
      zinnen: ['Je ___ (choisir) la pizza.|choisis|ir_ev', 'Tu ___ (finir) ton livre.|finis|ir_ev', 'Il ___ (réfléchir) avant de répondre.|réfléchit|ir_ev', 'Nous ___ (réussir) toujours.|réussissons|ir_mv', 'Vous ___ (choisir) une place.|choisissez|ir_mv', 'Elles ___ (finir) le travail.|finissent|ir_mv', 'Le bébé ___ (grandir) vite.|grandit|ir_ev', 'Les enfants ___ (remplir) leurs sacs.|remplissent|ir_mv', 'On ___ (obéir) aux règles.|obéit|ir_ev', 'Nous ___ (finir) à quatre heures.|finissons|ir_mv', 'Je ___ (répondre) au téléphone.|réponds|re_ev', 'Tu ___ (attendre) depuis longtemps?|attends|re_ev', 'Elle ___ (perdre) souvent son téléphone.|perd|re_ev', 'Nous ___ (vendre) notre maison.|vendons|re_mv', 'Vous ___ (descendre) l\'escalier.|descendez|re_mv', 'Ils ___ (entendre) un bruit.|entendent|re_mv', 'Paul ___ (répondre) à son ami.|répond|re_ev', 'Les garçons ___ (perdre) le match.|perdent|re_mv', 'On ___ (attendre) le train.|attend|re_ev', 'J\'___ (entendre) un chien.|entends|re_ev'] }
  ]
};
