/* Vervoegingsinvasie — alle werkwoordsvormen en de nakijkregels.
   Gecontroleerd met bronnen/vervoegingsinvasie/test.js (regels voor regelmatige werkwoorden en
   vergelijking met de grammaticalabs van Frans, Duits en Engels). Vormen alleen hier aanpassen.
   Werkt in de browser (window.VI) en in node (module.exports). */
(function (wereld) {
  'use strict';

  /* Persoon: 0 = 1e ev, 1 = 2e ev, 2 = 3e ev, 3 = 1e mv, 4 = 2e mv, 5 = 3e mv.
     Bij een vervoeging staan de zes vormen in die volgorde. */
  const TALEN = {
    frans: {
      naam: 'Frans', lang: 'fr', lab: '../../frans/grammatica/index.html', labNaam: 'Grammaticalab Frans',
      tekens: ['é', 'è', 'ê', 'ë', 'ç', 'à', 'â', 'ù', 'û', 'ô', 'î', 'ï'],
      onderwerpen: [['je', 0], ['tu', 1], ['il', 2], ['elle', 2], ['nous', 3], ['vous', 4], ['ils', 5], ['elles', 5]],
      /* geslacht voor de passé composé met être: welke uitgangen mogen bij dit onderwerp */
      uitgang: { je: ['', 'e'], tu: ['', 'e'], il: [''], elle: ['e'], nous: ['s', 'es'], vous: ['', 'e', 's', 'es'], ils: ['s'], elles: ['es'] },
      levels: [
        { naam: 'être en avoir', tijd: 'présent', labPad: '../../frans/grammatica/etre.html',
          uitleg: 'être = zijn, avoir = hebben. Typ alleen de vorm van het werkwoord. Bij je · avoir typ je ai (j’ai mag ook).',
          vervoeg: { 'être': ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], 'avoir': ['ai', 'as', 'a', 'avons', 'avez', 'ont'] },
          ufo: [['nous', 'être'], ['vous', 'être'], ['ils', 'avoir'], ['vous', 'avoir']] },
        { naam: 'Werkwoorden op -er', tijd: 'présent', labPad: '../../frans/grammatica/werkwoorden-er.html',
          uitleg: 'Haal -er van het werkwoord af. Zet de uitgang erachter: -e, -es, -e, -ons, -ez, -ent.',
          vervoeg: {
            parler: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'],
            aimer: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'],
            regarder: ['regarde', 'regardes', 'regarde', 'regardons', 'regardez', 'regardent'],
            écouter: ['écoute', 'écoutes', 'écoute', 'écoutons', 'écoutez', 'écoutent'],
            habiter: ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'],
            jouer: ['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent'],
            chanter: ['chante', 'chantes', 'chante', 'chantons', 'chantez', 'chantent'],
            travailler: ['travaille', 'travailles', 'travaille', 'travaillons', 'travaillez', 'travaillent'],
            danser: ['danse', 'danses', 'danse', 'dansons', 'dansez', 'dansent'],
            arriver: ['arrive', 'arrives', 'arrive', 'arrivons', 'arrivez', 'arrivent']
          },
          ufo: [['nous', 'manger', 'mangeons'], ['nous', 'commencer', 'commençons'], ['nous', 'nager', 'nageons'], ['vous', 'préférer', 'préférez']] },
        { naam: 'aller, faire, prendre, venir', tijd: 'présent', labPad: '../../frans/grammatica/aller-faire.html',
          uitleg: 'Deze werkwoorden zijn onregelmatig. Leer ze uit je hoofd. Let op: vous faites, ils font, ils prennent, ils viennent.',
          vervoeg: {
            aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
            faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
            prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
            venir: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent']
          },
          ufo: [['vous', 'dire', 'dites'], ['ils', 'pouvoir', 'peuvent'], ['je', 'vouloir', 'veux'], ['nous', 'boire', 'buvons']] },
        { naam: 'Passé composé', tijd: 'passé composé', labPad: '../../frans/grammatica/passe-compose-avoir.html',
          uitleg: 'Typ een vorm van avoir of être en het voltooid deelwoord: ai mangé, suis allé. Bij être past het deelwoord zich aan: elle est allée, ils sont allés.',
          pc: {
            avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], être: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
            met: { parler: ['avoir', 'parlé'], manger: ['avoir', 'mangé'], regarder: ['avoir', 'regardé'], finir: ['avoir', 'fini'],
              faire: ['avoir', 'fait'], prendre: ['avoir', 'pris'], voir: ['avoir', 'vu'], boire: ['avoir', 'bu'],
              aller: ['être', 'allé'], venir: ['être', 'venu'], arriver: ['être', 'arrivé'], partir: ['être', 'parti'],
              rester: ['être', 'resté'], tomber: ['être', 'tombé'] }
          },
          ufo: [['elle', 'naître', 'est née'], ['nous', 'lire', 'avons lu'], ['ils', 'écrire', 'ont écrit'], ['elles', 'descendre', 'sont descendues']] }
      ]
    },
    duits: {
      naam: 'Duits', lang: 'de', lab: '../../duits/grammatica/index.html', labNaam: 'Grammaticalab Duits',
      tekens: ['ä', 'ö', 'ü', 'ß'],
      onderwerpen: [['ich', 0], ['du', 1], ['er', 2], ['sie (ev.)', 2], ['es', 2], ['wir', 3], ['ihr', 4], ['sie (mv.)', 5]],
      levels: [
        { naam: 'sein en haben', tijd: 'Präsens', labPad: '../../duits/grammatica/sein-haben.html',
          uitleg: 'sein = zijn, haben = hebben. Typ alleen de vorm van het werkwoord. sie (ev.) = zij, één persoon. sie (mv.) = zij, meer personen.',
          vervoeg: { sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'] },
          ufo: [['ihr', 'sein'], ['du', 'haben'], ['ihr', 'haben'], ['du', 'sein']] },
        { naam: 'Regelmatige werkwoorden', tijd: 'Präsens', labPad: '../../duits/grammatica/praesens.html',
          uitleg: 'Haal -en van het werkwoord af. Zet de uitgang erachter: -e, -st, -t, -en, -t, -en. Eindigt de stam op -t of -d? Dan komt er een e bij: du arbeitest.',
          vervoeg: {
            spielen: ['spiele', 'spielst', 'spielt', 'spielen', 'spielt', 'spielen'],
            wohnen: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'],
            machen: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'],
            lernen: ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'],
            kaufen: ['kaufe', 'kaufst', 'kauft', 'kaufen', 'kauft', 'kaufen'],
            hören: ['höre', 'hörst', 'hört', 'hören', 'hört', 'hören'],
            kochen: ['koche', 'kochst', 'kocht', 'kochen', 'kocht', 'kochen'],
            fragen: ['frage', 'fragst', 'fragt', 'fragen', 'fragt', 'fragen'],
            arbeiten: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'],
            warten: ['warte', 'wartest', 'wartet', 'warten', 'wartet', 'warten']
          },
          ufo: [['du', 'heißen', 'heißt'], ['du', 'tanzen', 'tanzt'], ['er', 'reden', 'redet'], ['du', 'finden', 'findest']] },
        { naam: 'Sterke werkwoorden', tijd: 'Präsens', labPad: '../../duits/grammatica/sterke-werkwoorden.html',
          uitleg: 'Bij du en er/sie/es verandert de klinker: fahren → du fährst, sprechen → er spricht, sehen → er sieht. Bij ich, wir, ihr en sie (mv.) niet.',
          vervoeg: {
            fahren: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'],
            sprechen: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'],
            lesen: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'],
            sehen: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
            nehmen: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'],
            essen: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'],
            schlafen: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'],
            geben: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'],
            helfen: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'],
            laufen: ['laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen']
          },
          /* vooral du en er/sie/es: daar zit de klinkerwissel */
          nadruk: [1, 2],
          ufo: [['du', 'wissen', 'weißt'], ['er', 'werden', 'wird'], ['du', 'tragen', 'trägst'], ['ich', 'mögen', 'mag']] },
        { naam: 'Perfekt', tijd: 'Perfekt', labPad: '../../duits/grammatica/perfekt.html',
          uitleg: 'Typ een vorm van haben of sein en het voltooid deelwoord: habe gemacht, bin gefahren. Werkwoorden van beweging (gaan, rijden, komen) krijgen sein.',
          pc: {
            haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
            met: { machen: ['haben', 'gemacht'], spielen: ['haben', 'gespielt'], kaufen: ['haben', 'gekauft'], lernen: ['haben', 'gelernt'],
              sehen: ['haben', 'gesehen'], lesen: ['haben', 'gelesen'], essen: ['haben', 'gegessen'], trinken: ['haben', 'getrunken'],
              schreiben: ['haben', 'geschrieben'],
              fahren: ['sein', 'gefahren'], gehen: ['sein', 'gegangen'], kommen: ['sein', 'gekommen'], bleiben: ['sein', 'geblieben'], fliegen: ['sein', 'geflogen'] }
          },
          ufo: [['ich', 'bringen', 'habe gebracht'], ['er', 'denken', 'hat gedacht'], ['wir', 'sein', 'sind gewesen'], ['sie (ev.)', 'werden', 'ist geworden']] }
      ]
    },
    engels: {
      naam: 'Engels', lang: 'en', lab: '../../engels/grammatica/index.html', labNaam: 'Grammaticalab Engels',
      tekens: [],
      onderwerpen: [['I', 0], ['you', 1], ['he', 2], ['she', 2], ['it', 2], ['we', 3], ['they', 5]],
      levels: [
        { naam: 'to be en to have', tijd: 'present simple', labPad: '../../engels/grammatica/to-be.html',
          uitleg: 'to be = zijn: I am, you are, he is. to have = hebben: I have, she has. Typ alleen de vorm van het werkwoord.',
          vervoeg: { be: ['am', 'are', 'is', 'are', 'are', 'are'], have: ['have', 'have', 'has', 'have', 'have', 'have'] },
          ufo: [['I', 'be', 'was', 'past simple'], ['they', 'be', 'were', 'past simple'], ['she', 'have', 'had', 'past simple']] },
        { naam: 'Present simple', zonder: ['it'], tijd: 'present simple', labPad: '../../engels/grammatica/present-simple-s.html',
          uitleg: 'Bij he, she en it komt er een -s achter het werkwoord: she plays. Na -sh, -ch, -o: -es (he watches). Medeklinker + y: -ies (she studies).',
          vervoeg: {
            play: ['play', 'play', 'plays', 'play', 'play', 'play'],
            work: ['work', 'work', 'works', 'work', 'work', 'work'],
            live: ['live', 'live', 'lives', 'live', 'live', 'live'],
            like: ['like', 'like', 'likes', 'like', 'like', 'like'],
            read: ['read', 'read', 'reads', 'read', 'read', 'read'],
            watch: ['watch', 'watch', 'watches', 'watch', 'watch', 'watch'],
            go: ['go', 'go', 'goes', 'go', 'go', 'go'],
            do: ['do', 'do', 'does', 'do', 'do', 'do'],
            study: ['study', 'study', 'studies', 'study', 'study', 'study'],
            wash: ['wash', 'wash', 'washes', 'wash', 'wash', 'wash'],
            swim: ['swim', 'swim', 'swims', 'swim', 'swim', 'swim']
          },
          nadruk: [2],
          ufo: [['she', 'fly', 'flies'], ['he', 'catch', 'catches'], ['it', 'fix', 'fixes'], ['she', 'carry', 'carries']] },
        { naam: 'Past simple', zonder: ['it'], tijd: 'past simple', labPad: '../../engels/grammatica/past-simple-onregelmatig.html',
          uitleg: 'Regelmatig: -ed erachter (played, stopped, studied). Onregelmatig: leer de vorm uit je hoofd (go → went, see → saw). De vorm is voor elk onderwerp gelijk.',
          vervoeg: Object.fromEntries([['play', 'played'], ['walk', 'walked'], ['watch', 'watched'], ['live', 'lived'], ['stop', 'stopped'], ['study', 'studied'],
            ['go', 'went'], ['see', 'saw'], ['buy', 'bought'], ['eat', 'ate'], ['have', 'had'], ['make', 'made'], ['take', 'took'], ['come', 'came'],
            ['write', 'wrote'], ['drink', 'drank'], ['think', 'thought'], ['get', 'got'], ['find', 'found'], ['swim', 'swam']].map(([w, v]) => [w, Array(6).fill(v)])),
          ufo: [['they', 'bring', 'brought'], ['she', 'teach', 'taught'], ['I', 'catch', 'caught'], ['we', 'be', 'were']] },
        { naam: 'Present perfect', zonder: ['it'], tijd: 'present perfect', labPad: '../../engels/grammatica/present-perfect.html',
          uitleg: 'have of has + voltooid deelwoord: I have seen, she has gone. Bij he, she en it gebruik je has.',
          pc: {
            have: ['have', 'have', 'has', 'have', 'have', 'have'],
            met: { go: ['have', 'gone'], see: ['have', 'seen'], eat: ['have', 'eaten'], buy: ['have', 'bought'], write: ['have', 'written'],
              take: ['have', 'taken'], do: ['have', 'done'], make: ['have', 'made'], play: ['have', 'played'], visit: ['have', 'visited'],
              be: ['have', 'been'], drink: ['have', 'drunk'], break: ['have', 'broken'], speak: ['have', 'spoken'] }
          },
          ufo: [['she', 'fly', 'has flown'], ['he', 'choose', 'has chosen'], ['they', 'begin', 'have begun'], ['I', 'forget', 'have forgotten']] }
      ]
    }
  };

  /* Maak alle opdrachten van een level: { o: onderwerp, w: werkwoord, a: [goede vormen], p: persoon }. */
  function maakItems(taal, i) {
    const T = TALEN[taal], L = T.levels[i], uit = [];
    T.onderwerpen.filter(([o]) => !L.zonder || !L.zonder.includes(o)).forEach(([o, p]) => {
      if (L.vervoeg) for (const w in L.vervoeg) uit.push({ o, w, a: [L.vervoeg[w][p]], p });
      if (L.pc) for (const w in L.pc.met) {
        const [hulp, dw] = L.pc.met[w], h = L.pc[hulp][p];
        const a = hulp === 'être' ? T.uitgang[o].map(e => h + ' ' + dw + e) : [h + ' ' + dw];
        uit.push({ o, w, a, p });
      }
    });
    return uit;
  }
  /* UFO-opdrachten: [onderwerp, werkwoord, vorm?, tijd?]. Zonder vorm komt de vorm uit het level zelf. */
  function maakUfo(taal, i) {
    const T = TALEN[taal], L = T.levels[i], p = o => T.onderwerpen.find(x => x[0] === o)[1];
    return L.ufo.map(([o, w, vorm, tijd]) => ({ o, w, a: [vorm || L.vervoeg[w][p(o)]], t: tijd || '', ufo: true }));
  }

  /* ---------- nakijken ---------- */
  const zonderAccent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
  function normaliseer(s, taal) {
    let t = String(s || '').normalize('NFC').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
    const T = TALEN[taal];
    if (taal === 'frans') t = t.replace(/^j' ?/, '');
    // een getypt onderwerp ervoor mag (nous sommes, ich bin gefahren)
    const ond = T.onderwerpen.map(x => x[0].split(' ')[0].toLowerCase());
    const eerste = t.split(' ')[0];
    if (t.includes(' ') && ond.includes(eerste)) t = t.slice(eerste.length + 1);
    return t;
  }
  /* Geeft { ok: true } (goed), { ok: true, ss: 'heißt' } (goed, maar met ss getypt),
     { ok: false, accent: 'é' } (alleen een accent fout) of { ok: false }. */
  function vergelijk(invoer, item, taal) {
    const t = normaliseer(invoer, taal);
    if (!t) return { ok: false };
    for (const a of item.a) if (t === a.toLowerCase()) return { ok: true };
    if (taal === 'duits') for (const a of item.a) if (a.includes('ß') && t.replace(/ß/g, 'ss') === a.replace(/ß/g, 'ss')) return { ok: true, ss: a };
    if (taal !== 'engels') {
      const ta = zonderAccent(taal === 'duits' ? t.replace(/ß/g, 'ss') : t);
      for (const a of item.a) {
        const aa = a.toLowerCase();
        if (ta === zonderAccent(taal === 'duits' ? aa.replace(/ß/g, 'ss') : aa)) {
          const tekens = [];
          for (const ch of aa) if (zonderAccent(ch) !== ch && !t.includes(ch) && !tekens.includes(ch)) tekens.push(ch);
          if (!tekens.length) for (const ch of aa) if (zonderAccent(ch) !== ch && !tekens.includes(ch)) tekens.push(ch);
          return { ok: false, accent: tekens.join(' ') || '', vorm: a };
        }
      }
    }
    return { ok: false };
  }
  /* Kleine typafstand: hoe dicht zit een fout antwoord bij de goede vorm? */
  function afstand(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }

  /* ---------- Kiezen: geloofwaardige foute vormen ---------- */
  /* Engels: [past simple, voltooid deelwoord] (voor de foute keuzes "I seen", "has went"). */
  const ENG = { go: ['went', 'gone'], see: ['saw', 'seen'], buy: ['bought', 'bought'], eat: ['ate', 'eaten'], have: ['had', 'had'], make: ['made', 'made'],
    take: ['took', 'taken'], come: ['came', 'come'], write: ['wrote', 'written'], drink: ['drank', 'drunk'], think: ['thought', 'thought'], get: ['got', 'got'],
    find: ['found', 'found'], swim: ['swam', 'swum'], do: ['did', 'done'], be: ['was', 'been'], break: ['broke', 'broken'], speak: ['spoke', 'spoken'],
    play: ['played', 'played'], walk: ['walked', 'walked'], watch: ['watched', 'watched'], live: ['lived', 'lived'], stop: ['stopped', 'stopped'],
    study: ['studied', 'studied'], visit: ['visited', 'visited'] };
  const derde = w => /(s|sh|ch|x|o)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
  const ing = w => w === 'be' ? 'being' : /ie$/.test(w) ? w.slice(0, -2) + 'ying' : /[^e]e$/.test(w) ? w.slice(0, -1) + 'ing'
    : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w) ? w + w.slice(-1) + 'ing' : w + 'ing';
  /* Foute vormen voor een opdracht, met soort: persoon, tijd, hulp(werkwoord), uitgang, accent, regel (onregelmatig regelmatig gemaakt), infinitief.
     Een vorm die het spel goed zou rekenen, komt er nooit in. */
  function foutVormen(taal, i, it) {
    const T = TALEN[taal], L = T.levels[i], p = it.p, w = it.w, goed = it.a[0], uit = [];
    const add = (v, soort) => { if (v && !uit.some(x => x.v === v)) uit.push({ v, soort }); };
    if (L.vervoeg && L.vervoeg[w]) L.vervoeg[w].forEach((f, k) => { if (k !== p) add(f, 'persoon'); });
    if (L.pc && L.pc.met[w]) {
      const [h, dw] = L.pc.met[w], hulpen = Object.keys(L.pc).filter(k => k !== 'met');
      L.pc[h].forEach((f, k) => { if (k !== p) add(f + ' ' + dw + (h === 'être' ? (T.uitgang[it.o] || [''])[0] : ''), 'persoon'); });
      hulpen.filter(k => k !== h).forEach(k => add(L.pc[k][p] + ' ' + dw, 'hulp'));
      if (taal === 'frans' && h === 'être') ['', 'e', 's', 'es'].forEach(e => add(L.pc[h][p] + ' ' + dw + e, 'uitgang'));
      if (taal === 'duits' && /en$/.test(dw)) add(L.pc[h][p] + ' ge' + w.slice(0, -2) + 't', 'regel');
      if (taal === 'engels') {
        if (ENG[w]) add(L.pc.have[p] + ' ' + ENG[w][0], 'tijd');
        add(L.pc.have[p] + ' ' + w, 'tijd');
        if (ENG[w]) add(ENG[w][1], 'hulp');
      }
    }
    if (taal !== 'engels') add(zonderAccent(goed), 'accent');
    if (L.vervoeg) {
      if (taal === 'frans' && !['être', 'avoir'].includes(w)) {
        const st = w.slice(0, -2), uitg = { er: ['e', 'es', 'e', 'ons', 'ez', 'ent'], re: ['s', 's', 't', 'ons', 'ez', 'ent'], ir: ['is', 'is', 'it', 'issons', 'issez', 'issent'] }[w.slice(-2)];
        if (uitg) add(st + uitg[p], 'regel');
        if (/(g|c)er$/.test(w) && p === 3) add(st + 'ons', 'regel');   // mangons, commencons
      }
      if (taal === 'duits' && !['sein', 'haben'].includes(w)) {
        const st = w.slice(0, -2);
        add(st + ['e', 'st', 't', 'en', 't', 'en'][p], 'regel');   // er sprecht, du fahrst
        if (/[td]$/.test(st) && p === 1) add(st + 'st', 'regel');   // du arbeitst
      }
      if (taal === 'engels' && !(i === 0 && ['be', 'have'].includes(w))) {
        if (L.tijd === 'present simple') { add(p === 2 ? w : w + 's', 'persoon'); add(w + 's', 'regel'); if (ENG[w]) add(ENG[w][0], 'tijd'); }
        if (L.tijd === 'past simple') {
          add(/e$/.test(w) ? w + 'd' : w + 'ed', 'regel');   // goed, buyed, maked, stoped, studyed
          if (ENG[w]) add(ENG[w][1], 'tijd');            // I seen
          add(w, 'tijd');
          add(derde(w), 'tijd');                         // walks
          add('have ' + (ENG[w] ? ENG[w][1] : w + 'ed'), 'tijd');
        }
      }
      if (taal === 'engels') add(ing(w), 'tijd');      // we swimming
      if (taal === 'engels' && w === 'be') add('be', 'infinitief');
    }
    if (taal !== 'engels' || !L.pc) add(w, 'infinitief');
    return uit.filter(x => x.v !== goed && !vergelijk(x.v, it, taal).ok);
  }

  const VI = { TALEN, ENG, foutVormen, maakItems, maakUfo, normaliseer, vergelijk, afstand, zonderAccent };
  if (typeof module !== 'undefined' && module.exports) module.exports = VI; else wereld.VI = VI;
})(typeof window !== 'undefined' ? window : globalThis);
