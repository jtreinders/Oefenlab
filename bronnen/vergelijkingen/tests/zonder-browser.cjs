const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');
const root = path.resolve(__dirname, '../../../site/wiskunde/vergelijkingen');
const errors = [];
let total = 0, embedded = 0, sections = 0;
function boot(file, level = 't', blocked = false, saved = null, hash = '#oefen') {
  let time = 0, seq = 0, queue = new Map();
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errors.push(`${file}/${level}: ${e.message}`));
  const dom = new JSDOM(fs.readFileSync(path.join(root, file), 'utf8'), {
    url: 'https://oefenlab.test/wiskunde/vergelijkingen/' + file + hash,
    runScripts: 'dangerously', virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = () => ({matches: true});
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.Element.prototype.getBoundingClientRect = function () {
        return {x:0, y:0, left:0, top:0, width:720, height:420, right:720, bottom:420};
      };
      w.performance.now = () => time;
      w.setTimeout = (f, ms = 0) => {queue.set(++seq, {f, at: time + Number(ms)}); return seq;};
      w.clearTimeout = id => queue.delete(id);
      w.requestAnimationFrame = f => w.setTimeout(() => f(time), 16);
      w.cancelAnimationFrame = w.clearTimeout;
      w.localStorage.setItem('vergelijkingen-niveau', level);
      if (saved) w.localStorage.setItem('vergelijkingen-voortgang', saved);
      if (blocked) Object.defineProperty(w, 'localStorage', {get(){throw Error('blocked storage');}});
    }
  });
  const w = dom.window, d = w.document;
  function advance(until) {
    for (let i = 0; i < 2000 && !until(); i++) {
      if (!queue.size) break;
      const [id, job] = [...queue].sort((a,b) => a[1].at-b[1].at)[0];
      queue.delete(id); time = job.at; job.f();
    }
    assert(until(), `Wachten mislukt: ${file}/${level}`);
  }
  return {w, d, advance, close: () => dom.window.close()};
}
const expected = {
  k: ['1-oplossing.html','grafieken.html','inklemmen.html','2-balans.html','3-minnen.html','lijnen.html','7-door-elkaar.html'],
  t: ['1-oplossing.html','grafieken.html','inklemmen.html','2-balans.html','3-minnen.html','4-beide-kanten.html','5-overbrengen.html','lijnen.html','7-door-elkaar.html'],
  h: ['1-oplossing.html','inklemmen.html','2-balans.html','3-minnen.html','4-beide-kanten.html','5-overbrengen.html','6-haakjes.html','lijnen.html','7-door-elkaar.html']
};
for (const level of ['k','t','h']) {
  let a = boot('index.html', level);
  const files = [...a.d.querySelectorAll('#path .lvact a')].map(e => e.getAttribute('href').split('#')[0]);
  assert.deepEqual(files, expected[level]);
  for (const l of ['k','t','h']) {
    a.d.querySelector(`[data-l="${l}"]`).click();
    assert.equal(a.w.localStorage.getItem('vergelijkingen-niveau'), l);
    assert.equal(a.d.querySelectorAll('#path .lvact a').length, expected[l].length);
  }
  a.close();
  for (const [index, file] of files.entries()) {
    a = boot(file, level);
    const {d,w} = a;
    d.querySelector('#views [data-v="oefen"]').click();
    assert.match(d.querySelector('#lesnr').textContent, new RegExp(`Onderdeel ${index+1} van ${files.length}`));
    const nav = [...d.querySelectorAll('#nav a')].map(e=>e.getAttribute('href'));
    assert.deepEqual(nav, [files[index-1] || 'index.html', files[index+1] || 'index.html']);
    const parts = [...d.querySelectorAll('#tabs button')].map(e=>e.dataset.id);
    assert(parts.length > 0);
    for (const part of parts) {
      d.querySelector(`#tabs [data-id="${part}"]`).click(); sections++;
      if (d.querySelector('#stage iframe')) {
        const frame = d.querySelector('#stage iframe');
        assert.match(frame.getAttribute('src'), /^balansmethode\.html#/);
        const old = w.getCount(w.PG.id, part);
        w.dispatchEvent(new w.MessageEvent('message', {data:{lv:'solved',custom:false},source:frame.contentWindow}));
        assert.equal(w.getCount(w.PG.id, part), old+1);
        embedded++; continue;
      }
      for (let n=0; n<12; n++) {
        let guard=0;
        while (!d.querySelector('#nextTask') && guard++ < 20) {
          const before = w.ST.i;
          assert.equal(w.__solve(), true);
          a.advance(() => !!d.querySelector('#nextTask') || w.ST.i > before);
        }
        assert(d.querySelector('#nextTask'), `${file}/${level}/${part}: niet afgerond`);
        assert.equal(w.ST.done.length, w.ST.t.steps.length);
        assert.equal(w.ST.shown, false);
        total++;
        d.querySelector('#nextTask').click();
      }
    }
    for(const view of ['vrij','uitleg','oefen']) {
      d.querySelector(`#views [data-v="${view}"]`).click();
      assert.equal(d.querySelector('#v-'+view).hidden, false);
    }
    if (file==='lijnen.html') {
      const allowed={k:['grafiek','tabel','stijg'],t:['teken','zelf','punt','missend'],h:['teken','zelf','punt','missend','rc','opstellen','even']};
      assert.deepEqual(parts,allowed[level]);
    }
    const saved = w.localStorage.getItem('vergelijkingen-voortgang');
    assert(saved);
    const b=boot(file,level,false,saved);
    assert.equal(b.w.localStorage.getItem('vergelijkingen-voortgang'),saved);b.close();
    a.close();
  }
}
// Juiste antwoorden uit de bestaande solve-helper worden ook zelfstandig beoordeeld.
for(const file of ['grafieken.html','inklemmen.html','lijnen.html']) {
  const a=boot(file);const {w,d}=a;let found=false;
  d.querySelector('#views [data-v="oefen"]').click();
  for(const part of [...w.PG.parts]) {
    w.selectPart(part);
    while(w.ST && w.ST.t.steps[w.ST.i] && w.ST.t.steps[w.ST.i].kind==='mc') w.__solve();
    const button=d.querySelector('#go');
    if(button){const before=w.ST.i;button.click();assert.equal(w.ST.i,before);assert.match(d.querySelector('#fb').textContent,/Vul|lezen/);found=true;break;}
    const table=d.querySelector('.tbl-go');if(table){const before=w.ST.i;table.click();assert.equal(w.ST.i,before);assert.match(d.querySelector('#fb').textContent,/Vul/);found=true;break;}
  }
  assert(found,`Geen lege-invoertest uitgevoerd voor ${file}`);a.close();
}
// Werken zonder opslag; bestaande voortgangsleutels blijven bruikbaar.
for(const file of ['index.html','grafieken.html','inklemmen.html','lijnen.html','balansmethode.html']) {
  const a=boot(file,'t',true,null,file==='balansmethode.html'?'#n=2&kgt=1':'#oefen');
  if(file==='index.html'){a.d.querySelector('[data-l="k"]').click();assert.equal(a.d.querySelectorAll('#path .lvact a').length,7);}
  else if(file!=='balansmethode.html') {
    assert(a.w.PG);assert.equal(a.w.LVL,'t');
    a.d.querySelector('#views [data-v="oefen"]').click();
    for(let i=0;i<20&&!a.d.querySelector('#nextTask');i++){
      const before=a.w.ST.i;
      assert.equal(a.w.__solve(),true);
      a.advance(()=>!!a.d.querySelector('#nextTask')||a.w.ST.i>before);
    }
    assert(a.d.querySelector('#nextTask'),`${file}: oplossen zonder opslag`);
  }
  a.close();
}
assert.deepEqual(errors, []);
console.log(`PASS ${total} opgaven; ${sections} onderdelen; ${embedded} iframe-koppelingen; drie niveaus, navigatie, tabs, voortgang en geblokkeerde opslag.`);
console.log('DOM-controle zonder browser; geometrie en animatieklok zijn gesimuleerd. Geen layout-, touch- of WebGL-controle.');
