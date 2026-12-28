import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../../../site/maatschappijleer/bestuurslagen/index.html',import.meta.url),'utf8');
const code=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^\s*import[^\n]*\n/gm,'');
// Plaatsvervanger voor de hulpknoppen (gedeeld/uitleghulp.js); die hebben een eigen test.
const venster={UitlegHulp:{html:()=>'',koppel(){},hervat:()=>null}};
function laad(){
  const nodes=new Map();
  const element=(s)=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',hidden:false,querySelectorAll:()=>[],setAttribute(){},addEventListener(){},classList:{remove(){}}});return nodes.get(s)};
  const document={querySelector:element,querySelectorAll:()=>[],body:element('body'),addEventListener(){}};
  const api=new Function('window','Niveau','HULP','document','location','localStorage','matchMedia','maakOefenen','keuzestap','schud','kies',code+
    '\nreturn {WALK,LAGEN,LEVELS,vraag,stap(i){W=i;renderUitleg();},element:$};');
  return api(venster,{start:l=>l[0].id,bewaar(){},moeilijkheid(){}},{},document,{search:'?tab=uitleg'},{getItem:()=>null,setItem(){}},()=>({matches:true}),()=>({bezig:()=>false,render(){}}),(...a)=>a,a=>a,a=>a[0]);
}
test('bestaande uitleg en vijf bestuurslagen renderen',()=>{
  const a=laad();
  assert.equal(a.LAGEN.length,5);
  assert.equal(a.LEVELS.length,6);
  for(let i=0;i<8;i++){a.stap(i);assert.match(a.element('#left').innerHTML,new RegExp('Stap '+(i+1)+' van '));assert.ok(a.element('#lagen').innerHTML.includes('data-laag="gem"'));}
  for(const t of ['taak','kiezen','orgaan','belasting','rol'])assert.ok(a.vraag(t,'vmbo').stappen.length);
});
test('zelfde schoolroute vergelijkt bevoegdheden per bestuurslaag en geeft ongescoorde zelfcheck',()=>{
  const a=laad();
  assert.equal(a.WALK.length,9);
  a.stap(8);
  const x=a.element('#left').innerHTML;
  assert.equal((x.match(/class="rolkaart"/g)||[]).length,2);
  assert.equal((x.match(/Wie beslist over beleid\?/g)||[]).length,2);
  assert.equal((x.match(/Wie voert uit\?/g)||[]).length,2);
  assert.equal((x.match(/Wie controleert\?/g)||[]).length,2);
  assert.match(x,/Gemeentelijke straat[\s\S]*Gemeenteraad[\s\S]*College van B&amp;W[\s\S]*Gemeenteraad/);
  assert.match(x,/Provinciaal fietspad[\s\S]*Provinciale Staten[\s\S]*Gedeputeerde Staten[\s\S]*Provinciale Staten/);
  assert.match(x,/<details><summary>Zelfcheck/);
  assert.match(x,/niet het gemeentelijke college/);
  a.element('#wvor').onclick();
  assert.doesNotMatch(a.element('#left').innerHTML,/class="rolkaart"/);
  a.element('#wvol').onclick();
  assert.match(a.element('#left').innerHTML,/class="rolkaart"/);
});
