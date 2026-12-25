/* =====================================================================
   Schoonmaaklab – zelf tandpasta en haargel maken.
   Recepten: deelnemershandleidingen van de Jojoli-startpakketten (aangeleverd door JT).
   Per stap: wat je doet, wat de stof doet (functie) en wat er op deeltjesniveau gebeurt.
   Het beeld: links het glas (met gieten en roeren), rechts ingezoomd de moleculen.
   Alles is schematisch: aantallen en maten van deeltjes zijn geen echte verhoudingen.
   Geen DOM; getest met node --test bronnen/tests/schoonmaak.test.mjs.
   ===================================================================== */

const I='#183448', S='#42677d';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f2=n=>Math.round(n*10)/10;
const p=(d,f='none',s='none',w=1,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const c=(x,y,r,f,s=I,w=1.1)=>`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const tx=(x,y,t,{a='middle',n=15,b=false,k=I}={})=>`<text x="${x}" y="${y}" font-size="${n}" font-weight="${b?700:400}" fill="${k}" text-anchor="${a}">${E(t)}</text>`;
const klem=v=>Math.max(0,Math.min(1,v));
const zacht=v=>{v=klem(v);return v*v*(3-2*v);};
const meng=(a,b,u)=>a+(b-a)*u;

/* ---------- kleuren (atoomkleuren volgens LABSTIJL §8.2) ---------- */
const K={O:'#ef6a6a',H:'#f4f4f0',C:'#4a4a4a',ca:'#8cc4ec',co3:'#a9da8e',kop:'#674698',staart:'#704b2b',
  keten:'#2c6e7f',ketenBol:'#a8d8e0',olie:'#f3d27a',microbe:'#b8d98f'};

/* ---------- vaste toevalspunten in de lens (herhaalbaar) ---------- */
function punten(n,zaad,rmax=80){let z=zaad;const r=()=>((z=z*16807%2147483647)/2147483647);
  return Array.from({length:n},()=>{const a=r()*Math.PI*2,d=Math.sqrt(r())*rmax;return [Math.cos(a)*d,Math.sin(a)*d,r()*360,r()*6.28];});}
const CX=274,CY=147,LR=95;

/* ---------- moleculen ---------- */
function water(x,y,a=0,s=.5){
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)}) scale(${s})">${p('M-16 13L0 0L16 13','none','#8da6b6',6)}
    ${c(0,0,10.6,K.O,'#793934',2.2)}${c(-16,13,6.7,K.H,'#617e9a',2)}${c(16,13,6.7,K.H,'#617e9a',2)}</g>`;
}
// koolstofketen met OH-groepen: sorbitol (6 C) en glycerine (3 C)
function polyol(x,y,a,n){
  let s='';const pts=Array.from({length:n},(_,i)=>[(i-(n-1)/2)*8.5,i%2?3:-3]);
  s+=p('M'+pts.map(q=>q.join(' ')).join('L'),'none','#6b6b6b',2.2);
  pts.forEach(([u,v],i)=>{const o=v<0?-8:8;s+=p(`M${u} ${v}L${u} ${v+o}`,'none','#9a9a9a',1.6)+c(u,v+o,3,K.O,'#793934',.9)+c(u+(o<0?-3:3),v+o*1.45,1.9,K.H,'#617e9a',.8);});
  s+=pts.map(([u,v])=>c(u,v,3.1,K.C,'#222',.8)).join('');
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${s}</g>`;
}
// een korreltje krijt: rooster van Ca²⁺ (blauw) en CO₃²⁻ (groen)
function krijt(x,y,a=0,n=3){
  let s='';for(let i=0;i<n;i++)for(let j=0;j<n;j++){const ca=(i+j)%2===0;s+=c((i-(n-1)/2)*10.5,(j-(n-1)/2)*10.5,ca?4.4:5.2,ca?K.ca:K.co3,'#2b4a5c',.9);}
  return `<g data-deeltje="krijt" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${s}</g>`;
}
// lange ketenmolecuul (polymeer): opgerold (u=0) of uitgerold (u=1)
function keten(x,y,a,u,lengte=26,fase=0,t=0){
  const pts=[];
  for(let i=0;i<lengte;i++){
    const hoek=i*.95+fase, r=2.5+i*.42;
    const ox=Math.cos(hoek)*r, oy=Math.sin(hoek)*r;
    const ux=(i-(lengte-1)/2)*6.2, uy=Math.sin(i*.75+fase+t*1.2)*5.5;
    pts.push([meng(ox,ux,u),meng(oy,uy,u)]);
  }
  const d='M'+pts.map(([u1,v1])=>f2(u1)+' '+f2(v1)).join('L');
  return `<g data-deeltje="keten" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${p(d,'none',K.keten,3.2)}${pts.filter((_,i)=>i%2===0).map(([u1,v1])=>c(u1,v1,2.5,K.ketenBol,K.keten,.8)).join('')}</g>`;
}
function zeep(x,y,a,l=17){
  const d=Array.from({length:6},(_,i)=>(i?'L':'M')+f2(-4-i*l/5)+' '+(i%2?1.6:-1.6)).join('');
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${p(d,'none',K.staart,2)}${c(0,0,4.3,K.kop,'#392b5a',1)}</g>`;
}
function zeskant(r){return 'M'+Array.from({length:6},(_,i)=>{const h=Math.PI/3*i+Math.PI/6;return f2(Math.cos(h)*r)+' '+f2(Math.sin(h)*r);}).join('L')+'Z';}
// pepermunt (menthol): een ring met één OH; apolair
function menthol(x,y,a=0){return `<g data-deeltje="pepermunt" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${p(zeskant(6.5),K.olie,'#6b4d12',1.3)}${p('M6 0L11 0','none','#9a9a9a',1.4)}${c(12.5,0,2.6,K.O,'#793934',.8)}</g>`;}
function micel(x,y,n=11,r=15,t=0){
  let s=menthol(x,y,t*20)+menthol(x-5,y+6,-t*15).replace('data-deeltje="pepermunt"','');
  for(let i=0;i<n;i++){const h=i*2*Math.PI/n+t*.15;s+=zeep(x+Math.cos(h)*r,y+Math.sin(h)*r,h*180/Math.PI,13);}
  return `<g data-deeltje="micel">${s}</g>`;
}
function kleurstof(x,y,a,kleur){return `<g data-deeltje="kleurstof" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${[-9,0,9].map((u,i)=>`<g transform="translate(${u} ${i===1?-2.5:2.5})">${p(zeskant(5),kleur,'#22223a',1)}</g>`).join('')}</g>`;}
function geur(x,y,a){return `<g data-deeltje="geur" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${p(zeskant(5),'#f6c3d8','#6d2a4b',1.2)}${p('M5 0L10 -3L15 0L20 -3','none','#6b6b6b',1.8)}</g>`;}
function conserv(x,y,a){return `<g data-deeltje="conserveermiddel" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})">${p(zeskant(5.5),'#ffffff',I,1.3)}${p('M5.5 0L10 0','none','#9a9a9a',1.4)}${c(12,-2.5,2.4,K.O,'#793934',.8)}${c(12,3,2.4,K.O,'#793934',.8)}</g>`;}
function microbe(x,y,a,geremd){return `<g data-deeltje="bacterie" transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})"><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${geremd?'#e6eee0':K.microbe}" stroke="#3f6b22" stroke-width="1.3" ${geremd?'stroke-dasharray="3 2"':''}/>${geremd?'':p('M-6 0H6','none','#3f6b22',1)}</g>`;}

