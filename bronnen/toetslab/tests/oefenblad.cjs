'use strict';
// Controle van het oefenblad in Word bij een lab (gedeeld/meer-oefenen.js en toetslab/oefenblad.html), zonder browser.
// Draai: node --test bronnen/toetslab/tests/oefenblad.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');

const win={};vm.runInNewContext(lees('leren/labs.js'),{window:win});
const LABS=win.LEREN_LABS, lijst=Array.isArray(LABS)?LABS:Object.entries(LABS).map(([id,l])=>({id,...l}));

function laad(){
  const element=()=>({value:'',querySelectorAll:()=>[],querySelector:element,remove(){},setAttribute(k,v){this[k]=v;}});
  const context=vm.createContext({console,URLSearchParams,setTimeout(){},location:{search:''},
    window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:()=>null,setItem(){}},
    document:{body:{dataset:{}},querySelector:element,createElement:element,
      head:{append(s){vm.runInContext(lees('toetslab/'+s.src),context);s.onload();}}}});
  for(const [,bestand,script] of lees('toetslab/oefenblad.html').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
    vm.runInContext(bestand?lees('toetslab/'+bestand):script,context);
  return context;
}
const O=()=>{const c=laad();return {c,blad:c.Oefenblad||c.window.Oefenblad};};

// Labs waarvan de pagina de kaart "Meer oefenen" heeft.
// De rekenpagina's krijgen hem uit rekenen/lab.js, omdat de tabbladen daar pas later komen.
const paginas=[],rekenKaart=/gedeeld\/meer-oefenen\.js/.test(lees('rekenen/lab.js'));
(function zoek(map){for(const e of fs.readdirSync(path.join(site,map),{withFileTypes:true})){
  const p=map+'/'+e.name;if(e.isDirectory())zoek(p);
  else if(e.name.endsWith('.html')&&(/<script src="[^"]*gedeeld\/meer-oefenen\.js"/.test(lees(p))||rekenKaart&&/<script src="start-lab\.js"/.test(lees(p))))paginas.push(p);
}})('.');
const labsVan=p=>{const h=lees(p),m=h.match(/meer-oefenen\.js"[^>]*data-lab="([^"]+)"/);
  return m?[m[1]]:[...new Set([...h.matchAll(/leren\/index\.html\?lab=([a-z0-9-]+)/g)].map(m=>m[1]))];};
const MINIMUM=5; // besluit JT 1-1-2027: minstens 5 vragen per leerdoel

test('elke pagina met de kaart hoort bij een lab met een vragenbank',()=>{
  assert(paginas.length>0);
  for(const p of paginas){assert(labsVan(p).length,p+': geen lab gevonden');
    for(const id of labsVan(p))assert(lijst.some(l=>l.id===id&&l.banken?.length),`${p}: lab ${id} heeft geen bank in leren/labs.js`);}
});

// Kleine pagina over één onderdeel (data-ld): de leerdoelen staan bij het grote lab, en dat heeft zelf ook de kaart.
const ldVan=p=>(lees(p).match(/meer-oefenen\.js"[^>]*data-ld="([^"]+)"/)||[])[1]?.split(',');
const klein=paginas.filter(ldVan), groot=paginas.filter(p=>!klein.includes(p));
test('een kleine pagina noemt alleen leerdoelen van het grote lab',()=>{
  for(const p of klein){const [id]=labsVan(p),ld=lijst.find(l=>l.id===id).banken.flatMap(b=>b.ld);
    for(const d of ldVan(p))assert(ld.includes(d),`${p}: leerdoel ${d} hoort niet bij ${id}`);
    assert(groot.some(g=>labsVan(g).includes(id)),`${p}: geen pagina met de kaart voor heel ${id}`);}
});

for(const p of groot)test(p+': genoeg verschillende vragen per leerdoel',async()=>{
  for(const id of labsVan(p))for(const lab of lijst.filter(l=>l.id===id||l.id.startsWith(id+'-')&&['-havo','-vwo3'].includes(l.id.slice(id.length)))){
    const {c,blad}=O(), info=await blad.info(lab.banken);
    assert(info.doelen.length>0);
    for(const d of info.doelen){
      const [bankId,ld]=d.id.split('|'),bank=vm.runInContext('TOETSLAB.banken',c).find(b=>b.id===bankId);
      for(const niv of bank.niveaus){
        if(!d.aantal[niv])continue; // dit leerdoel hoort niet bij dit niveau
        const qs=blad.kies(bank,niv,ld,10);
        assert(d.oneindig||d.aantal[niv]>=10||qs.length===d.aantal[niv],`${d.id} ${niv}`);
        assert(qs.length>=MINIMUM,`${lab.id}: ${d.id} ${niv} heeft maar ${qs.length} vragen`);
        assert(qs.every(q=>q.ld===ld));
        assert(qs.every(q=>(!['mc','mm','volgorde'].includes(q.type)||q._ord)&&(q.type!=='koppel'||q._right)),d.id+': vraag niet klaargezet voor Word');
        assert.equal(new Set(qs.map(q=>JSON.stringify([q.id,q.q,q.ctx,q.fig,q.a]))).size,qs.length,'dubbele vraag bij '+d.id);
      }
    }
  }
});

test('te weinig soorten? Dan komen er sommen met andere getallen bij, en geen dubbele',async()=>{
  const {c,blad}=O(), info=await blad.info([{bank:'goniometrie',ld:['ruimte']}]);
  const bank=vm.runInContext('TOETSLAB.banken',c).find(b=>b.id==='goniometrie'), niv=bank.niveaus[0];
  const soorten=new Set(bank.vragen.filter(q=>q.ld==='ruimte').map(q=>q.familie||q.id));
  const qs=blad.kies(bank,niv,'ruimte',soorten.size+2);
  assert.equal(qs.length,soorten.size+2);
  assert.equal(new Set(qs.slice(0,soorten.size).map(q=>q.familie||q.id)).size,soorten.size,'eerst van elke soort één');
  assert.equal(new Set(qs.map(q=>q.q)).size,qs.length);
  assert(info.doelen[0].aantal[niv]>soorten.size);
});
