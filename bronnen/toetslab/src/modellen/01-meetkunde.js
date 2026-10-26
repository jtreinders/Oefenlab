/* Toetslab-meetkunde, v1. Alleen data en SVG; geen oefenappstaat.
   Punttransformaties en hoekconstructies zijn gericht aangepast uit
   bronnen/vlakke-figuren/fig.js en vf1.js. De oefenapps blijven ongewijzigd. */
(()=>{
'use strict';
const M={versie:1},n=x=>Number(x.toFixed(4)).toLocaleString('nl-NL',{maximumFractionDigits:4});
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
M.toeval=seed=>{let s=seed>>>0;return {int(a,b){s=(Math.imul(s,1664525)+1013904223)>>>0;return a+Math.floor(s/4294967296*(b-a+1));},kies(a){return a[this.int(0,a.length-1)];}};};
const rect=(b,h)=>[[0,0],[b,0],[b,h],[0,h]];
const lvorm=(b,h,u,v)=>[[0,0],[b,0],[b,h-v],[b-u,h-v],[b-u,h],[0,h]];
const tri=(a,b,l)=>{const r=Math.PI/180,x=l*Math.tan(b*r)/(Math.tan(a*r)+Math.tan(b*r));return [[0,0],[l,0],[x,x*Math.tan(a*r)]];};
const draai=(ps,a)=>ps.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]);
const vorm=(id,r)=>{
  const b=r.int(5,12),h=r.int(2,4),s=r.int(2,4);
  switch(id){
    case 'vierkant':return {punten:rect(b,b),tekst:'vier gelijke zijden en vier rechte hoeken'};
    case 'rechthoek':return {punten:rect(b,h),tekst:'vier rechte hoeken; de lange zijde is langer dan de korte zijde'};
    case 'ruit':return {punten:[[0,0],[b,0],[b+b*.6,b*.8],[b*.6,b*.8]],tekst:'vier gelijke zijden, zonder rechte hoeken'};
    case 'parallellogram':return {punten:[[0,0],[b,0],[b+1,h],[1,h]],tekst:'twee paar evenwijdige zijden; niet alle zijden zijn even lang en geen hoek is recht'};
    case 'vlieger':return {punten:[[0,0],[s,2],[0,6],[-s,2]],tekst:'twee paar even lange aangrenzende zijden, geen evenwijdige zijden'};
    case 'gelijkbenig trapezium':return {punten:[[0,0],[b,0],[b-1,h],[1,h]],tekst:'precies één paar evenwijdige zijden en twee even lange schuine zijden'};
    case 'rechthoekig trapezium':return {punten:[[0,0],[b,0],[b-1,h],[0,h]],tekst:'precies één paar evenwijdige zijden en twee rechte hoeken'};
    case 'gelijkzijdige driehoek':return {punten:[[0,0],[b,0],[b/2,b*Math.sqrt(3)/2]],tekst:'drie even lange zijden'};
    case 'gelijkbenige driehoek':return {punten:[[0,0],[b,0],[b/2,b]],tekst:'precies twee even lange zijden; geen rechte hoek'};
    case 'rechthoekige driehoek':return {punten:[[0,0],[b,0],[0,h]],tekst:'één rechte hoek en drie verschillende zijden'};
    default:throw Error('Onbekende vorm');
  }
};
/* De tekening en haar tekstalternatief bevatten uitsluitend opdrachtgegevens.
   Geen namen, verborgen maten of modelantwoorden in SVG-title/labels. */
