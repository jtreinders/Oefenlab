// Oefenen › Examenvragen: vier vragen uit het centraal examen, in stappen, met een passend beeld.
import {EXAMENVRAGEN,ANTWOORDEN,controleerStap,fractieZuur} from './examenvragen.mjs';
import {maakBuffervenster,hLabel} from './deeltjesbox.mjs';

const $=id=>document.getElementById(id);
const blok=$('examenvragen-blok');
const nl=(v,d)=>v.toFixed(d).replace('.',',');
const OPSLAG='buffers_examenvragen';
const lees=()=>{try{return JSON.parse(localStorage.getItem(OPSLAG)||'{}')||{};}catch(e){return{};}};
const bewaar=d=>{try{localStorage.setItem(OPSLAG,JSON.stringify(d));}catch(e){}};
const maak=(tag,attrs={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else e.setAttribute(k,v);}e.append(...kids);return e;};
const ns='http://www.w3.org/2000/svg';
const svgEl=(p,tag,a,txt)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;p.append(e);return e;};

let huidig=0,stap=0,venster=null,beeldVak=null;

function kiesVraag(i){huidig=i;stap=0;teken();}

function teken(){
  if(!blok)return;
  const v=EXAMENVRAGEN[huidig],klaar=lees();
  venster?.stop();venster=null;
  const keuze=maak('div',{class:'vseg',role:'group','aria-label':'Kies een examenvraag'},
    ...EXAMENVRAGEN.map((x,i)=>{const b=maak('button',{type:'button','aria-pressed':String(i===huidig),text:(klaar[x.id]?'✓ ':'')+x.titel});b.onclick=()=>kiesVraag(i);return b;}));
  const links=maak('div',{class:'left'});
  const rechts=maak('aside',{class:'viewer-card pad','aria-label':'Beeld bij de vraag'});
  links.append(maak('section',{class:'card'},
    maak('h2',{text:v.titel}),
    maak('p',{class:'small'},maak('a',{href:v.url,target:'_blank',rel:'noopener',text:v.bron})),
    maak('p',{text:v.context}),
    maak('p',{},maak('strong',{text:v.vraag})),
    maak('div',{id:'ev-stappen',style:'display:grid;gap:12px'})
  ));
  blok.replaceChildren(
    maak('section',{class:'card'},maak('h2',{text:'Examenvragen'}),
      maak('p',{text:'Vier echte vragen uit het centraal examen vwo, opgedeeld in stappen. Kies een vraag. Het originele examen open je via de link.'}),keuze),
    maak('div',{class:'layout examlayout'},links,rechts));
  beeldVak=rechts;
  tekenStappen();
  tekenBeeld(v,rechts);
}

function tekenStappen(){
  const v=EXAMENVRAGEN[huidig],doos=$('ev-stappen');doos.replaceChildren();
  v.stappen.forEach((s,i)=>{
    if(i>stap)return;
    const af=i<stap;
    const kaart=maak('div',{class:'buffer-stap'});
    kaart.append(maak('strong',{text:`Stap ${i+1} van ${v.stappen.length}`}),maak('p',{text:s.vraag,style:'margin:.2em 0 .5em'}));
    const fb=maak('p',{class:'fb','aria-live':'polite'});
    if(af){fb.className='fb good';fb.textContent='✓ '+s.uitleg;kaart.append(fb);doos.append(kaart);return;}
    if(s.soort==='keuze'){
      const opties=maak('div',{class:'actions',role:'group','aria-label':'Antwoordmogelijkheden'});
      s.opties.forEach((o,j)=>{const b=maak('button',{type:'button',text:o});b.onclick=()=>verwerk(s,j,fb);opties.append(b);});
      kaart.append(opties);
    }else{
      const id='ev-in-'+i;
      const inp=maak('input',{id,type:'text',inputmode:'decimal',placeholder:'Je antwoord',style:'max-width:220px'});
      const knop=maak('button',{type:'button',class:'primary',text:'Controleer'});
      knop.onclick=()=>verwerk(s,inp.value,fb);inp.onkeydown=e=>{if(e.key==='Enter')knop.click();};
      kaart.append(maak('label',{class:'lbl',for:id,text:`Je antwoord${s.eenheid?' ('+s.eenheid+')':''}`}),maak('div',{class:'actions'},inp,knop,hintKnop(s,fb)));
    }
    if(s.soort==='keuze')kaart.append(maak('div',{class:'actions'},hintKnop(s,fb)));
    kaart.append(fb);doos.append(kaart);
    setTimeout(()=>kaart.querySelector('input')?.focus({preventScroll:true}),0);
  });
  if(stap>=v.stappen.length){
    const k=lees();k[v.id]=true;bewaar(k);
    const verder=maak('button',{type:'button',class:'primary',text:huidig<EXAMENVRAGEN.length-1?'Volgende examenvraag':'Opnieuw beginnen'});
    verder.onclick=()=>kiesVraag((huidig+1)%EXAMENVRAGEN.length);
    doos.append(maak('p',{class:'fb good'},maak('strong',{text:'✓ Vraag af. '}),'Vergelijk je aanpak met het correctievoorschrift van het examen.'),maak('div',{class:'actions'},verder));
  }
}

