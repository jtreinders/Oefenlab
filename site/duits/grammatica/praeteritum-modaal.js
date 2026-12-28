// Lab "Verleden tijd: konnte, musste". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/praeteritum-modaal.js';

export default {
  hulp: HULP,
  titel: 'Verleden tijd: konnte, musste, wusste',
  regels: {
    ev: 'Bij <b>ich</b> en <b>er, sie, es</b> eindigt de vorm op <b>-te</b>: <i lang="de">ich konnte, er konnte</i>.',
    du: 'Bij <b>du</b> eindigt de vorm op <b>-test</b>: <i lang="de">du konntest</i>.',
    mv: 'Bij <b>wir</b> en <b>sie</b> (meervoud) eindigt de vorm op <b>-ten</b>: <i lang="de">wir konnten</i>.',
    ihr: 'Bij <b>ihr</b> eindigt de vorm op <b>-tet</b>: <i lang="de">ihr konntet</i>.',
    mocht: '<i lang="de">Mögen</i> (leuk of lekker vinden) krijgt een <b>ch</b>: <i lang="de">ich mochte, wir mochten</i>.',
    wusst: '<i lang="de">Wissen</i> (weten) krijgt een <b>u</b>: <i lang="de">ich wusste, wir wussten</i>.'
  },
  uitleg: {
    wat: 'Ook in een gesprek gebruik je bij <b>können, müssen, dürfen, sollen, wollen, mögen</b> en <b>wissen</b> meestal het Präteritum: <i>ik kon, ik moest, ik wist</i>. De puntjes verdwijnen en je zet er <b>-te</b> achter.',
    tabel: [['', 'ich / er', 'betekenis'], ['können', 'k<b>o</b>nnte', 'kon'], ['müssen', 'm<b>u</b>sste', 'moest'], ['dürfen', 'd<b>u</b>rfte', 'mocht (toestemming)'], ['mögen', 'mo<b>ch</b>te', 'vond leuk'], ['wollen', 'wollte', 'wilde'], ['sollen', 'sollte', 'moest van iemand, zou moeten'], ['wissen', 'w<b>u</b>sste', 'wist']],
    stappen: ['Haal <b>-en</b> van het werkwoord af.', 'Haal de puntjes weg: <i lang="de">könn- → konn-</i>. Let op: <i lang="de">mög- → moch-</i> en <i lang="de">wiss- → wuss-</i>.', 'Zet er <b>-te</b> achter.', 'Maak de uitgang af: <b>-test</b> bij du, <b>-ten</b> bij wir en sie, <b>-tet</b> bij ihr.', 'Het andere werkwoord staat als heel werkwoord achteraan.'],
    letop: ['De puntjes maken verschil: <i lang="de">ich konnte</i> = ik kon, <i lang="de">ich könnte</i> = ik zou kunnen.', '<i>Ik mocht niet</i> (geen toestemming) is <i lang="de">ich durfte nicht</i>. <i lang="de">Ich mochte es nicht</i> betekent: ik vond het niet leuk.', '<i lang="de">Wollen</i> en <i lang="de">sollen</i> hebben nooit puntjes.'],
    voorbeelden: [
      { id: 'vb-konnte', zin: 'Ich [konnte] nicht kommen.', tekst: '<i>Können</i>: puntjes weg, <b>-te</b> erachter.' },
      { id: 'vb-durften', zin: 'Wir [durften] lange aufbleiben.', tekst: '<i>Dürfen</i>: toestemming. Bij <b>wir</b>: <b>-ten</b>.' },
      { id: 'vb-wusste', zin: 'Paul [wusste] die Antwort.', tekst: '<i>Wissen</i> krijgt een u: <b>wusste</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de verleden tijd.', vraag: 'Klik het werkwoord in de verleden tijd aan.', hint: 'Zoek <b>konnt-, musst-, durft-, mocht-, wollt-, sollt-</b> of <b>wusst-</b>.',
      zinnen: ['Ich [musste] früh aufstehen.||ev', 'Wir [konnten] das Meer sehen.||mv', 'Du [wolltest] doch anrufen.||du', 'Er [durfte] nicht mitkommen.||ev', 'Die Kinder [mochten] keinen Fisch.||mocht', 'Niemand [wusste] den Weg.||wusst', 'Ihr [solltet] leise sein.||ihr', 'Früher [mochte] ich keine Tomaten.||mocht', 'Gestern [konnte] Mia nicht schlafen.||ev', 'Meine Eltern [wollten] nach Italien.||mv', 'Du [musstest] zum Zahnarzt.||du', 'Alle [wussten] es schon.||wusst', 'Ihr [durftet] im Garten spielen.||ihr', 'Der Arzt [konnte] ihm helfen.||ev', 'Wir [sollten] warten.||mv', 'Opa [wollte] kein Handy.||ev', 'Leider [mussten] sie arbeiten.||mv', 'Du [konntest] sehr gut zeichnen.||du', 'Als Kind [mochte] er Spinat.||mocht', 'Ich [wusste] deinen Namen nicht.||wusst'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm in de verleden tijd past in de zin?', hint: 'Zijn de puntjes weg? Past de uitgang bij het onderwerp? Let ook op de betekenis.',
      zinnen: ['Gestern ___ ich lange schlafen.|konnte|ev|könnte,konnte,konnten', 'Wir ___ gestern zu Fuß gehen.|mussten|mv|müssten,mussten,musste', 'Du ___ letzte Woche nicht kommen.|konntest|du|konntet,konntest,könntest', 'Als Kind ___ ich keinen Käse, er war mir zu salzig.|mochte|mocht|möchte,mochte,durfte', 'Mein Bruder war krank und ___ im Bett bleiben.|musste|ev|müsste,musste,mussten', 'Ihr ___ gestern ins Kino, aber es war zu.|wolltet|ihr|wolltet,wollten,wolltest', 'Bis gestern ___ er es nicht.|wusste|wusst|wisste,wüsste,wusste', 'Damals ___ Frauen nicht wählen, es war verboten.|durften|mv|durften,mochten,dürften', 'Du ___ gestern die Tür schließen, das hatte Mama gesagt.|solltest|du|solltest,solltet,sollte', 'Wir ___ den neuen Lehrer sofort, er war nett.|mochten|mocht|möchten,mochten,durften', 'Meine Freunde ___ nichts von der Party.|wussten|wusst|wissten,wusste,wussten', 'Mit fünf Jahren ___ sie schon lesen.|konnte|ev|konnte,könnte,konntet', 'Der Hund ___ nicht ins Restaurant, das war verboten.|durfte|ev|mochte,durfte,dürfte', 'Ihr ___ gestern lange warten.|musstet|ihr|mussten,musstet,müsstet', 'Als Schüler ___ er Arzt werden.|wollte|ev|wollte,wollten,wöllte', 'Letztes Jahr ___ sie noch kein Deutsch, jetzt sprechen sie es gut.|konnten|mv|könnten,konnten,konnte', '___ du das gestern schon?|Wusstest|wusst|Wusstest,Wüsstest,Wusstet', 'Früher ___ die Kinder mit zwölf arbeiten.|mussten|mv|mussten,müssten,musste', 'Er ___ gestern um acht zu Hause sein, sagte sein Vater.|sollte|ev|söllte,sollte,sollten', 'Der Film war toll, alle ___ ihn.|mochten|mocht|mochten,möchten,durften'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de verleden tijd.', vraag: 'Zet het werkwoord tussen haakjes in de verleden tijd (Präteritum).', hint: 'Puntjes weg, -te erachter. Mögen wordt moch-, wissen wordt wuss-.',
      zinnen: ['Ich ___ gestern lernen. (müssen)|musste|ev', 'Du ___ nicht zuhören. (wollen)|wolltest|du', 'Wir ___ die Berge sehen. (können)|konnten|mv', 'Lisa ___ am Samstag ausgehen. (dürfen)|durfte|ev', 'Ihr ___ den Film nicht. (mögen)|mochtet|mocht', 'Ich ___ das nicht. (wissen)|wusste|wusst', 'Die Schüler ___ ein Buch lesen. (sollen)|sollten|mv', 'Ihr ___ schnell laufen. (können)|konntet|ihr', 'Mein Opa ___ viel arbeiten. (müssen)|musste|ev', 'Du ___ früher nicht schwimmen. (können)|konntest|du', 'Wir ___ keine Pause machen. (dürfen)|durften|mv', 'Emma ___ ihren Lehrer. (mögen)|mochte|mocht', 'Die Nachbarn ___ von nichts. (wissen)|wussten|wusst', 'Ihr ___ nach Hause gehen. (müssen)|musstet|ihr', 'Tim ___ Pilot werden. (wollen)|wollte|ev', 'Du ___ nur ein Eis essen. (dürfen)|durftest|du', 'Ich ___ den Müll wegbringen. (sollen)|sollte|ev', 'Die Gäste ___ nicht bezahlen. (wollen)|wollten|mv', 'Du ___ die Lösung. (wissen)|wusstest|wusst', 'Meine Schwestern ___ keine Hunde. (mögen)|mochten|mocht'] }
  ]
};