M.svg=(g)=>{
  const ps=g.punten,W=440,H=310,pad=55,all=ps.concat(g.binnen||[],(g.lijnen||[]).flat()),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);
  const scale=Math.min((W-2*pad)/(maxx-minx||1),(H-2*pad)/(maxy-miny||1));
  const X=x=>W/2+(x-(minx+maxx)/2)*scale,Y=y=>H/2-(y-(miny+maxy)/2)*scale;
  const poly=p=>p.map(([x,y])=>`${X(x).toFixed(2)},${Y(y).toFixed(2)}`).join(' ');
  const cx=ps.reduce((s,p)=>s+p[0],0)/ps.length,cy=ps.reduce((s,p)=>s+p[1],0)/ps.length;
  const txt=(x,y,t)=>`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle">${e(t)}</text>`;
  let s=`<svg viewBox="0 0 ${W} ${H}" class="qfig meetfig" role="img" aria-label="${e(g.beschrijving||'Figuur bij de opdracht. Gebruik de maten in de vraag.')}" xmlns="http://www.w3.org/2000/svg"><title>${e(g.beschrijving||'Figuur bij de opdracht')}</title>`;
  s+=`<polygon points="${poly(ps)}" fill="var(--vak-soft)" stroke="var(--vak)" stroke-width="2.5"/>`;
  if(g.binnen)s+=`<polygon points="${poly(g.binnen)}" fill="white" stroke="var(--vak)" stroke-width="2"/>`;
  for(const [a,b] of [...(g.lijnen||[]),...(g.hoogte?[g.hoogte]:[])])s+=`<path d="M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}" stroke="var(--ol-ink)" stroke-dasharray="5 4" fill="none"/>`;
  ps.forEach((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,d=Math.hypot(dx,dy)||1;
    s+=txt(X(p[0])+dx/d*19,Y(p[1])-dy/d*19,(g.letters||'ABCDEF')[i]||'');});
  (g.labels||[]).forEach(l=>{
    if(l.zijde!=null){const a=ps[l.zijde],b=ps[(l.zijde+1)%ps.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
      s+=txt(X((a[0]+b[0])/2)+dy/d*23,Y((a[1]+b[1])/2)+dx/d*23,l.tekst);
    }else s+=txt(X(l.x),Y(l.y),l.tekst);
  });
  if(g.recht!=null){const i=g.recht,a=ps[i],b=ps[(i+1)%ps.length],c=ps[(i+ps.length-1)%ps.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]),f=Math.hypot(c[0]-a[0],c[1]-a[1]);
    const u=[(b[0]-a[0])/d*12,-(b[1]-a[1])/d*12],v=[(c[0]-a[0])/f*12,-(c[1]-a[1])/f*12],x=X(a[0]),y=Y(a[1]);
    s+=`<path d="M${x+u[0]} ${y+u[1]}l${v[0]} ${v[1]}l${-u[0]} ${-u[1]}" fill="none" stroke="var(--ol-ink)" stroke-width="2"/>`;}
  return 'svg:'+s+'</svg>';
};
const labels=(g,items)=>{g.labels=items.map(([zijde,tekst])=>({zijde,tekst}));return g;};
const schema=(punten,extra={})=>({punten,...extra});
const defaults=(g,q,controle)=>({q,geometrie:g,controle,fig:M.svg(g),hint:'Schrijf de gegevens op. Kies de eigenschap of formule die je nodig hebt.'});
const getal=(d,a,u,p=1,dec=0)=>Object.assign(d,{a,p,eenheid:u,dec,tol:dec?0.005000001:1e-7,maatinvoer:true,
  eenheidConversies:u==='cm'?{cm:1,mm:.1,m:100}:u==='m'?{m:1,cm:.01,mm:.001}:u==='cm²'?{'cm²':1,'mm²':.01,'m²':10000}:u==='m²'?{'m²':1,'cm²':.0001,'mm²':.000001}:u==='°'?{'°':1}:{}});
