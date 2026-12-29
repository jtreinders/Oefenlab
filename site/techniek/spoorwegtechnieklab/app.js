import {startLab} from '../fietstechnieklab/werkbank.js';
import {maakDetailkaart} from '../machines/detailkaart.js';
import {BREED, HOOG, motortekst, tekenMotor} from '../machines/motordetail.js';
import {diesel, modules, traction} from './proeven.js';
import {scenes} from './beelden.js';
import {fotos} from './fotos.js';
import {onderdelen} from './onderdelen.js';
import {oefenvragen} from './oefenvragen.js';
import '../../gedeeld/uitleghulp.js';
import {HULP} from './uitleghulp.js';

// Detailkaart bij S1 en S2: wat er in de tractiemotor of de generator gebeurt bij de ingestelde proef.
let nu=null,sleutel='',kaart=null;
function detail(){
  if(!nu||location.hash.endsWith('/oefenen'))return null;
  const {id,p}=nu;
  if(id==='elektrische-tractie'){
    const a=traction(p),kn=Math.abs(a.force)/1000,terug=p.accept>0;
    return {omvormer:'omvormer',stand:kn<0.5?'uit':p.command>0?'aandrijven':'remmen',draait:p.speed>0,sterkte:Math.min(1,0.4+kn/200),
      leidingen:p.command<0&&!terug?['weerstand','weerstand']:['rijdraad','rails'],
      bron:terug?p.accept<100?'de rijdraad. Wat het net niet opneemt, wordt warmte in de remweerstand':'de rijdraad':'de remweerstand. Daar wordt het warmte'};
  }
  const kw=diesel(p).generator/1000;
  return {generator:true,stand:kw>1?'remmen':'uit',draait:true,sterkte:Math.min(1,0.4+kw/2500),
    leidingen:['naar motor','van motor'],bron:'de tractiemotoren',aandrijver:'De dieselmotor draait'};
}
const titels={'elektrische-tractie':'Kijk in de omvormer en de tractiemotor','diesel-elektrisch':'Kijk in de generator'};
function bij(){
  const stand=JSON.stringify([nu?.id,detail()]);
  if(stand===sleutel||!kaart)return;
  sleutel=stand;
  document.querySelector('#motordetail h2').textContent=titels[nu?.id]??'';
  kaart();
}
const metDetail=Object.fromEntries(Object.entries(scenes).map(([id,teken])=>[id,(d,p,s,buiten)=>{
  nu=titels[id]?{id,p}:null;
  bij();
  teken(d,p,s,buiten);
}]));

startLab({id:'spoorwegtechnieklab', modules, scenes:metDetail, oefenvragen, hulp:HULP, onderdelen, fotos});
kaart=maakDetailkaart(document.getElementById('motordetail'),{titel:titels['elektrische-tractie'],breed:BREED,hoog:HOOG,
  teken:tekenMotor,tekst:motortekst,haal:detail});
sleutel='';bij();
