/* bouwstenen */
const UNIT={
 zetmeel:(p,c)=>E('polygon',{points:'-7,0 -3.5,-6 3.5,-6 7,0 3.5,6 -3.5,6',fill:c||'#e8cf6f',stroke:'var(--o-line)','stroke-width':1},p),
 eiwit:(p,c)=>E('circle',{r:6,fill:c||'#e48a8a',stroke:'var(--o-line)','stroke-width':1},p),
 vet:(p,c)=>E('rect',{x:-6,y:-3,width:12,height:6,rx:2,fill:c||'#f2d64b',stroke:'var(--o-line)','stroke-width':1},p)};
const ECOL={zetmeel:'#4f8fd0',eiwit:'#8c5bc4',vet:'#d17a2c'};
const NOTCH={zetmeel:'L-14,10 L-3,0 L-14,-10',eiwit:'L-14,9 A9,9 0 0 0 -14,-9',vet:'L-14,8 L-3,8 L-3,-8 L-14,-8'};
function enzymeShape(p,kind,col,broken){
  const d=broken?'M-16,-22 C6,-38 36,-10 26,8 C34,30 0,36 -16,22 C-6,12 -20,4 -10,-2 C-20,-8 -8,-14 -16,-22 Z'
    :`M-14,-24 C10,-36 34,-14 30,6 C28,26 6,34 -14,24 ${NOTCH[kind]} Z`;
  return E('path',{d,fill:col||ECOL[kind],stroke:'var(--o-line)','stroke-width':1.5},p);
}
/* ketting die door een enzym in stukjes wordt geknipt */
function chain(p,x,y,n,kind,every,colors,label){
  const g=E('g',{},p), us=[], gap=15;
  for(let i=0;i<n;i++){const u=E('g',{},g);UNIT[kind](u,colors&&colors[i%colors.length]);us.push(u);}
  const links=[];for(let i=0;i<n-1;i++)links.push(E('line',{stroke:'var(--o-line)','stroke-width':2},g));
  const enz=E('g',{},p); enzymeShape(enz,kind); if(label)T(enz,0,44,label,{'text-anchor':'middle','font-size':11});
  const P=7;
  const f=t=>{const c=(t%P)/P, ex=x+n*gap+30-c*(n*gap+60);
    let shift=0;const pos=[];
    for(let i=0;i<n;i++){const jx=x+i*gap+gap/2; if(i>0&&(i%every===0)&&ex<jx-gap/2)shift+=10*Math.min(1,(jx-gap/2-ex)/20);pos.push(x+i*gap-shift);}
    us.forEach((u,i)=>u.setAttribute('transform',`translate(${pos[i]},${y})`));
    links.forEach((l,i)=>{const cut=(i+1)%every===0&&ex<x+(i+1)*gap; l.setAttribute('x1',pos[i]+5);l.setAttribute('x2',pos[i+1]-5);l.setAttribute('y1',y);l.setAttribute('y2',y);l.style.opacity=cut?0:1;});
    enz.setAttribute('transform',`translate(${ex},${y})`);
  };
  f.enz=enz; return f;
}
// Matte atlasarcering: lichte kleurverschillen houden weefsellagen los
// zonder spiegelglans. De bewegende delen blijven op dezelfde coördinaten.
let materiaalNummer=0;
function materiaal(s,stops,radial=false){
 const defs=E('defs',{},s),id='sv-mat-'+(++materiaalNummer);
 const grad=E(radial?'radialGradient':'linearGradient',radial?{id,cx:'.42',cy:'.38',r:'.8'}:{id,x1:'0%',x2:'100%',y1:'0%',y2:'0%'},defs);
 const basis=parseInt(stops[Math.floor(stops.length/2)][1].slice(1),16);
 stops.forEach(([offset,color])=>{
   const tint=parseInt(color.slice(1),16);
   const zacht=[16,8,0].map(k=>Math.round((basis>>k&255)*.69+(tint>>k&255)*.31).toString(16).padStart(2,'0')).join('');
   E('stop',{offset,'stop-color':'#'+zacht},grad);
 });
 return 'url(#'+id+')';
}
function wallTube(p,x0,x1,y,h,col){return E('rect',{x:x0,y:y-h/2,width:x1-x0,height:h,rx:h/2,fill:col,stroke:'var(--o-line)','stroke-width':2},p);}
const rnd=(a,b)=>a+Math.random()*(b-a);

