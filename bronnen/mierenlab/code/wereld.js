/* Strategisch Mierenlab. Geen DOM: één stap is één strategische seconde. */
'use strict';
const WERELD=(()=>{
const BREEDTE=12,HOOGTE=16,TOTAAL=BREEDTE*HOOGTE,START=TOTAAL-1,REISLIMIET=3;
const int=(n,b=0)=>Number.isFinite(n)?Math.max(b,Math.floor(n)):b;
const BROEDVOORRAAD=8, BROEDKOST=3;
const geldig=i=>Number.isInteger(i)&&i>=0&&i<TOTAAL;
function rnd(w){w.zaad=(Math.imul(w.zaad,1664525)+1013904223)>>>0;return w.zaad/0x100000000;}
function afstand(a,b){return geldig(a)&&geldig(b)?Math.abs(a%BREEDTE-b%BREEDTE)+Math.abs((a/BREEDTE|0)-(b/BREEDTE|0)):Infinity;}
function gebied(i){
 const x=i%BREEDTE,y=i/BREEDTE|0;
 return x>=4?0:y<3?3:y<9?2:1;
}
function nieuw(seed=Date.now(),niveau=1,scenario='gewoon'){
 const vakken=Array.from({length:TOTAAL},(_,i)=>({id:i,gebied:gebied(i),zwart:0,rood:0,zwartLeeft:false,roodLeeft:false,voer:0,koninginnen:0,broedPct:0,mannetjes:0,jongeKoninginnen:0,paarRonde:null,broedRest:0,broedGeborenen:0,leeftijd:0}));
 const w={vakken,actief:START,vluchten:[],tijd:0,scenario:scenario==='snel'?'snel':'gewoon',zaad:(seed>>>0)||1,niveau:Math.max(0,Math.min(2,int(niveau)))};
 if(w.scenario==='snel'){
   const zwart=[191,190,179,178],rood=[1,62,107];
   const zwarteSterkte=[[24,21,19,17],[17,14,12],[14,12,10]][w.niveau];
   const rodeSterkte=[[11,10,9],[17,14,12],[20,18,16]][w.niveau];
   zwarteSterkte.forEach((a,i)=>Object.assign(vakken[zwart[i]],{zwart:a,zwartLeeft:true,voer:[45,36,32][w.niveau]-i*3}));
   rodeSterkte.forEach((a,i)=>Object.assign(vakken[rood[i]],{rood:a,roodLeeft:true}));
 }else{
   Object.assign(vakken[START],{zwart:5,zwartLeeft:true,voer:24});
   for(const i of [1,62,107])Object.assign(vakken[i],{rood:8+w.niveau*2,roodLeeft:true});
 }
 return w;
}
function migreer(w){
 if(!w||!Array.isArray(w.vakken))return w;
 for(const t of w.vakken){
   if(!Number.isFinite(t.broedPct))t.broedPct=t.kweek===true?100:0;
   t.broedPct=Math.max(0,Math.min(100,int(t.broedPct)));
   for(const k of ['mannetjes','jongeKoninginnen','broedRest','broedGeborenen','koninginnen'])t[k]=int(t[k]);
   t.paarRonde=t.paarRonde&&Number.isFinite(t.paarRonde.klaar)?t.paarRonde:null;
   delete t.kweek;delete t.kweekTijd;
 }
 return w;
}
function setKweek(w,id,pct){
 if(!magOpenen(w,id)||!Number.isFinite(pct))return false;
 const t=w.vakken[id],p=Math.max(0,Math.min(100,int(pct)));
 if(t.broedPct!==p)t.broedRest=0;
 t.broedPct=p;return true;
}
function kanParen(w,id){
 if(!magOpenen(w,id))return false;
 const t=w.vakken[id];return !t.paarRonde&&t.mannetjes>0&&t.jongeKoninginnen>0;
}
function paar(w,id,automatisch=false){
 if(!kanParen(w,id))return false;
 const t=w.vakken[id],aantal=Math.min(t.mannetjes,t.jongeKoninginnen);
 t.mannetjes-=aantal;t.jongeKoninginnen-=aantal;
 t.paarRonde={klaar:w.tijd+[5,7,9][w.niveau],aantal,automatisch:!!automatisch};
 return true;
}
function registreerGeboortes(w,id,aantal=1){
 if(!magOpenen(w,id)||!Number.isFinite(aantal)||aantal<=0)return false;
 w.vakken[id].broedGeborenen+=Math.min(500,Math.floor(aantal));
 return true;
}
function registreerBroeder(w,id,geslacht){
 if(!magOpenen(w,id))return false;
 const t=w.vakken[id],g=geslacht??(t.mannetjes<=t.jongeKoninginnen?'mannetje':'koningin');
 if(!['mannetje','koningin'].includes(g))return false;
 const k=g==='mannetje'?'mannetjes':'jongeKoninginnen';
 if(t[k]>=BROEDVOORRAAD)return false;
 t[k]++;return g;
}
function resetBroed(t){Object.assign(t,{broedPct:0,mannetjes:0,jongeKoninginnen:0,paarRonde:null,broedRest:0,broedGeborenen:0,koninginnen:0});}
function deelGeboortesIn(w,t,n,e,achtergrond){
 if(!n||!t.broedPct)return 0;
 let omzet=0;
 for(let a=0;a<n;a++){
   t.broedRest+=t.broedPct;
   if(t.broedRest<100)continue;
   t.broedRest-=100;
   if(t.voer<BROEDKOST||t.zwart<4)continue;
   const geslacht=t.mannetjes<=t.jongeKoninginnen?'mannetje':'koningin';
   if(!registreerBroeder(w,t.id,geslacht))continue;
   t.voer-=BROEDKOST;omzet++;
   e.push({soort:'broeder',vak:t.id,geslacht,kosten:BROEDKOST,achtergrond});
 }
 return omzet;
}
function paringsStap(w,t,e){
 const r=t.paarRonde;
 if(!t.zwartLeeft||!r||w.tijd<r.klaar)return;
 t.paarRonde=null;t.koninginnen+=r.aantal;
 e.push({soort:'gepaard',vak:t.id,aantal:r.aantal,automatisch:r.automatisch});
 if(!r.automatisch)return;
 for(let a=0;a<r.aantal;a++){
   const kandidaten=w.vakken.filter(d=>kanSturen(w,t.id,d.id));
   if(!kandidaten.length)break; // Overschot blijft beschikbaar voor handmatige plaatsing.
   kandidaten.sort((a,b)=>(a.roodLeeft?1:0)-(b.roodLeeft?1:0)||(a.id%BREEDTE)-(b.id%BREEDTE)||afstand(t.id,a.id)-afstand(t.id,b.id)||a.id-b.id);
   const d=kandidaten[0];stuur(w,t.id,d.id);e.push({soort:'vertrokken',van:t.id,naar:d.id,automatisch:true});
 }
}
function magOpenen(w,id){return geldig(id)&&!!w.vakken[id]?.zwartLeeft;}
function kanSturen(w,van,naar){
 if(!magOpenen(w,van)||!geldig(naar)||van===naar||afstand(van,naar)>REISLIMIET)return false;
 return w.vakken[van].koninginnen>0&&!w.vakken[naar].zwartLeeft&&!w.vluchten.some(v=>v.naar===naar);
}
function stuur(w,van,naar){
 if(!kanSturen(w,van,naar))return false;
 w.vakken[van].koninginnen--;
 w.vluchten.push({van,naar,aankomst:w.tijd+3+afstand(van,naar)*2});
 return true;
}
function synchroniseer(w,i,s){
 if(!geldig(i))return;
 const t=w.vakken[i];
 for(const n of ['zwart','rood','voer'])if(Number.isFinite(s[n]))t[n]=int(s[n]);
 for(const n of ['zwart','rood']){
   const sleutel=n+'Leeft';
   if(typeof s[sleutel]==='boolean')t[sleutel]=s[sleutel];
   else if(Number.isFinite(s[n]))t[sleutel]=t[n]>0;
   if(!t[sleutel])t[n]=0;
 }
 if(!t.zwartLeeft)resetBroed(t);
}
function nederzetting(w,v,e){
 const t=w.vakken[v.naar];
 // A landed queen may establish a competing colony in a red patch.
 if(!t.zwartLeeft){
   t.zwartLeeft=true;t.zwart=5;t.voer=16;t.leeftijd=0;resetBroed(t);
   e.push({soort:'geland',van:v.van,naar:v.naar});
 }
}
function achtergrond(w,t,e){
 t.leeftijd++;
 if(w.tijd%5===t.id%5){
   if(t.zwartLeeft){
     t.voer=Math.min(100,t.voer+2+Math.min(4,Math.floor(t.zwart/9)));
     if(t.voer>=3&&t.zwart<66){
       const nieuw=t.zwart<13?2:1+Math.floor(rnd(w)*3),broeders=deelGeboortesIn(w,t,nieuw,e,true);
       const werkers=nieuw-broeders;if(werkers&&t.voer>=3){t.voer-=3;t.zwart+=werkers;}
     }
   }
   if(t.roodLeeft&&t.rood<50+w.niveau*9)t.rood+=1+w.niveau+(rnd(w)<.35?1:0);
 }
 if(t.zwartLeeft&&t.roodLeeft&&w.tijd%7===t.id%7){
   const z=t.zwart,r=t.rood;
   const drukZ=Math.max(1,Math.floor(r/15));
   const drukR=Math.max(1,Math.floor(z/8)+(z>r*1.6?1:0));
   if(r>z*1.35&&t.leeftijd>26)t.zwart=Math.max(0,z-drukZ);
   else t.rood=Math.max(0,r-drukR);
   if(t.rood>0&&z>=r)t.zwart=Math.max(1,z-1);
   if(!t.rood){t.roodLeeft=false;e.push({soort:'rood-verslagen',vak:t.id});}
   if(!t.zwart&&t.roodLeeft){t.zwartLeeft=false;resetBroed(t);e.push({soort:'zwart-verslagen',vak:t.id});}
 }
}
function rodeUitbreiding(w,e){
 if(w.tijd<38||w.tijd%[39,30,23][w.niveau]!==0)return;
 const kandidaten=w.vakken.filter(t=>t.id!==w.actief&&t.roodLeeft&&!t.zwartLeeft&&t.rood>=13);
 if(!kandidaten.length)return;
 const bron=kandidaten[Math.floor(rnd(w)*kandidaten.length)];
 const vrij=w.vakken.filter(t=>t.id!==w.actief&&!t.roodLeeft&&afstand(bron.id,t.id)<=2&&afstand(bron.id,t.id)>0);
 const leeg=vrij.filter(t=>!t.zwartLeeft);
 const doel=(leeg.length?leeg:vrij);
 if(!doel.length)return;
 const t=doel[Math.floor(rnd(w)*doel.length)];
 t.roodLeeft=true;t.rood=5+w.niveau;t.leeftijd=0;bron.rood-=3;
 e.push({soort:'rood-verspreidt',van:bron.id,naar:t.id});
}
function stap(w){
 w.tijd++;
 const events=[];
 const rest=[];
 for(const v of w.vluchten){if(v.aankomst<=w.tijd)nederzetting(w,v,events);else rest.push(v);}
 w.vluchten=rest;
 for(const t of w.vakken){
   if(t.id!==w.actief&&(t.zwartLeeft||t.roodLeeft))achtergrond(w,t,events);
   if(t.broedGeborenen){
     if(t.zwartLeeft&&!(w.lokaalBroed&&t.id===w.actief))deelGeboortesIn(w,t,t.broedGeborenen,events,false);
     t.broedGeborenen=0;
   }
   paringsStap(w,t,events);
 }
 rodeUitbreiding(w,events);
 return events;
}
function stand(w){
 const huis=w.vakken.filter(t=>t.gebied>0);
 const winst=huis.filter(t=>t.zwartLeeft&&!t.roodLeeft).length>=Math.ceil(huis.length*.70)&&!w.vakken.some(t=>t.roodLeeft);
 if(winst)return 'gewonnen';
 if(!w.vakken.some(t=>t.zwartLeeft)&&!w.vluchten.length)return 'verloren';
 return null;
}
return {BREEDTE,HOOGTE,TOTAAL,START,REISLIMIET,BROEDVOORRAAD,BROEDKOST,nieuw,migreer,setKweek,kanParen,paar,registreerGeboortes,registreerBroeder,afstand,gebied,kanSturen,stuur,magOpenen,synchroniseer,stap,stand};
})();
if(typeof module!=='undefined')module.exports=WERELD;
