/* Imaginaire getallen: vermenigvuldigen is rekken en draaien. i is een kwartslag, dus i · i = −1.
   Idee: de video "i × i = −1, but why?" van @soya.science. Tekeningen en teksten zijn eigen werk. */
const U=46,OX=280,OY=260,VAK='var(--green)',AMB='#b45309',INKT='#16233b',ZACHT='#5b6478';
const C=(re,im=0)=>({re,im});
const mul=(a,b)=>C(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re);
const absC=z=>Math.hypot(z.re,z.im);
const argC=z=>Math.atan2(z.im,z.re);
const gelijk=(a,b)=>Math.abs(a.re-b.re)<1e-9&&Math.abs(a.im-b.im)<1e-9;
const I=C(0,1);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=n=>String(n).split('').map(c=>SUP[+c]).join('');
// Een complex getal als tekst: 3 + 2i · −2 − i · i · 0
function cz(z){
  let a=r2(z.re),b=r2(z.im);if(Math.abs(a)<1e-9)a=0;if(Math.abs(b)<1e-9)b=0;
  const im=k=>(Math.abs(k)===1?'':nl(Math.abs(k)))+'i';
  if(b===0)return nl(a);
  if(a===0)return (b<0?'−':'')+im(b);
  return `${nl(a)} ${b<0?'−':'+'} ${im(b)}`;
}
const haak=z=>(z.re!==0&&z.im!==0)||z.re<0||z.im<0?`(${cz(z)})`:cz(z);
const graad=g=>`${nl(Math.round(g))}°`;
// Wat doet vermenigvuldigen met w? In woorden.
function doet(w){
  const r=absC(w),g=argC(w)*180/Math.PI,rek=Math.abs(r-1)<1e-9?'':r>1?`rekt uit met factor ${nl(r2(r))}`:`krimpt met factor ${nl(r2(r))}`;
  if(r<1e-9)return 'maakt alles 0';
  if(Math.abs(g)<1e-9)return rek||'verandert niets';
  const draai=Math.abs(Math.abs(g)-180)<1e-9?'draait een halve slag':Math.abs(Math.abs(g)-90)<1e-9?`draait een kwartslag ${g>0?'linksom':'rechtsom'}`:`draait ${graad(Math.abs(g))} ${g>0?'linksom':'rechtsom'}`;
  return rek?`${draai} en ${rek}`:draai;
}

/* ---------- het beeld: het complexe vlak ----------
   o.s     schaal (1 = 46 px per eenheid)
   o.T     de getallenlijn na vermenigvuldigen met T (null = geen getallenlijn)
   o.spook de getallenlijn vóór de laatste stap (licht)
   o.raster het hele vlak na vermenigvuldigen met deze T
   o.bogen [{a, w, t, tekst, stippel}] de baan van punt a bij vermenigvuldigen met w (t = deel van de baan)
   o.punten [{z, t, kleur, hulp}]  o.kop  tekst bovenin  o.handle [x,y] */
