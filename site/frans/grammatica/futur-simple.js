// Lab "Futur simple". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// Keuzes: drie uitgangen achter dezelfde stam.
const metOpties = z => { const [, st, u] = z.split('|')[1].match(/^(.*r)(ai|as|a|ons|ez|ont)$/); return `${z}|${(['ai', 'as', 'a'].includes(u) ? ['ai', 'as', 'a'] : ['ons', 'ez', 'ont']).map(x => st + x).join(',')}`; };
import HULP from './hulp/futur-simple.js';

export default {
  hulp: HULP,
  titel: 'Futur simple',
  regels: {
    heel: '<b>Hele werkwoord + uitgang</b>: <i lang="fr">parler → je parler<b>ai</b></i>, <i lang="fr">finir → tu finir<b>as</b></i>.',
    re: 'Werkwoord op <b>-re</b>: de laatste <b>e</b> valt weg, dan de uitgang: <i lang="fr">prendre → je prendr<b>ai</b></i>.',
    onr: 'Dit werkwoord heeft een <b>eigen stam</b>. De uitgang is gewoon: <i lang="fr">être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-, vouloir → voudr-, devoir → devr-, savoir → saur-, venir → viendr-, voir → verr-</i>.'
  },
  uitleg: {
    wat: 'Met de <b>futur simple</b> zeg je wat er <b>zal gebeuren</b>: <i lang="fr">demain, je travaillerai</i> = morgen zal ik werken. De uitgangen lijken op de vormen van <i lang="fr">avoir</i>.',
    tabel: [['', '<b>parler</b>', '<b>être</b>'], ['je', 'parler<b>ai</b>', 'ser<b>ai</b>'], ['tu', 'parler<b>as</b>', 'ser<b>as</b>'], ['il, elle, on', 'parler<b>a</b>', 'ser<b>a</b>'], ['nous', 'parler<b>ons</b>', 'ser<b>ons</b>'], ['vous', 'parler<b>ez</b>', 'ser<b>ez</b>'], ['ils, elles', 'parler<b>ont</b>', 'ser<b>ont</b>']],
    stappen: ['Neem het <b>hele werkwoord</b>. Bij -re haal je de laatste <b>e</b> weg.', 'Is het een onregelmatig werkwoord? Gebruik dan de eigen stam.', 'Zet de uitgang erachter: <b>-ai, -as, -a, -ons, -ez, -ont</b>.'],
    letop: ['Vóór de uitgang staat altijd een <b>r</b>. Kijk ook naar de uitgang: <i lang="fr">je parler<b>ai</b></i> is futur, <i lang="fr">je parler<b>ais</b></i> is conditionnel.', 'Eigen stammen: <i lang="fr">être ser-, avoir aur-, aller ir-, faire fer-, pouvoir pourr-, vouloir voudr-, devoir devr-, savoir saur-, venir viendr-, voir verr-</i>.', 'In het Nederlands gebruik je vaak de tegenwoordige tijd: <i lang="fr">demain, il viendra</i> = morgen komt hij.', 'De <i>futur proche</i> (<i lang="fr">je vais manger</i>) gaat vaak over wat je zo gaat doen of al van plan bent.'],
    voorbeelden: [
      { id: 'vb-travaillerai', zin: 'Demain, je [travaillerai] à la maison.', tekst: '<i>Travailler</i> + <b>-ai</b>.' },
      { id: 'vb-prendrons', zin: 'Nous [prendrons] le train.', tekst: '<i>Prendre</i>: de laatste e valt weg. Dan <b>-ons</b>.' },
      { id: 'vb-fera', zin: 'Il [fera] beau ce week-end.', tekst: '<i>Faire</i> heeft de eigen stam <b>fer-</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de toekomst.', vraag: 'Klik het werkwoord in de <i>futur simple</i> aan.', hint: 'Zoek een <b>r</b> met daarachter -ai, -as, -a, -ons, -ez of -ont.',
      zinnen: ['Aujourd\'hui je joue, demain je [travaillerai].||heel', 'Tu [trouveras] la réponse dans ce livre.||heel', 'Il pleut, mais demain il [fera] beau.||onr', 'Nous [mangerons] au restaurant ce soir.||heel', 'Vous [finirez] cet exercice à la maison.||heel', 'Elles [prendront] le bus de huit heures.||re', 'Je suis petit, mais un jour je [serai] grand.||onr', 'Tu [auras] une surprise pour ton anniversaire.||onr', 'On [ira] à la mer cet été.||onr', 'Mes parents [viendront] me chercher.||onr', 'Nous sommes en retard, nous [arriverons] à midi.||heel', 'Vous [pourrez] dormir dans le train.||onr', 'Le professeur [répondra] à ta question.||re', 'Les enfants [verront] des lions au zoo.||onr', 'Je t\'aime et je t\'[aimerai] toujours.||heel', 'Elle [vendra] sa voiture le mois prochain.||re', 'Tu [devras] travailler plus.||onr', 'Paul [saura] la vérité demain.||onr', 'Nous [attendrons] devant la gare.||re', 'Ils [habiteront] en France l\'année prochaine.||heel'].map(z => z.replace("t'[aimerai]", "[t'aimerai]")) },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede uitgang.', vraag: 'Welke vorm past bij het onderwerp?', hint: 'De uitgangen lijken op <i>avoir</i>: j\'ai, tu as, il a, nous avons, vous avez, ils ont.',
      zinnen: ['Je ___ (parler) avec le directeur.|parlerai|heel', 'Tu ___ (finir) plus tard.|finiras|heel', 'Elle ___ (chanter) samedi soir.|chantera|heel', 'Nous ___ (visiter) le musée.|visiterons|heel', 'Vous ___ (choisir) un cadeau.|choisirez|heel', 'Ils ___ (gagner) le match.|gagneront|heel', 'Je ___ (prendre) un taxi.|prendrai|re', 'Tu ___ (attendre) ici.|attendras|re', 'Ma sœur ___ (vendre) ses livres.|vendra|re', 'Nous ___ (répondre) demain.|répondrons|re', 'J\'___ (avoir) seize ans en mai.|aurai|onr', 'Tu ___ (être) content.|seras|onr', 'Il ___ (aller) à Paris.|ira|onr', 'Nous ___ (faire) une fête.|ferons|onr', 'Vous ___ (venir) avec nous?|viendrez|onr', 'Mes amis ___ (pouvoir) dormir ici.|pourront|onr', 'Je ___ (voir) mes cousins à Noël.|verrai|onr', 'Tu ___ (savoir) tout demain.|sauras|onr', 'On ___ (devoir) partir tôt.|devra|onr', 'Les élèves ___ (vouloir) une pause.|voudront|onr'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de futur simple.', vraag: 'Zet het werkwoord tussen haakjes in de <i>futur simple</i>.', hint: 'Hele werkwoord of eigen stam, en dan <b>-ai, -as, -a, -ons, -ez, -ont</b>.',
      zinnen: ['Demain, je ___ (jouer) au tennis.|jouerai|heel', 'Tu ___ (dormir) bien cette nuit.|dormiras|heel', 'Il ___ (arriver) à dix heures.|arrivera|heel', 'Nous ___ (regarder) le film ensemble.|regarderons|heel', 'Vous ___ (aimer) ce livre.|aimerez|heel', 'Elles ___ (partir) lundi.|partiront|heel', 'Je ___ (rendre) le livre demain.|rendrai|re', 'Tu ___ (apprendre) le français.|apprendras|re', 'Nous ___ (descendre) à la plage.|descendrons|re', 'Mes parents ___ (prendre) l\'avion.|prendront|re', 'Je ___ (être) là à huit heures.|serai|onr', 'Tu ___ (avoir) de la chance.|auras|onr', 'Elle ___ (venir) ce soir.|viendra|onr', 'Nous ___ (aller) au cinéma vendredi.|irons|onr', 'Vous ___ (faire) vos devoirs après le dîner.|ferez|onr', 'Ils ___ (être) en vacances.|seront|onr', 'Il y ___ (avoir) beaucoup de monde.|aura|onr', 'Je ___ (pouvoir) t\'aider demain.|pourrai|onr', 'Vous ___ (voir) la tour Eiffel.|verrez|onr', 'Tu ___ (devoir) attendre.|devras|onr'] }
  ]
};