const keuze=(d,opts,a)=>Object.assign(d,{opts,a,p:1,uitleg:opts[a]+'.'});
const bereken=(d,a,u,formule,vars,doel,dec=0)=>Object.assign(d,{a,eenheid:u,eenheden:u==='cm²'?['cm²','cm','m²']:['cm','cm²','m'],eenheidConversies:getal({},a,u).eenheidConversies,formule:[formule],vars,doel,p:3,dec,tol:dec?.005000001:1e-7,extra:['+','−',':','×'],uitleg:`De uitkomst is ${n(a)} ${u}.`});
M.maak=(id,seed)=>{
  const r=M.toeval(seed),b=r.int(6,14),h=r.int(3,5),u=r.int(2,4),v=r.int(1,2),a=r.int(3,7)*10;
  let g,d,x;
  switch(id){
    case 'v01':case 'v02':{
      const namen=id==='v01'?['vierkant','rechthoek','ruit','parallellogram','vlieger','gelijkbenig trapezium','rechthoekig trapezium']:['gelijkzijdige driehoek','gelijkbenige driehoek','rechthoekige driehoek'];
      const naam=r.kies(namen),s=vorm(naam,r);g=schema(draai(s.punten,r.int(0,23)*Math.PI/12),{beschrijving:'Figuur met '+s.tekst+'.'});
      return keuze(defaults(g,`De figuur heeft ${s.tekst}. Kies de meest specifieke naam.`,{soort:'naam'}),namen,namen.indexOf(naam));}
    case 'v03':
      g=schema(rect(b,b),{beschrijving:'Vierkant ABCD.'});d=defaults(g,'Welke drie eigenschappen heeft ieder vierkant?',{soort:'vierkant-eigenschappen'});
      return Object.assign(d,{opts:['Vier rechte hoeken','Vier even lange zijden','Twee paar evenwijdige zijden','Precies één paar evenwijdige zijden','Geen symmetrieassen'],a:[0,1,2],p:3,uitleg:'Een vierkant heeft vier rechte hoeken, vier gelijke zijden en twee paar evenwijdige zijden.'});
    case 'v04':
      g=schema(vorm('parallellogram',r).punten);d=defaults(g,'Beoordeel deze uitspraken over ieder parallellogram.',{soort:'parallellogram-eigenschappen'});
      return Object.assign(d,{rij:[['Overstaande zijden zijn evenwijdig.',true],['Alle zijden zijn altijd even lang.',false],['Overstaande hoeken zijn even groot.',true]],p:3,uitleg:'Overstaande zijden zijn evenwijdig en even lang. Overstaande hoeken zijn gelijk. Alle zijden even lang is geen eis.'});
    case 'v05':
      g=schema(vorm(r.kies(['gelijkbenig trapezium','rechthoekig trapezium']),r).punten);
      return keuze(defaults(g,'Dit trapezium heeft precies één paar evenwijdige zijden. Hoeveel zijden vormen samen dat paar?',{soort:'parallel-zijden'}),['1 zijde','2 zijden','3 zijden','4 zijden'],1);
    case 'v06':
      g=schema([[0,0],[b,0],[0,h]],{recht:0,beschrijving:'Driehoek ABC met een klein vierkantje bij hoek A.'});
      return keuze(defaults(g,'Wat betekent het kleine vierkantje bij hoek A?',{soort:'rechte-hoek',hoek:0}),['De hoek is 45°','De hoek is 90°','De hoek is 180°','De twee zijden zijn even lang'],1);
    case 'h01':{
      const bb=r.int(3,7)*10,c=180-a-bb;g=schema(tri(a,bb,b),{beschrijving:`Driehoek ABC. Hoek A is ${a}°, hoek B is ${bb}°.`});
      d=getal(defaults(g,`In driehoek ABC is ∠A = ${a}° en ∠B = ${bb}°. Bereken ∠C.`,{soort:'hoek',hoek:2}),c,'°');d.uitleg=`De hoekensom is 180°: 180 − ${a} − ${bb} = ${c}°.`;return d;}
    case 'h02':{
      const top=r.int(3,12)*10,c=(180-top)/2;g=schema(tri(c,c,b),{beschrijving:`Gelijkbenige driehoek ABC, AC = BC. Tophoek C is ${top}°.`});
      d=getal(defaults(g,`AC = BC en ∠C = ${top}°. Bereken basishoek A.`,{soort:'hoek',hoek:0}),c,'°');d.uitleg=`De twee basishoeken zijn gelijk: (180 − ${top}) : 2 = ${c}°.`;return d;}
    case 'h03':{
      const aa=r.kies([45,60,70,75]),hh=Math.tan(aa*Math.PI/180)*2;g=schema([[0,0],[b+2,0],[b,hh],[2,hh]]);
      d=getal(defaults(g,`In vierhoek ABCD is ∠A = ${aa}°, ∠B = ${aa}° en ∠C = ${180-aa}°. Bereken ∠D.`,{soort:'hoek',hoek:3}),180-aa,'°');d.uitleg=`Vier hoeken samen zijn 360°: ∠D = ${180-aa}°.`;return d;}
    case 'h04':
      g=schema([[0,0],[b,0],[b+h*Math.cos(a*Math.PI/180),h*Math.sin(a*Math.PI/180)],[h*Math.cos(a*Math.PI/180),h*Math.sin(a*Math.PI/180)]]);
      d=getal(defaults(g,`ABCD is een parallellogram en ∠A = ${a}°. Bereken de aangrenzende hoek B.`,{soort:'hoek',hoek:1}),180-a,'°');d.uitleg=`Aangrenzende hoeken zijn samen 180°: ∠B = ${180-a}°.`;return d;
    case 'h05':
      g=schema(tri(a,50,b),{lijnen:[[[0,0],[-b*.4,0]]]});d=getal(defaults(g,`∠BAC = ${a}°. Zijde BA is gestippeld verlengd voorbij A. Hoe groot is de buitenhoek tussen dat verlengde en AC?`,{soort:'buitenhoek',hoek:0}),180-a,'°');d.uitleg=`Een gestrekte hoek is 180°: 180 − ${a} = ${180-a}°.`;return d;
    case 'h06':
      g=schema(vorm('parallellogram',r).punten);return keuze(defaults(g,'ABCD is een parallellogram. Welke uitspraak geldt altijd voor de evenwijdige lijnen door AB en DC?',{soort:'evenwijdig'}),['Ze snijden elkaar onder 90°.','Ze snijden elkaar als je ze ver genoeg verlengt.','Ze snijden elkaar nooit.','Ze zijn altijd even lang.'],2);
    case 'h07':{
      const naam=r.kies(['vierkant','rechthoek','vlieger','gelijkbenig trapezium','gelijkzijdige driehoek']),s=vorm(naam,r),aantal={'vierkant':4,'rechthoek':2,'vlieger':1,'gelijkbenig trapezium':1,'gelijkzijdige driehoek':3}[naam];
      g=schema(draai(s.punten,r.int(0,23)*Math.PI/12),{beschrijving:`De figuur heeft ${s.tekst}.`});
      return keuze(defaults(g,`De figuur heeft ${s.tekst}. Hoeveel symmetrieassen heeft deze figuur?`,{soort:'symmetrie'}),['0','1','2','3','4'],aantal);}
    case 'h08':
      g=schema(vorm('parallellogram',r).punten);d=defaults(g,'Noor zegt: “Elk parallellogram heeft een symmetrieas, want de overstaande zijden zijn evenwijdig.” Leg met deze figuur uit waarom dat niet klopt.',{soort:'symmetrie-uitleg'});
      return Object.assign(d,{model:'Evenwijdige zijden garanderen geen lijnsymmetrie. Dit schuine parallellogram heeft geen spiegelas: bij vouwen vallen de twee helften niet samen.',punten:[['Evenwijdigheid garandeert geen lijnsymmetrie.',1],['Dit parallellogram heeft geen spiegelas; de helften vallen bij spiegelen niet samen.',1]],p:2,uitleg:'Een rechthoek of ruit is een bijzonder parallellogram. Daaruit volgt niet dat ieder parallellogram een spiegelas heeft.'});
    case 'o01':
      g=labels(schema(rect(b,h)),[[0,`${b} cm`],[1,`${h} cm`]]);return bereken(defaults(g,`De rechthoek is ${b} cm lang en ${h} cm breed. Bereken de omtrek.`,{soort:'omtrek'}),2*b+2*h,'cm',['O','=','2','×','l','+','2','×','b'],{l:b,b:h},'O');
    case 'o02':{
      const k=r.int(1,5),[a,b,c]=r.kies([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]).map(x=>x*k);
      g=labels(schema([[0,0],[a,0],[0,b]],{recht:0}),[[0,`${a} cm`],[1,`${c} cm`],[2,`${b} cm`]]);
      return bereken(defaults(g,`De zijden van driehoek ABC zijn ${a}, ${c} en ${b} cm. Bereken de omtrek.`,{soort:'omtrek'}),a+b+c,'cm',['O','=','a','+','b','+','c'],{a,b:c,c:b},'O');}
    case 'o03':
      g=labels(schema(rect(b,h)),[[0,`${b} cm`],[1,`${h} cm`]]);return bereken(defaults(g,`Een rechthoek is ${b} cm lang en ${h} cm breed. Bereken de oppervlakte.`,{soort:'oppervlakte'}),b*h,'cm²',['A','=','l','×','b'],{l:b,b:h},'A');
    case 'o04':
      g=labels(schema([[0,0],[b,0],[u,h]],{hoogte:[[u,0],[u,h]]}),[[0,`${b} cm`]]);
      return bereken(defaults(g,`Driehoek ABC heeft basis AB = ${b} cm en loodrechte hoogte ${h} cm. Bereken de oppervlakte.`,{soort:'oppervlakte'}),b*h/2,'cm²',['A','=','b','×','h',':','2'],{b,h},'A',1);
    case 'o05':
      g=labels(schema([[0,0],[b,0],[b+u,h],[u,h]],{hoogte:[[u,0],[u,h]]}),[[0,`${b} cm`]]);
      return bereken(defaults(g,`Het parallellogram heeft basis ${b} cm en loodrechte hoogte ${h} cm. Bereken de oppervlakte.`,{soort:'oppervlakte'}),b*h,'cm²',['A','=','b','×','h'],{b,h},'A');
    case 'o06':
      g=labels(schema([[0,0],[b,0],[b-1,h],[u,h]],{hoogte:[[u,0],[u,h]]}),[[0,`${b} cm`],[2,`${b-1-u} cm`]]);
      d=getal(defaults(g,`De evenwijdige zijden van het trapezium zijn ${b} en ${b-1-u} cm. De loodrechte hoogte is ${h} cm. Bereken de oppervlakte.`,{soort:'oppervlakte'}),(2*b-1-u)*h/2,'cm²',2,1);d.uitleg=`Gemiddelde van de evenwijdige zijden × hoogte: (${b} + ${b-1-u}) : 2 × ${h} = ${n(d.a)} cm².`;return d;
    case 'o07':{
      const u=r.int(2,8),h=r.int(3,12);
      g=schema([[0,0],[u,h/3],[0,h],[-u,h/3]],{lijnen:[[[0,0],[0,h]],[[-u,h/3],[u,h/3]]]});
      d=getal(defaults(g,`Een vlieger heeft loodrechte diagonalen van ${2*u} cm en ${h} cm. Bereken de oppervlakte.`,{soort:'oppervlakte'}),u*h,'cm²',2);d.uitleg=`A = d₁ × d₂ : 2 = ${2*u} × ${h} : 2 = ${d.a} cm².`;return d;}
    case 'o08':{
      const radius=r.int(4,24)/2;g=schema(rect(radius*2,radius*2),{cirkel:{r:radius}});
      d=bereken({q:`Een cirkel heeft straal ${n(radius)} cm. Bereken de oppervlakte. Gebruik π ≈ 3,14 en rond af op twee decimalen.`,geometrie:g,controle:{soort:'cirkel'},hint:'Oppervlakte = π × straal × straal.',fig:'svg:'+`<svg class="qfig meetfig" viewBox="0 0 440 310" role="img" aria-label="Cirkel met straal ${n(radius)} centimeter." xmlns="http://www.w3.org/2000/svg"><circle cx="220" cy="155" r="105" fill="var(--vak-soft)" stroke="var(--vak)" stroke-width="2.5"/><path d="M220 155H325" stroke="var(--ol-ink)"/><text x="250" y="140">${n(radius)} cm</text></svg>`},Math.round(3.14*radius*radius*100)/100,'cm²',['A','=','π','×','r','×','r'],{'π':3.14,r:radius},'A',2);return d;}
    case 's01':case 's02':case 'm04':
      g=schema(lvorm(b,h+v,u,v));
      if(id==='m04'){
        g=labels(g,[[0,`${b} cm`],[2,`${u} cm`],[4,'? cm']]);d=getal(defaults(g,`De L-vorm komt uit een rechthoek van ${b} cm breed en ${h+v} cm hoog. Rechtsboven ontbreekt een rechthoek van ${u} cm breed en ${v} cm hoog. Hoe lang is de bovenste horizontale zijde EF?`,{soort:'zijde',zijde:4}),b-u,'cm',2);d.uitleg=`De breedten samen zijn ${b} cm: EF = ${b} − ${u} = ${b-u} cm.`;return d;
      }
      d=getal(defaults(g,`Uit een rechthoek van ${b} cm breed en ${h+v} cm hoog is rechtsboven een rechthoek van ${u} cm breed en ${v} cm hoog weggehaald. Bereken de ${id==='s01'?'oppervlakte':'omtrek'} van de L-vorm.`,{soort:id==='s01'?'oppervlakte':'omtrek'}),id==='s01'?b*(h+v)-u*v:2*(b+h+v),id==='s01'?'cm²':'cm',2);
      d.uitleg=id==='s01'?`Buitenrechthoek − uitsparing: ${b} × ${h+v} − ${u} × ${v} = ${d.a} cm².`:`Volg de zes zijden van de buitenrand. Samen: 2 × (${b} + ${h+v}) = ${d.a} cm. De randen van de uitsparing vervangen even lange buitenstukken.`;return d;
    case 's03':
      g=schema([[0,0],[b,0],[b,h],[b/2,h+v],[0,h]]);
      d=getal(defaults(g,`Een gevel bestaat uit een rechthoek van ${b} m breed en ${h} m hoog met daarop een driehoek. Het driehoekige dakdeel is ${v} m hoog. Bereken de totale oppervlakte.`,{soort:'oppervlakte'}),b*h+b*v/2,'m²',2,1);d.uitleg=`Rechthoek + driehoek: ${b} × ${h} + ${b} × ${v} : 2 = ${n(d.a)} m².`;return d;
    case 's04':
      g=schema(rect(b+2,h+2),{binnen:[[1,1],[b+1,1],[b+1,h+1],[1,h+1]]});
      d=getal(defaults(g,`Een rechthoekige lijst is buitenwerks ${b+2} bij ${h+2} cm. De opening is ${b} bij ${h} cm. Bereken de oppervlakte van alleen de lijst.`,{soort:'oppervlakte'}),(b+2)*(h+2)-b*h,'cm²',2);d.uitleg=`Buitenoppervlakte − opening = ${(b+2)*(h+2)} − ${b*h} = ${d.a} cm².`;return d;
    case 's05':
      g=schema(lvorm(b,h+v,u,v));x=2*(b+h+v);d=defaults(g,`Uit een rechthoek van ${b} bij ${h+v} cm is rechtsboven een rechthoek van ${u} bij ${v} cm weggehaald. Milan zegt: “De oppervlakte is kleiner, dus de omtrek ook.” Leg uit waarom de omtrek hier gelijk blijft en bereken die omtrek.`,{soort:'omtrek-uitleg'});
      return Object.assign(d,{model:`De twee weggehaalde buitenstukken zijn even lang als de twee nieuwe randen van de uitsparing. De oppervlakte daalt, maar de omtrek blijft 2 × (${b} + ${h+v}) = ${x} cm.`,punten:[['De nieuwe randen vervangen samen even lange buitenstukken; kleinere oppervlakte betekent hier geen kleinere omtrek.',1],[`De omtrek is ${x} cm.`,1]],p:2});
    case 'm01':
      g=labels(schema(rect(b,h)),[[0,'? cm'],[1,`${h} cm`]]);d=getal(defaults(g,`Een rechthoek heeft omtrek ${2*(b+h)} cm en breedte ${h} cm. Bereken de lengte AB.`,{soort:'zijde',zijde:0}),b,'cm',2);d.uitleg=`Lengte = omtrek : 2 − breedte = ${2*(b+h)} : 2 − ${h} = ${b} cm.`;return d;
    case 'm02':
      g=labels(schema([[0,0],[b,0],[b+u,h],[u,h]],{hoogte:[[u,0],[u,h]]}),[[0,`${b} cm`]]);d=getal(defaults(g,`Het parallellogram heeft oppervlakte ${b*h} cm² en basis ${b} cm. Bereken de loodrechte hoogte.`,{soort:'hoogte'}),h,'cm',2);d.uitleg=`Hoogte = oppervlakte : basis = ${b*h} : ${b} = ${h} cm.`;return d;
    case 'm03':
      g=labels(schema([[0,0],[b,0],[u,h]],{hoogte:[[u,0],[u,h]]}),[[0,'? cm']]);d=getal(defaults(g,`Een driehoek heeft oppervlakte ${n(b*h/2)} cm² en loodrechte hoogte ${h} cm. Bereken basis AB.`,{soort:'zijde',zijde:0}),b,'cm',2);d.uitleg=`Basis = 2 × oppervlakte : hoogte = ${b*h} : ${h} = ${b} cm.`;return d;
    case 'm05':
      g=schema(rect(b,h));d=getal(defaults(g,`Een rechthoekig schoolplein heeft oppervlakte ${b*h} m². De breedte is ${h} m. Langs één lange zijde komt een hek. Hoeveel meter hek is nodig?`,{soort:'zijde',zijde:0}),b,'m',2);d.uitleg=`Lengte = ${b*h} : ${h} = ${b} m. Er komt alleen langs één lange zijde een hek.`;return d;
    case 'k01':{
      const schaal=r.kies([50,100,200,500]),tekening=r.int(2,12);g=labels(schema(rect(tekening,h)),[[0,`${tekening} cm`]]);
      d=getal(defaults(g,`Op een plattegrond met schaal 1 : ${schaal} is AB ${tekening} cm. Hoe lang is AB in werkelijkheid? Geef je antwoord in meter.`,{soort:'schaallengte',schaal}),tekening*schaal/100,'m',2,2);d.uitleg=`Werkelijk: ${tekening} × ${schaal} = ${tekening*schaal} cm = ${n(d.a)} m.`;return d;}
    case 'k02':{
      const k=r.kies([.5,1.5,2,2.5,3]);g=labels(schema(rect(b,h)),[[0,`${b} cm`]]);d=getal(defaults(g,`Zijde AB is eerst ${b} cm en na vergroten of verkleinen ${n(b*k)} cm. Wat is de vermenigvuldigingsfactor van oud naar nieuw?`,{soort:'factor',nieuw:b*k}),k,'',2,2);d.uitleg=`Factor = nieuw : oud = ${n(b*k)} : ${b} = ${n(k)}.`;return d;}
    case 'k03':{
      const k=r.int(2,5);g=schema(rect(b,h));return keuze(defaults(g,`Alle lengtes van deze rechthoek worden ${k} keer zo groot. Wat gebeurt er met de omtrek en de oppervlakte?`,{soort:'schaalverband',k}),[`Omtrek × ${k}; oppervlakte × ${k}`,`Omtrek × ${k}; oppervlakte × ${k*k}`,`Omtrek × ${k*k}; oppervlakte × ${k}`,`Omtrek en oppervlakte blijven gelijk.`],1);}
    case 'k04':{
      const k=r.kies([2,3,4,5]);g=schema(rect(b,h));d=getal(defaults(g,`Bij gelijkvormig vergroten wordt de oppervlakte van deze rechthoek ${k*k} keer zo groot. Hoeveel keer zo groot wordt elke lengte?`,{soort:'lengtefactor',oppervlaktefactor:k*k}),k,'',2);d.uitleg=`De lengtefactor is ${k}, want ${k} × ${k} = ${k*k}.`;return d;}
    default:throw Error('Onbekende template '+id);
  }
};
window.ToetslabMeetkunde=M;
})();