function vlak(o={}){
  const s=o.s||1,u=U*s,X=x=>OX+u*x,Y=y=>OY-u*y;
  let g=`<defs><marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${AMB}"/></marker>
    <clipPath id="kader"><rect x="6" y="6" width="548" height="508"/></clipPath></defs><rect x="0" y="0" width="560" height="520" fill="#fff"/>`;
  const nx=Math.floor(270/u),ny=Math.floor(254/u);
  for(let k=-nx;k<=nx;k++)g+=`<line x1="${X(k)}" y1="6" x2="${X(k)}" y2="514" stroke="#e5e9f0"/>`;
  for(let k=-ny;k<=ny;k++)g+=`<line x1="6" y1="${Y(k)}" x2="554" y2="${Y(k)}" stroke="#e5e9f0"/>`;
  g+=`<line x1="8" y1="${OY}" x2="552" y2="${OY}" stroke="#8a94a6" stroke-width="1.6"/><line x1="${OX}" y1="8" x2="${OX}" y2="512" stroke="#8a94a6" stroke-width="1.6"/>`;
  for(let k=-nx;k<=nx;k++)if(k)g+=`<text x="${X(k)}" y="${OY+19}" font-size="13" text-anchor="middle" fill="${ZACHT}">${nl(k)}</text>`;
  for(let k=-ny;k<=ny;k++)if(k)g+=`<text x="${OX-7}" y="${Y(k)+4}" font-size="13" text-anchor="end" fill="${ZACHT}">${k===1?'i':k===-1?'−i':nl(k)+'i'}</text>`;
  g+=`<text x="550" y="${OY-8}" font-size="13" text-anchor="end" fill="${ZACHT}">reëel</text><text x="${OX+8}" y="${o.kop?76:22}" font-size="13" fill="${ZACHT}">imaginair</text>`;
  g+='<g clip-path="url(#kader)">';
  if(o.raster){const T=o.raster,m=8;
    for(let k=-m;k<=m;k++){const a=mul(T,C(k,-m)),b=mul(T,C(k,m)),c=mul(T,C(-m,k)),d=mul(T,C(m,k));
      g+=`<line x1="${X(a.re)}" y1="${Y(a.im)}" x2="${X(b.re)}" y2="${Y(b.im)}" style="stroke:${VAK}" stroke-opacity="${k?.22:.45}"/><line x1="${X(c.re)}" y1="${Y(c.im)}" x2="${X(d.re)}" y2="${Y(d.im)}" style="stroke:${VAK}" stroke-opacity="${k?.22:.45}"/>`;}}
  const lijn=(T,licht)=>{const a=mul(T,C(-9)),b=mul(T,C(9));let h=`<line x1="${X(a.re)}" y1="${Y(a.im)}" x2="${X(b.re)}" y2="${Y(b.im)}" stroke="${INKT}" stroke-width="2.4" ${licht?'stroke-opacity=".18"':''}/>`;
    const r=klem(.42*u*absC(T),4,12);
    for(let k=-4;k<=4;k++){const z=mul(T,C(k)),kl=k===1;
      h+=licht?`<circle cx="${X(z.re)}" cy="${Y(z.im)}" r="${r}" fill="${INKT}" fill-opacity=".14"/>`
        :`<circle cx="${X(z.re)}" cy="${Y(z.im)}" r="${r}" ${kl?`style="fill:${VAK}"`:`fill="${INKT}"`} stroke="#fff" stroke-width="1.5"/>`+(r>=9||k===0||kl?`<text x="${X(z.re)}" y="${Y(z.im)+4.5}" font-size="${r>=9?13:11}" font-weight="700" text-anchor="middle" fill="#fff">${nl(k)}</text>`:'');}
    return h;};
  if(o.spook)g+=lijn(o.spook,true);
  if(o.T)g+=lijn(o.T,false);
  (o.bogen||[]).forEach(b=>{const r=absC(b.w),th=argC(b.w),t=b.t??1,n=40,pts=[];
    for(let i=0;i<=n;i++){const q=t*i/n,f=C(r**q*Math.cos(th*q),r**q*Math.sin(th*q)),z=mul(b.a,f);pts.push([X(z.re),Y(z.im)]);}
    // de pijlpunt stopt net voor het bolletje, zodat het getal leesbaar blijft
    const eind=pts.at(-1);while(pts.length>2&&Math.hypot(pts.at(-1)[0]-eind[0],pts.at(-1)[1]-eind[1])<14)pts.pop();
    if(t>0&&pts.length>1)g+=`<polyline points="${pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${AMB}" stroke-width="3" ${b.stippel?'stroke-dasharray="7 6"':''} marker-end="url(#pijl)"/>`;
    if(b.tekst&&t>=1){const q=.5,f=C(r**q*Math.cos(th*q)*1.18,r**q*Math.sin(th*q)*1.18),m=mul(b.a,f);
      g+=`<text x="${X(m.re)}" y="${Y(m.im)+5}" font-size="16" font-weight="700" text-anchor="middle" fill="${AMB}" paint-order="stroke" stroke="#fff" stroke-width="4">${b.tekst}</text>`;}});
  (o.punten||[]).forEach(p=>{const kl=p.kleur||VAK;
    if(p.hulp)g+=`<polyline points="${X(0)},${Y(p.z.im)} ${X(p.z.re)},${Y(p.z.im)} ${X(p.z.re)},${Y(0)}" fill="none" stroke="${ZACHT}" stroke-dasharray="5 5"/>`;
    g+=`<circle cx="${X(p.z.re)}" cy="${Y(p.z.im)}" r="${p.leeg?9:8}" ${p.leeg?`fill="#fff" stroke-width="3" style="stroke:${kl}"`:`style="fill:${kl}"`}/>`;
    if(p.t){const dx=p.links?-12:12;g+=`<text x="${X(p.z.re)+dx}" y="${Y(p.z.im)-12}" font-size="17" font-weight="700" text-anchor="${p.links?'end':'start'}" style="fill:${kl}" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(p.t)}</text>`;}});
  g+='</g>';
  if(o.handle){const [x,y]=o.handle,pt=cz(C(x,y));g+=`<circle class="handle" data-k="p" cx="${X(x)}" cy="${Y(y)}" r="13" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${x}" aria-valuetext="punt ${pt}" aria-label="Punt, nu op ${pt}. Verplaats met de pijltjes."/>`;}
  if(o.kop){const b=Math.min(520,32+o.kop.length*13);g+=`<rect x="14" y="14" width="${b}" height="44" rx="10" fill="#fff" stroke="#d6dde8"/><text x="30" y="45" font-size="24" font-weight="700" fill="${INKT}">${esc(o.kop)}</text>`;}
  return {svg:g,vb:'0 0 560 520',alt:o.alt||'Het complexe vlak',venster:{x0:-5,x1:5,y0:-5,y1:5},omzet:(sx,sy)=>[(sx-OX)/u,(OY-sy)/u]};
}
// Vier punten 1, i, −1, −i op een cirkel; rest = aantal kwartslagen dat getoond wordt.
function machtBeeld(rest,kop){
  const pts=[[C(1),'1'],[I,'i'],[C(-1),'−1'],[C(0,-1),'−i']].map(([z,t],k)=>({z,t:`i${sup(k)} = ${t}`,kleur:k===rest%4&&rest!=null?VAK:INKT,links:k===2}));
  const bogen=[];if(rest)for(let k=0;k<rest;k++){const a=[C(1),I,C(-1),C(0,-1)][k%4];bogen.push({a,w:I,tekst:'¼'});}
  return vlak({s:3,punten:pts,bogen,kop,alt:`Kwartslagen: 1, i, −1, −i${rest!=null?`; ${rest} kwartslag${rest===1?'':'en'} gedraaid`:''}`});
}

