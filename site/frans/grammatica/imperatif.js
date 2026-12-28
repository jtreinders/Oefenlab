// Lab "Impératif". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/imperatif.js';

export default {
  hulp: HULP,
  titel: 'Impératif',
  regels: {
    er: 'Tegen één bekende gebruik je de <b>tu-vorm zonder tu</b>. Bij werkwoorden op <b>-er</b> valt ook de <b>s</b> weg: <i lang="fr">tu regardes → regarde!</i>',
    tu: 'Tegen één bekende gebruik je de <b>tu-vorm zonder tu</b>. Bij deze werkwoorden blijft de <b>s</b> staan: <i lang="fr">tu finis → finis!</i>',
    nous: 'Doe je zelf mee (<i>laten we …</i>)? Dan gebruik je de <b>nous-vorm zonder nous</b>: <i lang="fr">mangeons!</i>',
    vous: 'Tegen meer mensen, of beleefd tegen één persoon, gebruik je de <b>vous-vorm zonder vous</b>: <i lang="fr">écoutez!</i>',
    onr: '<b>Onregelmatig</b>: <i lang="fr">être → sois, soyons, soyez</i>; <i lang="fr">avoir → aie, ayons, ayez</i>; <i lang="fr">aller → va</i>, <i lang="fr">allons, allez</i>.',
    wed: 'Bij een <b>wederkerend</b> werkwoord komt het voornaamwoord erachter, met een streepje: <i lang="fr">lève-toi, levons-nous, levez-vous</i>.',
    ontk: 'Met <b>ne … pas</b> staat het voornaamwoord er gewoon vóór: <i lang="fr">ne te lève pas</i>.'
  },
  uitleg: {
    wat: 'De <b>impératif</b> is de gebiedende wijs. Je geeft er een opdracht, een raad of een voorstel mee: <i lang="fr">écoute!</i> = luister! Er zijn drie vormen, zonder onderwerp.',
    tabel: [['', '<b>parler</b>', '<b>finir</b>', '<b>se lever</b>'], ['tu', 'parle', 'finis', 'lève-<b>toi</b>'], ['nous', 'parlons', 'finissons', 'levons-<b>nous</b>'], ['vous', 'parlez', 'finissez', 'levez-<b>vous</b>']],
    stappen: ['Tegen wie praat je? Kies <b>tu, nous</b> of <b>vous</b>.', 'Neem die vorm van de tegenwoordige tijd en laat het onderwerp weg.', 'Is het de tu-vorm van een werkwoord op <b>-er</b>? Haal dan ook de <b>s</b> weg.'],
    letop: ['Ook <i lang="fr">aller</i> verliest de s: <i lang="fr">tu vas → va!</i> Maar vóór <i>y</i> en <i>en</i> blijft hij staan: <i lang="fr">vas-y!</i>', 'Bij wederkerend wordt <i>te</i> achter het werkwoord <b>toi</b>: <i lang="fr">dépêche-toi!</i>', 'Ontkennend staat alles op de gewone plaats: <i lang="fr">ne <b>te</b> dépêche pas!</i>', '<i lang="fr">Être</i> en <i lang="fr">avoir</i> zijn onregelmatig: <i lang="fr">sois sage! n\'aie pas peur!</i>'],
    voorbeelden: [
      { id: 'vb-ecoute', zin: '[Écoute] ton frère!', tekst: '<i>Tu écoutes</i> → zonder tu en zonder s: <b>écoute</b>.' },
      { id: 'vb-allons', zin: '[Allons] au cinéma!', tekst: 'De nous-vorm zonder <i>nous</i>: laten we gaan.' },
      { id: 'vb-asseyez-vous', zin: '[Asseyez-vous], s\'il vous plaît.', tekst: 'Wederkerend: <b>vous</b> komt erachter, met een streepje.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de gebiedende wijs.', vraag: 'Klik de <i>impératif</i> aan.', hint: 'Zoek het werkwoord <b>zonder onderwerp</b>.',
      zinnen: ['Il fait froid, [ferme] la porte!||er', '[Écoutez] bien, je parle!||vous', 'Nous avons faim, [mangeons]!||nous', '[Finis] ton assiette, il est tard!||tu', 'Tu es fatigué, [va] au lit!||onr', '[Soyez] calmes, le film commence!||onr', '[Regarde], il neige!||er', 'Le bus arrive, [dépêchons-nous]!||wed', '[Prenez] la première rue à droite.||vous', 'Tu es en retard, [lève-toi]!||wed', '[Attends], je viens avec toi!||tu', '[Allons] au parc, il fait beau!||nous', 'La porte est ouverte, [entrez]!||vous', '[Sois] gentil avec ta sœur!||onr', '[Tourne] à gauche et tu verras la gare.||er', 'Les enfants, [asseyez-vous]!||wed', '[Réponds], le téléphone sonne!||tu', '[Partons], il est six heures!||nous', '[Donne] ce livre à Paul, il l\'attend.||er', '[Faites] vos devoirs, vous avez un contrôle demain!||vous'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm past? Tussen haakjes staat tegen wie je praat.', hint: 'Let op de s: bij werkwoorden op -er valt hij weg in de tu-vorm.',
      zinnen: ['___ (regarder, tu) le tableau!|regarde|er|regarde,regardes,regarder', '___ (parler, tu) plus fort!|parle|er|parles,parle,parlez', '___ (manger, tu) ta soupe!|mange|er|manger,manges,mange', '___ (finir, tu) ton travail!|finis|tu|fini,finis,finir', '___ (attendre, tu) une minute!|attends|tu|attends,attend,attendre', '___ (prendre, tu) ton sac!|prends|tu|prend,prends,prendre', '___ (jouer, nous) dehors!|jouons|nous|jouons,jouez,jouent', '___ (partir, nous) maintenant!|partons|nous|partez,partons,partir', '___ (choisir, vous) une carte!|choisissez|vous|choisissez,choisez,choisissons', '___ (fermer, vous) vos livres!|fermez|vous|fermer,fermé,fermez', '___ (être, tu) prudent!|sois|onr|es,sois,soyez', '___ (être, vous) à l\'heure!|soyez|onr|êtes,sois,soyez', '___ (aller, tu) chez le directeur!|va|onr|vas,va,aller', '___ (avoir, tu) confiance!|aie|onr|as,aie,ayez', '___ (se lever, tu), il est tard!|lève-toi|wed|lève-toi,lève-te,te lève', '___ (se dépêcher, vous), le train part!|dépêchez-vous|wed|dépêchez-vous,vous dépêchez,dépêchez-toi', '___ (se reposer, nous) un peu!|reposons-nous|wed|nous reposons,reposons-nous,reposez-nous', 'Ne ___ pas (se coucher, tu) trop tard!|te couche|ontk|te couche,couche-toi,te couches', 'Ne ___ pas (se fâcher, vous)!|vous fâchez|ontk|fâchez-vous,vous fâchez,te fâche', 'Ne ___ pas (parler, tu) pendant le film!|parle|er|parles,parle,parler'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de impératif.', vraag: 'Typ de <i>impératif</i> van het werkwoord tussen haakjes.', hint: 'Tegenwoordige tijd zonder onderwerp. Bij -er valt de s weg in de tu-vorm.',
      zinnen: ['___ (écouter, tu) cette chanson!|écoute|er', '___ (chercher, tu) dans ta chambre!|cherche|er', '___ (fermer, tu) la fenêtre!|ferme|er', '___ (choisir, tu) un film!|choisis|tu', '___ (faire, tu) attention!|fais|tu', '___ (répondre, tu) à ma question!|réponds|tu', '___ (manger, nous) ensemble!|mangeons|nous', '___ (aller, nous) à la plage!|allons|nous', '___ (commencer, nous)!|commençons|nous', '___ (ouvrir, vous) vos cahiers!|ouvrez|vous', '___ (tourner, vous) à droite!|tournez|vous', '___ (faire, vous) moins de bruit!|faites|vous', '___ (être, tu) patient!|sois|onr', '___ (aller, tu) à la boulangerie!|va|onr', '___ (être, vous) sages!|soyez|onr', 'N\'___ (avoir, vous) pas peur!|ayez|onr', '___ (se dépêcher, tu)!|dépêche-toi|wed', '___ (se laver, vous) les mains!|lavez-vous|wed', '___ (se promener, nous) dans le parc!|promenons-nous|wed', 'Ne ___ pas (se lever, tu)!|te lève|ontk'] }
  ]
};
