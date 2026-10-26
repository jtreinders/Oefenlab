/* Lokale SVG-weergave, los van invoer en score. */
(function(root){
'use strict';
const G=typeof module!=='undefined'&&module.exports?require('./grafiek-rekenen.js'):root.KwadratischeGrafiekRekenen;
const colors=['#1d4fd8','#b3261e','#17703f','#6d28d9','#965516','#16233b'],dashes=['','10 4','3 4','12 3 2 3','6 3','2 3'];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function draw(curves,level=0,options={}){
 const width=Math.max(300,Math.min(1200,options.width||700)),height=options.height||(width<500?350:440),view=options.view||G.bounds(curves,level,true),prefix=(options.prefix||'grafiek').replace(/[^a-z0-9-]/gi,'');
 if(!G.validView(view))throw Error('Ongeldig tekenvenster.');
 const left=68,right=20,top=24,bottom=48,pw=width-left-right,ph=height-top-bottom;
 const X=x=>left+(x-view.xmin)/(view.xmax-view.xmin)*pw,Y=y=>top+(view.ymax-y)/(view.ymax-view.ymin)*ph;
 const n=x=>Number(x.toFixed(6)),f=G.fmt,parts=[],description=[],rows=[];
 const line=(x1,y1,x2,y2,color,style='',cls='')=>'<line class="'+cls+'" x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+color+'" '+(style.includes('stroke-width')?'':'stroke-width="1.5" ')+' '+style+'/>';
 const text=(x,y,value,anchor='middle',size=13)=>'<text x="'+n(x)+'" y="'+n(y)+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="#16233b">'+escape(value)+'</text>';
 parts.push('<defs><clipPath id="'+prefix+'-clip"><rect x="'+left+'" y="'+top+'" width="'+pw+'" height="'+ph+'"/></clipPath></defs><rect width="'+width+'" height="'+height+'" fill="white"/>');
 const xt=G.ticks(view.xmin,view.xmax,width<500?3:7),yt=G.ticks(view.ymin,view.ymax,5);
 const offset=ticks=>new Set(ticks.map(n=>f(n,3))).size<ticks.length?Number(((ticks[0]+ticks.at(-1))/2).toPrecision(10)):0;
 const ox=offset(xt),oy=offset(yt);
 for(const x of xt){parts.push(line(X(x),top,X(x),top+ph,'#d2dbe8'));parts.push(text(X(x),top+ph+22,f(x-ox,3)));}
 for(const y of yt){parts.push(line(left,Y(y),left+pw,Y(y),'#d2dbe8'));parts.push(text(left-7,Y(y)+4,f(y-oy,3),'end'));}
 if(ox)description.push('De x-schaal toont x min '+f(ox,15)+'. Tel '+f(ox,15)+' op bij de schaalgetallen.');
 if(oy)description.push('De y-schaal toont y min '+f(oy,15)+'. Tel '+f(oy,15)+' op bij de schaalgetallen.');
 parts.push('<rect x="'+left+'" y="'+top+'" width="'+pw+'" height="'+ph+'" fill="none" stroke="#42526b"/>');
 const xZero=view.xmin<=0&&view.xmax>=0,yZero=view.ymin<=0&&view.ymax>=0;
 if(xZero)parts.push(line(X(0),top,X(0),top+ph,'#42526b','stroke-width="2"','as'));
 if(yZero)parts.push(line(left,Y(0),left+pw,Y(0),'#42526b','stroke-width="2"','as'));
 parts.push(text(width-12,height-8,ox?'x − '+f(ox,15):'x','end',16),text(14,17,oy?'y − '+f(oy,15):'y','start',16));
 if(!xZero||!yZero)description.push((!xZero?'De y-as x = 0 ligt buiten dit zoomvenster. ':'')+(!yZero?'De x-as y = 0 ligt buiten dit zoomvenster.':''));
 const k=Number(G.analyze({a:0,b:0,c:level},0).c);
 parts.push('<g clip-path="url(#'+prefix+'-clip)">',line(left,Y(k),left+pw,Y(k),'#965516','stroke-dasharray="8 4"','niveau'));
 curves.forEach((curve,index)=>{
  const info=G.analyze(curve,level),zero=G.analyze(curve,0),name=curve.name||'P'+(index+1),color=curve.color||colors[index%colors.length],dash=curve.dash??dashes[index%dashes.length],revealed=options.reveal===true||Boolean(curve.revealed);
  const breaks=[view.xmin,view.xmax,...G.rootsAt(info,view.ymin),...G.rootsAt(info,view.ymax),...(info.vertex?[info.axis]:[])].filter(x=>Number.isFinite(x)&&x>=view.xmin&&x<=view.xmax).sort((a,b)=>a-b);
  const xs=[...new Set(breaks)];let path='';
  for(let j=1;j<xs.length;j++){
   const x0=xs[j-1],x1=xs[j],mid=(x0+x1)/2,y=G.value(info,mid);if(y<view.ymin||y>view.ymax)continue;
   const y0=G.value(info,x0),y1=G.value(info,x1),control=y0+(info.vertex?2*info.a*(x0-info.axis):info.b)*(x1-x0)/2;
   path+='M'+n(X(x0))+' '+n(Y(y0))+' Q'+n(X(mid))+' '+n(Y(control))+' '+n(X(x1))+' '+n(Y(y1))+' ';
  }
  parts.push('<path class="parabool" d="'+path+'" fill="none" stroke="'+color+'" stroke-width="3"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>');
  if(options.showAxis&&info.vertex)parts.push(line(X(info.axis),top,X(info.axis),top+ph,color,'stroke-dasharray="3 5"','symmetrieas'));
  if(options.showVertex&&info.vertex){parts.push('<rect class="top" x="'+n(X(info.axis)-4)+'" y="'+n(Y(info.vertex.y)-4)+'" width="8" height="8" fill="white" stroke="'+color+'" stroke-width="2"/>',text(X(info.axis)+9,Y(info.vertex.y)-9,'T '+name,'start',13));}
  if(revealed){
   if(options.zeroes!==false)for(const p of zero.intersections)parts.push('<circle class="nulpunt" cx="'+n(X(p.x))+'" cy="'+n(Y(0))+'" r="5" fill="white" stroke="'+color+'" stroke-width="2"/>',text(X(p.x),Y(0)-10,'N '+name));
   for(const p of info.intersections)parts.push('<circle class="snijpunt" cx="'+n(X(p.x))+'" cy="'+n(Y(k))+'" r="5" fill="'+color+'" stroke="#16233b"/>',text(X(p.x),Y(k)+20,'S '+name));
  }
  description.push(name+': '+G.formula(curve)+'. '+(info.vertex?'Opent '+info.direction+'. ':'Dit is een rechte lijn. ')+(options.answerText&&info.vertex?'Top ≈ ('+f(info.axis)+'; '+f(info.vertex.y)+'), symmetrieas x ≈ '+f(info.axis)+'. ':'')+(revealed?'Aantal snijpunten met y = '+f(k)+': '+(info.count===Infinity?'oneindig':info.count)+'. Coördinaten ≈ '+(info.intersections.map(p=>'('+f(p.x)+'; '+f(p.y)+')').join(', ')||'geen')+'.':'Snijpuntmarkeringen en coördinaten zijn nog niet onthuld.'));
  const h=info.vertex?info.axis:0,delta=info.a?Math.sqrt(Math.max(1,Math.abs(k-(info.vertex?.y||0)))/Math.abs(info.a)):1;
  for(const offset of [-2,-1,0,1,2]){const x=h+offset*delta;rows.push({name,x,y:G.value(info,x)});}
 });
 parts.push('</g>',text(left+pw-4,top+18,'y = '+f(k)+(k<view.ymin||k>view.ymax?' (buiten beeld)':''),'end',14));
 description.push('N betekent nulpunt op de x-as, S snijpunt met y = k, T top. Bij k = 0 vallen N en S samen. Coördinaten zijn benaderingen.');
 description.push('Venster: x van '+f(view.xmin)+' tot '+f(view.xmax)+', y van '+f(view.ymin)+' tot '+f(view.ymax)+'. De asschalen kunnen verschillen.');
 const desc=description.join(' '),body=parts.join(''),inner='<title id="'+prefix+'-title">Kwadratische functies en horizontale lijn</title><desc id="'+prefix+'-desc">'+escape(desc)+'</desc>'+body;
 return {view,width,height,inner,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" role="img" aria-labelledby="'+prefix+'-title '+prefix+'-desc">'+inner+'</svg>',description:desc,rows};
}
const api=Object.freeze({draw,colors,dashes});if(typeof module!=='undefined'&&module.exports)module.exports=api;root.KwadratischeGrafiekBeeld=api;
})(globalThis);
