/** Didactische 2D-structuurkaarten: valenties en formele ladingen gecontroleerd.
 * Geen exacte geometrie of moleculaire tijdsdynamiek. */
export const STRUCTURE_KIND=Object.freeze({
 azijn:{kind:'carboxyl',left:'CH₃'},methaan:{kind:'carboxyl',left:'H'},
 melk:{kind:'carboxyl',left:'CH₃–CH(OH)'},benzo:{kind:'carboxyl',left:'C₆H₅'},
 ammonium:{kind:'ammonia'},fosfaat2:{kind:'phosphate',step:2},
 fosfaat3:{kind:'phosphate',step:3},carbonaat:{kind:'carbonate'}
});
const NS='http://www.w3.org/2000/svg';
function el(svg,tag,attrs,text){const x=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>x.setAttribute(k,String(v)));if(text!==undefined)x.textContent=text;svg.append(x);return x}
function tx(svg,x,y,label,fill='#182139',size=14){return el(svg,'text',{x,y,fill,'font-size':size,'text-anchor':'middle','font-family':'Atkinson Hyperlegible, sans-serif'},label)}
function ln(svg,x1,y1,x2,y2){return el(svg,'line',{x1,y1,x2,y2,stroke:'#364152','stroke-width':2.2,'stroke-linecap':'round'})}
function group(svg,pair,x,acid){
 const kind=STRUCTURE_KIND[pair];const cx=x+89;
 if(kind.kind==='carboxyl'){
  const left=kind.left;tx(svg,cx-60,75,left,undefined,left.length>8?11:14);ln(svg,cx-31,70,cx-9,70);tx(svg,cx,75,'C');
  ln(svg,cx+6,61,cx+6,46);ln(svg,cx+11,61,cx+11,46);tx(svg,cx+9,39,'O');
  ln(svg,cx+12,76,cx+30,90);tx(svg,cx+48,101,acid?'OH':'O⁻',acid?'#6d28d9':'#147c9e',16);
  el(svg,'ellipse',{cx:cx+48,cy:95,rx:23,ry:16,fill:'none',stroke:acid?'#6d28d9':'#147c9e','stroke-width':1.5,'stroke-dasharray':'4 3'});
 } else if(kind.kind==='ammonia'){
  tx(svg,cx,77,'N',undefined,21);
  tx(svg,cx,34,'H');ln(svg,cx,44,cx,58);
  tx(svg,cx-35,85,'H');ln(svg,cx-24,77,cx-12,73);
  tx(svg,cx+35,85,'H');ln(svg,cx+13,73,cx+24,77);
  if(acid){tx(svg,cx,121,'H');ln(svg,cx,86,cx,103);tx(svg,cx+23,57,'⁺','#6d28d9',21)}
 } else if(kind.kind==='phosphate'){
  tx(svg,cx,74,'P',undefined,19);tx(svg,cx,34,'O');ln(svg,cx-4,51,cx-4,42);ln(svg,cx+3,51,cx+3,42);
  const protonated=kind.step===2?(acid?2:1):(acid?1:0);
  const side=[[-45,70], [45,70], [0,121]];
  side.forEach(([dx,dy],i)=>{
   if(i===0)ln(svg,cx-13,69,cx-25,69);else if(i===1)ln(svg,cx+12,69,cx+25,69);else ln(svg,cx,81,cx,100);
   tx(svg,cx+dx,dy,i<protonated?'OH':'O⁻',i<protonated?'#6d28d9':'#147c9e',15);
  });
  tx(svg,cx+65,38,kind.step===2?(acid?'⁻':'²⁻'):(acid?'²⁻':'³⁻'),'#147c9e',17);
 } else if(kind.kind==='carbonate'){
  tx(svg,cx,75,'C',undefined,19);tx(svg,cx,34,'O');ln(svg,cx-4,53,cx-4,43);ln(svg,cx+3,53,cx+3,43);
  ln(svg,cx-13,75,cx-27,85);ln(svg,cx+13,75,cx+27,85);
  tx(svg,cx-45,102,acid?'OH':'O⁻',acid?'#6d28d9':'#147c9e',16);
  tx(svg,cx+45,102,'O⁻','#147c9e',16);
  tx(svg,cx+65,42,acid?'⁻':'²⁻','#147c9e',17);
 }
}
export function drawStructures(svg,pair,acidName,baseName){
 if(!STRUCTURE_KIND[pair])throw new RangeError('Onbekend structuurpaar');
 svg.replaceChildren();
 el(svg,'rect',{x:8,y:8,width:185,height:132,rx:10,fill:'#f4efff',stroke:'#ddd1ef'});
 el(svg,'rect',{x:227,y:8,width:185,height:132,rx:10,fill:'#ecf8fc',stroke:'#c2e5f1'});
 group(svg,pair,8,true);group(svg,pair,227,false);
 const k=STRUCTURE_KIND[pair],cx=97;
 const mark=k.kind==='ammonia'?[cx,116]:k.kind==='phosphate'?(k.step===2?[cx+50,65]:[cx-40,65]):k.kind==='carbonate'?[cx-40,97]:[cx+54,96];
 el(svg,'circle',{cx:mark[0],cy:mark[1],r:9,fill:'none',stroke:'#6d28d9','stroke-width':2});
 tx(svg,210,77,'⇌','#513097',26);
 el(svg,'title',{},`${acidName} en ${baseName}: schematische 2D-structuren. De zuurvorm heeft één proton meer.`);
 return `Links ${acidName}, rechts ${baseName}. Het omcirkelde H wordt als H⁺ afgestaan; de overige atomen blijven. Schematische 2D-structuren. Resonantie, werkelijke bindingslengten en ruimtelijke structuur zijn niet volledig weergegeven.`;
}
