import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {bed, chart, lijn, metLabels, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const b=40,h=20;
const rotatie=(x,y)=>Math.sin(x*12.47+y*7.31)*Math.cos(x*3.1+y*2.7);

export function cameraFrame(p,t){
  const midden=(t*p.band*0.31)%(b+18)-9;
  const breed=p.product==='Brede dop'?7:4;
  const blur = Math.max(0,Math.round(p.band/25)-1);
  const object = (x,y)=>((x-midden)/breed)**2+((y-10)/6)**2<1;
  const pixels=Array.from({length:b*h},(_,i)=>{
    const x=i%b,y=Math.floor(i/b);
    let bedekking=0;
    for(let d=-blur;d<=blur;d++)bedekking+=Number(object(x+d,y))/(2*blur+1);
    const reflectie=p.product==='Brede dop'?125:155;
    const intensiteit=(35+p.licht*0.44)+(reflectie*p.licht/100)*bedekking;
    const ruis=rotatie(x,y)*(p.lens==='Vuil'?48:9);
    return Math.round(begrens(intensiteit+ruis,0,255));
  });
  const signaal=pixels.map((grijs,i)=>grijs>=p.drempel&&i%b>=6&&i%b<34);
  return {pixels,signaal,b,h,midden,blur};
}

/** Vind het grootste 4-verbonden object in het drempelmasker. */
export function detectie(masker,breedte){
  const gezien=new Set();
  let beste=null;
  for(let i=0;i<masker.length;i++){
    if(!masker[i] || gezien.has(i)) continue;
    const groep=[i];
    gezien.add(i);
    let links=breedte,rechts=0,boven=masker.length/breedte,onder=0;
    for(let j=0;j<groep.length;j++){
      const index=groep[j],x=index%breedte,y=Math.floor(index/breedte);
      links=Math.min(links,x);rechts=Math.max(rechts,x);
      boven=Math.min(boven,y);onder=Math.max(onder,y);
      const buren=[x>0?index-1:-1,x<breedte-1?index+1:-1,index-breedte,index+breedte];
      for(const buur of buren) {
        if(!masker[buur] || gezien.has(buur)) continue;
        gezien.add(buur);groep.push(buur);
      }
    }
    if(!beste || groep.length>beste.pixels)beste={links,rechts,boven,onder,pixels:groep.length};
  }
  return beste;
}

function meet(p,t){
  const frame=cameraFrame(p,t);
  const gevonden=detectie(frame.signaal,b);
  const box=gevonden&&gevonden.pixels>=14?gevonden:null;
  const valid=box&&box.links>6&&box.rechts<33&&box.boven>0&&box.onder<19;
  const gemeten=valid?box.rechts-box.links+1:0;
  return {...frame,box,gemeten,valid,voorSensor:frame.midden>=8&&frame.midden<=31,
    keuze:!box?'Geen kandidaat':!valid?'Onvolledig beeld':gemeten>=11?'Brede dop':'Smalle dop'};
}

function beeld(p,s,t,v){
  if(v.overlay==='Meetlijn'){
    const punten=Array.from({length:b},(_,x)=>[x,s.pixels[10*b+x]]);
    return chart('Camerapixel op middelste rij','Grijswaarde (0–255)',[
      {name:'Intensiteit',color:'#17668c',points:punten},
      {name:'Drempel',color:'#ad461e',points:[[0,p.drempel],[b-1,p.drempel]]}
    ],null,{x:b-1,y:255});
  }
  const masker=v.overlay==='Masker';
  const stap=10, x0=119,y0=54;
  const tegels=s.pixels.map((waarde,i)=>{
    const x=x0+(i%b)*stap,y=y0+Math.floor(i/b)*stap;
    const grijs=masker?(s.signaal[i]?242:28):waarde;
    return `<rect x="${x}" y="${y}" width="${stap}" height="${stap}" fill="rgb(${grijs},${grijs},${grijs})"/>`;
  }).join('');
  const box=s.box;
  const markering=box?`<rect x="${x0+box.links*stap}" y="${y0+box.boven*stap}" width="${(box.rechts-box.links+1)*stap}" height="${(box.onder-box.boven+1)*stap}" fill="none" stroke="#f59b44" stroke-width="3"/>`:'';
  return werkvloer()+bed(77,263,484)+r(x0-8,y0-8,b*stap+16,h*stap+16,'url(#gietwerk)',4)+tegels+
    lijn(`M${x0+6*stap} ${y0}v${h*stap} M${x0+34*stap} ${y0}v${h*stap}`,'#8dc6ea',2)+markering+
    repeat(8,i=>lijn(`M${94+i*60+(t*p.band)%22} 270v12`,'#617c95',3))+
    metLabels([['Meetvenster',63,32,x0+6*stap,y0+9],
      [masker?'Drempelmasker':'Camerabeeld van de band',558,29,519,54,'end']])+
    text(s.keuze,320,333);
}

export const cameraModule=les({
  id:'camera',title:'Machine vision op de sorteerband',
  summary:'De camera meet grijswaarden. Stel de drempel in en kijk welke dop uit de pixels wordt herkend.',
  overlays:['Camera','Masker','Meetlijn'],model:meet,draw:beeld,speed:()=>1,
  inputs:[choice('product','Product',['Brede dop','Smalle dop']),range('licht','Belichting','%',65,20,100,5),
    range('drempel','Grijsdrempel','',115,30,240,5),range('band','Bandsnelheid','cm/s',40,15,85,5),
    choice('lens','Lens',['Schoon','Vuil'])],
  metrics:s=>[metric('Detectiebox',s.box?s.box.pixels:0,'pixels',0),
    metric('Breedte van volledig object',s.valid?s.gemeten:'—','pixels',0),metric('Classificatie',s.keuze),
    metric('Product in meetzone',s.voorSensor?'Verwacht':'Buiten zone')],
  stapIds:['camerabeeld','camera-drempel','camera-onderzoek'],
  steps:[
    ['Camerabeeld','De camera maakt een klein raster met per pixel een grijswaarde. Het omlijnde gebied is het meetvenster op de band.',2,'Camera'],
    ['Drempel en masker','Pixels op of boven de drempel worden wit en overige pixels worden zwart. De computer zoekt het grootste verbonden witte gebied.',2,'Masker'],
    ['Onderzoek misclassificatie','Verlaag de belichting of maak de lens vuil. Stel de drempel opnieuw in en vergelijk het masker met de intensiteit op de middelste rij.',2,'Meetlijn',{licht:40,lens:'Vuil'}],
  ],
},`
Waaruit bestaat het camerabeeld?|Een raster van grijswaarden|Een lijst met productnamen|Een reeks PLC-stappen|Elke pixel meet helderheid op een plek.
Welke pixels worden wit in het masker?|Pixels in het meetvenster op of boven de drempel|Alle pixels buiten het venster|Alle pixels met precies nul licht|De drempel kiest welke pixels bij een mogelijk object horen.
Wat gebruikt deze proef om breed en smal te scheiden?|De breedte van de detectiebox|Het gewicht|De letter op een etiket|De breedte volgt uit de uiterste pixels van het gedetecteerde gebied.
Wat kan er gebeuren bij een te hoge drempel?|Een donkere dop verdwijnt uit het masker|De camera maakt een groter origineel|De band stopt altijd|Geen pixel van de dop maakt de drempel.
Waarom telt het meetvenster mee?|De camera negeert de bandranden|Het verhoogt de echte bandsnelheid|Het vergroot het fysieke product|Alleen pixels in het venster doen mee aan segmentatie.
Waarom kan hogere snelheid een fout geven?|De dop kan door bewegingsonscherpte breder of vager lijken|Het product wordt zwaarder|De lens schakelt uit|Tijdens de virtuele belichting beweegt de dop over meerdere pixels.
Hoeveel grijswaarden voldoen aan drempel 100 in de rij 45, 99, 100, 145, 71?|#2|pixels|0.1|100 en 145 liggen beide op of boven de drempel.
Waarom kan een vuile lens het masker van een dop veranderen?|Door ruis vallen pixels soms onder en soms boven de drempel|De lens verandert de bandsnelheid|De camera telt dan alleen kolommen|Ruis verandert de grijswaarde per pixel. Het witte gebied krijgt dan gaten of losse stukjes.
`);
