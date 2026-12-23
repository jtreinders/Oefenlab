import {flow, pipe} from '../machines/beeld.js';
import {bed, c, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';
import {begrens} from '../productietechniek/les.js';

const waterblauw='#087b9f', gasblauw='#526aa1', korrel='#96581d';
export const snijroutes = {
  water:'M0 64V130',
  korrels:'M71 105H50Q34 105 27 118L19 130H0',
  mengsel:'M0 130V169',
  laserLinks:'M-40 100H-25Q-20 100 -20 111V125L-4 168',
  laserRechts:'M40 100H25Q20 100 20 111V125L4 168',
  plasmaLinks:'M-40 100H-25Q-20 100 -20 111V141L0 169',
  plasmaRechts:'M40 100H25Q20 100 20 111V141L0 169',
  voorLinks:'M-36 100H-21V147L-15 169',
  voorRechts:'M36 100H21V147L15 169',
  snijzuurstof:'M0 69V169'
};

function leiding(d,t,v,kleur,diameter=7) {
  return pipe(d,diameter,'#edf5ff')+(v.flow?flow(d,t,kleur,1.9):'');
}

export function waterkop(t,v,abrasief) {
  return pad('M-25 66h50v74l-14 8v22h-22v-22l-14-8Z','url(#snede)')+
    leiding(snijroutes.water,t,v,waterblauw,8)+
    r(-14,92,28,8,'url(#gietwerk)',2)+r(-3,92,6,8,'#78c7d7',0)+
    (abrasief?leiding(snijroutes.korrels,t,v,korrel,9):'')+
    leiding(snijroutes.mengsel,t,v,abrasief?korrel:waterblauw,9)+c(0,130,7,abrasief?'#bca084':'#a2d8e6','#3c5a71')+
    (v.flow?c(0,130,2.4,abrasief?korrel:waterblauw,'none'):'');
}

export function waterpompModel(t) {
  const hoek=(t%2.8)*2*Math.PI/2.8;
  const krukX=146+29*Math.cos(hoek), krukY=163+29*Math.sin(hoek);
  const voeg=krukX+Math.sqrt(100**2-(krukY-163)**2)+10;
  const snelheid=-Math.sin(hoek);
  return {voeg,krukX,krukY,inlaat:snelheid<-.025,uitlaat:snelheid>.025};
}
export function waterpomp(t,v) {
  const s=waterpompModel(t);
  const zuig='M89 234H389V205';
  const pers='M389 121V78H563';
  const klep=(x,y,open,d)=>{
    return pad(`M${x-13} ${y-4}h10m6 0h10`,'none','#3d5267',3)+
      c(x,y-8-(open?8:0),4.6,'url(#koper)')+
      lijn(`M${x+6} ${y-25}l-9 4 9 4 -9 4 9 4`,'#485d73',1.2)+
      (open&&v.flow?flow(d,t,waterblauw,2):'');
  };
  const {krukX,krukY}=s;
  return werkvloer()+bed(91,287,465)+
    r(251,118,193,90,'url(#snede)',8)+
    r(269,138,150,51,'#9ccddc',3)+
    pipe(zuig,12,'#b3dfe9')+pipe(pers,12,'#b3dfe9')+
    r(374,184,30,44,'#e1f3f5',4)+r(374,106,30,37,'#e1f3f5',4)+
    c(146,163,43,'url(#gietwerk)')+c(146,163,12,'url(#staal)')+
    lijn(`M${krukX} ${krukY}L${s.voeg-10} 163`,'#31465d',16)+
    lijn(`M${krukX} ${krukY}L${s.voeg-10} 163`,'#9eb1c5',11)+
    c(krukX,krukY,7,'url(#staal)')+
    r(s.voeg-28,148,34,30,'url(#staal)',3)+r(s.voeg,139,14,49,'url(#staal)',2)+
    r(s.voeg+14,139,405-s.voeg-14,49,s.uitlaat?'#63a9bd':'#a3d8e2',0)+
    r(s.voeg-3,139,5,50,'#2f475a',2)+
    r(260,131,12,65,'url(#gietwerk)',2)+
    klep(389,211,s.inlaat,'M102 234H389V218Q389 213 379 209V191Q379 188 389 188')+klep(389,130,s.uitlaat,'M389 154V137Q389 132 379 128V111Q379 108 389 106V78H563')+
    (v.flow&&s.inlaat?flow(`M389 188V165H${s.voeg+20}`,t,waterblauw,2):'')+
    (v.flow&&s.uitlaat?flow(`M${s.voeg+20} 165H389V153`,t,waterblauw,2):'')+
    metLabels([['Kruk en drijfstang',76,86,krukX,krukY],['Waterkamer',291,91,344,159],
      ['Persklep',501,113,391,125],['Inlaatklep',487,250,391,204],['Plunjer',132,255,s.voeg+7,146]])+
    text(s.inlaat?'Aanzuigslag · persklep dicht':s.uitlaat?'Persslag · inlaatklep dicht':'Keerpunt · kleppen dicht',327,345);
}

export function thermischeKop(proces,s,t,v) {
  if(proces==='Snijbranden') {
    return pad('M-37 67h74v87l-12 15h-50l-12-15Z','url(#koper)')+
      leiding(snijroutes.voorLinks,t,v,'#8e692a')+leiding(snijroutes.voorRechts,t,v,'#8e692a')+
      leiding(snijroutes.snijzuurstof,t,{flow:v.flow&&!s.voorwarmt&&s.diepte>0},waterblauw,10)+
      (s.actief?[-15,15].map(x=>pad(`M${x-4} 169q-4 13 4 30q8 -17 4 -30Z`,'#ffc075','#8e5e68',1)).join(''):'');
  }
  if(proces==='Plasmasnijden') {
    return pad('M-37 69h74v66l-24 34h-26l-24-34Z','url(#snede)')+
      leiding(snijroutes.plasmaLinks,t,v,gasblauw,9)+leiding(snijroutes.plasmaRechts,t,v,gasblauw,9)+
      pad('M-9 70h18v64l-4 13h-10l-4 -13Z','url(#koper)')+
      (s.actief?lijn('M0 146V169','#7545a8',7)+lijn('M0 146V169','#f4e3ff',2.4):'');
  }
  return pad('M-37 58h74v74l-16 37h-42l-16 -37Z','url(#snede)')+
    r(-15,59,30,70,'#e9f4f8',2)+
    leiding(snijroutes.laserLinks,t,v,gasblauw)+leiding(snijroutes.laserRechts,t,v,gasblauw)+
    pad('M-15 98Q0 91 15 98Q0 106 -15 98Z','#a0d4e4','#4c748a')+
    (s.actief?pad(`M-11 60h22v38L${s.uitlijn??0} 201L-11 98Z`,'#f7727b','none',0)+
      repeat(3,i=>lijn(`M${(i-1)*9} 60V98L${s.uitlijn??0} 201`,'#a9253d',.9)):'');
}

export function snijzone(p,s,t,v,x,plaatY,plaatH,detail=false) {
  const uitlijn=p.toestand==='Nozzle uit lijn'?13:0;
  const snijpunt=x+uitlijn;
  const doel=plaatH*begrens(s.diepte/p.dikte);
  const yEind=plaatY+doel;
  const water=s.water;
  const oxidatie=p.proces==='Snijbranden';
  const plasma=p.proces==='Plasmasnijden';
  const straal=water?waterblauw:plasma?'#814aba':oxidatie?waterblauw:'#af3f42';
  const materiaal=water?'#53657a':oxidatie?'#8f5c37':'#ffb04f';
  const snedeKleur=s.door?'#ebf3f9':water?'#9fc9d9':'#977888';
  const afloop=plaatY+plaatH;
  const afvoerEind=water?306:293;
  const abrasief=p.abrasief!=='Zonder abrasief';
  const isActief=s.actief && !s.voorwarmt && !(oxidatie&&p.materiaal==='Aluminium');
  const begin=detail?Math.max(108,snijpunt-365*s.fase):130;
  const groeve = s.fase>0 && doel>0 ? pad(`M${begin} ${plaatY}H${snijpunt}l${uitlijn*.45} ${doel}H${begin}Z`,snedeKleur,water?'#54859a':'#9b6159',1) : '';
  const deeltjes=isActief&&v.flow&&doel>0?repeat(14,i=>{
    const f=(t*2.7+i/14)%1;
    const px=snijpunt+uitlijn*.45+Math.sin(i*3.1)*(s.door?f*14:Math.min(f*3,2));
    const py=s.door?plaatY+7+f*(afvoerEind-plaatY-7):plaatY+f*doel*.86;
    return c(px,py,detail?2.45:1.55,materiaal,'none');
  }):'';
  const spuit = !isActief?'':s.graveer?lijn(`M${x} 201L${snijpunt} ${yEind}`,straal,2):
    (water||plasma||oxidatie?lijn(`M${x} 169L${snijpunt} ${plaatY}L${snijpunt+uitlijn*.45} ${s.door?afvoerEind:yEind}`,straal,water?4:plasma?5:3):'')+
    (!water&&!plasma?lijn(`M${x+4} 168Q${x+5} 181 ${snijpunt} ${plaatY}`,gasblauw,1.5):'')+
    (!water&&!s.graveer&&doel>0?lijn(`M${snijpunt} ${plaatY}q${uitlijn*.3+3} ${doel*.53} ${uitlijn*.45} ${doel}`,oxidatie?'#d97536':'#e98d49',3):'');
  const aansluit = water&&!detail ? `M126 107H136V44H${x}V64` : '';
  const labels=[...(water?[['Orifice',451,73,x,96],[abrasief?'Mengkamer':'Waterdoorlaat',532,138,x,130,'end'],
      ...(detail?[]:[[abrasief?'Water en abrasief':'Wateraanvoer',83,170,x+26,113],['Hogedrukpomp',65,61,100,95]])]:oxidatie?[['Voorverwarming',78,135,x-15,182],['Zuurstofkanaal',466,82,x,103]]:
      plasma?[['Elektrode',89,87,x,120],['Gasmondstuk',511,143,x+10,155]]:
      [['Focuslens',83,97,x,97],['Hulpgas',515,137,x+19,124,'end']]),
      ['Plaat',570,179,519,plaatY+8,'end'],[s.voorwarmt?'Voorverwarmde plek':oxidatie?'Oxidatiefront':water?'Erosiefront':'Snijfront',563,237,snijpunt,plaatY+doel*.39,'end'],
      ...(water||s.fase>0?[[water?'Opvangbak':oxidatie?'Oxiden':'Materiaalafvoer',567,detail?272:331,s.door?snijpunt:496,s.door?afloop+13:afloop,'end']]:[])];
  const schaal=detail?1.26:1;
  const middelpuntY=181;
  return werkvloer()+`<g transform="translate(${x*(1-schaal)} ${middelpuntY*(1-schaal)}) scale(${schaal})">`+bed(80,292,475)+
    r(106,plaatY,415,plaatH,'url(#snede)',1)+
    pad(`M521 ${plaatY}l25 -14v${plaatH}l-25 14Z`,'url(#staal)')+
    (water?r(104,294,426,23,'url(#water)',0):'')+
    groeve+
    (aansluit?r(81,81,47,45,'url(#gietwerk)',5)+c(101,102,12,'url(#staal)')+
      leiding(aansluit,t,{flow:v.flow&&isActief},waterblauw,8):'')+
    `<g transform="translate(${x} 0)">${water?waterkop(t,{flow:v.flow&&isActief},abrasief):thermischeKop(p.proces,{...s,uitlijn},t,{flow:v.flow&&s.actief})}</g>`+
    spuit+deeltjes+'</g>'+
    metLabels(labels.map(([naam,lx,ly,px,py,align])=>[naam,lx,ly,Math.max(7,Math.min(633,x+(px-x)*schaal)),
      middelpuntY+(py-middelpuntY)*schaal,align]))+
    (detail?r(73,312,246,30,'#f3f7fa',5):'')+
    text(s.voorwarmt?'Voorverwarmen · nog geen snede':s.fase===0?'Nog geen snede':!s.door&&doel>0?'Groef zonder doorgaande snede':s.graveer?'Gegraveerd oppervlak':s.door?'Doorgaande snede':'Nog geen snede',89,detail?332:336,'start');
}
