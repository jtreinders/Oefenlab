// Lab "Vragen stellen". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/vragen.js';

export default {
  hulp: HULP,
  titel: 'Vragen stellen: est-ce que',
  regels: {
    estce: 'Zet <b>Est-ce que</b> vóór een gewone zin. Dan is het een vraag. De volgorde van de zin verandert niet.',
    woord: 'Eerst het <b>vraagwoord</b>, dan <b>est-ce que</b>, dan de gewone zin.',
    ou: '<b>Où</b> betekent <b>waar</b>.', quand: '<b>Quand</b> betekent <b>wanneer</b>.', comment: '<b>Comment</b> betekent <b>hoe</b>.',
    pourquoi: '<b>Pourquoi</b> betekent <b>waarom</b>.', qui: '<b>Qui</b> betekent <b>wie</b>.', combien: '<b>Combien</b> betekent <b>hoeveel</b>.'
  },
  uitleg: {
    wat: 'De makkelijkste manier om in het Frans een vraag te maken is met <b>est-ce que</b>. Je zet het vóór een gewone zin. Wil je meer weten, dan zet je er een <b>vraagwoord</b> voor.',
    tabel: [['Tu aimes le chocolat.', '<b>Est-ce que</b> tu aimes le chocolat?'], ['où', 'waar'], ['quand', 'wanneer'], ['comment', 'hoe'], ['pourquoi', 'waarom'], ['qui', 'wie'], ['combien', 'hoeveel']],
    stappen: ['Maak eerst de gewone zin: onderwerp – werkwoord – rest.', 'Zet <b>Est-ce que</b> ervoor.', 'Wil je vragen waar, wanneer, hoe of waarom? Zet het vraagwoord helemaal vooraan.'],
    letop: ['Voor een klinker wordt <i>que</i>: <b>qu\'</b>: <i lang="fr">Est-ce qu\'il vient?</i>', '<b>Où</b> (waar) heeft een accent. <i>Ou</i> zonder accent betekent <i>of</i>.', 'Na <i>est-ce que</i> blijft de volgorde gewoon: eerst het onderwerp, dan het werkwoord.'],
    voorbeelden: [
      { id: 'vb-zin', zin: 'Est-ce que tu aimes le chocolat?', tekst: '<b>Est-ce que</b> + de gewone zin <i>tu aimes le chocolat</i>.' },
      { id: 'vb-ou', zin: '[Où] est-ce que tu habites?', tekst: 'Vraagwoord <b>où</b> (waar) + est-ce que + <i>tu habites</i>.' },
      { id: 'vb-quand', zin: '[Quand] est-ce que vous partez?', tekst: 'Vraagwoord <b>quand</b> (wanneer) + est-ce que + <i>vous partez</i>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het vraagwoord.', vraag: 'Klik het vraagwoord aan.', hint: 'Het vraagwoord staat helemaal vooraan, vóór <b>est-ce que</b>.',
      zinnen: ['[Où] est-ce que tu habites?||ou', '[Quand] est-ce que vous partez?||quand', '[Comment] est-ce que tu vas à l\'école?||comment', '[Pourquoi] est-ce que tu ris?||pourquoi', '[Qui] est-ce que tu invites?||qui', '[Combien] est-ce que ça coûte?||combien', '[Où] est-ce que vous travaillez?||ou', '[Quand] est-ce que le film commence?||quand', '[Comment] est-ce que tu prépares la soupe?||comment', '[Pourquoi] est-ce que vous partez?||pourquoi', '[Qui] est-ce que vous cherchez?||qui', '[Combien] est-ce que tu paies?||combien', '[Où] est-ce que nous mangeons?||ou', '[Quand] est-ce que tu arrives?||quand', '[Comment] est-ce que vous faites ça?||comment', '[Pourquoi] est-ce que Paul pleure?||pourquoi', '[Où] est-ce que les enfants jouent?||ou', '[Quand] est-ce que nous partons?||quand', '[Comment] est-ce que tu trouves ce livre?||comment', '[Pourquoi] est-ce que tu es triste?||pourquoi'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede vraagwoord.', vraag: 'Welk vraagwoord past? Het Nederlandse woord staat tussen haakjes.', hint: 'Waar = où, wanneer = quand, hoe = comment, waarom = pourquoi, wie = qui, hoeveel = combien.',
      zinnen: ['___ est-ce que tu habites? (waar)|Où|ou|Où,Quand,Comment', '___ est-ce que tu pars? (wanneer)|Quand|quand|Où,Quand,Qui', '___ est-ce que tu vas au collège? (hoe)|Comment|comment|Comment,Pourquoi,Combien', '___ est-ce que tu pleures? (waarom)|Pourquoi|pourquoi|Où,Pourquoi,Qui', '___ est-ce que tu attends? (wie)|Qui|qui|Qui,Quand,Comment', '___ est-ce que ça coûte? (hoeveel)|Combien|combien|Combien,Comment,Où', '___ est-ce que vous allez? (waar)|Où|ou|Où,Qui,Pourquoi', '___ est-ce que le train arrive? (wanneer)|Quand|quand|Quand,Combien,Comment', '___ est-ce que vous dites ça en français? (hoe)|Comment|comment|Où,Comment,Qui', '___ est-ce que vous riez? (waarom)|Pourquoi|pourquoi|Pourquoi,Quand,Combien', '___ est-ce que tu aimes? (wie)|Qui|qui|Où,Qui,Quand', '___ est-ce que tu gagnes? (hoeveel)|Combien|combien|Combien,Pourquoi,Qui', '___ est-ce que nous dormons? (waar)|Où|ou|Où,Comment,Combien', '___ est-ce que tu manges? (wanneer)|Quand|quand|Quand,Qui,Où', '___ est-ce que tu fais ce gâteau? (hoe)|Comment|comment|Comment,Quand,Qui', '___ est-ce que tu ne viens pas? (waarom)|Pourquoi|pourquoi|Pourquoi,Où,Combien', '___ est-ce que Marie cherche? (wie)|Qui|qui|Qui,Comment,Combien', '___ est-ce que tu veux? (hoeveel)|Combien|combien|Combien,Où,Quand', '___ est-ce que tu mets les clés? (waar)|Où|ou|Où,Quand,Pourquoi', '___ est-ce que vous rentrez? (wanneer)|Quand|quand|Quand,Comment,Qui'] },
    { id: 'orden', vorm: 'orden', naam: 'Zelf een vraag maken', kort: 'Zet de woorden in de goede volgorde.', vraag: 'Maak een vraag. Zet de woorden in de goede volgorde.', hint: 'Begin met het woord met de hoofdletter. Na est-ce que: eerst het onderwerp, dan het werkwoord.',
      zinnen: ['Est-ce~que tu aimes le~chocolat?||estce', 'Est-ce~que vous parlez français?||estce', 'Où est-ce~que tu habites?||woord', 'Quand est-ce~que vous partez?||woord', 'Est-ce~que Paul joue au~foot?||estce', 'Comment est-ce~que tu vas à~l\'école?||woord', 'Est-ce~que tu as un~chien?||estce', 'Pourquoi est-ce~que tu ris?||woord', 'Est-ce~que nous avons un~test demain?||estce', 'Où est-ce~que vous travaillez?||woord', 'Est-ce~que les~enfants dorment déjà?||estce', 'Quand est-ce~que le~film commence?||woord', 'Est-ce~que tu viens avec~nous?||estce', 'Combien est-ce~que ça coûte?||woord', 'Est-ce~que vous habitez à~Paris?||estce', 'Qui est-ce~que tu invites?||woord', 'Est-ce~que ta~sœur aime le~sport?||estce', 'Pourquoi est-ce~que vous partez?||woord', 'Est-ce~que tu regardes la~télé?||estce', 'Où est-ce~que nous mangeons ce~soir?||woord'] }
  ]
};
