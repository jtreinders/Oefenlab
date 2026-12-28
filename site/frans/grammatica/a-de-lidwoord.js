// Lab "à en de met een lidwoord". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/a-de-lidwoord.js';

export default {
  hulp: HULP,
  titel: 'au, aux, du, des: à en de met een lidwoord',
  regels: {
    m: 'Het woord is <b>mannelijk</b>: à + le wordt <b>au</b>; de + le wordt <b>du</b>.',
    v: 'Het woord is <b>vrouwelijk</b>: er verandert niets: <b>à la</b> en <b>de la</b>.',
    kl: 'Het woord begint met een <b>klinker of stomme h</b>: <b>à l\'</b> en <b>de l\'</b>.',
    mv: 'Het woord staat in het <b>meervoud</b>: à + les wordt <b>aux</b>; de + les wordt <b>des</b>.'
  },
  uitleg: {
    wat: '<b>À</b> betekent <i>naar</i> of <i>in/op</i>; <b>de</b> betekent <i>van</i> of <i>uit</i>. Komt er <b>le</b> of <b>les</b> achter, dan smelten de twee woorden samen.',
    tabel: [['', 'à (naar, in)', 'de (van, uit)'], ['+ le', '<b>au</b> cinéma', '<b>du</b> cinéma'], ['+ la', '<b>à la</b> plage', '<b>de la</b> plage'], ['+ l\'', '<b>à l\'</b>école', '<b>de l\'</b>école'], ['+ les', '<b>aux</b> toilettes', '<b>des</b> toilettes']],
    stappen: ['Is het <i>à</i> (naar, in) of <i>de</i> (van, uit)?', 'Kijk naar het woord erachter: mannelijk, vrouwelijk, klinker of meervoud?', 'Mannelijk: <b>au</b> of <b>du</b>. Meervoud: <b>aux</b> of <b>des</b>. Anders verandert er niets.'],
    letop: ['Je schrijft nooit <i>à le</i>, <i>à les</i>, <i>de le</i> of <i>de les</i>.', '<i>Jouer</i> + spel of sport: <i lang="fr">jouer <b>au</b> foot</i>. <i>Jouer</i> + instrument: <i lang="fr">jouer <b>du</b> piano</i>.'],
    voorbeelden: [
      { id: 'vb-au', zin: 'Je vais [au] cinéma.', tekst: 'À + le cinéma (mannelijk) wordt <b>au</b>.' },
      { id: 'vb-zin', zin: 'Elle va à la plage.', tekst: '<i>Plage</i> is vrouwelijk. <b>À la</b> blijft zoals het is.' },
      { id: 'vb-du', zin: 'Il vient [du] marché.', tekst: 'De + le marché (mannelijk) wordt <b>du</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek <i>au</i>, <i>aux</i>, <i>du</i> of <i>des</i>.', vraag: 'Klik het samengetrokken woord aan: <i>au</i>, <i>aux</i>, <i>du</i> of <i>des</i>.', hint: 'Het staat vóór een plaats of een ding.',
      zinnen: ['Je vais [au] cinéma.||m', 'Il vient [du] marché.||m', 'Elle va [aux] toilettes.||mv', 'Nous sortons [des] magasins.||mv', 'Tu joues [au] foot?||m', 'Paul joue [du] piano.||m', 'Ils habitent [aux] Pays-Bas.||mv', 'Je parle [au] professeur.||m', 'C\'est le vélo [du] voisin.||m', 'Elle téléphone [aux] parents de Léa.||mv', 'Nous allons [au] restaurant.||m', 'Voici la clé [du] garage.||m', 'Il donne à manger [aux] chats.||mv', 'Je reviens [du] supermarché.||m', 'Vous allez [au] musée?||m', 'C\'est la chambre [des] enfants.||mv', 'On va [au] parc.||m', 'Le train arrive [du] nord.||m', 'Elle écrit [aux] élèves.||mv', 'Ils vont [au] stade.||m'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>au</i>, <i>à la</i>, <i>à l\'</i> of <i>aux</i>.', vraag: 'Welke vorm met <i>à</i> past? (m) = mannelijk, (v) = vrouwelijk, (mv) = meervoud.', opties: ['au', 'à la', 'à l\'', 'aux'], hint: 'Mannelijk: au. Vrouwelijk: à la. Klinker of stomme h: à l\'. Meervoud: aux.',
      zinnen: ['Je vais ___ cinéma (m).|au|m', 'Elle va ___ plage (v).|à la|v', 'Tu vas ___ école (v)?|à l\'|kl', 'Il va ___ toilettes (mv).|aux|mv', 'Nous allons ___ marché (m).|au|m', 'Vous allez ___ piscine (v)?|à la|v', 'Ils vont ___ hôpital (m).|à l\'|kl', 'Elle habite ___ Pays-Bas (mv).|aux|mv', 'Je mange ___ restaurant (m).|au|m', 'On va ___ gare (v).|à la|v', 'Nous dormons ___ hôtel (m).|à l\'|kl', 'Il parle ___ élèves (mv).|aux|mv', 'Tu joues ___ tennis (m)?|au|m', 'Elle travaille ___ boulangerie (v).|à la|v', 'Ils arrivent ___ aéroport (m).|à l\'|kl', 'Je pense ___ vacances (mv).|aux|mv', 'Paul va ___ supermarché (m).|au|m', 'Marie est ___ bibliothèque (v).|à la|v', 'Nous allons ___ église (v).|à l\'|kl', 'Vous jouez ___ cartes (mv)?|aux|mv'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>du</i>, <i>de la</i>, <i>de l\'</i> of <i>des</i>.', vraag: 'Typ de goede vorm met <i>de</i>: <i>du</i>, <i>de la</i>, <i>de l\'</i> of <i>des</i>.', hint: 'Mannelijk: du. Vrouwelijk: de la. Klinker of stomme h: de l\'. Meervoud: des.',
      zinnen: ['Je viens ___ cinéma (m).|du|m', 'Elle vient ___ plage (v).|de la|v', 'Tu rentres ___ école (v)?|de l\'|kl', 'Nous parlons ___ examens (mv).|des|mv', 'Il sort ___ magasin (m).|du|m', 'C\'est la porte ___ maison (v).|de la|v', 'Voici le directeur ___ hôtel (m).|de l\'|kl', 'C\'est la salle ___ professeurs (mv).|des|mv', 'Paul joue ___ piano (m).|du|m', 'Elle joue ___ guitare (v).|de la|v', 'Il sort ___ hôpital (m).|de l\'|kl', 'Je reviens ___ Pays-Bas (mv).|des|mv', 'C\'est le chien ___ voisin (m).|du|m', 'Voici la clé ___ voiture (v).|de la|v', 'C\'est le nom ___ église (v).|de l\'|kl', 'Ce sont les vélos ___ enfants (mv).|des|mv', 'Elle revient ___ marché (m).|du|m', 'Ils sortent ___ piscine (v).|de la|v', 'Nous venons ___ aéroport (m).|de l\'|kl', 'Tu parles ___ vacances (mv)?|des|mv'] }
  ]
};
