/* Losse grafiekmodule voor kwadratische functies; geen DOM of externe afhankelijkheden. */
(function(root){"use strict";
let plotCounter=0;
function finite(...xs){return xs.every(Number.isFinite);}
function analyze(a,b,c,level=0){
 if(!finite(a,b,c,level)||a===0)throw Error("Ongeldige functie.");
 const D=b*b-4*a*(c-level),axis=-b/(2*a),vertexY=c-b*b/(4*a);
 const roots=D<0?[]:D===0?[axis]:[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].sort((x,y)=>x-y);
 return {a,b,c,level,discriminant:D,axis,vertex:{x:axis,y:vertexY},intersections:roots.map(x=>({x,y:level})),count:roots.length,direction:a>0?"omhoog":"omlaag"};
}
function bounds(info,padding=1.2){
 const xPoints=[info.axis,...info.intersections.map(p=>p.x)];
 const span=Math.max(3,...xPoints.map(x=>Math.abs(x-info.axis)*1.35));
 const xmin=info.axis-span,xmax=info.axis+span;
 const f=x=>info.a*x*x+info.b*x+info.c;
 const ys=[f(xmin),f(xmax),info.vertex.y,info.level,0];
 const min=Math.min(...ys),max=Math.max(...ys),extra=Math.max(1,(max-min)*0.12);
 return {xmin,xmax,ymin:min-extra,ymax:max+extra};
}
function plot(a,b,c,level=0,options={}){
 const info=analyze(a,b,c,level),width=options.width??640,height=options.height??400;
 const reveal=options.reveal===true,showVertex=options.showVertex!==false,showAxis=options.showAxis===true;
 if(!finite(width,height)||width<100||height<100)throw Error("Ongeldige afmetingen.");
 const view=options.bounds||bounds(info);
 const {xmin,xmax,ymin,ymax}=view;
 if(!finite(xmin,xmax,ymin,ymax)||xmax<=xmin||ymax<=ymin)throw Error("Ongeldige assen.");
 const xpx=x=>(x-xmin)/(xmax-xmin)*width,ypx=y=>height-(y-ymin)/(ymax-ymin)*height;
 const f=x=>a*x*x+b*x+c;
 const samples=160;
 const points=Array.from({length:samples+1},(_,i)=>{const x=xmin+(xmax-xmin)*i/samples;return [xpx(x),ypx(f(x))];});
 const curve=points.map(([x,y],i)=>(i?"L":"M")+x.toFixed(2)+" "+y.toFixed(2)).join(" ");
 const escape=n=>Number(n).toFixed(2);
 const lines=[];
 if(showAxis)lines.push('<line x1="'+escape(xpx(info.axis))+'" y1="0" x2="'+escape(xpx(info.axis))+'" y2="'+height+'" class="symmetrieas"/>');
 if(xmin<=0&&xmax>=0)lines.push('<line x1="'+escape(xpx(0))+'" y1="0" x2="'+escape(xpx(0))+'" y2="'+height+'" class="as"/>');
 if(ymin<=0&&ymax>=0)lines.push('<line x1="0" y1="'+escape(ypx(0))+'" x2="'+width+'" y2="'+escape(ypx(0))+'" class="as"/>');
 lines.push('<line x1="0" y1="'+escape(ypx(level))+'" x2="'+width+'" y2="'+escape(ypx(level))+'" class="niveau"/>');
 lines.push('<path d="'+curve+'" class="parabool"/>');
 if(showVertex)lines.push('<circle cx="'+escape(xpx(info.vertex.x))+'" cy="'+escape(ypx(info.vertex.y))+'" r="5" class="top"/>');
 if(reveal)for(const p of info.intersections)lines.push('<circle cx="'+escape(xpx(p.x))+'" cy="'+escape(ypx(p.y))+'" r="6" class="snijpunt"/>');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Grafiek van een kwadratische functie met horizontale lijn"><style>.as{stroke:#64748b;stroke-width:1.5}.symmetrieas{stroke:#0f766e;stroke-width:1.5;stroke-dasharray:3 5}.niveau{stroke:#b45309;stroke-width:2;stroke-dasharray:7 5}.parabool{fill:none;stroke:#1d4fd8;stroke-width:3}.top{fill:#0f766e}.snijpunt{fill:#be123c}</style>'+lines.join("")+'</svg>';
 const picture=root.KwadratischeGrafiekBeeld;
 const readable=picture?picture.draw([{a,b,c,name:'P'}],level,{view,width,height,reveal,showVertex,showAxis,zeroes:false,answerText:reveal,prefix:'grafiek-basis-'+(++plotCounter)}).svg:svg;
 return {info,view,svg:readable,points};
}
function generate(rng=Math.random){
 const pick=(lo,hi)=>{const u=rng();if(!Number.isFinite(u)||u<0||u>=1)throw Error("Ongeldige toevalsbron.");return lo+Math.floor(u*(hi-lo+1));};
 const a=pick(0,1)?1:-1,h=pick(-4,4),k=pick(-3,3),caseIndex=pick(0,2);
 const level=k+(caseIndex===0?-a*pick(1,5):caseIndex===1?0:a*pick(1,5));
 const b=-2*a*h,c=a*h*h+k;
 const info=analyze(a,b,c,level);
 if(info.count!==caseIndex)throw Error('Opgavecategorie en snijpunten komen niet overeen.');
 return {coefficients:{a,b,c},level,info,question:"Hoeveel snijpunten heeft de parabool met de horizontale lijn y = "+String(level).replace(".",",").replace(/^-/,"\u2212")+"?",answer:info.count};
}
const api=Object.freeze({analyze,bounds,plot,generate});
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.KwadratischeGrafieken=api;
})(typeof globalThis!=="undefined"?globalThis:this);