const DET={
 mond(s){
  T(s,90,20,'Kauwen (mechanisch)',{'text-anchor':'middle','font-weight':700});
  T(s,267,20,'Speeksel (chemisch)',{'text-anchor':'middle','font-weight':700});
  T(s,267,37,en('amy'),{'text-anchor':'middle','font-size':11,fill:'var(--soft)'});
  const up=E('g',{},s), lo=E('g',{},s);
  // Anatomische doorsnede in plaats van identieke blokjes: snijtanden
  // vooraan, kiezen met knobbels achteraan, en de tong onder de voedselbol.
  E('path',{d:'M16 66 Q30 47 60 49 C96 45 144 49 165 69 Q137 78 103 72 Q64 65 23 82 Z',fill:'#c88d86',stroke:'#784f51'},up);
  E('path',{d:'M22 182 C56 179 69 162 95 161 C118 157 137 165 149 176 Q87 192 22 188 Z',fill:'#cd8a8b',stroke:'#8d555d'},lo);
  E('path',{d:'M24 181 Q76 165 106 168 M40 181 Q72 173 101 174',fill:'none',stroke:'#9a6266','stroke-width':.9},lo);
  E('path',{d:'M16 187 C50 181 121 179 161 173 Q164 198 127 202 Q64 209 23 198 Z',fill:'#bd8480',stroke:'#784f51'},lo);
  const tands=[['M24 67 Q28 63 36 66 L37 81 Q32 88 25 84 Z',24],['M39 64 Q47 60 53 64 L54 77 L48 86 L42 81 Z',39],
    ['M56 63 Q64 57 74 61 L75 75 Q71 83 66 79 L61 82 L57 78 Z',56],['M77 62 Q89 58 99 62 L100 74 L95 80 L88 77 L82 80 L78 75 Z',77],
    ['M102 63 Q114 60 125 64 L126 76 L121 82 L114 79 L108 82 L103 77 Z',102],['M128 66 Q141 63 153 68 L154 78 L148 84 L142 81 L137 84 L131 80 Z',128]];
  tands.forEach(([d,x],i)=>{
    [up,lo].forEach((g,j)=>{
      const ctx=j?E('g',{transform:'translate(0 249) scale(1 -1)'},g):g;
      E('path',{d,fill:'#fff9e9',stroke:'#726565','stroke-width':1},ctx);
      if(i>1) E('path',{d:`M${x+4} 73 q4 -4 9 0`,fill:'none',stroke:'#a49a87','stroke-width':.75},ctx);
    });
  });
  const crumbs=[];for(let i=0;i<12;i++)crumbs.push({c:E('circle',{fill:'#c9a24a',stroke:'var(--o-line)','stroke-width':.8},s),a:rnd(0,6.3),r:rnd(6,30)});
  T(s,90,222,'grote hap → kleine stukjes',{'text-anchor':'middle','font-size':11,fill:'var(--soft)'});
  const chemie=E('g',{transform:'translate(205 51) scale(.66)'},s);
  const ch=chain(chemie,20,105,8,'zetmeel',2,null,en('amy'));
  T(s,265,190,'zetmeel → maltose',{'text-anchor':'middle','font-size':12});
  T(s,265,206,'(2 glucose-eenheden)',{'text-anchor':'middle','font-size':11,fill:'var(--soft)'});
  return t=>{const bite=(Math.sin(t*5)+1)/2; up.setAttribute('transform',`translate(0,${bite*38})`);
    const k=Math.min(1,(t%8)/6);
    crumbs.forEach((q,i)=>{const sp=k*q.r;q.c.setAttribute('cx',90+Math.cos(q.a)*sp);q.c.setAttribute('cy',138+Math.sin(q.a)*sp*.5);q.c.setAttribute('r',Math.max(3,22*(1-k)/(1+i*0)+3*(k)));});
    ch(t);};
 },
 slokdarm(s){
  const spier=materiaal(s,[['0%','#732733'],['19%','#d66b75'],['45%','#f5b2a1'],['77%','#dc7a7b'],['100%','#732733']]);
  const binnen=materiaal(s,[['0%','#6d293d'],['26%','#9a4252'],['54%','#ab5060'],['100%','#572038']]);
  const wand=E('path',{fill:spier,stroke:'#733243','stroke-width':1.2},s);
  const fill=E('path',{fill:binnen,stroke:'#f9a89a','stroke-width':1.4},s);
  const vezels=Array.from({length:25},()=>E('path',{stroke:'#6f2539','stroke-width':1,opacity:.27,fill:'none','pointer-events':'none'},s));
  const bol=E('ellipse',{rx:16,ry:20,fill:materiaal(s,[['0%','#f4d899'],['57%','#d0a252'],['100%','#865422']],true),stroke:'#563719'},s);
  const kruimels=Array.from({length:8},(_,i)=>E('circle',{r:i%3===0?1.3:.85,fill:i%2?'#724c31':'#ffe6b4',opacity:.68},s));
  const ar=E('g',{},s);E('path',{d:'M0 0 L10 0 M6 -5 L11 0 L6 5',stroke:'var(--warn)','stroke-width':2.5,fill:'none'},ar);
  T(s,212,70,'Kringspieren knijpen',{'font-weight':700});T(s,212,86,'achter de hap samen');
  T(s,212,120,'Zo schuift de hap',{'font-weight':700});T(s,212,136,'golf voor golf omlaag:');T(s,212,152,'peristaltiek');
  T(s,40,30,'keel',{fill:'var(--soft)'});T(s,40,220,'naar de maag',{fill:'var(--soft)'});
  return t=>{const by=(t*45)%290-30, sq=by-26;
    const w=y=>22-16*Math.exp(-((y-sq)**2)/180)+(Math.abs(y-by)<22?Math.cos((y-by)/22*1.57)*4:0);
    let l='',r='',f='';for(let y=0;y<=230;y+=5){const ww=w(y);l+=(y?'L':'M')+(160-ww)+' '+y;r+=(y?'L':'M')+(160+ww)+' '+y;}
    for(let y=230;y>=0;y-=5)f+='L'+(160+w(y))+' '+y;
    fill.setAttribute('d',l+f+'Z');
    let dl='',dr='';
    for(let y=0;y<=230;y+=5){const ww=w(y)+13;dl+=(y?'L':'M')+(160-ww)+' '+y;dr='L'+(160+ww)+' '+y+dr;}
    wand.setAttribute('d',dl+dr+'Z');
    vezels.forEach((v,i)=>{const y=6+i*9,ww=w(y);v.setAttribute('d',`M${147-ww} ${y} q6 -2 12 1 M${161+ww} ${y+2} q6 2 12 -1`);});
    bol.setAttribute('cx',160);bol.setAttribute('cy',by);
    kruimels.forEach((q,i)=>{q.setAttribute('cx',160+Math.sin(i*2.7)*11);q.setAttribute('cy',by+Math.cos(i*2.7)*13);});
    ar.setAttribute('transform',`translate(${160-w(sq)-26},${sq})`);};
 },
 maag(s){
  const wall=E('path',{fill:materiaal(s,[['0%','#f9d1ad'],['43%','#e79483'],['72%','#b95663'],['100%','#652e47']],true),stroke:'#813c4b','stroke-width':3},s);
  const plooien=Array.from({length:9},()=>E('path',{stroke:'#843b50','stroke-width':2.8,'stroke-linecap':'round',fill:'none',opacity:.53},s));
  const muc=E('path',{fill:'none',stroke:'#f4e6b8','stroke-width':4,opacity:.9},s);
  const bits=[];for(let i=0;i<14;i++)bits.push({e:E('circle',{r:rnd(3,6),fill:i%3?'#c9a24a':'#e48a8a',stroke:'var(--o-line)','stroke-width':.6},s),a:rnd(0,6.3),r:rnd(10,50),v:rnd(.4,1)});
  const hs=[];for(let i=0;i<10;i++)hs.push({e:T(s,0,0,'H⁺',{'font-size':10,fill:'var(--warn)','font-weight':700}),a:rnd(0,6.3),r:rnd(15,60)});
  T(s,196,40,'Kneden + maagsap',{'font-weight':700});T(s,196,56,'zoutzuur: pH ≈ 2');T(s,196,72,'slijmlaag beschermt de wand',{fill:'var(--soft)','font-size':11});
  const ch=chain(s,200,150,7,'eiwit',2,['#e48a8a','#8ec98e','#e6b45a','#86b4e0'],en('pep'));
  T(s,250,206,'eiwit → kortere stukjes',{'text-anchor':'middle'});
  return t=>{let d='';for(let a=0;a<=6.3;a+=.2){const r=70+6*Math.sin(a*3+t*3);d+=(a?'L':'M')+(95+Math.cos(a)*r*1)+' '+(125+Math.sin(a)*r*.82);}
    wall.setAttribute('d',d+'Z');
    plooien.forEach((p,i)=>{const a=i/9*6.28, k=5*Math.sin(t*3+a*2), x=95+Math.cos(a)*(61+k), y=125+Math.sin(a)*(51+k);p.setAttribute('d',`M${x} ${y} Q${(x+95)/2+7} ${(y+125)/2-5} ${(x+190)/3} ${(y+250)/3}`);});
    let m='';for(let a=0;a<=6.3;a+=.2){const r=62+6*Math.sin(a*3+t*3);m+=(a?'L':'M')+(95+Math.cos(a)*r)+' '+(125+Math.sin(a)*r*.82);}muc.setAttribute('d',m+'Z');
    bits.forEach(b=>{const a=b.a+t*b.v;b.e.setAttribute('cx',95+Math.cos(a)*b.r);b.e.setAttribute('cy',125+Math.sin(a*1.3)*b.r*.7);});
    hs.forEach((h,i)=>{const a=h.a-t*.5;h.e.setAttribute('x',90+Math.cos(a)*h.r);h.e.setAttribute('y',128+Math.sin(a)*h.r*.6);});
    ch(t);};
 },
 twaalf(s){
  T(s,12,22,'1. Gal maakt vet klein (emulgeren)',{'font-weight':700});
  T(s,12,128,'2. '+en('Lip')+' breekt de kleine druppels af',{'font-weight':700});
  const big=E('circle',{cx:120,cy:70,fill:'#f2d64b',stroke:'var(--o-line)'},s), small=[];
  for(let i=0;i<12;i++)small.push({e:E('circle',{r:6,fill:'#f2d64b',stroke:'var(--o-line)'},s),a:i/12*6.28,r:rnd(26,46)});
  const gal=[];for(let i=0;i<10;i++)gal.push({e:E('circle',{r:3,fill:'var(--o-gall)'},s),o:i/10});
  const ph=E('g',{},s);E('rect',{x:270,y:40,width:70,height:12,rx:6,fill:'url(#none)',stroke:'var(--o-line)'},ph);
  for(let i=0;i<7;i++)E('rect',{x:270+i*10,y:40,width:10,height:12,fill:['#d9433a','#e9803a','#f0c43a','#8cc63f','#3fa86a','#3a7fc9','#6b4fb0'][i]},ph);
  const pk=E('path',{d:'M0 0 L-5 -8 L5 -8 Z',fill:'var(--ink)'},ph);
  T(s,270,30,'alvleessap maakt',{'font-size':11});T(s,270,68,'pH van 2 naar 8',{'font-size':11});
  const ch=chain(s,110,180,8,'vet',1,['#f2d64b','#f2d64b','#f2d64b'],en('lip'));
  T(s,12,148,"vet → vetzuren + glycerol",{"font-size":11,fill:"var(--soft)"});
  return t=>{const c=(t%7)/7, e=Math.min(1,Math.max(0,(c-.25)/.4));
    gal.forEach(g=>{const k=(c*2+g.o)%1;g.e.setAttribute('cx',40+k*70);g.e.setAttribute('cy',40+Math.sin(k*9)*6);g.e.style.opacity=c<.7?1:0;});
    big.setAttribute('r',30*(1-e)); big.style.opacity=e<1?1:0;
    small.forEach(q=>{q.e.setAttribute('cx',120+Math.cos(q.a)*q.r*e);q.e.setAttribute('cy',70+Math.sin(q.a)*q.r*e*.7);q.e.style.opacity=e>0?1:0;});
    pk.setAttribute('transform',`translate(${275+Math.min(1,c*1.6)*36},40)`); ch(t);};
 },
 dunne(s){
  T(s,12,20,'Darmvlokken: opname in bloed en lymfe',{'font-weight':700});
  const base=170, huid=materiaal(s,[['0%','#a65061'],['25%','#e8a08d'],['53%','#ffcbaf'],['77%','#dc857c'],['100%','#a95561']]);
  E('rect',{x:0,y:base,width:360,height:60,fill:'#9c5365',stroke:'#783248','stroke-width':1},s);
  const hoogtes=[61,73,65,74,67,72,64],TOP=i=>base-hoogtes[i];
  for(let i=0;i<7;i++){
    const x=24+i*50,top=base-hoogtes[i];
    E('path',{d:`M${x-25} ${base+8} C${x-10} ${base-6} ${x-16} ${top+18} ${x-9} ${top+6} Q${x} ${top-5} ${x+8} ${top+5} C${x+16} ${top+15} ${x+11} ${base-6} ${x+24} ${base+8} Z`,fill:huid,stroke:'#954c59','stroke-width':1.3},s);
    E('path',{d:`M${x-7} 198 Q${x-4} 160 ${x-6} ${top+13} Q${x} ${top+4} ${x+6} ${top+13} Q${x+5} 152 ${x+8} 198`,fill:'none',stroke:'#943e53','stroke-width':2},s);
    E('path',{d:`M${x-5} 145 Q${x+2} 138 ${x+6} 139 M${x-5} 127 Q${x-1} 120 ${x+6} 122`,fill:'none',stroke:'#a85264','stroke-width':1,opacity:.75},s);
    // lymfevat in het midden van de vlok: daar gaan de meeste vetten in
    E('path',{d:`M${x} 186 V${top+17}`,fill:'none',stroke:'#7d7a2c','stroke-width':6.5,'stroke-linecap':'round'},s);E('path',{d:`M${x} 186 V${top+17}`,fill:'none',stroke:'#e9e2a0','stroke-width':4,'stroke-linecap':'round'},s);
    for(let k=0;k<8;k++){const y=top+20+k*5;E('ellipse',{cx:x-10+(k%2)*2,cy:y,rx:1.15,ry:2.1,fill:'#aa5960',opacity:.5},s);}
  }
  E('path',{d:'M0 186 H360',stroke:'#7d7a2c','stroke-width':9},s);
  E('path',{d:'M0 186 H360',stroke:'#e9e2a0','stroke-width':6},s);
  E('path',{d:'M0 201 H360',stroke:'#702743','stroke-width':12},s);
  E('path',{d:'M0 199 H360',stroke:'#c96c80','stroke-width':4},s);
  T(s,8,222,'geel: lymfevat (vetproducten)',{fill:'#fff','font-size':11,'font-weight':700});T(s,224,222,'rood: bloedvat',{fill:'#fff','font-size':11,'font-weight':700});
  const types=[['zetmeel','glucose'],['eiwit','aminozuur'],['vet','vetzuur']];const ps=[];
  for(let i=0;i<14;i++){const ty=types[i%3];const g=E('g',{'data-opname-route':ty[0]==='vet'?'lymfe':'bloed'},s);UNIT[ty[0]](g);ps.push({g,vet:ty[0]==='vet',x:rnd(10,350),ph:rnd(0,1),v:rnd(.12,.2)});}
  const leg=E('g',{},s);[['zetmeel','glucose',20],['eiwit','aminozuren',120],['vet','vetzuren + glycerol',220]].forEach(([k,n,x])=>{const g=E('g',{transform:`translate(${x},42)`},leg);UNIT[k](g);T(g,12,4,n,{'font-size':11});});
  return t=>{ps.forEach(p=>{const c=(t*p.v+p.ph)%1;let x=p.x,y;
    // Suikers en aminozuren gaan het haarvat in, vetten het lymfevat. Elk deeltje steekt boven in de vlok de wand over en zakt dan door het vat.
    const n=Math.max(0,Math.min(6,Math.round((x-24)/50))),vx=24+n*50+(p.vet?0:6),yt=TOP(n)+20,yo=p.vet?186:200;
    if(c<.4){x=x+(vx+14-x)*c/.4;y=62+(yt-14-62)*c/.4;} else if(c<.52){const q=(c-.4)/.12;x=vx+14*(1-q);y=yt-14+14*q;} else if(c<.75){x=vx;y=yt+(yo-yt)*(c-.52)/.23;} else {x=vx+(c-.75)*4*120;y=yo;}
    p.g.setAttribute('transform',`translate(${x},${y}) scale(${c<.4?.8:.55})`);p.g.style.opacity=c>.96?0:1;});};
 },
 dikke(s){
  T(s,12,20,'Water gaat terug het bloed in, de rest dikt in',{'font-weight':700});
  // Haustra: herkenbare uitstulpingen van de dikke darm, met een vrij
  // middenkanaal zodat water en bacteriën tijdens de simulatie zichtbaar blijven.
  E('path',{d:'M14 93 Q21 68 45 75 Q64 62 91 75 Q115 63 139 75 Q165 63 188 75 Q213 63 238 75 Q265 62 290 75 Q322 64 344 86 Q355 120 344 151 Q322 176 289 165 Q263 175 239 164 Q214 176 187 165 Q164 177 138 165 Q113 176 88 165 Q61 176 44 165 Q19 171 13 145 Q6 119 14 93 Z',fill:'#ae8172',stroke:'#725a51','stroke-width':1.5},s);
  E('path',{d:'M22 100 Q40 85 60 91 Q88 97 113 91 T167 91 T221 91 T275 91 T335 98 Q342 120 335 143 Q308 152 283 146 T230 146 T177 146 T124 146 T71 146 T22 140 Q15 120 22 100 Z',fill:'#efcbb6',stroke:'#9f796a','stroke-width':1.5},s);
  for(const x of [54,106,158,210,262,314]) E('path',{d:`M${x} 77 q-8 9 -3 19 m3 67 q-7 -8 -2 -18`,fill:'none',stroke:'#795b53','stroke-width':1.5,opacity:.8},s);
  const lump=[];for(let i=0;i<9;i++)lump.push(E('circle',{fill:'#7a4a2a',stroke:'var(--o-line)','stroke-width':.8},s));
  const water=[];for(let i=0;i<16;i++)water.push({e:E('path',{d:'M0 -5 Q4 0 0 4 Q-4 0 0 -5 Z',fill:'var(--water)'},s),x:rnd(20,340),o:rnd(0,1),up:i%2});
  const bac=[];for(let i=0;i<10;i++)bac.push({e:E('rect',{width:9,height:4,rx:2,fill:'#5aa36a'},s),x:rnd(30,330),y:rnd(95,145),o:rnd(0,6)});
  E('path',{d:'M10 40 H350 M10 200 H350',stroke:'var(--blood)','stroke-width':6,opacity:.6},s);
  T(s,12,222,'bloedvat',{'font-size':11,fill:'var(--soft)'});T(s,350,222,'groen = darmbacteriën',{'text-anchor':'end','font-size':11,fill:'var(--soft)'});
  return t=>{const c=(t%8)/8;
    lump.forEach((e,i)=>{const x=40+c*270+(i%3)*12,y=110+Math.floor(i/3)*12;e.setAttribute('cx',x);e.setAttribute('cy',y);e.setAttribute('r',9-c*3.5);e.setAttribute('fill',c>.5?'#5c351d':'#8b5a35');});
    water.forEach(w=>{const k=(t*.35+w.o)%1;const y=w.up?120-k*80:120+k*80;w.e.setAttribute('transform',`translate(${w.x},${y})`);w.e.style.opacity=1-k*.6;});
    bac.forEach(b=>{b.e.setAttribute('x',b.x+Math.sin(t*2+b.o)*5);b.e.setAttribute('y',b.y+Math.cos(t*2.5+b.o)*3);});};
 },
 endel(s){
  const rect=E('path',{fill:'var(--o-colon)',stroke:'var(--o-line)','stroke-width':3,d:'M130 10 L230 10 L230 150 Q230 175 200 182 L160 182 Q130 175 130 150 Z'},s);
  const fill=E('rect',{x:134,width:92,fill:'#6b3e22',rx:10},s);
  const spL=E('rect',{y:182,width:30,height:18,rx:6,fill:'#c9786a',stroke:'var(--o-line)'},s), spR=E('rect',{y:182,width:30,height:18,rx:6,fill:'#c9786a',stroke:'var(--o-line)'},s);
  const msg=T(s,180,220,'',{'font-weight':700,'text-anchor':'middle'});
  T(s,250,140,'kringspier',{fill:'var(--soft)'});E('line',{x1:248,y1:136,x2:212,y2:188,stroke:'var(--soft)'},s);
  return t=>{const c=(t%9)/9; let lvl=Math.min(1,c/.6), open=c>.75&&c<.92?1:0;
    if(c>.75)lvl=Math.max(0,1-(c-.75)/.17);
    fill.setAttribute('y',178-lvl*150);fill.setAttribute('height',lvl*150+2);
    spL.setAttribute('x',150-open*14);spR.setAttribute('x',180+open*14);
    msg.textContent=c<.45?'Ontlasting komt binnen':c<.75?'Vol: je voelt aandrang!':'Kringspier ontspant';};
 },
 lever(s){
  E('path',{d:'M20 60 C80 20 220 20 300 50 C330 62 320 90 280 110 C200 150 90 170 40 150 C10 130 8 90 20 60 Z',fill:'var(--o-liver)',stroke:'var(--o-line)','stroke-width':2},s);
  E('path',{d:'M140 140 C150 170 160 190 180 215',stroke:'var(--o-gall)','stroke-width':5,fill:'none'},s);
  E('path',{d:'M0 200 C80 190 120 160 150 120',stroke:'var(--blood)','stroke-width':7,fill:'none',opacity:.7},s);
  T(s,4,190,'bloed uit de darmen',{'font-size':11});T(s,190,215,'gal → galblaas',{'font-size':11});
  T(s,90,80,'maakt gal',{fill:'#fff','font-weight':700});T(s,90,100,'slaat glucose op (glycogeen)',{fill:'#fff','font-size':11});
  const g=[],n=[];for(let i=0;i<6;i++)g.push(E('circle',{r:4,fill:'var(--o-gall)',stroke:'#fff'},s));
  for(let i=0;i<6;i++){const q=E('g',{},s);UNIT.zetmeel(q,'#f3e19a');n.push(q);}
  return t=>{g.forEach((e,i)=>{const k=(t*.4+i/6)%1;e.setAttribute('cx',140+k*40+Math.sin(k*3)*4);e.setAttribute('cy',140+k*75);});
    n.forEach((e,i)=>{const k=(t*.3+i/6)%1;e.setAttribute('transform',`translate(${k*150},${200-k*80-Math.sin(k*3)*10}) scale(.7)`);e.style.opacity=k>.9?0:1;});};
 },
 galblaas(s){
  const sac=E('path',{fill:'var(--o-gall)',stroke:'var(--o-line)','stroke-width':2},s);
  E('path',{d:'M180 150 L180 200 L360 200',stroke:'var(--o-line)','stroke-width':2,fill:'none'},s);
  wallTube(s,120,360,206,26,'var(--o-si)');
  const drops=[];for(let i=0;i<8;i++)drops.push(E('circle',{r:3.5,fill:'var(--o-gall)',stroke:'#fff'},s));
  const fat=E('circle',{r:9,fill:'#f2d64b',stroke:'var(--o-line)'},s);
  const msg=T(s,354,60,'',{'font-weight':700,'text-anchor':'end'});T(s,220,80,'twaalfvingerige darm ↓',{'font-size':11,fill:'var(--soft)'});
  return t=>{const c=(t%6)/6, sq=c>.45&&c<.75?Math.sin((c-.45)/.3*Math.PI):0, w=46-sq*14;
    sac.setAttribute('d',`M180 150 C${180-w} 140 ${180-w} 40 180 30 C${180+w} 40 ${180+w} 140 180 150 Z`);
    fat.setAttribute('cx',380-c*260);fat.setAttribute('cy',206);
    drops.forEach((d,i)=>{const k=((c-.45)/.4*1.4-i*.12);const on=k>0&&k<1;d.style.opacity=on?1:0;d.setAttribute('cx',180+(k>0.5?(k-.5)*80:0));d.setAttribute('cy',on?150+Math.min(k,.5)*112:150);});
    msg.textContent=c<.45?'Gal wordt bewaard':c<.8?'Vet komt eraan: knijpen!':'Gal maakt vet klein';};
 },
 alvleesklier(s){
  E('path',{d:'M20 120 C40 80 120 90 200 95 C260 98 310 70 345 60 C355 80 340 100 320 110 C270 140 200 150 120 150 C60 156 14 150 20 120 Z',fill:'var(--o-panc)',stroke:'var(--o-line)','stroke-width':2},s);
  E('path',{d:'M330 82 C250 110 150 118 40 118',stroke:'var(--o-line)','stroke-width':1.5,fill:'none',opacity:.6},s);
  wallTube(s,0,60,200,30,'var(--o-si)');E('path',{d:'M40 118 L40 186',stroke:'var(--o-line)','stroke-width':2},s);
  const isle=E('circle',{cx:240,cy:122,r:8,fill:'#fff',stroke:'var(--o-line)','stroke-dasharray':'2 2'},s);
  T(s,226,175,'eilandje: maakt insuline (hormoon)',{'font-size':11});E('line',{x1:240,y1:131,x2:240,y2:163,stroke:'var(--soft)'},s);
  T(s,70,215,'naar de twaalfvingerige darm',{'font-size':11,fill:'var(--soft)'});
  T(s,12,30,'Alvleessap: enzymen voor zetmeel, eiwit en vet',{'font-weight':700});
  const es=[];['zetmeel','eiwit','vet','zetmeel','eiwit','vet'].forEach((k,i)=>{const g=E('g',{},s);enzymeShape(g,k);es.push({g,o:i/6});});
  return t=>{es.forEach(e=>{const k=(t*.18+e.o)%1;let x,y;if(k<.8){x=320-k/.8*280;y=84+(k/.8)*34;}else{x=40;y=118+(k-.8)/.2*70;}
    e.g.setAttribute('transform',`translate(${x},${y}) scale(.45)`);});
    isle.setAttribute('r',8+Math.sin(t*3));};
 }
};

