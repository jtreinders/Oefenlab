// Lab "Het woordje y". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/y.js';

export default {
  hulp: HULP,
  titel: 'Het woordje y',
  regels: {
    plaats: '<b>Y</b> vervangt een <b>plaats</b> met <i lang="fr">à, en, dans, chez</i> of <i lang="fr">sur</i>. Het betekent: er, daar, daarheen.',
    ding: '<b>Y</b> vervangt <b>à + een ding</b>: <i lang="fr">je pense à l\'examen → j\'y pense</i> = ik denk eraan.',
    persoon: 'Hier gaat het om een <b>persoon</b>, geen plaats of ding. Dan gebruik je geen y, maar meestal <b>lui</b> of <b>leur</b> (met à) of <b>le, la, les</b> (zonder à).',
    zonder: 'Dit is een ding of plaats <b>zonder voorzetsel</b>. Dan gebruik je <b>le, la</b> of <b>les</b>.',
    inf: 'Staat er een <b>heel werkwoord</b> bij, dan komt y <b>daarvoor</b>: <i lang="fr">je vais y aller</i>.',
    ontk: 'Bij de ontkenning staan <b>n\'y</b> en het werkwoord bij elkaar: <i lang="fr">je n\'y vais pas</i>.',
    gewoon: '<b>Y</b> staat <b>vóór de persoonsvorm</b>: <i lang="fr">nous y allons</i>.'
  },
  uitleg: {
    wat: 'Met <b>y</b> hoef je een plaats niet te herhalen: <i lang="fr">Tu vas à Paris? Oui, j\'<b>y</b> vais.</i> Ga je naar Parijs? Ja, ik ga erheen.',
    tabel: [['à Paris', 'j\'<b>y</b> vais'], ['en France', 'j\'<b>y</b> habite'], ['dans le sac', 'il <b>y</b> est'], ['chez Paul', 'nous <b>y</b> mangeons'], ['à l\'examen', 'je pense à … → j\'<b>y</b> pense']],
    stappen: ['Zoek het deel met een voorzetsel: <b>à, en, dans, chez, sur</b>.', 'Is het een plaats of een ding? Vervang het door <b>y</b>.', 'Zet y <b>vóór de persoonsvorm</b>, of vóór het hele werkwoord als dat er is.'],
    letop: ['<i lang="fr">Je</i> wordt <b>j\'</b> en <i lang="fr">ne</i> wordt <b>n\'</b>: <i lang="fr">j\'y vais, je n\'y vais pas</i>.', 'Voor een persoon met à gebruik je <b>lui</b> of <b>leur</b>: <i lang="fr">je parle à Paul → je lui parle</i>. Uitzondering: <i lang="fr">je pense à Paul → je pense à lui</i>.', 'Kom je ergens <b>vandaan</b> (<i lang="fr">de</i>), dan gebruik je <b>en</b>: <i lang="fr">j\'en viens</i>.', '<i lang="fr">Il y a</i> (er is, er zijn) is een vaste uitdrukking.'],
    voorbeelden: [
      { id: 'vb-y', zin: 'Vous allez au cinéma? Oui, nous [y] allons.', tekst: '<i>Au cinéma</i> is een plaats: <b>y</b>, vóór <i>allons</i>.' },
      { id: 'vb-n-y', zin: 'Il habite en Belgique? Non, il [n\'y] habite pas.', tekst: 'Ontkenning: <b>n\'y … pas</b>.' },
      { id: 'vb-y-2', zin: 'Tu veux aller à la plage? Oui, je veux [y] aller.', tekst: 'Met een heel werkwoord: <b>y</b> staat vóór <i>aller</i>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk deel kun je vervangen?', vraag: 'Klik alle woorden aan die je samen door <b>y</b> kunt vervangen.', hint: 'Begin bij het voorzetsel: <b>à, au, en, dans, chez</b> of <b>sur</b>.',
      zinnen: ['Je vais [à] [Paris] demain.||plaats', 'Nous habitons [en] [France] depuis deux ans.||plaats', 'Le chat dort [sur] [le] [lit].||plaats', 'Tu manges [chez] [Paul] ce soir.||plaats', 'Elle met ses clés [dans] [son] [sac].||plaats', 'Vous allez [au] [cinéma] avec Marie.||plaats', 'Ils jouent [dans] [le] [jardin] le dimanche.||plaats', 'Je travaille [à] [la] [bibliothèque] le matin.||plaats', 'On passe Noël [chez] [mes] [grands-parents].||plaats', 'Mon oncle reste [au] [Canada] tout l\'été.||plaats', 'Le livre est [sur] [la] [table].||plaats', 'Nous retournons [en] [Espagne] cette année.||plaats', 'Tu penses souvent [à] [ton] [examen].||ding', 'Je réponds [à] [cette] [question] demain.||ding', 'Il s\'intéresse [à] [la] [musique].||ding', 'Elle pense [aux] [vacances] tous les jours.||ding', 'Vous jouez souvent [au] [football].||ding', 'Il participe [au] [concours] samedi.||ding', 'Les enfants vont [à] [l\'école] à pied.||plaats', 'Mes amis arrivent [à] [la] [gare] avec Luc.||plaats'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Y of een ander woord?', vraag: 'Welk woord past in het antwoord?', hint: 'Plaats of ding met een voorzetsel: <i>y</i>. Persoon met à: <i>lui</i> of <i>leur</i>. Zonder voorzetsel: <i>le, la, les</i>.',
      zinnen: ['Vous allez à Lyon? Oui, nous ___ allons.|y|plaats|y,lui,la', 'Il habite en Suisse? Oui, il ___ habite.|y|plaats|y,le,lui', 'Elle parle à Marie? Oui, elle ___ parle.|lui|persoon|y,la,lui', 'Vous visitez le musée? Oui, nous ___ visitons.|le|zonder|y,le,lui', 'Vous mangez chez Paul? Oui, nous ___ mangeons.|y|plaats|lui,y,le', 'Les clés sont dans le tiroir? Oui, elles ___ sont.|y|plaats|les,y,leur', 'Il répond aux élèves? Oui, il ___ répond.|leur|persoon|y,leur,les', 'Elle prend la voiture? Oui, elle ___ prend.|la|zonder|la,y,lui', 'Vous pensez à l\'examen? Oui, nous ___ pensons.|y|ding|le,lui,y', 'Il va au stade? Oui, il ___ va.|y|plaats|le,y,lui', 'Tu téléphones à ton père? Oui, je ___ téléphone.|lui|persoon|lui,le,y', 'Tu regardes les photos? Oui, je ___ regarde.|les|zonder|leur,les,y', 'Elle retourne chez sa tante? Oui, elle ___ retourne.|y|plaats|la,lui,y', 'Il participe au match? Oui, il ___ participe.|y|ding|y,le,lui', 'Le chat est sur la chaise? Oui, il ___ est.|y|plaats|la,y,lui', 'Tu écris à tes cousins? Oui, je ___ écris.|leur|persoon|les,leur,y', 'Vous connaissez la ville? Oui, nous ___ connaissons bien.|la|zonder|y,la,lui', 'Ils restent à l\'hôtel? Oui, ils ___ restent.|y|plaats|le,y,leur', 'Vous répondez à cette lettre? Oui, nous ___ répondons.|y|ding|y,la,lui', 'Tu vois Paul? Oui, je ___ vois.|le|persoon|y,lui,le'] },
    { id: 'orden', vorm: 'orden', naam: 'Op volgorde', kort: 'Zet y op de goede plek.', vraag: 'Zet de woorden in de goede volgorde.', hint: 'Y staat vóór de persoonsvorm, of vóór het hele werkwoord.',
      zinnen: ['Nous y allons demain.||gewoon', 'Elle y habite depuis~2020.||gewoon', 'Ils y mangent souvent.||gewoon', 'Vous y pensez trop.||gewoon', 'On y joue au~foot.||gewoon', 'Paul y travaille le~samedi.||gewoon', 'Mes parents y passent leurs~vacances.||gewoon', 'Il n\'y va pas.||ontk', 'Nous n\'y habitons pas.||ontk', 'Elle n\'y travaille plus.||ontk', 'Vous n\'y pensez jamais.||ontk', 'Mes amis n\'y vont pas.||ontk', 'Je vais y aller demain.||inf', 'Tu peux y dormir.||inf', 'Nous voulons y manger ce~soir.||inf', 'Elle doit y retourner lundi.||inf', 'Ils aiment y jouer.||inf', 'On peut y nager en~été.||inf', 'Je ne vais pas y aller.||inf', 'Paul va y rester longtemps.||inf'] }
  ]
};
