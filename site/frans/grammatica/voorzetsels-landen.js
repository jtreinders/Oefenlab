// Lab "Voorzetsels bij landen en steden". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/voorzetsels-landen.js';

export default {
  hulp: HULP,
  titel: 'Voorzetsels bij landen en steden',
  regels: {
    stad: 'Bij een <b>stad</b> gebruik je <b>à</b>: <i lang="fr">à Paris</i>.',
    v: 'Bij een <b>vrouwelijk land</b> gebruik je <b>en</b>: <i lang="fr">la France → en France</i>.',
    kl: 'Bij een land in het <b>enkelvoud</b> dat met een <b>klinker</b> begint gebruik je <b>en</b>, ook als het mannelijk is: <i lang="fr">l\'Iran → en Iran</i>.',
    m: 'Bij een <b>mannelijk land</b> gebruik je <b>au</b>: <i lang="fr">le Maroc → au Maroc</i>.',
    mv: 'Bij een land in het <b>meervoud</b> gebruik je <b>aux</b>: <i lang="fr">les Pays-Bas → aux Pays-Bas</i>.'
  },
  uitleg: {
    wat: '<i>In</i> en <i>naar</i> zijn bij plaatsnamen in het Frans hetzelfde woord. Welk woord, hangt af van de plaats: een stad, een vrouwelijk land, een mannelijk land of een meervoud.',
    tabel: [['stad', '<b>à</b> Paris'], ['vrouwelijk land', '<b>en</b> France'], ['land met klinker', '<b>en</b> Iran'], ['mannelijk land', '<b>au</b> Maroc'], ['meervoud', '<b>aux</b> Pays-Bas']],
    stappen: ['Is het een <b>stad</b>? Dan <b>à</b>.', 'Is het een land in het <b>meervoud</b>? Dan <b>aux</b>.', 'Eindigt het land op een <b>-e</b>? Dan is het meestal vrouwelijk: <b>en</b>. Anders is het meestal mannelijk: <b>au</b>.'],
    letop: ['Er zijn uitzonderingen. Bijvoorbeeld <i lang="fr">le Mexique</i> en <i lang="fr">le Cambodge</i> eindigen op -e, maar zijn mannelijk: <i lang="fr">au Mexique</i>.', 'Begint een mannelijk land met een klinker, dan gebruik je <b>en</b>: <i lang="fr">en Iran, en Irak</i>.', 'Ook werelddelen krijgen <b>en</b>: <i lang="fr">en Afrique, en Europe</i>.', 'Een paar steden hebben een lidwoord in hun naam: <i lang="fr">Le Havre → au Havre, La Haye</i> (Den Haag) <i lang="fr">→ à La Haye</i>.', 'Een paar eilanden hebben geen lidwoord en krijgen <b>à</b>: <i lang="fr">à Cuba, à Malte</i>.'],
    voorbeelden: [
      { id: 'vb-a', zin: 'J\'habite [à] Lyon.', tekst: 'Lyon is een stad: <b>à</b>.' },
      { id: 'vb-en', zin: 'Nous allons [en] Italie.', tekst: '<i>L\'Italie</i> is vrouwelijk: <b>en</b>.' },
      { id: 'vb-aux', zin: 'Elle travaille [aux] Pays-Bas.', tekst: '<i>Les Pays-Bas</i> is meervoud: <b>aux</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de plaats met het voorzetsel.', vraag: 'Klik het voorzetsel en de plaatsnaam aan.', hint: 'Zoek <b>à, en, au</b> of <b>aux</b> vóór een naam met een hoofdletter.',
      zinnen: ['Ma tante habite [à] [Marseille] avec son mari.||stad', 'Nous passons nos vacances [en] [Espagne] cette année.||v', 'Il travaille [au] [Portugal] depuis un an.||m', 'Mes cousins vivent [aux] [États-Unis] avec leurs parents.||mv', 'Le train arrive [à] [Bordeaux] à midi.||stad', 'On mange bien [en] [Italie], surtout le soir.||v', 'Il fait froid [au] [Canada] en hiver.||m', 'Beaucoup de touristes viennent [aux] [Pays-Bas] en avril.||mv', 'J\'étudie [à] [Bruxelles] au mois de mars.||stad', 'On parle aussi français [en] [Belgique].||v', 'Mon père va [au] [Maroc] en avion.||m', 'Elle est née [en] [Iran] en été.||kl', 'Le match est [à] [Lille] à huit heures.||stad', 'Vous allez [en] [Allemagne] en train?||v', 'Ils restent [au] [Japon] au printemps.||m', 'Nous arrivons [à] [Genève] en train.||stad', 'On trouve de bonnes montres [en] [Suisse].||v', 'Au printemps, ils vont [au] [Sénégal].||m', 'En été, il fait chaud [en] [Grèce].||v', 'À midi, nous sommes [à] [Nice].||stad'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies à, en, au of aux.', vraag: 'Welk voorzetsel hoort bij deze plaats?', opties: ['à', 'en', 'au', 'aux'], hint: 'Stad: à. Land op -e: meestal en. Ander land: meestal au. Meervoud: aux.',
      zinnen: ['J\'habite ___ Amsterdam.|à|stad', 'Nous allons ___ France.|en|v', 'Il travaille ___ Canada.|au|m', 'Elle habite ___ Pays-Bas.|aux|mv', 'Tu vas ___ Toulouse?|à|stad', 'Ils voyagent ___ Chine.|en|v', 'Mon ami habite ___ Brésil.|au|m', 'Nous allons ___ États-Unis.|aux|mv', 'Le concert est ___ Strasbourg.|à|stad', 'Vous skiez ___ Autriche?|en|v', 'Elle étudie ___ Danemark.|au|m', 'Il fait chaud ___ Mexique.|au|m', 'On boit du thé ___ Angleterre.|en|v', 'Mon oncle vit ___ Irak.|en|kl', 'Je reste ___ Londres.|à|stad', 'Ils habitent ___ Suède.|en|v', 'Tu travailles ___ Pérou?|au|m', 'Il pleut souvent ___ Irlande.|en|v', 'Elle va ___ Rome.|à|stad', 'Nous passons Noël ___ Philippines.|aux|mv'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het voorzetsel.', vraag: 'Typ het goede voorzetsel. Bij een land staat het lidwoord erbij.', hint: 'La: en. Le: au. L\' : en. Les: aux. Stad: à.',
      zinnen: ['Je vais ___ Belgique. (la Belgique)|en|v', 'Tu habites ___ Maroc? (le Maroc)|au|m', 'Il est ___ Nantes.|à|stad', 'Nous restons ___ Pays-Bas. (les Pays-Bas)|aux|mv', 'Elle travaille ___ Espagne. (l\'Espagne)|en|v', 'Vous allez ___ Japon? (le Japon)|au|m', 'Ils dorment ___ Dijon.|à|stad', 'Ma sœur étudie ___ États-Unis. (les États-Unis)|aux|mv', 'On mange du fromage ___ Suisse. (la Suisse)|en|v', 'Mes parents sont ___ Portugal. (le Portugal)|au|m', 'Le musée est ___ Berlin.|à|stad', 'Il y a des volcans ___ Italie. (l\'Italie)|en|v', 'Je travaille ___ Sénégal. (le Sénégal)|au|m', 'Elle est née ___ Iran. (l\'Iran)|en|kl', 'Nous arrivons ___ Montréal.|à|stad', 'Tu vas ___ Allemagne? (l\'Allemagne)|en|v', 'Ils vivent ___ Chili. (le Chili)|au|m', 'Il fait chaud ___ Philippines. (les Philippines)|aux|mv', 'Il fait beau ___ Grèce. (la Grèce)|en|v', 'Le train va ___ Paris.|à|stad'] }
  ]
};
