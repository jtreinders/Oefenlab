/* Korfkoorts: teams en spelregelvragen.
   Spelregels volgens IKF/KNKV, Spelregels korfbal (geldig vanaf 1 september 2024), zoals ook in lo/korfbal/. */
window.KK = {
  TEAMS: {
    thuis: { naam: 'Rode Flitsen', kort: 'FLI', shirt: '#e0342a', broek: '#f4f4f4', nrKleur: '#fff' },
    gast: { naam: 'Zeeleeuwen', kort: 'ZEE', shirt: '#14a3a0', broek: '#173a5e', nrKleur: '#fff' }
  },
  // Fluit jij?  q = vraag, o = opties, a = index van het goede antwoord, u = uitleg
  VRAGEN: {
    verdedigd: [
      { q: 'De verdediger stond dichter bij de paal, binnen armlengte, keek de schutter aan en had zijn arm omhoog. Wat fluit de scheidsrechter?', o: ['Verdedigd schot: de bal naar de verdediging', 'Doelpunt: raak is raak', 'Niets: doorspelen'], a: 0, u: 'Alle vier de voorwaarden klopten. Dan mag je niet schieten.' },
      { q: 'Hoeveel voorwaarden moeten kloppen voor een verdedigd schot?', o: ['Alle vier', 'Twee van de vier', 'Eén is genoeg'], a: 0, u: 'Binnen armlengte, dichter bij de paal, de schutter aankijken en actief verdedigen. Alle vier.' },
      { q: 'Een heer staat vlak voor een dame die schiet. Staat zij verdedigd?', o: ['Nee: een heer mag een dame niet verdedigen', 'Ja: hij staat dichtbij', 'Ja, als hij zijn arm opsteekt'], a: 0, u: 'Een dame verdedigt een dame en een heer een heer.' }
    ],
    klok: [
      { q: 'De aanval schiet 25 seconden niet op de korf. Wat gebeurt er?', o: ['De schotklok loopt af: de bal gaat naar de andere ploeg', 'Niets: je mag zo lang aanvallen als je wilt', 'Strafworp voor de aanval'], a: 0, u: 'De schotklok staat op 25 seconden en begint opnieuw als de bal de korf raakt.' }
    ],
    uit: [
      { q: 'De bal raakt precies de zijlijn. Is de bal uit?', o: ['Ja: bij korfbal is de lijn al uit', 'Nee: de lijn hoort bij het veld', 'Alleen als de bal stilligt'], a: 0, u: 'Bij korfbal is de lijn al uit.' }
    ],
    algemeen: [
      { q: 'Hoe hoog hangt de bovenkant van de korf?', o: ['3,5 meter', '3,05 meter', '2,5 meter'], a: 0, u: '3,05 meter is de ring bij basketbal.' },
      { q: 'Wanneer wisselen de vakken?', o: ['Na elke twee doelpunten', 'Na elk doelpunt', 'Alleen in de rust'], a: 0, u: 'Na elke twee doelpunten gaan de aanvallers verdedigen en andersom.' },
      { q: 'Mag je met de bal lopen?', o: ['Nee, dat is lopen met de bal', 'Ja, maximaal vijf passen', 'Ja, als je stuitert'], a: 0, u: 'Met de bal in je handen mag je niet lopen. Je speelt samen door te passen.' },
      { q: 'Je neemt de uitworp na een doelpunt en gooit de bal direct in de korf. Telt dat?', o: ['Nee: uit een uitworp mag je niet direct scoren', 'Ja, een doelpunt is een doelpunt', 'Alleen bij een doorloopbal'], a: 0, u: 'Eerst moet een medespeler de bal hebben.' },
      { q: 'Wie verdedigt een dame?', o: ['Een dame', 'Een heer', 'Wie het dichtst bij staat'], a: 0, u: 'Dame verdedigt dame, heer verdedigt heer.' },
      { q: 'Hoeveel spelers staan er per ploeg in één vak?', o: ['Vier: twee dames en twee heren', 'Acht', 'Vijf en een keeper'], a: 0, u: 'Een ploeg heeft acht spelers: vier per vak, twee dames en twee heren. In Korfkoorts spelen we arcade: twee per vak.' },
      { q: 'Een verdediger maakt een overtreding en er gaat een scoringskans verloren. Wat volgt?', o: ['Een strafworp, op 2,5 meter voor de paal', 'Een uitbal', 'Doorspelen'], a: 0, u: 'Gaat er door een overtreding een scoringskans verloren, dan volgt een strafworp.' },
      { q: 'Je schiet vanuit je eigen verdedigingsvak en de bal gaat erin. Telt het?', o: ['Nee', 'Ja', 'Alleen in de laatste minuut'], a: 0, u: 'Scoren mag alleen vanuit je eigen aanvalsvak.' },
      { q: 'Hoe lang duurt een wedstrijd (senioren)?', o: ['Twee helften van 25 minuten', 'Twee helften van 30 minuten', 'Vier keer 10 minuten'], a: 0, u: 'In Korfkoorts duurt een helft 90 seconden: dat is arcade.' }
    ]
  }
};
