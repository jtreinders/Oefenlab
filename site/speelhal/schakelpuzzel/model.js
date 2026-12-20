/* Schakelpuzzel — model: kamers, lopen en duwen, en het doorrekenen van de schakeling.
   Geen tekenwerk hier: dit bestand werkt ook in Node (voor de oplosbaarheidstest in bronnen/schakelpuzzel/test.js).

   Stroom (werelden 1 en 2) wordt echt uitgerekend, niet per kamer vastgelegd:
   - elk draadvak is een knooppunt; buurvakken zijn verbonden als hun aansluitingen naar elkaar wijzen;
   - een draad en een gesloten schakelaar hebben een heel kleine weerstand, een lampje een weerstand van 1;
   - de batterij houdt + op 1 en − op 0 (spanning 1);
   - kortsluiting = + en − zijn alleen via draad (en gesloten schakelaars) met elkaar verbonden;
   - anders lossen we de spanningen op met de wet van Kirchhoff (stroom in = stroom uit, per knooppunt).
   Zo kloppen serie (stroom zwakker, alles uit als er één kapot is), parallel (de andere tak blijft branden)
   en een kortgesloten lampje (brandt niet) vanzelf.
   Logica (wereld 3): schakelaars A en B geven een 1 of 0. Poorten EN, OF en NIET rekenen het signaal door.
   De voeding van de poorten is niet getekend, net als in het lab Logische schakelingen. */
