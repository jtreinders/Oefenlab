/* Toegankelijke, zelfstandige bediening voor de grafiekenmodule. */
(function(root){"use strict";
const toon=v=>String(v).replace(".",",").replace(/^-/,"\u2212")
function mount(host,api=root.KwadratischeGrafieken,onResult){
 if(!host||!api)throw Error("Grafiekcontainer of grafiekenmodule ontbreekt.");
 let problem=api.generate(),checked=false,view=null,attempted=false,hintUsed=false,reported=false;
 const fixedView=()=>{const {a,b,c}=problem.coefficients;const top=api.analyze(a,b,c,0).vertex;const span=6;const f=x=>a*x*x+b*x+c;const ys=[f(top.x-span),f(top.x+span),top.y,-10,10,0];const low=Math.min(...ys),high=Math.max(...ys);const padding=Math.max(2,(high-low)*0.08);return {xmin:top.x-span,xmax:top.x+span,ymin:low-padding,ymax:high+padding};};
 const doc=host.ownerDocument;
 const make=(tag,text)=>{const el=doc.createElement(tag);if(text!==undefined)el.textContent=text;return el;};
 const title=make("h3","Parabool en horizontale lijn");
 const question=make("p");
 const graph=make("div");graph.setAttribute("role","group");graph.setAttribute("aria-label","Grafiek van de parabool");
 const label=make("label","Aantal snijpunten");
 const select=make("select");select.setAttribute("aria-label","Aantal snijpunten");
 for(const n of ["Kies een antwoord","0","1","2"]){const opt=make("option",n);opt.value=n==="Kies een antwoord"?"":n;select.append(opt);}
 label.append(select);
 const check=make("button","Controleer");check.type="button";
 const lineLabel=make("label","Hoogte van de horizontale lijn");
 const line=make("input");line.type="range";line.setAttribute("aria-label","Hoogte van horizontale lijn");line.min="-10";line.max="10";line.step="1";line.value=String(problem.level);
 const lineValue=make("output");lineValue.textContent="y = "+toon(problem.level);
 line.id="kwadratisch-lijnniveau-"+Math.random().toString(36).slice(2);lineLabel.htmlFor=line.id;lineLabel.append(line,lineValue);
 const explore=make("p","Verschuif de horizontale lijn en onderzoek hoe het aantal snijpunten verandert.");
 const hint=make("button","Hint");hint.type="button";
 const next=make("button","Volgende");next.type="button";
 const status=make("p");status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 const controls=make("div");controls.append(label,check,hint,next);
 host.append(title,question,explore,lineLabel,graph,controls,status);
 function draw(){question.textContent=problem.question;lineValue.textContent="y = "+toon(problem.level);graph.innerHTML=api.plot(problem.coefficients.a,problem.coefficients.b,problem.coefficients.c,problem.level,{reveal:checked,showAxis:false,bounds:view,width:Math.max(300,Math.min(1000,graph.clientWidth||host.clientWidth||360))}).svg;}
 function newProblem(){problem=api.generate();view=fixedView();checked=false;attempted=false;hintUsed=false;reported=false;select.value="";status.textContent="";line.value=String(problem.level);draw();}
 line.addEventListener("input",()=>{const level=Number(line.value);problem={...problem,level,info:api.analyze(problem.coefficients.a,problem.coefficients.b,problem.coefficients.c,level)};problem.answer=problem.info.count;problem.question="Hoeveel snijpunten heeft de parabool met de horizontale lijn y = "+toon(level)+"?";checked=false;select.value="";status.textContent="";draw();});
 hint.addEventListener("click",()=>{
  if(checked)return;
  hintUsed=true;
  const {a}=problem.coefficients,top=problem.info.vertex;
  status.textContent="Hint: de parabool opent "+(a>0?"omhoog":"omlaag")+
   ". De top ligt op hoogte "+toon(Number(top.y.toFixed(2)))+
   ". Vergelijk de hoogte van de horizontale lijn met de top.";
 });
 check.addEventListener("click",()=>{
  if(checked)return;
  if(select.value===""){status.textContent="Kies eerst 0, 1 of 2 snijpunten.";return;}
  const correct=Number(select.value)===problem.answer;
  if(!correct){
   attempted=true;
   status.textContent="Nog niet goed. Probeer opnieuw. Je kunt de hint gebruiken.";
   return;
  }
  checked=true;
  if(!reported&&typeof onResult==="function")onResult({correct:true,independent:!attempted&&!hintUsed});
  reported=true;
  status.textContent="Goed. De grafiek heeft "+problem.answer+" snijpunt"+(problem.answer===1?"":"en")+" met de horizontale lijn.";
  draw();
 });
 next.addEventListener("click",newProblem);
 if(typeof ResizeObserver!=='undefined'){let lastWidth=0;new ResizeObserver(()=>{const width=graph.clientWidth;if(width&&width!==lastWidth){lastWidth=width;draw();}}).observe(graph);}
 view=fixedView();draw();
 return {next:newProblem,destroy(){host.replaceChildren();}};
}
const api=Object.freeze({mount});
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.KwadratischeGrafiekOefening=api;
})(typeof globalThis!=="undefined"?globalThis:this);