/* ---------- Oefenen ---------- */
const VELDEN=z=>[{l:'reëel deel',a:z.re,toon:nl(z.re)},{l:'imaginair deel (het getal voor i)',a:z.im,toon:nl(z.im)}];
const ZET='Vul twee getallen in: het reële deel en het getal voor i. Bij −3i is het reële deel 0.';
function vRek(){
  const w=kies([2,3,-1,-2,.5,-.5]),a=kies([-4,-3,-2,-1,1,2,3,4].filter(k=>Math.abs(k*w)<=5&&Number.isInteger(k*w)));
  const r=Math.abs(w),rek=r===1?'':r>1?` en uitrekken: alles ${nl(r)} keer zo ver van 0`:` en krimpen: alles ${nl(r)} keer zo ver van 0`;
  const goed=w>0?(r>1?`Uitrekken: alles komt ${nl(r)} keer zo ver van 0`:`Krimpen: alles komt ${nl(r)} keer zo ver van 0`):`Een halve slag om 0${rek}`;
  const ander=w>0?`Een halve slag om 0${r===1?'':r>1?` en uitrekken: alles ${nl(r)} keer zo ver van 0`:` en krimpen: alles ${nl(r)} keer zo ver van 0`}`:(r===1?'Niets: alles blijft staan':r>1?`Uitrekken: alles komt ${nl(r)} keer zo ver van 0`:`Krimpen: alles komt ${nl(r)} keer zo ver van 0`);
  const uit=a*w;
  return {tag:'rekken en omdraaien',ask:`Je vermenigvuldigt de hele getallenlijn met ${nl(w)}.`,big:`Waar komt ${nl(a)} terecht?`,cap:[`Keer ${nl(w)}`,'Kijk waar het oranje omcirkelde getal heen gaat.'],
    scene:fa=>fa>=2?vlak({T:C(w),spook:C(1),bogen:[{a:C(a),w:C(w)}],kop:`${nl(a)} × ${nl(w)} = ${nl(uit)}`,alt:`De getallenlijn na keer ${nl(w)}: ${nl(a)} komt op ${nl(uit)}`})
      :vlak({T:C(1),punten:[{z:C(a),leeg:true,kleur:AMB}],kop:`${nl(a)} × ${nl(w)} = ?`,alt:`De getallenlijn met ${nl(a)} omcirkeld`}),
    steps:[{t:`Wat doet keer ${nl(w)}?`,tussen:true,type:'keuze',hint:w>0?'Een positief getal draait niets. Groter dan 1 rekt uit, kleiner dan 1 krimpt.':'Een negatief getal draait de lijn een halve slag om 0.',
        opts:hussel([{t:goed,ok:true},{t:ander,f:w>0?'Een positief getal draait de lijn niet.':'Keer een negatief getal draait de lijn een halve slag.'},{t:'Een kwartslag om 0',f:'Een kwartslag krijg je pas bij keer i. Bij gewone getallen blijft de lijn liggen.'}]),uit:goed+'.'},
      {t:`Waar komt ${nl(a)} terecht?`,type:'getal',hint:`Reken ${nl(a)} × ${nl(w)}.`,velden:[{l:'uitkomst',a:uit}],
        diag:[[-uit,'Let op het teken. Keer een negatief getal draait de lijn een halve slag.'],[a+w,'Je telde op. Vermenigvuldig.']].filter(d=>d[0]!==uit),tip:`${nl(a)} × ${nl(w)}`,uit:`${nl(a)} × ${nl(w)} = ${nl(uit)}`}],
    res:`${nl(a)} × ${nl(w)} = ${nl(uit)}`};
}
function vKwart(){
  const k=kies([-4,-3,-2,-1,1,2,3,4]),z=Math.random()<.5?C(k):C(0,k),r=mul(z,I);
  return {tag:'keer i',ask:'Vermenigvuldigen met i is een kwartslag draaien om 0.',big:`${cz(z)} · i = ?`,cap:['Keer i','Het punt draait een kwartslag om 0.'],
    scene:fa=>vlak({punten:[{z,t:cz(z),kleur:fa>=2?INKT:VAK},...(fa>=2?[{z:r,t:cz(r)}]:[])],bogen:fa>=2?[{a:z,w:I,tekst:'¼'}]:[],alt:fa>=2?`${cz(z)} draait naar ${cz(r)}`:`Het punt ${cz(z)}`}),
    steps:[{t:'Welke kant draait keer i op?',tussen:true,type:'keuze',hint:'Denk aan 1 · i = i: de 1 gaat van rechts naar boven.',
        opts:hussel([{t:'Een kwartslag linksom (tegen de klok in)',ok:true},{t:'Een kwartslag rechtsom (met de klok mee)',f:'Dat is keer −i. Bij keer i gaat 1 naar boven, naar i.'},{t:'Een halve slag',f:'Een halve slag is keer −1, dus twee keer keer i.'}]),uit:'Keer i draait een kwartslag linksom.'},
      {t:'Waar komt het punt terecht?',type:'getal',hint:ZET,velden:VELDEN(r),
        diagFn:w=>w[0]===-r.re&&w[1]===-r.im?'Je draaide de verkeerde kant op. Keer i draait linksom.':w[0]===-z.re&&w[1]===-z.im?'Dat is een halve slag. Keer i is maar een kwartslag.':w[0]===z.im&&w[1]===z.re&&!gelijk(z,C(z.im,z.re))?'Een kwartslag verandert ook een teken. Kijk in het beeld: waar komt het punt?':'',
        tip:z.im===0?`${nl(k)} ligt op de reële as. Na een kwartslag linksom ligt het op de imaginaire as.`:`${cz(z)} ligt op de imaginaire as. Na een kwartslag linksom ligt het op de reële as.`,uit:`${cz(z)} · i = ${cz(r)}`}],
    res:`${cz(z)} · i = ${cz(r)}`};
}
const MACHT=[['1',C(1)],['i',I],['−1',C(-1)],['−i',C(0,-1)]];
function vMacht(){
  const n=rnd(2,23),hr=Math.floor(n/4),rest=n%4;
  return {tag:'machten van i',ask:`i${sup(n)} betekent ${n} keer vermenigvuldigen met i: ${n} kwartslagen.`,big:`Hoeveel is i${sup(n)}?`,cap:['Machten van i','Vier kwartslagen is een heel rondje.'],
    scene:fa=>machtBeeld(fa>=2?rest:null,fa>=2?`i${sup(n)} = ${MACHT[rest][0]}`:`i${sup(n)} = ?`),
    steps:[{t:'Hoeveel kwartslagen blijven er over?',tussen:true,type:'getal',hint:`Vier kwartslagen is een heel rondje. Deel ${n} door 4. De rest telt.`,velden:[{l:'rest',a:rest}],
        diag:hr!==rest?[[hr,'Dat is het aantal hele rondjes. Hoeveel kwartslagen blijven er daarna over?']]:[],tip:`${n} : 4 = ${hr} rest ${rest}`,uit:`${n} = ${hr} × 4 + ${rest}. Er blijven ${rest} kwartslagen over.`},
      {t:`Kies de uitkomst van i${sup(n)}`,type:'keuze',hint:'0 kwartslagen: 1. 1 kwartslag: i. 2 kwartslagen: −1. 3 kwartslagen: −i.',
        opts:hussel(MACHT.map(([t],k)=>({t,ok:k===rest,f:`Na ${rest} kwartslag${rest===1?'':'en'} sta je ergens anders. Tel in het beeld vanaf 1.`}))),uit:`i${sup(n)} = i${sup(rest)} = ${MACHT[rest][0]}`}],
    res:`i${sup(n)} = ${MACHT[rest][0]}`};
}
function vVlak(){
  let a=rnd(-4,4),b=kies([-4,-3,-2,-1,1,2,3,4]);if(a===b)a=a===4?-3:a+1;
  const z=C(a,b);
  if(Math.random()<.55)return {tag:'punt zetten',ask:'Het reële deel gaat naar rechts (of links). Het imaginaire deel gaat omhoog (of omlaag).',big:`Zet het punt op ${cz(z)}.`,cap:['Punten in het vlak',`${cz(z)}: reëel deel ${nl(a)}, imaginair deel ${nl(b)}`],
    scene:fa=>vlak({punten:[{z,t:cz(z),hulp:true}],alt:`Het punt ${cz(z)}`}),
    steps:[{t:`Sleep het punt naar ${cz(z)}`,type:'teken',hint:'Sleep het blauwe punt. Met het toetsenbord: Tab naar het punt en dan de pijltjes.',
      tk:{start:[0,0],doel:[a,b]},beeld:([x,y])=>vlak({handle:[x,y],alt:`Sleep het punt naar ${cz(z)}`}),
      fout:([x,y])=>x===b&&y===a?'Je hebt de twee delen verwisseld. Het reële deel gaat opzij, het imaginaire deel omhoog of omlaag.':x===a&&y===-b?'Let op het teken van het imaginaire deel. Plus is omhoog, min is omlaag.':x===-a&&y===b?'Let op het teken van het reële deel. Min is naar links.':`Ga ${nl(Math.abs(a))} naar ${a<0?'links':'rechts'} en ${nl(Math.abs(b))} naar ${b<0?'beneden':'boven'}.`,
      uit:`${cz(z)} ligt ${nl(Math.abs(a))} naar ${a<0?'links':'rechts'} en ${nl(Math.abs(b))} naar ${b<0?'beneden':'boven'}.`}],res:`punt ${cz(z)}`};
  return {tag:'punt aflezen',ask:'Lees het blauwe punt af. Het reële deel lees je opzij af, het imaginaire deel omhoog of omlaag.',big:'Welk getal is dit punt?',cap:['Punten in het vlak','Elk punt is een complex getal a + bi.'],
    scene:fa=>vlak({punten:[{z,t:fa>=1?cz(z):'?',hulp:fa>=1}],alt:fa>=1?`Het punt ${cz(z)}`:'Een punt in het vlak'}),
    steps:[{t:'Welk getal is het?',type:'getal',hint:ZET,velden:VELDEN(z),diagFn:w=>w[0]===b&&w[1]===a?'Je hebt de twee delen verwisseld. Opzij is het reële deel, omhoog of omlaag het imaginaire deel.':'',tip:'Tel de hokjes vanaf 0.',uit:`Het punt is ${cz(z)}.`}],res:`punt ${cz(z)}`};
}
function vKeerI(){
  const a=kies([-3,-2,-1,1,2,3]),b=kies([-3,-2,-1,1,2,3]),z=C(a,b),r=mul(z,I);
  return {tag:'keer i in het vlak',ask:`Vermenigvuldig ${cz(z)} met i.`,big:`${haak(z)} · i = ?`,cap:['Keer i','Elk punt draait een kwartslag linksom.'],
    scene:fa=>vlak({punten:[{z,t:cz(z),kleur:fa>=1?INKT:VAK},...(fa>=1?[{z:r,t:fa>=2?cz(r):'?'}]:[])],bogen:fa>=1?[{a:z,w:I,tekst:'¼'}]:[],alt:fa>=2?`${cz(z)} draait naar ${cz(r)}`:`Het punt ${cz(z)}`}),
    steps:[{t:'Draai het punt een kwartslag linksom',tussen:true,type:'teken',hint:'Sleep het punt. Kijk naar de lijn van 0 naar het punt: die draait een kwartslag tegen de klok in.',
        tk:{start:[a,b],doel:[r.re,r.im]},beeld:([x,y])=>vlak({punten:[{z,t:cz(z),kleur:INKT}],handle:[x,y],alt:`Draai ${cz(z)} een kwartslag linksom`}),
        fout:([x,y])=>x===b&&y===-a?'Dat is rechtsom. Keer i draait tegen de klok in.':x===-a&&y===-b?'Dat is een halve slag. Keer i is maar een kwartslag.':'Het punt blijft even ver van 0. De lijn van 0 naar het punt draait 90°.',uit:`Na een kwartslag ligt het punt op ${cz(r)}.`},
      {t:'Schrijf de uitkomst op',type:'getal',hint:`Of reken: i · (a + bi) = ai + bi². Omdat i² = −1 wordt dat −b + ai.`,velden:VELDEN(r),
        diagFn:w=>w[0]===b&&w[1]===-a?'Dat is keer −i: rechtsom. Keer i draait linksom.':w[0]===b&&w[1]===a?'Je vergat dat i² = −1. Het teken van het reële deel klopt niet.':w[0]===-a&&w[1]===-b?'Dat is een halve slag (keer −1).':'',
        tip:`i · ${haak(z)} = ${nl(a)}i ${b<0?'−':'+'} ${nl(Math.abs(b))}i² = ${cz(r)}`,uit:`${haak(z)} · i = ${cz(r)}`}],
    res:`${haak(z)} · i = ${cz(r)}`};
}
const EPI=C(1,1);
function vEenPlusI(){
  let a=rnd(-2,2),b=rnd(-2,2);if(!a&&!b)a=1;if(Math.random()<.2){a=1;b=1;}
  const z=C(a,b),iz=mul(z,I),r=mul(z,EPI);
  return {tag:'keer 1 + i',ask:'Vermenigvuldigen met 1 + i draait én rekt.',big:`${haak(z)} · (1 + i) = ?`,cap:['Keer 1 + i','Draaien en rekken tegelijk.'],
    scene:fa=>vlak({punten:[{z,t:cz(z),kleur:fa>=2?INKT:VAK},...(fa>=2?[{z:r,t:cz(r)}]:[])],bogen:fa>=2?[{a:z,w:EPI,tekst:'45°'}]:[],alt:fa>=2?`${cz(z)} draait 45° en rekt naar ${cz(r)}`:`Het punt ${cz(z)}`}),
    steps:[{t:'Wat doet keer (1 + i)?',tussen:true,type:'keuze',hint:'Het punt 1 + i ligt 45° boven de reële as, op afstand √2 ≈ 1,41 van 0.',
        opts:hussel([{t:'Draaien over 45° en rekken met factor 1,41',ok:true},{t:'Een kwartslag draaien',f:'Een kwartslag is keer i. 1 + i ligt maar half zo hoog gedraaid.'},{t:'Rekken met factor 2, zonder draaien',f:'1 + i ligt niet op de reële as, dus het draait wel.'},{t:'Draaien over 45°, zonder rekken',f:'1 + i ligt verder dan 1 van 0: √(1² + 1²) ≈ 1,41.'}]),uit:'Keer (1 + i) draait 45° linksom en rekt met factor √2 ≈ 1,41.'},
      {t:'Reken de uitkomst uit',type:'getal',hint:`(1 + i) · z = z + i · z. Je weet: i · ${haak(z)} = ${cz(iz)}. Tel ${haak(z)} en ${haak(iz)} op.`,velden:VELDEN(r),
        diagFn:w=>w[0]===a+b&&w[1]===a-b&&a!==b?'Kijk naar de i². Omdat i² = −1 komt er een min bij het reële deel.':w[0]===iz.re&&w[1]===iz.im?'Dat is alleen i · z. Tel z er nog bij op.':'',
        tip:`${haak(z)} + ${haak(iz)}`,uit:`${haak(z)} · (1 + i) = ${haak(z)} + ${haak(iz)} = ${cz(r)}`}],
    res:`${haak(z)} · (1 + i) = ${cz(r)}`};
}
const LEVELS=[
  {id:1,title:'Rekken en omdraaien',desc:'Keer een gewoon getal: de getallenlijn rekt, krimpt of draait een halve slag.',ex:'3 × −2 = −6',maak:vRek},
  {id:2,title:'Keer i: een kwartslag',desc:'Vermenigvuldigen met i draait een kwartslag linksom.',ex:'2 · i = 2i',maak:vKwart},
  {id:3,title:'Machten van i',desc:'Tel de kwartslagen. Vier kwartslagen is een heel rondje.',ex:'i² = −1 · i⁴ = 1',maak:vMacht},
  {id:4,title:'Punten in het vlak',desc:'Elk punt is een getal a + bi. Zet een punt en lees een punt af.',ex:'3 + 2i',maak:vVlak},
  {id:5,title:'Keer i in het vlak',desc:'Elk punt draait een kwartslag. Reken het ook uit met i² = −1.',ex:'(3 + 2i) · i = −2 + 3i',maak:vKeerI},
  {id:6,title:'Keer 1 + i',desc:'Draaien over 45° en rekken met 1,41 tegelijk.',ex:'(1 + i)(1 + i) = 2i',maak:vEenPlusI},
  {id:7,title:'Alles door elkaar',desc:'Eerst zelf kiezen wat er gebeurt. Dan rekenen.',ex:'mix',maak:()=>kies([vRek,vKwart,vMacht,vKeerI,vEenPlusI])()},
];
const startBeeld=()=>vlak({T:I,spook:C(1),bogen:[{a:C(1),w:I},{a:C(3),w:I,tekst:'¼ slag'}],kop:'i × i = −1. Waarom?',alt:'De getallenlijn is een kwartslag gedraaid: 1 staat nu op i'});

