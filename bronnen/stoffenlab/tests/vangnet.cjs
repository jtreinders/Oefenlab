/* Vangnet voor de zes labs uit bronnen/stoffenlab (afspraak JT, 8-11-2026: "Stoffenlab is de norm").

   Wat het doet: per lab, per onderdeel, per niveau (vmbo, havo/vwo) en per hulpstand maakt het
   een vaste reeks vragen met een vaste toevalsgenerator. Van elke vraag worden de vraagtekst,
   de stappen en de goede antwoorden vastgelegd. Verandert er iets aan bestaande vragen, dan
   faalt deze test en zie je precies waar.

   Gebruik (vanuit de map van de repository):
     node bronnen/stoffenlab/tests/vangnet.cjs              controleren
     node bronnen/stoffenlab/tests/vangnet.cjs --bijwerken  opnieuw vastleggen (alleen na akkoord JT)
   Nodig: Node met Playwright. Chromium: zet CHROME=/pad/naar/chrome als Playwright er geen eigen heeft.
   Nieuwe niveaus (bijvoorbeeld onderbouw) en nieuwe onderdelen tellen niet mee: alleen wat al
   vastgelegd is, moet gelijk blijven. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');

const ROOT = path.resolve(__dirname, '../../../site');
const OUT = path.join(__dirname, 'vangnet');
const LABS = [['scheikunde', 'stoffenlab'], ['scheikunde', 'scheidingslab'], ['scheikunde', 'meetlab'],
  ['scheikunde', 'deeltjeslab'], ['natuurkunde', 'gaslab'], ['natuurkunde', 'materialenlab']];
const NIVEAUS = ['vmbo', 'havo'], HULP = ['full', 'medium', 'none'], AANTAL = 8;
const BIJWERKEN = process.argv.includes('--bijwerken');

const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json'};
function server() {
  return new Promise(res => {
    const s = http.createServer((req, rsp) => {
      const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { rsp.writeHead(404); rsp.end(); return; }
      rsp.writeHead(200, {'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream'}); fs.createReadStream(p).pipe(rsp);
    }).listen(0, '127.0.0.1', () => res(s));
  });
}

/* vaste toevalsgenerator (mulberry32); window.__zaad(n) zet hem opnieuw */
const ZAAD = `(()=>{let a=1;const r=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  Math.random=r;window.__zaad=n=>{a=n>>>0;};})();`;

/* in de pagina: één vraag samenvatten (geen html, geen functies) */
function vat(lijst) {
  const kort = s => s == null ? s : String(s).replace(/\s+/g, ' ').trim();
  return lijst.map(it => ({
    key: it.key, label: kort(it.label), prompt: kort(it.prompt),
    steps: (it.steps || []).map(s => ({t: s.t, title: kort(s.title),
      right: s.right, opts: s.opts ? s.opts.map(o => kort(o.v)) : undefined,
      fields: s.fields ? s.fields.map(f => ({id: f.id, want: f.want, show: f.show, tol: f.tol})) : undefined,
      rows: s.rows ? s.rows.map(r => ({right: r.right})) : undefined}))
  }));
}

(async () => {
  const srv = await server(), port = srv.address().port;
  const b = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {});
  fs.mkdirSync(OUT, {recursive: true});
  let fouten = 0;
  for (const [vak, lab] of LABS) {
    const p = await b.newPage();
    await p.addInitScript(ZAAD);
    await p.goto(`http://127.0.0.1:${port}/${vak}/${lab}.html`);
    await p.waitForFunction(() => window.SL && window.SL.GEN);
    const nu = await p.evaluate(({NIVEAUS, HULP, AANTAL, vatSrc}) => {
      const vat = eval('(' + vatSrc + ')'), uit = {};
      for (const L of SL.LEVELS) for (const niv of NIVEAUS) {
        if (!L.niv.includes(niv) || !SL.GEN[L.id]) continue;
        for (const h of HULP) {
          let zaad = 0; for (const c of `${L.id}|${niv}|${h}`) zaad = (zaad * 31 + c.charCodeAt(0)) >>> 0;
          window.__zaad(zaad); if (SL.GEN.door) SL.GEN.door.last = undefined;
          const lijst = []; for (let i = 0; i < AANTAL; i++) lijst.push(SL.GEN[L.id](h, niv));
          uit[`${L.id}|${niv}|${h}`] = vat(lijst);
        }
      }
      uit.__onderdelen = SL.LEVELS.map(l => `${l.id}:${l.niv.join('+')}:${l.title}`);
      return uit;
    }, {NIVEAUS, HULP, AANTAL, vatSrc: vat.toString()});
    await p.close();
    const bestand = path.join(OUT, `${lab}.json`);
    if (BIJWERKEN || !fs.existsSync(bestand)) {
      fs.writeFileSync(bestand, JSON.stringify(nu, null, 0).replace(/\],"/g, '],\n"') + '\n');
      console.log(`vastgelegd  ${lab}: ${Object.keys(nu).length - 1} reeksen`); continue;
    }
    const oud = JSON.parse(fs.readFileSync(bestand, 'utf8'));
    for (const k of Object.keys(oud)) {
      if (k === '__onderdelen') {
        // een onderdeel mag er een niveau bij krijgen (bijvoorbeeld onderbouw), maar geen niveau kwijtraken
        const deel = x => { const [id, niv, ...t] = x.split(':'); return {id, niv: niv.split('+'), t: t.join(':')}; };
        const weg = oud[k].filter(x => { const a = deel(x); return !nu[k].some(y => { const c = deel(y); return c.id === a.id && c.t === a.t && a.niv.every(n => c.niv.includes(n)); }); });
        if (weg.length) { fouten++; console.log(`FOUT  ${lab}: onderdeel veranderd of weg: ${weg.join(', ')}`); }
        continue;
      }
      if (!(k in nu)) { fouten++; console.log(`FOUT  ${lab} ${k}: reeks bestaat niet meer`); continue; }
      const a = JSON.stringify(oud[k]), c = JSON.stringify(nu[k]);
      if (a !== c) {
        fouten++;
        const i = oud[k].findIndex((x, j) => JSON.stringify(x) !== JSON.stringify(nu[k][j]));
        console.log(`FOUT  ${lab} ${k}: vraag ${i + 1} is anders`);
        console.log(`      was: ${JSON.stringify(oud[k][i]).slice(0, 300)}`);
        console.log(`      nu:  ${JSON.stringify(nu[k][i]).slice(0, 300)}`);
      }
    }
    if (!fouten) console.log(`gelijk      ${lab}: ${Object.keys(oud).length - 1} reeksen`);
  }
  await b.close(); srv.close();
  if (fouten) { console.log(`\n${fouten} verschil(len). Bestaande vragen zijn veranderd.`); process.exit(1); }
  console.log('\nVangnet in orde: alle bestaande vragen zijn gelijk.');
})();