/* ---------- de lens: een recept voor de inhoud ---------- */
// spec: {achter, water, sorbitol, glycerine, krijt, keten:{n,u}, zeep, micel, menthol, kleur:{n,kleur,spreid}, geur:{n,weg}, conserv, microbe:{n,geremd}, tand, haar}
function lens(spec,t){
  const W=i=>Math.sin(t*1.3+i*1.7)*2.2;
  let s=`<rect x="${CX-LR}" y="${CY-LR}" width="${LR*2}" height="${LR*2}" fill="${spec.achter||'#dff2f9'}"/>`;
  if(spec.tand)return s+tand(spec.tand,t);
  if(spec.haar)return s+haar(spec.haar,t);
  const k=spec.keten;
  if(k){const pl=k.u<.5?[[-35,-28],[30,-30],[-25,35],[38,30]]:[[-20,-45],[10,-12],[-15,25],[20,52]];
    pl.slice(0,k.n).forEach(([u,v],i)=>{s+=keten(CX+u+W(i)*.6,CY+v,k.u<.5?i*70:[8,-12,14,-6][i],k.u,24,i*1.3,k.u>.5?t:0);});}
  if(spec.water)punten(spec.water,11).forEach(([u,v,a],i)=>{s+=water(CX+u+W(i),CY+v+W(i+3),a+t*12*(i%2?1:-1),.42);});
  if(spec.sorbitol)punten(spec.sorbitol,29,62).forEach(([u,v,a],i)=>{s+=polyol(CX+u+W(i),CY+v,a,6);});
  if(spec.glycerine)punten(spec.glycerine,47,64).forEach(([u,v,a],i)=>{s+=polyol(CX+u+W(i+2),CY+v,a,3);});
  if(spec.krijt)[[-38,10],[28,-36],[30,40],[-10,-50],[-40,-30]].slice(0,spec.krijt).forEach(([u,v],i)=>{s+=krijt(CX+u+W(i)*.5,CY+v+(spec.zakt?zacht(spec.zakt)*(55-v)*.5:0),i*23);});
  if(spec.micel)[[-30,30],[34,-6],[-8,-46]].slice(0,spec.micel).forEach(([u,v],i)=>{s+=micel(CX+u+W(i)*.5,CY+v,10,15,t);});
  if(spec.zeep)punten(spec.zeep,71,70).forEach(([u,v,a],i)=>{s+=zeep(CX+u+W(i),CY+v,a);});
  if(spec.menthol)punten(spec.menthol,83,60).forEach(([u,v,a],i)=>{s+=menthol(CX+u+W(i),CY+v,a);});
  if(spec.kleur){const kl=spec.kleur;punten(kl.n,97,80).forEach(([u,v,a],i)=>{const sp=.12+.88*kl.spreid;s+=kleurstof(CX+u*sp+W(i),CY-50*(1-kl.spreid)+v*sp,a+t*10,kl.kleur);});}
  if(spec.geur){const g=spec.geur;punten(g.n,59,60).forEach(([u,v,a],i)=>{const weg=i<g.n/2?zacht(g.weg)*(110+v):0;s+=geur(CX+u+W(i),CY+v-weg,a);});}
  if(spec.conserv)punten(spec.conserv,37,75).forEach(([u,v,a],i)=>{s+=conserv(CX+u+W(i),CY+v,a);});
  if(spec.microbe){const m=spec.microbe;[[-30,-10],[25,25],[10,-40],[-20,40]].slice(0,m.n).forEach(([u,v],i)=>{s+=microbe(CX+u,CY+v,i*40,m.geremd);});}
  return s;
}
// tanden poetsen: krijtkorrels schuren de tandplak weg
function tand(d,t){
  const u=zacht(d.p), x=CX-LR-5+u*(2*LR-20)+Math.sin(t*5)*4*(1-u);
  let s=`<rect x="${CX-LR}" y="${CY+30}" width="${LR*2}" height="70" fill="url(#r-pasta)"/>`+
    Array.from({length:12},(_,i)=>p(`M${CX-LR+i*17} ${CY+30}V${CY+100}`,'none','#ddd5bc',1)).join('')+
    `<image href="./beeld/recept-glazuur.webp" x="${CX-LR}" y="${CY-LR}" width="${LR*2}" height="${LR*2+30}" preserveAspectRatio="none" opacity=".79"/>`+
    tx(CX,CY+62,'glazuur',{b:true,n:14});
  // plak: alleen rechts van de korrel blijft over
  const van=d.p>0?Math.max(CX-LR,x+u*30):CX-LR;
  if(van<CX+LR)s+=`<g data-deeltje="plak"><rect x="${f2(van)}" y="${CY+14}" width="${f2(CX+LR-van)}" height="16" rx="3" fill="#e4bd5f" stroke="#8a6b1f" stroke-width="1"/>
    ${[0,1,2,3,4,5].map(i=>CX-LR+12+i*32).filter(xx=>xx>van+6).map((xx,i)=>`<rect x="${xx-7}" y="${CY+17}" width="14" height="8" rx="4" fill="${K.microbe}" stroke="#3f6b22" stroke-width="1"/>`).join('')}</g>`;
  s+=krijt(x,CY+3,t*60,2)+zeep(x-30,CY-30,-30)+zeep(x+28,CY-40,200)+micel(CX-30,CY-55,9,13,t);
  return s+tx(CX+38,CY-48,'schuim',{n:12,b:true});
}
// haargel op je haar: water verdampt, een laagje ketens blijft
function haar(d,t){
  const u=zacht(d.p);let s='';
  // Eigen schema, geen microscoopfoto: vaste haren met overlappende schubranden.
  [-43,10,63].forEach((v,i)=>{
    const y=CY+v, boog=16-i*3;
    const lijn=`M${CX-LR} ${y}Q${CX} ${y-boog*2} ${CX+LR} ${y}`;
    s+=p(lijn,'none','#a6e2ed',22,` opacity="${.20+.50*u}" data-gellaag="model"`);
    s+=p(lijn,'none','#70441f',15)+p(lijn,'none','#b98552',10);
    for(let x=CX-LR+10;x<CX+LR;x+=18){
      const f=(x-CX+LR)/(LR*2), yy=y-4*boog*f*(1-f);
      s+=p(`M${x-4} ${yy-5}Q${x+4} ${yy} ${x-4} ${yy+5}`,'none','#80522c',1.2);
    }
  });
  s+=keten(CX-10,CY-10,8,1,22,1,0)+keten(CX+5,CY+38,-6,1,22,2,0);
  punten(14,61,70).forEach(([a,b,r],i)=>{if(i<14*(1-u))s+=water(CX+a,CY+b-u*60,r,.38);});
  punten(5,63,40).forEach(([a,b,r],i)=>{if(u>.3)s+=water(CX+a,CY-75-((t*25+i*20)%40),r,.38);});
  return s;
}