/* ---------- Vrij proberen ---------- */
const PRESETS=[['2',C(2)],['½',C(.5)],['−1',C(-1)],['i',I],['−i',C(0,-1)],['1 + i',EPI],['2i',C(0,2)],['Zelf kiezen',null]];
const STIL=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}})();
let V=(()=>{const v=lees('vrij',null);return v&&Number.isInteger(v.p)&&v.p>=0&&v.p<PRESETS.length?v:{p:3,a:1,b:1,raster:false};})();
let VT=C(1),VSPOOK=null,VBOOG=null,VHIST=[],VGRAAD=0,VANIM=null,VPAUZE=false;
const vrijW=()=>PRESETS[V.p][1]||C(V.a,V.b);
function vrijBeeld(T=VT,boog=VBOOG){
  toon(vlak({T,spook:VSPOOK,raster:V.raster?T:null,bogen:boog?[boog]:[],alt:`De getallenlijn: de blauwe 1 staat op ${cz(T)}`}));
}
function vrijTekst(){
  const w=vrijW();
  if($('#wdoet'))$('#wdoet').textContent=`Keer ${cz(w)} ${doet(w)}.`;
  if($('#wform'))$('#wform').textContent=`Je getal: ${cz(w)}`;
  const kort=VHIST.length>6?['…',...VHIST.slice(-6)]:VHIST;
  caption(VHIST.length?esc(`1 × ${kort.join(' × ')} = ${cz(VT)}`):'1',`De blauwe 1 staat nu op ${esc(cz(VT))}.`);
  const rw=(a,b)=>`<tr><td>${a}</td><td>${esc(b)}</td></tr>`;
  if($('#vtab'))$('#vtab').innerHTML=rw('Vermenigvuldigd met',VHIST.length?kort.join(' × '):'nog niets')+rw('De 1 staat op',cz(VT))+rw('Samen gedraaid',graad(VGRAAD))+rw('Afstand tot 0',nl(r2(absC(VT))));
  // voorspellen: waar komt de 1?
  const sel=$('#vpred');if(!sel)return;
  const goed=mul(VT,w),kand=[goed,mul(VT,C(w.re,-w.im)),mul(VT,C(-w.re,-w.im)),mul(VT,C(absC(w)))],gezien=new Set(),opts=[];
  for(const z of kand){const t=cz(z);if(!gezien.has(t)){gezien.add(t);opts.push(t);}}
  sel.innerHTML=`<option value="">Waar komt de blauwe 1 terecht?</option>`+hussel(opts).map(t=>`<option value="${esc(t)}">Op ${esc(t)}</option>`).join('');
}
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een getal en druk op <b>Vermenigvuldig</b>. Alle getallen op de lijn worden met dat getal vermenigvuldigd. Kijk hoe de lijn rekt en draait. Druk nog eens: dan vermenigvuldig je opnieuw. Probeer i twee keer, en daarna vier keer.</p>','Kies een getal en vermenigvuldig de hele getallenlijn ermee.')}
    <div class="pick"><h3 id="wlbl">Vermenigvuldig met</h3>
      <div class="actions" role="group" aria-labelledby="wlbl">${PRESETS.map((p,i)=>`<button type="button" class="chipbtn" data-p="${i}" aria-pressed="${V.p===i}">${p[0]}</button>`).join('')}</div>
      ${V.p===PRESETS.length-1?`<p class="small">Je getal is a + bi. Kies a en b.</p>${schuif('a','a',-2,2,.5,V.a)}${schuif('b','b',-2,2,.5,V.b)}<p class="formule" id="wform"></p>`:''}
      <p class="hand" id="wdoet"></p></div>
    <label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"></select>
    <div class="actions"><button type="button" class="btn" id="vkeer">Vermenigvuldig</button><button type="button" class="btn sec" id="vpauze" aria-pressed="${VPAUZE}">${VPAUZE?'Verder':'Pauzeren'}</button><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>
    <div class="actions"><button type="button" class="chipbtn" id="vraster" aria-pressed="${V.raster}">Toon het hele vlak</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{V.p=+b.dataset.p;bewaar('vrij',V);renderVrij();$(`[data-p="${V.p}"]`)?.focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;$('#o_'+k).textContent=nl(+s.value);bewaar('vrij',V);
    $('#vkeer').disabled=absC(vrijW())<1e-9||!!VANIM;vrijTekst();});
  $('#vkeer').onclick=vermenigvuldig;
  $('#vkeer').disabled=absC(vrijW())<1e-9||!!VANIM;
  $('#vpauze').onclick=()=>{VPAUZE=!VPAUZE;$('#vpauze').setAttribute('aria-pressed',String(VPAUZE));$('#vpauze').textContent=VPAUZE?'Verder':'Pauzeren';};
  $('#vreset').onclick=()=>{if(VANIM){cancelAnimationFrame(VANIM);VANIM=null;}VT=C(1);VSPOOK=null;VBOOG=null;VHIST=[];VGRAAD=0;$('#vfb').className='fb';$('#vfb').textContent='';$('#vkeer').disabled=absC(vrijW())<1e-9;vrijBeeld();vrijTekst();};
  $('#vraster').onclick=()=>{V.raster=!V.raster;bewaar('vrij',V);$('#vraster').setAttribute('aria-pressed',String(V.raster));if(!VANIM)vrijBeeld();};
  if(!VANIM)vrijBeeld();vrijTekst();
}
function vermenigvuldig(){
  const w=vrijW();if(absC(w)<1e-9||VANIM)return;
  const voorspel=$('#vpred').value,van=VT,doel=mul(VT,w),r=absC(w),th=argC(w),duur=STIL?0:1600;
  VSPOOK=van;$('#vkeer').disabled=true;
  let vorige=null,tijd=0;
  const klaar=()=>{VANIM=null;VT=doel;VBOOG={a:van,w};VHIST.push(haak(w));VGRAAD+=th*180/Math.PI;
    if(TAB!=='vrij')return;
    vrijBeeld();vrijTekst();$('#vkeer').disabled=false;
    const fb=$('#vfb');fb.className='fb info';
    fb.textContent=`Keer ${cz(w)} ${doet(w)}. De blauwe 1 staat nu op ${cz(doel)}.`+(voorspel?(voorspel===cz(doel)?' Je voorspelling klopt.':' Je voorspelling klopte niet.'):'');};
  const frame=ts=>{
    if(TAB!=='vrij'){VANIM=null;klaar();return;}
    if(vorige!=null&&!VPAUZE)tijd+=ts-vorige;vorige=ts;
    const t=duur?Math.min(1,tijd/duur):1,f=C(r**t*Math.cos(th*t),r**t*Math.sin(th*t));
    vrijBeeld(mul(van,f),{a:van,w,t});
    if(t<1)VANIM=requestAnimationFrame(frame);else klaar();};
  if(!duur){VANIM=null;klaar();return;}
  VANIM=requestAnimationFrame(frame);
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Wat is i?',s:[
    {t:'Keer 2',p:'Vermenigvuldig je alle getallen met 2, dan komt elk getal <b>twee keer zo ver</b> van 0. 1 gaat naar 2 en −2 gaat naar −4. <b>0 blijft staan.</b> De getallenlijn rekt uit.',sc:()=>vlak({T:C(2),spook:C(1),bogen:[{a:C(1),w:C(2)}],kop:'1 × 2 = 2',alt:'De getallenlijn rekt uit: 1 gaat naar 2'})},
    {t:'Keer ½',p:'Keer ½ werkt andersom: elk getal komt <b>half zo ver</b> van 0. De getallenlijn krimpt. 0 blijft weer staan.',sc:()=>vlak({T:C(.5),spook:C(1),bogen:[{a:C(4),w:C(.5)}],kop:'4 × ½ = 2',alt:'De getallenlijn krimpt: 4 gaat naar 2'})},
    {t:'Keer −1',p:'Keer −1 maakt van 1 het getal −1, en van 3 het getal −3. Je kunt dat zien als een <b>halve slag</b> om 0: de hele lijn draait om. De afstand tot 0 blijft gelijk.',sc:()=>vlak({T:C(-1),spook:C(1),bogen:[{a:C(1),w:C(-1)},{a:C(3),w:C(-1),tekst:'½ slag'}],kop:'1 × (−1) = −1',alt:'De getallenlijn draait een halve slag: 1 gaat naar −1'})},
    {t:'Wat keer zichzelf is −1?',p:'We zoeken een getal dat je <b>twee keer</b> doet en dat dan een halve slag geeft. Twee keer hetzelfde, samen een halve slag. Dat is twee keer een <b>kwartslag</b>!',sc:()=>vlak({T:C(1),bogen:[{a:C(1),w:I,stippel:true,tekst:'¼'},{a:I,w:I,stippel:true,tekst:'¼'}],kop:'? × ? = −1',alt:'Twee kwartslagen van 1 via boven naar −1'})},
    {t:'Een kwartslag: i',p:'Draai de getallenlijn een <b>kwartslag linksom</b> (tegen de klok in). De 1 komt recht boven 0. Dat punt heet <b>i</b>. Vermenigvuldigen met i is dus een kwartslag draaien.',sc:()=>vlak({T:I,spook:C(1),bogen:[{a:C(1),w:I},{a:C(3),w:I,tekst:'¼ slag'}],kop:'1 × i = i',alt:'De getallenlijn draait een kwartslag: 1 gaat naar i'})},
    {t:'i × i = −1',p:'Doe het nog een keer. Na twee kwartslagen ligt de 1 op −1. Dus <b>i × i = −1</b>, ofwel <b>i² = −1</b>. Het getal i heet het <b>imaginaire</b> getal: het denkbeeldige getal.',sc:()=>vlak({T:C(-1),spook:I,bogen:[{a:C(1),w:I,tekst:'¼'},{a:I,w:I,tekst:'¼'}],kop:'i × i = −1',alt:'Twee kwartslagen: 1 gaat via i naar −1'})}]},
  {n:'Het complexe vlak',s:[
    {t:'Elk punt is een getal',p:'De getallenlijn kan nu draaien. Daarom gebruiken we het <b>hele vlak</b>. Naar rechts staan de gewone getallen: de <b>reële</b> getallen. Omhoog staan i, 2i, 3i: de <b>imaginaire</b> getallen.',sc:()=>vlak({raster:C(1),punten:[{z:C(1),t:'1'},{z:I,t:'i'},{z:C(0,2),t:'2i'},{z:C(3),t:'3'}],alt:'Het vlak met de punten 1, 3, i en 2i'})},
    {t:'Het getal a + bi',p:'Het punt 3 + 2i ligt 3 naar rechts en 2 omhoog. 3 is het <b>reële deel</b>. 2 is het <b>imaginaire deel</b>. Zo\'n getal heet een <b>complex getal</b>.',sc:()=>vlak({punten:[{z:C(3,2),t:'3 + 2i',hulp:true},{z:C(-2,-1),t:'−2 − i',hulp:true,links:true}],alt:'De punten 3 + 2i en −2 − i'})},
    {t:'Keer i draait elk punt',p:'(3 + 2i) · i = 3i + 2i². Omdat i² = −1 is dat 3i − 2 = <b>−2 + 3i</b>. In het beeld zie je hetzelfde: het punt draait een <b>kwartslag</b> om 0.',sc:()=>vlak({punten:[{z:C(3,2),t:'3 + 2i',kleur:INKT},{z:C(-2,3),t:'−2 + 3i',links:true}],bogen:[{a:C(3,2),w:I,tekst:'¼'}],alt:'3 + 2i draait een kwartslag naar −2 + 3i'})},
    {t:'Keer 1 + i',p:'Keer 1 + i draait elk punt <b>45°</b> en zet het <b>1,41 keer</b> zo ver van 0. Waarom 1,41? Het punt 1 + i ligt op afstand √(1² + 1²) = √2 ≈ 1,41 van 0.',sc:()=>vlak({T:EPI,spook:C(1),bogen:[{a:C(1),w:EPI,tekst:'45°'}],kop:'1 × (1 + i) = 1 + i',alt:'De getallenlijn draait 45° en rekt: 1 gaat naar 1 + i'})},
    {t:'Nog een keer keer 1 + i',p:'(1 + i)(1 + i) = 1 + i + i + i² = 1 + 2i − 1 = <b>2i</b>. Klopt dat met het beeld? Twee keer 45° is 90°, en 1,41 × 1,41 = 2. Ja: de 1 ligt nu op 2i.',sc:()=>vlak({T:C(0,2),spook:EPI,bogen:[{a:EPI,w:EPI,tekst:'45°'}],kop:'(1 + i) × (1 + i) = 2i',alt:'Nog een keer 45° en rekken: 1 + i gaat naar 2i'})},
    {t:'Rekken en draaien',p:'Een positief getal <b>rekt</b> of krimpt. −1 draait een <b>halve slag</b>. i draait een <b>kwartslag</b>. Elk ander complex getal doet allebei: <b>draaien én rekken</b>.',sc:()=>vlak({raster:EPI,T:EPI,alt:'Het hele vlak gedraaid over 45° en uitgerekt'})}]},
  {n:'Machten van i',s:[
    {t:'Vier kwartslagen',p:'i¹ = i, i² = −1, i³ = −i en i⁴ = 1. Na <b>vier kwartslagen</b> ben je weer rond. i⁰ = 1: nul keer draaien.',sc:()=>machtBeeld(4,'i⁴ = 1')},
    {t:'Een grote macht',p:'Voorbeeld: i¹⁰. Deel 10 door 4: dat is 2 hele rondjes, <b>rest 2</b>. Hele rondjes doen niets. Dus i¹⁰ = i² = <b>−1</b>.',sc:()=>machtBeeld(2,'i¹⁰ = i² = −1')}]}
];

