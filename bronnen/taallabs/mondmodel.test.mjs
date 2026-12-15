import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const repo=fileURLToPath(new URL('../../',import.meta.url));
const geom=readFileSync(repo+'/site/nederlands/taallabs/uitspraak/hoofd-v5.js','utf-8');
const renderer=readFileSync(repo+'/site/nederlands/taallabs/uitspraak/mond.js','utf-8');
const data=text=>'data:text/javascript;base64,'+Buffer.from(text).toString('base64');
const {mond,teken,standen}=await import(data(renderer.replace('./hoofd-v5.js',data(geom))));
const NS='http://www.w3.org/2000/svg';
class Node {
 constructor(){this.namespaceURI=NS;this.isConnected=true;this.map={};this.children=[];this.dataset={};}
 set innerHTML(str){this.map={};this.children=[]; const p=/<([^\s>/]+)[^>]*\sid="([^"]+)"([^>]*)>/g;
  for(const z of str.matchAll(p)){const el=new Node();this.map[z[2]]=el; el.id=z[2];for(const m of z[3].matchAll(/\s([a-z-]+)="([^"]*)"/g))el.setAttribute(m[1],m[2]);this.children.push(el);}
  this.defs=new Node();this.children.push(this.defs);
 }
 querySelector(sel){return sel==='defs'?this.defs:this.map[sel.slice(1)];}
 setAttribute(k,v){if(String(v).includes('NaN')||String(v).includes('undefined')) throw Error(k+' '+v);this.map[k]=String(v);if(k==='id')this.id=v;}
 getAttribute(k){return this.map[k];}
 append(node){this.children.push(node);}
 all(){return [this,...this.children.flatMap(n=>n.all())];}
}
globalThis.document={createElementNS:()=>new Node()};globalThis.matchMedia=()=>({matches:false});
const sv=new Node(), model=JSON.parse(geom.replace(/^.*export default /s,'').slice(0,-2));
const lookup=(node,k)=>Object.entries(node.map).find(([id])=>id.endsWith('-'+k))?.[1];
const find=k=>lookup(sv,k);
mond(sv,'voor','voor',null);const other=new Node();mond(other,'voor','voor',null);
if(find(model.meta.tong)?.id===lookup(other,model.meta.tong)?.id)throw Error('globaal hergebruik van id');
const inDocumentIds=other.all().map(x=>x.id).filter(Boolean);
if(new Set(inDocumentIds).size!==inDocumentIds.length) throw Error('dubbele ids');
const routes=()=>sv.all().filter(n=>n.map['data-luchtroute']).map(x=>Number(x.map.opacity));
function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));}
for(const k of Object.keys(standen)){
 mond(sv,k,k,null); 
 eq(find(model.meta.tong).map.d,find(model.meta.tongclip).map.d);
 eq(routes(),k==='neus'?[1,1]:['lip','lip-stem','rand'].includes(k)?[0,0]:[1,0]);
}
const stand={};for(const k of ['voor','voor-rond','achter-rond','open']){mond(sv,k,k,null);stand[k]=find(model.meta.tong).map.d;}
eq(stand.voor,stand['voor-rond']);
if(stand.voor===stand['achter-rond']||stand.voor===stand.open)throw Error('tong moet van vorm veranderen');
mond(sv,'lip','lip',null);
const pPlooi=find('v-plooi-a').getAttribute('d'), pLippen=find('v-liprand').getAttribute('d');
mond(sv,'lip-stem','lip-stem',null);
if(pPlooi===find('v-plooi-a').map.d)throw Error('p/b glottis gelijk');
eq(find('v-liprand').map.d,pLippen);
let states=0;
for(let f=0;f<=10;f++)for(let h=0;h<=10;h++)for(let r=0;r<=10;r++)for(const neus of [false,true]){teken(sv,{voor:f/10,hoog:h/10,rond:r/10,neus});eq(routes(),[1,Number(neus)]);states++;}
let tijd=0, buf=[];
const klok={now:()=>tijd,frame:f=>buf.push(f)};
mond(sv,'voor','achter-rond',klok);
const beginNode=find(model.meta.tong), begin=beginNode.map.d; tijd=210;buf.shift()();const mid=find(model.meta.tong).map.d; tijd=420;buf.shift()();const eind=find(model.meta.tong).map.d;
if (beginNode!==find(model.meta.tong)||begin===mid||mid===eind||begin===eind)throw Error('ontbrekende morph');
eq(buf.length,0);
globalThis.matchMedia=()=>({matches:true});mond(sv,'voor','achter-rond',klok);eq(buf.length,0);
const masker=sv.all().find(n=>n.id?.endsWith('-luchtmasker'));
const verdeling=masker.children.reduce((a,n)=>(a[n.getAttribute('fill')]=(a[n.getAttribute('fill')]||0)+1,a),{});
eq(verdeling,{'#fff':4,'#000':14});
if(masker.children.some(n=>!n.getAttribute('d')))throw Error('pad zonder D in masker');
console.log(`${Object.keys(standen).length} presets, ${states} continue standen, middenframe en reduced motion gecontroleerd met DOM-testdubbel.`);

