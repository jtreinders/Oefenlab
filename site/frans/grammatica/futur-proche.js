// Lab "Futur proche". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const A = 'vais,vas,va,allons,allez,vont';
const R = (wie, vorm) => `Bij <b>${wie}</b>: <b>${vorm}</b> + het hele werkwoord.`;
import HULP from './hulp/futur-proche.js';

export default {
  hulp: HULP,
  titel: 'Futur proche: aller + werkwoord',
  regels: { je: R('je', 'vais'), tu: R('tu', 'vas'), il: R('il, elle, on (of één persoon of ding)', 'va'), nous: R('nous', 'allons'), vous: R('vous', 'allez'), ils: R('ils, elles (of meer personen of dingen)', 'vont') },
  uitleg: {
    wat: 'Met de <b>futur proche</b> zeg je wat er <b>gaat gebeuren</b>. Je gebruikt een vorm van <b>aller</b> (gaan) en daarna het <b>hele werkwoord</b>. Het werkt net als in het Nederlands: <i>ik ga eten</i> = <i lang="fr">je vais manger</i>.',
    tabel: [['je', '<b>vais</b> manger'], ['tu', '<b>vas</b> manger'], ['il, elle, on', '<b>va</b> manger'], ['nous', '<b>allons</b> manger'], ['vous', '<b>allez</b> manger'], ['ils, elles', '<b>vont</b> manger']],
    stappen: ['Zoek het onderwerp.', 'Kies de goede vorm van <i>aller</i>.', 'Zet het hele werkwoord erachter. Dat verandert niet.'],
    letop: ['Het tweede werkwoord blijft heel: <i lang="fr">je vais <b>manger</b></i>, niet <i>je vais mange</i>.', 'Ontkenning: <i>ne … pas</i> om de vorm van aller: <i lang="fr">je <b>ne</b> vais <b>pas</b> manger</i>.'],
    voorbeelden: [
      { id: 'vb-vais', zin: 'Je [vais] [manger] une pizza.', tekst: 'Bij <b>je</b>: <b>vais</b>. Daarna het hele werkwoord <b>manger</b>. Vergelijk:<br><span lang="fr">Je <b>vais</b> à Paris.</span> — bestemming: Parijs; aller betekent gaan.<br><span lang="fr">Je <b>vais</b> visiter Paris.</span> — heel werkwoord: visiter; aller helpt de toekomst uitdrukken. Alleen vais verandert bij het onderwerp.' },
      { id: 'vb-allons', zin: 'Nous [allons] [regarder] un film.', tekst: 'Bij <b>nous</b>: <b>allons</b> + regarder.' },
      { id: 'vb-vont', zin: 'Ils [vont] [jouer] au foot.', tekst: 'Bij <b>ils</b>: <b>vont</b> + jouer.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de twee werkwoorden.', vraag: 'Klik de vorm van <i>aller</i> en het hele werkwoord aan.', hint: 'Zoek <b>vais, vas, va, allons, allez</b> of <b>vont</b>. Het hele werkwoord staat erachter.',
      zinnen: ['Je [vais] [manger] une pizza.||je', 'Nous [allons] [regarder] un film.||nous', 'Ils [vont] [jouer] au foot.||ils', 'Tu [vas] [faire] tes devoirs?||tu', 'Elle [va] [acheter] un vélo.||il', 'Vous [allez] [visiter] Paris?||vous', 'Je [vais] [téléphoner] à ma mère.||je', 'On [va] [prendre] le bus.||il', 'Mes parents [vont] [travailler] demain.||ils', 'Tu [vas] [aimer] ce livre.||tu', 'Nous [allons] [partir] à huit heures.||nous', 'Paul [va] [dormir] chez son ami.||il', 'Vous [allez] [chanter] ce soir?||vous', 'Les filles [vont] [danser].||ils', 'Je [vais] [ranger] ma chambre.||je', 'Tu [vas] [venir] avec nous?||tu', 'Il [va] [pleuvoir] demain.||il', 'Nous [allons] [préparer] le dîner.||nous', 'Vous [allez] [prendre] le train?||vous', 'Elles [vont] [arriver] bientôt.||ils'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm van <i>aller</i>.', vraag: 'Welke vorm van <i>aller</i> past?', opties: A.split(','), hint: 'Kijk naar het onderwerp.',
      zinnen: ['Je ___ regarder la télé.|vais|je', 'Tu ___ jouer au tennis?|vas|tu', 'Il ___ manger une glace.|va|il', 'Nous ___ visiter un musée.|allons|nous', 'Vous ___ partir demain?|allez|vous', 'Ils ___ acheter une maison.|vont|ils', 'Elle ___ téléphoner à Paul.|va|il', 'Mes amis ___ venir ce soir.|vont|ils', 'Je ___ faire un gâteau.|vais|je', 'Tu ___ prendre le bus?|vas|tu', 'On ___ aller à la plage.|va|il', 'Nous ___ chanter ensemble.|allons|nous', 'Vous ___ aimer ce film.|allez|vous', 'Les enfants ___ dormir.|vont|ils', 'Le train ___ arriver.|va|il', 'Je ___ écrire une lettre.|vais|je', 'Tu ___ travailler samedi?|vas|tu', 'Léa et moi ___ danser.|allons|nous', 'Vous ___ rester ici?|allez|vous', 'Elles ___ préparer le repas.|vont|ils'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de futur proche.', vraag: 'Typ de futur proche van het werkwoord tussen haakjes (twee woorden).', hint: 'Eerst de vorm van aller. Daarna het hele werkwoord, zonder verandering.',
      zinnen: ['Je ___ (manger) une pomme.|vais manger|je', 'Tu ___ (regarder) le match?|vas regarder|tu', 'Il ___ (jouer) de la guitare.|va jouer|il', 'Nous ___ (visiter) Lyon.|allons visiter|nous', 'Vous ___ (partir) en vacances?|allez partir|vous', 'Ils ___ (acheter) un chien.|vont acheter|ils', 'Elle ___ (faire) du vélo.|va faire|il', 'Mes cousins ___ (venir) demain.|vont venir|ils', 'Je ___ (prendre) une douche.|vais prendre|je', 'Tu ___ (dormir) chez moi?|vas dormir|tu', 'On ___ (chanter) une chanson.|va chanter|il', 'Nous ___ (écouter) la radio.|allons écouter|nous', 'Vous ___ (travailler) ce soir?|allez travailler|vous', 'Les filles ___ (danser) samedi.|vont danser|ils', 'Paul ___ (téléphoner) à Marie.|va téléphoner|il', 'Je ___ (lire) un livre.|vais lire|je', 'Tu ___ (aider) ton père?|vas aider|tu', 'Tom et moi ___ (jouer) au foot.|allons jouer|nous', 'Vous ___ (rester) à la maison?|allez rester|vous', 'Elles ___ (arriver) à midi.|vont arriver|ils'] }
  ]
};
