// Lab "Meervoud". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/meervoud.js';

export default {
  hulp: HULP,
  titel: 'Meervoud',
  regels: {
    s: 'Het meervoud krijgt meestal een <b>-s</b>: <i lang="fr">un chat → des chats</i>. Die -s hoor je niet.',
    x: 'Woorden op <b>-eau</b> of <b>-eu</b> krijgen een <b>-x</b>: <i lang="fr">un gâteau → des gâteaux, un jeu → des jeux</i>.',
    aux: 'Woorden op <b>-al</b> krijgen <b>-aux</b>: <i lang="fr">un animal → des animaux</i>.',
    gelijk: 'Eindigt het woord al op <b>-s</b>, <b>-x</b> of <b>-z</b>? Dan verandert het niet: <i lang="fr">un bus → des bus</i>.'
  },
  uitleg: {
    wat: 'Het Franse meervoud maak je meestal met een <b>-s</b>, net als in het Engels. Die -s spreek je niet uit. Het einde van het woord bepaalt soms een andere uitgang.',
    tabel: [['un chat', 'des chat<b>s</b>'], ['un gâteau', 'des gâteau<b>x</b>'], ['un jeu', 'des jeu<b>x</b>'], ['un animal', 'des anim<b>aux</b>'], ['un bus', 'des <b>bus</b>']],
    stappen: ['Kijk naar het einde van het woord.', 'Eindigt het op -eau of -eu? Dan <b>-x</b>.', 'Eindigt het op -al? Dan <b>-aux</b>.', 'Eindigt het op -s, -x of -z? Dan verandert het niet. Anders: <b>-s</b>.'],
    letop: ['Je hoort het meervoud vooral aan het lidwoord: <i lang="fr">le chat – les chats</i>.', 'Ook het bijvoeglijk naamwoord krijgt een meervoud: <i lang="fr">les petits chats</i>.'],
    voorbeelden: [
      { id: 'vb-chats', zin: 'J\'ai deux [chats].', tekst: '<i>Chat</i> + s = <b>chats</b>.' },
      { id: 'vb-gateaux', zin: 'Il mange trois [gâteaux].', tekst: '<i>Gâteau</i> eindigt op -eau. Dus <b>gâteaux</b>.' },
      { id: 'vb-animaux', zin: 'Elle aime les [animaux].', tekst: '<i>Animal</i> eindigt op -al. Dus <b>animaux</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het woord in het meervoud.', vraag: 'Klik het zelfstandig naamwoord in het meervoud aan.', hint: 'Het staat achter <b>les</b>, <b>des</b> of een getal.',
      zinnen: ['J\'ai deux [chats].||s', 'Il mange trois [gâteaux].||x', 'Elle aime les [animaux].||aux', 'Nous prenons deux [bus].||gelijk', 'Les [livres] sont lourds.||s', 'Tu as des [jeux]?||x', 'Papa lit deux [journaux].||aux', 'J\'ai mal aux [bras].||gelijk', 'Les [filles] chantent.||s', 'Je vois des [oiseaux].||x', 'Il y a trois [chevaux].||aux', 'Les [prix] sont hauts.||gelijk', 'Elle a deux [frères].||s', 'Il porte des [chapeaux].||x', 'La ville a deux [hôpitaux].||aux', 'Je reste trois [mois].||gelijk', 'Vous avez des [stylos]?||s', 'Ils ont des [cadeaux].||x', 'Il a deux [fils].||gelijk', 'Nous visitons des [châteaux].||x'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede meervoud.', vraag: 'Welk meervoud is goed?', hint: 'Kijk naar het einde van het woord: -eau, -eu, -al, of -s/-x/-z?',
      zinnen: ['J\'ai deux ___.|chiens|s|chiens,chienx', 'Il achète trois ___.|gâteaux|x|gâteaus,gâteaux', 'Je vois des ___.|animaux|aux|animals,animaux', 'Il y a deux ___.|bus|gelijk|bus,buses', 'Elle a des ___.|amis|s|amis,amix', 'Les enfants ont des ___.|jeux|x|jeus,jeux', 'Il lit des ___.|journaux|aux|journals,journaux', 'Elle a deux ___.|fils|gelijk|fils,filss', 'Nous avons deux ___.|voitures|s|voitures,voiturex', 'Ils regardent les ___.|bateaux|x|bateaus,bateaux', 'Le fermier a dix ___.|chevaux|aux|chevals,chevaux', 'Je visite trois ___.|pays|gelijk|pays,payss', 'Tu manges des ___.|pommes|s|pommes,pommex', 'Elle a les ___ longs.|cheveux|x|cheveus,cheveux', 'La ville a deux ___.|hôpitaux|aux|hôpitals,hôpitaux', 'Les ___ sont bas.|prix|gelijk|prix,prixs', 'J\'ai des ___.|stylos|s|stylos,stylox', 'Il a deux ___.|manteaux|x|manteaus,manteaux', 'Les ___ sont longs.|canaux|aux|canals,canaux', 'Ils prennent trois ___.|repas|gelijk|repas,repass'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het meervoud.', vraag: 'Typ het meervoud van het woord tussen haakjes.', hint: 'Meestal -s. Let op: -eau en -eu → x, -al → aux, -s/-x/-z blijft gelijk.',
      zinnen: ['J\'ai deux ___ (chat).|chats|s', 'Il mange deux ___ (gâteau).|gâteaux|x', 'Elle adore les ___ (animal).|animaux|aux', 'Nous prenons deux ___ (bus).|bus|gelijk', 'Tu as trois ___ (livre).|livres|s', 'Ils aiment les ___ (jeu).|jeux|x', 'Papa achète deux ___ (journal).|journaux|aux', 'J\'ai deux ___ (bras).|bras|gelijk', 'Il y a quatre ___ (table).|tables|s', 'Je vois deux ___ (bateau).|bateaux|x', 'Elle a deux ___ (cheval).|chevaux|aux', 'Les ___ (prix) sont hauts.|prix|gelijk', 'Elle a deux ___ (sœur).|sœurs|s', 'Nous avons des ___ (cadeau).|cadeaux|x', 'Il y a deux ___ (hôpital).|hôpitaux|aux', 'Il reste deux ___ (mois).|mois|gelijk', 'J\'achète des ___ (pomme).|pommes|s', 'Il y a des ___ (oiseau) dans le jardin.|oiseaux|x', 'Les ___ (nez) sont rouges.|nez|gelijk', 'Vous visitez deux ___ (château).|châteaux|x'] }
  ]
};
