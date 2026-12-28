// Lab "Wat vertalen". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/wat-vertalen.js';

export default {
  hulp: HULP,
  titel: 'Wat vertalen: que, quoi, quel',
  regels: {
    ond: '<i>Wat</i> is het <b>onderwerp</b>, er komt meteen een werkwoord achter: <b>qu\'est-ce qui</b>.',
    lv: '<i>Wat</i> is het <b>lijdend voorwerp</b> en daarna komt het onderwerp: <b>qu\'est-ce que</b> (vóór een klinker of stomme h <b>qu\'est-ce qu\'</b>).',
    inv: 'Het werkwoord staat <b>vóór</b> het onderwerp, met een streepje: <b>que</b>.',
    quel: '<i>Wat is</i> + een zelfstandig naamwoord, of <i>welk(e)</i>: <b>quel, quelle, quels, quelles</b>. Het past zich aan het zelfstandig naamwoord aan.',
    quoi: 'Na een <b>voorzetsel</b> (à, de, avec) of, in spreektaal, <b>achter het werkwoord</b>: <b>quoi</b>.'
  },
  uitleg: {
    wat: 'Het Nederlandse vraagwoord <b>wat</b> heeft in het Frans vijf vertalingen. Welke je kiest, hangt af van de plaats en de rol in de zin.',
    tabel: [['<b>Qu\'est-ce qui</b>', 'se passe?'], ['<b>Qu\'est-ce que</b>', 'tu fais?'], ['<b>Que</b>', 'fais-tu?'], ['<b>Quel</b>', 'est ton nom?'], ['À <b>quoi</b>', 'penses-tu?']],
    stappen: ['Staat er een <b>voorzetsel</b> voor? Of staat <i>wat</i> achter het werkwoord? Dan <b>quoi</b>.', 'Staat er <b>est</b> of <b>sont</b> + een zelfstandig naamwoord achter, of meteen een zelfstandig naamwoord? Dan <b>quel(le)(s)</b>.', 'Staat het werkwoord vóór het onderwerp (<i lang="fr">fais-tu</i>)? <b>Que</b>. Anders: meteen een <b>werkwoord</b> erachter is <b>qu\'est-ce qui</b>, eerst een <b>onderwerp</b> is <b>qu\'est-ce que</b>.'],
    letop: ['<i lang="fr">Qu\'est-ce qu<b>i</b></i>: de laatste <b>i</b> hoort bij het onderwerp. <i lang="fr">Qu\'est-ce qu<b>e</b></i>: de laatste <b>e</b> hoort bij het lijdend voorwerp.', '<i lang="fr">Quel</i> past zich aan: <i lang="fr">quel jour, quel<b>le</b> heure, quel<b>s</b> films, quel<b>les</b> villes</i>.', '<i lang="fr">Tu fais quoi?</i> is spreektaal. Schrijf liever <i lang="fr">Que fais-tu?</i> of <i lang="fr">Qu\'est-ce que tu fais?</i>', '<b>Wie</b> is altijd <b>qui</b>.'],
    voorbeelden: [
      { id: 'vb-qu-est-ce', zin: '[Qu\'est-ce] [qui] fait ce bruit?', tekst: '<i>Wat</i> maakt het geluid: onderwerp. Er volgt meteen een werkwoord.' },
      { id: 'vb-qu-est-ce-2', zin: '[Qu\'est-ce] [que] vous mangez?', tekst: '<i>Wat</i> eten jullie: lijdend voorwerp. Er volgt eerst een onderwerp.' },
      { id: 'vb-quelle', zin: '[Quelle] est ton adresse?', tekst: '<i>Adresse</i> is vrouwelijk: <b>quelle</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het vraagwoord.', vraag: 'Klik alle woorden aan die samen <b>wat</b> of <b>welk(e)</b> betekenen.', hint: 'Het kunnen één of twee blokjes zijn: <b>qu\'est-ce que, qu\'est-ce qui, que, quoi, quel</b>.',
      zinnen: ['[Qu\'est-ce] [que] tu regardes?||lv', '[Qu\'est-ce] [qui] se passe ici?||ond', '[Que] faites-vous ce soir?||inv', '[Quel] est ton film préféré?||quel', 'De [quoi] parlez-vous?||quoi', '[Qu\'est-ce] [que] vous voulez boire?||lv', '[Qu\'est-ce] [qui] est rouge et rond?||ond', '[Que] cherches-tu?||inv', '[Quelle] heure est-il?||quel', 'À [quoi] penses-tu?||quoi', '[Qu\'est-ce] [que] Paul achète?||lv', '[Qu\'est-ce] [qui] sent bon?||ond', '[Que] mangent-ils?||inv', '[Quels] sont tes chanteurs préférés?||quel', 'Avec [quoi] est-ce que tu écris?||quoi', '[Qu\'est-ce] [que] nous faisons demain?||lv', '[Qu\'est-ce] [qui] te fait peur?||ond', '[Que] veux-tu manger?||inv', '[Quelles] langues est-ce que tu parles?||quel', 'Tu fais [quoi] ce week-end?||quoi'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vertaling van wat.', vraag: 'Welk vraagwoord past?', hint: 'Kijk naar het woord direct achter het gat.',
      zinnen: ['___ tu fais?|qu\'est-ce que|lv|qu\'est-ce que,qu\'est-ce qui,que', '___ fais-tu?|que|inv|qu\'est-ce que,que,quel', '___ se passe?|qu\'est-ce qui|ond|qu\'est-ce que,qu\'est-ce qui,que', '___ est ton numéro de téléphone?|quel|quel|que,quelle,quel', 'À ___ joues-tu?|quoi|quoi|que,quoi,quel', '___ vous cherchez?|qu\'est-ce que|lv|que,qu\'est-ce que,quoi', '___ cherchez-vous?|que|inv|que,qu\'est-ce que,quoi', '___ fait ce bruit?|qu\'est-ce qui|ond|qu\'est-ce qui,qu\'est-ce que,quel', '___ est ton adresse?|quelle|quel|quel,quelle,que', 'De ___ as-tu besoin?|quoi|quoi|quoi,que,quel', '___ Marie mange à midi?|qu\'est-ce que|lv|qu\'est-ce qui,qu\'est-ce que,que', '___ mange-t-elle?|que|inv|quoi,qu\'est-ce que,que', '___ est important pour toi?|qu\'est-ce qui|ond|qu\'est-ce que,quelle,qu\'est-ce qui', '___ sont tes livres préférés?|quels|quel|quel,quels,quelles', 'Avec ___ est-ce que tu coupes le pain?|quoi|quoi|quel,que,quoi', '___ tes parents disent?|qu\'est-ce que|lv|que,qu\'est-ce qui,qu\'est-ce que', '___ disent-ils?|que|inv|qu\'est-ce que,que,quoi', '___ te plaît dans ce film?|qu\'est-ce qui|ond|que,qu\'est-ce que,qu\'est-ce qui', '___ sont tes matières préférées?|quelles|quel|quels,quelles,que', '___ jour sommes-nous?|quel|quel|que,quel,quelle'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het vraagwoord.', vraag: 'Typ de goede vertaling van <i>wat</i> of <i>welk(e)</i>.', hint: 'Kies uit: <i>qu\'est-ce qui, qu\'est-ce que, que, quoi, quel, quelle, quels, quelles</i>.',
      zinnen: ['___ vous mangez?|qu\'est-ce que|lv', '___ tu lis?|qu\'est-ce que|lv', '___ les enfants font?|qu\'est-ce que|lv', '___ nous achetons?|qu\'est-ce que|lv', '___ arrive?|qu\'est-ce qui|ond', '___ brûle dans la cuisine?|qu\'est-ce qui|ond', '___ te rend heureux?|qu\'est-ce qui|ond', '___ manque dans cette phrase?|qu\'est-ce qui|ond', '___ lis-tu?|que|inv', '___ veulent-ils?|que|inv', '___ regardez-vous?|que|inv', '___ penses-tu de ce livre?|que|inv', '___ est ton prénom?|quel|quel', '___ est ta couleur préférée?|quelle|quel', '___ sont tes sports préférés?|quels|quel', '___ sont les réponses?|quelles|quel', 'À ___ servent ces clés?|quoi|quoi', 'De ___ parle ce livre?|quoi|quoi', 'Sur ___ est-ce que tu dors?|quoi|quoi', 'Tu manges ___?|quoi|quoi'] }
  ]
};