/* ---------- het glas ---------- */
const beker='M27 67L36 79V241Q36 252 47 252H133Q145 252 145 241V67';
const receptFoto=(id,x,y,w,h,extra='')=>`<image data-recept-foto="${id}" href="./beeld/recept-${id}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${extra}/>`;
const schaal=(y=250)=>`<g data-recept-toestel="weegschaal"><path d="M28 ${y+1}H148L158 ${y+10}V${y+18}Q158 ${y+23} 151 ${y+23}H24Q18 ${y+23} 18 ${y+18}V${y+10}Z" fill="url(#r-metaal)" stroke="#486477"/><path d="M22 ${y+10}H154" stroke="#fff"/><rect x="68" y="${y+12}" width="40" height="9" rx="2" fill="#293d4b"/><circle cx="130" cy="${y+16}" r="2.6" fill="#90dbb7"/></g>`;
function inhoud(st,dik=0){
  if(!st||!st.vol)return '';
  const y=248-163*st.vol/100;
  const vul={helder:'url(#r-water)',troebel:'url(#r-krijt)',pasta:'url(#r-pasta)',gel:st.kleur||'url(#r-gel)'}[st.soort];
  const top=st.soort==='pasta'?`M40 ${y+3}Q60 ${y-4} 80 ${y+2}T120 ${y}T141 ${y+2}`:`M40 ${y}H141`;
  let s=p(`${top}V241Q141 248 132 248H48Q40 248 40 242Z`,vul,'none');
  if(st.soort!=='pasta')s+=`<ellipse cx="90.5" cy="${y}" rx="50.5" ry="3.2" fill="#fafefe" fill-opacity=".29" stroke="#719eab" stroke-opacity=".44"/>`;
  s+=p(`M45 ${y+5}V239Q45 245 51 245H128`,'none','#ffffff',2,' opacity=".42"');
  if(st.soort==='troebel')s+=Array.from({length:24},(_,i)=>c(46+(i*37)%92,y+6+((i*53)%Math.max(8,248-y-12)),1.4,'#ffffff','#b9c2bd',.5)).join('');
  if(st.soort==='gel')s+=p(`M48 ${y+8}Q60 ${y+30} 52 ${Math.min(240,y+70)}`,'none','#ffffff',3,' opacity=".7"');
  if(st.klont)s+=[[60,0],[92,6],[118,-3]].map(([u,v])=>c(u,Math.min(240,y+14+v),3.5,'#ffffff','#9fb3bb',.9)).join('');
  if(st.soort==='pasta')s+=p(`M46 ${y+10}Q90 ${y+16} 134 ${y+9}`,'none','#e3e1d6',2);
  return `<g data-glas="${st.soort}">${s}</g>`;
}
function glas(b,stap,t,pr){
  const r=RECEPTEN[b.r];
  // haargel: vanaf stap 4 heeft de gel de gekozen kleur
  const kl=(i,x)=>x&&b.r==='haargel'&&i>=3?{...x,kleur:glasKleur(b)}:x;
  let vi=b.stap-1;while(vi>=0&&!r.stappen[vi].na)vi--;
  const vorig=vi>=0?kl(vi,r.stappen[vi].na):null, na=b.gedaan?kl(b.stap,stap.na):vorig;
  const tub=b.gedaan&&stap.vat==='tube', pot=b.gedaan&&stap.vat==='pot';
  if(tub||pot){
    return `<g data-glas="${tub?'tube':'pot'}">${tub?
      p('M25 181Q42 170 63 152L117 112Q129 111 139 126Q145 137 140 143L84 180Q64 196 51 214Z','url(#r-tube)',S,1.3)+p('M117 112L137 97Q146 95 158 113L140 143Q137 124 117 112Z','url(#r-metaal)',S,1.2)+p('M25 181L51 214L43 220L18 186Z','url(#r-metaal)',S,1.2)+p('M33 182L54 208M37 178L59 203M122 114L141 102M126 119L146 105M130 125L151 110','none','#7792a2',1)+`<rect x="57" y="146" width="57" height="30" rx="4" fill="#feffff" fill-opacity=".95" stroke="#aabfc9" transform="rotate(-37 85 161)"/>`
      :`<rect x="38" y="150" width="100" height="95" rx="12" fill="${(na||vorig)?.kleur||'#d3eef6'}" stroke="${S}" stroke-width="1.7"/><rect x="39" y="154" width="98" height="91" rx="12" fill="url(#r-glas)" opacity=".52"/><ellipse cx="88" cy="238" rx="43" ry="5" fill="#fff" opacity=".29"/><rect x="33" y="132" width="110" height="22" rx="5" fill="url(#r-metaal)" stroke="${S}" stroke-width="1.4"/>${Array.from({length:13},(_,i)=>p(`M${39+8*i} 138V150`,'none','#6d8392',.7)).join('')}<rect x="58" y="185" width="60" height="30" rx="3" fill="#fff" stroke="${S}"/>`}
      ${tub?receptFoto('tube',20,97,138,124)+`<rect x="57" y="146" width="57" height="24" rx="4" fill="#fffffb" fill-opacity=".72" stroke="#b3c5ca" stroke-width=".65" transform="rotate(-37 85 158)"/>`:receptFoto('gelpot',34,132,108,113)+`<path d="M37 158H139V233Q139 242 130 242H45Q37 242 37 233Z M57 181H117V215H57Z" fill="${(na||vorig)?.kleur||'#d3eef6'}" fill-rule="evenodd" opacity=".21"/>`}
      ${tx(88,279,tub?'In de tube, met etiket':'In de pot, met etiket',{b:true,n:15})}</g>`;
  }
  const cup=stap.vat==='cup';
  const vol=b.gedaan&&!cup&&vorig?{...na,vol:meng(vorig.vol,na.vol,zacht(pr))}:na;
  const st=cup?(b.gedaan?stap.cup:stap.cupVoor):vol;
  let s=`<ellipse cx="88" cy="254" rx="64" ry="8" fill="#d7e5ea"/>`;
  if(b.r==='tandpasta'&&stap.stof==='krijt'&&!b.gedaan)s+=schaal();
  if(cup)s+=p('M52 120L58 250H118L124 120','url(#r-glas)',S,2)+receptFoto('maatcup',51,116,74,135)+(st?inhoudCup(st):'')+[150,180,210].map(y=>p(`M106 ${y}H118`,'none','#52758b',1.1)).join('')+p('M55 126L61 244M118 130L115 244','none','#fff',2,' opacity=".8"')+`<ellipse cx="88" cy="120" rx="36" ry="4.7" fill="#fff" fill-opacity=".4" stroke="#7b9aa9"/>`;
  else s+=p(beker,'url(#r-glas)',S,2)+receptFoto('bekerglas',26,61,121,192)+inhoud(st)+p('M27 67Q86 57 145 67M36 80Q92 90 145 80','none',S,1.6)+[99,118,137,156,175,194,213,232].map((y,i)=>p(`M${i%2?118:126} ${y}H137`,'none','#52758b',1.1)).join('')+p('M40 89V236Q40 248 51 248M141 89V235','none','#fff',2.4,' opacity=".74"')+tx(135,91,'mL',{a:'end',n:10});
  // gieten, strooien of druppelen
  if(b.gedaan&&pr<1&&stap.toevoegen){
    const a=stap.toevoegen, xv=cup?88:96;
    if(a==='gieten')s+=p(`M${xv+22} 42L${xv+44} 30L${xv+50} 46L${xv+28} 58Z`,'#eef5f8',S,1.6)+receptFoto('maatcup',xv+19,27,32,31,`transform="rotate(-34 ${xv+35} 42)"`)+p(`M${xv+24} 52Q${xv+8} 70 ${xv+6} ${cup?190:220}`,'none','#7fb9d0',5,' opacity=".85"');
    if(a==='strooien')s+=p(`M${xv+14} 38H${xv+43}Q${xv+52} 34 ${xv+57} 38L${xv+54} 45H${xv+13}Q${xv+6} 43 ${xv+14} 38Z`,'url(#r-metaal)',S,1.4)+Array.from({length:9},(_,i)=>c(xv+16+(i*7)%20,48+((t*90+i*19)%(cup?120:150)),1.8,'#ffffff','#8ea3ad',.7)).join('');
    if(a==='druppelen')s+=p(`M${xv+2} 18V44`,'none',S,4)+c(xv+2,14,6,'#cfd8dc',S,1.4)+c(xv+2,52+((t*80)%(cup?110:140)),3,stap.druppel||'#f3d27a',S,.8);
  }
  // roeren
  const roer=b.gedaan&&stap.roeren&&(t-(b.sinds??-99))<6;
  if(roer){const z=Math.sin(t*7)*16;s+=p(`M${88+z} 52L${88-z*.4} ${cup?240:244}`,'none','#9ab0ba',5)+p(`M${88+z} 52L${88-z*.4} ${cup?240:244}`,'none','#f4f8fa',1.6);}
  s+=tx(88,b.r==='tandpasta'&&stap.stof==='krijt'&&!b.gedaan?287:279,cup?'In de maatcup':(st?.label||'Leeg bekerglas'),{b:true,n:15});
  return s;
}
function inhoudCup(st){
  const y=250-st.h;
  return `<g data-glas="${st.soort}">${p(`M${53+(250-y)*.0} ${y}H123L118 250H58Z`,{gel:'#dcefd9',zeep:'#e9dcf3',helder:'url(#r-water)'}[st.soort]||'#eee','none')}${st.soort==='zeep'?c(80,y+12,3,'#f3d27a','#6b4d12',.7)+c(96,y+18,3,'#f3d27a','#6b4d12',.7):''}</g>`;
}

