// Lab "Imparfait". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// Keuzes: drie uitgangen achter dezelfde stam, zodat de leerling op het onderwerp moet letten.
const metOpties = z => {
  const b = z.split('|')[1], [, stam, uit] = b.match(/^(.*?)(ions|iez|aient|ais|ait)$/);
  const u = uit === 'ions' ? ['ions', 'iez', 'aient'] : uit === 'iez' ? ['iez', 'ions', 'ait'] : ['ais', 'ait', 'aient'];
  return `${z}|${u.map(x => stam + x).join(',')}`;
};
const R = (wie, uit) => `Bij <b>${wie}</b> is de uitgang <b>-${uit}</b>. De stam komt van de nous-vorm van de tegenwoordige tijd.`;
import HULP from './hulp/imparfait.js';

export default {
  hulp: HULP,
  titel: 'Imparfait',
  regels: {
    je: R('je', 'ais'), tu: R('tu', 'ais'), il: R('il, elle, on (of één persoon of ding)', 'ait'), nous: R('nous', 'ions'), vous: R('vous', 'iez'), ils: R('ils, elles (of meer personen of dingen)', 'aient'),
    etre: '<b>Être</b> is de enige uitzondering. De stam is <b>ét-</b>: <i lang="fr">j\'étais, il était, nous étions</i>. De uitgangen zijn gewoon.',
    ger: 'Bij <i lang="fr">manger</i> en <i lang="fr">commencer</i> blijft de klank zacht: <b>ge</b> en <b>ç</b> vóór een a: <i lang="fr">je mangeais, je commençais</i>. Vóór een i is dat niet nodig: <i lang="fr">nous mangions, nous commencions</i>.'
  },
  uitleg: {
    wat: 'De <b>imparfait</b> is een verleden tijd. Je vertelt ermee <b>hoe iets was</b> of <b>wat iemand vroeger vaak deed</b>: <i lang="fr">avant, je jouais au foot</i> = vroeger voetbalde ik.',
    tabel: [['nous parl<b>ons</b>', '→ parl-'], ['je', 'parl<b>ais</b>'], ['tu', 'parl<b>ais</b>'], ['il, elle, on', 'parl<b>ait</b>'], ['nous', 'parl<b>ions</b>'], ['vous', 'parl<b>iez</b>'], ['ils, elles', 'parl<b>aient</b>']],
    stappen: ['Neem de <b>nous-vorm</b> van de tegenwoordige tijd: <i lang="fr">nous finissons</i>.', 'Haal <b>-ons</b> eraf. Dit is de stam: <i lang="fr">finiss-</i>.', 'Zet de uitgang erachter die bij het onderwerp hoort: <i lang="fr">je finiss<b>ais</b></i>.'],
    letop: ['<b>-ais, -ait</b> en <b>-aient</b> klinken hetzelfde. Kijk dus naar het onderwerp.', 'Alleen <b>être</b> heeft een eigen stam: <i lang="fr">j\'étais</i>.', 'De stam komt van <i>nous</i>, niet van het hele werkwoord: <i lang="fr">nous buvons → je buvais</i>, <i lang="fr">nous prenons → je prenais</i>.', 'Schrijf <i lang="fr">je mang<b>e</b>ais</i> en <i lang="fr">je commen<b>ç</b>ais</i>, maar <i lang="fr">nous mangions</i> en <i lang="fr">nous commencions</i>.', 'Sommige werkwoorden hebben alleen een il-vorm. Leer deze twee uit je hoofd: <i lang="fr">il pleuvait</i> (het regende) en <i lang="fr">il fallait</i> (het was nodig).'],
    voorbeelden: [
      { id: 'vb-jouais', zin: 'Avant, je [jouais] au foot.', tekst: 'Nous <i>jouons</i> → stam <i>jou-</i>. Bij <i>je</i> hoort <b>-ais</b>.' },
      { id: 'vb-finissaient', zin: 'Ils [finissaient] à cinq heures.', tekst: 'Nous <i>finissons</i> → stam <i>finiss-</i>. Bij <i>ils</i> hoort <b>-aient</b>.' },
      { id: 'vb-etait', zin: 'La maison [était] grande.', tekst: '<i>Être</i> heeft de stam <b>ét-</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het werkwoord in de imparfait.', vraag: 'Klik het werkwoord in de <i>imparfait</i> aan.', hint: 'Zoek een werkwoord op <b>-ais, -ait, -ions, -iez</b> of <b>-aient</b>.',
      zinnen: ['Avant, je [jouais] au foot, maintenant je joue au tennis.||je', 'Tu [parlais] peu, mais maintenant tu parles beaucoup.||tu', 'Elle [aimait] les chats, mais maintenant elle a un chien.||il', 'Nous [prenions] le bus, maintenant nous prenons le train.||nous', 'Vous [aviez] une petite voiture rouge.||vous', 'Mes parents [travaillaient] le samedi.||ils', 'Il [faisait] très froid ce jour-là.||il', 'L\'école [était] loin de la maison.||etre', 'Les élèves [étaient] en retard.||etre', '[J\'allais] souvent chez mes grands-parents.||je', 'Nous [finissions] les cours à trois heures.||nous', 'Tu [voulais] un vélo, mais tu as reçu un livre.||tu', 'Vous [buviez] du thé le matin.||vous', 'Elles [chantaient] dans une chorale.||ils', 'Avant, on [écrivait] des lettres, maintenant on envoie des messages.||il', 'Nous [étions] dans la même classe.||etre', 'Je [mangeais] à la cantine, mais aujourd\'hui je mange à la maison.||ger', 'Elle [commençait] à huit heures, maintenant elle commence à neuf heures.||ger', 'Vous [regardiez] la télé quand je suis arrivé.||vous', 'Les magasins [fermaient] à midi.||ils'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede uitgang.', vraag: 'Welke vorm past bij het onderwerp?', hint: 'De vormen klinken vaak hetzelfde. Kijk naar het onderwerp.',
      zinnen: ['Avant, je ___ (parler) peu.|parlais|je', 'Tu ___ (porter) toujours un chapeau.|portais|tu', 'Il ___ (aimer) la musique.|aimait|il', 'Nous ___ (jouer) dans le jardin.|jouions|nous', 'Vous ___ (travailler) le dimanche.|travailliez|vous', 'Ils ___ (habiter) à Lyon.|habitaient|ils', 'Ma sœur ___ (chanter) sous la douche.|chantait|il', 'Mes voisins ___ (avoir) un grand chien.|avaient|ils', 'On ___ (faire) du ski en hiver.|faisait|il', 'Je ___ (prendre) le bus à sept heures.|prenais|je', 'Tu ___ (boire) du lait le matin.|buvais|tu', 'Les enfants ___ (dormir) dans la même chambre.|dormaient|ils', 'Nous ___ (aller) à la plage en été.|allions|nous', 'Vous ___ (lire) beaucoup de livres.|lisiez|vous', 'Mon père ___ (finir) tard.|finissait|il', 'J\'___ (être) petit et timide.|étais|etre', 'Elles ___ (être) très sympas.|étaient|etre', 'Vous ___ (être) en vacances.|étiez|etre', 'Il ___ (manger) une pomme chaque jour.|mangeait|ger', 'Elles ___ (commencer) à neuf heures.|commençaient|ger'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de imparfait.', vraag: 'Zet het werkwoord tussen haakjes in de <i>imparfait</i>.', hint: 'Neem de nous-vorm, haal <b>-ons</b> eraf en zet de uitgang erachter.',
      zinnen: ['Avant, je ___ (détester) les légumes.|détestais|je', 'Tu ___ (regarder) la télé le soir.|regardais|tu', 'Elle ___ (choisir) toujours le même gâteau.|choisissait|il', 'Nous ___ (habiter) dans un village.|habitions|nous', 'Vous ___ (parler) trop vite.|parliez|vous', 'Ils ___ (jouer) aux cartes le dimanche.|jouaient|ils', 'J\'___ (avoir) peur du noir.|avais|je', 'Mon oncle ___ (faire) du pain.|faisait|il', 'Tu ___ (aller) à l\'école à pied.|allais|tu', 'Mes sœurs ___ (vouloir) un chat.|voulaient|ils', 'Nous ___ (prendre) le petit-déjeuner ensemble.|prenions|nous', 'On ___ (pouvoir) nager dans le lac.|pouvait|il', 'Les gens ___ (écrire) des lettres.|écrivaient|ils', 'Vous ___ (venir) chaque été.|veniez|vous', 'Je ___ (devoir) aider ma mère.|devais|je', 'Il ___ (être) très grand.|était|etre', 'Nous ___ (être) dans la même équipe.|étions|etre', 'Tu ___ (être) souvent malade.|étais|etre', 'Je ___ (manger) à la cantine.|mangeais|ger', 'Nous ___ (manger) à midi.|mangions|ger', 'Le film ___ (commencer) à vingt heures.|commençait|ger'] }
  ]
};
