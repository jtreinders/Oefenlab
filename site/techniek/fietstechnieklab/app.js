import {startLab} from './werkbank.js';
import {maakDetailkaart} from '../machines/detailkaart.js';
import {BREED, CASSETTE, HOOG, begin, kransNr, schakel, schakeltekst, tekenSchakelen} from './schakelbeeld.js';
import {modules} from './proeven.js';
import {scenes} from './beelden.js';
import {fotos} from './fotos.js';
import {onderdelen} from './onderdelen.js';
import {oefenvragen} from './oefenvragen.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';

// Detailkaart bij F1: hoe de ketting van kransje wisselt bij de ingestelde proef.
const rustig=matchMedia('(prefers-reduced-motion: reduce)');
let nu=null,sleutel='',kaart=null,stand=null,vorige=0;
function detail(){
  if(!nu||location.hash.endsWith('/oefenen'))return null;
  const doel=kransNr(nu.rear);
  if(!stand||rustig.matches)stand=begin(doel);
  return {s:stand,doel,trappen:nu.rpm>0,tanden:nu.rear,voor:nu.front};
}
function teken(ctx,o,t){
  schakel(o.s,o.doel,o.trappen,Math.max(0,Math.min(0.06,t-vorige)));
  vorige=t;
  const van=CASSETTE[o.s.nr],naar=CASSETTE[o.s.naar];
  tekenSchakelen(ctx,{s:o.s,voor:o.voor,achter:van+(naar-van)*o.s.over},t);
}
const F1=scenes.derailleur;
const metDetail=Object.fromEntries(Object.entries(scenes).map(([id,scene])=>[id,(d,p,s,buiten)=>{
  nu=scene===F1?p:null;
  const k=JSON.stringify([id,p.rear,p.front,p.rpm>0,location.hash]);
  if(kaart&&k!==sleutel){sleutel=k;kaart();}
  scene(d,p,s,buiten);
}]));

startLab({id:'fietstechnieklab', modules, scenes:metDetail, oefenvragen, hulp:HULP, onderdelen, fotos});
kaart=maakDetailkaart(document.getElementById('schakeldetail'),{titel:'Zo wisselt de ketting van kransje',
  breed:BREED,hoog:HOOG,teken,tekst:schakeltekst,haal:detail});