/* ---------- legenda ---------- */
const LEG={water:['water',()=>water(0,0,0,.36)],sorbitol:['sorbitol',()=>polyol(0,0,0,3)],glycerine:['glycerine',()=>polyol(0,0,0,3)],
  krijt:['krijt',()=>krijt(0,0,0,2)],keten:['lange keten',()=>keten(0,0,0,1,6,0)],zeep:['zeep',()=>zeep(6,0,0,10)],micel:['micel',()=>`<g transform="scale(.6)">${micel(0,0,8,13,0)}</g>`],
  menthol:['pepermunt',()=>menthol(0,0)],kleur:['kleurstof',()=>`<g transform="scale(.7)">${kleurstof(0,0,0,'#3c6fd1')}</g>`],geur:['geurstof',()=>geur(-4,0,0)],
  conserv:['conserveermiddel',()=>conserv(-3,0,0)],microbe:['bacterie',()=>microbe(0,0,0,false)],tand:['krijtkorrel',()=>krijt(0,0,0,2)],haar:['haar',()=>p('M-8 0H8','none','#7b4a22',6)]};
function legenda(spec,namen={}){
  const ks=Object.keys(LEG).filter(k=>spec[k]||(spec.haar&&(k==='water'||k==='keten'))).sort((a,b)=>(a==='water')-(b==='water')).slice(0,4);
  let x=180,y=272,s='';
  for(const k of ks){const naam=namen[k]||LEG[k][0],w=28+naam.length*6;
    if(x+w>400){x=180;y+=19;}
    s+=`<g transform="translate(${x+9} ${y-4})">${LEG[k][1]()}</g>${tx(x+25,y,naam,{a:'start',n:12,b:true})}`;x+=w+6;}
  return s;
}