function hintKnop(s,fb){const b=maak('button',{type:'button',text:'Hint'});b.onclick=()=>{fb.className='fb warn';fb.textContent='! Hint: '+s.hint;};return b;}

function verwerk(s,invoer,fb){
  const r=controleerStap(s,invoer);
  if(r.ok){stap++;tekenStappen();window.dispatchEvent(new Event('examenvraag-stap'));
    const v=EXAMENVRAGEN[huidig];if(v.visual==='twee-waters'&&stap===2){beeldVak.replaceChildren();beeldTweeWaters(beeldVak);}}
  else{fb.className='fb warn';fb.replaceChildren(maak('strong',{text:'✗ '}),r.melding);}
}

/* ---------- beelden ---------- */
function tekenBeeld(v,rechts){
  if(v.visual==='deeltjes')beeldDeeltjes(rechts);
  else if(v.visual==='verdeling')beeldVerdeling(v,rechts);
  else beeldTweeWaters(rechts);
}

// IJzerstapeling: HCl zet een deel van het HCO₃⁻ om in H₂CO₃.
function beeldDeeltjes(rechts){
  const a=ANTWOORDEN.ijzer,N=30,unit=a.hco3/N,nH=Math.round(a.hcl/unit);
  const canvas=maak('canvas',{class:'pbox',role:'img','aria-label':'Deeltjes: HCO₃⁻ reageert met H⁺ uit zoutzuur tot H₂CO₃'});
  const telling=maak('p',{class:'small','aria-live':'polite'});
  const legenda=maak('div',{class:'plegend'});
  const toe=maak('button',{type:'button',class:'btn',text:'+ zoutzuur toevoegen'});
  const opn=maak('button',{type:'button',class:'btn sec',text:'Opnieuw'});
  const pz=maak('button',{type:'button',class:'btn sec',text:'Pauzeren','aria-pressed':'false'});
  rechts.append(maak('span',{class:'zlabel',text:'Zo ontstaat de buffer'}),canvas,legenda,telling,maak('div',{class:'row'},toe,opn,pz),
    maak('p',{class:'small',text:`Schematisch: 1 deeltje ≈ ${nl(unit*1000,0)} mmol per liter. Na⁺ en water zijn achtergrond; Na⁺ is niet getekend.`}));
  venster=maakBuffervenster(canvas);
  const items=[['z','HCO₃⁻'],['hz','H₂CO₃'],['h',hLabel()],['cl','Cl⁻'],['w','water']];
  legenda.replaceChildren(...items.map(([k,t])=>maak('span',{},maak('i',{class:'pk '+k}),t)));
  const begin=()=>{venster.sync({z:N,hz:0,h:0,oh:0,cl:0,na:0});toe.disabled=false;toe.className='btn';toe.textContent='+ zoutzuur toevoegen';telling.textContent=`${N} × HCO₃⁻ · 0 × H₂CO₃. Alleen de base is aanwezig: dit is nog geen buffer.`;};
  toe.onclick=()=>{venster.sync({z:N-nH,hz:nH,h:0,oh:0,cl:nH,na:0},'zuur');toe.disabled=true;toe.className='btn sec';toe.textContent='Zoutzuur is toegevoegd';
    telling.textContent=`${N-nH} × HCO₃⁻ · ${nH} × H₂CO₃ · ${nH} × Cl⁻. Nu zijn zuur én base aanwezig: een buffer.`;};
  opn.onclick=begin;
  pz.onclick=()=>{const aan=!venster.gepauzeerd();venster.pauzeer(aan);pz.setAttribute('aria-pressed',String(aan));pz.textContent=aan?'Verder':'Pauzeren';};
  begin();
}

