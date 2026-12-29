// Hulpteksten bij Uitleg (issue #2276, ronde 7). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'lager-ringen': { geen: 'De stap benoemt de onderdelen, met een foto erbij.' },
  'lager-smeerfilm': {
    meer: `<p>De oliefilm is verbazend dun: meestal minder dan een <strong>duizendste millimeter</strong>. Een haar is tientallen keren dikker. Toch raken de kogel en de ring elkaar bijna niet.</p>
      <div data-uh-anim="mech-oliefilm"></div>
      <p>Dat komt door het rollen. De kogel trekt olie mee in de smalle spleet. De olie kan niet snel genoeg weg en tilt de kogel een klein beetje op. Iets soortgelijks gebeurt als een autoband op een natte weg gaat drijven. Op de weg is dat gevaarlijk, in een lager wil je het juist.</p>`
  },
  'lager-put': {
    snap: `<p>De grafiek toont <strong>tijd</strong>, de meetwaarde heet <strong>Hz</strong>. Zo hoort dat bij elkaar: Hz is het aantal keer per seconde.</p>
      <div data-uh-anim="mech-tikken"></div>
      <p>Stel: er rollen 20 kogels per seconde over de put. Dan zit er tussen twee tikken 1 ÷ 20 = 0,05 s.</p>
      <p>Komen de pieken steeds na dezelfde tijd terug, en past die tijd bij de kogels? Dan komt de tik van één vaste plek.</p>`
  },

  'koppeling-drukplaat': { geen: 'De stap benoemt welke delen op elkaar drukken.' },
  'koppeling-slip': { geen: 'De stap zegt al wanneer er warmte ontstaat. Daar gaat ook een oefenvraag over.' },
  'koppeling-los': { geen: 'Het beeld laat zien dat de plaat loskomt.' },
  'koppeling-storing': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },

  'vliegwiel-opslaan': { geen: 'De stap geeft de definitie. Waarom de rand zo zwaar telt, is een oefenvraag.' },
  'vliegwiel-tempo': {
    snap: `<p>Zie het vliegwiel als een <strong>spaarrekening</strong> voor energie. Er staat 500 J op.</p>
      <div data-uh-anim="mech-spaarpot"></div>
      <div class="tabelvak"><table><thead><tr><th></th><th>Motor levert</th><th>Last vraagt</th><th>In het wiel</th></tr></thead><tbody>
      <tr><td>Eerst</td><td>120 J</td><td>90 J</td><td>500 + 30 = 530 J: sneller</td></tr>
      <tr><td>Daarna</td><td>40 J</td><td>90 J</td><td>530 − 50 = 480 J: langzamer</td></tr></tbody></table></div>
      <p>De last krijgt in beide gevallen 90 J. Daarvoor is het wiel er.</p>`
  },
  'vliegwiel-puls': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },

  'vierstang-schakels': { geen: 'De stap benoemt de vier schakels.' },
  'vierstang-schommelen': { geen: 'De beweging zie je het best zelf bij Vrij proberen.' },
  'vierstang-grens': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },

  'cardan-kruisstuk': { geen: 'De stap benoemt de onderdelen, met een foto erbij.' },
  'cardan-twee-keer': {
    meer: `<p>Een as die steeds versnelt en vertraagt, gaat trillen. In een vrachtwagen merk je daar bijna niets van. De truc: er zitten <strong>twee</strong> cardankoppelingen in de as, aan elk eind één.</p>
      <div data-uh-anim="mech-twee-cardans"></div>
      <p>Ze staan onder dezelfde hoek en de vorken van de tussenas staan gelijk. Versnelt de eerste op een moment, dan vertraagt de tweede net zoveel. Alleen de tussenas draait dan nog ongelijkmatig. Wat eruit komt, draait weer gelijkmatig.</p>`
  },
  'cardan-uitlijnfout': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },

  spindel: { voorkennis: [{ naar: '../transmissielab/index.html', tekst: 'Overbrengingen', waarom: 'Daar zie je eerst hoe tandwielen en riemen een beweging doorgeven.' }],
    snap: `<p>Neem een bout en een moer. Houd de moer vast, zodat hij niet kan meedraaien, en draai de bout. De moer schuift dan langs de bout.</p>
      <div data-uh-anim="mech-bout"></div>
      <p>Bij een spoed van 5 mm schuift hij per omwenteling 5 mm op. Na 3 omwentelingen is dat 3 × 5 = 15 mm. In dit lab zit de slede vast aan de moer. Bij <em>Vrij proberen</em> zie je hem bewegen.</p>`
  },
  'stappen-tellen': { voorkennis: [{ naar: '../elektromotorlab/index.html', tekst: 'Elektromotoren', waarom: 'Daar zie je hoe een elektromotor gaat draaien.' }],
    snap: `<p>Hoe kan een motor zijn plaats kwijt zijn zonder dat de aansturing het weet? Hij stuurt pulsen en telt die, maar kijkt niet of de stap echt is gemaakt. Tel zelf eens stappen met je ogen dicht.</p>
      <div data-uh-anim="mech-blind"></div>`
  },
  spoelen: { geen: 'Het beeld toont welke spoel aanstaat. Bij Vrij proberen kun je de losse stappen volgen.' },
  terugmelden: { geen: 'Het verschil met een sensor staat al bij Stappen tellen. De rest is een onderzoeksopdracht.' },

  referentiemeting: { geen: 'De stap geeft één regel: meet steeds op dezelfde manier.' },
  meettrend: {
    snap: `<p>Een trendlijn trek je door naar de grens. Neem een lager met een grens van 3,5 mm/s.</p>
      <div data-uh-anim="mech-trend"></div>
      <div class="tabelvak"><table><thead><tr><th>Uur</th><th>Trilling</th></tr></thead><tbody><tr><td>0</td><td>2,0 mm/s</td></tr><tr><td>100</td><td>2,3 mm/s</td></tr><tr><td>200</td><td>2,6 mm/s</td></tr></tbody></table></div>
      <p>Er komt 0,3 bij per 100 uur. Tot 3,5 is het nog 0,9. Dat is 3 × 0,3, dus nog ongeveer 300 uur. Dat klopt alleen als het lager in dit tempo blijft slijten.</p>`
  },
  meetinterval: { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },

  'draaien-buigen': {
    snap: `<p>De kracht verandert niet. Waarom gaat de as dan toch kapot? Door het <strong>heen en weer buigen</strong>. Dat ken je van een paperclip.</p>
      <div data-uh-anim="mech-paperclip"></div>
      <p>Een paperclip breekt al na een paar keer, omdat je hem heel ver buigt. Een as buigt maar een klein beetje. Dan kan het miljoenen rondjes duren.</p>`
  },
  levensduur: { geen: 'De stap legt de schaal van de as uit. Daar gaat ook een oefenvraag over.' },
  overgang: { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },

  vervolg: [
    { naar: '../storingsdiagnoselab/index.html', tekst: 'Storingzoeken', waarom: 'Daar zoek je stap voor stap de fout in een installatie.' },
    { naar: '../roboticalab/index.html', tekst: 'Robotica', waarom: 'Daar zie je hoe motoren een robotarm laten bewegen.' }
  ]
};
