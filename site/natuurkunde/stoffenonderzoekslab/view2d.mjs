import {materials,substances,mixtures,measurements,immersion,fmt} from './engine.mjs';
const text=(x,y,s,size=18)=>`<text x="${x}" y="${y}" font-size="${size}" fill="#16233b">${s}</text>`;
const rect=(x,y,w,h,c,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="#55647e" stroke-width="2"/>`;
const line=(x,y,x2,y2,c='#55647e')=>`<path d="M${x} ${y}H${x2}V${y2}" fill="none" stroke="${c}" stroke-width="2"/>`;
export function cylinderSVG(level,max=100,eye=0,object=''){
 const y=v=>300-v/max*240;let ticks='';const step=max===100?2:max===200?5:10;
 for(let v=0;v<=max;v+=step){const major=v%(step*5)===0;ticks+=line(258,y(v),major?288:274,y(v))+ (major?text(296,y(v)+6,v,16):'');}
 return `<path d="M178 48V300Q218 310 258 300V48" fill="#fff" stroke="#55647e" stroke-width="3"/>
 <path d="M180 ${y(level)-3}Q218 ${y(level)+3} 256 ${y(level)-3}V300Q218 308 180 300Z" fill="#b6dcec" fill-opacity=".8"/>
 ${object}${ticks}<path d="M180 ${y(level)}H288" stroke="#23658c" stroke-width="2"/>
 ${text(180,32,`Maatcilinder · ${max} mL`,17)}${rect(157,315,122,12,'#e2e9f1')}
 ${eye?`<circle cx="104" cy="${y(level)+eye*45}" r="10" fill="#fff" stroke="#16233b" stroke-width="2"/><path d="M115 ${y(level)+eye*45}L218 ${y(level)+3}L288 ${y(level)-eye*30}" stroke="#b3261e" stroke-dasharray="5 4" fill="none"/>${text(35,360,'Kijkfout: ga op ooghoogte staan.',17)}`:text(35,360,'Lees op ooghoogte bij de blauwe lijn.',17)}`;
}
export function svg(s){const m=measurements(s),mat=materials[s.material],p=s.t;let art='',title='Onderzoekstafel';
 if(s.mode==='cylinder'||s.mode==='immersion'){
  let obj='';if(s.mode==='immersion'){const z=immersion(s),sy=300-z.center*24;obj=s.object==='metalen voorwerp'?rect(218-z.rx*24,sy-z.ry*24,z.rx*48,z.ry*48,'#7b8997'): `<ellipse cx="218" cy="${sy}" rx="${z.rx*24}" ry="${z.ry*24}" fill="${s.object==='steen'?'#9c958c':'#d4b7df'}" stroke="#55647e" stroke-width="2"/>`;}
  art=cylinderSVG(s.mode==='immersion'?m.end:s.level,s.mode==='immersion'?100:s.max,s.eye,obj);title=s.mode==='immersion'?'Onderdompelen: een voorwerp verplaatst water':'Vloeistofvolume aflezen';
 }else if(s.mode==='scale'){
  title='Massa meten';art=rect(110,250,290,78,'#dce4ef')+rect(146,273,216,40,'#fff')+text(170,302,`${fmt(m.scale)} g`,28)+rect(100,238,310,12,'#b4bfcd');
  if(s.load==='vast voorwerp')art+=rect(202,169,95,69,mat.color);else art+=`<path d="M188 126V235H310V126" fill="#fff" stroke="#55647e" stroke-width="3"/>`+(s.load==='glas met vloeistof'?rect(190,233-s.liquid*.7,118,s.liquid*.7,'#b6dcec',0):'');
  art+=text(30,365,'Massa inhoud = samen − leeg.',20);
 }else if(s.mode==='tank'){
  title='Dichtheid in de watertank';const side=68*Math.cbrt(s.volume/20),target=m.behaviour==='Drijft'?210-side*(1-m.fraction):m.behaviour==='Zweeft'?285-side/2:372-side;
  const y=110+(target-110)*p;art=rect(64,155,390,217,'#fff')+rect(66,210,386,160,'#d0e9f3',0)+rect(264-side/2,y,side,side,mat.color)+`<path d="M66 210H452" stroke="#23658c" stroke-width="3"/>`;
  art+=text(75,190,`Vloeistof: ${fmt(s.fluid)} g/cm³`,18)+text(35,405,`${s.material}: ${fmt(mat.rho)} g/cm³`,20);
 }else if(s.mode==='box'||s.mode==='compare'||s.mode==='density'||s.mode==='heat'){
  title=s.mode==='heat'?'Dezelfde massa, een groter volume':'Blokjes meten en vergelijken';
  const block=(x,y,w,h,d,c)=>`<path d="M${x} ${y}l${d} ${-d}h${w}v${h}l${-d} ${d}Z" fill="${c}" stroke="#55647e" stroke-width="2"/><path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="${c}" stroke="#55647e" stroke-width="2"/><path d="M${x} ${y}h${w}l${d} ${-d}M${x+w} ${y}v${h}" fill="none" stroke="#55647e" stroke-width="2"/>`;
  if(s.mode==='compare'){art=block(70,150,100,100,24,mat.color)+block(320,150,100,100,24,materials[s.compare].color)+text(65,300,s.material)+text(320,300,s.compare)+text(65,330,`${fmt(m.mass)} g`)+text(320,330,`${fmt(materials[s.compare].rho*s.volume)} g`)+text(35,380,`Beide blokjes: ${s.volume} cm³`,22);}
  else if(s.mode==='box'){const w=s.l*24,h=s.h*24,d=s.b*13;art=block(90,140,w,h,d,mat.color)+text(90,150+h+30,`Lengte ${s.l} cm`)+text(90+w+12,150+h/2,`${s.h} cm`)+text(95,110,`Breedte ${s.b} cm`);if(s.cubes){for(let i=1;i<s.l;i++)art+=line(90+i*24,140,90+i*24,140+h*(s.experiment?p:1));for(let j=1;j<s.h;j++)if(!s.experiment||j/s.h<=p)art+=line(90,140+j*24,90+w,140+j*24);}art+=text(35,380,s.hideCalculation?'Bereken zelf het volume in cm³.':`${s.l} × ${s.b} × ${s.h} = ${m.volume} cm³`,24);}
  else{const scale=s.mode==='heat'?m.thermal.visualScale:1;art=block(140,135,150*scale,130*scale,30*scale,mat.color)+text(35,365,s.mode==='heat'?`${s.temp} °C · ${fmt(m.thermal.mass)} g · ${fmt(m.thermal.volume,3)} cm³`:`${fmt(m.mass)} g · ${s.volume} cm³`,20)+text(35,400,s.mode==='heat'?'Uitzetting in het beeld 25× vergroot.':`Dichtheid = massa / volume`,18);}
 }else if(['mix','filter','solvent'].includes(s.mode)){
  title=s.mode==='filter'?'Filtreren: residu en filtraat':s.mode==='solvent'?'Geurstof verdelen in alcohol':'Mengen en bezinken';
  const mix=mixtures[s.mix],filter=s.mode==='filter',liquid=s.mode==='solvent'?'#e4d8ef':s.mix==='thee'&&s.extracted?'#be8d57':'#b6dcec';
  const bx=filter?40:155,by=filter?100:150,bw=filter?130:190,bh=150;
  const remain=filter&&s.experiment?1-p:s.mode==='solvent'&&s.stage===2?1-.85*p:1;
  art=`<path d="M${bx} ${by-20}V${by+bh}H${bx+bw}V${by-20}" fill="#fff" stroke="#55647e" stroke-width="3"/>`+rect(bx+2,by+bh-2-(bh-37)*remain,bw-4,(bh-37)*remain,liquid,0);
  const mixed=s.stage>0||s.extracted;
  if(s.particle)for(let i=0;i<24;i++)art+=`<circle cx="${bx+10+i*29%(bw-20)}" cy="${by+bh-10-(i*37%95)*remain}" r="3" fill="#23658c" opacity="${remain}"/>`;
  if(mixed)for(let i=0;i<30;i++){const x=bx+12+(i*47%(bw-24)),start=by+46+(i*31%90),settled=by+bh-7-(i%3)*5;let y=(!mix.soluble&&s.mode==='mix')?start+(settled-start)*p:mix.soluble&&s.stage===1&&s.mode==='mix'?settled+(start-settled)*p:start;if(s.mode==='solvent'&&s.stage===2)y=by+bh-8-(by+bh-8-start)*remain;art+=`<circle cx="${x}" cy="${y}" r="${s.particle?5:mix.soluble?1.3:3.5}" fill="${s.mode==='solvent'?'#6d28d9':mix.soluble?'#6d28d9':'#8d7859'}" opacity="${filter&&s.experiment?1-p:mix.soluble&&!s.particle?.18:1}"/>`;}
  if(filter){art+=`<path d="M240 110H420L340 205Z" fill="${s.filter?'#eee6fb':'none'}" stroke="#55647e" stroke-width="3"/>`+rect(332,205,16,25,'#e3eaf0')+`<path d="M270 240V355H412V240" fill="#fff" stroke="#55647e" stroke-width="3"/>`;
   if(s.poured&&p>0){art+=rect(272,352-90*p,138,90*p,liquid,0)+`<path d="M340 225V${225+100*p}" stroke="${liquid}" stroke-width="7"/>`;for(let i=0;i<15;i++)art+=`<circle cx="${265+i*10}" cy="${122+i%3*8}" r="3" fill="${mix.soluble&&s.mix!=='thee'?'none':'#8d7859'}"/>`;}
   if(s.particle&&s.experiment&&mix.soluble)for(let i=0;i<14;i++)art+=`<circle cx="${282+i*31%118}" cy="${350-(i*17%75)*p}" r="4" fill="#6d28d9" opacity="${p}"/>`;
   if(s.particle)art+=text(35,425,mix.soluble?'Opgeloste stof gaat door de poriën.':'Vaste korrels zijn te groot voor de poriën.',17);
   art+=text(246,92,'filter / residu')+text(274,390,'filtraat');
  }else art+=text(35,365,s.particle?'Vereenvoudigd deeltjesmodel: geen echte molecuulbouw.':s.stage===0?'Voeg de stof toe en roer.':mix.soluble?'Helder: de stof is nog aanwezig.':'Troebel: vaste deeltjes in water.',17);
 }else if(s.mode==='properties'){
  const a=substances[s.sample];title='Een onbekend stofmonster';art=rect(175,126,170,180,s.dissolved?'#b6dcec':a.tint,15)+rect(190,96,140,32,'#a8b5c8')+(s.dissolved?'':rect(208,177,103,65,'#fff')+text(240,220,'?',32))+text(35,365,'Gebruik veilige waarnemingen. Nooit proeven.',18);if(s.dissolved)for(let i=0;i<20;i++)art+=`<circle cx="${190+i*41%140}" cy="${285-(i*23%130)*p}" r="3" fill="#6d28d9"/>`;
 }else if(s.mode==='safety'){
  title='Herken het gevaar';art=rect(175,126,170,180,'#eee6fb',15)+rect(190,96,140,32,'#a8b5c8')+text(240,210,'!',55)+text(35,365,'Etiket lezen → risico herkennen → veilig handelen.',17);
 }else {title='Eenheden vergelijken';art=rect(90,130,120,120,'#b6dcec')+text(118,200,'1 dm³',24)+text(253,200,'= 1 L',28)+text(90,300,'1 cm³ = 1 mL',28)+text(90,355,'1 kg = 1000 g',28);}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 440" role="img" aria-label="${title}"><title>${title}</title><rect width="520" height="440" fill="#f7f9fd"/>${art}</svg>`;
}