// Glyfosaat en Voedsellijm: verdeling zuur/base bij een pH. Percentages pas na de rekenstap.
function beeldVerdeling(v,rechts){
  const d=v.verdeling,pKz=-Math.log10(d.kz);
  const svg=svgEl(document.createDocumentFragment(),'svg',{viewBox:'0 0 420 160',role:'img',class:'grafiek','aria-label':`Balk met de verdeling tussen ${d.zuur} en ${d.base}, en een pH-as met pKz`});
  const schuif=maak('input',{type:'range',min:'0',max:'14',step:'0.05',value:String(d.ph),id:'ev-ph'});
  const phTekst=maak('output',{for:'ev-ph'});
  const uitleg=maak('p',{class:'small','aria-live':'polite'});
  const terug=maak('button',{type:'button',class:'btn sec',text:`Terug naar pH ${nl(d.ph,2)}`});
  rechts.append(maak('span',{class:'zlabel',text:`Verdeling ${d.zuur} en ${d.base}`}),svg,
    maak('div',{class:'veld'},maak('label',{class:'lbl',for:'ev-ph'},'pH: ',phTekst),schuif),maak('div',{class:'row'},terug),uitleg);
  const stapRekenen=v.stappen.findIndex(s=>s.eenheid==='%');
  const zichtbaar=()=>EXAMENVRAGEN[huidig]===v&&stap>stapRekenen;
  function draw(){
    const ph=Number(schuif.value),fz=fractieZuur(d.kz,ph),open=zichtbaar()||Math.abs(ph-d.ph)>0.02;
    phTekst.textContent=nl(ph,2);svg.replaceChildren();
    const L=20,W=380,y=24,H=46,min=2;
    const wz=Math.max(fz>0?min:0,W*fz),wb=W-wz;
    svgEl(svg,'rect',{x:L,y,width:wz,height:H,fill:'#9fd3ec',stroke:'#17708f'});
    svgEl(svg,'rect',{x:L+wz,y,width:Math.max(0,wb),height:H,fill:'#e9d5ff',stroke:'#6d28d9'});
    svgEl(svg,'rect',{x:L,y,width:W,height:H,fill:'none',stroke:'#1d211c','stroke-width':2});
    svgEl(svg,'text',{x:L,y:16,'font-size':14,fill:'#16233b'},`${d.zuur} (zuur)`);
    svgEl(svg,'text',{x:L+W,y:16,'font-size':14,fill:'#16233b','text-anchor':'end'},`${d.base} (base)`);
    const pct=(x)=>{if(!open)return '?';const v=x*100,t=v>=99&&v<100?Number(v.toFixed(2)):Number(v.toPrecision(2));return String(t).replace('.',',')+'%';};
    if(fz>=0.12)svgEl(svg,'text',{x:L+8,y:y+29,'font-size':16,'font-weight':700,'fill':'#0b3b4f'},pct(fz));
    else svgEl(svg,'text',{x:L,y:y+H+18,'font-size':15,'font-weight':700,fill:'#0b3b4f'},'↑ '+pct(fz));
    if(1-fz>=0.12)svgEl(svg,'text',{x:L+W-8,y:y+29,'font-size':16,'font-weight':700,fill:'#3b0f7a','text-anchor':'end'},pct(1-fz));
    else svgEl(svg,'text',{x:L+W,y:y+H+18,'font-size':15,'font-weight':700,fill:'#3b0f7a','text-anchor':'end'},pct(1-fz)+' ↑');
    // pH-as met pKz
    const ax=p=>L+W*p/14,ay=128;
    svgEl(svg,'line',{x1:L,y1:ay,x2:L+W,y2:ay,stroke:'#5b6558'});
    for(let p=0;p<=14;p+=2){svgEl(svg,'line',{x1:ax(p),y1:ay-4,x2:ax(p),y2:ay+4,stroke:'#5b6558'});svgEl(svg,'text',{x:ax(p),y:ay+18,'font-size':13,'text-anchor':'middle',fill:'#16233b'},String(p));}
    svgEl(svg,'line',{x1:ax(pKz),y1:ay-12,x2:ax(pKz),y2:ay+4,stroke:'#6d28d9','stroke-width':2,'stroke-dasharray':'3 2'});
    svgEl(svg,'text',{x:Math.min(L+W-30,Math.max(L+30,ax(pKz))),y:ay-16,'font-size':13,'text-anchor':'middle',fill:'#6d28d9'},`pKz ${nl(pKz,2)}`);
    svgEl(svg,'circle',{cx:ax(ph),cy:ay,r:6,fill:'#c3303a',stroke:'#fff','stroke-width':2});
    const verschil=ph-pKz;
    const keer=10**Math.abs(verschil),k=String(Number(keer.toPrecision(2))).replace('.',',');
    uitleg.textContent=Math.abs(verschil)<0.05?'pH = pKz: precies de helft is zuur, de helft base.'
      :`pH ligt ${nl(Math.abs(verschil),2)} ${verschil>0?'boven':'onder'} pKz. Er is dan meer ${verschil>0?d.base:d.zuur}. Elke pH-eenheid verder is een factor 10.`+(open?` Hier: ${k} keer zoveel ${verschil>0?d.base:d.zuur} als ${verschil>0?d.zuur:d.base}.`:' Bij de pH uit de vraag reken je de getallen zelf uit. Schuif de pH om te verkennen.');
  }
  schuif.oninput=draw;terug.onclick=()=>{schuif.value=String(d.ph);draw();};
  window.addEventListener('examenvraag-stap',draw);
  draw();
}

