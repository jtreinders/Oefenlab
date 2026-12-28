// Lab "Woordvolgorde". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/woordvolgorde.js';

export default {
  hulp: HULP,
  titel: 'Woordvolgorde',
  regels: {
    basis: '<b>Onderwerp + hele gezegde + rest</b>. Alle werkwoorden staan bij elkaar: <i lang="fr">je veux acheter un vélo</i>.',
    aan: 'Meestal eerst het <b>lijdend voorwerp</b>, dan <b>à + persoon</b>: <i lang="fr">je donne un livre à Paul</i>.',
    ontk: '<b>Ne</b> en <b>pas</b> (of plus, jamais) staan om de <b>persoonsvorm</b> heen.',
    bijw: 'Een kort <b>bijwoord</b> staat direct <b>achter de persoonsvorm</b>: <i lang="fr">il mange souvent ici</i>.',
    bn_na: 'De meeste <b>bijvoeglijke naamwoorden</b> staan <b>achter</b> het zelfstandig naamwoord: <i lang="fr">une robe rouge</i>.',
    bn_voor: 'Korte, veelgebruikte bijvoeglijke naamwoorden staan <b>ervoor</b>: <i lang="fr">petit, grand, beau, bon, jeune, vieux, nouveau</i>.',
    vnw: 'Een <b>voornaamwoord</b> (le, la, les, lui, leur, y) staat <b>vóór</b> de persoonsvorm, of vóór het hele werkwoord.'
  },
  uitleg: {
    wat: 'Een Franse zin heeft een <b>vaste volgorde</b>. Het onderwerp staat vóór het werkwoord en de werkwoorden blijven bij elkaar. In het Nederlands schuift er veel meer.',
    tabel: [['onderwerp', 'Marie'], ['hele gezegde', 'veut donner'], ['lijdend voorwerp', 'un livre'], ['à + persoon', 'à son frère'], ['plaats of tijd', 'demain']],
    stappen: ['Begin met het <b>onderwerp</b>.', 'Zet daar <b>alle werkwoorden</b> achter. Een ontkenning gaat om de persoonsvorm heen.', 'Dan de <b>rest</b>: meestal eerst het lijdend voorwerp, dan <i>à + persoon</i>, dan plaats en tijd.'],
    letop: ['Tijd en plaats mogen ook vooraan: <i lang="fr">demain, Marie va à Lyon</i>. Het onderwerp blijft dan toch <b>vóór</b> het werkwoord. Dat is anders dan in het Nederlands.', '<i>Ik heb een boek gelezen</i> → <i lang="fr">j\'ai lu un livre</i>: de werkwoorden staan samen.', 'In de passé composé staat <i lang="fr">pas</i> achter het hulpwerkwoord: <i lang="fr">je n\'ai <b>pas</b> mangé</i>.', 'Ook getallen als <i lang="fr">premier</i> staan vóór het zelfstandig naamwoord.'],
    voorbeelden: [
      { id: 'vb-veut', zin: 'Paul [veut] [acheter] un vélo.', tekst: 'De twee werkwoorden staan bij elkaar.' },
      { id: 'vb-n-a', zin: 'Elle [n\'a] [pas] [mangé] la soupe.', tekst: '<b>Ne … pas</b> staat om de persoonsvorm <i>a</i> heen.' },
      { id: 'vb-petit', zin: 'J\'ai un [petit] chat [noir].', tekst: '<i>Petit</i> staat ervoor, <i>noir</i> erachter.' }
    ]
  },
  stappen: [
    { id: 'basis', vorm: 'orden', naam: 'De gewone zin', kort: 'Onderwerp, werkwoorden, rest.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Begin met het onderwerp. Zet de werkwoorden bij elkaar.',
      zinnen: ['Paul veut acheter un~vélo.||basis', 'Marie va regarder le~match.||basis', 'Nous devons finir cet~exercice.||basis', 'Mes parents ont vendu la~maison.||basis', 'Tu peux ouvrir la~fenêtre.||basis', 'Elle a perdu ses~clés.||basis', 'Les élèves doivent apprendre ces~mots.||basis', 'Vous avez visité le~musée.||basis', 'Je vais prendre le~train.||basis', 'Il sait réparer les~vélos.||basis', 'Luc donne un~cadeau à~Marie.|Luc donne à~Marie un~cadeau|aan', 'Je montre ma~chambre à~mes~amis.|Je montre à~mes~amis ma~chambre|aan', 'Elle raconte une~histoire aux~enfants.|Elle raconte aux~enfants une~histoire|aan', 'Nous écrivons une~lettre au~directeur.|Nous écrivons au~directeur une~lettre|aan', 'Tu prêtes ton~livre à~Paul.|Tu prêtes à~Paul ton~livre|aan', 'Mon oncle offre des~fleurs à~ma~tante.|Mon oncle offre à~ma~tante des~fleurs|aan', 'Le serveur apporte l\'addition au~client.|Le serveur apporte au~client l\'addition|aan', 'Elle veut offrir un~livre à~son~père.|Elle veut offrir à~son~père un~livre|aan', 'J\'ai donné mon~vélo à~ma~sœur.|J\'ai donné à~ma~sœur mon~vélo|aan', 'Vous avez posé une~question au~professeur.|Vous avez posé au~professeur une~question|aan'] },
    { id: 'ontk', vorm: 'orden', naam: 'Ontkenning en bijwoord', kort: 'Waar staan pas, plus, jamais en souvent?', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Zoek eerst de persoonsvorm. <i>Ne</i> staat ervoor; <i>pas</i> of het bijwoord erachter.',
      zinnen: ['Je ne mange pas de~viande.||ontk', 'Il ne travaille plus ici.||ontk', 'Nous ne regardons jamais la~télé.||ontk', 'Elle ne part pas demain.||ontk', 'Tu ne cries jamais ici.||ontk', 'Ils ne jouent plus ensemble.||ontk', 'Je n\'ai pas mangé la~soupe.||ontk', 'Marie n\'a jamais vu la~mer.||ontk', 'Vous n\'avez pas fermé la~porte.||ontk', 'Paul n\'est pas allé au~cinéma.||ontk', 'Elle joue souvent au~tennis.|Elle joue au~tennis souvent|bijw', 'Je bois toujours du~thé.||bijw', 'Il a bien dormi.||bijw', 'Nous avons déjà mangé.||bijw', 'Tu as mal compris la~question.||bijw', 'Mon frère arrive toujours en~retard.||bijw', 'Vous avez presque fini.||bijw', 'Ils parlent bien français.||bijw', 'J\'ai presque terminé mon~livre.||bijw', 'Elle est vraiment très~gentille.||bijw'] },
    { id: 'mix', vorm: 'orden', naam: 'Kleine woorden', kort: 'Bijvoeglijke naamwoorden en voornaamwoorden.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Kleur en nationaliteit staan achter het zelfstandig naamwoord. <i>Petit, grand, beau</i> ervoor. Een voornaamwoord staat vóór het werkwoord.',
      zinnen: ['Elle porte une robe rouge.||bn_na', 'J\'ai une voiture française.||bn_na', 'Nous regardons un film intéressant.||bn_na', 'Tu bois un café chaud.||bn_na', 'Il a les yeux bleus.||bn_na', 'C\'est une question difficile.||bn_na', 'Ils habitent dans~une petite maison.||bn_voor', 'J\'ai un grand frère.||bn_voor', 'C\'est une belle journée.||bn_voor', 'Elle a une petite sœur.||bn_voor', 'Nous mangeons un bon gâteau.||bn_voor', 'C\'est un vieil ami.||bn_voor', 'Je le vois demain.||vnw', 'Nous les invitons samedi.||vnw', 'Elle lui téléphone souvent.||vnw', 'Tu dois la lire.||vnw', 'Je vais leur écrire.||vnw', 'Ils veulent y aller.||vnw', 'Il ne le connaît pas.||vnw', 'Vous ne lui parlez jamais.||vnw'] }
  ]
};