/* =====================================================================
   RECEPTEN
   ===================================================================== */
export const RECEPTEN={
  tandpasta:{
    naam:'tandpasta',titel:'Zelf tandpasta maken',houdbaar:'ongeveer 2 weken',
    nodig:'roerstaaf, bekerglas 100 mL, maatbeker 100 mL, maatcup 25 mL, spatel, weegschaal, tube met cellofaanpapiertje',
    stappen:[
      {stof:'water',hoeveel:'15 mL (= 15 g)',doe:'Meet 15 mL water af in de maatcup. Doe het in het bekerglas.',toevoegen:'gieten',
        functie:'oplosmiddel: hierin lossen de andere stoffen op',
        wat:'Water bestaat uit kleine watermoleculen die door elkaar bewegen. Water is <b>polair</b>: stoffen met OH-groepen lossen er goed in op.',
        na:{vol:15,soort:'helder',label:'Water'},
        voor:{water:16},mix:{water:16}},
      {stof:'sorbitol',hoeveel:'8 mL',doe:'Meet 8 mL sorbitol af in de maatcup. Doe het bij het water.',toevoegen:'gieten',
        functie:'zoetstof en houdt vocht vast',
        wat:'Een sorbitolmolecuul heeft zes <b>OH-groepen</b>. Die trekken watermoleculen aan. Daardoor lost sorbitol goed op. Het smaakt zoet. Bacteriën in je mond maken er veel minder zuur van dan van suiker.',
        voorspel:{vraag:'Wat gebeurt er met de sorbitol in het water?',opties:['Het lost op.','Het zakt naar de bodem.','Het drijft op het water.'],goed:0},
        na:{vol:23,soort:'helder',label:'Water met sorbitol'},
        voor:{sorbitol:4,achter:'#f2f6f8'},mix:{water:12,sorbitol:3}},
      {stof:'krijt',hoeveel:'15 g',doe:'Zet de grote maatbeker op de weegschaal en druk op de tarreerknop. Weeg 15 g krijt af. Doe het krijt bij het mengsel en roer tot een glad papje.',toevoegen:'strooien',roeren:true,
        functie:'schuurmiddel: poetst tandplak weg',
        wat:'Krijt is <b>calciumcarbonaat</b>, CaCO₃: een zout van Ca²⁺- en CO₃²⁻-ionen. Het lost bijna niet op in water. De korreltjes zweven in het water: een <b>suspensie</b>. Krijt is harder dan tandplak, maar zachter dan je glazuur.',
        voorspel:{vraag:'Lost het krijt op in het water?',opties:['Ja, het verdwijnt.','Nee, er ontstaat een wit, troebel papje.','Nee, het blijft als laag op het water liggen.'],goed:1},
        na:{vol:29,soort:'troebel',label:'Wit papje (suspensie)'},
        voor:{krijt:4,achter:'#f2f6f8'},mix:{water:10,sorbitol:2,krijt:4}},
      {stof:'glycerine en xanthaan',hoeveel:'10 mL glycerine en 1,5 g xanthaan',doe:'Meet 10 mL glycerine af in de maatcup. Roer er 1,5 g xanthaan door (1 afgestreken maatlepel van 2,5 mL). Er ontstaat een gelei.',toevoegen:'strooien',roeren:true,vat:'cup',
        functie:'glycerine houdt vocht vast; xanthaan is het bindmiddel',
        wat:'Glycerine heeft drie <b>OH-groepen</b> en trekt water aan: je tandpasta droogt niet uit. Xanthaan is een <b>polymeer</b>: een heel lang molecuul van suikereenheden. In glycerine zwelt het rustig op. Daardoor krijg je geen klontjes.',
        voorspel:{vraag:'Waarom roer je xanthaan eerst door glycerine en niet meteen door water?',opties:['In water vormt het snel klontjes.','Glycerine maakt het zoeter.','Xanthaan lost alleen op in glycerine.'],goed:0},
        cupVoor:{soort:'helder',h:44},cup:{soort:'gel',h:46},
        voor:{glycerine:5,keten:{n:2,u:0},achter:'#f6f4ea'},mix:{glycerine:4,keten:{n:3,u:.75},achter:'#f6f4ea'}},
      {stof:'gelei',hoeveel:'alles uit de maatcup',doe:'Roer de gelei door het krijtmengsel in het bekerglas.',toevoegen:'gieten',roeren:true,
        functie:'bindmiddel: maakt de pasta dik en houdt alles bij elkaar',
        wat:'De lange xanthaanketens raken in elkaar verstrikt. Ze vormen een <b>netwerk</b>. Water en krijtkorrels zitten daarin vast. Het krijt zakt niet meer naar de bodem en het mengsel wordt dik.',
        na:{vol:40,soort:'pasta',label:'Dikke pasta'},
        voor:{water:8,krijt:3,zakt:1},mix:{water:8,krijt:3,keten:{n:4,u:1},glycerine:2}},
      {stof:'zeep en pepermuntolie',hoeveel:'5 mL zeep en 6 druppels pepermuntolie',doe:'Meet 5 mL zeep af in de maatcup. Doe er 6 druppels pepermuntolie bij.',toevoegen:'druppelen',vat:'cup',druppel:'#f3d27a',
        functie:'zeep maakt schuim; pepermunt is de smaakstof',
        wat:'Pepermuntolie is <b>apolair</b>: het lost niet op in water. In zeep wel. De staarten van de zeepmoleculen gaan om de oliemoleculen heen. Zo ontstaan kleine bolletjes: <b>micellen</b>. De koppen zitten aan de buitenkant.',
        cupVoor:{soort:'zeep',h:20},cup:{soort:'zeep',h:22},
        voor:{zeep:9,menthol:3,achter:'#f4eefa'},mix:{zeep:4,micel:3,achter:'#f4eefa'}},
      {stof:'zeepmengsel',hoeveel:'alles uit de maatcup',doe:'Doe de zeep met pepermuntolie bij het krijtmengsel. Roer goed tot een homogene pasta.',toevoegen:'gieten',roeren:true,
        functie:'alles goed verdelen',
        wat:'<b>Homogeen</b> betekent: je ziet geen verschillende stoffen meer. Op deeltjesniveau is het nog steeds een <b>mengsel</b>. Alle stoffen zijn er nog. Er is geen nieuwe stof ontstaan: het is geen reactie.',
        voorspel:{vraag:'Is er bij het mengen een nieuwe stof ontstaan?',opties:['Ja, tandpasta is een nieuwe stof.','Nee, het is een mengsel van alle stoffen.','Alleen het krijt is veranderd.'],goed:1},
        na:{vol:45,soort:'pasta',label:'Homogene tandpasta'},
        voor:{water:8,krijt:3,keten:{n:4,u:1}},mix:{water:7,krijt:3,keten:{n:4,u:1},micel:2,sorbitol:1}},
      {stof:'de tube',hoeveel:'',doe:'Breng de pasta met het cellofaanpapiertje over in de tube. Schrijf de ingrediënten en de houdbaarheidsdatum op het etiket. Houdbaar: ongeveer 2 weken.',vat:'tube',
        functie:'zo werkt het in je mond',
        wat:'Bij het poetsen schuren de <b>krijtkorrels</b> de tandplak weg. De <b>zeep</b> maakt schuim en haalt vet en vuil los. Er zit geen <b>fluoride</b> en geen conserveermiddel in. Gebruik daarom ook gewone tandpasta met fluoride, en maak niet te veel tegelijk.',
        voor:{tand:{p:0}},mix:{tand:{p:1}},tandAnim:true},
    ]},
  haargel:{
    naam:'haargel',titel:'Zelf haargel maken',houdbaar:'ongeveer 1 maand',
    nodig:'maatbeker, bekerglas, roerstaaf, haargelpot',
    stappen:[
      {stof:'water',hoeveel:'50 mL',doe:'Meet 50 mL water af in een maatbeker. Schenk het in het bekerglas.',toevoegen:'gieten',
        functie:'het grootste deel van de gel',
        wat:'Haargel is voor bijna 97% water. Watermoleculen bewegen vrij door elkaar: het is een vloeistof.',
        na:{vol:50,soort:'helder',label:'Water'},voor:{water:16},mix:{water:16}},
      {stof:'gelvormer',hoeveel:'1,5 g',doe:'Doe 1,5 g gelvormer bij het water (1 afgestreken maatlepel van 2,5 mL).',toevoegen:'strooien',
        functie:'verdikker: maakt van water een gel',
        wat:'De gelvormer is een <b>polymeer</b>: het bestaat uit heel lange ketenmoleculen. In het poeder zitten die ketens opgerold als kluwens.',
        voorspel:{vraag:'Wat gaat de gelvormer met het water doen?',opties:['Hij lost op en het blijft dun.','Hij neemt water op en er ontstaat een gel.','Hij zakt naar de bodem.'],goed:1},
        na:{vol:51,soort:'helder',klont:true,label:'Water met korreltjes'},voor:{keten:{n:3,u:0},achter:'#f2f6f8'},mix:{water:12,keten:{n:3,u:.08}}},
      {stof:'roeren',hoeveel:'minstens 5 minuten',doe:'Roer de gelvormer snel door het water, minstens 5 minuten. Klontjes lossen uiteindelijk vanzelf op.',roeren:true,
        functie:'ketens uitrollen',
        wat:'Watermoleculen dringen tussen de ketens. De ketens rollen uit en binden watermoleculen met <b>waterstofbruggen</b>. De lange ketens raken in elkaar verstrikt: een <b>netwerk</b> dat het water vasthoudt. Dat is een <b>gel</b>. Een klontje is aan de buitenkant al gel; daardoor komt het water langzaam bij de binnenkant.',
        na:{vol:51,soort:'gel',label:'Heldere gel'},voor:{water:12,keten:{n:3,u:.08}},mix:{water:16,keten:{n:4,u:1}},rol:true},
      {stof:'kleurstof',hoeveel:'2 druppels (licht) of 4 druppels (donker)',doe:'Doe 2 druppels kleurstof erbij voor een lichte kleur, of 4 voor een donkere kleur. Roer de kleur goed door de gel.',toevoegen:'druppelen',roeren:true,druppel:'#3c6fd1',kiesKleur:true,
        functie:'geeft kleur',
        wat:'De kleurstofmoleculen verspreiden zich tussen de watermoleculen: <b>diffusie</b>. In een gel gaat dat langzaam; roeren helpt. Meer druppels geeft een hogere <b>concentratie</b> en dus een donkerdere kleur.',
        na:{vol:51,soort:'gel',kleur:'#c9dcf6',label:'Gekleurde gel'},voor:{water:12,keten:{n:4,u:1}},mix:{water:12,keten:{n:4,u:1},kleur:{n:4}}},
      {stof:'geurolie',hoeveel:'4 druppels',doe:'Doe 4 druppels geurolie erbij.',toevoegen:'druppelen',druppel:'#f6c3d8',
        functie:'geurstof',
        wat:'Geurstoffen zijn <b>vluchtig</b>: ze verdampen makkelijk. Een deel van de geurmoleculen komt uit de gel in de lucht en zo in je neus.',
        na:{vol:51,soort:'gel',label:'Gel met geur'},voor:{water:12,keten:{n:4,u:1}},mix:{water:12,keten:{n:4,u:1},geur:{n:6}},geurAnim:true},
      {stof:'conserveermiddel',hoeveel:'10 druppels',doe:'Doe 10 druppels conserveermiddel erbij en roer alles goed door.',toevoegen:'druppelen',roeren:true,druppel:'#ffffff',
        functie:'houdt de gel langer goed',
        wat:'In een product met veel water groeien bacteriën en schimmels goed. Het <b>conserveermiddel</b> remt hun groei. Toch is zelfgemaakte gel maar ongeveer een maand houdbaar.',
        na:{vol:51,soort:'gel',label:'Geconserveerde gel'},voor:{water:10,keten:{n:3,u:1},microbe:{n:4}},mix:{water:10,keten:{n:3,u:1},conserv:5,microbe:{n:2,geremd:true}}},
      {stof:'de pot',hoeveel:'',doe:'Doe de gel in de pot en draai de deksel erop. Schrijf de ingrediënten en de houdbaarheidsdatum op het etiket. Houdbaar: ongeveer 1 maand.',vat:'pot',
        functie:'zo werkt het in je haar',
        wat:'Op je haar <b>verdampt</b> het water. De lange ketens blijven achter als een dun laagje tussen de haren. Dat laagje plakt de haren aan elkaar. Daarom wordt gel hard als hij droogt.',
        voor:{haar:{p:0}},mix:{haar:{p:1}},haarAnim:true},
    ]},
};
export const recept=id=>RECEPTEN[id];

