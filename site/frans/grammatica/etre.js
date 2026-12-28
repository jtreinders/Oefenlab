// Lab "être". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const R = (wie, vorm) => `Bij <b>${wie}</b> hoort <b>${vorm}</b>.`;
import HULP from './hulp/etre.js';

export default {
  hulp: HULP,
  titel: 'être: je suis, tu es, il est …',
  regels: { je: R('je', 'suis'), tu: R('tu', 'es'), il: 'Bij <b>il</b>, <b>elle</b>, <b>on</b> en bij één persoon of ding hoort <b>est</b>.', nous: R('nous', 'sommes'), vous: R('vous', 'êtes'), ils: 'Bij <b>ils</b>, <b>elles</b> en bij meer personen of dingen hoort <b>sont</b>.' },
  uitleg: {
    wat: '<i>Être</i> betekent <b>zijn</b>. Het is een onregelmatig werkwoord: elke persoon heeft een eigen vorm. Die leer je uit je hoofd.',
    tabel: [['je', '<b>suis</b>', 'ik ben'], ['tu', '<b>es</b>', 'jij bent'], ['il, elle, on', '<b>est</b>', 'hij, zij is / we zijn'], ['nous', '<b>sommes</b>', 'wij zijn'], ['vous', '<b>êtes</b>', 'jullie zijn / u bent'], ['ils, elles', '<b>sont</b>', 'zij zijn']],
    stappen: ['Zoek het onderwerp van de zin.', 'Is het een voornaamwoord (je, tu, il …)? Kies de vorm uit de tabel.', 'Is het één persoon of ding (ma sœur, le chien)? Kies <b>est</b>.', 'Zijn het er meer (mes amis, Paul et Léa)? Kies <b>sont</b>.'],
    letop: ['<b>Es</b> en <b>est</b> klinken hetzelfde, maar je schrijft ze anders: <i lang="fr">tu es, il est</i>.', '<b>On</b> betekent vaak <i>we</i>, maar krijgt de vorm van il: <i lang="fr">on est</i>.', 'Iemand anders en <i>moi</i> samen is <i>nous</i>: <i lang="fr">Léa et moi <b>sommes</b> amies.</i>'],
    voorbeelden: [
      { id: 'vb-suis', zin: 'Je [suis] content.', tekst: 'Het onderwerp is <b>je</b>. Daar hoort <b>suis</b> bij.' },
      { id: 'vb-est', zin: 'Ma sœur [est] malade.', tekst: '<i>Ma sœur</i> is één persoon (elle). Dus <b>est</b>.' },
      { id: 'vb-sommes', zin: 'Nous [sommes] à Paris.', tekst: 'Het onderwerp is <b>nous</b>. Dus <b>sommes</b>.' },
      { id: 'vb-sont', zin: 'Les garçons [sont] fatigués.', tekst: '<i>Les garçons</i> zijn er meer (ils). Dus <b>sont</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de vorm van <i>être</i> in de zin.', vraag: 'Klik de vorm van <i>être</i> aan.', hint: 'Zoek <b>suis, es, est, sommes, êtes</b> of <b>sont</b>.',
      zinnen: ['Je [suis] content.||je', 'Tu [es] en retard.||tu', 'Il [est] très grand.||il', 'Nous [sommes] à Paris.||nous', 'Vous [êtes] prêts?||vous', 'Elles [sont] dans la cuisine.||ils', 'Ma sœur [est] malade.||il', 'Les garçons [sont] fatigués.||ils', 'Je [suis] en classe.||je', 'Tu [es] mon meilleur ami.||tu', 'Le chien [est] dans le jardin.||il', 'Nous [sommes] en vacances.||nous', 'Vous [êtes] très gentil.||vous', 'Mes parents [sont] au travail.||ils', 'Elle [est] française.||il', 'On [est] samedi.||il', 'Je ne [suis] pas fatigué.||je', 'Tu [es] où?||tu', 'Paul et Léa [sont] amis.||ils', 'La porte [est] ouverte.||il', 'Nous [sommes] cinq à table.||nous', 'Vous [êtes] de Bruxelles?||vous', 'Ils [sont] en ville.||ils', 'Je [suis] néerlandais.||je', 'Tu [es] triste aujourd\'hui?||tu', 'Le film [est] super.||il', 'Les chaussures [sont] trop petites.||ils', 'Mon frère et moi [sommes] sportifs.||nous', 'Vous [êtes] dans la bonne salle.||vous', 'Elle [est] à la maison.||il'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm van <i>être</i>.', vraag: 'Welke vorm van <i>être</i> past?', opties: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], hint: 'Kijk naar het onderwerp: over wie of wat gaat de zin?',
      zinnen: ['Je ___ à l\'école.|suis|je', 'Tu ___ très sympa.|es|tu', 'Il ___ médecin.|est|il', 'Nous ___ contents.|sommes|nous', 'Vous ___ en retard.|êtes|vous', 'Ils ___ à la plage.|sont|ils', 'Elle ___ ma voisine.|est|il', 'Mes amis ___ drôles.|sont|ils', 'Je ___ dans ma chambre.|suis|je', 'Le chat ___ sous la table.|est|il', 'Tu ___ prêt?|es|tu', 'Nous ___ dans le bus.|sommes|nous', 'Vous ___ professeur?|êtes|vous', 'Les filles ___ au cinéma.|sont|ils', 'On ___ en France.|est|il', 'Je ___ malade aujourd\'hui.|suis|je', 'Ma mère ___ à la maison.|est|il', 'Tu ___ fort en maths.|es|tu', 'Lucas et moi ___ cousins.|sommes|nous', 'Vous ___ fatigués?|êtes|vous', 'Elles ___ sœurs.|sont|ils', 'La pizza ___ chaude.|est|il', 'Je ___ le frère de Tom.|suis|je', 'Tu ___ de quelle ville?|es|tu', 'Nous ___ en classe de français.|sommes|nous', 'Les magasins ___ ouverts.|sont|ils', 'Vous ___ les bienvenus.|êtes|vous', 'Mon vélo ___ rouge.|est|il', 'Ils ___ en vacances.|sont|ils', 'Je ___ ici.|suis|je'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm van <i>être</i>.', hint: 'Kijk naar het onderwerp. Kies daarna uit suis, es, est, sommes, êtes en sont.',
      zinnen: ['Je ___ fatigué.|suis|je', 'Tu ___ ma meilleure amie.|es|tu', 'Elle ___ dans le jardin.|est|il', 'Nous ___ en retard.|sommes|nous', 'Vous ___ français?|êtes|vous', 'Ils ___ gentils.|sont|ils', 'Le livre ___ sur la table.|est|il', 'Mes sœurs ___ petites.|sont|ils', 'Je ___ au lit.|suis|je', 'Tu ___ où?|es|tu', 'On ___ lundi.|est|il', 'Nous ___ amis.|sommes|nous', 'Vous ___ très rapides.|êtes|vous', 'Les enfants ___ dehors.|sont|ils', 'Mon père ___ grand.|est|il', 'Je ___ en colère.|suis|je', 'Tu ___ content?|es|tu', 'Emma et moi ___ dans la même classe.|sommes|nous', 'Vous ___ à l\'heure.|êtes|vous', 'Elles ___ à Lyon.|sont|ils', 'La soupe ___ froide.|est|il', 'Je ___ prêt.|suis|je', 'Tu ___ en vacances?|es|tu', 'Nous ___ devant le cinéma.|sommes|nous', 'Les fenêtres ___ fermées.|sont|ils', 'Vous ___ ici pour le match?|êtes|vous', 'Il ___ huit heures.|est|il', 'Mes chaussures ___ sales.|sont|ils', 'Ta sœur ___ sympa.|est|il', 'Je ___ né à Utrecht.|suis|je'] }
  ]
};