(function (wereld) {
  'use strict';
  const RICHT = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
  const TEGEN = { N: 'S', E: 'W', S: 'N', W: 'E' };
  const PIJL = { U: 'N', R: 'E', D: 'S', L: 'W' };
  const GW = 1000;          // geleiding van een draadverbinding (lampje: 1)
  const AAN = 0.15, FEL = 0.75;
  const DRAAD = { '-': 'EW', '|': 'NS', '┌': 'ES', '┐': 'SW', '└': 'NE', '┘': 'NW', '┬': 'EWS', '┴': 'EWN', '├': 'NSE', '┤': 'NSW', '┼': 'NESW' };
  const STD = {
    B: { t: 'bat', arms: 'WE', plus: 'E' }, b: { t: 'bat', arms: 'WE', plus: 'W' },
    P: { t: 'bat', arms: 'NS', plus: 'N' }, p: { t: 'bat', arms: 'NS', plus: 'S' },
    L: { t: 'lamp', arms: 'WE' }, l: { t: 'lamp', arms: 'NS' },
    X: { t: 'lamp', arms: 'WE', doel: true }, x: { t: 'lamp', arms: 'NS', doel: true },
    K: { t: 'lamp', arms: 'WE', kapot: true }, k: { t: 'lamp', arms: 'NS', kapot: true },
    S: { t: 'sch', arms: 'WE', dicht: false }, s: { t: 'sch', arms: 'NS', dicht: false },
    T: { t: 'sch', arms: 'WE', dicht: true }, t: { t: 'sch', arms: 'NS', dicht: true },
    1: { t: 'in', naam: 'A', arms: 'E' }, 2: { t: 'in', naam: 'B', arms: 'E' },
    E: { t: 'poort', soort: 'EN', in: 'NS', uit: 'E', arms: 'NSE' },
    O: { t: 'poort', soort: 'OF', in: 'NS', uit: 'E', arms: 'NSE' },
    N: { t: 'poort', soort: 'NIET', in: 'W', uit: 'E', arms: 'WE' }
  };

  /* ---------- kamers ----------
     kaart: # muur, spatie = niets, . vloer, @ start, D deur. Overige tekens zijn vaste onderdelen.
     los:   onderdelen die je kunt duwen (zelfde tekens; . of spatie = niets).
     Draad: - | ┌ ┐ └ ┘ ┬ ┴ ├ ┤ ┼. Batterij B (+ rechts), b (+ links), P (+ boven), p (+ onder).
     Lampje L/l, lampje bij de deur X/x, kapot lampje K/k, schakelaar open S/s, dicht T/t (hoofdletter = liggend).
     Logica: 1 = schakelaar A, 2 = schakelaar B, E = EN-poort, O = OF-poort (ingangen boven en onder, uitgang rechts),
     N = NIET-poort (ingang links, uitgang rechts).
     oplossing: een kortste oplossing (U R D L), afgespeeld door de test; par = aantal zetten daarvan. */
  const KAMERS = [
    { id: 'k1', wereld: 1, par: 11, oplossing: 'RRRURRRUURR',
      naam: 'Sluit de kring',
      uitleg: 'Een lampje brandt alleen in een gesloten stroomkring: een rondje van + via het lampje naar −. In deze kring zit een gat.',
      doel: 'Duw het draadje in het gat. Dan brandt het lampje en gaat de deur open.',
      hint: 'Ga onder het losse draadje staan en duw het omhoog, het gat in.',
      kaart: [
        '##########',
        '#........#',
        '#.┌-B-┐..#',
        '#.|...x..D',
        '#.└-.-┘..#',
        '#........#',
        '#@.......#',
        '##########'],
      los: [
        '..........',
        '..........',
        '..........',
        '..........',
        '..........',
        '....-.....',
        '..........',
        '..........'] },
    { id: 'k1b', wereld: 1, par: 15, oplossing: 'RRRRRRUUURULRDR',
      naam: 'De hoek',
      uitleg: 'Nu zit het gat in een hoek van de kring. Een recht draadje past daar niet: je hebt een hoekstuk nodig.',
      doel: 'Duw het hoekstuk in het gat rechtsboven. Dan brandt het lampje en gaat de deur open.',
      hint: 'Duw het hoekstuk eerst omhoog tot naast het gat. Loop er dan omheen en duw het naar links.',
      kaart: [
        '##########',
        '#........#',
        '#.┌-B-...#',
        '#.|...x..D',
        '#.└---┘..#',
        '#........#',
        '#@.......#',
        '##########'],
      los: [
        '..........',
        '..........',
        '..........',
        '..........',
        '..........',
        '.......┐..',
        '..........',
        '..........'] },
    { id: 'k2', wereld: 1, par: 21, oplossing: 'URRRUDRRRRULDLURRRUUR',
      naam: 'De schakelaar',
      uitleg: 'Een schakelaar maakt de kring open of dicht. Staat hij open, dan loopt er geen stroom en is het lampje uit.',
      doel: 'Maak de kring heel en zet de schakelaar dicht. Loop tegen de schakelaar aan om hem om te zetten.',
      hint: 'Het rechte stuk past alleen in een rechte lijn. Duw het liggende stuk naar het gat onderin. Loop daarna tegen de schakelaar.',
      kaart: [
        '###########',
        '#.........#',
        '#.┌--B--┐.#',
        '#.|.....x.D',
        '#.└-S-.-┘.#',
        '#.........#',
        '#@........#',
        '###########'],
      los: [
        '...........',
        '...........',
        '...........',
        '...........',
        '...........',
        '...|...-...',
        '...........',
        '...........'] },
    { id: 'k3', wereld: 1, par: 23, oplossing: 'RRRRULRDRRULLDLURRRUURR',
      naam: 'Kortsluiting!',
      uitleg: 'Gaat de stroom van + naar − alleen door draad, zonder lampje? Dan is er kortsluiting. De stroom wordt heel groot en de draden worden heet.',
      doel: 'Er past maar één stuk in het gat. Kies het lampje, niet het draadje.',
      hint: 'Duw het draadje opzij, zodat je bij het lampje kunt. Duw daarna het lampje omhoog in het gat.',
      kaart: [
        '##########',
        '#........#',
        '#.┌-B-┐..#',
        '#.|...|..D',
        '#.└-.-┘..#',
        '#........#',
        '#@.......#',
        '##########'],
      los: [
        '..........',
        '..........',
        '..........',
        '..........',
        '..........',
        '....-.X...',
        '..........',
        '..........'] },
    { id: 'k4', wereld: 1, par: 39, oplossing: 'RRRRURRDRRULLLLLLDLUUUULURURRRRRRDDLRRR',
      naam: 'Twee gaten',
      uitleg: 'Een kring is pas gesloten als er nergens een gat zit. Ook een hoekstuk moet goed liggen.',
      doel: 'Vul beide gaten en zet de schakelaar dicht.',
      hint: 'Het hoekstuk hoort linksboven. Duw het eerst naar links en dan omhoog. Het rechte stuk gaat onderin.',
      kaart: [
        '############',
        '#..........#',
        '#...-B-┐...#',
        '#..|...s...D',
        '#..|...x...#',
        '#..└-.-┘...#',
        '#..........#',
        '#@.........#',
        '############'],
      los: [
        '............',
        '............',
        '............',
        '............',
        '............',
        '............',
        '.....-..┌...',
        '............',
        '............'] },
    { id: 'k5', wereld: 2, par: 22, oplossing: 'URRRRUDDRRULDLURRRUURR',
      naam: 'Kapot in serie',
      uitleg: 'In een serieschakeling zitten de lampjes achter elkaar in één kring. Is er één kapot, dan is de kring open. Dan gaan álle lampjes uit.',
      doel: 'Duw het kapotte lampje uit de kring en zet er een heel lampje voor in de plaats.',
      hint: 'Duw het kapotte lampje omhoog, de kring uit. Duw dan het hele lampje naar rechts en omhoog in het gat.',
      kaart: [
        '###########',
        '#.........#',
        '#.┌-B--┐..#',
        '#.|....x..D',
        '#.└--.-┘..#',
        '#.........#',
        '#@........#',
        '###########'],
      los: [
        '...........',
        '...........',
        '...........',
        '...........',
        '.....K.....',
        '...L.......',
        '...........',
        '...........'] },
    { id: 'k6', wereld: 2, par: 27, oplossing: 'URRDRRUUUDDDLLURDRURRRRUUUR',
      naam: 'Fel of zwak',
      uitleg: 'Twee lampjes in serie delen de spanning. Ze branden dan allebei zwakker. Parallel krijgt elk lampje de volle spanning en brandt het fel.',
      doel: 'Beide lampjes bij de deur moeten fel branden. Zet het losse lampje in de goede tak.',
      hint: 'Het lampje hoort in de middelste tak, parallel aan het bovenste lampje. Duw het door het gat onderin omhoog. Zet daarna het draadje in het onderste gat.',
      fel: true,
      kaart: [
        '###########',
        '#.........#',
        '#.┌--X--┐.#',
        '#.├--.--┤.D',
        '#.P.....|.#',
        '#.└--.--┘.#',
        '#.........#',
        '#@........#',
        '###########'],
      los: [
        '...........',
        '...........',
        '...........',
        '...........',
        '...........',
        '...........',
        '...-.X.....',
        '...........',
        '...........'] },
    { id: 'k7', wereld: 2, par: 24, oplossing: 'RRRRRRRRULLLDLURRRUUURRR',
      naam: 'De andere tak',
      uitleg: 'Bij parallel heeft elk lampje een eigen tak. Is één tak open, dan blijft de andere tak gewoon branden.',
      doel: 'De bovenste tak heeft een kapot lampje. Laat het lampje bij de deur branden.',
      hint: 'In de bovenste tak zit het kapotte lampje in serie. Daar brandt jouw lampje nooit. Zet het in de onderste tak.',
      kaart: [
        '############',
        '#..........#',
        '#..........#',
        '#.┌-K-.┐...#',
        '#.|....|...#',
        '#.├-B--┤...D',
        '#.|....|...#',
        '#.└--.-┘...#',
        '#..........#',
        '#@.........#',
        '############'],
      los: [
        '............',
        '............',
        '............',
        '............',
        '............',
        '............',
        '............',
        '............',
        '........X...',
        '............',
        '............'] },
    { id: 'k8', wereld: 3, par: 12, oplossing: 'RRRRUURRURRR',
      naam: 'De EN-poort', logica: true,
      uitleg: 'Een EN-poort geeft pas een 1 als ingang A én ingang B een 1 zijn. Een schakelaar die aan staat geeft een 1.',
      doel: 'Verbind de EN-poort met het lampje. Het lampje moet alleen branden als A én B aan staan.',
      hint: 'Duw het draadje in het gat tussen de poort en het lampje. Zet daarna A en B aan om het te testen.',
      tabel: (a, b) => a && b,
      kaart: [
        '###########',
        '#.........#',
        '#.1-┐.....#',
        '#...E.X...D',
        '#.2-┘.....#',
        '#.........#',
        '#@........#',
        '###########'],
      los: [
        '...........',
        '...........',
        '...........',
        '...........',
        '...........',
        '.....-.....',
        '...........',
        '...........'] },
    { id: 'k9', wereld: 3, par: 28, oplossing: 'RRUUULURRRULLUURRRRRRRRRDDDR',
      naam: 'EN of OF?', logica: true,
      uitleg: 'Een OF-poort geeft een 1 als A of B een 1 is. Dat mag ook allebei.',
      doel: 'Het lampje moet branden als A of B aan staat. Kies de goede poort.',
      hint: 'De OF-poort heeft het teken ≥1. Duw hem omhoog naar de rij van het gat. Duw hem dan van links het gat in.',
      tabel: (a, b) => a || b,
      kaart: [
        '##############',
        '#............#',
        '#...1-┐......#',
        '#.....|......#',
        '#......---X..D',
        '#.....|......#',
        '#...2-┘......#',
        '#............#',
        '#@...........#',
        '##############'],
      los: [
        '..............',
        '..............',
        '..............',
        '..............',
        '..............',
        '..............',
        '..............',
        '..EO..........',
        '..............',
        '..............'] },
    { id: 'k10', wereld: 3, par: 14, oplossing: 'RRRURRUURRURRR',
      naam: 'NIET doen', logica: true,
      uitleg: 'Een NIET-poort draait het signaal om: 1 wordt 0 en 0 wordt 1.',
      doel: 'Het lampje moet branden als A aan staat en B NIET aan staat.',
      hint: 'B moet eerst door de NIET-poort, daarna naar de EN-poort. Duw de NIET-poort in het gat naast B.',
      tabel: (a, b) => a && !b,
      kaart: [
        '############',
        '#..........#',
        '#.1--┐.....#',
        '#....|.....#',
        '#....E-X...D',
        '#....|.....#',
        '#.2-.┘.....#',
        '#..........#',
        '#@.........#',
        '############'],
      los: [
        '............',
        '............',
        '............',
        '............',
        '............',
        '............',
        '............',
        '....N...-...',
        '............',
        '............'] }
  ];
  const WERELDEN = ['Gesloten kring', 'Serie en parallel', 'Logische poorten'];

  /* ---------- laden ---------- */
  function maak(ch, x, y, los, leg) {
    const d = (leg && leg[ch]) || STD[ch] || (DRAAD[ch] && { t: 'draad', arms: DRAAD[ch] });
    if (!d) throw new Error('Onbekend teken: ' + ch);
    return Object.assign({ ch, x, y, los, flow: {}, I: 0, aan: false, dicht: false }, d, { arms: d.arms.split('') });
  }
  function laad(k) {
    const h = k.kaart.length, w = Math.max(...k.kaart.map(r => r.length));
    const st = { k, w, h, muur: new Array(w * h).fill(true), leeg: new Array(w * h).fill(true), comps: [], speler: null, deur: null, zetten: 0,
      kort: false, open: false, tabel: null };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ch = k.kaart[y][x] || ' ', i = y * w + x;
      st.leeg[i] = ch === ' ';
      if (ch === '#' || ch === ' ') continue;
      st.muur[i] = false;
      if (ch === 'D') { st.deur = { x, y }; continue; }
      if (ch === '@') { st.speler = { x, y }; continue; }
      if (ch !== '.') st.comps.push(maak(ch, x, y, false, k.leg));
    }
    (k.los || []).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.' && ch !== ' ') st.comps.push(maak(ch, x, y, true, k.leg)); }));
    reken(st);
    return st;
  }
  const foto = st => [st.speler.x, st.speler.y, st.zetten, st.comps.map(c => [c.x, c.y, c.dicht ? 1 : 0, c.aan ? 1 : 0])];
  function herstel(st, f) {
    st.speler = { x: f[0], y: f[1] }; st.zetten = f[2];
    st.comps.forEach((c, i) => { const s = f[3][i]; c.x = s[0]; c.y = s[1]; c.dicht = !!s[2]; if (c.t === 'in') c.aan = !!s[3]; });
    reken(st);
  }

  /* ---------- lopen en duwen ---------- */
  const op = (st, x, y) => st.comps.find(c => c.x === x && c.y === y);
  const muur = (st, x, y) => x < 0 || y < 0 || x >= st.w || y >= st.h || st.muur[y * st.w + x];
  const isDeur = (st, x, y) => st.deur && st.deur.x === x && st.deur.y === y;
  const vrij = (st, x, y) => !muur(st, x, y) && !isDeur(st, x, y) && !op(st, x, y);
  /* Eén stap. Geeft terug wat er gebeurde: loop, duw, schakel, uit (door de deur), dicht (deur dicht), muur, vast, klem. */
  function stap(st, r) {
    const [dx, dy] = RICHT[r], nx = st.speler.x + dx, ny = st.speler.y + dy;
    if (isDeur(st, nx, ny)) {
      if (!st.open) return { actie: 'dicht' };
      st.speler = { x: nx, y: ny }; st.zetten++; return { actie: 'uit' };
    }
    if (muur(st, nx, ny)) return { actie: 'muur' };
    const c = op(st, nx, ny);
    if (c) {
      if (!c.los) {
        if (c.t === 'sch') { c.dicht = !c.dicht; st.zetten++; reken(st); return { actie: 'schakel', c }; }
        if (c.t === 'in') { c.aan = !c.aan; st.zetten++; reken(st); return { actie: 'schakel', c }; }
        return { actie: 'vast', c };
      }
      const bx = nx + dx, by = ny + dy;
      if (!vrij(st, bx, by)) return { actie: 'klem', c };
      c.x = bx; c.y = by; st.speler = { x: nx, y: ny }; st.zetten++; reken(st);
      return { actie: 'duw', c };
    }
    st.speler = { x: nx, y: ny }; st.zetten++;
    return { actie: 'loop' };
  }

  /* ---------- verbindingen tussen buurvakken ---------- */
  function koppelingen(comps) {
    const plek = new Map(), lijst = [];
    comps.forEach((c, i) => plek.set(c.x + ',' + c.y, i));
    comps.forEach((c, i) => c.arms.forEach(a => {
      if (a !== 'E' && a !== 'S') return;          // elk paar één keer
      const [dx, dy] = RICHT[a], j = plek.get((c.x + dx) + ',' + (c.y + dy));
      if (j == null || !comps[j].arms.includes(TEGEN[a])) return;
      lijst.push([i, a, j, TEGEN[a]]);
    }));
    return lijst;
  }
  function Vereniging(n) { this.p = Array.from({ length: n }, (_, i) => i); }
  Vereniging.prototype.vind = function (i) { while (this.p[i] !== i) { this.p[i] = this.p[this.p[i]]; i = this.p[i]; } return i; };
  Vereniging.prototype.voeg = function (a, b) { this.p[this.vind(a)] = this.vind(b); };

  /* ---------- stroom ---------- */
  function elektrisch(st) {
    const comps = st.comps;
    comps.forEach(c => { c.flow = {}; c.I = 0; c.kort = false; });
    const knoop = new Map(); let n = 0;
    comps.forEach((c, i) => {
      if (c.t === 'draad') { const id = n++; c.arms.forEach(a => knoop.set(i + a, id)); } else c.arms.forEach(a => knoop.set(i + a, n++));
    });
    const randen = [];
    koppelingen(comps).forEach(([i, a, j, o]) => randen.push({ a: knoop.get(i + a), b: knoop.get(j + o), g: GW, link: [i, a, j, o] }));
    let bat = null;
    comps.forEach((c, i) => {
      const A = knoop.get(i + c.arms[0]), B = knoop.get(i + c.arms[1]);
      if (c.t === 'lamp' && !c.kapot) randen.push({ a: A, b: B, g: 1, lamp: i });
      if (c.t === 'sch' && c.dicht) randen.push({ a: A, b: B, g: GW, sch: i });
      if (c.t === 'bat' && !bat) bat = { i, plus: knoop.get(i + c.plus), min: knoop.get(i + c.arms.find(a => a !== c.plus)) };
    });
    st.kort = false; st.stroom = 0;
    if (!bat) return;
    // kortsluiting: + en − alleen via draad verbonden
    const v = new Vereniging(n);
    randen.forEach(r => { if (r.g === GW) v.voeg(r.a, r.b); });
    if (v.vind(bat.plus) === v.vind(bat.min)) {
      st.kort = true;
      const kring = v.vind(bat.plus);
      comps.forEach((c, i) => { if (c.arms.some(a => v.vind(knoop.get(i + a)) === kring)) c.kort = true; });
      return;
    }
    // welke knooppunten hangen aan de batterij?
    const buren = Array.from({ length: n }, () => []);
    randen.forEach((r, k) => { buren[r.a].push(k); buren[r.b].push(k); });
    const bereik = new Set([bat.plus]), stapel = [bat.plus];
    while (stapel.length) { const u = stapel.pop(); for (const k of buren[u]) { const w = randen[k].a === u ? randen[k].b : randen[k].a; if (!bereik.has(w)) { bereik.add(w); stapel.push(w); } } }
    if (!bereik.has(bat.min)) return;
    const V = new Float64Array(n); V[bat.plus] = 1; V[bat.min] = 0;
    const onb = [...bereik].filter(u => u !== bat.plus && u !== bat.min), idx = new Map(onb.map((u, i) => [u, i])), m = onb.length;
    const A = onb.map(() => new Float64Array(m + 1));
    onb.forEach((u, i) => {
      for (const k of buren[u]) {
        const r = randen[k], w = r.a === u ? r.b : r.a;
        if (w === u) continue;
        A[i][i] += r.g;
        if (idx.has(w)) A[i][idx.get(w)] -= r.g; else A[i][m] += r.g * V[w];
      }
    });
    // Gauss-eliminatie met pivotkeuze
    for (let col = 0; col < m; col++) {
      let best = col; for (let r = col + 1; r < m; r++) if (Math.abs(A[r][col]) > Math.abs(A[best][col])) best = r;
      [A[col], A[best]] = [A[best], A[col]];
      const p = A[col][col]; if (Math.abs(p) < 1e-12) continue;
      for (let r = 0; r < m; r++) { if (r === col) continue; const f = A[r][col] / p; if (f) for (let c2 = col; c2 <= m; c2++) A[r][c2] -= f * A[col][c2]; }
    }
    onb.forEach((u, i) => { V[u] = Math.abs(A[i][i]) < 1e-12 ? 0 : A[i][m] / A[i][i]; });
    randen.forEach(r => {
      const I = r.g * (V[r.a] - V[r.b]);
      if (r.link) { const [i, a, j, o] = r.link; comps[i].flow[a] = I; comps[j].flow[o] = -I; }
      if (r.lamp != null) comps[r.lamp].I = Math.abs(I);
      if (r.sch != null) comps[r.sch].I = Math.abs(I);
    });
    const bc = comps[bat.i]; st.stroom = Math.max(0, bc.flow[bc.plus] || 0); bc.I = st.stroom;
    comps.forEach(c => { if (c.t === 'draad') c.I = Math.max(0, ...Object.values(c.flow).map(Math.abs)); });
  }

  /* ---------- logica ---------- */
  function logicaKern(st) {
    const comps = st.comps, v = new Vereniging(comps.length * 4), pid = (i, a) => i * 4 + 'NESW'.indexOf(a);
    comps.forEach((c, i) => { if (c.t === 'draad') c.arms.forEach(a => v.voeg(pid(i, a), pid(i, c.arms[0]))); });
    const kop = koppelingen(comps);
    kop.forEach(([i, a, j, o]) => v.voeg(pid(i, a), pid(j, o)));
    let waarde = new Map();
    for (let ronde = 0; ronde < 16; ronde++) {
      const nieuw = new Map();
      comps.forEach((c, i) => {
        let uit = 0;
        if (c.t === 'in') uit = c.aan ? 1 : 0;
        if (c.t === 'poort') {
          const inn = c.in.split('').map(a => waarde.get(v.vind(pid(i, a))) || 0);
          uit = c.soort === 'EN' ? +inn.every(Boolean) : c.soort === 'OF' ? +inn.some(Boolean) : +!inn[0];
          c.uitwaarde = uit;
        }
        if (uit) nieuw.set(v.vind(pid(i, c.t === 'in' ? c.arms[0] : c.uit)), 1);
      });
      const gelijk = nieuw.size === waarde.size && [...nieuw.keys()].every(k => waarde.has(k));
      waarde = nieuw; if (gelijk && ronde > 0) break;
    }
    comps.forEach((c, i) => { if (c.t === 'lamp') c.I = c.arms.some(a => waarde.get(v.vind(pid(i, a)))) && !c.kapot ? 1 : 0; });
    return { v, pid, waarde, kop };
  }
  function logica(st) {
    const comps = st.comps;
    comps.forEach(c => { c.flow = {}; c.I = 0; c.kort = false; });
    st.kort = false;
    // waarheidstabel: probeer alle standen van de schakelaars
    const ingangen = comps.filter(c => c.t === 'in').sort((a, b) => a.naam < b.naam ? -1 : 1), echt = ingangen.map(c => c.aan);
    const doel = comps.filter(c => c.t === 'lamp' && c.doel);
    if (st.k.tabel) {
      st.tabel = [];
      for (let m = 0; m < 1 << ingangen.length; m++) {
        const inn = ingangen.map((_, j) => (m >> (ingangen.length - 1 - j)) & 1);
        ingangen.forEach((c, j) => { c.aan = !!inn[j]; });
        logicaKern(st);
        st.tabel.push({ inn, wil: st.k.tabel(...inn.map(Boolean)) ? 1 : 0, is: doel.every(l => l.I > 0) ? 1 : 0 });
      }
      ingangen.forEach((c, j) => { c.aan = echt[j]; });
    }
    const { v, pid, waarde, kop } = logicaKern(st);
    // signaalrichting voor de bewegende stippen: van de bron (schakelaar of poortuitgang) af
    const afst = new Map(), rij = [];
    comps.forEach((c, i) => {
      const bron = c.t === 'in' ? (c.aan ? c.arms[0] : null) : c.t === 'poort' && c.uitwaarde ? c.uit : null;
      if (bron) { afst.set(pid(i, bron), 0); rij.push(pid(i, bron)); c.flow[bron] = 1; }
    });
    const buur = new Map(), voeg = (p, q) => { (buur.get(p) || buur.set(p, []).get(p)).push(q); };
    kop.forEach(([i, a, j, o]) => { voeg(pid(i, a), pid(j, o)); voeg(pid(j, o), pid(i, a)); });
    comps.forEach((c, i) => { if (c.t === 'draad') c.arms.forEach(a => c.arms.forEach(b => { if (a !== b) voeg(pid(i, a), pid(i, b)); })); });
    while (rij.length) { const p = rij.shift(); for (const q of buur.get(p) || []) if (!afst.has(q)) { afst.set(q, afst.get(p) + 1); rij.push(q); } }
    kop.forEach(([i, a, j, o]) => {
      const p = pid(i, a), q = pid(j, o);
      if (!waarde.get(v.vind(p)) || !afst.has(p) || !afst.has(q)) return;
      const f = afst.get(p) < afst.get(q) ? 1 : -1;
      comps[i].flow[a] = f; comps[j].flow[o] = -f;
    });
    comps.forEach((c, i) => {
      c.sig = {}; c.arms.forEach(a => { c.sig[a] = waarde.get(v.vind(pid(i, a))) ? 1 : 0; });
      if (c.t === 'draad') c.I = c.arms.some(a => c.sig[a]) ? 1 : 0;
    });
  }

  function reken(st) {
    if (st.k.logica) logica(st); else elektrisch(st);
    const doel = st.comps.filter(c => c.t === 'lamp' && c.doel);
    if (st.k.logica) st.open = !!st.tabel && st.tabel.every(r => r.wil === r.is);
    else st.open = !st.kort && doel.length > 0 && doel.every(l => l.I >= (st.k.fel ? FEL : AAN));
  }
  const brandt = c => c.t === 'lamp' && c.I >= AAN;

  /* Speel een oplossing af (voor de test). Geeft true als je door de deur bent gelopen. */
  function speelAf(k, oplossing) {
    const st = laad(k);
    for (const ch of oplossing) { const r = stap(st, PIJL[ch]); if (r.actie === 'uit') return { gehaald: true, st }; }
    return { gehaald: false, st };
  }

  const Model = { KAMERS, WERELDEN, RICHT, TEGEN, PIJL, AAN, FEL, laad, stap, foto, herstel, reken, op, brandt, speelAf };
  wereld.SchakelModel = Model;
  if (typeof module !== 'undefined') module.exports = Model;
})(typeof window !== 'undefined' ? window : globalThis);