const KLEUR={licht:{glas:'#c9dcf6',n:3},donker:{glas:'#8fb1ea',n:7}};
/* De lens-inhoud van een stap. p = voortgang van de animatie (0–1). */
export function lensSpec(b,pr=1){
  const st=RECEPTEN[b.r].stappen[b.stap];
  if(!b.gedaan)return {...st.voor};
  const m=JSON.parse(JSON.stringify(st.mix));
  if(m.tand)m.tand.p=pr;if(m.haar)m.haar.p=pr;
  if(st.rol&&m.keten)m.keten.u=meng(.08,1,zacht(pr));
  if(m.kleur){const k=KLEUR[b.kleur||'licht'];m.kleur={n:k.n,kleur:'#3c6fd1',spreid:zacht(pr)};}
  if(m.geur)m.geur.weg=pr;
  return m;
}
export function glasKleur(b){return KLEUR[b.kleur||'licht'].glas;}

const DUUR=5;
export function voortgang(b,t){return b.gedaan?klem((t-(b.sinds??-99))/DUUR):0;}

export function labelRecept(b){
  const r=RECEPTEN[b.r],st=r.stappen[b.stap];
  return `${r.titel}, stap ${b.stap+1}: ${st.stof}. ${b.gedaan?'Na de stap':'Voor de stap'}: links het glas, rechts ${st.haarAnim?'een schematisch model van haren, gel en verdampend water':'ingezoomd de deeltjes'}.`;
}

