// Lab "Bezittelijk voornaamwoord". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// (m) = mannelijk, (v) = vrouwelijk, (mv) = meervoud. Tussen haakjes staat ook het Nederlandse woord.
const O = { mijn: 'mon,ma,mes', jouw: 'ton,ta,tes', zijn: 'son,sa,ses', haar: 'son,sa,ses', onze: 'notre,nos', jullie: 'votre,vos', hun: 'leur,leurs' };
const metOpties = z => `${z}|${O[z.match(/\((mijn|jouw|zijn|haar|onze|jullie|hun)\)/)[1]]}`;
import HULP from './hulp/bezittelijk.js';

export default {
  hulp: HULP,
  titel: 'Bezittelijk voornaamwoord: mon, ma, mes …',
  regels: {
    m: 'Het woord erachter is <b>mannelijk enkelvoud</b>: <b>mon, ton, son</b>.',
    v: 'Het woord erachter is <b>vrouwelijk enkelvoud</b>: <b>ma, ta, sa</b>.',
    kl: 'Het woord is vrouwelijk, maar begint met een <b>klinker of stomme h</b>. Dan gebruik je toch <b>mon, ton, son</b>: <i lang="fr">mon amie</i>.',
    mv: 'Het woord erachter staat in het <b>meervoud</b>: <b>mes, tes, ses, nos, vos, leurs</b>.',
    ev: 'Bij <i>onze</i>, <i>jullie</i> en <i>hun</i> is er in het enkelvoud geen verschil tussen mannelijk en vrouwelijk: <b>notre, votre, leur</b>.'
  },
  uitleg: {
    wat: 'Een bezittelijk voornaamwoord zegt <b>van wie</b> iets is. In het Frans kijk je niet naar de eigenaar, maar naar het <b>woord dat erachter staat</b>: is dat mannelijk, vrouwelijk of meervoud?',
    tabel: [['', 'mannelijk', 'vrouwelijk', 'meervoud'], ['mijn', '<b>mon</b> frère', '<b>ma</b> sœur', '<b>mes</b> amis'], ['jouw', '<b>ton</b> frère', '<b>ta</b> sœur', '<b>tes</b> amis'], ['zijn / haar', '<b>son</b> frère', '<b>sa</b> sœur', '<b>ses</b> amis'], ['onze', '<b>notre</b> frère', '<b>notre</b> sœur', '<b>nos</b> amis'], ['jullie / uw', '<b>votre</b> frère', '<b>votre</b> sœur', '<b>vos</b> amis'], ['hun', '<b>leur</b> frère', '<b>leur</b> sœur', '<b>leurs</b> amis']],
    stappen: ['Van wie is het: mijn, jouw, zijn of haar, onze, jullie, hun?', 'Kijk naar het woord erachter: mannelijk, vrouwelijk of meervoud?', 'Kies de vorm uit de tabel.'],
    letop: ['<b>Son</b> en <b>sa</b> betekenen allebei <i>zijn</i> én <i>haar</i>: <i lang="fr">son livre</i> = zijn boek of haar boek.', 'Voor een vrouwelijk woord met een klinker: <i lang="fr"><b>mon</b> amie, <b>ton</b> école</i>.', '<b>Leur</b> krijgt alleen in het meervoud een -s: <i lang="fr">leurs enfants</i>.'],
    voorbeelden: [
      { id: 'vb-mon', zin: 'C\'est [mon] frère.', tekst: '<i>Frère</i> is mannelijk. Mijn broer: <b>mon</b> frère.' },
      { id: 'vb-ma', zin: 'C\'est [ma] sœur.', tekst: '<i>Sœur</i> is vrouwelijk. Mijn zus: <b>ma</b> sœur.' },
      { id: 'vb-mes', zin: 'Ce sont [mes] amis.', tekst: '<i>Amis</i> is meervoud. Mijn vrienden: <b>mes</b> amis.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het bezittelijk voornaamwoord.', vraag: 'Klik het bezittelijk voornaamwoord aan.', hint: 'Welk woord zegt van wie iets is? Het staat vóór een zelfstandig naamwoord.',
      zinnen: ['C\'est [mon] frère.||m', 'C\'est [ma] sœur.||v', 'Ce sont [mes] amis.||mv', 'Où est [ton] sac?||m', 'Voici [ta] chambre.||v', 'Tu as [tes] clés?||mv', 'Paul cherche [son] stylo.||m', 'Marie aime [sa] maison.||v', 'Il invite [ses] cousins.||mv', '[Notre] professeur est sympa.||ev', '[Nos] voisins sont gentils.||mv', '[Votre] chien est grand.||ev', 'Vous avez [vos] billets?||mv', '[Leur] voiture est rouge.||ev', '[Leurs] enfants jouent dehors.||mv', 'C\'est [mon] amie Julie.||kl', '[Ton] école est loin?||kl', 'Elle téléphone à [sa] mère.||v', 'Je range [mes] livres.||mv', 'Il promène [son] chien.||m'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm past? (m) = mannelijk, (v) = vrouwelijk, (mv) = meervoud.', hint: 'Kijk naar het woord achter het streepje, niet naar de eigenaar.',
      zinnen: ['C\'est ___ livre (m). (mijn)|mon|m', 'C\'est ___ voiture (v). (mijn)|ma|v', 'Ce sont ___ parents (mv). (mijn)|mes|mv', 'C\'est ___ vélo (m)? (jouw)|ton|m', 'C\'est ___ sœur (v)? (jouw)|ta|v', 'Ce sont ___ chaussures (mv)? (jouw)|tes|mv', 'Il aime ___ chien (m). (zijn)|son|m', 'Il aime ___ maison (v). (zijn)|sa|v', 'Il aime ___ amis (mv). (zijn)|ses|mv', 'Elle cherche ___ stylo (m). (haar)|son|m', 'Elle cherche ___ clé (v). (haar)|sa|v', 'Elle cherche ___ lunettes (mv). (haar)|ses|mv', 'C\'est ___ école (v). (mijn)|mon|kl', 'C\'est ___ amie (v)? (jouw)|ton|kl', 'Voici ___ maison (v). (onze)|notre|ev', 'Voici ___ enfants (mv). (onze)|nos|mv', 'C\'est ___ professeur (m)? (jullie)|votre|ev', 'Ce sont ___ sacs (mv)? (jullie)|vos|mv', 'C\'est ___ jardin (m). (hun)|leur|ev', 'Ce sont ___ chats (mv). (hun)|leurs|mv'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de goede vorm.', vraag: 'Typ het bezittelijk voornaamwoord. Het Nederlandse woord staat tussen haakjes.', hint: 'Kijk naar het woord achter het streepje: mannelijk, vrouwelijk of meervoud?',
      zinnen: ['Voici ___ père (m). (mijn)|mon|m', 'Voici ___ mère (v). (mijn)|ma|v', 'Voici ___ frères (mv). (mijn)|mes|mv', 'J\'aime ___ pull (m). (jouw)|ton|m', 'J\'aime ___ robe (v). (jouw)|ta|v', 'J\'aime ___ idées (mv). (jouw)|tes|mv', 'Paul lave ___ vélo (m). (zijn)|son|m', 'Paul range ___ chambre (v). (zijn)|sa|v', 'Paul fait ___ devoirs (mv). (zijn)|ses|mv', 'Marie lit ___ livre (m). (haar)|son|m', 'Marie ferme ___ porte (v). (haar)|sa|v', 'Marie invite ___ amies (mv). (haar)|ses|mv', 'C\'est ___ histoire (v). (mijn)|mon|kl', 'Où est ___ orange (v)? (jouw)|ton|kl', 'Nous aimons ___ école (v). (onze)|notre|ev', 'Nous rangeons ___ affaires (mv). (onze)|nos|mv', 'Vous avez ___ ticket (m)? (jullie)|votre|ev', 'Vous prenez ___ vélos (mv)? (jullie)|vos|mv', 'Ils vendent ___ maison (v). (hun)|leur|ev', 'Ils promènent ___ chiens (mv). (hun)|leurs|mv'] }
  ]
};
