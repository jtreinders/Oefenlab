// Lab "Passé composé met être". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const P = { aller: 'allé', venir: 'venu', arriver: 'arrivé', partir: 'parti', entrer: 'entré', sortir: 'sorti', monter: 'monté', descendre: 'descendu', rester: 'resté', tomber: 'tombé', rentrer: 'rentré', retourner: 'retourné' };
const metOpties = z => { const b = P[z.match(/\(([a-zé]+)\)/)[1]]; return `${z}|${b},${b}e,${b}s,${b}es`; };
import HULP from './hulp/passe-compose-etre.js';

export default {
  hulp: HULP,
  titel: 'Passé composé met être',
  regels: {
    m: 'Het onderwerp is <b>mannelijk enkelvoud</b>: het voltooid deelwoord krijgt geen uitgang: <i lang="fr">il est allé</i>.',
    v: 'Het onderwerp is <b>vrouwelijk enkelvoud</b>: er komt een <b>-e</b> achter: <i lang="fr">elle est allée</i>.',
    mmv: 'Het onderwerp is <b>mannelijk meervoud</b>: er komt een <b>-s</b> achter: <i lang="fr">ils sont allés</i>.',
    vmv: 'Het onderwerp is <b>vrouwelijk meervoud</b>: er komt <b>-es</b> achter: <i lang="fr">elles sont allées</i>.'
  },
  uitleg: {
    wat: 'Een kleine groep werkwoorden maakt de passé composé met <b>être</b> in plaats van avoir. Het zijn vooral werkwoorden van <b>gaan en komen</b>. Het voltooid deelwoord <b>past zich aan het onderwerp aan</b>, net als een bijvoeglijk naamwoord.',
    tabel: [['aller', 'allé', 'venir', 'venu'], ['arriver', 'arrivé', 'partir', 'parti'], ['entrer', 'entré', 'sortir', 'sorti'], ['monter', 'monté', 'descendre', 'descendu'], ['rester', 'resté', 'tomber', 'tombé'], ['il est all<b>é</b>', 'elle est all<b>ée</b>', 'ils sont all<b>és</b>', 'elles sont all<b>ées</b>']],
    stappen: ['Hoort het werkwoord bij de être-groep (gaan, komen, vertrekken, blijven, vallen …)?', 'Kies de vorm van <i>être</i>: suis, es, est, sommes, êtes, sont.', 'Kijk naar het onderwerp: vrouwelijk + <b>e</b>, meervoud + <b>s</b>.'],
    letop: ['De extra -e en -s hoor je meestal niet. Je moet ze wel schrijven.', 'Een groep met jongens en meisjes samen is mannelijk meervoud: <i lang="fr">Paul et Marie sont arrivé<b>s</b></i>.', 'Bij avoir past het voltooid deelwoord zich niet aan het onderwerp aan: <i lang="fr">elle a mangé; elles ont mangé</i>. Staat het lijdend voorwerp vóór het werkwoord, dan kan het deelwoord wel een andere uitgang krijgen. Dat oefenen we hier niet.'],
    voorbeelden: [
      { id: 'vb-est', zin: 'Il [est] [allé] au cinéma.', tekst: '<i>Il</i> is mannelijk enkelvoud: <b>allé</b>.' },
      { id: 'vb-est-2', zin: 'Elle [est] [allée] au cinéma.', tekst: '<i>Elle</i> is vrouwelijk: met -e: <b>allée</b>.' },
      { id: 'vb-sont', zin: 'Elles [sont] [arrivées] hier.', tekst: '<i>Elles</i> is vrouwelijk meervoud: met -es: <b>arrivées</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de twee delen van het werkwoord.', vraag: 'Klik de vorm van <i>être</i> en het voltooid deelwoord aan.', hint: 'Zoek <b>est</b> of <b>sont</b>. Het voltooid deelwoord staat erachter.',
      zinnen: ['Il [est] [allé] au cinéma.||m', 'Elle [est] [allée] au cinéma.||v', 'Elles [sont] [arrivées] hier.||vmv', 'Ils [sont] [partis] à huit heures.||mmv', 'Paul [est] [resté] à la maison.||m', 'Marie [est] [venue] à la fête.||v', 'Les garçons [sont] [tombés] dans l\'eau.||mmv', 'Les filles [sont] [sorties] ce soir.||vmv', 'Mon père [est] [rentré] tard.||m', 'Ma sœur [est] [montée] dans le bus.||v', 'Mes frères [sont] [allés] au parc.||mmv', 'Mes amies [sont] [restées] ici.||vmv', 'Le train [est] [arrivé] à midi.||m', 'La lettre [est] [arrivée] hier.||v', 'Ils [sont] [venus] en vélo.||mmv', 'Elles [sont] [parties] en vacances.||vmv', 'Il [est] [descendu] du train.||m', 'Elle [est] [tombée] de son vélo.||v', 'Les voisins [sont] [retournés] à Paris.||mmv', 'Les élèves [sont] [entrés] en classe.||mmv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het voltooid deelwoord met de goede uitgang.', vraag: 'Welke vorm past bij het onderwerp?', hint: 'Vrouwelijk: + e. Meervoud: + s.',
      zinnen: ['Il est ___ (aller) à l\'école.|allé|m', 'Elle est ___ (aller) à l\'école.|allée|v', 'Ils sont ___ (aller) à l\'école.|allés|mmv', 'Elles sont ___ (aller) à l\'école.|allées|vmv', 'Paul est ___ (arriver) en retard.|arrivé|m', 'Marie est ___ (arriver) en retard.|arrivée|v', 'Les garçons sont ___ (arriver) en retard.|arrivés|mmv', 'Les filles sont ___ (arriver) en retard.|arrivées|vmv', 'Mon frère est ___ (partir) hier.|parti|m', 'Ma sœur est ___ (partir) hier.|partie|v', 'Mes frères sont ___ (partir) hier.|partis|mmv', 'Mes sœurs sont ___ (partir) hier.|parties|vmv', 'Il est ___ (rester) au lit.|resté|m', 'Elle est ___ (rester) au lit.|restée|v', 'Ils sont ___ (tomber) dans la neige.|tombés|mmv', 'Elles sont ___ (tomber) dans la neige.|tombées|vmv', 'Le chat est ___ (monter) sur le toit.|monté|m', 'La fille est ___ (venir) à pied.|venue|v', 'Les garçons sont ___ (sortir) ensemble.|sortis|mmv', 'Les filles sont ___ (entrer) dans le magasin.|entrées|vmv'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het voltooid deelwoord.', vraag: 'Typ het voltooid deelwoord van het werkwoord tussen haakjes, met de goede uitgang.', hint: 'Maak eerst het voltooid deelwoord. Vrouwelijk: + e. Meervoud: + s.',
      zinnen: ['Il est ___ (aller) au marché.|allé|m', 'Elle est ___ (aller) au marché.|allée|v', 'Ils sont ___ (venir) en train.|venus|mmv', 'Elles sont ___ (venir) en train.|venues|vmv', 'Paul est ___ (arriver) à midi.|arrivé|m', 'Marie est ___ (partir) à midi.|partie|v', 'Les garçons sont ___ (rester) à l\'école.|restés|mmv', 'Les filles sont ___ (rester) à l\'école.|restées|vmv', 'Mon oncle est ___ (rentrer) hier.|rentré|m', 'Ma tante est ___ (rentrer) hier.|rentrée|v', 'Mes cousins sont ___ (monter) dans le bus.|montés|mmv', 'Mes cousines sont ___ (monter) dans le bus.|montées|vmv', 'Le garçon est ___ (tomber) de sa chaise.|tombé|m', 'La fille est ___ (sortir) avec ses amis.|sortie|v', 'Ils sont ___ (entrer) dans la maison.|entrés|mmv', 'Elles sont ___ (descendre) à la plage.|descendues|vmv', 'Il est ___ (retourner) en France.|retourné|m', 'Elle est ___ (descendre) du bus.|descendue|v', 'Ils sont ___ (partir) en vacances.|partis|mmv', 'Elles sont ___ (arriver) hier soir.|arrivées|vmv'] }
  ]
};
