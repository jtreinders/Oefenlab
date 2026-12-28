// Lab "Lidwoorden": le, la, l', les en un, une, des. Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// (m) = mannelijk, (v) = vrouwelijk, (mv) = meervoud: het geslacht staat erbij, zodat de leerling de regel oefent en niet de woordenschat.
import HULP from './hulp/lidwoorden.js';

export default {
  hulp: HULP,
  titel: 'Lidwoorden: le, la, les, un, une, des',
  regels: {
    m: 'Het woord is <b>mannelijk</b> enkelvoud: <b>le</b> (de/het) of <b>un</b> (een).',
    v: 'Het woord is <b>vrouwelijk</b> enkelvoud: <b>la</b> (de/het) of <b>une</b> (een).',
    kl: 'Het woord begint met een klinker of een stomme h. Dan wordt <i>le</i> of <i>la</i>: <b>l\'</b>.',
    mv: 'Het woord staat in het <b>meervoud</b>: <b>les</b> (de) of <b>des</b> (geen woord in het Nederlands).'
  },
  uitleg: {
    wat: 'In het Frans is elk zelfstandig naamwoord <b>mannelijk</b> of <b>vrouwelijk</b>. Het lidwoord past zich daaraan aan. <b>Le, la, l\', les</b> betekenen <i>de</i> of <i>het</i>. <b>Un, une, des</b> betekenen <i>een</i>.',
    tabel: [['mannelijk', '<b>le</b> livre', '<b>un</b> livre'], ['vrouwelijk', '<b>la</b> table', '<b>une</b> table'], ['klinker of stomme h', '<b>l\'</b>école', '<b>une</b> école'], ['meervoud', '<b>les</b> livres', '<b>des</b> livres']],
    stappen: ['Zoek het zelfstandig naamwoord achter het lidwoord.', 'Staat het in het meervoud? Kies <b>les</b> of <b>des</b>.', 'Enkelvoud: is het woord mannelijk (m) of vrouwelijk (v)?', 'Begint het met een klinker of een stomme h? Dan wordt <i>le</i> of <i>la</i>: <b>l\'</b>.'],
    letop: ['Het geslacht leer je bij het woord: <i lang="fr">le livre, la table</i>.', '<b>L\'</b> schrijf je vast aan het woord: <i lang="fr">l\'école, l\'hôtel</i>.', 'In het meervoud is er geen verschil tussen mannelijk en vrouwelijk: altijd <b>les</b> of <b>des</b>.'],
    voorbeelden: [
      { id: 'vb-le', zin: '[Le] chien est petit.', tekst: '<i>Chien</i> is mannelijk. Dus <b>le</b>.' },
      { id: 'vb-la', zin: '[La] maison est grande.', tekst: '<i>Maison</i> is vrouwelijk. Dus <b>la</b>.' },
      { id: 'vb-une', zin: 'Elle a [une] sœur.', tekst: '<i>Sœur</i> is vrouwelijk. "Een zus" is dus <b>une</b> sœur.' },
      { id: 'vb-les', zin: '[Les] enfants jouent dehors.', tekst: '<i>Enfants</i> staat in het meervoud. Dus <b>les</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het lidwoord in de zin.', vraag: 'Klik het lidwoord aan.', hint: 'Zoek <b>le, la, les, un, une</b> of <b>des</b>. Het staat vóór een zelfstandig naamwoord.',
      zinnen: ['[Le] chien est petit.||m', '[La] maison est grande.||v', '[Les] enfants jouent dehors.||mv', 'J\'ai [un] frère.||m', 'Elle a [une] sœur.||v', 'Nous avons [des] amis.||mv', '[Le] professeur parle vite.||m', '[La] porte est fermée.||v', 'Tu as [un] stylo?||m', '[Les] livres sont lourds.||mv', 'C\'est [une] bonne idée.||v', 'Il mange [une] pomme.||v', '[Le] train arrive bientôt.||m', 'Je cherche [des] chaussures.||mv', '[La] voiture est rouge.||v', 'Paul a [un] vélo bleu.||m', '[Les] filles chantent bien.||mv', 'Vous avez [des] questions?||mv', '[Le] film commence maintenant.||m', 'Marie porte [une] robe verte.||v', '[La] musique est trop forte.||v', 'Ils regardent [un] match.||m', '[Les] vacances sont finies.||mv', 'Je vois [des] oiseaux.||mv', '[Le] garçon court vite.||m', 'Elle écrit [une] lettre.||v', '[La] classe est calme.||v', 'Nous visitons [un] musée.||m', '[Les] magasins sont fermés.||mv', 'Tu veux [un] sandwich?||m'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>le</i>, <i>la</i>, <i>l\'</i> of <i>les</i>.', vraag: 'Welk lidwoord past? (m) = mannelijk, (v) = vrouwelijk, (mv) = meervoud.', opties: ['le', 'la', 'l\'', 'les'], hint: 'Kijk eerst of het meervoud is. Kijk daarna naar de eerste letter en naar (m) of (v).',
      zinnen: ['___ livre (m) est intéressant.|le|m', '___ table (v) est ronde.|la|v', '___ école (v) est grande.|l\'|kl', '___ enfants (mv) dorment.|les|mv', '___ chat (m) dort.|le|m', '___ ami (m) de Paul est sympa.|l\'|kl', '___ fenêtre (v) est ouverte.|la|v', '___ chaussures (mv) sont neuves.|les|mv', '___ hôtel (m) est cher.|l\'|kl', '___ soleil (m) brille.|le|m', '___ ville (v) est belle.|la|v', '___ oranges (mv) sont bonnes.|les|mv', '___ ordinateur (m) est lent.|l\'|kl', '___ jardin (m) est petit.|le|m', '___ cuisine (v) est propre.|la|v', '___ élèves (mv) écoutent.|les|mv', '___ eau (v) est froide.|l\'|kl', '___ bus (m) est en retard.|le|m', '___ plage (v) est loin.|la|v', '___ histoire (v) est drôle.|l\'|kl', '___ parents (mv) travaillent.|les|mv', '___ fromage (m) est délicieux.|le|m', '___ rue (v) est calme.|la|v', '___ avion (m) part à midi.|l\'|kl', '___ fleurs (mv) sont jolies.|les|mv', '___ pain (m) est frais.|le|m', '___ gare (v) est près d\'ici.|la|v', '___ université (v) est moderne.|l\'|kl', '___ animaux (mv) ont faim.|les|mv', '___ lit (m) est confortable.|le|m'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>un</i>, <i>une</i> of <i>des</i>.', vraag: 'Typ <i>un</i>, <i>une</i> of <i>des</i>.', hint: 'Meervoud: des. Enkelvoud: un bij (m), une bij (v).',
      zinnen: ['J\'ai ___ chien (m).|un|m', 'Elle a ___ amie (v).|une|v', 'Nous avons ___ devoirs (mv).|des|mv', 'C\'est ___ livre (m).|un|m', 'Il y a ___ banque (v) ici.|une|v', 'Tu as ___ crayons (mv)?|des|mv', 'Je voudrais ___ café (m).|un|m', 'Elle porte ___ jupe (v).|une|v', 'Il achète ___ pommes (mv).|des|mv', 'Nous cherchons ___ restaurant (m).|un|m', 'C\'est ___ chanson (v) française.|une|v', 'Ils ont ___ enfants (mv).|des|mv', 'Je lis ___ magazine (m).|un|m', 'Tu veux ___ glace (v)?|une|v', 'Il y a ___ arbres (mv) dans le parc.|des|mv', 'Elle a ___ ordinateur (m).|un|m', 'Je mange ___ orange (v).|une|v', 'Vous avez ___ billets (mv)?|des|mv', 'C\'est ___ ami (m) de mon frère.|un|m', 'Il écrit ___ histoire (v).|une|v', 'Nous voyons ___ étoiles (mv).|des|mv', 'Paul a ___ nouveau vélo (m).|un|m', 'Marie a ___ petite maison (v).|une|v', 'Je prends ___ photos (mv).|des|mv', 'Tu as ___ stylo (m)?|un|m', 'Elle chante ___ chanson (v).|une|v', 'Ils mangent ___ frites (mv).|des|mv', 'C\'est ___ problème (m).|un|m', 'Je cherche ___ pharmacie (v).|une|v', 'On regarde ___ films (mv).|des|mv'] }
  ]
};
