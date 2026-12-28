// Lab "Passé composé met avoir". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const A = 'ai,as,a,avons,avez,ont';
const R = (wie, vorm) => `Bij <b>${wie}</b> hoort <b>${vorm}</b> (van avoir). Daarachter komt het voltooid deelwoord.`;
import HULP from './hulp/passe-compose-avoir.js';

export default {
  hulp: HULP,
  titel: 'Passé composé met avoir',
  regels: {
    je: R('je', 'ai'), tu: R('tu', 'as'), il: R('il, elle, on (of één persoon of ding)', 'a'), nous: R('nous', 'avons'), vous: R('vous', 'avez'), ils: R('ils, elles (of meer personen of dingen)', 'ont'),
    er: 'Werkwoord op <b>-er</b>: het voltooid deelwoord eindigt op <b>-é</b>: <i lang="fr">manger → mangé</i>.',
    ir: 'Werkwoord op <b>-ir</b>: het voltooid deelwoord eindigt op <b>-i</b>: <i lang="fr">finir → fini</i>.',
    onr: 'Dit voltooid deelwoord is <b>onregelmatig</b>. Je leert het uit je hoofd: <i lang="fr">faire → fait, prendre → pris, voir → vu</i>.'
  },
  uitleg: {
    wat: 'De <b>passé composé</b> is de verleden tijd voor iets dat gebeurd en voorbij is. Je maakt hem met een vorm van <b>avoir</b> en het <b>voltooid deelwoord</b>: <i lang="fr">j\'ai mangé</i> = ik heb gegeten.',
    tabel: [['manger', 'j\'ai mang<b>é</b>'], ['finir', 'j\'ai fin<b>i</b>'], ['faire', 'j\'ai <b>fait</b>'], ['prendre', 'j\'ai <b>pris</b>'], ['voir', 'j\'ai <b>vu</b>'], ['avoir', 'j\'ai <b>eu</b>'], ['être', 'j\'ai <b>été</b>'], ['boire', 'j\'ai <b>bu</b>'], ['lire', 'j\'ai <b>lu</b>'], ['écrire', 'j\'ai <b>écrit</b>']],
    stappen: ['Kies de vorm van <i>avoir</i> bij het onderwerp: ai, as, a, avons, avez, ont.', 'Maak het voltooid deelwoord: -er wordt <b>-é</b>, -ir wordt <b>-i</b>.', 'Is het werkwoord onregelmatig? Gebruik de eigen vorm.'],
    letop: ['Het voltooid deelwoord verandert bij avoir niet: <i lang="fr">elle a mangé, ils ont mangé</i>.', '<b>-é</b> en <b>-er</b> klinken hetzelfde. Na avoir schrijf je <b>-é</b>.', 'Ontkenning: <i lang="fr">je <b>n\'</b>ai <b>pas</b> mangé</i>.'],
    voorbeelden: [
      { id: 'vb-j-ai', zin: '[J\'ai] [mangé] une pomme.', tekst: '<b>Ai</b> van avoir + <b>mangé</b> (manger: -er wordt -é).' },
      { id: 'vb-avons', zin: 'Nous [avons] [fini] le travail.', tekst: '<b>Avons</b> + <b>fini</b> (finir: -ir wordt -i).' },
      { id: 'vb-a', zin: 'Elle [a] [fait] un gâteau.', tekst: '<b>A</b> + <b>fait</b>. <i>Faire</i> is onregelmatig.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de twee delen van het werkwoord.', vraag: 'Klik de vorm van <i>avoir</i> en het voltooid deelwoord aan.', hint: 'Zoek <b>j\'ai, as, a, avons, avez</b> of <b>ont</b>. Het voltooid deelwoord staat erachter.',
      zinnen: ['[J\'ai] [mangé] une pomme.||er', 'Nous [avons] [fini] le travail.||ir', 'Elle [a] [fait] un gâteau.||onr', 'Tu [as] [regardé] le match?||er', 'Ils [ont] [joué] au foot.||er', 'Vous [avez] [choisi] un film?||ir', 'Paul [a] [pris] le bus.||onr', '[J\'ai] [vu] ton frère.||onr', 'Mes parents [ont] [acheté] une voiture.||er', 'Tu [as] [dormi] longtemps.||ir', 'Nous [avons] [écouté] la radio.||er', 'Elle [a] [lu] ce livre.||onr', 'Vous [avez] [travaillé] hier?||er', 'Les enfants [ont] [bu] du lait.||onr', '[J\'ai] [parlé] avec Marie.||er', 'Il [a] [écrit] une lettre.||onr', 'Nous [avons] [visité] Paris.||er', 'Tu [as] [eu] peur?||onr', 'Elles [ont] [chanté] ensemble.||er', 'On [a] [gagné] le match.||er'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm van <i>avoir</i>.', vraag: 'Welke vorm van <i>avoir</i> past?', opties: A.split(','), hint: 'Kijk naar het onderwerp.',
      zinnen: ['J\'___ mangé une banane.|ai|je', 'Tu ___ fini tes devoirs?|as|tu', 'Il ___ joué au tennis.|a|il', 'Nous ___ regardé un film.|avons|nous', 'Vous ___ fait vos devoirs?|avez|vous', 'Ils ___ pris le train.|ont|ils', 'Elle ___ acheté un pull.|a|il', 'Mes amis ___ gagné le match.|ont|ils', 'J\'___ vu un oiseau.|ai|je', 'Tu ___ parlé avec Paul?|as|tu', 'On ___ dansé toute la soirée.|a|il', 'Nous ___ visité un château.|avons|nous', 'Vous ___ bien dormi?|avez|vous', 'Les filles ___ chanté.|ont|ils', 'Le chat ___ bu son lait.|a|il', 'J\'___ écrit un message.|ai|je', 'Tu ___ lu ce livre?|as|tu', 'Léo et moi ___ travaillé ensemble.|avons|nous', 'Vous ___ choisi?|avez|vous', 'Elles ___ préparé le repas.|ont|ils'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het voltooid deelwoord.', vraag: 'Typ het voltooid deelwoord van het werkwoord tussen haakjes.', hint: '-er wordt -é. -ir wordt -i. Onregelmatige vormen staan in de tabel bij Uitleg.',
      zinnen: ['J\'ai ___ (manger) une pizza.|mangé|er', 'Tu as ___ (finir) ton livre?|fini|ir', 'Il a ___ (faire) du vélo.|fait|onr', 'Nous avons ___ (regarder) la télé.|regardé|er', 'Vous avez ___ (choisir) un cadeau?|choisi|ir', 'Ils ont ___ (prendre) le bus.|pris|onr', 'Elle a ___ (jouer) du piano.|joué|er', 'J\'ai ___ (dormir) dix heures.|dormi|ir', 'Tu as ___ (voir) ce film?|vu|onr', 'Nous avons ___ (acheter) du pain.|acheté|er', 'Mes parents ont ___ (travailler) samedi.|travaillé|er', 'Il a ___ (boire) un jus.|bu|onr', 'J\'ai ___ (écouter) cette chanson.|écouté|er', 'Elle a ___ (lire) le journal.|lu|onr', 'Vous avez ___ (parler) français?|parlé|er', 'Ils ont ___ (écrire) un texte.|écrit|onr', 'Tu as ___ (chanter) très bien.|chanté|er', 'J\'ai ___ (avoir) une bonne note.|eu|onr', 'Nous avons ___ (visiter) un musée.|visité|er', 'Le film a ___ (être) super.|été|onr'] }
  ]
};
