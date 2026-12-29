/* Hulpteksten bij Overzicht van Engelse literatuur (LABSTIJL.md §7a, issue #2276). Gewoon script: zet HULP_LITERATUUR.
   In de pagina staat onder elk blok <div data-hulp="el-…">. Laad eerst gedeeld/uitleghulp.js en gedeeld/scenebeeld.js. */
(function () {
  const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;
  const koe = (x, y, v = 1) => G(v, R(-34, -44, 62, 28, {k: '#fff', rx: 10}) + C(-14, -34, 8, {k: '#4a3426', r: false}) + C(12, -26, 6, {k: '#4a3426', r: false}) + rij(4, i => L(-26 + i * 16, -16, -26 + i * 16, 0, {d: 5})) + R(24, -58, 24, 20, {k: '#fff', rx: 7}) + C(40, -51, 2, {k: INKT, r: false}) + P('M26 -58l-6 -8M44 -58l6 -8M-34 -38q-10 6 -6 20'), `translate(${x} ${y})`);
  maak('el-koe', {naam: 'Een boer noemt het dier cow. Aan de tafel van de edelman heet het beef.', h: 190,
    scenes: [
      ['Na 1066. In de wei spreekt de boer Engels. Hij zegt: <i>cow</i>.', {a: 1}],
      ['In het kasteel spreekt de heer Frans. Op zijn bord ligt <i>boeuf</i>.', {b: 1}],
      ['De woorden schuiven in elkaar. <i>Boeuf</i> wordt <i>beef</i>.', {c: 1}],
      ['Daarom heeft het Engels nu twee woorden: <i>cow</i> voor het dier, <i>beef</i> voor het vlees.', {d: 1}]
    ], teken: s => R(0, 150, 174, 40, {k: '#a7cfae', r: false, rx: 0}) + koe(110, 152) + mens({x: 34, y: 160, k: '#7a5636', arm: [-10, 60]}) + wolk(52, 44, 'cow', {px: 40, py: 72}) + L(178, 10, 178, 186, {r: GRIJS})
      + G(s.b || 0, R(236, 130, 104, 8, {k: '#8a5a3c'}) + L(246, 138, 246, 176, {d: 5}) + L(330, 138, 330, 176, {d: 5}) + P('M264 128H318', {r: '#9aa1ad', d: 6}) + P('M272 124q4 -18 22 -16q18 2 16 16z', {k: '#a5562f'}) + mens({x: 212, y: 176, k: '#7a4d7c', arm: [40, 70]}) + P('M203 94l2 -12l6 7l5 -7l4 12z', {k: GEEL})) + (s.b ? wolk(258, 52, s.c > .5 ? 'beef' : 'boeuf', {px: 220, py: 88, v: s.b}) : '') + (s.d ? T(100, 182, 'dier', {v: s.d}) + T(290, 164, 'vlees', {v: s.d}) : '')});
  maak('el-spiegel', {naam: 'Een gebroken vaas: de een zoekt de juiste vorm, de ander laat de scherven liggen.', h: 200,
    scenes: [
      ['Een vaas valt in stukken. Zo voelt de wereld na de Eerste Wereldoorlog.', {k: 0}],
      ['De <b>modernist</b> zoekt: hoe zat het? Er moet ergens één waarheid zijn.', {m: 1}],
      ['De <b>postmodernist</b> vraagt: was er wel één goede vorm? Iedereen legt de scherven anders.', {p: 1}],
      ['Hij plakt er stukjes strip, popsong en krant tussen. Dat mag allemaal.', {q: 1}]
    ], teken: s => { const st = [['M-22 0L0 -10L-4 24L-20 26Z', -30, 40, -20], ['M0 -10L22 0L18 26L-4 24Z', 26, 44, 30], ['M-20 26L-4 24L2 52L-14 54Z', -8, 24, 60], ['M-4 24L18 26L14 54L2 52Z', 34, 8, -50]], m = s.m || 0, k = ['#8fb3dc', '#a9c6e6', '#7fa6d2', '#bcd3ec'];
        const scherf = (x, y, heel, extra = 0) => st.map(([d, dx, dy, a], i) => `<g transform="translate(${n1(x + dx * (1 - heel))} ${n1(y + dy * (1 - heel) * .8)}) rotate(${n1(a * (1 - heel) + extra * i * 30)})">` + P(d, {k: k[i]}) + '</g>').join('');
        const twee = s.p || 0; return scherf(180 - 90 * twee, 78, m) + (s.m ? mens({x: 40 - 14 * twee, y: 190, m: .8, k: BLAUW, v: s.m, arm: [-10, 100]}) + T(180 - 90 * twee, 172, 'één vorm', {v: s.m}) + T(180 - 90 * twee, 28, 'modern', {v: s.m, k: BLAUW}) : '')
          + (twee ? L(180, 14, 180, 190, {r: GRIJS, v: twee}) + G(twee, scherf(262, 70, 0, 1)) + mens({x: 336, y: 190, m: .8, k: ORANJE, v: twee, arm: [-100, 10]}) + T(262, 28, 'postmodern', {v: twee, k: ORANJE}) : '') + (s.q ? kaartje(228, 108, 'strip', {k: GEEL, v: s.q}) + kaartje(296, 88, 'song', {k: '#f6d9c8', v: s.q}) + kaartje(264, 172, 'krant', {v: s.q}) : ''); }});
  maak('el-gedachten', {naam: 'Iemand wacht op de bus. Eerst zie je alle gedachten, daarna alleen de feiten.', h: 200,
    scenes: [
      ['Iemand wacht op de bus. Hoe schrijf je dat op?', {}],
      ['<b>Stream of consciousness</b>: alles wat door het hoofd gaat, zonder punten.', {a: 1}],
      ['<b>Hard-boiled</b>: alleen wat je kunt zien. ‘De bus kwam niet. Hij keek op zijn horloge.’', {a: 0, b: 1}],
      ['Bij de ene zit je ín het hoofd. Bij de andere moet je het gevoel zelf raden.', {c: 1}]
    ], teken: (s, nu) => L(10, 188, 350, 188) + L(314, 188, 314, 96, {d: 5}) + R(296, 74, 36, 26, {k: GEEL}) + T(314, 92, 'bus', {m: 14, halo: false}) + mens({x: 250, y: 188, m: 1.2, k: '#6f86a8', arm: [-8, s.b ? 100 : 8]})
      + (s.a ? G(s.a, R(16, 32, 216, 70, {k: '#eef4fa', r: '#8fa6bf', rx: 30}) + C(238, 104, 5, {k: '#eef4fa', r: '#8fa6bf'}) + ['koud mijn sok is nat', 'heb ik de deur op slot', 'mama belde ook al'].map((t, i) => T(126 + Math.sin(nu.t * 20 + i) * 4, 52 + i * 20, t, {m: 14, halo: false})).join('')) : '')
      + (s.b ? R(16, 40, 198, 60, {k: '#fff', v: s.b}) + T(115, 64, 'De bus kwam niet.', {m: 14, halo: false, v: s.b}) + T(115, 86, 'Hij keek op zijn horloge.', {m: 14, halo: false, v: s.b}) : '') + (s.c ? T(115, 130, 'en wat voelt hij?', {v: s.c, k: ORANJE}) : '')});

  window.HULP_LITERATUUR = {
    'el-tijdlijn': {meer: tekst('el-koe', 'De Franse overheersing hoor je nog elke dag. Na 1066 sprak de rijke bovenlaag Frans en de gewone man Engels. Dat ging honderden jaren zo.', 'De boer zorgde voor de <strong>cow</strong>, de heer at <strong>beef</strong>. Zo ging het ook met <i>pig</i> en <i>pork</i>, en met <i>sheep</i> en <i>mutton</i>. Rond 1390 schreef Chaucer weer in het Engels: een mengtaal.')},
    'el-modern': {snap: tekst('el-spiegel', 'Allebei vinden ze de wereld kapot. Het verschil zit in de vraag die ze stellen.', 'De modernist treurt en zoekt: ergens moet nog <strong>één waarheid</strong> zijn. De postmodernist haalt zijn schouders op en speelt met de stukken: er zijn <strong>veel waarheden</strong>, en hoog en laag mag door elkaar.')},
    'el-technieken': {snap: tekst('el-gedachten', 'Twee technieken worden vaak verward: ze zijn allebei modern en allebei kaal. Vraag je af <strong>waar je staat</strong> als lezer.', 'Zit je in iemands hoofd en rollen de gedachten door elkaar? Dan is het stream of consciousness. Sta je erbuiten en krijg je alleen korte feiten? Dan is het hard-boiled.'), voorkennis: [{naar: '../nederlands/verhalen-lezen/index.html', tekst: 'Verhalen lezen', waarom: 'Daar leer je eerst wie een verhaal vertelt.'}] },
    'el-tijdsbeeld': {geen: 'Lijst met feiten om op te zoeken.'},
    vervolg: [{naar: '../frans/literatuur/index.html', tekst: 'Franse literatuur', waarom: 'Daar zie je dezelfde stromingen, maar dan in Frankrijk.'}]
  };
})();
