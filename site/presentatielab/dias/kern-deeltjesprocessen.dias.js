/* Presentatie Kern- en deeltjesprocessen (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/kern-deeltjesprocessen/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'kern-deeltjesprocessen', vak: 'natuurkunde', titel: 'Kern- en deeltjesprocessen', jaren: [6], bank: 'kern-deeltjesprocessen', toets: 'kern-deeltjesprocessen',
  lab: ['../natuurkunde/kern-deeltjesprocessen/index.html?tab=oefen', 'Oefen bij Kern- en deeltjesprocessen'],
  omschrijving: 'Deeltjes zien en versnellen, massadefect en bindingsenergie, behoudswetten, quarks en feynmandiagrammen. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'zien' }, { id: 'versnellen' }, { id: 'massadefect' }, { id: 'binding' }, { id: 'behoud' }, { id: 'kruisen' }, { id: 'quarks' }],
  dias: [
    { ld: 'zien', titel: 'Een spoor van belletjes', stap: true, punten: ['Een <b>geladen</b> deeltje ioniseert atomen onderweg.', 'In een bellenvat zie je dan een spoor.', 'Een neutron of foton laat <b>geen</b> spoor achter.'],
      beeld: b('dz-bellenvat', 'Een vliegtuig laat een witte streep achter. Een geladen deeltje laat een spoor van belletjes achter.', 'kd-streep') },
    { ld: 'zien', titel: 'Een bocht in het magneetveld', stap: true, punten: ['De <b>lorentzkracht</b> staat loodrecht op de snelheid.', '<b>F<sub>L</sub> = B · q · v</b>', 'Plus en min buigen <b>tegengesteld</b> af.'],
      beeld: b('dz-lorentzkracht', 'Een geladen deeltje gaat in een cirkel door een magneetveld. De kracht wijst naar het midden.') },
    { ld: 'zien', titel: 'De straal vertelt veel', stap: true, punten: ['B·q·v = m·v²/r', 'Dus <b>r = m · v / (B · q)</b>.', 'Sneller of zwaarder: <b>grotere</b> cirkel.', 'Verliest het snelheid? Dan wordt het een spiraal.'],
      beeld: b('dz-straal', 'Een zwaarder of sneller deeltje maakt een grotere cirkel.', 'kd-straal') },
    { ld: 'zien', titel: 'Paarproductie', stap: true, punten: ['Een foton laat geen spoor achter.', 'Bij een kern ontstaan een <b>elektron</b> en een <b>positron</b>.', 'Twee sporen uit één punt, tegengestelde bochten.'],
      beeld: b('dz-paarproductie', 'Een foton komt aan zonder spoor. Vlak bij een kern ontstaan een elektron en een positron.', 'kd-paar') },
    { ld: 'zien', bankvraag: 'bij2' },

    { ld: 'versnellen', titel: 'De lineaire versneller', stap: true, punten: ['In elke <b>spleet</b> krijgt het deeltje energie: q · U.', 'In de buizen vliegt het gewoon door.', 'Het gaat steeds sneller, dus de buizen worden <b>langer</b>.'],
      beeld: b('vk-linac', 'Een rij buizen die steeds langer worden. Een deeltje krijgt in elke spleet een duw.') },
    { ld: 'versnellen', titel: 'Rondjes draaien', stap: true, punten: ['Magneten houden de deeltjes in een <b>ring</b>.', 'Elke ronde krijgen ze meer energie.', 'De LHC bij Genève is 27 km rond.', 'Frontaal botsen: bijna alle energie is te gebruiken.'],
      beeld: b('vk-circulair', 'Een sprintbaan en een atletiekbaan. In een ring komt het deeltje steeds weer langs.', 'kd-ring') },
    { ld: 'versnellen', titel: 'Gratis uit de ruimte', stap: true, punten: ['<b>Kosmische straling</b>: vooral snelle protonen.', 'Hoog in de lucht ontstaat een regen van deeltjes.', 'Nadeel: je hebt er geen <b>controle</b> over.'],
      beeld: b('vk-kosmisch', 'Een snel proton uit de ruimte botst hoog in de lucht. Er ontstaat een regen van deeltjes.', 'kd-regen') },
    { ld: 'versnellen', bankvraag: 'bij14' },

    { ld: 'massadefect', titel: 'Er is massa weg', stap: true, punten: ['Tel de massa vóór en na het verval.', 'Na het verval is het iets <b>minder</b>.', 'Dat verschil heet het <b>massadefect</b>.'],
      beeld: b('me-massadefect', 'Een weegschaal. Voor het verval is de massa iets groter dan na het verval.', 'kd-wegen') },
    { ld: 'massadefect', titel: 'Massa is energie', stap: true, punten: ['<b>E = m · c²</b>', '1 u komt overeen met <b>931,5 MeV</b>.', 'Het lichte deeltje krijgt de meeste energie.'],
      beeld: b('me-emc2', 'Een geweer en een kogel krijgen een even grote impuls. De lichte kogel krijgt de meeste energie.', 'kd-geweer') },
    { ld: 'massadefect', titel: 'Zo reken je', stap: true, tekst: 'Radium-226 (226,025410 u) vervalt tot radon-222 (222,017578 u) en helium-4 (4,002603 u).', som: [['na: 222,017578 + 4,002603 = 226,020181 u', '', 'Tel de producten op.'], ['Δm = 226,025410 − 226,020181 = 0,005229 u', '', 'Het massadefect.'], ['E = 0,005229 · 931,5 = 4,87 MeV', '', '']] },
    { ld: 'massadefect', bankvraag: 'bij5' },

    { ld: 'binding', titel: 'Een kern uit elkaar trekken', stap: true, punten: ['Dat kost energie: de <b>bindingsenergie</b>.', 'Losse deeltjes wegen samen <b>meer</b> dan de kern.', 'Verschil in u · 931,5 = bindingsenergie in MeV.'],
      beeld: b('me-bindingsenergie', 'Twee magneten uit elkaar trekken kost energie. Bij een kern is dat net zo.', 'kd-magneten') },
    { ld: 'binding', titel: 'Per nucleon vergelijken', stap: true, punten: ['Deel door het aantal <b>nucleonen</b> A.', 'Hoe hoger, hoe <b>stabieler</b>.', 'De top ligt rond <b>ijzer</b> en nikkel.'],
      beeld: b('me-per-nucleon', 'Een grafiek van de bindingsenergie per nucleon. De lijn stijgt snel, heeft een top bij ijzer en daalt langzaam.') },
    { ld: 'binding', titel: 'Op weg naar de top', stap: true, punten: ['<b>Fusie</b>: lichte kernen samen, zoals in de zon.', '<b>Splijting</b>: zware kern in stukken, zoals in een kerncentrale.', 'Omhoog in de grafiek: er komt energie <b>vrij</b>.'],
      beeld: b('me-splijting-fusie', 'Fusie gaat van links naar de top, splijting van rechts naar de top.', 'kd-naardetop') },
    { ld: 'binding', bankvraag: 'bij15' },

    { ld: 'behoud', titel: 'Kan dit proces?', stap: true, punten: ['Tel links en rechts van de pijl:', '<b>lading</b>, <b>baryongetal</b> en <b>leptongetal</b>.', 'Alles gelijk? Kijk dan nog naar energie en impuls.', 'Klopt er één niet, dan kan het <b>nooit</b>.'],
      beeld: b('bw-baryongetal', 'Tel links en rechts. Bij het echte verval van een neutron kloppen alle getallen.', 'kd-telling') },
    { ld: 'behoud', titel: 'De getallen op een rij', stap: true, tabel: { kop: ['Deeltje', 'Lading', 'Baryongetal', 'Leptongetal'], rijen: [['proton', '+1', '+1', '0'], ['neutron', '0', '+1', '0'], ['elektron', '−1', '0', '+1'], ['neutrino', '0', '0', '+1']] }, na: 'Bij een antideeltje krijgen alle getallen het <b>tegengestelde</b> teken.' },
    { ld: 'behoud', titel: 'Het neutrino ontdekt', stap: true, punten: ['Bij bètaverval heeft het elektron steeds een <b>andere</b> energie.', 'Er moet dus een <b>derde</b> deeltje zijn.', 'n → p + e⁻ + antineutrino'],
      beeld: b('bw-leptongetal', 'Het ene elektron krijgt veel energie, het andere weinig. De rest gaat naar een derde deeltje.', 'kd-derde') },
    { ld: 'behoud', bankvraag: 'bij8' },

    { ld: 'kruisen', titel: 'Achteruit afspelen', stap: true, punten: ['Elk proces kan ook <b>omgekeerd</b>.', 'Verwissel links en rechts.', 'Kwam er eerst energie vrij? Dan <b>kost</b> het nu energie.'],
      beeld: b('bw-omkeren', 'Een kernproces wordt vooruit en daarna achteruit afgespeeld.', 'kd-achteruit') },
    { ld: 'kruisen', titel: 'Naar de andere kant', stap: true, punten: ['Verplaats een deeltje over de pijl.', 'Het wordt zijn <b>antideeltje</b>.', 'Zo maak je nieuwe processen: <b>kruisingssymmetrie</b>.'],
      beeld: b('bw-kruising', 'Deeltjes aan twee kanten van een pijl. Een deeltje gaat naar de andere kant en wordt een antideeltje.') },
    { ld: 'kruisen', bankvraag: 'bij11' },

    { ld: 'quarks', titel: 'Kleiner dan een proton', stap: true, punten: ['Up-quark: <b>+⅔ e</b>. Down-quark: <b>−⅓ e</b>.', 'Proton: uud, samen +1.', 'Neutron: udd, samen 0.'],
      beeld: b('sm-quarks', 'Een proton is up, up, down en een neutron is up, down, down.', 'kd-quarks') },
    { ld: 'quarks', titel: 'Baryon of meson', stap: true, punten: ['<b>Baryon</b>: drie quarks (rood, groen, blauw).', '<b>Meson</b>: een quark en een antiquark.', 'Samen altijd <b>kleurloos</b>.'],
      beeld: b('sm-kleur', 'Rood, groen en blauw licht geven samen wit.', 'kd-wit') },
    { ld: 'quarks', titel: 'Krachten worden gebracht', stap: true, punten: ['<b>Foton</b>: elektromagnetische kracht.', '<b>Gluon</b>: sterke kernkracht.', '<b>W en Z</b>: zwakke kernkracht.'],
      beeld: b('sm-wisselwerking', 'Twee schaatsers gooien een zware bal naar elkaar en gaan uit elkaar.', 'kd-schaatsers') },
    { ld: 'quarks', titel: 'Een feynmandiagram lezen', stap: true, punten: ['Hier loopt de tijd <b>omhoog</b>.', 'Pijl omhoog: deeltje. Pijl omlaag: <b>antideeltje</b>.', 'Bètamin: d wordt u en zendt een <b>W⁻</b> uit.'],
      beeld: b('sm-feynman', 'Een feynmandiagram van bètamin-verval met een d-quark, een u-quark en een W-deeltje.') },
    { ld: 'quarks', bankvraag: 'bij17' },
  ]
});
})();
