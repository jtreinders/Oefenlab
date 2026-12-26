/* Eén rekenmodel voor oefeningen, werkplaatsen en beide kijkstanden. */
(()=>{
'use strict';
const g=10,rad=a=>a*Math.PI/180;
const kinds={fixed:{name:'Vaste katrol',n:1},loose:{name:'Losse katrol',n:2},two:{name:'Eén vaste + één losse katrol',n:2},three:{name:'Takel met drie dragende touwdelen',n:3},four:{name:'Twee vaste + twee losse katrollen',n:4},six:{name:'Takel met zes dragende touwdelen',n:6}};
const model={g,kinds,
 arm(p,a,angle){const ux=Math.cos(rad(angle)),uy=Math.sin(rad(angle)),d=p-a;return {x:a+d*ux*ux,y:d*ux*uy,l:Math.abs(d*uy),momentSign:Math.abs(d*uy)<1e-9?0:Math.sign((a-p)*uy)};},
 // Cartesian coordinates: x right, y up; counterclockwise positive.
 torque(p,a,F,angle){const arm=this.arm(p,a,angle);return F*arm.l*arm.momentSign;},
 // Parameterized extensions; the original exercise bank remains available.
 exercise(topic,index){
  const cycle=Math.floor(index/(topic===5?12:topic===3||topic===4?6:8)),v=index%(topic===5?12:topic===3||topic===4?6:8),mass=10+5*(cycle%9),arm=.5+.25*(cycle%5);
  if(topic===0&&v===6)return {question:'Welke letter wijst het draaipunt aan?',answer:'D',unit:'',hint:'Zoek de steun waar de balk om kan draaien.',solution:'D is het draaipunt.',choices:['A','D'],difficulty:'Basis'};
  if(topic===2&&v>=6){const F=mass*10,target=v===6?F*2:2;
   return {question:v===6?'Stel F₂ in totdat de hefboom in evenwicht is.':'Verschuif het aangrijpingspunt van F₂ totdat de hefboom in evenwicht is.',answer:target,unit:v===6?'N':'m',hint:'Vergelijk F₁ × l₁ en F₂ × l₂. Verander alleen de aangeboden instelling.',solution:'De twee tegengestelde momenten zijn gelijk.',interactive:v===6?'F2':'right',difficulty:'Toepassen',config:{pivot:1.5,left:.5,right:v===6?2:2.5,F1:F,F2:v===6?50:F*2,mass:0}};
  }
  if(topic===5&&v>=10){const n=[1,2,3,4,6][cycle%5],kind={1:'fixed',2:'two',3:'three',4:'four',6:'six'}[n],height=.1+.05*(cycle%7);
   return v===10?{question:'De last stijgt '+height.toFixed(2).replace('.',',')+' m. Bereken de arbeid van de trekkracht in joule.',answer:Math.round(mass*1000*height)/100,unit:'J',hint:'Bij ideale katrollen geldt Ftrek × s = Flast × h.',solution:'Flast = '+mass+' × 10 = '+mass*10+' N. Arbeid = Flast × h = '+mass*10+' × '+height.toFixed(2).replace('.',',')+' = '+String(Math.round(mass*1000*height)/100).replace('.',',')+' J.',difficulty:'Verdieping',config:{kind,load:mass}}:
   {question:'De massa van de last verdubbelt. De opstelling blijft gelijk. Wat gebeurt er met de trekkracht?',answer:'verdubbelt',unit:'',choices:['halveert','blijft gelijk','verdubbelt'],hint:'Het aantal dragende touwdelen blijft gelijk.',solution:'Ftrek = Flast / n. Bij gelijk n verdubbelt de trekkracht.',difficulty:'Basis',config:{kind,load:mass}};
  }
  if(topic<2&&v>=6){const angle=topic===0?0:v===6?-30:-90,F=mass*10,factor=topic===0?0:v===6?.5:1;
   return {question:topic===0?'De kracht werkt door D. Bereken het moment.':'Bereken het moment van deze kracht. De loodrechte arm is gegeven.',answer:F*arm*factor,unit:'N·m',given:'Afstand D–A = '+String(arm).replace('.',',')+' m. Loodrechte arm = '+String(arm*factor).replace('.',',')+' m.',hint:'Gebruik de loodrechte arm, niet de afstand langs de balk.',solution:'M = F × loodrechte arm = '+F+' × '+String(arm*factor).replace('.',',')+' = '+String(F*arm*factor).replace('.',',')+' N·m.',difficulty:'Verdieping',config:{pivot:1,point:1+arm,angle,F}};
  }
  return null;
 },
 answer(raw,task){
  // Audit Vakinhoud 25-12-2026: één punt is een decimaalteken, een spatie mag als duizendtal, − mag als minteken.
  const tekst=String(raw).trim().replace(/[−–]/g,'-').replace(/(\d)[ \u00a0\u202f](?=\d{3}(?:\D|$))/g,'$1');
  const match=tekst.match(/^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*(.*?)$/);
  if(!match)return {ok:false,reason:'number'};
  const value=Number(match[1].replace(',','.')),unit=match[2].replace(/\s/g,'').replace('⋅','·');
  const allowed=task.unit==='N·m'?['N·m','Nm','N*m']: [task.unit];
  if(unit&&!allowed.includes(unit))return {ok:false,reason:'unit'};
  // 0 is nooit goed bij een antwoord dat niet 0 is. De marge per opgave komt uit app.js (vmbo: 5 % bij rekenopgaven).
  const tolerance=task.exact?0:task.tolerance??(task.construct?.035:.005000001);
  const punt=/^[1-9]\d{0,2}\.\d{3}$/.test(match[1])&&Math.abs(Number(match[1].replace('.',''))-task.answer)<=Math.abs(task.answer)*.05;
  return {ok:(value!==0||task.answer===0)&&Math.abs(value-task.answer)<=tolerance,reason:'value',punt:punt?match[1]:''};
 },
 moment(F,l){return F*l;},
 balance(c){const forces=c.weights?c.weights.map(w=>({x:w.x,F:w.mass*g})): [{x:c.left,F:c.F1},{x:c.right,F:c.F2}];forces.push({x:1.5,F:c.mass*g});let ccw=0,cw=0;const items=forces.map(i=>{const l=Math.abs(i.x-c.pivot),moment=-(i.x-c.pivot)*i.F;if(moment>0)ccw+=moment;else cw-=moment;return {...i,l,moment};});return {ccw,cw,net:ccw-cw,items};},
 pulley(n,m,s){if(!Number.isInteger(n)||n<1||!Number.isFinite(m)||m<0||!Number.isFinite(s))throw Error('Ongeldige katrolgegevens');return {force:m*g/n,height:s/n,load:m*g};},
 pulleyGeometry(kind,pull=0){
  if(!kinds[kind])throw Error('Kies een geldige touwvoering');
  const n=kinds[kind].n,y=270-pull/n*100,wheels=[],segments=[];let anchor,free,loadX,path='';
  const segment=(a,b,support)=>{segments.push({a,b,support});path+=(path?'L':'M')+a.join(' ')+'L'+b.join(' ');};
  const wheel=(x,cy,moving)=>{wheels.push({x,y:cy,moving});path+='A30 30 0 0 '+(moving?0:1)+' '+(x+30)+' '+cy;};
  if(kind==='fixed'){
   loadX=320;anchor={x:320,y,moving:true};free={x:380,y:150+pull*100,direction:1};
   segment([320,y],[320,100],true);wheel(350,100,false);segment([380,100],[free.x,free.y],false);
  }else if(kind==='loose'){
   loadX=350;anchor={x:320,y:55,moving:false};free={x:380,y:200-pull*100,direction:-1};
   segment([320,55],[320,y],true);wheel(350,y,true);segment([380,y],[380,free.y],true);
  }else{
   const odd=n%2===1,start=400-n*30,number=odd?n:n;
   anchor={x:start,y:odd?y+40:55,moving:odd};free={x:start+number*60,y:150+pull*100,direction:1};
   let previous=[anchor.x,anchor.y];
   for(let i=0;i<number;i++){
    const moving=odd?i%2===1:i%2===0,cy=moving?y:100,x=start+30+i*60;
    segment(previous,[x-30,cy],true);wheel(x,cy,moving);previous=[x+30,cy];
   }
   segment(previous,[free.x,free.y],false);
   const movingXs=wheels.filter(w=>w.moving).map(w=>w.x);if(odd)movingXs.push(start);loadX=(Math.min(...movingXs)+Math.max(...movingXs))/2;
  }
  const supports=segments.filter(s=>s.support),ropeLength=segments.reduce((sum,s)=>sum+Math.hypot(s.a[0]-s.b[0],s.a[1]-s.b[1]),0)+wheels.length*Math.PI*30;
  return {n:supports.length,height:pull/n,y,wheels,segments,supports,anchor,free,loadX,path,ropeLength};
 },
 buildPulley(moving,redirect,attachment){
  if(![1,2,3].includes(moving))return {error:'Kies één, twee of drie losse katrollen in één bewegend blok.'};
  if(attachment==='moving'&&(!redirect||moving!==1))return {error:'De beschikbare verbinding aan het bewegende blok hoort bij één losse katrol en twee vaste omloopschijven.'};
  if(attachment==='moving')return {kind:'three'};
  if(attachment!=='ceiling')return {error:'Bevestig het begin van het touw aan het plafond of aan het bewegende blok.'};
  if(!redirect&&moving!==1)return {error:'Gebruik bij meerdere losse katrollen het vaste bovenblok om één doorlopend touw te voeren.'};
  return {kind:!redirect?'loose':moving===1?'two':moving===2?'four':'six'};
 }
};
if(typeof module!=='undefined')module.exports=model;else window.HefbomenModel=model;
})();
