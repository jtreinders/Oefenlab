/* Proefjeslab — alle proefjes.
   Een nieuw proefje toevoegen: kopieer een blok in PROEFJES en vul het in.
   - label: "thuis" (veilig met spullen uit huis), "begeleiding" (volwassene of school erbij),
            "docent" (alleen docentdemonstratie)
   - voorspel: precies één optie met goed:true
   - tek: tekening vóór (voor) en ná (na) de proef. De tekening ná verschijnt pas na het voorspellen.
   - past: links naar labs, relatief vanaf deze map (../natuurkunde/...)
   Tekeningen: eenvoudige lijnen, viewBox 0 0 320 240. Hulpjes staan hieronder. */

(function () {
  /* ---------- tekenhulpjes ---------- */
  const svg = (inhoud) => `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">${inhoud}</svg>`;
  const tafel = '<line class="l dun" x1="10" y1="212" x2="310" y2="212"/>';
  // glas: open bovenkant; water = fractie gevuld (0..1)
  function glas(x, y, b, h, water = 0, extra = '') {
    let w = '';
    if (water > 0) { const wy = y + h * (1 - water); w = `<rect class="w" x="${x + 3}" y="${wy}" width="${b - 6}" height="${y + h - wy - 3}"/>`; }
    return `${w}<path class="l" d="M${x} ${y} L${x + 3} ${y + h} L${x + b - 3} ${y + h} L${x + b} ${y}" ${extra}/>`;
  }
  // omgekeerd glas (open onderkant)
  function glasOm(x, y, b, h) { return `<path class="l" d="M${x + 3} ${y + h} L${x} ${y} L${x + b} ${y} L${x + b - 3} ${y + h}"/>`; }
  const vlam = (x, y, s = 1) => `<path class="vl" d="M${x} ${y} c${-7 * s} ${-8 * s} ${-5 * s} ${-18 * s} 0 ${-26 * s} c${5 * s} ${8 * s} ${7 * s} ${18 * s} 0 ${26 * s}z"/>`;
  const pijl = (x1, y1, x2, y2) => `<line class="ac" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#pijlpunt)"/>`;
  const tekst = (x, y, t, anker = 'middle') => `<text class="tx" x="${x}" y="${y}" text-anchor="${anker}">${t}</text>`;
  const defs = '<defs><marker id="pijlpunt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="acf"/></marker></defs>';
  const S = (inhoud) => svg(defs + inhoud);

  window.PROEFJES = [
    /* ===================================================== 1 */
    {
      id: 'rietje-appel', titel: 'Rietje door een appel',
      kort: 'Prik een plastic rietje dwars door een appel. De truc zit in je duim.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '5 minuten',
      nodig: ['een appel', 'een paar stevige plastic rietjes (geen papier)', 'een glas om de appel op te leggen'],
      stappen: [
        'Leg de appel op het glas. Zo prik je niet in je hand.',
        'Pak een rietje vast en prik zonder duim op het gat in de appel. Kijk wat er gebeurt.',
        'Pak een nieuw rietje. Zet nu je duim stevig op het bovenste gat.',
        'Stoot het rietje snel en recht in de appel.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je duim op het rietje zit?',
        opties: [
          { t: 'Het rietje knikt, net als zonder duim.', fb: 'Zonder duim knikt het rietje inderdaad. Maar met je duim erop zit er iets in het rietje dat helpt.' },
          { t: 'Het rietje gaat door de appel heen.', goed: true, fb: 'Klopt. De lucht in het rietje kan er niet meer uit.' },
          { t: 'De appel springt in twee stukken.', fb: 'Nee, de appel blijft heel. Er komt alleen een gaatje in.' }
        ]
      },
      zie: 'Met je duim erop gaat het rietje dwars door de appel. Er zit daarna een propje appel in het rietje.',
      waarom: 'Je duim sluit de lucht in het rietje op. Die lucht kan nergens heen. Als het rietje de appel raakt, wordt de lucht een beetje samengeperst. De druk in het rietje stijgt. Die lucht duwt de wand van het rietje naar buiten. Daardoor kan het rietje niet knikken. Het gedraagt zich als een stevige buis.',
      dieper: 'Een dunne buis knikt (bezwijkt) als de wand naar binnen kan klappen. Een overdruk binnenin werkt dat tegen, net als bij een opgepompte fietsband. Ook de snelheid helpt: bij een snelle stoot blijft de appel door zijn traagheid liggen.',
      misvatting: 'Vaak hoor je: "Het gaat om hard en snel duwen." Snelheid helpt wel, maar zonder duim knikt het rietje ook als je heel hard duwt. De opgesloten lucht is het geheim.',
      probeer: ['Werkt het ook met een aardappel?', 'Knip het rietje korter. Gaat het dan makkelijker?', 'Probeer een buigrietje met de knik in het midden.'],
      veilig: ['Houd je hand niet onder de appel.', 'Gebruik geen glazen of metalen rietjes.'],
      past: [['Druk', '../natuurkunde/druk.html'], ['Gaslab', '../natuurkunde/gaslab.html']],
      docent: 'Goedkoop en snel. Harde appels werken minder goed dan zachte. Mooie opener voor druk in gassen: laat eerst zonder duim proberen.',
      tek: {
        voor: S(tafel + glas(125, 160, 70, 52) + '<circle class="ap" cx="160" cy="128" r="36"/><path class="l dun" d="M160 92 q4 -10 12 -12"/>' +
          '<rect class="ri" x="155" y="18" width="10" height="62"/><ellipse class="hu" cx="160" cy="16" rx="13" ry="8"/>' + pijl(185, 30, 185, 70) + tekst(240, 40, 'duim erop', 'middle')),
        na: S(tafel + glas(125, 160, 70, 52) + '<circle class="ap" cx="160" cy="128" r="36"/><path class="l dun" d="M160 92 q4 -10 12 -12"/>' +
          '<rect class="ri" x="155" y="40" width="10" height="150"/><ellipse class="hu" cx="160" cy="38" rx="13" ry="8"/>' + tekst(250, 120, 'erdoorheen!'))
      },
      alt: { voor: 'Een appel op een glas. Erboven een rietje met een duim op het bovenste gat.', na: 'Het rietje steekt dwars door de appel tot in het glas.' }
    },
    /* ===================================================== 2 */
    {
      id: 'aardappel-balans', titel: 'Zwevende aardappelblokjes',
      kort: 'Een stokje met blokjes aardappel balanceert op één puntje en valt niet om.',
      vak: 'natuurkunde', onderwerp: 'Krachten', label: 'thuis', tijd: '10 minuten',
      nodig: ['een aardappel', 'een mes (laat een volwassene snijden)', 'een satéprikker', 'een tandenstoker', 'een fles of een halve aardappel als voet'],
      stappen: [
        'Snijd drie blokjes aardappel van ongeveer 2 cm.',
        'Prik één blokje in het midden op de tandenstoker. De punt van de tandenstoker steekt er onder uit.',
        'Breek de satéprikker in twee stukken. Prik ze schuin naar beneden in het middelste blokje, aan elke kant één.',
        'Prik aan het eind van elk schuin stokje een blokje.',
        'Zet de punt van de tandenstoker op de voet. Duw er zachtjes tegen.'
      ],
      voorspel: {
        vraag: 'Je duwt zachtjes tegen een van de blokjes. Wat gebeurt er?',
        opties: [
          { t: 'Alles valt van de voet af.', fb: 'Dat zou je verwachten bij zo’n klein puntje. Maar de blokjes hangen láger dan het puntje.' },
          { t: 'Het wiebelt en komt weer recht te staan.', goed: true, fb: 'Klopt. Het zwaartepunt ligt onder het steunpunt.' },
          { t: 'Het draait rond en blijft scheef staan.', fb: 'Nee, het komt terug in dezelfde stand.' }
        ]
      },
      zie: 'Het geheel wiebelt heen en weer en komt dan weer recht te hangen. Het lijkt te zweven.',
      waarom: 'Het zwaartepunt is het punt waar je de hele zwaartekracht kunt tekenen. De twee buitenste blokjes hangen laag. Daardoor ligt het zwaartepunt ónder het puntje van de tandenstoker. Duw je ertegen, dan gaat het zwaartepunt een beetje omhoog. De zwaartekracht trekt het weer terug naar de laagste plek. Dat heet een stabiel evenwicht.',
      dieper: 'Ligt het zwaartepunt boven het steunpunt, dan is het evenwicht labiel: één zetje en het valt om. Koorddansers gebruiken een lange stok die doorbuigt om hun zwaartepunt laag te krijgen.',
      misvatting: 'Vaak hoor je: "De blokjes houden elkaar in evenwicht, dus het moet precies gelijk zijn." Het gewicht hoeft niet precies gelijk te zijn. Het gaat erom dát het zwaartepunt onder het steunpunt ligt.',
      probeer: ['Zet de stokjes horizontaal in plaats van schuin. Wat gebeurt er nu?', 'Maak één kant zwaarder. Hoe gaat het geheel hangen?', 'Probeer het met twee vorken en een munt op de rand van een glas.'],
      veilig: ['Laat een volwassene de aardappel snijden.', 'Pas op met de scherpe punten van de stokjes.'],
      past: [['Krachten tekenen (zwaartepunt)', '../natuurkunde/krachten/krachten-tekenen.html'], ['Hefbomen en katrollen', '../natuurkunde/hefbomen-katrollen.html']],
      docent: 'Laat leerlingen het zwaartepunt aanwijzen en intekenen. Goede brug naar stabiel en labiel evenwicht.',
      tek: {
        voor: S(tafel + '<rect class="bk" x="150" y="130" width="20" height="82"/><rect class="bl" x="148" y="60" width="24" height="24"/><line class="l" x1="160" y1="84" x2="160" y2="130"/><line class="l" x1="148" y1="76" x2="66" y2="176"/><line class="l" x1="172" y1="76" x2="254" y2="176"/><rect class="bl" x="50" y="175" width="24" height="24"/><rect class="bl" x="246" y="175" width="24" height="24"/>' + tekst(160, 30, 'puntje op de voet')),
        na: S(tafel + '<rect class="bk" x="150" y="130" width="20" height="82"/><g transform="rotate(10 160 130)"><rect class="bl" x="148" y="60" width="24" height="24"/><line class="l" x1="160" y1="84" x2="160" y2="130"/><line class="l" x1="148" y1="76" x2="66" y2="176"/><line class="l" x1="172" y1="76" x2="254" y2="176"/><rect class="bl" x="50" y="175" width="24" height="24"/><rect class="bl" x="246" y="175" width="24" height="24"/><circle class="acf" cx="160" cy="149" r="5"/></g>' + tekst(250, 110, 'zwaartepunt Z') + '<line class="ac dun" x1="210" y1="116" x2="162" y2="146"/>' + tekst(160, 30, 'wiebelt terug'))
      },
      alt: { voor: 'Een blokje met een tandenstoker eronder op een voet. Twee schuine stokjes met aan het eind een blokje.', na: 'Het geheel staat schuin en wiebelt terug. Het zwaartepunt ligt onder het puntje.' }
    },
    /* ===================================================== 3 */
    {
      id: 'rookwaterval', titel: 'Rookwaterval',
      kort: 'Rook die naar beneden stroomt als een waterval. Rook stijgt toch altijd op?',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'begeleiding', tijd: '10 minuten',
      nodig: ['een vel papier (A5)', 'een potlood', 'plakband', 'een hoog glas', 'een pincet of klemmetje', 'een aansteker', 'een bakje water om te doven'],
      stappen: [
        'Rol het papier strak om het potlood. Plak het vast en trek het potlood eruit. Je hebt nu een buisje.',
        'Klem het buisje schuin vast met de pincet. Het onderste eind hangt in het glas, het bovenste eind steekt omhoog.',
        'Steek de bovenkant van het buisje aan. Blaas het vlammetje uit zodat het alleen smeult.',
        'Kijk naar het onderste eind van het buisje.'
      ],
      voorspel: {
        vraag: 'Waar gaat de rook naartoe die onderaan uit het buisje komt?',
        opties: [
          { t: 'Omhoog, zoals rook altijd doet.', fb: 'Warme rook gaat omhoog. Maar deze rook heeft een lange weg door het buisje afgelegd.' },
          { t: 'Naar beneden, het glas in.', goed: true, fb: 'Klopt. De rook is afgekoeld en zwaar geworden.' },
          { t: 'Er komt onderaan geen rook uit.', fb: 'Er komt wel rook uit. Kijk goed: hij stroomt als een waterval.' }
        ]
      },
      zie: 'Uit het onderste eind valt witte rook langzaam het glas in. Het glas loopt vol met rook, alsof het water is.',
      waarom: 'Bij het smeulen ontstaan hete gassen met heel veel kleine deeltjes teer en roet. In het buisje koelen die gassen af. Koude rook vol deeltjes heeft een grotere dichtheid dan de lucht eromheen. Daardoor zakt de rook naar beneden, net als water.',
      dieper: 'Of iets stijgt of zakt, hangt af van de dichtheid ten opzichte van de omgeving. Warme lucht zet uit en wordt minder dicht; daarom stijgt rook boven een vuur. Afgekoelde rook met zwevende deeltjes is juist dichter dan lucht.',
      misvatting: 'Vaak hoor je: "Rook gaat altijd omhoog." Alleen hete rook stijgt. Koude rook kan juist laag blijven hangen, bijvoorbeeld bij een brand in een gebouw nadat de rook is afgekoeld.',
      probeer: ['Maak het buisje langer of korter. Stroomt er meer of minder rook naar beneden?', 'Zet het glas in koud water. Verandert de waterval?'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Doe het onder een afzuigkap of buiten zonder wind.', 'Adem de rook niet in.', 'Houd een bakje water klaar en doof het papier daarin.'],
      past: [['Gaslab', '../natuurkunde/gaslab.html'], ['Verbrandingslab', '../scheikunde/verbranding/']],
      docent: 'Werkt het best met dun printpapier en een strak gerold buisje. Wierookstokjes in een fles met een slangetje geven een rustiger effect. Brandmelders!',
      tek: {
        voor: S(tafel + glas(130, 110, 80, 102) + '<line class="pa" x1="200" y1="150" x2="270" y2="40"/>' + '<path class="l dun" d="M268 44 l-12 -6 M268 44 l6 -12"/>' + tekst(90, 40, 'papieren buisje')),
        na: S(tafel + glas(130, 110, 80, 102) + '<path class="rk" d="M140 205 q30 -15 60 0 q-6 -30 -25 -40 q-20 10 -35 40z"/>' +
          '<path class="rk" d="M198 152 q-10 15 -18 30 q8 -5 10 -20z"/>' + '<line class="pa" x1="200" y1="150" x2="270" y2="40"/>' +
          '<path class="rk" d="M270 38 q-6 -14 4 -26 q8 12 -4 26z"/>' + pijl(185, 165, 175, 195) + tekst(80, 60, 'rook zakt naar beneden'))
      },
      alt: { voor: 'Een schuin papieren buisje met het onderste eind in een leeg glas.', na: 'Uit het buisje valt rook het glas in en vult de bodem.' }
    },
    /* ===================================================== 4 */
    {
      id: 'omkerende-tekening', titel: 'Een glas water draait de tekening om',
      kort: 'Zet een glas voor een tekening en giet het vol. Ineens kijkt de tekening de andere kant op.',
      vak: 'natuurkunde', onderwerp: 'Licht', label: 'thuis', tijd: '5 minuten',
      nodig: ['een rond glas met rechte wanden', 'water', 'een tekening van een pijl of een poppetje dat naar één kant kijkt'],
      stappen: [
        'Zet de tekening rechtop, bijvoorbeeld tegen een boek.',
        'Zet het lege glas ongeveer 10 cm vóór de tekening.',
        'Kijk door het glas naar de tekening.',
        'Giet het glas langzaam vol met water en blijf kijken.'
      ],
      voorspel: {
        vraag: 'Wat zie je als het glas vol water zit?',
        opties: [
          { t: 'De tekening wordt alleen groter.', fb: 'Dichtbij wordt de tekening inderdaad groter. Maar op 10 cm afstand gebeurt er nog iets.' },
          { t: 'Links en rechts zijn omgedraaid.', goed: true, fb: 'Klopt. Het glas water werkt als een lens.' },
          { t: 'De tekening staat op zijn kop.', fb: 'Bijna: alleen links en rechts draaien om. Boven en onder blijven hetzelfde, want het glas is van boven naar beneden recht.' }
        ]
      },
      zie: 'Waar water zit, wijst de pijl de andere kant op. Boven het water blijft de tekening gewoon.',
      waarom: 'Een rond glas met water is een bolle lens. Lichtstralen breken als ze van lucht in water gaan en weer terug. De stralen van de linkerkant van de tekening buigen naar het midden, kruisen elkaar en komen rechts bij je oog aan. Daardoor zie je links en rechts omgedraaid. Het glas is alleen van links naar rechts bol. Daarom draait boven en onder niet om.',
      dieper: 'Dit is een cilinderlens. Staat de tekening verder weg dan het brandpunt, dan zie je een omgekeerd beeld. Staat de tekening heel dicht bij het glas (binnen het brandpunt), dan zie je een vergroot, rechtop beeld, zoals bij een loep.',
      misvatting: 'Vaak hoor je: "Het water spiegelt de tekening." Er is geen spiegel. Het is breking van licht: het licht verandert van richting als het in een andere stof komt.',
      probeer: ['Schuif de tekening dichterbij en verder weg. Bij welke afstand draait het beeld om?', 'Gebruik een tekst. Kun je hem nog lezen?', 'Probeer een vierkante vaas. Werkt het dan ook?'],
      veilig: ['Gebruik een stevig glas en zet het niet op de rand van de tafel.'],
      past: [['Reflections (licht)', '../natuurkunde/reflections.html']],
      docent: 'Laat eerst voorspellen met de tekening heel dichtbij (vergroting) en daarna op afstand (omkering). Goed te koppelen aan lenzen en het brandpunt.',
      tek: {
        voor: S(tafel + '<rect class="pp" x="40" y="40" width="240" height="150"/>' + '<path class="ac" d="M120 120 h80 m-14 -12 l14 12 l-14 12"/>' + glas(120, 70, 80, 142) + tekst(160, 30, 'leeg glas')),
        na: S(tafel + '<rect class="pp" x="40" y="40" width="240" height="150"/>' + '<path class="ac" d="M120 90 h80 m-14 -12 l14 12 l-14 12"/>' + glas(120, 70, 80, 142, 0.6) +
          '<path class="ac" d="M200 150 h-80 m14 -12 l-14 12 l14 12"/>' + tekst(160, 30, 'glas met water'))
      },
      alt: { voor: 'Een pijl naar rechts op papier, met een leeg glas ervoor.', na: 'Boven het water wijst de pijl naar rechts. Door het water wijst de pijl naar links.' }
    },
    /* ===================================================== 5 */
    {
      id: 'kaars-onder-glas', titel: 'Kaars onder een glas',
      kort: 'Zet een glas over een brandende kaars in een bord water. Het water kruipt het glas in.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'begeleiding', tijd: '10 minuten',
      nodig: ['een diep bord', 'water met een paar druppels kleurstof', 'een waxinelichtje', 'een glas dat groter is dan het lichtje', 'lucifers of een aansteker'],
      stappen: [
        'Zet het waxinelichtje in het midden van het bord.',
        'Giet een laagje gekleurd water in het bord, ongeveer 1 cm.',
        'Steek het lichtje aan.',
        'Zet het glas rustig ondersteboven over het lichtje, met de rand in het water.',
        'Kijk naar de vlam en naar het water.'
      ],
      voorspel: {
        vraag: 'Wanneer stijgt het water het snelst in het glas?',
        opties: [
          { t: 'Langzaam en gelijkmatig, zolang de kaars brandt.', fb: 'Als het alleen om zuurstof ging, zou je dat verwachten. Kijk goed: het meeste gebeurt op een ander moment.' },
          { t: 'Vlak nadat de vlam uitgaat.', goed: true, fb: 'Klopt. Het gas in het glas koelt dan af.' },
          { t: 'Het water stijgt niet.', fb: 'Het water stijgt wel, en vrij snel.' }
        ]
      },
      zie: 'De vlam wordt kleiner en gaat uit. Vlak daarna kruipt het gekleurde water snel omhoog in het glas.',
      waarom: 'De vlam verwarmt de lucht in het glas. Warme lucht zet uit. Er ontsnapt een beetje lucht onder de rand door, soms zie je belletjes. Gaat de vlam uit, dan koelt het gas in het glas af. Het krimpt en de druk in het glas daalt. De luchtdruk buiten is nu groter. Die duwt het water het glas in.',
      dieper: 'Bij de verbranding wordt zuurstof omgezet in koolstofdioxide en waterdamp. Het aantal gasdeeltjes verandert daardoor maar een klein beetje. Waterdamp condenseert tegen het koude glas; dat helpt ook mee. De vlam dooft al als er nog ongeveer 15 procent zuurstof over is. Het water stijgt dus niet "precies 21 procent".',
      misvatting: 'Vaak hoor je: "De kaars verbruikt de zuurstof, en het water komt op de lege plek." Dat is niet de belangrijkste reden. Het meeste water stijgt pas als de vlam al uit is: door afkoeling.',
      probeer: ['Gebruik twee of drie lichtjes onder hetzelfde glas. Stijgt het water hoger? (Meer warmte, maar niet meer zuurstof!)', 'Zet het glas heel langzaam of juist snel over de vlam. Wat verandert er?'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Haren vast en geen loshangende mouwen.', 'Het glas kan warm worden. Laat het even afkoelen.'],
      past: [['Gaslab', '../natuurkunde/gaslab.html'], ['Verbrandingslab', '../scheikunde/verbranding/']],
      docent: 'Klassieke misconceptie, ook in schoolboeken. Laat leerlingen het moment van stijgen filmen met de telefoon (slow motion). Met meer kaarsjes stijgt het water hoger: een sterk argument tegen de zuurstofverklaring.',
      tek: {
        voor: S('<path class="l" d="M40 190 q120 40 240 0"/><rect class="w" x="50" y="186" width="220" height="12" rx="6"/>' + '<rect class="ka" x="148" y="168" width="24" height="20"/>' + vlam(160, 166) +
          glasOm(115, 70, 90, 122) + tekst(160, 50, 'glas over de vlam')),
        na: S('<path class="l" d="M40 190 q120 40 240 0"/><rect class="w" x="50" y="190" width="220" height="8" rx="4"/>' + '<rect class="w" x="118" y="150" width="84" height="40"/>' + '<rect class="ka" x="148" y="168" width="24" height="20"/>' +
          '<line class="l dun" x1="160" y1="166" x2="160" y2="158"/><path class="rk" d="M160 156 q-6 -12 2 -22 q6 10 -2 22z"/>' + glasOm(115, 70, 90, 122) + pijl(240, 175, 208, 160) + tekst(160, 50, 'vlam uit, water stijgt'))
      },
      alt: { voor: 'Een brandend lichtje in een bord met water, met een omgekeerd glas erover.', na: 'De vlam is uit. In het glas staat het water veel hoger dan in het bord.' }
    },
    /* ===================================================== 6 */
    {
      id: 'druppelmicroscoop', titel: 'Microscoop van één druppel',
      kort: 'Met een laserpen en één druppel slootwater zie je kleine beestjes groot op de muur.',
      vak: 'biologie', onderwerp: 'Cellen en microscoop', label: 'begeleiding', tijd: '15 minuten',
      nodig: ['een spuit zonder naald (apotheek)', 'slootwater of water waar een paar dagen hooi of gras in stond', 'een laserpen van klasse 2 (rood of groen)', 'twee stapels boeken of flessen om de spuit op te leggen', 'een witte muur en een donkere kamer'],
      stappen: [
        'Zuig wat slootwater op in de spuit.',
        'Leg de spuit tussen twee stapels boeken, met de punt naar beneden. Er moet een druppel aan de punt hangen.',
        'Maak de kamer donker. Zet de spuit ongeveer 2 meter van de muur.',
        'Schijn de laser opzij door de hangende druppel, richting de muur. Nooit naar iemands ogen.'
      ],
      voorspel: {
        vraag: 'Wat zie je op de muur?',
        opties: [
          { t: 'Een klein rood stipje.', fb: 'Zonder druppel wel. Maar de druppel doet iets met het licht.' },
          { t: 'Een grote lichte cirkel met bewegende vormpjes.', goed: true, fb: 'Klopt. De druppel werkt als een sterke lens.' },
          { t: 'Een regenboog.', fb: 'Een laser heeft maar één kleur. Een regenboog maak je met wit licht.' }
        ]
      },
      zie: 'Op de muur verschijnt een grote lichte cirkel. Daarin bewegen schaduwen van piepkleine diertjes en algen.',
      waarom: 'Een hangende druppel is bijna een bolletje. Een bolletje water is een heel sterke lens. Het laserlicht gaat door de druppel en waaiert daarna wijd uit. Alles wat in de druppel zit, geeft een schaduw. Op twee meter afstand is die schaduw honderden keren groter dan het echte diertje.',
      dieper: 'Hoe kleiner de druppel, hoe korter het brandpunt en hoe sterker de vergroting. Je ziet geen scherp microscoopbeeld maar een schaduwbeeld met lichte en donkere randen (diffractie). Antonie van Leeuwenhoek gebruikte in de 17e eeuw ook piepkleine bolletjes glas als lens.',
      misvatting: 'Vaak hoor je: "Dit is een echte microscoop." Het lijkt erop, maar je ziet schaduwen, geen scherp beeld. Kleuren en details van cellen zie je hier niet.',
      probeer: ['Vergelijk kraanwater, slootwater en water met hooi. Wat zie je?', 'Zet de spuit dichter bij de muur. Wordt het beeld groter of kleiner?'],
      veilig: ['Alleen een laserpen van klasse 1 of 2 (maximaal 1 milliwatt). Sterke lasers uit webshops kunnen je ogen blijvend beschadigen.', 'Schijn nooit in ogen of naar een spiegel.', 'Was je handen na het werken met slootwater.'],
      past: [],
      docent: 'Werkt goed als klassikale opener bij cellen en micro-organismen, en bij lenzen. Controleer de laserklasse op het typeplaatje. Hooi-infusie: een handje hooi in water, 3 tot 5 dagen laten staan.',
      tek: {
        voor: S('<rect class="pp" x="250" y="20" width="50" height="200"/>' + '<rect class="ri2" x="70" y="40" width="20" height="80"/><path class="l" d="M74 120 h12 l-4 14 h-4z"/>' + '<rect class="la" x="10" y="135" width="40" height="10" rx="3"/>' +
          tekst(80, 30, 'spuit') + tekst(30, 165, 'laser')),
        na: S('<rect class="pp" x="250" y="20" width="50" height="200"/>' + '<rect class="ri2" x="70" y="40" width="20" height="80"/><path class="l" d="M74 120 h12 l-4 14 h-4z"/><circle class="w" cx="80" cy="140" r="6"/>' +
          '<rect class="la" x="10" y="135" width="40" height="10" rx="3"/><line class="ls" x1="50" y1="140" x2="80" y2="140"/>' + '<path class="lsf" d="M84 140 L250 40 L250 220 z"/>' +
          '<circle class="l dun" cx="275" cy="80" r="6"/><path class="l dun" d="M268 130 q8 -10 16 0 q-8 10 -16 0"/><circle class="l dun" cx="280" cy="170" r="4"/>' + tekst(160, 232, 'schaduwbeelden op de muur'))
      },
      alt: { voor: 'Een spuit met een druppel, een laserpen ernaast en een witte muur.', na: 'Het laserlicht waaiert uit de druppel naar de muur. Op de muur zie je vormpjes.' }
    },
    /* ===================================================== 7 */
    {
      id: 'hevel', titel: 'Water dat over de rand klimt (hevel)',
      kort: 'Met een slangetje loopt een glas leeg in een ander glas, eerst omhoog en dan omlaag.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '5 minuten',
      nodig: ['twee glazen', 'water met een beetje kleurstof', 'een doorzichtig slangetje van ongeveer 50 cm', 'een stapel boeken'],
      stappen: [
        'Zet een vol glas op de boeken en een leeg glas op tafel.',
        'Vul het hele slangetje met water. Houd beide uiteinden dicht met je vingers.',
        'Steek één uiteinde in het hoge glas, onder water. Haal je vinger weg.',
        'Houd het andere uiteinde in het lage glas en laat los.'
      ],
      voorspel: {
        vraag: 'Wanneer stopt het water met stromen?',
        opties: [
          { t: 'Als het hoge glas leeg is of het water even hoog staat.', goed: true, fb: 'Klopt. Het water stroomt zolang de kant naar beneden langer is.' },
          { t: 'Meteen, want water stroomt niet omhoog.', fb: 'Het water gaat in het slangetje wel eerst een stukje omhoog. Het blijft stromen.' },
          { t: 'Nooit, het blijft rondstromen.', fb: 'Dan zou je energie uit het niets krijgen. Dat kan niet.' }
        ]
      },
      zie: 'Het water stroomt over de rand van het hoge glas naar het lage glas. Het stopt als de waterspiegels even hoog staan of het slangetje lucht zuigt.',
      waarom: 'In het slangetje hangt een aaneengesloten draad water. Aan de kant van het lage glas hangt meer water naar beneden dan aan de andere kant. Die zwaardere kant trekt de rest mee, net als een ketting die van een tafel glijdt. De luchtdruk duwt op beide wateroppervlakken en zorgt dat de waterdraad niet breekt.',
      dieper: 'De motor van een hevel is de zwaartekracht: het verschil in hoogte tussen de twee waterspiegels. Luchtdruk houdt de waterkolom heel; daarom werkt een waterhevel maar tot ongeveer 10 meter hoogte. Proeven laten zien dat een hevel met een samenhangende vloeistof zelfs in een vacuüm kan werken.',
      misvatting: 'Vaak hoor je: "De luchtdruk duwt het water erdoor." Luchtdruk helpt, maar duwt aan beide kanten even hard. Het hoogteverschil (de zwaartekracht) laat het water stromen.',
      probeer: ['Til het lage glas langzaam op. Wat gebeurt er als het hoger komt dan het andere glas?', 'Gebruik een dikker slangetje. Gaat het sneller?'],
      veilig: ['Zuig niet aan de slang als er iets anders dan schoon water in zit, zoals benzine of zeep.'],
      past: [['Druk', '../natuurkunde/druk.html']],
      docent: 'Toepassingen: aquarium leeghevelen, toilet, irrigatie. Laat leerlingen het lage glas optillen tot de stroming omkeert.',
      tek: {
        voor: S(tafel + '<rect class="bk" x="30" y="150" width="110" height="62"/>' + glas(50, 80, 70, 70, 0.85) + glas(200, 140, 70, 72) +
          '<path class="sl" d="M95 140 V55 Q95 35 140 35 Q235 35 235 70 V120"/>' + tekst(160, 228, 'slangetje vol water')),
        na: S(tafel + '<rect class="bk" x="30" y="150" width="110" height="62"/>' + glas(50, 80, 70, 70, 0.35) + glas(200, 140, 70, 72, 0.6) +
          '<path class="slw" d="M95 140 V55 Q95 35 140 35 Q235 35 235 70 V180"/>' + pijl(150, 22, 200, 22) + pijl(250, 80, 250, 120))
      },
      alt: { voor: 'Een vol glas hoog op boeken, een leeg glas laag op tafel en een slangetje tussen beide.', na: 'Het water stroomt door het slangetje van het hoge naar het lage glas.' }
    },
    /* ===================================================== 8 */
    {
      id: 'fles-rietje', titel: 'Fles optillen met een rietje',
      kort: 'Til een flesje op met alleen een rietje. Het rietje raakt de fles alleen aan de binnenkant.',
      vak: 'natuurkunde', onderwerp: 'Krachten', label: 'thuis', tijd: '5 minuten',
      nodig: ['een leeg flesje met een smalle hals', 'een plastic rietje (geen buigrietje)'],
      stappen: [
        'Vouw het rietje op een derde van de lengte dubbel. Het korte stuk klapt een beetje open.',
        'Knijp het gevouwen stuk dicht en schuif het met de knik naar beneden in de fles.',
        'Laat los. Het korte stuk veert open tegen de schouder van de fles.',
        'Trek het rietje langzaam omhoog.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je het rietje optilt?',
        opties: [
          { t: 'Het rietje schiet uit de fles.', fb: 'Dat gebeurt als het korte stuk niet goed openveert. Bij een goede knik klemt het vast.' },
          { t: 'De fles komt mee omhoog.', goed: true, fb: 'Klopt. Het geknikte rietje klemt zich vast in de hals.' },
          { t: 'Het rietje breekt.', fb: 'Een leeg flesje is licht genoeg. Het rietje houdt het.' }
        ]
      },
      zie: 'Het rietje klemt zich vast in de hals. Je tilt de hele fles op.',
      waarom: 'Het korte stuk van het rietje veert open en drukt schuin tegen de binnenkant van de fles. Als je trekt, wordt het rietje in de smalle hals geklemd, als een wig. De wanden duwen hard terug op het rietje. Door die duwkracht ontstaat genoeg wrijving om de fles te dragen.',
      dieper: 'Wrijvingskracht hangt af van hoe hard twee oppervlakken tegen elkaar drukken. Een wig zet een kleine trekkracht om in een grote zijwaartse kracht. Zo werken ook pluggen in de muur.',
      misvatting: 'Vaak hoor je: "Het rietje zuigt zich vast." Er is geen zuigkracht. Het is een klemverbinding met wrijving.',
      probeer: ['Vouw het rietje op de helft. Werkt het dan nog?', 'Doe een beetje water in de fles. Hoeveel kan het rietje dragen?'],
      veilig: ['Gebruik een plastic fles, geen glas.'],
      past: [['Krachten tekenen', '../natuurkunde/krachten/krachten-tekenen.html']],
      docent: 'Leuk als raadsel bij wrijving en krachten tekenen: laat leerlingen de krachten op het rietje in de hals tekenen.',
      tek: {
        voor: S(tafel + '<path class="fl" d="M130 212 V110 Q130 90 150 80 V40 H170 V80 Q190 90 190 110 V212 Z"/>' + '<path class="ri3" d="M160 10 V70 L148 96"/>' + tekst(250, 60, 'rietje met knik')),
        na: S('<line class="l dun" x1="10" y1="230" x2="310" y2="230"/>' + '<g transform="translate(0 -30)"><path class="fl" d="M130 212 V110 Q130 90 150 80 V40 H170 V80 Q190 90 190 110 V212 Z"/>' + '<path class="ri3" d="M160 -10 V86 L136 104"/></g>' + pijl(220, 120, 220, 60) + tekst(255, 140, 'omhoog'))
      },
      alt: { voor: 'Een fles met een rietje dat geknikt in de hals steekt.', na: 'De fles hangt aan het rietje in de lucht.' }
    },
    /* ===================================================== 9 */
    {
      id: 'luiersneeuw', titel: 'Nepsneeuw uit een luier',
      kort: 'In een luier zitten korrels die veel water opnemen. Een theelepel wordt een berg sneeuw.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '10 minuten',
      nodig: ['een schone wegwerpluier', 'een schaar', 'een grote zak of bak', 'een glas', 'water', 'een theelepel', 'een beetje keukenzout'],
      stappen: [
        'Knip de luier open boven de bak. Haal de vulling eruit.',
        'Schud de vulling flink. Er vallen kleine witte korrels uit. Haal de pluizen eruit.',
        'Doe een theelepel korrels in een glas.',
        'Giet er langzaam een half glas water bij en wacht een halve minuut.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er met de korrels en het water?',
        opties: [
          { t: 'De korrels lossen op, zoals suiker.', fb: 'Het water verdwijnt wel, maar de korrels lossen niet op. Ze worden juist groter.' },
          { t: 'De korrels nemen al het water op en zwellen op.', goed: true, fb: 'Klopt. De korrels houden heel veel water vast.' },
          { t: 'De korrels zakken naar de bodem en er gebeurt niets.', fb: 'Kijk goed: na een halve minuut is er geen los water meer.' }
        ]
      },
      zie: 'Het water verdwijnt. Het glas zit vol met witte, koude vlokken die op sneeuw lijken. Je kunt het glas omdraaien zonder dat er iets uitloopt.',
      waarom: 'De korrels zijn natriumpolyacrylaat, een superabsorber. Dat is een polymeer: een stof van heel lange ketens die in een netwerk aan elkaar zitten. Watermoleculen worden in dat netwerk vastgehouden. Het netwerk zwelt op, maar lost niet op. Eén gram korrels kan honderden grammen zuiver water opnemen.',
      dieper: 'Aan de ketens zitten negatief geladen groepen met natriumionen ertussen. Water wil die ionen verdunnen en dringt het netwerk binnen (osmose). Strooi je zout op de sneeuw, dan is het water buiten al zout. Het netwerk geeft dan water af en de sneeuw wordt weer vloeibaar.',
      misvatting: 'Vaak hoor je: "Het water wordt bevroren tot sneeuw." Het voelt koud omdat er water verdampt, maar er is niets bevroren. Het water zit vast in een netwerk.',
      probeer: ['Strooi een snufje zout op de sneeuw. Wat gebeurt er?', 'Vergelijk kraanwater en gedestilleerd water. Welk neemt meer water op?'],
      veilig: ['Adem het poeder niet in en eet het niet.', 'Gooi de sneeuw bij het restafval, niet door de gootsteen of wc: dat geeft verstopping.'],
      past: [['Stoffenlab', '../scheikunde/stoffenlab.html?niveau=onder']],
      docent: 'Polymeerkorrels zijn ook los te koop als "instant snow". Mooi bij stofeigenschappen, polymeren en bij zouten (osmose).',
      tek: {
        voor: S(tafel + glas(120, 100, 80, 112) + '<g class="kr"><circle cx="140" cy="205" r="2.5"/><circle cx="150" cy="206" r="2.5"/><circle cx="160" cy="205" r="2.5"/><circle cx="170" cy="206" r="2.5"/><circle cx="180" cy="205" r="2.5"/><circle cx="155" cy="200" r="2.5"/><circle cx="165" cy="200" r="2.5"/></g>' +
          '<path class="l" d="M230 60 l-40 40"/><path class="w" d="M195 105 q-6 12 0 18 q6 -6 0 -18z"/>' + tekst(250, 50, 'water erbij')),
        na: S(tafel + glas(120, 100, 80, 112) + '<path class="sn" d="M124 210 V120 q8 -14 18 -6 q10 -12 20 -2 q10 -12 20 0 q10 -8 14 6 V210 z"/>' + tekst(160, 80, 'sneeuw!'))
      },
      alt: { voor: 'Een glas met een laagje witte korrels. Er wordt water bij gegoten.', na: 'Het glas zit vol met witte vlokken die op sneeuw lijken.' }
    },
    /* ===================================================== 10 */
    {
      id: 'homopolaire-motor', titel: 'Dansend koperdraadhart',
      kort: 'Een batterij, een magneet en een stukje koperdraad: het draadje gaat vanzelf draaien.',
      vak: 'natuurkunde', onderwerp: 'Elektriciteit en magnetisme', label: 'begeleiding', tijd: '15 minuten',
      nodig: ['een AA-batterij', 'een rond neodymiummagneetje met dezelfde doorsnede als de batterij', 'blank koperdraad (zonder laklaag), ongeveer 25 cm', 'een kniptang'],
      stappen: [
        'Zet de batterij met de minpool op het magneetje.',
        'Buig het koperdraad in de vorm van een hart. Maak in het midden bovenaan een kuiltje.',
        'Buig de twee uiteinden zo dat ze losjes langs de zijkant van het magneetje komen.',
        'Zet het kuiltje op de pluspool van de batterij. De uiteinden raken het magneetje net.'
      ],
      voorspel: {
        vraag: 'Wat doet het koperdraad?',
        opties: [
          { t: 'Het wordt een magneet en springt eraf.', fb: 'Koper is niet magnetisch. Er gebeurt iets anders.' },
          { t: 'Het gaat rond de batterij draaien.', goed: true, fb: 'Klopt. Je hebt een elektromotor gebouwd.' },
          { t: 'Er gebeurt niets, er is geen schakelaar.', fb: 'De stroomkring is gesloten zodra het draad de batterij en de magneet raakt.' }
        ]
      },
      zie: 'Het draadhartje begint te draaien rond de batterij, steeds sneller.',
      waarom: 'Er loopt stroom van de pluspool door het koperdraad naar het magneetje en zo naar de minpool. Het magneetje maakt een magnetisch veld. Een stroomdraad in een magnetisch veld krijgt een kracht: de lorentzkracht. Die kracht duwt het draad opzij, steeds in dezelfde draairichting. Daardoor draait het hart rond.',
      dieper: 'Dit heet een homopolaire motor (Faraday, 1821). De kracht staat loodrecht op de stroom en op het magnetisch veld. Draai je de magneet om, dan draait de motor de andere kant op. Omdat de kring bijna geen weerstand heeft, is dit eigenlijk kortsluiting: de stroom is groot.',
      misvatting: 'Vaak hoor je: "Het koper wordt door de magneet aangetrokken." Koper is niet magnetisch. Het draad beweegt alleen omdat er stroom door loopt.',
      probeer: ['Draai het magneetje om. Welke kant draait het hart nu op?', 'Maak een andere vorm: een spiraal of een dubbel hart.'],
      veilig: ['Laat het niet lang aan staan: draad en batterij worden heet.', 'Neodymiummagneten zijn sterk en kunnen je vingers knellen. Houd ze bij kleine kinderen vandaan: inslikken is gevaarlijk.', 'Gebruik nooit een oplaadbare lithiumbatterij.'],
      past: [['Magnetismelab', '../natuurkunde/magnetismelab/'], ['Motorenlab', '../techniek/motorenlab/']],
      docent: 'Gebruik een alkalinebatterij. Het draad moet licht en symmetrisch zijn. Goede instap voor de lorentzkracht en de elektromotor (rechterhandregel in de bovenbouw).',
      tek: {
        voor: S(tafel + '<rect class="ma" x="140" y="196" width="40" height="16" rx="2"/>' + '<rect class="bt" x="145" y="96" width="30" height="100" rx="3"/><rect class="l" x="155" y="90" width="10" height="6"/>' +
          '<path class="cu" d="M160 88 C120 30 80 120 138 200 M160 88 C200 30 240 120 182 200"/>' + tekst(60, 180, 'magneet') + tekst(250, 140, 'koperdraad')),
        na: S(tafel + '<rect class="ma" x="140" y="196" width="40" height="16" rx="2"/>' + '<rect class="bt" x="145" y="96" width="30" height="100" rx="3"/><rect class="l" x="155" y="90" width="10" height="6"/>' +
          '<path class="cu" d="M160 88 C140 30 100 120 140 200 M160 88 C185 30 215 120 180 200"/>' + '<path class="ac" d="M80 150 q80 40 160 0" marker-end="url(#pijlpunt)"/>' + tekst(160, 30, 'het hart draait rond'))
      },
      alt: { voor: 'Een batterij op een magneetje, met een hartvormig koperdraad over de pluspool.', na: 'Het koperdraadhart draait rond de batterij.' }
    },
    /* ===================================================== 11 */
    {
      id: 'onzichtbaar-glas', titel: 'Glas dat verdwijnt in olie',
      kort: 'Een glazen staafje is goed te zien in water, maar in olie verdwijnt het bijna helemaal.',
      vak: 'natuurkunde', onderwerp: 'Licht', label: 'thuis', tijd: '5 minuten',
      nodig: ['twee glazen', 'water', 'zonnebloemolie of babyolie', 'een glazen roerstaafje of een klein glazen potje van hittebestendig glas'],
      stappen: [
        'Vul het ene glas met water en het andere met olie.',
        'Zet het staafje in het water. Kijk ernaar.',
        'Zet het staafje daarna in de olie. Kijk weer.'
      ],
      voorspel: {
        vraag: 'Hoe ziet het staafje eruit in de olie?',
        opties: [
          { t: 'Net zo goed zichtbaar als in water.', fb: 'In water zie je de randen goed. In olie gebeurt er iets anders.' },
          { t: 'Het deel in de olie is bijna onzichtbaar.', goed: true, fb: 'Klopt. Het licht ‘merkt’ het verschil tussen glas en olie bijna niet.' },
          { t: 'Het staafje lijkt dubbel zo dik.', fb: 'Dat zie je soms bij een rond glas met water. In olie verdwijnt het juist.' }
        ]
      },
      zie: 'In water zie je het staafje duidelijk, met een knik bij het wateroppervlak. In de olie verdwijnt het deel onder het oppervlak bijna.',
      waarom: 'Je ziet een doorzichtig voorwerp alleen doordat licht bij de rand van richting verandert of terugkaatst. Dat gebeurt als licht van de ene stof in een andere gaat en de lichtsnelheid daar anders is. In olie en in glas gaat licht bijna even snel. Het licht buigt daarom niet af bij de rand. Er is geen rand meer te zien.',
      dieper: 'De brekingsindex geeft aan hoeveel langzamer licht in een stof gaat. Water: 1,33. Zonnebloemolie en borosilicaatglas (zoals Pyrex): allebei ongeveer 1,47. Gelijke brekingsindex betekent geen breking en bijna geen terugkaatsing.',
      misvatting: 'Vaak hoor je: "De olie lost het glas op." Het glas is er gewoon nog; haal het eruit en je ziet het weer.',
      probeer: ['Probeer verschillende soorten glas. Verdwijnt elk glas even goed?', 'Wat zie je met glycerol uit de apotheek?'],
      veilig: ['Werk boven een dienblad; olie is glad als het op de vloer valt.'],
      past: [['Reflections (licht)', '../natuurkunde/reflections.html']],
      docent: 'Borosilicaatglas werkt beter dan gewoon vensterglas (n ≈ 1,52). Mooie opstap naar breking en de brekingsindex.',
      tek: {
        voor: S(tafel + glas(50, 90, 90, 122, 0.75) + '<text class="tx" x="95" y="232" text-anchor="middle">water</text>' + '<line class="st" x1="80" y1="70" x2="105" y2="200"/>' +
          glas(180, 90, 90, 122, 0.75, '') + '<rect class="ol" x="183" y="121" width="84" height="88"/>' + tekst(225, 232, 'olie') + '<line class="st" x1="210" y1="70" x2="218" y2="112"/>' + tekst(225, 50, 'staafje er nog niet in')),
        na: S(tafel + glas(50, 90, 90, 122, 0.75) + '<text class="tx" x="95" y="232" text-anchor="middle">water</text>' + '<line class="st" x1="80" y1="70" x2="88" y2="121"/><line class="st" x1="92" y1="121" x2="108" y2="200"/>' +
          glas(180, 90, 90, 122, 0.75) + '<rect class="ol" x="183" y="121" width="84" height="88"/>' + tekst(225, 232, 'olie') + '<line class="st" x1="210" y1="70" x2="216" y2="121"/><line class="st fade" x1="216" y1="121" x2="235" y2="200"/>' + tekst(225, 50, 'verdwenen!'))
      },
      alt: { voor: 'Een glas water met een staafje erin en een glas olie.', na: 'In de olie is het staafje onder het oppervlak bijna niet te zien.' }
    },
    /* ===================================================== 12 */
    {
      id: 'citroenbatterij', titel: 'Klokje op citroenen',
      kort: 'Twee citroenhelften, koper en zink laten een klokje lopen.',
      vak: 'scheikunde', onderwerp: 'Elektrochemie', label: 'thuis', tijd: '15 minuten',
      nodig: ['een citroen, in tweeën gesneden', 'twee koperen strips of muntjes van 5 eurocent', 'twee zinken strips of verzinkte spijkers', 'drie snoertjes met krokodillenklemmen', 'een klein LCD-klokje of rekenmachientje zonder batterij'],
      stappen: [
        'Steek in elke citroenhelft een koperen en een zinken strip. Ze mogen elkaar niet raken.',
        'Verbind het zink van de eerste helft met het koper van de tweede helft.',
        'Verbind het overgebleven koper met de plus van het klokje.',
        'Verbind het overgebleven zink met de min van het klokje.'
      ],
      voorspel: {
        vraag: 'Waar komt de energie voor het klokje vandaan?',
        opties: [
          { t: 'Uit het citroensap: daar zit elektriciteit in.', fb: 'In citroensap zit geen opgeslagen elektriciteit. Het sap helpt wel, maar het levert de energie niet.' },
          { t: 'Uit het zink dat reageert.', goed: true, fb: 'Klopt. Het zink geeft elektronen af. Het sap laat ionen bewegen.' },
          { t: 'Uit het koper dat smelt.', fb: 'Het koper blijft heel. Er reageert iets anders.' }
        ]
      },
      zie: 'Het klokje gaat lopen. Met één citroenhelft lukt het meestal niet; met twee in serie wel.',
      waarom: 'Zink geeft gemakkelijk elektronen af. Die elektronen gaan door de draad naar het koper. Daar nemen deeltjes uit het zure citroensap (H⁺-ionen) de elektronen op. Er loopt dus een elektronenstroom door het klokje. Het citroensap is de elektrolyt: het geleidt stroom doordat er ionen in bewegen. Twee citroenhelften in serie geven samen een hogere spanning.',
      dieper: 'Halfreacties: Zn → Zn²⁺ + 2e⁻ (negatieve pool) en 2H⁺ + 2e⁻ → H₂ (aan het koper, positieve pool). Eén cel geeft ongeveer 0,9 V; het klokje heeft ongeveer 1,5 V nodig. De stroom is heel klein, daarom werkt een lampje meestal niet.',
      misvatting: 'Vaak hoor je: "De citroen is de batterij." De energie komt uit het zink dat oplost. Met een aardappel, azijn of zout water werkt het ook.',
      probeer: ['Vervang de citroen door een aardappel of een bakje azijn.', 'Meet de spanning met een multimeter bij één, twee en drie helften.', 'Gebruik twee keer koper. Werkt het dan nog?'],
      veilig: ['Eet de citroen daarna niet op: er zit opgelost zink in.'],
      past: [['Elektrochemielab', '../scheikunde/elektrochemielab/']],
      docent: 'Laat leerlingen met de multimeter variëren: welk metaalpaar, welke elektrolyt, hoeveel cellen. Mooie onderzoeksopdracht.',
      tek: {
        voor: S(tafel + '<path class="ci" d="M40 210 a50 34 0 0 1 100 0z"/><path class="ci" d="M180 210 a50 34 0 0 1 100 0z"/>' +
          '<rect class="cuf" x="60" y="150" width="10" height="45"/><rect class="zn" x="105" y="150" width="10" height="45"/><rect class="cuf" x="200" y="150" width="10" height="45"/><rect class="zn" x="245" y="150" width="10" height="45"/>' +
          '<rect class="kl" x="130" y="30" width="60" height="44" rx="6"/><rect class="l dun" x="138" y="40" width="44" height="20"/>' + tekst(65, 145, 'Cu') + tekst(110, 145, 'Zn') + tekst(205, 145, 'Cu') + tekst(250, 145, 'Zn')),
        na: S(tafel + '<path class="ci" d="M40 210 a50 34 0 0 1 100 0z"/><path class="ci" d="M180 210 a50 34 0 0 1 100 0z"/>' +
          '<rect class="cuf" x="60" y="150" width="10" height="45"/><rect class="zn" x="105" y="150" width="10" height="45"/><rect class="cuf" x="200" y="150" width="10" height="45"/><rect class="zn" x="245" y="150" width="10" height="45"/>' +
          '<path class="dr" d="M110 150 Q155 110 205 150"/><path class="dr" d="M65 150 Q65 60 130 55"/><path class="dr" d="M250 150 Q250 60 190 55"/>' +
          '<rect class="kl" x="130" y="30" width="60" height="44" rx="6"/><rect class="l dun" x="138" y="40" width="44" height="20"/><text class="tx" x="160" y="56" text-anchor="middle">12:00</text>')
      },
      alt: { voor: 'Twee citroenhelften met elk een koperen en een zinken strip, en een klokje.', na: 'De strips zijn met draadjes in serie verbonden. Het klokje geeft de tijd aan.' }
    },
    /* ===================================================== 13 */
    {
      id: 'droog-onder-water', titel: 'Droog papier onder water',
      kort: 'Duw een glas met een papiertje erin onder water. Het papier blijft droog.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '5 minuten',
      nodig: ['een grote bak of gootsteen met water', 'een glas', 'een papieren zakdoekje'],
      stappen: [
        'Prop het zakdoekje stevig in de bodem van het glas, zodat het niet valt.',
        'Draai het glas ondersteboven.',
        'Duw het glas recht naar beneden in het water, tot de bodem van de bak.',
        'Til het glas recht omhoog en voel aan het papier.'
      ],
      voorspel: {
        vraag: 'Hoe is het papier als je het glas eruit haalt?',
        opties: [
          { t: 'Kletsnat.', fb: 'Dat gebeurt als je het glas schuin houdt. Houd je het recht, dan is er iets dat het water tegenhoudt.' },
          { t: 'Droog.', goed: true, fb: 'Klopt. De lucht in het glas houdt het water tegen.' },
          { t: 'Alleen de onderkant is nat.', fb: 'Het water komt maar een klein stukje het glas in en bereikt het papier niet.' }
        ]
      },
      zie: 'Het papier is helemaal droog. Kijk je van opzij, dan zie je dat het water maar een klein stukje het glas in komt.',
      waarom: 'Het glas zit vol lucht. Die lucht kan er niet uit, want lucht is lichter dan water en blijft boven in het glas. Lucht neemt ruimte in. Het water kan dus niet bij het papier komen. De lucht wordt wel een klein beetje samengeperst. Daarom komt het water een paar millimeter naar binnen.',
      dieper: 'Hoe dieper je het glas duwt, hoe groter de waterdruk en hoe meer de lucht wordt samengeperst (wet van Boyle). Zo werkt ook een duikerklok, waarmee vroeger onder water werd gewerkt.',
      misvatting: 'Vaak hoor je: "Het glas is leeg." Het glas is niet leeg: het zit vol lucht. Dat is precies waarom het werkt.',
      probeer: ['Houd het glas onder water een beetje schuin. Wat zie je ontsnappen?', 'Plak een strookje papier aan de binnenkant om te zien hoe ver het water komt bij verschillende diepten.'],
      veilig: ['Gebruik een stevig glas of een doorzichtige plastic beker.'],
      past: [['Gaslab', '../natuurkunde/gaslab.html'], ['Druk', '../natuurkunde/druk.html']],
      docent: 'In het filmpje wordt een bankbiljet gebruikt; een zakdoekje werkt net zo goed. Laat leerlingen met een groot doorzichtig glas het waterniveau binnen meten.',
      tek: {
        voor: S('<rect class="w" x="40" y="110" width="240" height="100"/><path class="l" d="M40 60 V210 H280 V60"/>' + glasOm(125, 20, 70, 70) + '<path class="pz" d="M130 24 q30 20 60 0 v18 q-30 12 -60 0z"/>' + pijl(240, 30, 240, 80)),
        na: S('<rect class="w" x="40" y="110" width="240" height="100"/><path class="l" d="M40 60 V210 H280 V60"/>' + '<rect class="lu" x="128" y="122" width="64" height="78"/><rect class="w" x="128" y="190" width="64" height="12"/>' +
          glasOm(125, 120, 70, 82) + '<path class="pz" d="M130 124 q30 20 60 0 v18 q-30 12 -60 0z"/>' + tekst(160, 100, 'lucht houdt water tegen'))
      },
      alt: { voor: 'Een omgekeerd glas met een papiertje in de bodem boven een bak water.', na: 'Het glas staat onder water. Binnenin zit lucht en het papier is droog.' }
    },
    /* ===================================================== 14 */
    {
      id: 'ballon-plakband', titel: 'Prikken zonder knal',
      kort: 'Prik in een waterballon zonder dat hij knapt. Er spuit een mooie straal uit.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '10 minuten',
      nodig: ['een ballon', 'water', 'doorzichtig plakband', 'een satéprikker of punaise', 'een bak of buiten'],
      stappen: [
        'Vul de ballon met water en knoop hem dicht.',
        'Plak twee stukjes plakband als een kruis op de ballon.',
        'Prik precies in het midden van het kruis.',
        'Trek de prikker er weer uit.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je in het plakband prikt?',
        opties: [
          { t: 'De ballon knapt en alles is nat.', fb: 'Zonder plakband wel. Het plakband verandert iets aan het rubber.' },
          { t: 'Er komt een gaatje met een waterstraal.', goed: true, fb: 'Klopt. Het plakband houdt het rubber rond het gaatje vast.' },
          { t: 'Er komt helemaal geen water uit.', fb: 'Er zit een gaatje en de ballon knijpt het water eruit.' }
        ]
      },
      zie: 'De ballon knapt niet. Uit het gaatje spuit een heldere straal water. De ballon loopt langzaam leeg.',
      waarom: 'Het rubber van een ballon staat strak gespannen. Maak je een gaatje, dan trekt het rubber aan alle kanten aan de rand. Het gaatje scheurt dan in een flits verder en de ballon knapt. Plakband zit vast op het rubber en houdt de rand van het gaatje bij elkaar. De scheur kan niet groeien. Het rubber knijpt het water er wel uit: dat geeft de straal.',
      dieper: 'Een scheur groeit als de spanning aan de punt van de scheur groot genoeg is. Plakband verdeelt die spanning over een groter oppervlak. De straal is glad en helder als het water rustig stroomt (laminaire stroming).',
      misvatting: 'Vaak hoor je: "Het plakband maakt de ballon sterker." Het rubber wordt niet sterker. Het plakband zorgt alleen dat een gaatje niet verder kan scheuren.',
      probeer: ['Probeer het ook met een ballon vol lucht. Hoor je hem leeglopen?', 'Prik twee gaatjes op verschillende hoogte. Welke straal spuit het verst?'],
      veilig: ['Doe het buiten of boven een bak.', 'Gooi de restjes ballon weg: ze zijn gevaarlijk voor kleine kinderen en dieren.'],
      past: [['Druk', '../natuurkunde/druk.html']],
      docent: 'Ook leuk met een met lucht gevulde ballon en een satéprikker door de dikke uiteinden (bij de knoop en tegenover de knoop), waar het rubber minder gespannen is.',
      tek: {
        voor: S('<path class="l" d="M30 210 q130 30 260 0"/><path class="bal" d="M160 70 C230 70 240 190 160 196 C80 190 90 70 160 70z"/>' +
          '<rect class="pb" x="135" y="100" width="50" height="12" transform="rotate(35 160 106)"/><rect class="pb" x="135" y="100" width="50" height="12" transform="rotate(-35 160 106)"/>' + '<line class="l" x1="230" y1="40" x2="172" y2="100"/>' + tekst(250, 30, 'prikker')),
        na: S('<path class="l" d="M30 210 q130 30 260 0"/><path class="bal" d="M160 80 C225 80 235 190 160 196 C85 190 95 80 160 80z"/>' +
          '<rect class="pb" x="135" y="104" width="50" height="12" transform="rotate(35 160 110)"/><rect class="pb" x="135" y="104" width="50" height="12" transform="rotate(-35 160 110)"/>' +
          '<path class="str" d="M160 108 Q190 30 290 50"/>' + tekst(80, 40, 'geen knal, wel een straal'))
      },
      alt: { voor: 'Een waterballon met een kruis van plakband en een prikker erboven.', na: 'Uit het gaatje in het plakband spuit een boog water.' }
    },
    /* ===================================================== 15 */
    {
      id: 'ballon-vergrootglas', titel: 'Ballon in de brandende zon',
      kort: 'Richt zonlicht met een vergrootglas op een ballon. Waar zit water in, daar knapt hij niet.',
      vak: 'natuurkunde', onderwerp: 'Warmte', label: 'begeleiding', tijd: '10 minuten',
      nodig: ['twee ballonnen (liefst donker)', 'een beetje water', 'een vergrootglas', 'een zonnige dag'],
      stappen: [
        'Blaas één ballon op zonder water.',
        'Doe in de andere ballon eerst een flinke scheut water. Blaas hem daarna op.',
        'Houd de ballon met lucht in de zon. Maak met het vergrootglas een klein fel stipje op het rubber.',
        'Doe hetzelfde bij de onderkant van de ballon met water, precies waar het water zit.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er met de ballon met water als het stipje op het water staat?',
        opties: [
          { t: 'Hij knapt nog sneller.', fb: 'Water neemt juist warmte op. Probeer het eerst met de ballon zonder water: die knapt snel.' },
          { t: 'Hij knapt niet.', goed: true, fb: 'Klopt. Het water voert de warmte af.' },
          { t: 'Het water gaat koken.', fb: 'Daarvoor is de warmte van één stipje veel te klein in zoveel water.' }
        ]
      },
      zie: 'De ballon met alleen lucht knapt na een paar seconden. De ballon met water blijft heel zolang het stipje op het water staat.',
      waarom: 'Het vergrootglas bundelt het zonlicht op één klein plekje. Daar wordt het rubber heel heet en zwak; de ballon knapt. Zit er water achter het rubber, dan neemt het water de warmte op. Water kan veel warmte opnemen voordat het warm wordt. Het warme water stroomt ook weg en er komt koeler water voor in de plaats. Het rubber blijft daardoor koel genoeg.',
      dieper: 'Water heeft een grote soortelijke warmte: 4,18 J per gram per graad. Rubber en lucht warmen veel sneller op. Met hetzelfde idee kun je water koken in een papieren bekertje: het papier verbrandt niet zolang er water in zit.',
      misvatting: 'Vaak hoor je: "Het water maakt het rubber dikker." Het rubber is even dik. Het water voert de warmte af.',
      probeer: ['Probeer een lichte en een donkere ballon. Welke knapt sneller?', 'Meet hoe lang het duurt bij verschillende afstanden van het vergrootglas.'],
      veilig: ['Kijk nooit door het vergrootglas naar de zon.', 'Richt het stipje nooit op huid, kleding, droog gras of papier.', 'Doe het met een volwassene erbij.'],
      past: [['Materialenlab', '../natuurkunde/materialenlab.html']],
      docent: 'Koppeling met soortelijke warmte en warmtetransport (stroming). Werkt het best in de zomer rond het middaguur.',
      tek: {
        voor: S('<circle class="zon" cx="40" cy="40" r="18"/>' + '<path class="bal2" d="M200 60 C270 60 280 180 200 186 C120 180 130 60 200 60z"/>' + '<path class="w" d="M138 150 Q200 200 262 150 Q258 182 200 186 Q142 182 138 150z"/>' +
          '<ellipse class="lens" cx="110" cy="110" rx="8" ry="30"/>' + '<path class="lsf" d="M58 50 L110 82 L110 138 L58 70z"/>' + tekst(200, 225, 'ballon met een laagje water')),
        na: S('<circle class="zon" cx="40" cy="40" r="18"/>' + '<path class="bal2" d="M200 60 C270 60 280 180 200 186 C120 180 130 60 200 60z"/>' + '<path class="w" d="M138 150 Q200 200 262 150 Q258 182 200 186 Q142 182 138 150z"/>' +
          '<ellipse class="lens" cx="110" cy="130" rx="8" ry="30"/>' + '<path class="lsf" d="M110 102 L160 168 L110 158z"/><circle class="acf" cx="160" cy="168" r="4"/>' + '<path class="ac dun" d="M175 172 q15 6 30 0 q15 -6 30 0"/>' + tekst(200, 225, 'heel: water voert de warmte af'))
      },
      alt: { voor: 'De zon, een vergrootglas en een ballon met onderin een laagje water.', na: 'Het lichtstipje staat op het water in de ballon. De ballon blijft heel.' }
    },
    /* ===================================================== 16 */
    {
      id: 'hologrampiramide', titel: '"Hologram" op je telefoon',
      kort: 'Een piramide van doorzichtig plastic op je telefoon laat een figuur in de lucht zweven.',
      vak: 'natuurkunde', onderwerp: 'Licht', label: 'thuis', tijd: '20 minuten',
      nodig: ['doorzichtig stevig plastic (deksel van een cd-doosje of overheadsheet)', 'papier, potlood en liniaal', 'een schaar of hobbymes (laat een volwassene snijden)', 'plakband', 'een telefoon met een "hologram-video" (zoek op "hologram pyramid video")'],
      stappen: [
        'Teken op papier een trapezium: bovenkant 1 cm, onderkant 6 cm, hoogte 3,5 cm.',
        'Leg het plastic erop en knip of snijd vier van deze trapezia.',
        'Plak de schuine zijden aan elkaar tot een piramide zonder punt.',
        'Start de video, maak de kamer donker en zet de piramide met de kleine opening op het midden van het scherm.',
        'Kijk van opzij in de piramide.'
      ],
      voorspel: {
        vraag: 'Wat maakt het beeld dat je in de piramide ziet?',
        opties: [
          { t: 'Een echt driedimensionaal hologram.', fb: 'Het lijkt zo, maar het is een slimme spiegeltruc.' },
          { t: 'Weerkaatsing van het telefoonscherm in het schuine plastic.', goed: true, fb: 'Klopt. Elk vlak werkt als een doorzichtige spiegel.' },
          { t: 'Het plastic gaat zelf licht geven.', fb: 'Plastic geeft geen licht. Al het licht komt van het scherm.' }
        ]
      },
      zie: 'In de piramide lijkt een figuur te zweven. Je kunt er van vier kanten naar kijken.',
      waarom: 'Op het scherm staat het filmpje vier keer, aan elke kant één keer. Elk plastic vlak staat schuin, ongeveer onder 45 graden. Een deel van het licht kaatst op het plastic terug, naar je oog. Je hersenen denken dat het licht recht uit de piramide komt. Daarom zie je het figuurtje in de lucht hangen. Omdat het plastic doorzichtig is, zie je de achtergrond er ook doorheen.',
      dieper: 'Deze truc heet Pepper’s ghost (19e eeuw). Theaters lieten zo "geesten" op het toneel verschijnen. Een echt hologram werkt heel anders: dat legt de lichtgolven zelf vast met laserlicht (interferentie).',
      misvatting: 'Vaak hoor je: "Je maakt een 3D-hologram." Het is geen hologram en ook niet echt 3D: je ziet vanaf elke kant een plat beeld.',
      probeer: ['Maak een grotere piramide voor een tablet (verdubbel alle maten).', 'Bekijk het in een lichte en in een donkere kamer. Waar zie je het beter, en waarom?'],
      veilig: ['Laat een volwassene het plastic snijden; de randen zijn scherp.'],
      past: [['Reflections (licht)', '../natuurkunde/reflections.html']],
      docent: 'Leuk als techniekopdracht met wiskunde (trapezium tekenen, hoeken meten). Koppel aan spiegelbeelden en de spiegelwet.',
      tek: {
        voor: S(tafel + '<rect class="tel" x="80" y="190" width="160" height="16" rx="4"/>' + '<path class="tr" d="M120 70 h80 l-35 55 h-10z"/>' + tekst(160, 50, 'vier plastic trapezia')),
        na: S('<rect x="0" y="0" width="320" height="240" class="donker"/>' + '<rect class="tel" x="80" y="190" width="160" height="16" rx="4"/>' + '<path class="tr2" d="M100 100 L150 186 H170 L220 100z"/><line class="tr2" x1="160" y1="100" x2="160" y2="186"/>' +
          '<ellipse class="gh" cx="160" cy="140" rx="16" ry="12"/><path class="gh" d="M148 150 q-4 14 2 22 M160 152 v20 M172 150 q4 14 -2 22"/>' + '<text class="txl" x="160" y="60" text-anchor="middle">een kwal zweeft in de piramide</text>')
      },
      alt: { voor: 'Een telefoon met daarboven een piramide van vier doorzichtige trapezia.', na: 'In een donkere kamer lijkt een kwal in de piramide op de telefoon te zweven.' }
    },
    /* ===================================================== 17 */
    {
      id: 'permanganaat-glycerol', titel: 'Vuur zonder lucifer',
      kort: 'Twee stoffen bij elkaar, even wachten… en dan vlam. Een demonstratie voor de docent.',
      vak: 'scheikunde', onderwerp: 'Reacties', label: 'docent', tijd: '10 minuten',
      nodig: ['kaliumpermanganaat (fijngemalen)', 'glycerol', 'een tegel of porseleinen schaal op een laag zand', 'een pipet', 'veiligheidsbril en handschoenen', 'zuurkast of buiten'],
      stappen: [
        'Werk in de zuurkast of buiten. Iedereen draagt een veiligheidsbril en staat op afstand.',
        'Maak met een spatel een klein bergje fijngemalen kaliumpermanganaat (ongeveer een halve theelepel) met een kuiltje erin.',
        'Druppel een paar druppels glycerol in het kuiltje.',
        'Ga achteruit en wacht.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er na het toevoegen van de glycerol?',
        opties: [
          { t: 'Meteen een harde knal.', fb: 'Er komt geen knal. De reactie begint langzaam.' },
          { t: 'Na een tijdje rook, daarna een paarse vlam.', goed: true, fb: 'Klopt. De reactie versnelt zichzelf door de warmte die vrijkomt.' },
          { t: 'Niets, glycerol brandt niet.', fb: 'Glycerol brandt wel, als er genoeg zuurstof is. Die levert het kaliumpermanganaat.' }
        ]
      },
      zie: 'Eerst gebeurt er niets. Na tien tot dertig seconden komt er rook af, het mengsel sist en dan verschijnt een vlam met een paarse gloed.',
      waarom: 'Kaliumpermanganaat is een sterke oxidator: het kan zuurstof leveren aan een brandstof. Glycerol is de brandstof. De reactie begint langzaam en geeft warmte af. Die warmte maakt de reactie sneller, en een snellere reactie geeft nog meer warmte. Zo wordt het mengsel vanzelf zo heet dat het vlam vat. De paarse kleur komt van het kalium.',
      dieper: 'Reactievergelijking: 14 KMnO₄ + 4 C₃H₅(OH)₃ → 7 K₂CO₃ + 7 Mn₂O₃ + 5 CO₂ + 16 H₂O. Fijn gemalen poeder reageert sneller: groter contactoppervlak. Een koude ruimte vertraagt de start. Een mooi voorbeeld van een exotherme reactie die zichzelf versnelt.',
      misvatting: 'Vaak hoor je: "Er is geen vuur nodig, dus het is geen verbranding." Het is wel een verbranding: een brandstof reageert met een stof die zuurstof levert. Alleen komt de zuurstof hier niet uit de lucht.',
      probeer: ['Docent: vergelijk grove kristallen met fijn poeder. Welke start sneller?', 'Docent: vergelijk koude en kamerwarme glycerol.'],
      veilig: ['Alleen als docentdemonstratie, in de zuurkast of buiten.', 'Veiligheidsbril, handschoenen, afstand; leerlingen niet laten mengen.', 'Bewaar kaliumpermanganaat en glycerol gescheiden en nooit in een afgesloten bakje samen.', 'Volg het veiligheidsblad en de regels van je school.'],
      past: [['Verbrandingslab', '../scheikunde/verbranding/'], ['Reactiesnelheid', '../scheikunde/reactiesnelheid/'], ['Reactielab', '../scheikunde/reactielab.html']],
      docent: 'Kleine hoeveelheden. Glycerol niet uit een grote fles erboven gieten. Afval: laten uitbranden en afkoelen, resten volgens schoolprotocol. In het filmpje ligt het mengsel op houtkrullen; dat geeft een grotere brand en is niet nodig.',
      tek: {
        voor: S('<rect class="bk" x="60" y="190" width="200" height="22"/><path class="kp" d="M110 190 q50 -40 100 0z"/><path class="l dun" d="M150 176 q10 -6 20 0"/>' + '<path class="l" d="M200 60 l-30 80"/><path class="gl" d="M168 146 q-4 8 0 12 q4 -4 0 -12z"/>' + tekst(250, 50, 'glycerol') + tekst(160, 232, 'kaliumpermanganaat')),
        na: S('<rect class="bk" x="60" y="190" width="200" height="22"/><path class="kp" d="M110 190 q50 -40 100 0z"/>' + vlam(160, 176, 2.6) + '<path class="vlp" d="M160 176 c-8 -10 -6 -24 0 -34 c6 10 8 24 0 34z"/>' +
          '<path class="rk" d="M130 90 q-10 -30 10 -50 q10 25 -10 50z"/><path class="rk" d="M190 90 q-6 -30 14 -50 q6 25 -14 50z"/>' + tekst(160, 232, 'rook en vlam, na een tijdje'))
      },
      alt: { voor: 'Een bergje paars poeder op een tegel; er wordt glycerol in gedruppeld.', na: 'Uit het bergje komen rook en een vlam.' }
    }
  ];

  window.PROEF_LABELS = {
    thuis: { naam: 'Thuis', uitleg: 'Veilig met spullen uit huis.' },
    begeleiding: { naam: 'Met begeleiding', uitleg: 'Doe dit met een volwassene erbij of op school.' },
    docent: { naam: 'Alleen docentdemo', uitleg: 'Alleen door een docent, in het lokaal. Niet thuis doen.' }
  };
})();
