// Zonder browser: voer de echte metadata-code en catalogus uit in een kleine VM.
const {strict: assert}=require('node:assert');
const {readFileSync,existsSync}=require('node:fs');
const {resolve}=require('node:path');
const vm=require('node:vm');
const root=resolve(__dirname,'../..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const code=read('site/wiskunde/rekenhuis/indexering.js');
const keys=['tuinproef','cozyproef','urbanproef','urbanvoorbeeld','boomkandidaat','boomproef','ontwerpproef'];
for(const path of ['/wiskunde/rekenhuis/','/wiskunde/rekenhuis/index.html']){
  for(const query of ['', '?utm_source=docent', ...keys.flatMap(k=>['?'+k+'=1','?'+k+'=0','?'+k+'=','?x=1&'+k+'=atelier'])]){
    const url=new URL('https://www.jtreinders.nl'+path+query+'#winkel');
    const before=url.href,metas=[];
    vm.runInNewContext(code,{URLSearchParams,location:url,document:{
      createElement:tag=>{assert.equal(tag,'meta');return {};},
      head:{append:meta=>metas.push(meta)}
    }});
    assert.equal(url.href,before,'proefkeuze, query en deeplink behouden');
    const trial=keys.some(k=>url.searchParams.has(k));
    assert.equal(metas.length,trial?1:0,query);
    if(trial){assert.equal(metas[0].name,'robots');assert.equal(metas[0].content,'noindex,follow');}
  }
}
const window={};vm.runInNewContext(read('site/onderdelen.js'),{window});
const bad=/[<>"'`]|\$\d|stroke\s*=/i;
for(const item of window.ONDERDELEN){
  for(const href of [item.bestand,...(item.varianten||[]).map(v=>v.bestand)].filter(Boolean)){
    assert.ok(!bad.test(decodeURIComponent(href)),href);
    const url=new URL(href,'https://jtreinders.nl/');
    assert.equal(url.hostname,'jtreinders.nl',href);
    assert.ok(existsSync(resolve(root,'site',url.pathname.slice(1))),href);
  }
}
// De verdachte vervangtekst is geldige SVG-code, geen URL. Test de echte expressie.
const source=read('bronnen/stoffenlab/src/stap.js');
const expr=source.match(/\.replace\(\/\(<path d=.*?\)\.replace\('<\/svg>'/)[0].split(".replace('</svg>'")[0];
const original='<svg><path d="M0 0 L1 1" fill="none" stroke="#2f6fb0"/></svg>';
const svg=vm.runInNewContext('svg'+expr,{svg:original});
assert.equal(svg,'<svg><path d="M0 0 L1 1" fill="none" stroke="var(--line)"/></svg>');
assert.ok(!/href|\$1/.test(svg));
console.log('PASS proefparameters (beide routes), deeplinks, cataloguslinks en SVG-vervanging');
