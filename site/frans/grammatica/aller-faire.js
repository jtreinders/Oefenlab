// Lab "aller en faire". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const A = 'vais,vas,va,allons,allez,vont', F = 'fais,fait,faisons,faites,font';
const metOpties = z => `${z}|${z.includes('(aller)') ? A : F}`;
import HULP from './hulp/aller-faire.js';

export default {
  hulp: HULP,
  titel: 'aller en faire',
  regels: {
    je: 'Bij <b>je</b>: je <b>vais</b> (aller) en je <b>fais</b> (faire).', tu: 'Bij <b>tu</b>: tu <b>vas</b> (aller) en tu <b>fais</b> (faire).',
    il: 'Bij <b>il</b>, <b>elle</b>, <b>on</b> en één persoon of ding: il <b>va</b> (aller) en il <b>fait</b> (faire).', nous: 'Bij <b>nous</b>: nous <b>allons</b> (aller) en nous <b>faisons</b> (faire).',
    vous: 'Bij <b>vous</b>: vous <b>allez</b> (aller) en vous <b>faites</b> (faire).', ils: 'Bij <b>ils</b>, <b>elles</b> en meer personen of dingen: ils <b>vont</b> (aller) en ils <b>font</b> (faire).'
  },
  uitleg: {
    wat: '<i>Aller</i> betekent <b>gaan</b> en <i>faire</i> betekent <b>doen</b> of <b>maken</b>. Het zijn onregelmatige werkwoorden die je heel vaak nodig hebt. De vormen leer je uit je hoofd.',
    tabel: [['je', '<b>vais</b>', '<b>fais</b>'], ['tu', '<b>vas</b>', '<b>fais</b>'], ['il, elle, on', '<b>va</b>', '<b>fait</b>'], ['nous', '<b>allons</b>', '<b>faisons</b>'], ['vous', '<b>allez</b>', '<b>faites</b>'], ['ils, elles', '<b>vont</b>', '<b>font</b>']],
    stappen: ['Welk werkwoord is het: <i>aller</i> (gaan) of <i>faire</i> (doen, maken)?', 'Zoek het onderwerp van de zin.', 'Kies de vorm uit de tabel.'],
    letop: ['<i>Aller</i> eindigt op -er, maar is toch onregelmatig. Alleen <i lang="fr">nous allons</i> en <i lang="fr">vous allez</i> lijken op het hele werkwoord.', '<i lang="fr">Vous <b>faites</b></i>: niet <i>faisez</i>.', '<i>Faire</i> gebruik je ook voor sport en het weer: <i lang="fr">je fais du vélo, il fait beau</i>.'],
    voorbeelden: [
      { id: 'vb-vais', zin: 'Je [vais] à l\'école.', tekst: '<i>Aller</i> bij <b>je</b>: <b>vais</b>.' },
      { id: 'vb-fait', zin: 'Elle [fait] la cuisine.', tekst: '<i>Faire</i> bij <b>elle</b>: <b>fait</b>.' },
      { id: 'vb-allons', zin: 'Nous [allons] en France.', tekst: '<i>Aller</i> bij <b>nous</b>: <b>allons</b>.' },
      { id: 'vb-font', zin: 'Ils [font] du sport.', tekst: '<i>Faire</i> bij <b>ils</b>: <b>font</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van <i>aller</i> of <i>faire</i>.', vraag: 'Klik de vorm van <i>aller</i> of <i>faire</i> aan.', hint: 'Zoek een vorm uit de tabel, zoals <b>vais, va, allons, fais, fait</b> of <b>font</b>.',
      zinnen: ['Je [vais] à l\'école.||je', 'Tu [fais] tes devoirs?||tu', 'Il [va] au cinéma.||il', 'Nous [faisons] un gâteau.||nous', 'Vous [allez] où?||vous', 'Ils [font] du sport.||ils', 'Elle [fait] la cuisine.||il', 'Mes amis [vont] à la plage.||ils', 'Je [fais] du vélo.||je', 'Tu [vas] bien?||tu', 'On [va] au parc.||il', 'Nous [allons] en France.||nous', 'Vous [faites] quoi?||vous', 'Les enfants [vont] au lit.||ils', 'Il [fait] beau aujourd\'hui.||il', 'Je [vais] chez mon ami.||je', 'Tu [fais] du foot?||tu', 'Ma mère [va] au travail.||il', 'Nous [faisons] une promenade.||nous', 'Vous [allez] au marché?||vous', 'Elles [font] les courses.||ils', 'Paul [va] à la piscine.||il', 'Je [fais] mon lit.||je', 'Tu [vas] à la fête?||tu', 'Nous [allons] au restaurant.||nous', 'Ils [vont] en ville.||ils', 'Vous [faites] un bon travail.||vous', 'Elle [va] chez le médecin.||il', 'Mes parents [font] du jardinage.||ils', 'Tu [fais] attention?||tu'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm van <i>aller</i> of <i>faire</i>.', vraag: 'Welke vorm past? Het werkwoord staat tussen haakjes.', hint: 'Kijk welk werkwoord het is. Kijk daarna naar het onderwerp.',
      zinnen: ['Je ___ (aller) au collège.|vais|je', 'Tu ___ (faire) du judo.|fais|tu', 'Il ___ (aller) à la gare.|va|il', 'Nous ___ (faire) nos devoirs.|faisons|nous', 'Vous ___ (aller) au concert?|allez|vous', 'Ils ___ (faire) du ski.|font|ils', 'Elle ___ (aller) à Paris.|va|il', 'Les élèves ___ (faire) un exercice.|font|ils', 'Je ___ (faire) une photo.|fais|je', 'Tu ___ (aller) où?|vas|tu', 'On ___ (faire) une pause.|fait|il', 'Nous ___ (aller) à la mer.|allons|nous', 'Vous ___ (faire) du théâtre?|faites|vous', 'Mes cousins ___ (aller) à la montagne.|vont|ils', 'Mon père ___ (faire) le ménage.|fait|il', 'Je ___ (aller) au supermarché.|vais|je', 'Tu ___ (faire) du bruit.|fais|tu', 'Le bus ___ (aller) au centre.|va|il', 'Léa et moi ___ (aller) au cinéma.|allons|nous', 'Vous ___ (faire) la queue?|faites|vous', 'Elles ___ (aller) à l\'école à vélo.|vont|ils', 'Je ___ (faire) de la natation.|fais|je', 'Tu ___ (aller) chez ta tante?|vas|tu', 'Nous ___ (faire) un pique-nique.|faisons|nous', 'Il ___ (faire) froid.|fait|il', 'Ils ___ (aller) au stade.|vont|ils', 'Vous ___ (aller) bien?|allez|vous', 'Sophie ___ (faire) de la danse.|fait|il', 'Je ___ (aller) à la bibliothèque.|vais|je', 'Les garçons ___ (faire) une cabane.|font|ils'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm van het werkwoord tussen haakjes.', hint: 'Kijk welk werkwoord het is en zoek het onderwerp. De vormen staan in de tabel bij Uitleg.',
      zinnen: ['Je ___ (aller) au lit.|vais|je', 'Tu ___ (faire) la vaisselle?|fais|tu', 'Elle ___ (aller) au marché.|va|il', 'Nous ___ (faire) du camping.|faisons|nous', 'Vous ___ (aller) à la plage?|allez|vous', 'Ils ___ (faire) une fête.|font|ils', 'Mon frère ___ (faire) du skate.|fait|il', 'Mes parents ___ (aller) au théâtre.|vont|ils', 'Je ___ (faire) un dessin.|fais|je', 'Tu ___ (aller) au club de foot?|vas|tu', 'On ___ (aller) à la cantine.|va|il', 'Nous ___ (aller) chez nos grands-parents.|allons|nous', 'Vous ___ (faire) un voyage?|faites|vous', 'Les filles ___ (aller) au gymnase.|vont|ils', 'Il ___ (faire) chaud.|fait|il', 'Je ___ (aller) à la boulangerie.|vais|je', 'Tu ___ (faire) du cheval?|fais|tu', 'Tom et moi ___ (faire) un jeu.|faisons|nous', 'Vous ___ (aller) à quelle école?|allez|vous', 'Elles ___ (faire) du shopping.|font|ils', 'Le train ___ (aller) à Lille.|va|il', 'Je ___ (faire) mes devoirs.|fais|je', 'Tu ___ (aller) à la piscine?|vas|tu', 'Nous ___ (aller) en ville.|allons|nous', 'Mes amis ___ (faire) du vélo.|font|ils', 'Vous ___ (faire) du sport?|faites|vous', 'Elle ___ (faire) une tarte.|fait|il', 'Ils ___ (aller) au zoo.|vont|ils', 'Ma sœur ___ (aller) au lycée.|va|il', 'Je ___ (aller) bien.|vais|je'] }
  ]
};
