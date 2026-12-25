import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as M from '../../../site/aardrijkskunde/topografie/model.js';
import * as NL from '../../../site/aardrijkskunde/topografie/data-nederland.js';
import * as CA from '../../../site/aardrijkskunde/topografie/data-caribisch.js';
import * as EU from '../../../site/aardrijkskunde/topografie/data-europa.js';
import * as WO from '../../../site/aardrijkskunde/topografie/data-wereld.js';
import {maakVoorbeeld} from '../../../site/aardrijkskunde/topografie/voorbeeld.js';
const source = readFileSync(new URL('../../../site/aardrijkskunde/topografie/app.js',import.meta.url),'utf8');

test('voorbeelden zijn echte kaartplekken en koppels uit alle vier gebieden en alle lijsten',()=>{
  let totaal=0, koppels=0;
  for(const d of [NL,CA,EU,WO]){
    const get=id=>d.items.find(i=>i.id===id);
    for(const l of d.lijsten){
      const lijst=M.metKeuze(l);
      const k=d.koppels.map(k=>({...k,paren:k.paren.filter(([a,b])=>lijst.items.includes(a)||lijst.items.includes(b))})).find(k=>k.lijsten.includes(l.id)&&k.paren.length>=2);
      for(const vorm of ['aanwijzen','benoemen','toets',...(k?['koppelen']:[])]) for(const zonder of [false,true]){
        const v=maakVoorbeeld(vorm,lijst,k,get,i=>i.laag,zonder,true);
        assert.ok(v.vraag&&v.antwoord&&v.uitleg);
        assert.ok(v.markeer.every(m=>d.items.includes(m.item)));
        if(vorm==='koppelen'){
          const [a,b]=v.markeer.map(m=>m.item.id);
          assert.ok(k.paren.some(p=>p[0]===a&&p[1]===b));
          assert.ok(v.antwoord.includes(get(b).naam));koppels++;
        } else {
          assert.equal(v.markeer[0].item.id,lijst.items[0]);
          if(zonder&&vorm!=='benoemen') assert.equal(v.antwoord,M.ligging(M.richting(get(lijst.items[0]).anker,M.kaderVan(lijst.alle.map(get)))));
          else assert.ok(v.antwoord.includes(get(lijst.items[0]).naam));
        }
        totaal++;
      }
      assert.equal(maakVoorbeeld('aanwijzen',{...lijst,items:[]},k,get,i=>i.laag),null);
    }
  }
  assert.ok(totaal>200);assert.ok(koppels>0);
});

function func(name,end){
  const a=source.indexOf('function '+name+'('), b=source.indexOf(end,a);
  assert.ok(a>=0&&b>a); return source.slice(a,b);
}
test('werkelijke app-renderer tekent en benoemt uitsluitend een geopend ongescoord voorbeeld',()=>{
  const lijst=M.metKeuze(NL.lijsten.find(l=>NL.koppels.some(k=>k.lijsten.includes(l.id))));
  const get=id=>NL.items.find(i=>i.id===id);
  const k=NL.koppels.map(k=>({...k,paren:k.paren.filter(([a,b])=>lijst.items.includes(a)||lijst.items.includes(b))})).find(k=>k.lijsten.includes(lijst.id)&&k.paren.length>=2);
  assert.ok(k);
  const state={tab:'oefen',ronde:null,voorbeeld:false,vorm:'aanwijzen',namen:true,gebied:'nederland',deel:'',zonderKaart:false,typen:false};
  const page={innerHTML:''}, attrs={};
  const scope={state,huidigeLijst:()=>lijst,koppelVoor:()=>k,itemVan:get,soortNaam:i=>i.laag,maakVoorbeeld,M,canvas:{width:400,getBoundingClientRect:()=>({width:400}),setAttribute:(k,v)=>attrs[k]=v},zichtLagen:()=>new Set(),toonFilter:()=>()=>true,inBeeldProvincie:()=>null,document:{activeElement:null},deelItem:()=>null,gebiedNaam:()=>'Nederland',VORMEN:['aanwijzen','benoemen','koppelen','toets'].map(id=>({id,naam:id,uitleg:'uitleg'})),standVan:()=>({}),koppelIds:()=>lijst.items,voortgang:{},$:()=>page,esc:String,lijsten:()=>[lijst],keuzeBlok:()=>'',keuzeTekst:()=>'',laagNaam:x=>x};
  const build=new Function(...Object.keys(scope),
    func('voorbeeldNu','function maatVoeren')+
    func('kaartLabel','// ---------- invoer op de kaart')+
    func('renderOefen','const keuzeTekst')+'\nreturn {voorbeeldNu,kaartOpties,kaartLabel,renderOefen};');
  const app=build(...Object.values(scope));
  for(const vorm of ['aanwijzen','benoemen','koppelen','toets']) {
    state.vorm=vorm;state.voorbeeld=false;app.renderOefen();app.kaartLabel();assert.match(page.innerHTML,/aria-expanded="false"/);assert.equal(app.kaartOpties().markeer.length,0);
    state.voorbeeld=true;app.renderOefen();app.kaartLabel();assert.match(page.innerHTML,/Uitgewerkt voorbeeld \(geen score\)/);assert.match(attrs['aria-label'],/zonder score/);assert.ok(app.kaartOpties().markeer.length>0);assert.equal(app.kaartOpties().namen,false);
    state.ronde={vraag:null};assert.equal(app.voorbeeldNu(),null);assert.equal(app.kaartOpties().markeer.length,0);state.ronde=null;
  }
  assert.match(source,/function startRonde\(\) \{[\s\S]*?state\.voorbeeld = false;[\s\S]*?state\.ronde = \{/);
  assert.equal(state.ronde,null);
});