const LAB={id:'imaginaire-getallen',titel:'Imaginaire getallen',LEVELS,startBeeld,startCap:'Imaginaire getallen',WALKS,renderVrij,
  leerpadNoot:'Voorkennis: vermenigvuldigen met negatieve getallen.',
  uitlegInfo:['Waarom heet i imaginair?','Imaginair betekent denkbeeldig. Lang dachten wiskundigen dat er geen getal kon bestaan met i² = −1. Toch blijkt het heel bruikbaar, bijvoorbeeld in de natuurkunde en de techniek.'],
  doelen:['Je kunt vermenigvuldigen met een positief getal zien als rekken of krimpen vanuit 0, en keer −1 als een halve slag om 0.','Je weet dat vermenigvuldigen met i een kwartslag linksom is, en dat i² = −1.','Je kunt machten van i uitrekenen met kwartslagen.','Je kunt een complex getal a + bi als punt in het vlak zetten en aflezen.','Je kunt een complex getal met i vermenigvuldigen, in het beeld en met i² = −1.','Je weet dat keer (1 + i) 45° draait en rekt met factor √2 ≈ 1,41, en je kunt ermee rekenen.'],
  opRij:`<table><thead><tr><th>Keer</th><th>Wat er gebeurt</th></tr></thead><tbody>
    <tr><td>2</td><td>rekt uit: alles 2 keer zo ver van 0</td></tr>
    <tr><td>½</td><td>krimpt: alles half zo ver van 0</td></tr>
    <tr><td>−1</td><td>halve slag (180°)</td></tr>
    <tr><td>i</td><td>kwartslag linksom (90°)</td></tr>
    <tr><td>−i</td><td>kwartslag rechtsom</td></tr>
    <tr><td>1 + i</td><td>45° linksom en rekken met √2 ≈ 1,41</td></tr></tbody></table>
    <p class="hand">i² = −1 · i⁴ = 1 · a + bi: a naar rechts, b omhoog.</p>`};
