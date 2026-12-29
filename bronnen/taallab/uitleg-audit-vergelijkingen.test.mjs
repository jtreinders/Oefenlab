import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {maakItem,zinTekst,zinSleutel,spreekTekst} from '../../site/gedeeld/taallab-zin.js';

const site=new URL('../../site/',import.meta.url);
const checks=[
 ['engels','en','present-perfect','tot nu','gisteren'],
 ['engels','en','present-simple-vragen','Does</b> she <b>play','doesn'],
 ['duits','de','nicht-kein','keinen Hund','mag den Hund'],
 ['duits','de','woordvolgorde','Am frühen Morgen','zinsdeel 1'],
 ['frans','fr','avoir','Quel âge','treize ans'],
 ['frans','fr','delend-lidwoord','des</b> pommes','du</b> pain'],
 ['frans','fr','futur-proche','à Paris','visiter Paris']
];
const src=readFileSync(new URL('gedeeld/taallab.js',site),'utf8');
const snip=(a,b)=>{const i=src.indexOf(a), j=src.indexOf(b,i);assert.ok(i>=0&&j>i);return src.slice(i,j);};
const renderCode=snip('function tekenZin(','// Beslisboom')+'\n'+snip('function renderUitleg()','function render()')+'\nreturn renderUitleg;';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const [vak,taal,labId,marker1,marker2] of checks) test(labId+': uitlegvergelijking, bestaande woordtegels en audio',async()=>{
  const base=new URL(vak+'/grammatica/',site);
  const LAB=(await import(new URL(labId+'.js',base))).default, keys=(await import(new URL('audio/'+labId+'.js',base))).default;
  const nodes=Object.fromEntries(['#stage','#caption','#left','#w-vor','#w-vol','#w-luister','#u-oefen'].map(x=>[x,{}]));
  const S={uitleg:0};
  const get=s=>nodes[s], doc={querySelectorAll:()=>[]};
  const audioVoor=(id,t)=>{const key=zinSleutel(spreekTekst(t));assert.ok(keys.includes(key));const url=new URL('audio/'+id+'/'+key+'.mp3',base);assert.ok(existsSync(url));return url.href;};
  const luisterKnop=(url,id)=>url?`<button id="${id}" data-url="${url}">Luister naar de zin</button>`:'';
  const render=new Function('$','esc','taal','LAB','labId','MIX','EXTRA','S','document','maakItem','zinTekst','audioVoor','luisterKnop','render','kiesTab','speelZin','UitlegHulp',renderCode)(get,esc,taal,LAB,labId,'alles-door-elkaar',null,S,doc,maakItem,zinTekst,audioVoor,luisterKnop,()=>{},()=>{},()=>{},{html:()=>'',koppel(){}});
  const html=[];
  for(const [k,v] of LAB.uitleg.voorbeelden.entries()){
    S.uitleg=k;render();html.push(nodes['#caption'].innerHTML+' '+nodes['#left'].innerHTML);
    const item=maakItem({id:'vb'},v.zin,k);
    assert.ok(item.doel.length);
    assert.equal((nodes['#stage'].innerHTML.match(/class="tok ok"/g)||[]).length,item.doel.length);
    assert.match(nodes['#left'].innerHTML,/id="w-luister"/);
    assert.match(nodes['#left'].innerHTML,new RegExp('Voorbeeld '+(k+1)+' van '+LAB.uitleg.voorbeelden.length));
  }
  if(labId==='avoir'){
    assert.match(html.join(' '),/Tu as quel âge\?/);
    assert.match(html.join(' '),/J&#39;ai treize ans/);
    assert.match(html.join(' '),/Quel âge as-tu/);
  } else {
    assert.ok(html.some(x=>x.includes(marker1)&&x.includes(marker2)),labId+' vergelijking');
  }
  S.uitleg=0;render();assert.match(nodes['#left'].innerHTML,/Voorbeeld 1 van/);
});