// Gerolsteiner: evenveel H₂CO₃, maar 100× zoveel HCO₃⁻.
function beeldTweeWaters(rechts){
  const g=ANTWOORDEN.gerol;
  if(EXAMENVRAGEN[huidig].id==='gerol'&&stap<2){
    rechts.append(maak('span',{class:'zlabel',text:'Vergelijk de twee waters'}),maak('p',{class:'small',text:'Hier verschijnt een beeld van beide waters zodra je stap 1 en 2 hebt gedaan. Zo verklapt het beeld je antwoord niet.'}));
    return;
  }
  const svg=svgEl(document.createDocumentFragment(),'svg',{viewBox:'0 0 420 230',role:'img',class:'grafiek','aria-label':'Gerolsteiner bevat evenveel H₂CO₃ als SPA Intense, maar ongeveer 100 keer zoveel HCO₃⁻'});
  const kolom=(x,naam,nHCO3,ph)=>{
    svgEl(svg,'text',{x:x+85,y:18,'font-size':15,'font-weight':700,'text-anchor':'middle',fill:'#16233b'},naam);
    svgEl(svg,'text',{x:x,y:42,'font-size':16,fill:'#16233b'},'H₂CO₃');
    svgEl(svg,'rect',{x:x+60,y:30,width:16,height:16,rx:3,fill:'#2aa6d6',stroke:'#17708f'});
    svgEl(svg,'text',{x:x,y:68,'font-size':16,fill:'#16233b'},'HCO₃⁻');
    for(let i=0;i<nHCO3;i++)svgEl(svg,'rect',{x:x+60+(i%10)*11,y:58+Math.floor(i/10)*11,width:9,height:9,rx:2,fill:'#9fd3ec',stroke:'#17708f'});
    svgEl(svg,'text',{x:x+85,y:200,'font-size':16,'font-weight':700,'text-anchor':'middle',fill:'#6d28d9'},`pH ${nl(ph,2)}`);
  };
  kolom(10,'Gerolsteiner',100,g.phG);kolom(225,'SPA Intense',1,g.phS);
  svgEl(svg,'line',{x1:212,y1:10,x2:212,y2:210,stroke:'#d9e2d3'});
  rechts.append(maak('span',{class:'zlabel',text:'Vergelijk de twee waters'}),svg,
    maak('p',{class:'small',text:'Eén blokje H₂CO₃ in beide waters. Gerolsteiner heeft ongeveer 100 blokjes HCO₃⁻, SPA Intense maar één.'}));
}

if(blok){
  // de keuze van de vraag blijft bewaard tijdens het bezoek
  window.addEventListener('buffers-examenvragen-open',()=>teken());
  teken();
}
