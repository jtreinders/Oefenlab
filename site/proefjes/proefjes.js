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

  /* Originele proefschema's. Ieder beeld heeft eigen SVG-ID's, ook in het overzicht. */
  const PROEF_INK='#253b50', PROEF_RAND='#496579', WATER='#cdeaf8', BLAUW='#1d6389', ROEST='#a94d2b';
  function schema(id,inhoud){
    return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" data-proefjesbeeld="${id}" aria-hidden="true">
      <defs>
      <marker id="${id}-blauw" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4 0 8z" fill="${BLAUW}"/></marker>
      <marker id="${id}-roest" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4 0 8z" fill="${ROEST}"/></marker>
      <linearGradient id="${id}-water" x2="0%" y2="100%"><stop stop-color="#e6f5fb"/><stop offset="1" stop-color="#acd8ec"/></linearGradient>
      </defs>
      <rect x="1" y="1" width="318" height="238" rx="14" fill="#f3f8fb" stroke="#d7e5ed" stroke-width="2"/>
      ${inhoud}
    </svg>`;
  }
  const labTekst=(x,y,t,{anker='middle',kleur=PROEF_INK,n=12}={})=>
    `<text x="${x}" y="${y}" text-anchor="${anker}" font-family="Atkinson Hyperlegible, system-ui, sans-serif" font-size="${n}" font-weight="700" fill="${kleur}">${t}</text>`;
  const labLijn=(pad,kleur=PROEF_RAND,dikte=1.6,extra='')=>
    `<path d="${pad}" fill="none" stroke="${kleur}" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const kop=(id,pad,kleur='blauw',dikte=2.2)=>labLijn(pad,kleur==='blauw'?BLAUW:ROEST,dikte,`marker-end="url(#${id}-${kleur})"`);
  function doorsnedeGlas(id,x,mond,w,voet,peil=null){
    const l=x-w/2,r=x+w/2;
    const wand=`M${l} ${mond}L${l+4} ${voet-7}Q${l+5} ${voet} ${l+13} ${voet}H${r-13}Q${r-5} ${voet} ${r-4} ${voet-7}L${r} ${mond}`;
    return `<path d="${wand}z" fill="#fff" fill-opacity=".72"/>
      ${peil==null?'':`<path d="M${l+4} ${peil}h${w-8}L${r-6} ${voet-7}Q${r-7} ${voet-2} ${r-14} ${voet-2}H${l+14}Q${l+7} ${voet-2} ${l+6} ${voet-7}Z" fill="url(#${id}-water)"/>${labLijn(`M${l+4} ${peil}h${w-8}`,BLAUW,1.3)}`}
      ${labLijn(wand,PROEF_RAND,2)}${labLijn(`M${l+6} ${mond+9}l2 ${voet-mond-23}`,'#d3e6ee',1.8)}`;
  }
  function hevelBeeld(na){
    const id=na?'hevel-stroom':'hevel-start',src=na?107:90,uit=na?157:null,slang='M83 135V71Q83 48 109 48H213Q239 48 239 74V176';
    return schema(id,
      labTekst(160,26,na?'Het water stroomt':'De opstelling',{n:15})+
      `<path d="M35 145h96v24H35zM28 169h110v32H28z" fill="#d2dde7" stroke="${PROEF_RAND}" stroke-width="1.5"/>`+
      labLijn('M43 149h80M37 178h90M22 201h272','#b3c5d2',1.35)+
      doorsnedeGlas(id,74,73,71,145,src)+doorsnedeGlas(id,238,124,80,201,uit)+
      labLijn(slang,'#6e899a',9)+labLijn(slang,na?'#5ea8d0':'#b8daed',5)+
      (na ? [
        kop(id,'M83 119V80'),kop(id,'M125 48h63'),kop(id,'M239 88v31'),
        labLijn(`M111 ${src}H160M160 ${uit}h37`,'#5a7180',1.15,'stroke-dasharray="4 3"'),
        labLijn(`M160 ${src+3}v${uit-src-6}`,ROEST,1.6,`marker-start="url(#${id}-roest)" marker-end="url(#${id}-roest)"`),
        labTekst(153,177,'hoogteverschil',{kleur:ROEST,n:10}),labTekst(160,222,'Momentopname tijdens het stromen',{n:11})
      ].join('') : labTekst(160,222,'Hoog glas · gevulde slang · laag glas',{n:11})));
  }
  function lensBeeld(na){
    const id=na?'glas-breking':'glas-voor';
    const kaart=`<rect x="58" y="37" width="204" height="${na?95:154}" rx="7" fill="#fff" stroke="#b8cad5" stroke-width="1.4"/>`;
    if(!na)return schema(id,labTekst(160,26,'Kijk door het lege glas',{n:15})+kaart+
      doorsnedeGlas(id,160,79,115,187)+kop(id,'M89 124h140','blauw',3.2)+labTekst(160,215,'Papieren pijl achter een rond glas'));
    return schema(id,labTekst(160,25,'Links en rechts wisselen',{n:15})+kaart+
      doorsnedeGlas(id,160,52,115,128,87)+kop(id,'M111 67h91','blauw',2.6)+kop(id,'M203 106h-91','roest',2.6)+
      labTekst(264,69,'lucht',{n:10})+labTekst(265,108,'water',{n:10,kleur:ROEST})+
      `<rect x="13" y="148" width="294" height="79" rx="8" fill="#fff" stroke="#b8cad5" stroke-width="1.3"/>
       <ellipse cx="145" cy="188" rx="21" ry="22" fill="${WATER}" stroke="${PROEF_RAND}" stroke-width="1.6"/>
       <circle cx="41" cy="169" r="3" fill="${BLAUW}"/><circle cx="41" cy="206" r="3" fill="${ROEST}"/>
       <path d="M270 158v53" stroke="#9fb4c0" stroke-dasharray="3 3" fill="none"/>
       <circle cx="270" cy="204" r="2.6" fill="${BLAUW}"/><circle cx="270" cy="171" r="2.6" fill="${ROEST}"/>`+
      kop(id,'M42 169L128 175Q145 178 162 180L269 204','blauw',1.55)+
      kop(id,'M42 206L128 200Q145 197 162 195L269 171','roest',1.55)+
      labTekst(161,220,'Bovenaanzicht · lichtstralen kruisen',{n:10}));
  }
  const clipVorm=(x,y,s=1)=>labLijn(`M${x+24*s} ${y}h${-17*s}q${-12*s} ${4*s} 0 ${8*s}h${21*s}q${9*s} 0 0 ${-6*s}h${-18*s}q${-5*s} ${2*s} 0 ${3*s}h${14*s}`,'#5d7081',Math.max(1.4,1.95*s));
  function paperclipBeeld(na){
    const id=na?'clip-kuiltje':'clip-start';
    const lijn=na?'M35 110H123Q142 110 147 117Q158 125 174 117Q179 110 199 110H285':'M35 110H285';
    return schema(id,labTekst(160,29,na?'Het oppervlak buigt mee':'Kom water en een paperclip',{n:15})+
      `<path d="${lijn}L283 118Q278 177 223 181H97Q42 177 37 118Z" fill="url(#${id}-water)" />`+
      labLijn('M32 98q0 81 65 84h126q65-3 65-84',PROEF_RAND,2.4)+labLijn(lijn,BLAUW,1.9)+
      (na?clipVorm(143,110,1)+clipVorm(99,173,.84)+
        labLijn('M163 122v54l31 24','#5b7183',1.1,'stroke-dasharray="3 3"')+
        `<rect x="174" y="183" width="128" height="42" rx="7" fill="#fff" stroke="#afc7d5"/>`+
        labLijn('M184 201h25q9 0 16 9 10 12 21 0 8-9 16-9h26',BLAUW,1.7)+clipVorm(222,198,1)+
        labTekst(83,212,'clip op de bodem',{n:10})+labTekst(241,194,'kuiltje uitvergroot',{n:9})
      :clipVorm(140,67,1.05)+labTekst(160,210,'Kijk straks goed naar het oppervlak',{n:11})));
  }
  function slingerBeeld(na){
    const id=na?'slinger-vergelijk':'slinger-opstelling';
    const toren=(x,top,vast,hoek)=>{
      const voor=x+38, px=top+30, qx=px+(hoek||0), kleur=vast?'#576d80':ROEST;
      return `<path d="M${x-46} 166h43v27h-43zm${49} 0h43v27h-43z" fill="#d3dfe8" stroke="${PROEF_RAND}" stroke-width="1.3"/>
        <path d="M${x-2} 192Q${x-2} 111 ${top-2} 67h4Q${x+2} 111 ${x+2} 192z" fill="#849db0" stroke="${PROEF_RAND}" stroke-width="1.2"/>
        <ellipse cx="${top}" cy="65" rx="12" ry="7" fill="#cd9682" stroke="#83564d"/>
        <path d="M${top-8} 59H${px}" fill="none" stroke="#a1825e" stroke-width="3.1" stroke-linecap="round"/>
        <path d="M${px} 59L${qx} ${hoek?102:107}" fill="none" stroke="${kleur}" stroke-width="1.55" ${vast?'stroke-dasharray="2.5 2"':''}/>
        <path d="M${qx-5} ${hoek?102:107}h10l3 5-3 5h-10l-3-5z" fill="${kleur}" stroke="#3b5267" stroke-width="1"/>
        ${vast?labLijn(`M${top+3} 110h${qx-top-7}`,'#667d8c',3):''}`;
    };
    if(!na)return schema(id,labTekst(160,28,'Liniaaltoren met een moer',{n:15})+toren(144,144,false,0)+
      kop(id,'M123 67H88','blauw')+labTekst(82,53,'duw opzij',{n:10})+
      labLijn('M181 111h24l10 12',PROEF_RAND,1)+labTekst(239,128,'moer aan draad',{n:10})+labTekst(160,220,'Zelfde duw bij beide proeven',{n:11}));
    const bereik=(x,r)=>labLijn(`M${x-r} 44h${2*r}`,BLAUW,1.7,`marker-start="url(#${id}-blauw)" marker-end="url(#${id}-blauw)"`);
    return schema(id,labTekst(160,22,'Op hetzelfde moment na de duw',{n:13})+
      labLijn('M160 35v161','#b6c8d6',1.15,'stroke-dasharray="4 3"')+
      labLijn('M76 58v107M231 58v107','#8da2b0',1.1,'stroke-dasharray="3 4"')+
      bereik(76,30)+bereik(231,13)+toren(76,96,true,0)+toren(231,225,false,25)+
      kop(id,'M259 133q14 6 27-4','roest',1.55)+
      labTekst(77,211,'Moer vast · meer uitslag',{n:10})+
      labTekst(239,211,'Moer vrij · minder uitslag',{n:10})+
      labTekst(160,230,'Schematisch · bij een goed afgestemde slinger',{n:9}));
  }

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
      past: [['Druk', '../natuurkunde/druk.html'], ['Gassen en druk', '../natuurkunde/gaslab.html']],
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
      dieper: 'Ligt het zwaartepunt boven het steunpunt, dan is het evenwicht labiel: één zetje en het valt om. Koorddansers houden een lange stok vast. Door die stok kantelen ze langzamer, zodat ze meer tijd hebben om zich te herstellen. Een zware, doorbuigende stok legt ook hun zwaartepunt lager.',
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
      past: [['Gassen en druk', '../natuurkunde/gaslab.html'], ['Verbranden en blussen', '../scheikunde/verbranding/']],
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
      tek: { voor: lensBeeld(false), na: lensBeeld(true) },
      alt: { voor: 'Ronde beker met een lege doorkijk en één pijl op een kaart erachter.', na: 'Door het water wijst de pijl naar links. Boven het water wijst hij nog naar rechts. In het bovenaanzicht kruisen de lichtstralen elkaar achter het glas.' }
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
      waarom: 'De vlam verwarmt de lucht in het glas. Warme lucht zet uit. Er ontsnapt een beetje lucht onder de rand door, soms zie je belletjes. Gaat de vlam uit, dan koelt het gas in het glas af. Ook wordt waterdamp uit de vlam weer vloeibaar. Daardoor daalt de druk in het glas. De luchtdruk buiten is nu groter. Die duwt het water het glas in.',
      dieper: 'Bij de verbranding wordt zuurstof omgezet in koolstofdioxide en waterdamp. Het aantal gasdeeltjes verandert daardoor maar een klein beetje. Waterdamp condenseert tegen het koude glas; dat helpt ook mee. De vlam dooft al als er nog ongeveer 15 procent zuurstof over is. Het water stijgt dus niet "precies 21 procent".',
      misvatting: 'Vaak hoor je: "De kaars verbruikt de zuurstof, en het water komt op de lege plek." Dat is niet de belangrijkste reden. Het meeste water stijgt pas als de vlam al uit is: door afkoelen en condenseren.',
      probeer: ['Gebruik twee of drie lichtjes onder hetzelfde glas. Stijgt het water hoger? (Meer warmte, maar niet meer zuurstof!)', 'Zet het glas heel langzaam of juist snel over de vlam. Wat verandert er?'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Haren vast en geen loshangende mouwen.', 'Het glas kan warm worden. Laat het even afkoelen.'],
      past: [['Gassen en druk', '../natuurkunde/gaslab.html'], ['Verbranden en blussen', '../scheikunde/verbranding/']],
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
          { t: 'Als de wateroppervlakken even hoog staan of de slang lucht aanzuigt.', goed: true, fb: 'Klopt. De hevel werkt door het hoogteverschil en stopt als er lucht in de slang komt.' },
          { t: 'Meteen, want water stroomt niet omhoog.', fb: 'Het water gaat in het slangetje wel eerst een stukje omhoog. Het blijft stromen.' },
          { t: 'Nooit, het blijft rondstromen.', fb: 'Dan zou je energie uit het niets krijgen. Dat kan niet.' }
        ]
      },
      zie: 'Het water stroomt over de rand van het hoge glas naar het lage glas. Het stopt als de waterspiegels even hoog staan of als het uiteinde in het hoge glas boven water komt en lucht aanzuigt.',
      waarom: 'In het slangetje hangt een aaneengesloten draad water. Aan de kant van het lage glas hangt meer water naar beneden dan aan de andere kant. Die zwaardere kant trekt de rest mee, net als een ketting die van een tafel glijdt. De luchtdruk duwt op beide wateroppervlakken en zorgt dat de waterdraad niet breekt.',
      dieper: 'De motor van een hevel is de zwaartekracht: het verschil in hoogte tussen de twee waterspiegels. Luchtdruk houdt de waterkolom heel; daarom werkt een waterhevel maar tot ongeveer 10 meter hoogte. Proeven laten zien dat een hevel met een samenhangende vloeistof zelfs in een vacuüm kan werken.',
      misvatting: 'Vaak hoor je: "De luchtdruk duwt het water erdoor." Luchtdruk helpt, maar duwt aan beide kanten even hard. Het hoogteverschil (de zwaartekracht) laat het water stromen.',
      probeer: ['Til het lage glas langzaam op. Wat gebeurt er als het hoger komt dan het andere glas?', 'Gebruik een dikker slangetje. Gaat het sneller?'],
      veilig: ['Zuig niet aan de slang als er iets anders dan schoon water in zit, zoals benzine of zeep.'],
      past: [['Druk', '../natuurkunde/druk.html']],
      docent: 'Toepassingen: aquarium leeghevelen, toilet, irrigatie. Laat leerlingen het lage glas optillen tot de stroming omkeert.',
      tek: { voor: hevelBeeld(false), na: hevelBeeld(true) },
      alt: { voor: 'Een hoog glas op boeken en een laag glas met een gevulde doorzichtige slang ertussen.', na: 'Stroompijlen lopen door de slang van het hoge naar het lage glas. Twee hulplijnen tonen het hoogteverschil tussen de wateroppervlakken.' }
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
      veilig: ['Adem het poeder niet in en eet het niet. Houd het uit je ogen.', 'Gooi de sneeuw bij het restafval, niet door de gootsteen of wc: dat geeft verstopping.'],
      past: [['Stoffen', '../scheikunde/stoffenlab.html?niveau=onder']],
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
      veilig: ['Laat het niet lang aan staan: draad en batterij worden heet.', 'Neodymiummagneten zijn sterk en kunnen je vingers knellen. Houd ze bij kleine kinderen vandaan: inslikken is gevaarlijk.', 'Houd de magneet minstens 15 cm bij een pacemaker of ICD vandaan.', 'Gebruik nooit een oplaadbare lithiumbatterij.'],
      past: [['Magnetisme', '../natuurkunde/magnetismelab/'], ['Verbrandingsmotoren', '../techniek/motorenlab/']],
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
      past: [['Elektrochemie', '../scheikunde/elektrochemielab/']],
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
      past: [['Gassen en druk', '../natuurkunde/gaslab.html'], ['Druk', '../natuurkunde/druk.html']],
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
      past: [['Materiaaleigenschappen', '../natuurkunde/materialenlab.html']],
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
      veilig: ['Alleen als docentdemonstratie, in de zuurkast of buiten.', 'Veiligheidsbril, handschoenen, afstand en een veiligheidsscherm: er kunnen deeltjes wegspringen. Leerlingen niet laten mengen.', 'Bewaar kaliumpermanganaat en glycerol gescheiden en nooit in een afgesloten bakje samen.', 'Volg het veiligheidsblad en de regels van je school.'],
      past: [['Verbranden en blussen', '../scheikunde/verbranding/'], ['Reactiesnelheid', '../scheikunde/reactiesnelheid/'], ['Reactievergelijkingen', '../scheikunde/reactielab.html']],
      docent: 'Kleine hoeveelheden. Glycerol niet uit een grote fles erboven gieten. Komt er geen vlam? Gooi het mengsel niet in de prullenbak: het kan uren later nog ontbranden. Doe het in veel water. Afval: laten uitbranden en afkoelen, resten volgens schoolprotocol. In het filmpje ligt het mengsel op houtkrullen; dat geeft een grotere brand en is niet nodig.',
      tek: {
        voor: S('<rect class="bk" x="60" y="190" width="200" height="22"/><path class="kp" d="M110 190 q50 -40 100 0z"/><path class="l dun" d="M150 176 q10 -6 20 0"/>' + '<path class="l" d="M200 60 l-30 80"/><path class="gl" d="M168 146 q-4 8 0 12 q4 -4 0 -12z"/>' + tekst(250, 50, 'glycerol') + tekst(160, 232, 'kaliumpermanganaat')),
        na: S('<rect class="bk" x="60" y="190" width="200" height="22"/><path class="kp" d="M110 190 q50 -40 100 0z"/>' + vlam(160, 176, 2.6) + '<path class="vlp" d="M160 176 c-8 -10 -6 -24 0 -34 c6 10 8 24 0 34z"/>' +
          '<path class="rk" d="M130 90 q-10 -30 10 -50 q10 25 -10 50z"/><path class="rk" d="M190 90 q-6 -30 14 -50 q6 25 -14 50z"/>' + tekst(160, 232, 'rook en vlam, na een tijdje'))
      },
      alt: { voor: 'Een bergje paars poeder op een tegel; er wordt glycerol in gedruppeld.', na: 'Uit het bergje komen rook en een vlam.' }
    },
    /* ===================================================== set 2: 18 */
    {
      id: 'kaarsen-hoog-laag', titel: 'Welke kaars dooft eerst?',
      kort: 'Drie kaarsen van verschillende hoogte onder één grote bak. Ze gaan niet tegelijk uit.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'begeleiding', tijd: '10 minuten',
      nodig: ['drie kaarsjes van verschillende hoogte (of verjaardagskaarsjes op klei)', 'een grote doorzichtige bak of vaas om eroverheen te zetten', 'een onbrandbare ondergrond', 'lucifers of een aansteker'],
      stappen: [
        'Zet de kaarsjes naast elkaar: laag, middel en hoog.',
        'Steek ze alle drie aan.',
        'Zet de bak er rustig ondersteboven overheen.',
        'Kijk welke kaars als eerste uitgaat.'
      ],
      voorspel: {
        vraag: 'Welke kaars gaat als eerste uit?',
        opties: [
          { t: 'De laagste kaars.', fb: 'Dat lijkt logisch, want koolstofdioxide is zwaarder dan lucht. Maar het gas uit een vlam is heet.' },
          { t: 'De hoogste kaars.', goed: true, fb: 'Klopt. De hete verbrandingsgassen stijgen en verzamelen zich bovenin.' },
          { t: 'Ze gaan alle drie tegelijk uit.', fb: 'Kijk goed: er zit een paar seconden tussen.' }
        ]
      },
      zie: 'De hoogste kaars gaat het eerst uit, daarna de middelste en als laatste de laagste.',
      waarom: 'Een vlam maakt hete gassen: koolstofdioxide en waterdamp. Hete gassen zijn minder dicht dan de lucht eromheen en stijgen op. Ze verzamelen zich bovenin de bak. Daar is als eerste te weinig zuurstof. Die laag met weinig zuurstof wordt steeds dikker en zakt naar beneden. Zo gaan de kaarsen van hoog naar laag uit.',
      dieper: 'Koolstofdioxide van kamertemperatuur is wél zwaarder dan lucht (dichtheid ongeveer 1,8 tegen 1,2 g/L). Maar het gas uit een vlam is honderden graden heet en daardoor veel minder dicht. Na lange tijd afkoelen kan de laag zich weer anders verdelen.',
      misvatting: 'Vaak hoor je: "CO₂ is zwaarder dan lucht, dus de laagste kaars dooft eerst." Dat geldt voor koud CO₂. Bij een vlam is het gas heet en stijgt het eerst op.',
      probeer: ['Gebruik een hogere of lagere bak. Verandert de tijd tussen de kaarsen?', 'Waarom is het bij brand slim om laag bij de grond te blijven?'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Zet de kaarsen op een onbrandbare plaat.', 'De bak wordt bovenin warm.'],
      past: [['Verbranden en blussen', '../scheikunde/verbranding/'], ['Gassen en druk', '../natuurkunde/gaslab.html']],
      docent: 'Sterke koppeling met brandveiligheid: rook en hete gassen vullen een ruimte van boven naar beneden. Laat leerlingen eerst beredeneren met "CO₂ is zwaarder" en daarna de uitkomst verklaren.',
      tek: {
        voor: S(tafel + '<rect class="bk" x="70" y="200" width="180" height="12"/>' + '<rect class="ka" x="95" y="176" width="14" height="24"/><rect class="ka" x="153" y="146" width="14" height="54"/><rect class="ka" x="211" y="116" width="14" height="84"/>' +
          vlam(102, 174) + vlam(160, 144) + vlam(218, 114) + glasOm(70, 40, 180, 160) + tekst(160, 28, 'bak over drie kaarsen')),
        na: S(tafel + '<rect class="bk" x="70" y="200" width="180" height="12"/>' + '<rect class="gz" x="73" y="43" width="174" height="80"/>' + '<rect class="ka" x="95" y="176" width="14" height="24"/><rect class="ka" x="153" y="146" width="14" height="54"/><rect class="ka" x="211" y="116" width="14" height="84"/>' +
          vlam(102, 174) + vlam(160, 144) + '<path class="rk" d="M218 112 q-6 -12 2 -22 q6 10 -2 22z"/>' + glasOm(70, 40, 180, 160) + pijl(280, 70, 280, 120) + tekst(160, 28, 'hete gassen bovenin: hoogste dooft'))
      },
      alt: { voor: 'Drie brandende kaarsen van verschillende hoogte onder een omgekeerde bak.', na: 'Bovenin de bak hangt een laag gas. De hoogste kaars is uit, de andere branden nog.' }
    },
    /* ===================================================== 19 */
    {
      id: 'glas-water-ondersteboven', titel: 'Glas water ondersteboven',
      kort: 'Leg een kaartje op een vol glas water en draai het om. Het water blijft erin.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '5 minuten',
      nodig: ['een glas', 'water', 'een stevig kaartje of een stukje karton (groter dan de opening)', 'een gootsteen of bak'],
      stappen: [
        'Werk boven de gootsteen.',
        'Vul het glas tot de rand met water.',
        'Leg het kaartje plat op het glas. Zorg dat er geen lucht onder zit.',
        'Houd het kaartje met je hand vast en draai het glas snel om.',
        'Haal je hand voorzichtig onder het kaartje weg.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je je hand weghaalt?',
        opties: [
          { t: 'Het kaartje valt en het water stroomt eruit.', fb: 'Dat verwacht je, want het water is zwaar. Maar er duwt iets tegen het kaartje.' },
          { t: 'Het kaartje blijft hangen en het water blijft in het glas.', goed: true, fb: 'Klopt. De lucht duwt van onderen tegen het kaartje.' },
          { t: 'Het water lekt langzaam langs de randen weg.', fb: 'Er komen hooguit een paar druppels. Het glas blijft vol.' }
        ]
      },
      zie: 'Het kaartje blijft onder het glas hangen. Het water blijft erin, ook als je het glas een beetje beweegt.',
      waarom: 'De lucht om ons heen drukt overal tegenaan, ook van onderen tegen het kaartje. Dat heet luchtdruk. Het water in het glas drukt maar een klein beetje naar beneden. De luchtdruk van onderen is veel groter. Om eruit te vallen, moet er lucht in het glas komen. Het natte kaartje sluit de rand af, dus dat lukt niet.',
      dieper: 'De luchtdruk is ongeveer 1000 hPa: dat is evenveel als een waterkolom van 10 meter. Een glas van 15 cm is daarbij niets. Wel moet het water samenhangen en mag er geen lucht in: het water aan de rand (oppervlaktespanning) en het natte karton sluiten het af.',
      misvatting: 'Vaak hoor je: "Het kaartje wordt vastgezogen." Er is geen zuigkracht. De lucht buiten duwt het kaartje omhoog.',
      probeer: ['Vul het glas maar half. Werkt het dan ook? Waarom (niet)?', 'Prik een gaatje in de bodem van een plastic beker. Wat gebeurt er dan?', 'Probeer een stukje vliegengaas in plaats van karton.'],
      veilig: ['Gebruik liever een plastic beker als het glas kan vallen.'],
      past: [['Druk', '../natuurkunde/druk.html'], ['Gassen en druk', '../natuurkunde/gaslab.html']],
      docent: 'In het filmpje wordt een fles met een papiertje gebruikt; een glas met karton lukt beter. Mooie start voor luchtdruk (hPa) en de vergelijking met 10 meter water.',
      tek: {
        voor: S(tafel + glas(125, 90, 70, 122, 0.97) + '<rect class="kt" x="112" y="84" width="96" height="6"/>' + tekst(160, 60, 'vol glas, kaartje erop')),
        na: S(tafel + '<g transform="translate(0 -20)"><path class="w" d="M128 80 H192 L189 196 H131z"/><path class="l" d="M125 202 L128 80 H192 L195 202"/><rect class="kt" x="112" y="202" width="96" height="6"/></g>' +
          pijl(140, 228, 140, 196) + pijl(180, 228, 180, 196) + tekst(255, 210, 'luchtdruk') + tekst(160, 40, 'ondersteboven: water blijft erin'))
      },
      alt: { voor: 'Een vol glas water met een kaartje erop.', na: 'Het glas staat ondersteboven. Het kaartje blijft hangen; pijlen tonen de luchtdruk van onderen.' }
    },
    /* ===================================================== 20 */
    {
      id: 'pingpongbal-zinkt', titel: 'Een pingpongbal die niet drijft',
      kort: 'Een pingpongbal blijft onder water liggen. Pas als er water onder komt, schiet hij omhoog.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '10 minuten',
      nodig: ['een plastic fles', 'een schaar (laat een volwassene knippen)', 'een pingpongbal', 'een glas waar de hals van de fles in past', 'een kan water'],
      stappen: [
        'Knip de bodem van de fles af en haal de dop eraf.',
        'Zet de fles ondersteboven met de hals in het lege glas.',
        'Leg de pingpongbal in de hals.',
        'Giet water in de fles. Er lekt water langs de bal het glas in.',
        'Kijk wat de bal doet als het glas zich vult tot het de hals raakt.'
      ],
      voorspel: {
        vraag: 'Wat doet de bal als je water in de fles giet?',
        opties: [
          { t: 'Hij drijft meteen omhoog.', fb: 'Een pingpongbal drijft normaal. Maar hier zit er geen water onder de bal.' },
          { t: 'Hij blijft in de hals liggen, tot er water onder komt.', goed: true, fb: 'Klopt. Zonder water eronder krijgt de bal geen duw omhoog.' },
          { t: 'Hij wordt door de hals naar beneden gedrukt.', fb: 'De hals is te smal. De bal blijft erin liggen.' }
        ]
      },
      zie: 'De bal blijft onder water in de hals liggen, terwijl er water langs lekt. Zodra het water in het glas de hals bereikt, schiet de bal omhoog en gaat drijven.',
      waarom: 'Drijven komt door de opwaartse kracht. Die ontstaat doordat het water van onderen harder tegen een voorwerp duwt dan van boven. Hier zit onder de bal geen water, maar lucht in de hals. Het water duwt de bal alleen van boven naar beneden. Komt er water onder de bal, dan duwt dat water omhoog. Nu is er opwaartse kracht en gaat de bal drijven.',
      dieper: 'Waterdruk neemt toe met de diepte. De opwaartse kracht is het verschil tussen de duw van onderen en van boven (wet van Archimedes). Zonder water onder het voorwerp valt die duw van onderen weg.',
      misvatting: 'Vaak hoor je: "Een pingpongbal drijft altijd, omdat hij licht is." Licht zijn is niet genoeg. Er moet water onder zitten dat omhoog duwt.',
      probeer: ['Houd een vinger onder de hals zodat er geen water uitlekt. Wat gebeurt er?', 'Probeer een kurk of een ander licht voorwerp.'],
      veilig: ['Laat een volwassene de fles doorknippen; de rand kan scherp zijn.'],
      past: [['Druk', '../natuurkunde/druk.html']],
      docent: 'Sterke demonstratie bij opwaartse kracht als drukverschil (in plaats van "lichte dingen drijven"). Laat leerlingen de krachten op de bal tekenen voor en na.',
      tek: {
        voor: S(tafel + glas(125, 150, 70, 62) + '<path class="fl" d="M110 20 V90 Q110 110 150 125 V160 H170 V125 Q210 110 210 90 V20"/>' + '<path class="w" d="M113 30 V90 Q113 108 151 123 H169 Q207 108 207 90 V30z"/>' +
          '<circle class="bal3" cx="160" cy="132" r="13"/>' + tekst(250, 60, 'water erin')),
        na: S(tafel + glas(125, 150, 70, 62, 0.95) + '<path class="fl" d="M110 20 V90 Q110 110 150 125 V160 H170 V125 Q210 110 210 90 V20"/>' + '<path class="w" d="M113 50 V90 Q113 108 151 123 V160 H169 V123 Q207 108 207 90 V50z"/>' +
          '<circle class="bal3" cx="160" cy="62" r="13"/>' + pijl(160, 115, 160, 82) + tekst(250, 60, 'schiet omhoog'))
      },
      alt: { voor: 'Een omgekeerde fles zonder bodem in een leeg glas, met een pingpongbal in de hals onder het water.', na: 'Het glas is vol, er zit water onder de bal en de bal drijft bovenin.' }
    },
    /* ===================================================== 21 */
    {
      id: 'laser-melk', titel: 'Een lichtstraal zichtbaar maken',
      kort: 'Een laserstraal door water zie je bijna niet. Met een paar druppels melk wel.',
      vak: 'natuurkunde', onderwerp: 'Licht', label: 'begeleiding', tijd: '5 minuten',
      nodig: ['een hoog doorzichtig glas of vaas', 'water', 'melk', 'een laserpen van klasse 2', 'een donkere kamer'],
      stappen: [
        'Vul het glas met water en maak de kamer donker.',
        'Schijn de laser van opzij door het water. Kijk van de zijkant.',
        'Doe een paar druppels melk in het water en roer.',
        'Schijn opnieuw. Doe daarna nog wat meer melk erbij.'
      ],
      voorspel: {
        vraag: 'Wat zie je als er een beetje melk in het water zit?',
        opties: [
          { t: 'Niets, de melk houdt het licht tegen.', fb: 'Bij heel veel melk wordt het wel troebel. Bij een paar druppels gebeurt er iets anders.' },
          { t: 'Een duidelijke lichtstraal dwars door het glas.', goed: true, fb: 'Klopt. Kleine deeltjes in de melk kaatsen een beetje licht opzij.' },
          { t: 'Het water wordt rood of groen gekleurd.', fb: 'Het water krijgt geen kleur. Je ziet alleen waar het licht gaat.' }
        ]
      },
      zie: 'In schoon water zie je bijna niets van de straal. Met een paar druppels melk zie je een felle lijn door het glas. Met veel melk gloeit het hele glas.',
      waarom: 'Je ziet licht alleen als het in je oog komt. Een laserstraal gaat recht vooruit, dus van opzij zie je hem niet. Melk bevat heel kleine bolletjes vet en eiwit. Die zweven in het water en kaatsen een beetje licht alle kanten op. Een deel komt nu wel in je oog. Zo zie je de weg van de straal.',
      dieper: 'Dit heet het Tyndall-effect: verstrooiing van licht aan kleine deeltjes in een colloïdaal mengsel. Hetzelfde zie je bij zonnestralen in mist of stof. Een echte oplossing (zoals suikerwater) geeft dit effect niet.',
      misvatting: 'Vaak hoor je: "De melk maakt het licht sterker." Het licht wordt niet sterker. Het wordt opzij gekaatst, zodat jij het kunt zien.',
      probeer: ['Vergelijk suikerwater, zout water en water met melk. Waar zie je de straal?', 'Blaas wat stof of damp in de lucht naast het glas. Zie je de straal dan ook in de lucht?'],
      veilig: ['Alleen een laserpen van klasse 1 of 2 (maximaal 1 milliwatt).', 'Schijn nooit in ogen of naar een spiegel.'],
      past: [['Stoffen (mengsels)', '../scheikunde/stoffenlab.html?onderdeel=zm'], ['Reflections (licht)', '../natuurkunde/reflections.html']],
      docent: 'Goed bruikbaar bij lichtstralen tekenen (licht gaat rechtdoor) en bij mengsels: oplossing, suspensie, emulsie en colloïd.',
      tek: {
        voor: S(tafel + glas(100, 60, 120, 152, 0.85) + '<rect class="la" x="10" y="140" width="50" height="12" rx="3"/><line class="ls" x1="60" y1="146" x2="102" y2="146"/>' + tekst(160, 40, 'schoon water: straal bijna onzichtbaar')),
        na: S(tafel + '<rect class="mk" x="103" y="83" width="114" height="126"/>' + glas(100, 60, 120, 152) + '<rect class="la" x="10" y="140" width="50" height="12" rx="3"/><line class="ls" x1="60" y1="146" x2="218" y2="146"/><line class="lsg" x1="102" y1="146" x2="218" y2="146"/>' + tekst(160, 40, 'met melk: de straal is te zien'))
      },
      alt: { voor: 'Een laserpen schijnt in een glas helder water; de straal is niet te zien.', na: 'Het water is licht troebel van melk; een felle lijn loopt door het glas.' }
    },
    /* ===================================================== 22 */
    {
      id: 'snoepjes-regenboog', titel: 'Regenboog van snoepjes',
      kort: 'Leg gekleurde snoepjes in een kring en giet er water bij. De kleuren stromen naar het midden zonder te mengen.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '5 minuten',
      nodig: ['een wit bord', 'gekleurde snoepjes met een suikerlaagje (zoals Skittles of M&M’s)', 'warm water uit de kraan'],
      stappen: [
        'Leg de snoepjes in een kring op de rand van het bord. Wissel de kleuren af.',
        'Giet voorzichtig warm water in het midden, tot de snoepjes half onder staan.',
        'Raak het bord niet meer aan. Kijk een paar minuten.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als de kleuren elkaar tegenkomen?',
        opties: [
          { t: 'Ze mengen meteen tot één bruine kleur.', fb: 'Na lange tijd of als je roert wel. Maar eerst blijven de grenzen scherp.' },
          { t: 'Ze blijven een tijd naast elkaar liggen, met scherpe grenzen.', goed: true, fb: 'Klopt. Zonder roeren gaat mengen heel langzaam.' },
          { t: 'De kleuren duwen elkaar weg, als magneten.', fb: 'Er werken geen afstotende krachten tussen de kleuren.' }
        ]
      },
      zie: 'Van elk snoepje stroomt een kleur naar het midden. De kleurvlakken raken elkaar maar mengen een hele tijd niet. Het lijkt een regenboogwiel.',
      waarom: 'Het suikerlaagje met kleurstof lost op in het warme water. Rond elk snoepje ontstaat zoet, gekleurd water. Dat stroomt langzaam naar het midden, waar nog geen suiker in zit. Overal stroomt ongeveer evenveel suikerwater. Waar twee kleuren elkaar raken, is het water aan beide kanten even zoet. Mengen gebeurt dan alleen door diffusie: het langzame bewegen van deeltjes. Zonder roeren duurt dat lang.',
      dieper: 'Diffusie gaat in vloeistoffen veel langzamer dan in gassen. Warm water versnelt het oplossen. Stromingen door dichtheidsverschil (zoet water is dichter) spelen ook mee. Na een half uur zijn de grenzen vervaagd.',
      misvatting: 'Vaak hoor je: "De kleuren stoten elkaar af." Er is geen afstoting. Mengen gaat zonder roeren gewoon heel langzaam.',
      probeer: ['Gebruik koud en warm water. Waar gaat het sneller?', 'Doe er zout water in plaats van gewoon water. Wat verandert er?', 'Leg één snoepje in het midden. Wat gebeurt er nu?'],
      veilig: ['Gebruik geen kokend water.'],
      past: [['Stoffen', '../scheikunde/stoffenlab.html?niveau=onder']],
      docent: 'Mooi bij oplossen, diffusie en het deeltjesmodel. Laat leerlingen een fotoserie maken en de tijd meten bij verschillende watertemperaturen.',
      tek: {
        voor: S('<ellipse class="bord" cx="160" cy="125" rx="130" ry="95"/><ellipse class="l dun" cx="160" cy="125" rx="100" ry="70"/>' +
          '<circle class="s1" cx="160" cy="62" r="8"/><circle class="s2" cx="245" cy="105" r="8"/><circle class="s3" cx="220" cy="180" r="8"/><circle class="s4" cx="100" cy="180" r="8"/><circle class="s5" cx="75" cy="105" r="8"/>' + tekst(160, 128, 'warm water erbij')),
        na: S('<ellipse class="bord" cx="160" cy="125" rx="130" ry="95"/><rect class="w" x="40" y="70" width="0" height="0"/>' +
          '<path class="s1 v" d="M160 125 L120 62 Q160 40 200 62z"/><path class="s2 v" d="M160 125 L200 62 Q255 80 250 140z"/><path class="s3 v" d="M160 125 L250 140 Q240 195 175 200z"/><path class="s4 v" d="M160 125 L175 200 Q90 205 70 145z"/><path class="s5 v" d="M160 125 L70 145 Q70 80 120 62z"/>' +
          '<circle class="s1" cx="160" cy="62" r="8"/><circle class="s2" cx="245" cy="105" r="8"/><circle class="s3" cx="220" cy="180" r="8"/><circle class="s4" cx="100" cy="180" r="8"/><circle class="s5" cx="75" cy="105" r="8"/>')
      },
      alt: { voor: 'Vijf gekleurde snoepjes in een kring op een wit bord.', na: 'Vanuit elk snoepje loopt een kleurvlak naar het midden; de vlakken hebben scherpe grenzen.' }
    },
    /* ===================================================== 23 */
    {
      id: 'lavalamp', titel: 'Zelfgemaakte lavalamp',
      kort: 'Olie, gekleurd water en een bruistablet: gekleurde bellen gaan op en neer.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '10 minuten',
      nodig: ['een hoog glas of een fles', 'water met een paar druppels kleurstof', 'zonnebloemolie', 'een bruistablet (bijvoorbeeld vitamine C)'],
      stappen: [
        'Doe een laagje gekleurd water in het glas, ongeveer een kwart.',
        'Giet er langzaam olie bij tot het glas bijna vol is. Wacht tot de lagen stil liggen.',
        'Breek een stukje van de bruistablet en laat het in het glas vallen.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als het tablet in het water komt?',
        opties: [
          { t: 'Het water en de olie mengen tot één kleur.', fb: 'Olie en water mengen niet, ook niet als het bruist.' },
          { t: 'Gekleurde bolletjes water gaan omhoog en zakken weer.', goed: true, fb: 'Klopt. Gasbelletjes nemen water mee naar boven.' },
          { t: 'De olie gaat bruisen en loopt over.', fb: 'Het tablet reageert alleen met water, niet met olie.' }
        ]
      },
      zie: 'Het tablet zakt door de olie en begint in het water te bruisen. Gekleurde bolletjes water stijgen op door de olie, laten bovenin hun gasbel los en zakken weer naar beneden.',
      waarom: 'Olie en water mengen niet. Water is zwaarder (dichter) en ligt onderop. Het bruistablet reageert met water en maakt koolstofdioxide: gasbelletjes. Een belletje neemt een klodder water mee omhoog door de olie. Bovenin ontsnapt het gas. De klodder water is dan weer zwaarder dan olie en zakt terug.',
      dieper: 'Watermoleculen zijn polair, oliemoleculen apolair. Daarom mengen ze niet. In het tablet zitten een zuur (zoals citroenzuur) en natriumwaterstofcarbonaat. Opgelost in water reageren ze: H⁺ + HCO₃⁻ → H₂O + CO₂.',
      misvatting: 'Vaak hoor je: "De olie gaat koken." Er is niets heet. Het bruisen komt van koolstofdioxide uit het tablet.',
      probeer: ['Gebruik een heel tablet en een half tablet. Wat verandert er?', 'Schijn met een zaklamp van onderen door het glas.', 'Doe er een beetje zout in plaats van een tablet. Gebeurt er ook iets?'],
      veilig: ['Doe geen dop op de fles: het gas moet weg kunnen.', 'Gooi de olie bij het restafval, niet door de gootsteen.'],
      past: [['Stoffen', '../scheikunde/stoffenlab.html?niveau=onder'], ['Zuren en basen', '../scheikunde/zuren-basen/']],
      docent: 'Combineert dichtheid, mengbaarheid (polair/apolair) en een gasvormende reactie. Leerlingen kunnen het gas aantonen met kalkwater (bovenbouw).',
      tek: {
        voor: S(tafel + '<rect class="ol" x="113" y="70" width="94" height="96"/><rect class="gw" x="113" y="166" width="94" height="43"/>' + glas(110, 50, 100, 162) + '<rect class="tb" x="150" y="20" width="20" height="8" rx="2"/>' + pijl(160, 32, 160, 60) + tekst(250, 110, 'olie') + tekst(250, 190, 'water')),
        na: S(tafel + '<rect class="ol" x="113" y="70" width="94" height="96"/><rect class="gw" x="113" y="166" width="94" height="43"/>' + glas(110, 50, 100, 162) +
          '<circle class="gw" cx="140" cy="140" r="9"/><circle class="gw" cx="175" cy="110" r="11"/><circle class="gw" cx="150" cy="85" r="7"/><circle class="bel" cx="140" cy="131" r="3"/><circle class="bel" cx="175" cy="99" r="3"/>' +
          pijl(230, 160, 230, 90) + pijl(250, 90, 250, 160) + tekst(160, 36, 'bolletjes op en neer'))
      },
      alt: { voor: 'Een glas met onderin gekleurd water en daarboven olie. Er valt een tablet in.', na: 'Gekleurde bolletjes water stijgen door de olie en zakken weer.' }
    },
    /* ===================================================== 24 */
    {
      id: 'peper-zeep', titel: 'Peper en zeep',
      kort: 'Strooi peper op water. Vergelijk wat er gebeurt met een schone vinger en een vinger met zeep.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '5 minuten',
      nodig: ['een bord met een opstaande rand', 'water', 'gemalen zwarte peper', 'afwasmiddel'],
      stappen: [
        'Giet een laagje water in het bord.',
        'Strooi er peper op, zodat het oppervlak bedekt is.',
        'Raak het water in het midden aan met een droge, schone vinger. Kijk.',
        'Doe een druppel afwasmiddel op je vinger en raak het water weer aan.'
      ],
      voorspel: {
        vraag: 'Wat doet de peper als je vinger met zeep het water raakt?',
        opties: [
          { t: 'De peper zakt naar de bodem.', fb: 'Na een tijdje zakt een deel wel. Maar eerst gebeurt er iets snels.' },
          { t: 'De peper schiet in een flits naar de rand.', goed: true, fb: 'Klopt. De zeep verandert de ‘huid’ van het water.' },
          { t: 'Er gebeurt niets, net als met een schone vinger.', fb: 'Met een schone vinger gebeurt er bijna niets. Met zeep wel.' }
        ]
      },
      zie: 'Met een schone vinger gebeurt er bijna niets. Met zeep op je vinger schiet de peper snel naar de rand van het bord. Het midden is daarna bijna leeg. Je ziet de peper bewegen; de oppervlaktespanning zelf kun je niet zien.',
      waarom: 'Het wateroppervlak werkt als een strak gespannen vel: dat heet oppervlaktespanning. De peper ligt op dat vel. Zeep maakt het vel op de plek van je vinger veel minder strak. Het water verderop is nog wel strak gespannen en trekt het oppervlak naar zich toe. De peper drijft mee naar de rand.',
      dieper: 'Watermoleculen trekken elkaar sterk aan. Aan het oppervlak missen ze buren erboven; daardoor ontstaat spanning. Zeepmoleculen hebben een waterminnende kop en een waterafstotende staart. Ze gaan aan het oppervlak zitten en verlagen de spanning. Het verschil in spanning trekt het oppervlak weg (Marangoni-effect).',
      misvatting: 'Vaak hoor je: "Zeep jaagt de bacteriën weg, net als de peper." Peper is geen bacterie en zeep duwt niets weg. Handen wassen werkt anders: zeep maakt vet en vuil los, en met afspoelen gaat het weg.',
      probeer: ['Werkt het een tweede keer in hetzelfde water? Waarom (niet)?', 'Probeer het met kaneel, glitters of talkpoeder.', 'Wat gebeurt er met een druppel olie in plaats van zeep?'],
      veilig: ['Wrijf geen peper of zeep in je ogen. Was je handen na afloop.'],
      past: [['Zeep en schoonmaken (zeep)', '../scheikunde/schoonmaak/'], ['Stoffen', '../scheikunde/stoffenlab.html?niveau=onder']],
      docent: 'Gebruik bij elke herhaling vers water en een schoon bord; zeep die al op het water zit verzwakt het verschil in oppervlaktespanning. Goede opstap naar de bouw van zeepmoleculen (kop en staart) en micellen.',
      tek: {
        voor: S('<ellipse class="bord" cx="160" cy="130" rx="135" ry="70"/><ellipse class="w" cx="160" cy="130" rx="110" ry="54"/>' + '<g class="pe">' + Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, r = 6 + (i % 10) * 9.5; return `<circle cx="${(160 + Math.cos(a) * r).toFixed(0)}" cy="${(130 + Math.sin(a) * r * 0.48).toFixed(0)}" r="1.8"/>`; }).join('') + '</g>' +
          '<path class="hu" d="M180 30 q-10 50 -20 85 q8 6 14 0 q10 -40 22 -80z"/>' + tekst(250, 40, 'vinger met zeep')),
        na: S('<ellipse class="bord" cx="160" cy="130" rx="135" ry="70"/><ellipse class="w" cx="160" cy="130" rx="110" ry="54"/>' + '<g class="pe">' + Array.from({ length: 70 }, (_, i) => { const a = i * Math.PI * 2 / 70; const r = 98 + (i % 3) * 4; return `<circle cx="${(160 + Math.cos(a) * r).toFixed(0)}" cy="${(130 + Math.sin(a) * r * 0.5).toFixed(0)}" r="1.8"/>`; }).join('') + '</g>' +
          '<path class="hu" d="M180 30 q-10 50 -20 85 q8 6 14 0 q10 -40 22 -80z"/>' + pijl(150, 130, 100, 130) + pijl(170, 135, 220, 135) + tekst(160, 222, 'peper naar de rand'))
      },
      alt: { voor: 'Een bord water vol peperkorreltjes; een vinger met zeep komt eraan.', na: 'De peper ligt in een ring langs de rand; het midden is leeg.' }
    },
    /* ===================================================== 25 */
    {
      id: 'olifantentandpasta', titel: 'Olifantentandpasta',
      kort: 'Waterstofperoxide, afwasmiddel en gist: een enorme slang schuim spuit uit de fles.',
      vak: 'scheikunde', onderwerp: 'Reacties', label: 'begeleiding', tijd: '15 minuten',
      nodig: ['waterstofperoxide 3% (drogist of apotheek), ongeveer 100 mL', 'een flinke scheut afwasmiddel', 'kleurstof (mag weg)', 'een zakje droge gist en een half kopje warm water', 'een fles of erlenmeyer met smalle hals', 'een grote bak of dienblad', 'veiligheidsbril en handschoenen'],
      stappen: [
        'Zet de fles in de bak. Zet je veiligheidsbril op.',
        'Doe het waterstofperoxide, het afwasmiddel en eventueel kleurstof in de fles. Zwenk voorzichtig.',
        'Los de gist op in het warme water en roer een halve minuut.',
        'Giet het gistmengsel in één keer in de fles en stap achteruit.'
      ],
      voorspel: {
        vraag: 'Wat doet de gist in deze proef?',
        opties: [
          { t: 'De gist is de stof die zelf verandert in schuim.', fb: 'Het schuim komt niet uit de gist. De gist blijft zelf bijna gelijk.' },
          { t: 'De gist laat het waterstofperoxide heel snel uiteenvallen.', goed: true, fb: 'Klopt. De gist werkt als katalysator.' },
          { t: 'De gist maakt het mengsel heet tot het kookt.', fb: 'Het schuim wordt wel lauw, maar het kookt niet.' }
        ]
      },
      zie: 'Binnen een paar seconden spuit een dikke slang schuim uit de fles. Het schuim voelt een beetje warm aan.',
      waarom: 'Waterstofperoxide valt vanzelf heel langzaam uiteen in water en zuurstof. In gist zit een enzym, katalase, dat dit enorm versnelt. Zo’n stof die een reactie sneller maakt zonder zelf op te raken, heet een katalysator. Er ontstaat in korte tijd veel zuurstofgas. Het afwasmiddel vangt dat gas in duizenden belletjes: schuim.',
      dieper: 'Reactie: 2 H₂O₂ → 2 H₂O + O₂. De reactie is exotherm: er komt warmte vrij. Katalase komt ook in je lever en in aardappel voor; het ruimt waterstofperoxide op dat in je cellen ontstaat. Met kaliumjodide als katalysator en geconcentreerder peroxide gaat het veel heftiger: dat is alleen een docentdemo.',
      misvatting: 'Vaak hoor je: "Het schuim is helemaal veilig om aan te zitten." Met 3% en gist valt het mee, maar er kan nog waterstofperoxide in zitten. Het prikt in je ogen en kan je huid wit maken. Gebruik handschoenen en een bril.',
      probeer: ['Gebruik koud en warm gistwater. Welke gaat sneller? (Enzymen werken het best bij een bepaalde temperatuur.)', 'Probeer een stukje rauwe aardappel in plaats van gist.', 'Houd een gloeiende houtspaan in het schuim: zie je hem opvlammen? (Alleen op school.)'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Gebruik thuis alleen waterstofperoxide van 3%. Sterker is alleen voor school.', 'Veiligheidsbril en handschoenen; niet in je ogen of mond.', 'Spoel het schuim na afloop met veel water door de gootsteen.'],
      past: [['Reactiesnelheid (katalysator)', '../scheikunde/reactiesnelheid/'], ['Reactievergelijkingen', '../scheikunde/reactielab.html']],
      docent: 'Uitstekend bij katalysatoren en enzymen (ook biologie). Laat de zuurstof aantonen met een gloeiende houtspaan. Met 30% H₂O₂ en KI: alleen docentdemo met gelaatsscherm.',
      tek: {
        voor: S('<rect class="bkb" x="50" y="200" width="220" height="14" rx="3"/>' + '<path class="fl" d="M135 200 Q110 200 110 170 Q110 140 150 125 V60 H170 V125 Q210 140 210 170 Q210 200 185 200z"/>' + '<path class="w" d="M114 175 Q120 140 151 128 H169 Q200 140 206 175 Q206 196 185 197 H135 Q114 196 114 175z"/>' +
          '<path class="l" d="M240 60 l-60 0 l-10 10 h-10"/><path class="gs" d="M244 50 h30 v22 h-30z"/>' + tekst(260, 40, 'gist')),
        na: S('<rect class="bkb" x="50" y="200" width="220" height="14" rx="3"/>' + '<path class="sch" d="M60 200 q10 -40 60 -30 q10 -30 40 -20 q30 -10 40 20 q50 -10 60 30z"/>' +
          '<path class="fl" d="M135 200 Q110 200 110 170 Q110 140 150 125 V60 H170 V125 Q210 140 210 170 Q210 200 185 200z"/>' + '<path class="sch" d="M150 62 q-20 -30 -5 -50 q15 -12 30 0 q15 20 -5 50z"/>' + tekst(250, 50, 'schuim!'))
      },
      alt: { voor: 'Een fles met waterstofperoxide en afwasmiddel in een bak; een bekertje gist ernaast.', na: 'Een dikke slang schuim komt uit de fles en vult de bak.' }
    },
    /* ===================================================== 26 */
    {
      id: 'warmtespiraal', titel: 'Draaiende spiraal boven een kaars',
      kort: 'Een papieren spiraal op een stokje gaat vanzelf draaien boven een waxinelichtje.',
      vak: 'natuurkunde', onderwerp: 'Warmte', label: 'begeleiding', tijd: '15 minuten',
      nodig: ['stevig papier of een stuk aluminium van een wegwerpbakje', 'een schaar', 'een satéprikker in een klontje klei', 'een punaise of een kraal', 'een waxinelichtje'],
      stappen: [
        'Teken een spiraal op het papier (een cirkel van 12 cm) en knip hem uit.',
        'Prik het midden van de spiraal op de punt van de satéprikker. De spiraal moet vrij kunnen draaien.',
        'Zet de prikker in de klei, met de spiraal minstens 15 cm boven de plek van het lichtje.',
        'Steek het lichtje aan onder de spiraal. Wacht even.'
      ],
      voorspel: {
        vraag: 'Waarom gaat de spiraal draaien?',
        opties: [
          { t: 'Het licht van de kaars duwt ertegen.', fb: 'Licht duwt veel te zwak om papier te laten draaien.' },
          { t: 'Opstijgende warme lucht duwt tegen de schuine randen.', goed: true, fb: 'Klopt. Er ontstaat een luchtstroom omhoog.' },
          { t: 'Het papier wordt warm en zet uit.', fb: 'Het papier wordt een beetje warm, maar daardoor gaat het niet draaien.' }
        ]
      },
      zie: 'Na een paar seconden begint de spiraal langzaam te draaien, en daarna steeds sneller.',
      waarom: 'De kaars verwarmt de lucht erboven. Warme lucht zet uit en is daardoor minder dicht dan de koude lucht eromheen. De koude lucht zakt eronder en duwt de warme lucht omhoog. Zo ontstaat een stroom warme lucht naar boven. Die stroom botst tegen de schuine randen van de spiraal en duwt ze opzij. Daardoor draait de spiraal.',
      dieper: 'Warmtetransport door stroming heet convectie. Zo werken ook een kerstpiramide met kaarsjes, de verwarming in je kamer en zeewind en landwind. Bij een radiator stijgt warme lucht op en zakt koude lucht aan de andere kant van de kamer.',
      misvatting: 'Vaak hoor je: "Warmte stijgt op." Warmte zelf stijgt niet. Warme lucht stijgt, omdat koudere, dichtere lucht eronder zakt en haar omhoog duwt.',
      probeer: ['Hang de spiraal hoger en lager. Waar draait hij het snelst?', 'Knip de spiraal andersom. Draait hij nu de andere kant op?', 'Houd de spiraal boven een warme radiator.'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Houd het papier minstens 15 cm boven de vlam en laat het niet alleen.', 'Een spiraal van aluminium is veiliger dan papier.'],
      past: [['Gassen en druk', '../natuurkunde/gaslab.html'], ['Weer en klimaat (luchtstromen)', '../aardrijkskunde/weerlab/']],
      docent: 'Koppeling met warmtetransport (geleiding, stroming, straling) en met wind en weer. Een spiraal van een aluminium bakje voorkomt brand.',
      tek: {
        voor: S(tafel + '<path class="kl2" d="M135 212 q25 -20 50 0z"/><line class="l" x1="160" y1="200" x2="160" y2="40"/>' + '<rect class="ka" x="196" y="196" width="28" height="14" rx="3"/>' +
          '<path class="sp" d="M160 42 q40 6 32 22 q-10 18 -64 10 q-50 -8 -30 30 q20 34 92 26 q60 -8 46 30"/>' + tekst(80, 30, 'spiraal op een stokje')),
        na: S(tafel + '<path class="kl2" d="M135 212 q25 -20 50 0z"/><line class="l" x1="160" y1="200" x2="160" y2="40"/>' + '<rect class="ka" x="128" y="196" width="28" height="14" rx="3"/>' + vlam(142, 194) +
          '<path class="sp" d="M160 42 q-40 6 -32 22 q10 18 64 10 q50 -8 30 30 q-20 34 -92 26 q-60 -8 -46 30"/>' + pijl(110, 180, 110, 70) + pijl(210, 180, 210, 70) + '<path class="ac" d="M260 40 q30 15 0 30" marker-end="url(#pijlpunt)"/>' + tekst(160, 228, 'warme lucht stijgt op'))
      },
      alt: { voor: 'Een papieren spiraal op een stokje, met een waxinelichtje ernaast.', na: 'Het lichtje brandt onder de spiraal; pijlen tonen warme lucht omhoog en de spiraal draait.' }
    },
    /* ===================================================== set 3 (PDF's): 27 */
    {
      id: 'ei-in-glas', titel: 'Ei in het glas (traagheid)',
      kort: 'Sla een bord onder een ei vandaan. Het ei valt keurig in een glas water.',
      vak: 'natuurkunde', onderwerp: 'Krachten', label: 'thuis', tijd: '10 minuten',
      nodig: ['een hoog glas, voor driekwart vol water', 'een aluminium taartvorm of een plastic bord', 'een lege wc-rol', 'een ei (begin met een hardgekookt ei)', 'een stevige tafel'],
      stappen: [
        'Zet het glas op tafel en leg de taartvorm erop, met het midden boven het glas.',
        'Zet de wc-rol rechtop op de vorm, precies boven het water.',
        'Leg het ei op de wc-rol.',
        'Sla met je vlakke hand snel en hard horizontaal tegen de rand van de vorm. Raak het glas niet.'
      ],
      voorspel: {
        vraag: 'Waar komt het ei terecht?',
        opties: [
          { t: 'Het vliegt mee met de vorm en de wc-rol.', fb: 'De vorm en de rol vliegen wel weg. Maar het ei krijgt bijna geen duw opzij.' },
          { t: 'Recht naar beneden in het glas.', goed: true, fb: 'Klopt. Het ei blijft door zijn traagheid op zijn plek en valt dan recht omlaag.' },
          { t: 'Het blijft even in de lucht zweven.', fb: 'Het ei begint meteen te vallen. Het gaat alleen zo snel dat het lijkt alsof het even blijft hangen.' }
        ]
      },
      zie: 'De vorm en de wc-rol schieten weg. Het ei valt recht naar beneden in het water en blijft heel.',
      waarom: 'Een voorwerp dat stil ligt, blijft stil liggen als er geen kracht op werkt. Dat heet traagheid. De klap duwt tegen de vorm, niet tegen het ei. De wc-rol wordt zo snel weggeslagen dat er bijna geen tijd is om het ei mee te trekken. Het ei blijft dus op dezelfde plek. Dan valt het door de zwaartekracht recht naar beneden, in het glas. Het water vangt het ei zacht op.',
      dieper: 'Dit is de eerste wet van Newton. Hoe groter de massa, hoe groter de traagheid: een zwaar ei werkt beter dan een pingpongbal. De wrijving tussen ei en rol werkt maar heel kort, dus het ei krijgt bijna geen snelheid opzij.',
      misvatting: 'Vaak hoor je: "Het ei blijft even hangen, en daarna begint de zwaartekracht." De zwaartekracht werkt de hele tijd. Het ei begint meteen te vallen; het krijgt alleen geen duw opzij.',
      probeer: ['Sla langzaam tegen de vorm. Wat gebeurt er nu met het ei?', 'Doe drie glazen naast elkaar met drie eieren (alleen als het eerste lukt!).', 'Vervang het ei door een pingpongbal. Werkt het nog?'],
      veilig: ['Oefen eerst met een hardgekookt ei.', 'Sla horizontaal, niet naar beneden; anders kan het glas omvallen.'],
      past: [['Kracht en beweging', '../natuurkunde/kracht-en-beweging/'], ['Krachten tekenen', '../natuurkunde/krachten/krachten-tekenen.html']],
      docent: 'Bron: Girlstart, "Science or Magic?" (2012). Laat leerlingen vooraf de krachten op het ei tekenen, en na de klap opnieuw. Mooie opener voor de eerste wet van Newton.',
      tek: {
        voor: S(tafel + glas(125, 120, 70, 92, 0.75) + '<rect class="bk" x="100" y="112" width="120" height="8" rx="2"/><rect class="ri2" x="148" y="76" width="24" height="36"/><ellipse class="ei" cx="160" cy="62" rx="12" ry="15"/>' + pijl(40, 116, 92, 116) + tekst(60, 100, 'klap')),
        na: S(tafel + glas(125, 120, 70, 92, 0.8) + '<g transform="rotate(25 270 120)"><rect class="bk" x="230" y="112" width="120" height="8" rx="2"/></g><rect class="ri2" x="260" y="160" width="24" height="36" transform="rotate(70 272 178)"/><ellipse class="ei" cx="160" cy="180" rx="12" ry="15"/>' + tekst(160, 40, 'ei in het water'))
      },
      alt: { voor: 'Een glas water met een vorm erop, een wc-rol en een ei bovenop. Een pijl geeft de klap opzij aan.', na: 'De vorm en de rol zijn weggevlogen. Het ei ligt in het glas water.' }
    },
    /* ===================================================== 28 */
    {
      id: 'magneet-koperbuis', titel: 'Magneet in een koperen buis',
      kort: 'Laat een sterke magneet door een koperen buis vallen. Hij lijkt in slow motion te gaan.',
      vak: 'natuurkunde', onderwerp: 'Elektriciteit en magnetisme', label: 'thuis', tijd: '5 minuten',
      nodig: ['een koperen waterleidingbuis van ongeveer 50 cm (bouwmarkt)', 'een sterke neodymiummagneet die in de buis past', 'een gewoon stukje ijzer of een schroef van dezelfde grootte', 'een stopwatch'],
      stappen: [
        'Houd de magneet tegen de buis. Plakt hij vast?',
        'Houd de buis rechtop. Laat eerst het stukje ijzer erdoor vallen en meet de tijd.',
        'Laat daarna de magneet erdoor vallen en meet de tijd.'
      ],
      voorspel: {
        vraag: 'Hoe valt de magneet door de buis?',
        opties: [
          { t: 'Even snel als het stukje ijzer.', fb: 'Dat zou je verwachten, want koper is niet magnetisch. Toch gebeurt er iets.' },
          { t: 'Veel langzamer dan het stukje ijzer.', goed: true, fb: 'Klopt. De vallende magneet wekt stroompjes op in het koper, en die remmen hem af.' },
          { t: 'Hij blijft vastplakken in de buis.', fb: 'Koper is niet magnetisch, dus de magneet plakt niet. Probeer het maar.' }
        ]
      },
      zie: 'Het ijzer valt er in een flits doorheen. De magneet doet er seconden over. Kijk je van boven in de buis, dan zie je hem langzaam zakken.',
      waarom: 'Koper is niet magnetisch, maar het geleidt stroom heel goed. Als een magneet beweegt langs een geleider, ontstaat er een stroom in die geleider: inductie. In de buis lopen dan rondjes stroom. Die stroompjes maken zelf een magnetisch veld. Dat veld werkt de beweging van de magneet tegen. Daardoor remt de magneet af.',
      dieper: 'Deze rondlopende stromen heten wervelstromen. De regel van Lenz zegt dat de opgewekte stroom de oorzaak tegenwerkt. Hoe sneller de magneet valt, hoe sterker de rem. Daardoor valt hij met een vaste, lage snelheid. Zo werken ook wervelstroomremmen in treinen en achtbanen. In een plastic buis gebeurt dit niet.',
      misvatting: 'Vaak hoor je: "De magneet plakt aan het koper." Koper is niet magnetisch; buiten de buis blijft hij niet plakken. De rem ontstaat alleen doordat de magneet beweegt.',
      probeer: ['Gebruik een aluminium buis of een plastic buis. Wat verandert er?', 'Zaag een gleuf in de lengte van een (oude) buis. Valt de magneet dan sneller? Waarom?'],
      veilig: ['Neodymiummagneten zijn sterk en kunnen je vingers knellen of breken.', 'Houd ze uit de buurt van kleine kinderen (inslikken is gevaarlijk), telefoons en bankpassen.', 'Houd de magneet minstens 15 cm bij een pacemaker of ICD vandaan.'],
      past: [['Magnetisme', '../natuurkunde/magnetismelab/']],
      docent: 'Bron: R. Tynan, "Alchemy: magic and illusion in science education" (Newton’s Nightmare). Werkt als goocheltruc: laat eerst een gewone plug vallen en verwissel dan stiekem met de magneet. Goed bij inductie en de dynamo.',
      tek: {
        voor: S(tafel + '<rect class="cub" x="140" y="20" width="40" height="190"/><rect class="ma" x="150" y="4" width="20" height="14" rx="2"/>' + tekst(240, 40, 'koperen buis') + tekst(70, 120, 'ijzer: zoef!')),
        na: S(tafel + '<rect class="cub" x="140" y="20" width="40" height="190"/><rect class="ma" x="150" y="80" width="20" height="14" rx="2"/>' +
          '<ellipse class="ac dun" cx="160" cy="76" rx="26" ry="5"/><ellipse class="ac dun" cx="160" cy="100" rx="26" ry="5"/>' + pijl(210, 70, 210, 110) + tekst(255, 130, 'langzaam') + tekst(70, 90, 'wervelstromen'))
      },
      alt: { voor: 'Een rechtopstaande koperen buis met een magneet erboven.', na: 'De magneet zakt langzaam in de buis; ringen rond de buis staan voor stroompjes.' }
    },
    /* ===================================================== 29 */
    {
      id: 'mobiusband', titel: 'De ring met maar één kant',
      kort: 'Plak een papieren strook met een halve draai tot een ring. Knip hem doormidden… en je houdt één ring over.',
      vak: 'wiskunde', onderwerp: 'Vormen en ruimte', label: 'thuis', tijd: '10 minuten',
      nodig: ['stroken papier van ongeveer 3 × 30 cm (bijvoorbeeld krantenpapier)', 'plakband', 'een schaar', 'een stift'],
      stappen: [
        'Maak van de eerste strook een gewone ring en plak hem dicht.',
        'Geef de tweede strook een halve draai en plak de uiteinden dan aan elkaar.',
        'Trek op de gedraaide ring een lijn in het midden van de strook, zonder de stift op te tillen.',
        'Knip beide ringen in de lengte doormidden, over de lijn.'
      ],
      voorspel: {
        vraag: 'Wat krijg je als je de gedraaide ring in de lengte doormidden knipt?',
        opties: [
          { t: 'Twee losse, smalle ringen.', fb: 'Dat krijg je bij de gewone ring. Bij de gedraaide ring gaat het anders.' },
          { t: 'Eén grote ring, twee keer zo lang.', goed: true, fb: 'Klopt. De strook heeft maar één kant, dus je knipt hem niet in tweeën.' },
          { t: 'Twee ringen die door elkaar heen zitten.', fb: 'Die krijg je als je op een derde van de breedte knipt. Probeer het maar.' }
        ]
      },
      zie: 'Je lijn met de stift komt aan beide ‘kanten’ van het papier en sluit weer aan op het begin. Na het knippen houd je één lange ring over.',
      waarom: 'Een gewone ring heeft een binnenkant en een buitenkant. Door de halve draai lopen die twee kanten in elkaar over: de ring heeft maar één kant en ook maar één rand. Dat heet een möbiusband. Knip je in het midden, dan volgt de schaar die ene kant helemaal rond. Je knipt de band daardoor niet in twee stukken, maar maakt er één lange strook van.',
      dieper: 'De nieuwe ring heeft vier halve draaien (twee hele) en dus wél twee kanten. Knip je op een derde van de breedte, dan krijg je een lange ring en een kleinere möbiusband die in elkaar haken. Dit vakgebied heet topologie. Möbiusbanden worden gebruikt in lopende banden: die slijten dan aan "beide" kanten even hard.',
      misvatting: 'Vaak hoor je: "Het is een goocheltruc met een geheim." Er is geen trucje: het komt helemaal door de vorm van de band.',
      probeer: ['Knip een möbiusband op een derde van de breedte.', 'Maak een ring met een hele draai (twee halve) en knip hem doormidden.', 'Hoeveel randen heeft een möbiusband? Volg de rand met je vinger.'],
      veilig: ['Gebruik een schaar met ronde punten.'],
      past: [],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes). Laat eerst voorspellen voor de gewone ring, de halve draai en de hele draai, en noteer de uitkomsten in een tabel.',
      tek: {
        voor: S('<ellipse class="mb" cx="90" cy="120" rx="60" ry="40"/><ellipse class="mbi" cx="90" cy="120" rx="44" ry="26"/>' + tekst(90, 190, 'gewone ring') +
          '<path class="mb2" d="M190 120 C190 70 290 70 290 120 C290 170 190 170 190 120"/><path class="mb3" d="M200 120 C205 85 275 85 280 120 C275 155 205 155 200 120"/>' + '<path class="l" d="M230 88 l20 64"/>' + tekst(240, 190, 'halve draai')),
        na: S('<ellipse class="mb" cx="160" cy="120" rx="130" ry="70"/><ellipse class="mbi" cx="160" cy="120" rx="118" ry="60"/>' + '<path class="l" d="M140 52 l40 16"/>' + tekst(160, 125, 'één lange ring'))
      },
      alt: { voor: 'Een gewone papieren ring en een ring met een halve draai.', na: 'Na het knippen is er één grote, lange ring.' }
    },
    /* ===================================================== 30 */
    {
      id: 'drijvende-paperclip', titel: 'Een paperclip op water',
      kort: 'Wat gebeurt er als je een metalen paperclip eerst laat vallen en daarna heel voorzichtig op het water legt?',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '5 minuten',
      nodig: ['een kom water', 'een paar metalen paperclips', 'een vork of een velletje wc-papier', 'afwasmiddel'],
      stappen: [
        'Laat eerst een paperclip gewoon in het water vallen.',
        'Leg een tweede paperclip plat op een vork of op een velletje wc-papier.',
        'Laat de vork of het papiertje heel voorzichtig onder het water zakken. Het papiertje zinkt vanzelf.',
        'Kijk van de zijkant naar het water rond de paperclip. Raak daarna het water een stukje van de clip af aan met een druppeltje afwasmiddel.'
      ],
      voorspel: {
        vraag: 'Wat doet de voorzichtig neergelegde paperclip?',
        opties: [
          { t: 'Hij zinkt, net als de eerste.', fb: 'Als je hem laat vallen wel. Leg je hem plat en voorzichtig neer, dan draagt iets hem.' },
          { t: 'Hij blijft op het water liggen.', goed: true, fb: 'Klopt. Het wateroppervlak gedraagt zich als een vliesje.' },
          { t: 'Hij zakt langzaam, als een veertje.', fb: 'Hij zakt niet: hij blijft liggen tot je het oppervlak verstoort.' }
        ]
      },
      zie: 'Als je de paperclip voorzichtig neerlegt, kan hij op het water blijven. Rond de clip zie je een kuiltje van het water. Door afwasmiddel kan de clip naar de bodem zakken.',
      waarom: 'Staal heeft een veel grotere dichtheid dan water. Een volledig ondergedompelde paperclip zinkt. Aan het wateroppervlak helpt oppervlaktespanning om de clip te dragen: het oppervlak buigt rond de clip, als een gespannen vlies. Het is geen echt vlies. Afwasmiddel verlaagt de oppervlaktespanning, zodat de clip kan zinken.',
      dieper: 'De oppervlaktespanning langs de gebogen waterlijn levert een opwaartse krachtcomponent; ook de druk van het verplaatste water (opwaartse kracht) draagt bij. Samen kunnen die krachten het gewicht van de clip compenseren. Schaatsenrijders (insecten die over het water lopen) profiteren ook van oppervlaktespanning. Zeepmoleculen verlagen de oppervlaktespanning.',
      misvatting: 'Vaak hoor je: "Een paperclip is zo licht dat hij drijft." Het gewicht alleen is niet beslissend. Staal heeft een grotere dichtheid dan water; oppervlaktespanning is hier essentieel.',
      probeer: ['Hoeveel paperclips krijg je drijvend op één kom water?', 'Vul een glas tot de rand en tel hoeveel muntjes erbij kunnen voordat het overloopt. Kijk naar de bolling.', 'Probeer het met zout water of met warm water.'],
      veilig: ['Geen bijzonderheden.'],
      past: [['Stoffen', '../scheikunde/stoffenlab.html?niveau=onder'], ['Zeep en schoonmaken (zeep)', '../scheikunde/schoonmaak/']],
      docent: 'Bronnen: Crazy Science Teacher Resource Kit (R. Scholes), Colorado State University Physics Demonstrations: Floating Paperclip en USGS: Surface Tension and Water. Combineer met "Peper en zeep" en een overvol glas water: drie keer oppervlaktespanning, drie keer zeep.',
      tek: { voor: paperclipBeeld(false), na: paperclipBeeld(true) },
      alt: { voor: 'Een metalen paperclip wordt plat bij het oppervlak van een kom water gehouden.', na: 'Eén paperclip ligt op de bodem. De andere rust in een ondiep kuiltje in het wateroppervlak. Een inzet vergroot dat kuiltje.' }
    },
    /* ===================================================== 31 */
    {
      id: 'ballon-soda-azijn', titel: 'Ballon die zichzelf opblaast',
      kort: 'Azijn in een fles, soda in een ballon. Zet ze samen en de ballon blaast zichzelf op.',
      vak: 'scheikunde', onderwerp: 'Reacties', label: 'thuis', tijd: '10 minuten',
      nodig: ['een klein flesje', 'azijn (ongeveer 50 mL)', 'zuiveringszout of baking soda (2 theelepels)', 'een ballon', 'een trechtertje of een opgerold papiertje'],
      stappen: [
        'Giet de azijn in het flesje.',
        'Doe met het trechtertje de baking soda in de ballon.',
        'Trek de opening van de ballon over de hals van de fles. Laat de ballon nog slap opzij hangen.',
        'Til de ballon op, zodat de soda in de azijn valt.'
      ],
      voorspel: {
        vraag: 'Waarom wordt de ballon groter?',
        opties: [
          { t: 'De lucht in de fles wordt warm en zet uit.', fb: 'De fles wordt eerder kouder dan warmer. Er komt iets nieuws bij.' },
          { t: 'Er ontstaat een nieuw gas: koolstofdioxide.', goed: true, fb: 'Klopt. Azijn en soda reageren en vormen onder andere koolstofdioxide.' },
          { t: 'De soda lost op en wordt een gas.', fb: 'De soda lost niet zomaar op als gas. Er gebeurt een reactie met de azijn.' }
        ]
      },
      zie: 'Het mengsel bruist en schuimt. De ballon wordt rechtop geblazen en groeit. De fles voelt een beetje koud aan.',
      waarom: 'Azijn is een zuur. Baking soda (natriumwaterstofcarbonaat) reageert met dat zuur. Daarbij ontstaan nieuwe stoffen: water, een opgelost zout en het gas koolstofdioxide. Dat gas kan nergens heen, behalve de ballon in. Zo blaast de ballon zichzelf op. Het ontstaan van een gas is een teken van een chemische reactie.',
      dieper: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂. Eigenlijk ontstaat eerst koolzuur (H₂CO₃), dat meteen uiteenvalt in water en koolstofdioxide. De reactie neemt warmte op (endotherm): daarom wordt de fles koeler.',
      misvatting: 'Vaak hoor je: "De ballon zit vol lucht." Er zit vooral koolstofdioxide in. Houd je een brandende lucifer in het gas uit de ballon, dan dooft hij (alleen op school).',
      probeer: ['Gebruik meer of minder soda. Meet de omtrek van de ballon met een touwtje.', 'Vervang de azijn door citroensap met een scheutje afwasmiddel: wat zie je?', 'Weeg alles voor en na de reactie, met de ballon erop. Blijft de massa gelijk? (Let op: een grote ballon krijgt ook opwaartse kracht van de lucht.)'],
      veilig: ['Gebruik geen kristalsoda (schoonmaaksoda). Dat is een andere stof, die je ogen irriteert.', 'Houd de opening van de fles niet naar iemands gezicht.', 'Azijn prikt in je ogen; spoel met water.'],
      past: [['Zuren en basen', '../scheikunde/zuren-basen/'], ['Reactievergelijkingen', '../scheikunde/reactielab.html']],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes), met de varianten "magic lemon suds" en de vulkaan. Bij massabehoud meten: de opwaartse kracht op de opgeblazen ballon geeft een schijnbaar massaverlies; mooi discussiepunt in de bovenbouw.',
      tek: {
        voor: S(tafel + '<path class="fl" d="M130 212 V150 Q130 130 150 122 V100 H170 V122 Q190 130 190 150 V212z"/><rect class="w" x="133" y="180" width="54" height="29"/>' + '<path class="bal" d="M168 96 q40 0 50 30 q4 18 -16 16 q-24 -6 -34 -40z"/><g class="kr"><circle cx="205" cy="128" r="2"/><circle cx="200" cy="133" r="2"/><circle cx="210" cy="134" r="2"/></g>' + tekst(250, 90, 'soda in de ballon') + tekst(70, 195, 'azijn')),
        na: S(tafel + '<path class="fl" d="M130 212 V150 Q130 130 150 122 V100 H170 V122 Q190 130 190 150 V212z"/><rect class="w" x="133" y="170" width="54" height="39"/><g class="bel"><circle cx="150" cy="185" r="3"/><circle cx="165" cy="178" r="3"/><circle cx="172" cy="192" r="3"/></g>' +
          '<path class="bal" d="M152 100 C100 90 110 20 160 18 C210 20 220 90 168 100z"/>' + tekst(250, 60, 'CO₂ blaast hem op'))
      },
      alt: { voor: 'Een flesje met azijn; over de hals hangt een slappe ballon met soda.', na: 'De azijn bruist en de ballon staat rechtop en is opgeblazen.' }
    },
    /* ===================================================== 32 */
    {
      id: 'zout-op-ijs', titel: 'IJsblokje vissen met zout',
      kort: 'Leg een touwtje op een ijsblokje en strooi er zout op. Even wachten en je tilt het blokje op.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '10 minuten',
      nodig: ['ijsblokjes', 'twee schoteltjes', 'keukenzout', 'een touwtje of draad van 20 cm'],
      stappen: [
        'Leg op elk schoteltje een ijsblokje.',
        'Strooi zout op één ijsblokje. Kijk na een paar minuten welk blokje sneller smelt.',
        'Leg nu een touwtje over een nieuw ijsblokje en strooi er een snufje zout op.',
        'Wacht een halve minuut en til het touwtje op.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je het touwtje na een halve minuut optilt?',
        opties: [
          { t: 'Het touwtje komt los, het ijs is gesmolten.', fb: 'Het ijs onder het zout smelt eerst wel een beetje. Maar daarna gebeurt er nog iets.' },
          { t: 'Het ijsblokje hangt aan het touwtje.', goed: true, fb: 'Klopt. Het touwtje is vastgevroren.' },
          { t: 'Het ijsblokje breekt in tweeën.', fb: 'Het blijft heel. Het touwtje vriest vast.' }
        ]
      },
      zie: 'Het ijsblokje met zout smelt sneller en wordt nat. Het touwtje vriest vast in het ijs, zodat je het blokje kunt optillen.',
      waarom: 'Zuiver water bevriest bij 0 °C. Zout water bevriest pas bij een lagere temperatuur. Het zout lost op in het dunne laagje water op het ijs. Daardoor kan het ijs daar niet bevroren blijven en smelt het. Smelten kost warmte. Die warmte wordt uit het ijs en het water gehaald: de plek wordt kouder dan 0 °C. Rond het touwtje verdunt het zoute water en bevriest het opnieuw. Het touwtje zit vast.',
      dieper: 'Dit heet vriespuntsdaling. Een mengsel van ijs en zout kan wel -20 °C koud worden. Vroeger maakte men zo ijs in een emmer met ijs en zout. Strooizout op de weg werkt hetzelfde, maar niet meer als het kouder is dan ongeveer -10 °C.',
      misvatting: 'Vaak hoor je: "Zout is warm, daarom smelt het ijs." Het zout geeft geen warmte. Het ijs wordt juist kouder als het smelt.',
      probeer: ['Zet in de vriezer een bekertje water en een bekertje zout water. Welke bevriest eerst?', 'Meet met een thermometer de temperatuur van ijs met en zonder zout.', 'Werkt suiker ook?'],
      veilig: ['Houd ijs met zout niet lang vast: het wordt zo koud dat het pijn doet aan je huid.'],
      past: [['Stoffen', '../scheikunde/stoffenlab.html?niveau=onder']],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes, "The magic of salt and water"). Met een thermometer in een bekerglas met ijs en zout is de temperatuurdaling goed te meten.',
      tek: {
        voor: S('<ellipse class="bord" cx="160" cy="180" rx="110" ry="24"/><rect class="ijs" x="130" y="130" width="60" height="50" rx="6"/>' + '<path class="dr2" d="M100 60 Q130 140 160 128 Q190 118 220 60"/>' + '<g class="kr"><circle cx="150" cy="128" r="2"/><circle cx="160" cy="125" r="2"/><circle cx="170" cy="128" r="2"/></g>' + tekst(160, 40, 'touwtje en zout')),
        na: S('<ellipse class="bord" cx="160" cy="215" rx="110" ry="20"/><path class="dr2" d="M160 20 V118"/><rect class="ijs" x="130" y="118" width="60" height="50" rx="6"/>' + pijl(230, 160, 230, 110) + tekst(221, 190, 'hangt aan het touwtje'))
      },
      alt: { voor: 'Een ijsblokje op een schoteltje met een touwtje erover en zout erop.', na: 'Het ijsblokje hangt aan het touwtje boven het schoteltje.' }
    },
    /* ===================================================== 33 */
    {
      id: 'vortexkanon', titel: 'Luchtkanon met rookringen',
      kort: 'Een bekertje met een ballonvel schiet ringen van lucht die een kaars op afstand uitblazen.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'begeleiding', tijd: '20 minuten',
      nodig: ['een leeg yoghurtbekertje of een bekertje van 250 mL', 'een ballon', 'een elastiekje', 'een schaar', 'een waxinelichtje en lucifers', 'eventueel een wierookstokje voor rook'],
      stappen: [
        'Maak een rond gat van ongeveer 1,5 cm in de bodem van het bekertje.',
        'Knip de hals van de ballon af. Span de ballon over de open kant van het bekertje en zet hem vast met het elastiekje.',
        'Zet het lichtje op tafel en steek het aan.',
        'Richt het gat op de vlam, trek het ballonvel naar achteren en laat los. Begin dichtbij en ga steeds verder weg.'
      ],
      voorspel: {
        vraag: 'Tot hoe ver kun je de kaars uitschieten?',
        opties: [
          { t: 'Alleen vlakbij, zoals bij blazen met je mond.', fb: 'Een gewone blaas verwaait snel. Het kanon maakt iets dat bij elkaar blijft.' },
          { t: 'Van een flink stuk verder dan je met je mond kunt blazen.', goed: true, fb: 'Klopt. Het kanon schiet een draaiende ring lucht die bij elkaar blijft.' },
          { t: 'Helemaal niet: er komt te weinig lucht uit.', fb: 'Er komt maar een klein beetje lucht uit. Maar die lucht draait in een ring en komt ver.' }
        ]
      },
      zie: 'Met een tik op het vel gaat de vlam uit, ook op meer dan een meter afstand. Met rook in het bekertje zie je draaiende ringen door de lucht zweven.',
      waarom: 'Als je het vel loslaat, wordt er snel een pakje lucht door het gat geduwd. De lucht in het midden gaat het snelst. De lucht aan de rand wordt afgeremd door het stilstaande luchtje eromheen en rolt naar buiten en terug. Zo ontstaat een draaiende ring, als een donut die om zichzelf rolt. Zo’n ring blijft lang bij elkaar en reist ver door de kamer.',
      dieper: 'Dit heet een ringvortex (toroïdale wervel). Een gewone windstoot verspreidt zich snel en verliest zijn snelheid. In een ringvortex draait de lucht steeds rond, waardoor de energie bij elkaar blijft. Dolfijnen blazen zulke ringen onder water, en bij vulkanen zie je soms ringen van rook.',
      misvatting: 'Vaak hoor je: "Het kanon blaast heel hard." Er komt maar een klein beetje lucht uit. Het geheim is de draaiende vorm, niet de kracht.',
      probeer: ['Maak het gat groter of kleiner. Bij welk gat schiet je het verst?', 'Doe wat rook van een wierookstokje in het bekertje en schiet in een donkere kamer met een lamp erop.', 'Maak een groot kanon van een emmer of doos.'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Zet het lichtje op een onbrandbare ondergrond en haren vast.', 'Schiet niet met rook in een ruimte met een rookmelder.'],
      past: [['Gassen en druk', '../natuurkunde/gaslab.html']],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes, "Vortex experiment"). Laat leerlingen een onderzoek opzetten: afstand waarop de vlam dooft bij verschillende gatgroottes.',
      tek: {
        voor: S(tafel + '<path class="bk" d="M40 110 L100 90 V170 L40 150z"/><path class="bal" d="M30 108 q-14 22 0 44 l10 -2 V110z"/><rect class="ka" x="250" y="186" width="30" height="14" rx="3"/>' + vlam(265, 184) + tekst(160, 60, 'tik op het ballonvel')),
        na: S(tafel + '<path class="bk" d="M40 110 L100 90 V170 L40 150z"/><path class="bal" d="M30 108 q-14 22 0 44 l10 -2 V110z"/><rect class="ka" x="250" y="186" width="30" height="14" rx="3"/>' + '<path class="rk" d="M265 182 q-6 -12 2 -22 q6 10 -2 22z"/>' +
          '<ellipse class="ring" cx="150" cy="130" rx="10" ry="22"/><ellipse class="ring" cx="215" cy="160" rx="10" ry="22"/>' + pijl(110, 130, 135, 135) + tekst(160, 60, 'een ring lucht blaast de vlam uit'))
      },
      alt: { voor: 'Een bekertje met een ballonvel aan de achterkant en een brandend lichtje op afstand.', na: 'Ringen lucht vliegen uit het gat naar de vlam, die uit is.' }
    },
    /* ===================================================== 34 */
    {
      id: 'pingpong-trechter', titel: 'Pingpongbal die je niet kunt wegblazen',
      kort: 'Blaas zo hard je kunt in een trechter met een pingpongbal. De bal blijft zitten.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'thuis', tijd: '10 minuten',
      nodig: ['een plastic flessenhals (laat een volwassene de bovenkant van een fles afknippen) of een keukentrechter', 'een pingpongbal'],
      stappen: [
        'Leg de pingpongbal in de trechter.',
        'Houd de trechter met de opening schuin omhoog.',
        'Blaas hard door de smalle kant.',
        'Probeer daarna: houd de trechter met de opening naar beneden, blaas hard en laat de bal los.'
      ],
      voorspel: {
        vraag: 'Wat doet de bal als je hard blaast?',
        opties: [
          { t: 'Hij vliegt de trechter uit.', fb: 'Dat zou je denken. Maar hoe harder je blaast, hoe vaster hij lijkt te zitten.' },
          { t: 'Hij blijft in de trechter liggen en danst een beetje.', goed: true, fb: 'Klopt. De snelle lucht langs de bal heeft een lagere druk.' },
          { t: 'Hij wordt plat gedrukt.', fb: 'Een pingpongbal is te stevig. Hij blijft rond.' }
        ]
      },
      zie: 'Hoe harder je blaast, hoe beter de bal in de trechter blijft. Zelfs met de opening naar beneden valt hij niet, zolang je blaast.',
      waarom: 'De lucht die je blaast, moet door de smalle spleet tussen bal en trechter. Daar gaat de lucht heel snel. Snel stromende lucht duwt minder hard opzij dan stilstaande lucht: de druk is daar lager. Onder de bal (bij de spleet) is de druk dus laag. Aan de buitenkant duwt de gewone luchtdruk de bal terug de trechter in.',
      dieper: 'Dit is het principe van Bernoulli: waar een stroming sneller gaat, is de druk lager. Het werkt ook met twee lege blikjes op een rij rietjes: blaas ertussen en ze rollen naar elkaar toe in plaats van uit elkaar.',
      misvatting: 'Vaak hoor je: "De lucht moet om de bal heen een langere weg afleggen en gaat daarom sneller." Die uitleg klopt niet (ook niet bij een vliegtuigvleugel). De lucht gaat sneller omdat hij door een smalle opening moet.',
      probeer: ['Zet twee lege blikjes op een bedje van rietjes en blaas ertussen. Wat gebeurt er?', 'Houd twee vellen papier naast elkaar voor je mond en blaas ertussen.', 'Houd de pingpongbal in de straal van een föhn (koude stand). Waarom valt hij niet?'],
      veilig: ['Laat een volwassene de fles doorknippen; de rand is scherp.', 'Blaas niet te lang achter elkaar: je kunt duizelig worden.'],
      past: [['Druk', '../natuurkunde/druk.html'], ['Gassen en druk', '../natuurkunde/gaslab.html']],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes, "Cooly Bernoulli" en "Moving cans"). Let op: de kit legt dit uit met "de lucht legt een langere weg af"; dat is de bekende misvatting van de gelijke doorlooptijd. Hier staat de juiste uitleg.',
      tek: {
        voor: S('<path class="l" d="M180 60 L70 110 V130 L180 180"/><path class="l" d="M20 120 H60"/><circle class="bal3" cx="140" cy="120" r="18"/>' + tekst(240, 60, 'trechter met bal')),
        na: S('<path class="l" d="M180 60 L70 110 V130 L180 180"/><path class="l" d="M20 120 H60"/><circle class="bal3" cx="140" cy="120" r="18"/>' +
          pijl(20, 110, 55, 110) + '<path class="ac dun" d="M120 104 Q150 84 190 70"/><path class="ac dun" d="M120 136 Q150 156 190 170"/>' + pijl(210, 120, 165, 120) + tekst(205, 30, 'snelle lucht: lage druk') + tekst(205, 210, 'luchtdruk duwt terug'))
      },
      alt: { voor: 'Een liggende trechter met een pingpongbal erin.', na: 'Er wordt in de trechter geblazen; lucht stroomt langs de bal en de bal blijft zitten.' }
    },
    /* ===================================================== 35 */
    {
      id: 'krant-liniaal', titel: 'De sterkste krant',
      kort: 'Leg een krant over een lat en sla op het uitstekende eind. De krant gaat niet omhoog.',
      vak: 'natuurkunde', onderwerp: 'Druk en gassen', label: 'begeleiding', tijd: '5 minuten',
      nodig: ['een oude dunne houten lat (die stuk mag)', 'een grote krant (dubbel vel)', 'een tafel met een rechte rand', 'een veiligheidsbril'],
      stappen: [
        'Leg de lat op tafel, met een derde over de rand.',
        'Leg de krant open over het deel van de lat op tafel. Strijk hem glad, zodat er bijna geen lucht onder zit.',
        'Duw eerst langzaam op het uitstekende eind. Wat doet de krant?',
        'Leg alles weer recht en sla nu snel en hard op het uitstekende eind.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je snel en hard op de lat slaat?',
        opties: [
          { t: 'De krant vliegt omhoog, net als bij langzaam duwen.', fb: 'Bij langzaam duwen komt de krant inderdaad omhoog. Bij een snelle klap is er geen tijd voor iets.' },
          { t: 'De krant blijft liggen en de lat breekt.', goed: true, fb: 'Klopt. De lucht kan niet snel genoeg onder de krant komen.' },
          { t: 'De krant scheurt doormidden.', fb: 'De krant blijft heel. Het zwakste punt is de lat.' }
        ]
      },
      zie: 'Bij langzaam duwen gaat de krant gewoon omhoog. Bij een snelle klap blijft de krant liggen en knapt de lat bij de rand van de tafel.',
      waarom: 'De lucht drukt met grote kracht op de hele krant. Normaal duwt de lucht onder de krant even hard terug. Als je langzaam duwt, stroomt er lucht onder de krant en komt hij makkelijk omhoog. Bij een snelle klap is daar geen tijd voor. Onder de krant ontstaat even een lagere druk. De lucht erboven drukt de krant dan zo hard naar beneden dat de lat breekt.',
      dieper: 'Op een krant van 0,5 bij 0,7 meter drukt de lucht met ongeveer 35 000 newton: het gewicht van 3,5 ton. Je merkt daar normaal niets van omdat de druk aan alle kanten even groot is. Ook de traagheid van het papier helpt mee.',
      misvatting: 'Vaak hoor je: "De lucht houdt de krant altijd vast." Duw je langzaam, dan gaat de krant gewoon omhoog. Het werkt alleen bij een snelle klap.',
      probeer: ['Gebruik een half vel en een heel vel krant. Wat maakt het uit?', 'Leg er een vel papier op in plaats van krant.'],
      veilig: ['Alleen met een volwassene erbij of op school.', 'Draag een veiligheidsbril: er kunnen splinters vliegen.', 'Sla met de zijkant van je hand, niet met een hamer.'],
      past: [['Druk', '../natuurkunde/druk.html'], ['Gassen en druk', '../natuurkunde/gaslab.html']],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes, "The newspaper trick"). Laat de leerlingen eerst de kracht van de lucht op de krant uitrekenen (F = p × A).',
      tek: {
        voor: S('<rect class="bk" x="20" y="130" width="200" height="90"/><rect class="lat" x="90" y="122" width="200" height="8"/><path class="kr2" d="M30 128 H200 L195 116 H35z"/>' + pijl(270, 70, 270, 112) + tekst(110, 100, 'krant over de lat')),
        na: S('<rect class="bk" x="20" y="130" width="200" height="90"/><rect class="lat" x="90" y="122" width="132" height="8"/><g transform="rotate(35 222 126)"><rect class="lat" x="222" y="122" width="68" height="8"/></g><path class="kr2" d="M30 128 H200 L195 116 H35z"/>' +
          pijl(80, 60, 80, 110) + pijl(150, 60, 150, 110) + tekst(115, 48, 'luchtdruk') + tekst(270, 60, 'krak!'))
      },
      alt: { voor: 'Een lat steekt over de tafelrand uit, met een krant over het deel op tafel.', na: 'De lat is bij de tafelrand gebroken; de krant ligt nog plat. Pijlen tonen de luchtdruk op de krant.' }
    },
    /* ===================================================== 36 */
    {
      id: 'zeepbel-rietje', titel: 'Zeepbel die je kunt doorprikken',
      kort: 'Vergelijk wat er gebeurt met een droog en een nat rietje bij een zeepbel.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'thuis', tijd: '10 minuten',
      nodig: ['bellenblaas of water met een flinke scheut afwasmiddel', 'een bord met een opstaande rand', 'twee rietjes'],
      stappen: [
        'Giet een laagje zeepsop op het bord.',
        'Doop een rietje in het sop en blaas op het bord een grote halve bel.',
        'Prik met een droog rietje in de bel.',
        'Blaas een nieuwe bel. Maak het andere rietje helemaal nat met zeepsop en prik daarmee in de bel.'
      ],
      voorspel: {
        vraag: 'Wat gebeurt er als je met het natte rietje in de bel prikt?',
        opties: [
          { t: 'De bel knapt, net als met het droge rietje.', fb: 'Met het droge rietje knapt hij wel. Een nat rietje is anders.' },
          { t: 'Het rietje gaat erin en de bel blijft heel.', goed: true, fb: 'Klopt. Het zeepvlies sluit zich om het natte rietje.' },
          { t: 'De bel wordt groter.', fb: 'Hij wordt alleen groter als je erin blaast. Probeer dat ook eens!' }
        ]
      },
      zie: 'Het droge rietje laat de bel meteen knappen. Het natte rietje gaat erdoorheen en de bel blijft heel. Je kunt er zelfs een kleinere bel in blazen.',
      waarom: 'Een zeepbel is een heel dun laagje water tussen twee lagen zeepmoleculen. Een droog rietje zuigt water weg uit dat laagje. Op die plek wordt het vlies te dun en het knapt. Een nat rietje is al bedekt met hetzelfde zeepsop. Het vlies sluit zich er gewoon omheen.',
      dieper: 'Zeepmoleculen hebben een waterminnende kop en een waterafstotende staart. In het vlies zitten de staarten aan de buitenkant. De kleuren die je ziet, komen door interferentie: licht kaatst terug van de binnen- en buitenkant van het vlies. Vlak voor het knappen wordt het vlies bovenaan zo dun dat het zwart lijkt.',
      misvatting: 'Vaak hoor je: "Een bel knapt door de lucht erin." De lucht is niet het probleem. Een bel knapt als het vlies ergens te dun wordt: door uitdrogen, door iets droogs of door zwaartekracht.',
      probeer: ['Steek een natte vinger in een bel. En een droge?', 'Blaas een bel in een bel in een bel.', 'Doe een beetje suiker of glycerol in het sop. Blijven de bellen langer heel?'],
      veilig: ['Zeep prikt in je ogen; spoel met water.'],
      past: [['Zeep en schoonmaken (zeep)', '../scheikunde/schoonmaak/']],
      docent: 'Bron: Crazy Science Teacher Resource Kit (R. Scholes, "The unburstable bubble"). Leuk als goocheltruc: maak je eigen rietje stiekem nat en geef een vrijwilliger een droog rietje.',
      tek: {
        voor: S('<ellipse class="bord" cx="160" cy="195" rx="130" ry="20"/><path class="zb" d="M70 192 A90 90 0 0 1 250 192"/>' + '<line class="ri3b" x1="290" y1="40" x2="215" y2="120"/>' + tekst(80, 60, 'Zeepbel en rietje')),
        na: S('<ellipse class="bord" cx="160" cy="195" rx="130" ry="20"/><path class="zb" d="M70 192 A90 90 0 0 1 250 192"/>' + '<line class="ri3n" x1="290" y1="40" x2="175" y2="160"/>' + '<path class="zb" d="M140 192 A25 25 0 0 1 190 192"/>' + tekst(80, 60, 'nat rietje: bel blijft heel'))
      },
      alt: { voor: 'Een halve zeepbel op een bord met een rietje erbij.', na: 'Een nat rietje steekt door de zeepbel; de bel is heel en er zit een kleinere bel in.' }
    },
    /* ===================================================== 37 */
    {
      id: 'slingerdemper', titel: 'Wolkenkrabber met een slingerdemper',
      kort: 'Een slinger bovenin laat een wiebelende toren sneller stilstaan. Maar alleen met de goede lengte.',
      vak: 'natuurkunde', onderwerp: 'Krachten', label: 'thuis', tijd: '20 minuten',
      nodig: ['een stalen liniaal van 50 cm (of een lange, dunne lat)', 'twee zware boeken of een lijmklem', 'een klontje klei (ongeveer zo groot als een walnoot)', 'een moer of een sleutelring', 'naaigaren', 'een satéprikker', 'plakband'],
      stappen: [
        'Klem de liniaal rechtop vast tussen twee zware boeken. Dit is je toren.',
        'Druk de klei bovenop de toren. Duw de top opzij en laat los. De toren wiebelt een tijd heen en weer.',
        'Plak de satéprikker dwars bovenop de toren. Hang de moer aan een draadje van ongeveer 10 cm aan het uitstekende eind.',
        'Plak de moer vast tegen de toren, zodat hij niet kan slingeren. Duw de top opzij en laat los. Tel hoe lang de toren wiebelt.',
        'Haal het plakband weg. Nu kan de moer vrij slingeren. Duw de top even ver opzij en tel opnieuw.',
        'Maak het draadje steeds een beetje langer of korter. Zoek de lengte waarbij de toren het snelst stilstaat.'
      ],
      voorspel: {
        vraag: 'Wanneer staat de toren het snelst stil?',
        opties: [
          { t: 'Als de moer vastzit. Een gewicht bovenin houdt de toren stil.', fb: 'Dat denken veel mensen. Maar met de moer vast wiebelt de toren gewoon lang door.' },
          { t: 'Als de moer vrij slingert, aan een draadje met de goede lengte.', goed: true, fb: 'Klopt. De slinger neemt de beweging van de toren over.' },
          { t: 'Het maakt niet uit, want de moer weegt allebei de keren even veel.', fb: 'Het gewicht is gelijk, maar wat de moer doet is anders. Kijk goed naar de moer.' }
        ]
      },
      zie: 'Met de moer vast wiebelt de toren lang na. Met de vrije slinger gaat de moer flink heen en weer, en de toren komt veel sneller tot rust. Bij een verkeerde draadlengte helpt de slinger bijna niet.',
      waarom: 'Elke toren gaat in zijn eigen tempo heen en weer. Een slinger heeft ook een eigen tempo. Dat hangt af van de lengte van het draadje. Zijn de twee tempo’s gelijk, dan neemt de slinger de beweging van de toren over. De slinger zwaait dan steeds zo dat hij de toren terugtrekt. De beweging zit nu vooral in de slinger, en de lucht remt die af. Een moer die vastzit, kan dat niet. Die maakt de toren alleen een beetje zwaarder.',
      dieper: 'Dit heet een afgestemde massademper. Het eigen tempo heet de eigenfrequentie. Zijn de eigenfrequenties van toren en slinger gelijk, dan gaat de energie van de toren naar de slinger. Zonder rem gaat die energie ook weer terug: dan wiebelen toren en slinger om de beurt. Daarom hebben echte massadempers een rem, bijvoorbeeld met olie. De wolkenkrabber Taipei 101 in Taiwan heeft bovenin een grote stalen bal aan kabels die zo werkt.',
      misvatting: 'Vaak hoor je: "Een zwaar gewicht bovenin maakt een toren stabieler." Een vast gewicht laat de toren niet sneller stilstaan, en tegen omvallen helpt een hangend gewicht ook niet. Een massademper werkt alleen als het gewicht kan bewegen, in hetzelfde tempo als de toren.',
      probeer: ['Maak het draadje twee keer zo lang. Helpt de slinger dan nog?', 'Plak een stukje karton aan de moer, zodat de lucht hem meer remt. Staat de toren nu sneller stil?', 'Gebruik een zwaardere moer. Wat verandert er?'],
      veilig: ['Een stalen liniaal kan hard terugveren. Houd je gezicht er niet vlak boven.'],
      past: [['Kracht en beweging', '../natuurkunde/kracht-en-beweging/'], ['Geluid (trillingen)', '../natuurkunde/geluidlab.html']],
      docent: 'Gecorrigeerde versie van de "wolkenkrabber" uit het filmpje (#721). Daar hangt een gewicht aan de dop van een fles; dat maakt de fles niet stabieler. Hier slingert de demper echt. Afstemmen vraagt wat proberen: met een stalen liniaal van 50 cm en een klontje klei past naar schatting een draadje van 5 tot 15 cm (berekend, nog niet uitgeprobeerd). Een liniaal van 30 cm is te stijf; dan wordt het draadje te kort. Goed bij trillingen, eigenfrequentie en resonantie.',
      tek: { voor: slingerBeeld(false), na: slingerBeeld(true) },
      alt: { voor: 'Liniaaltoren met klei bovenop en een moer aan een draad. Een pijl geeft de richting van de startduw.', na: 'Beide torens kregen dezelfde startduw. Op hetzelfde moment daarna heeft de toren met vaste moer een grotere uitslag dan de toren met een goed afgestemde, vrije slinger.' }
    },
    /* ===================================================== laagjestoren */
    {
      id: 'laagjestoren', titel: 'Laagjestoren',
      kort: 'Giet honing, siroop, afwasmiddel, water, olie en spiritus in één glas. Ze blijven als laagjes op elkaar liggen.',
      vak: 'scheikunde', onderwerp: 'Stoffen', label: 'begeleiding', tijd: '20 minuten',
      nodig: ['een hoog, smal glas', 'honing', 'limonadesiroop (rood)', 'afwasmiddel (groen)', 'water met een druppel blauwe kleurstof', 'zonnebloemolie', 'spiritus (blauw of paars)', 'een eetlepel', 'een kurkje, een plastic kraaltje, een druif en een moer'],
      stappen: [
        'Giet de honing in het midden van het glas, zonder de wand te raken. Zo dik als een duim is genoeg.',
        'Giet de siroop er heel langzaam bovenop. Laat hem langs de wand lopen.',
        'Doe hetzelfde met het afwasmiddel en daarna met het gekleurde water. Giet over de bolle kant van een lepel, dan mengt het minder.',
        'Giet de olie erop, en als laatste de spiritus. Spiritus giet je alleen op de olie, nooit direct op het water.',
        'Laat het kurkje, het kraaltje, de druif en de moer één voor één in het glas vallen.'
      ],
      voorspel: {
        vraag: 'Waar blijft de druif hangen?',
        opties: [
          { t: 'Hij drijft bovenop, want hij is klein.', fb: 'Klein zegt niets. Het gaat erom hoe zwaar hij is voor zijn grootte.' },
          { t: 'Hij zakt door een paar lagen en blijft dan in het midden hangen.', goed: true, fb: 'Klopt. Hij zakt tot hij een laag tegenkomt die zwaarder is dan hij.' },
          { t: 'Hij zakt helemaal naar de bodem.', fb: 'Honing en siroop zijn zwaarder dan een druif. Daar zakt hij niet doorheen.' }
        ]
      },
      zie: 'De vloeistoffen blijven als gekleurde laagjes liggen: honing onderop, dan siroop, afwasmiddel, water, olie en bovenop spiritus. Het kurkje drijft bovenop. Het kraaltje blijft op het water liggen, de druif op de siroop en de moer zakt naar de bodem.',
      waarom: 'Elke vloeistof heeft een eigen dichtheid: hoe zwaar hij is voor zijn grootte. Eén kubusje honing (1 cm³) weegt ongeveer 1,4 gram, één kubusje water 1 gram en één kubusje olie maar 0,92 gram. De zwaarste vloeistof zakt naar beneden, de lichtste blijft bovenop. Een voorwerp zakt door alle lagen die lichter zijn dan het voorwerp, en blijft liggen op de eerste laag die zwaarder is.',
      dieper: 'Dichtheid ρ = m : V, in g/cm³. Ongeveer: honing 1,4; limonadesiroop 1,3; afwasmiddel 1,05; water 1,0; zonnebloemolie 0,92; spiritus 0,80. Water en spiritus mengen goed met elkaar; daarom ligt de olie ertussen. Honing, siroop en afwasmiddel lossen ook in water op als je roert of te snel giet.',
      misvatting: 'Vaak hoor je: "Dikke vloeistoffen liggen onderop." Dik (stroperig) en zwaar zijn niet hetzelfde. Olie is dikker dan water, maar ligt er toch bovenop.',
      probeer: ['Roer voorzichtig in het water en de spiritus. Wat gebeurt er?', 'Laat een ijsblokje vallen. Waar blijft het?', 'Giet de lagen in een andere volgorde. Komen ze toch op dezelfde plek?'],
      veilig: ['Spiritus is brandbaar en giftig. Doe dit met een volwassene of op school, ver van vuur.', 'Eet en drink niets uit het glas, ook de druif niet.', 'Giet niets door de gootsteen. Doe de resten in een dichte pot en lever die in bij het klein chemisch afval.'],
      past: [['Dichtheid', '../natuurkunde/dichtheid/index.html'], ['Drijven en zinken', '../natuurkunde/drijvenlab/index.html']],
      docent: 'Klassieke dichtheidstoren. Waarden verschillen per merk; afwasmiddel en water liggen dicht bij elkaar, dus giet het water heel voorzichtig. Het lab Dichtheid heeft dezelfde toren om eerst te voorspellen.',
      tek: {
        voor: S(tafel + glas(120, 40, 80, 172) + '<rect x="123" y="182" width="74" height="27" style="fill:#f59e0b"/>' + tekst(250, 200, 'honing') + '<rect x="215" y="40" width="30" height="40" rx="4" style="fill:#ef6b6b;stroke:#16233b;stroke-width:2"/>' + pijl(215, 70, 180, 150) + tekst(250, 30, 'giet langzaam')),
        na: S(tafel + '<rect x="123" y="182" width="74" height="27" style="fill:#f59e0b"/><rect x="123" y="155" width="74" height="27" style="fill:#ef6b6b"/><rect x="123" y="128" width="74" height="27" style="fill:#6ee7a0"/><rect x="123" y="101" width="74" height="27" style="fill:#93c5fd"/><rect x="123" y="74" width="74" height="27" style="fill:#fde047"/><rect x="123" y="50" width="74" height="24" style="fill:#c4b5fd"/>' + glas(120, 40, 80, 172) +
          '<circle cx="140" cy="44" r="6" style="fill:#c99a66;stroke:#16233b;stroke-width:1.5"/><circle cx="160" cy="95" r="6" style="fill:#f472b6;stroke:#16233b;stroke-width:1.5"/><circle cx="178" cy="149" r="6" style="fill:#7c3aed;stroke:#16233b;stroke-width:1.5"/><circle cx="150" cy="202" r="6" style="fill:#64748b;stroke:#16233b;stroke-width:1.5"/>' +
          tekst(235, 58, 'spiritus', 'start') + tekst(235, 92, 'olie', 'start') + tekst(235, 119, 'water', 'start') + tekst(222, 146, 'afwasmiddel', 'start') + tekst(235, 173, 'siroop', 'start') + tekst(235, 200, 'honing', 'start'))
      },
      alt: { voor: 'Een glas met onderin een laagje honing. Er wordt langzaam rode siroop bij gegoten.', na: 'Een glas met zes gekleurde laagjes. Het kurkje drijft bovenop, het kraaltje ligt op het water, de druif op de siroop en de moer op de bodem.' }
    }
  ];

  // Precisiebeelden: inhoudelijke geometrie en ontleding waar een rasterbeeld niet voldoende is.
  const verfijnde = (id,inhoud) => schema(id,`<defs>
      <linearGradient id="${id}-glas"><stop stop-color="#a9ccd9" stop-opacity=".7"/><stop offset=".14" stop-color="#fff" stop-opacity=".8"/><stop offset=".37" stop-color="#edf7fa" stop-opacity=".3"/><stop offset=".85" stop-color="#a8d1df" stop-opacity=".5"/><stop offset="1" stop-color="#749eae" stop-opacity=".55"/></linearGradient>
      <linearGradient id="${id}-metaal"><stop stop-color="#637783"/><stop offset=".18" stop-color="#f2f7fa"/><stop offset=".48" stop-color="#a5b4bd"/><stop offset=".75" stop-color="#dce6ec"/><stop offset="1" stop-color="#536775"/></linearGradient>
      <linearGradient id="${id}-koper"><stop stop-color="#92502f"/><stop offset=".23" stop-color="#e4a77d"/><stop offset=".55" stop-color="#b76b43"/><stop offset=".83" stop-color="#f0c39b"/><stop offset="1" stop-color="#8b5035"/></linearGradient>
      <radialGradient id="${id}-bal" cx="33%" cy="28%" r="72%"><stop stop-color="#fff"/><stop offset=".7" stop-color="#fefefe"/><stop offset="1" stop-color="#9baab3"/></radialGradient>
      <linearGradient id="${id}-papier" x2="0%" y2="100%"><stop stop-color="#fff9e2"/><stop offset="1" stop-color="#dbb775"/></linearGradient>
      </defs>${inhoud}`);
  function kaartGlas(na){
    const id=na?'kaartglas-na':'kaartglas-voor',top=na?52:39,bot=na?175:169,l=na?111:100,r=na?209:220,lb=na?100:111,rb=na?220:209;
    const contour=`M${l} ${top}L${lb} ${bot}Q160 ${bot+8} ${rb} ${bot}L${r} ${top}`;
    return verfijnde(id,`<ellipse cx="160" cy="${bot+27}" rx="70" ry="8" fill="#b2c3cc" opacity=".4"/>
      <path d="${contour}Z" fill="url(#${id}-glas)" stroke="#486776" stroke-width="2"/>
      <path d="M${l+4} ${top+3}L${lb+4} ${bot-4}Q160 ${bot+3} ${rb-4} ${bot-4}L${r-4} ${top+3}Z" fill="url(#${id}-water)" opacity=".84"/>
      <ellipse cx="160" cy="${top}" rx="${(r-l)/2}" ry="8" fill="#e6f5fb" stroke="#6e95a5" stroke-width="1.5"/>
      ${labLijn(`M${l+8} ${top+12}L${lb+8} ${bot-14}`,'#fff',3)}
      <rect x="91" y="${na?bot:top-4}" width="138" height="6" rx="2" fill="url(#${id}-papier)" stroke="#89754f" stroke-width="1.5"/>
      ${na?kop(id,'M126 220V190')+kop(id,'M160 220V190')+kop(id,'M194 220V190')+labTekst(160,236,'Luchtdruk omhoog',{n:11}):labTekst(160,213,'Vol glas met kaartje',{n:11})}`);
  }
  function olieSchema(na){
    const id='olie-schema-na';return verfijnde(id,`<rect x="25" y="32" width="124" height="162" rx="13" fill="#fff" stroke="#cedde4"/><rect x="171" y="32" width="124" height="162" rx="13" fill="#fff" stroke="#cedde4"/>
    ${doorsnedeGlas(id,87,68,88,176,112)}${doorsnedeGlas(id,233,68,88,176,null)}
    <path d="M193 112H273L271 167Q270 173 263 173H203Q196 173 195 167Z" fill="#eac66a" opacity=".65"/><path d="M193 112H273" stroke="#b19743" stroke-width="1.4"/>
    <path d="M70 53L106 163" stroke="#6e8691" opacity=".6" stroke-width="7" stroke-linecap="round"/><path d="M70 53L106 163" stroke="#fff" opacity=".7" stroke-width="2"/>
    <path d="M216 53L235 112" stroke="#7794a1" opacity=".6" stroke-width="7" stroke-linecap="round"/><path d="M216 53L235 112" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M235 112L252 163" stroke="#cabb85" stroke-width="6" opacity=".16"/>
    ${labTekst(87,208,'Water')}${labTekst(233,208,'Olie')}${labTekst(160,229,'Schematisch · brekingsindex',{n:10})}`);
  }
  function koperSchema(){
    const id='koper-wervelstroom';return verfijnde(id,`<ellipse cx="111" cy="210" rx="38" ry="7" fill="#b9c9d0"/>
    <rect x="76" y="37" width="70" height="156" fill="url(#${id}-koper)" stroke="#885734" stroke-width="1.5"/><ellipse cx="111" cy="37" rx="35" ry="9" fill="#b9744d" stroke="#825137"/><ellipse cx="111" cy="37" rx="27" ry="6" fill="#563a2d"/>
    <path d="M95 47H126V190H95Z" fill="#f3f8fb" stroke="#885734" stroke-dasharray="3 2" opacity=".9"/><rect x="96" y="92" width="29" height="31" rx="3" fill="url(#${id}-metaal)" stroke="#475f6d"/>
    <ellipse cx="111" cy="84" rx="43" ry="8" fill="none" stroke="#1d6389" stroke-width="2.4" stroke-dasharray="5 2"/><ellipse cx="111" cy="133" rx="43" ry="8" fill="none" stroke="#a94d2b" stroke-width="2.4" stroke-dasharray="5 2"/>
    ${kop(id,'M38 81V148')}${labTekst(38,164,'val',{n:10})}${labLijn('M150 103H192')}${labTekst(197,100,'Magneet',{anker:'start'})}${labLijn('M151 133L191 157')}${labTekst(197,158,'Wervelstromen',{anker:'start',n:10})}${labTekst(160,228,'Doorsnede · remt de vallende magneet',{n:11})}`);
  }
  function citroenSchema(){
    const id='citroen-serie';const helften=[79,241].map(x=>`<path d="M${x-54} 188Q${x-47} 133 ${x} 135Q${x+47} 133 ${x+54} 188Q${x} 207 ${x-54} 188Z" fill="#e9b71f" stroke="#b58b18" stroke-width="1.5"/><ellipse cx="${x}" cy="185" rx="53" ry="12" fill="#ffe89a" stroke="#c9a13a"/><ellipse cx="${x}" cy="185" rx="43" ry="9" fill="#fbd85b"/><rect x="${x-29}" y="122" width="12" height="58" rx="1" fill="url(#${id}-koper)" stroke="#805139"/><rect x="${x+18}" y="122" width="12" height="58" rx="1" fill="url(#${id}-metaal)" stroke="#6b7b83"/>${labTekst(x-23,172,'Cu',{n:9})}${labTekst(x+24,172,'Zn',{n:9})}`).join('');
    return verfijnde(id,`${helften}<rect x="104" y="26" width="112" height="52" rx="7" fill="#425764" stroke="#263b45" stroke-width="1.5"/><rect x="115" y="34" width="90" height="30" rx="3" fill="#c3d6b8"/>${labTekst(160,55,'12:00',{n:18,kleur:'#374c37'})}${labTekst(118,69,'+',{n:10,kleur:'#fff'})}${labTekst(202,69,'−',{n:10,kleur:'#fff'})}
    ${labLijn('M56 123C51 77 70 73 118 73','#a94d2b',3)}${labLijn('M103 123Q160 90 218 123','#536775',3)}${labLijn('M265 123C273 79 249 74 202 73','#253b50',3)}
    ${labTekst(160,101,'in serie',{n:10})}${labTekst(160,230,'Koper (+) · zink (−)',{n:11})}`);
  }
  function druppelSchema(){
    const id='druppel-projectie';return verfijnde(id,`<rect x="23" y="25" width="274" height="175" rx="9" fill="#263745"/><rect x="224" y="40" width="64" height="141" rx="2" fill="#f9f8ef"/>
    <rect x="25" y="95" width="50" height="16" rx="5" fill="url(#${id}-metaal)"/><rect x="75" y="98" width="8" height="10" rx="3" fill="#c5d2d8"/>
    <rect x="117" y="40" width="24" height="37" rx="4" fill="url(#${id}-glas)" stroke="#b9dbe3"/><rect x="123" y="77" width="12" height="12" rx="3" fill="#dae7ec"/><path d="M129 88q-21 23 0 29q21-6 0-29Z" fill="#a5d6e8" stroke="#d5f8ff"/>
    <path d="M83 103H129L224 54V152L129 103Z" fill="#f07575" opacity=".28"/><path d="M83 103H129" stroke="#f05d5d" stroke-width="2.2"/>
    <ellipse cx="255" cy="103" rx="29" ry="49" fill="#ffe3c9" stroke="#ce9b8c"/><g fill="#a97767" opacity=".8"><path d="M241 80q14-13 22 3q5 10-7 12q-19-4-15-15z"/><ellipse cx="255" cy="120" rx="10" ry="5" transform="rotate(-34 255 120)"/><path d="M241 138q6-17 13 0q1 7-5 8z"/><ellipse cx="267" cy="98" rx="3" ry="7"/></g>
    ${labTekst(65,218,'Laser',{n:10})}${labTekst(129,218,'Druppel',{n:10})}${labTekst(255,218,'Projectie',{n:10})}${labTekst(255,230,'Schematisch',{n:9})}`);
  }
  function balFlesSchema(){
    const id='bal-fles-na';return verfijnde(id,`${doorsnedeGlas(id,160,146,116,209,153)}<path d="M104 27V92Q104 118 144 135V179H176V135Q216 118 216 92V27" fill="url(#${id}-glas)"/><path d="M104 27V92Q104 118 144 135V179M176 179V135Q216 118 216 92V27" fill="none" stroke="#547788" stroke-width="2"/>
    <path d="M108 67V90Q108 115 148 132V176H172V132Q212 115 212 90V67Z" fill="url(#${id}-water)" opacity=".9"/><path d="M108 67H212" stroke="#5798bc" stroke-width="1.5"/><circle cx="160" cy="62" r="15" fill="url(#${id}-bal)" stroke="#83939c" stroke-width="1.2"/>
    ${kop(id,'M160 130V83')}${labLijn('M216 66H246')}${labTekst(248,64,'Bal drijft',{anker:'start',n:10})}${labLijn('M218 152H247')}${labTekst(248,151,'Water',{anker:'start',n:10})}${labTekst(160,230,'Water bereikt de flessenhals',{n:11})}`);
  }
  // Bewaar de vier eerdere zorgvuldig afgestemde schema’s voor hevel, breking, paperclip en slinger exact.
  const pbeeld=id=>window.PROEFJES.find(p=>p.id===id);
  pbeeld('glas-water-ondersteboven').tek={voor:kaartGlas(false),na:kaartGlas(true)};
  pbeeld('onzichtbaar-glas').tek.na=olieSchema(true);
  pbeeld('magneet-koperbuis').tek.na=koperSchema();
  pbeeld('citroenbatterij').tek.na=citroenSchema();
  pbeeld('druppelmicroscoop').tek.na=druppelSchema();
  pbeeld('pingpongbal-zinkt').tek.na=balFlesSchema();

  window.PROEF_LABELS = {
    thuis: { naam: 'Thuis', uitleg: 'Veilig met spullen uit huis.' },
    begeleiding: { naam: 'Met begeleiding', uitleg: 'Doe dit met een volwassene erbij of op school.' },
    docent: { naam: 'Alleen docentdemo', uitleg: 'Alleen door een docent, in het lokaal. Niet thuis doen.' }
  };
})();