export function tekenRecept(b,t=0){
  const r=RECEPTEN[b.r],st=r.stappen[b.stap],pr=voortgang(b,t);
  const kb={...b};
  const spec=lensSpec(kb,pr);
  const titelL=st.vat==='cup'?'In de maatcup':(st.vat==='tube'||st.vat==='pot')&&b.gedaan?'Klaar':'In het glas';
  const titelR=st.tandAnim?'Bij het poetsen':st.haarAnim?'Op je haar (model)':b.gedaan?'Ingezoomd: het mengsel':'Ingezoomd: '+st.stof;
  const defs=`<linearGradient id="r-glas"><stop stop-color="#9abcce"/><stop offset=".07" stop-color="#f8ffff"/><stop offset=".16" stop-color="#dcecf2"/><stop offset=".64" stop-color="#fbffff"/><stop offset=".94" stop-color="#d3e7ed"/><stop offset="1" stop-color="#8fafc3"/></linearGradient>
    <linearGradient id="r-metaal" x2="0" y2="100%"><stop stop-color="#fafcfc"/><stop offset=".38" stop-color="#a8bac2"/><stop offset=".58" stop-color="#eff6f7"/><stop offset="1" stop-color="#6c8597"/></linearGradient>
    <linearGradient id="r-tube"><stop stop-color="#d4e4e6"/><stop offset=".36" stop-color="#fffefa"/><stop offset=".78" stop-color="#edf0ed"/><stop offset="1" stop-color="#a4bdc4"/></linearGradient>
    <linearGradient id="r-krijt" x2="0" y2="100%"><stop stop-color="#f8faf8"/><stop offset=".44" stop-color="#e4e9e4"/><stop offset="1" stop-color="#ccd7d3"/></linearGradient>
    <linearGradient id="r-pasta" x2="0" y2="100%"><stop stop-color="#fffff8"/><stop offset=".6" stop-color="#eae8db"/><stop offset="1" stop-color="#cacdbf"/></linearGradient>
    <linearGradient id="r-gel" x2="0" y2="100%"><stop stop-color="#e5f7f8"/><stop offset=".4" stop-color="#c1e3ee"/><stop offset="1" stop-color="#81bdcf"/></linearGradient>
    <radialGradient id="r-lenslicht" cx="30%" cy="20%" r="80%"><stop stop-color="#fff" stop-opacity=".48"/><stop offset=".76" stop-color="#b6dde7" stop-opacity="0"/><stop offset="1" stop-color="#28576b" stop-opacity=".17"/></radialGradient>
    <linearGradient id="r-water" x2="0" y2="100%"><stop stop-color="#def5fc"/><stop offset=".58" stop-color="#b9e1ef"/><stop offset="1" stop-color="#71b9d1"/></linearGradient>
    <clipPath id="r-lens"><circle cx="${CX}" cy="${CY}" r="${LR}"/></clipPath>`;
  const naam=b.r==='tandpasta'?{keten:'xanthaan'}:{keten:spec.haar?'gelketen':'gelvormer'};
  return `<svg viewBox="0 0 404 298" aria-hidden="true" data-recept="${b.r}" data-stap="${b.stap+1}" data-gedaan="${b.gedaan?1:0}"><defs>${defs}</defs>
    <rect x="3" y="3" width="398" height="292" rx="18" fill="#f3f8fa" stroke="#d3e2e9"/>
    ${tx(88,34,titelL,{b:true,n:16})}${tx(CX,34,titelR,{b:true,n:15})}
    ${glas(kb,st,t,pr)}
    ${p('M146 162L181 137M146 191L184 174','none','#769bab',1.3)}
    <circle cx="${CX}" cy="${CY+2}" r="${LR+5}" fill="#d7e4ea"/>
    <g clip-path="url(#r-lens)">${lens(spec,t)}<circle cx="${CX}" cy="${CY}" r="${LR}" fill="url(#r-lenslicht)"/></g>
    <circle cx="${CX}" cy="${CY}" r="${LR}" fill="none" stroke="${S}" stroke-width="2.1"/>
    ${legenda(spec,naam)}</svg>`;
}
