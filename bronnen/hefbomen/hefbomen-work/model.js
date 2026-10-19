/* Eén rekenmodel voor oefeningen, werkplaatsen en beide kijkstanden. */
(()=>{
'use strict';
const g=10,rad=a=>a*Math.PI/180;
const kinds={fixed:{name:'Vaste katrol',n:1},loose:{name:'Losse katrol',n:2},two:{name:'Eén vaste + één losse katrol',n:2},three:{name:'Takel met drie dragende touwdelen',n:3},four:{name:'Twee vaste + twee losse katrollen',n:4},six:{name:'Takel met zes dragende touwdelen',n:6}};
const model={g,kinds,
 arm(p,a,angle){const ux=Math.cos(rad(angle)),uy=Math.sin(rad(angle)),d=p-a;return {x:a+d*ux*ux,y:d*ux*uy,l:Math.abs(d*uy),momentSign:Math.abs(d*uy)<1e-9?0:Math.sign((a-p)*uy)};},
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
