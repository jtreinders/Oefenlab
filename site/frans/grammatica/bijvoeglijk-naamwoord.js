// Lab "Bijvoeglijk naamwoord". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const P = b => `${b},${b}e,${b}s,${b}es`;
const metOpties = z => `${z}|${P(z.match(/\(([^)]+)\)[.?!]?\|/)[1])}`;
import HULP from './hulp/bijvoeglijk-naamwoord.js';

export default {
  hulp: HULP,
  titel: 'Bijvoeglijk naamwoord',
  regels: {
    m: '<b>Mannelijk enkelvoud</b>: het bijvoeglijk naamwoord krijgt geen uitgang.',
    v: '<b>Vrouwelijk enkelvoud</b>: er komt een <b>-e</b> achter.',
    mmv: '<b>Mannelijk meervoud</b>: er komt een <b>-s</b> achter.',
    vmv: '<b>Vrouwelijk meervoud</b>: er komt <b>-es</b> achter.',
    gelijk: 'Dit woord eindigt al op een <b>-e</b>. Mannelijk en vrouwelijk zijn dan gelijk.'
  },
  uitleg: {
    wat: 'Een bijvoeglijk naamwoord zegt iets over een persoon of ding. In het Frans <b>past het zich aan</b>: aan mannelijk of vrouwelijk, en aan enkelvoud of meervoud.',
    tabel: [['mannelijk', 'Il est <b>petit</b>.', 'Ils sont petit<b>s</b>.'], ['vrouwelijk', 'Elle est petit<b>e</b>.', 'Elles sont petit<b>es</b>.'], ['eindigt op -e', 'Il est <b>jeune</b>.', 'Elle est <b>jeune</b>.']],
    stappen: ['Over wie of wat zegt het woord iets?', 'Is dat mannelijk of vrouwelijk?', 'Is het enkelvoud of meervoud?', 'Zet de goede uitgang erachter: niets, -e, -s of -es.'],
    letop: ['Eindigt het woord al op -e (rouge, jeune)? Dan komt er geen extra e bij.', 'De -e maakt de laatste medeklinker hoorbaar: <i lang="fr">petit</i> ("peti") – <i lang="fr">petite</i> ("petiet").', 'De meeste bijvoeglijke naamwoorden staan in het Frans <b>achter</b> het zelfstandig naamwoord: <i lang="fr">un livre intéressant</i>.'],
    voorbeelden: [
      { id: 'vb-petit', zin: 'Il est [petit].', tekst: '<i>Il</i> is mannelijk enkelvoud. Geen uitgang: <b>petit</b>.' },
      { id: 'vb-petite', zin: 'Elle est [petite].', tekst: '<i>Elle</i> is vrouwelijk enkelvoud. Met -e: <b>petite</b>.' },
      { id: 'vb-contentes', zin: 'Elles sont [contentes].', tekst: '<i>Elles</i> is vrouwelijk meervoud. Met -es: <b>contentes</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het bijvoeglijk naamwoord.', vraag: 'Klik het bijvoeglijk naamwoord aan.', hint: 'Welk woord zegt hoe iemand of iets is?',
      zinnen: ['Il est [petit].||m', 'Elle est [petite].||v', 'Elles sont [contentes].||vmv', 'Ils sont [grands].||mmv', 'Le livre est [intéressant].||m', 'La maison est [grande].||v', 'Les garçons sont [fatigués].||mmv', 'Les filles sont [intelligentes].||vmv', 'Mon frère est [jeune].||gelijk', 'Ma sœur est [jeune].||gelijk', 'Le chat est [noir].||m', 'La porte est [ouverte].||v', 'Les magasins sont [fermés].||mmv', 'Les chaussures sont [vertes].||vmv', 'Le sac est [rouge].||gelijk', 'La voiture est [rouge].||gelijk', 'Paul est [content].||m', 'Marie est [fatiguée].||v', 'Les exercices sont [courts].||mmv', 'Les tables sont [rondes].||vmv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de vorm met de goede uitgang.', vraag: 'Welke vorm past?', hint: 'Mannelijk of vrouwelijk? Enkelvoud of meervoud?',
      zinnen: ['Il est ___ (grand).|grand|m', 'Elle est ___ (grand).|grande|v', 'Ils sont ___ (grand).|grands|mmv', 'Elles sont ___ (grand).|grandes|vmv', 'Le garçon est ___ (content).|content|m', 'La fille est ___ (content).|contente|v', 'Les garçons sont ___ (content).|contents|mmv', 'Les filles sont ___ (content).|contentes|vmv', 'Mon père est ___ (fatigué).|fatigué|m', 'Ma mère est ___ (fatigué).|fatiguée|v', 'Mes frères sont ___ (fatigué).|fatigués|mmv', 'Mes sœurs sont ___ (fatigué).|fatiguées|vmv', 'Le pull est ___ (vert).|vert|m', 'La jupe est ___ (vert).|verte|v', 'Les pulls sont ___ (vert).|verts|mmv', 'Les jupes sont ___ (vert).|vertes|vmv', 'Le film est ___ (amusant).|amusant|m', 'La chanson est ___ (amusant).|amusante|v', 'Les films sont ___ (amusant).|amusants|mmv', 'Les chansons sont ___ (amusant).|amusantes|vmv'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ de goede vorm van het woord tussen haakjes.', hint: 'Vrouwelijk: + e. Meervoud: + s. Eindigt het al op -e? Dan geen extra e.',
      zinnen: ['Il est ___ (petit).|petit|m', 'Elle est ___ (petit).|petite|v', 'Ils sont ___ (petit).|petits|mmv', 'Elles sont ___ (petit).|petites|vmv', 'Le chien est ___ (noir).|noir|m', 'La table est ___ (noir).|noire|v', 'Les chats sont ___ (noir).|noirs|mmv', 'Les chaises sont ___ (noir).|noires|vmv', 'Paul est ___ (intelligent).|intelligent|m', 'Marie est ___ (intelligent).|intelligente|v', 'Il est ___ (jeune).|jeune|gelijk', 'Elle est ___ (jeune).|jeune|gelijk', 'Le vélo est ___ (rouge).|rouge|gelijk', 'La robe est ___ (rouge).|rouge|gelijk', 'Les garçons sont ___ (fort).|forts|mmv', 'Les filles sont ___ (fort).|fortes|vmv', 'Le café est ___ (chaud).|chaud|m', 'La soupe est ___ (chaud).|chaude|v', 'Mon frère est ___ (malade).|malade|gelijk', 'Ma sœur est ___ (triste).|triste|gelijk'] }
  ]
};
