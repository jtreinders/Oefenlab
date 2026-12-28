// Lab "Delend lidwoord". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/delend-lidwoord.js';

export default {
  hulp: HULP,
  titel: 'Delend lidwoord: du, de la, de l\', des',
  regels: {
    m: 'Het woord is <b>mannelijk</b>: <b>du</b>.',
    v: 'Het woord is <b>vrouwelijk</b>: <b>de la</b>.',
    kl: 'Het woord begint met een <b>klinker of stomme h</b>: <b>de l\'</b>.',
    mv: 'Het woord staat in het <b>meervoud</b>: <b>des</b>.'
  },
  uitleg: {
    wat: 'Praat je over <b>een ongetelde hoeveelheid</b> (wat brood, wat water), dan gebruikt het Frans een <b>delend lidwoord</b>. Bij telbare dingen in het meervoud zonder genoemd aantal gebruik je het onbepaalde meervoud <b>des</b>. In het Nederlands staat er dan niets: <i>ik eet brood</i> = <i lang="fr">je mange <b>du</b> pain</i>.',
    tabel: [['mannelijk', '<b>du</b> pain'], ['vrouwelijk', '<b>de la</b> soupe'], ['klinker of stomme h', '<b>de l\'</b>eau'], ['meervoud', '<b>des</b> frites']],
    stappen: ['Zoek het zelfstandig naamwoord.', 'Staat het in het meervoud? Kies <b>des</b>.', 'Begint het met een klinker of stomme h? Kies <b>de l\'</b>.', 'Anders: <b>du</b> bij mannelijk, <b>de la</b> bij vrouwelijk.'],
    letop: ['<b>Du</b> is een samentrekking van <i>de + le</i>. Je schrijft nooit <i>de le</i>.', 'Na een ontkenning wordt het <b>de</b>: <i lang="fr">je ne mange pas <b>de</b> pain</i>. Dat komt in dit lab niet voor.'],
    voorbeelden: [
      { id: 'vb-du', zin: 'Je mange [du] pain.', tekst: '<i>Pain</i> is mannelijk. Dus <b>du</b>.' },
      { id: 'vb-de', zin: 'Tu veux [de] [la] soupe?', tekst: '<i>Soupe</i> is vrouwelijk. Dus <b>de la</b>.' },
      { id: 'vb-des', zin: 'Nous mangeons [des] frites.', tekst: '<i>Frites</i> is meervoud. Dus <b>des</b>. Vergelijk wat je bedoelt:<br><span lang="fr"><b>une</b> pomme</span> — één appel;<br><span lang="fr"><b>des</b> pommes</span> — appels, aantal niet genoemd;<br><span lang="fr"><b>du</b> pain</span> — een hoeveelheid brood.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het delend lidwoord.', vraag: 'Klik het delend lidwoord aan (<i>de la</i> zijn twee woorden).', hint: 'Zoek <b>du</b>, <b>de la</b> of <b>des</b> vóór iets wat je eet, drinkt of gebruikt.',
      zinnen: ['Je mange [du] pain.||m', 'Tu veux [de] [la] soupe?||v', 'Nous mangeons [des] frites.||mv', 'Il boit [du] lait.||m', 'Elle prend [de] [la] confiture.||v', 'Vous voulez [des] légumes?||mv', 'J\'achète [du] fromage.||m', 'On écoute [de] [la] musique.||v', 'Ils mangent [des] pâtes.||mv', 'Tu as [du] chocolat?||m', 'Je prends [de] [la] salade.||v', 'Elle achète [des] fruits.||mv', 'Nous buvons [du] thé.||m', 'Il y a [de] [la] glace.||v', 'Je voudrais [des] biscuits.||mv', 'Paul mange [du] poisson.||m', 'Marie met [de] [la] moutarde.||v', 'Les enfants veulent [des] bonbons.||mv', 'Vous prenez [du] sucre?||m', 'Il faut [de] [la] farine.||v'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>du</i>, <i>de la</i>, <i>de l\'</i> of <i>des</i>.', vraag: 'Welk delend lidwoord past? (m) = mannelijk, (v) = vrouwelijk, (mv) = meervoud.', opties: ['du', 'de la', 'de l\'', 'des'], hint: 'Meervoud: des. Klinker of stomme h: de l\'. Anders: du (m) of de la (v).',
      zinnen: ['Je mange ___ pain (m).|du|m', 'Elle mange ___ soupe (v).|de la|v', 'Tu bois ___ eau (v)?|de l\'|kl', 'Nous mangeons ___ frites (mv).|des|mv', 'Il prend ___ fromage (m).|du|m', 'Je voudrais ___ confiture (v).|de la|v', 'Vous avez ___ argent (m)?|de l\'|kl', 'Elle achète ___ légumes (mv).|des|mv', 'On boit ___ jus (m) d\'orange.|du|m', 'Il met ___ crème (v) dans son café.|de la|v', 'Je mets ___ huile (v) dans la salade.|de l\'|kl', 'Ils mangent ___ céréales (mv).|des|mv', 'Tu veux ___ riz (m)?|du|m', 'Nous écoutons ___ musique (v).|de la|v', 'Elle mange ___ omelette (v).|de l\'|kl', 'Je prends ___ pâtes (mv).|des|mv', 'Il y a ___ beurre (m) dans le frigo.|du|m', 'Maman achète ___ viande (v).|de la|v', 'Il y a ___ ananas (m) au dessert.|de l\'|kl', 'Vous voulez ___ fruits (mv)?|des|mv'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het delend lidwoord.', vraag: 'Typ <i>du</i>, <i>de la</i>, <i>de l\'</i> of <i>des</i>.', hint: 'Meervoud: des. Klinker of stomme h: de l\'. Anders: du (m) of de la (v).',
      zinnen: ['Je bois ___ lait (m).|du|m', 'Tu manges ___ salade (v)?|de la|v', 'Il boit ___ eau (v).|de l\'|kl', 'Nous achetons ___ fruits (mv).|des|mv', 'Elle prend ___ sucre (m).|du|m', 'On mange ___ glace (v).|de la|v', 'Il faut ___ huile (v).|de l\'|kl', 'Ils veulent ___ bonbons (mv).|des|mv', 'Je mange ___ poulet (m).|du|m', 'Vous prenez ___ limonade (v)?|de la|v', 'Tu as ___ argent (m)?|de l\'|kl', 'Elle fait ___ crêpes (mv).|des|mv', 'Nous buvons ___ café (m).|du|m', 'Il met ___ moutarde (v).|de la|v', 'Je prépare ___ omelette (v).|de l\'|kl', 'Les enfants mangent ___ biscuits (mv).|des|mv', 'Tu veux ___ chocolat (m)?|du|m', 'Il y a ___ farine (v) dans le placard.|de la|v', 'On achète ___ pâtes (mv).|des|mv', 'Elle boit ___ thé (m).|du|m'] }
  ]
};
