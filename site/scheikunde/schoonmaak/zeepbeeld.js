/* Schematische tekeningen voor Zeep en schoonmaken. Kleur én vorm dragen betekenis. */
const I='#183448', S='#42677d', blauw='#b8e3f2', goud='#d4942b', paars='#674698';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const p=(d,f='none',s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const e=(x,y,rx,ry,f,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const tx=(x,y,t,{a='middle',n=15,b=false,c=I}={})=>`<text x="${x}" y="${y}" font-size="${n}" font-weight="${b?700:400}" fill="${c}" text-anchor="${a}">${E(t)}</text>`;
const pill=(x,y,w,s)=>`<rect x="${x}" y="${y-18}" width="${w}" height="27" rx="8" fill="#ffffff" stroke="#bfd3df"/>${tx(x+w/2,y,s,{b:true,n:14})}`;
const fig=(type,body,defs='')=>`<svg viewBox="0 0 404 298" aria-hidden="true" data-zeepbeeld="${type}"><defs>${defs}</defs><rect x="3" y="3" width="398" height="292" rx="18" fill="#f3f8fa" stroke="#d3e2e9"/>${body}</svg>`;
const punten=(()=>{let zaad=17;const r=()=>((zaad=zaad*16807%2147483647)/2147483647);return Array.from({length:62},()=>[r(),r()]);})();
const grad=(id,c1,c2,c3)=>`<linearGradient id="${id}" x2="0" y2="100%"><stop stop-color="${c1}"/><stop offset=".58" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>`;
const G=grad('z-glas','#fcffff','#deedf4','#accddd')+grad('z-water','#def5fc','#b9e1ef','#71b9d1')+
  grad('z-olie','#fbe5a4','#edbd60','#cc882c')+grad('z-emulsie','#fff9de','#ede9bc','#d5dcae')+
  grad('z-metaal','#a6b8c2','#f8fbfc','#7c929e')+grad('z-bord','#faffff','#e1eef5','#aac8d7')+
  '<radialGradient id="z-druppel" cx=".28" cy=".2" r=".82"><stop stop-color="#fff3c0"/><stop offset=".54" stop-color="#efc461"/><stop offset="1" stop-color="#c88a2f"/></radialGradient>';
const leider=(d,x,y,s,o)=>p(d,'none',S,1.3)+tx(x,y,s,o);
const bak=(x=200,y=258,rx=155)=>e(x,y,rx,8,'#d7e5ea');

const molDefs=`
<linearGradient id="mol-glass"><stop stop-color="#6eacba" stop-opacity=".35"/><stop offset=".08" stop-color="#edffff" stop-opacity=".95"/><stop offset=".18" stop-color="#c5eef0" stop-opacity=".28"/><stop offset=".61" stop-color="#fff" stop-opacity=".12"/><stop offset=".83" stop-color="#c6e7ea" stop-opacity=".42"/><stop offset=".93" stop-color="#f8ffff" stop-opacity=".9"/><stop offset="1" stop-color="#6eacba" stop-opacity=".45"/></linearGradient>
<radialGradient id="mol-head" cx=".28" cy=".22" r=".83"><stop stop-color="#ebe1ff"/><stop offset=".32" stop-color="#a98dcc"/><stop offset=".72" stop-color="#704da0"/><stop offset="1" stop-color="#392b57"/></radialGradient>
<radialGradient id="mol-o" cx=".29" cy=".24" r=".83"><stop stop-color="#ffd1bc"/><stop offset=".35" stop-color="#ea7663"/><stop offset=".72" stop-color="#bd4f43"/><stop offset="1" stop-color="#793934"/></radialGradient>
<radialGradient id="mol-h" cx=".28" cy=".22" r=".83"><stop stop-color="#fff"/><stop offset=".6" stop-color="#eef6fc"/><stop offset="1" stop-color="#92a8bd"/></radialGradient>
<radialGradient id="mol-shadow"><stop stop-color="#355a69" stop-opacity=".35"/><stop offset="1" stop-color="#355a69" stop-opacity="0"/></radialGradient>`;
function kop(x,y,r,diepte=false){
  return e(x,y,r,r,diepte?'url(#mol-head) '+paars:paars,'#392b5a',r*.1);
}
function staart(x,y,len,slag,kleur='#73502a',dikte=2){
  const d=Array.from({length:7},(_,i)=>(i?'L':'M')+(x-i*len/6)+' '+(y+(i===0||i===6?0:(i%2?slag:-slag)))).join('');
  return p(d,'none',kleur,dikte)+`<path d="${d}" transform="translate(0 ${-dikte*.15})" fill="none" stroke="#f0c484" stroke-opacity=".6" stroke-width="${dikte*.26}"/>`;
}
function zeep(x,y,a,l,r){
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a*180/Math.PI})">${staart(-r*.64,0,l,Math.min(l*.075,2.4),'#704b2b',Math.max(1.3,l*.10))}${kop(0,0,r,true)}</g>`;
}
/* Een doorsnede van een oliedruppel (goud); geen moleculaire maatverhouding. */
export function oliedruppel(x,y,r,n=13,l=r*.64,vulling='url(#z-druppel)'){
  const kopr=Math.max(2.1,Math.min(5,r*.14)), ring=r+kopr*.68;
  return `<g data-zeep-laag="omringde-druppel">${e(x,y,r,r,vulling,'#ac6b25',1.15)}
    <g opacity=".42">${e(x-r*.24,y-r*.28,r*.44,r*.20,'#fff5d5')}</g>
    ${Array.from({length:n},(_,i)=>{
      const a=i*2*Math.PI/n;
      return zeep(x+Math.cos(a)*ring,y+Math.sin(a)*ring,a,l,kopr);
    }).join('')}</g>`;
}
const molBeker='M27 67Q34 74 36 83L40 234Q40 248 51 251Q90 258 129 251Q144 249 145 234L145 67';
const molLiq='M41 118H141V234Q141 244 132 247Q90 253 52 247Q44 245 44 235Z';
function glasbeeld(zw){
  return `${e(91,249,75,15,'url(#mol-shadow)')}
   ${p(molBeker,'url(#mol-glass)','#598393',1.45)}
   <defs><clipPath id="mol-l-c"><path d="${molLiq}"/></clipPath></defs>
   <g clip-path="url(#mol-l-c)">
   ${zw?`<g data-zeep-laag="emulsie"><rect x="41" y="115" width="102" height="140" fill="url(#z-emulsie)"/>
   ${punten.slice(0,39).map(([a,b],i)=>`<g opacity="${.19+i%3*.1}">${e(45+a*95,125+b*122,.7+i%3*.34,.7+i%3*.34,i%3?'#ac7f3b':'#fff')}</g>`).join('')}</g>`:
   `<g data-zeep-laag="gescheiden"><rect x="40" y="140" width="103" height="115" fill="url(#z-water)"/>
   ${p('M40 118H143V143Q90 157 40 143Z','url(#z-olie)')}
   ${e(91,143,50,5,'#e1b54b','#bc8733',.65)}${p('M44 145Q92 154 139 145','none','#fceec2',1.2)}</g>`}
   </g>
   ${e(91,118,50,6,zw?'#f5efd4':'#f2ce69',zw?'#d8cb9e':'#c99838',.85)}
   ${p('M42 117Q87 125 139 117','none','#fff9de',1.6)}
   <g opacity=".66">${p(molBeker,'url(#mol-glass)')}</g>
   ${p('M28 66Q85 51 145 66Q137 77 89 78Q48 78 28 66Z','none','#5a8898',1.45)}
   ${p('M34 67Q82 58 141 66M41 85L46 229Q46 241 55 245M140 84V233','none','#fff',1.9)}
   ${p('M46 239Q89 249 139 239M50 246Q91 255 134 245','none','#78a9ad',.85)}
   ${[99,118,137,156,175,194,213,232].map((y,i)=>p(`M${i%2?118:126} ${y}H137`,'none','#52758b',1.1)).join('')}
   ${tx(88,279,zw?'Troebele emulsie':'Twee lagen',{b:true,n:16})}`;
}

export function tekenZeep(b,t=0){
  if(b.molecuul)return fig('molecuul',
    `${tx(202,40,'Eén zeepmolecuul',{b:true,n:23})}${p('M34 70H370','none','#c4dbe3')}
    ${p('M45 145Q54 111 92 116H247L266 151L244 184H86Q57 184 45 169Z',b.neutraal?'#e7edf1':'#f4e4c2')}
    ${p('M250 115Q280 89 333 105Q376 118 367 162Q360 194 307 196Q269 198 247 174Z',b.neutraal?'#e7edf1':'#d4edf5')}
    ${staart(292,149,226,11,'#664528',7)}${kop(305,149,24,true)}
    ${leider('M137 179V209',137,232,b.neutraal?'Staart':'Staart (hydrofoob)',{b:true,n:17})}
    ${b.neutraal?'':tx(137,255,'past bij olie en vet',{n:15})}
    ${leider('M305 176V209',305,232,b.neutraal?'Kop':'Kop (hydrofiel)',{b:true,n:17})}
    ${b.neutraal?'':tx(305,255,'past bij water',{n:15})}
    ${tx(202,283,'Schematisch · niet op schaal',{n:13,c:'#4e6575'})}`,molDefs);
  const zw=!!b.zeep, w=i=>Math.sin(t*.85+i)*2.7;
  const lens=`<clipPath id="z-lens"><circle cx="274" cy="147" r="95"/></clipPath>`;
  return fig(zw?'emulsie':'lagen',
    `${tx(88,34,'In het glas',{b:true,n:16})}${tx(274,34,'Ingezoomd',{b:true,n:16})}
    ${glasbeeld(zw)}
    <defs><clipPath id="mol-foto"><rect x="14" y="52" width="151" height="205" rx="11"/></clipPath></defs>
    <image href="./beeld/molecuul-${zw?'emulsie':'lagen'}.webp" x="14" y="52" width="151" height="205" preserveAspectRatio="xMidYMid slice" clip-path="url(#mol-foto)"/>
    ${!zw?`${tx(90,139,'olie',{b:true,n:15})}${tx(90,193,'water',{b:true,n:16})}`:''}${p('M146 162L181 137M146 191L184 174','none','#769bab',1.3)}
    ${e(274,149,100,100,'#d7e4ea')}
    <g clip-path="url(#z-lens)">
      <rect x="174" y="49" width="200" height="202" fill="url(#z-water)"/>
      ${zw?`${oliedruppel(257+w(1),124+w(2),31,14)}${oliedruppel(323+w(3),183+w(5),17,10)}${oliedruppel(228+w(0),192+w(4),13,9)}`
      :`<path d="M173 49H375V125Q322 121 267 128T173 126Z" fill="url(#z-olie)"/>
       ${p('M173 126Q226 134 267 128T375 125','none','#a7722a',2)}
       ${tx(274,101,'olie',{b:true,n:18})}${tx(274,184,'water',{b:true,n:18})}`}
    </g>
    ${e(274,147,95,95,'none',S,2.1)}${p('M197 96Q215 68 247 59','none','#faffff',3)}
    ${zw?leider(`M${279+w(1)} ${98+w(2)}L307 69H321`,321,64,'oliedruppel',{a:'start',b:true,n:13}):''}
    ${zw?`${kop(176,274,5,true)}${tx(188,279,'kop bij water',{a:'start',n:13,b:true})}
      ${staart(295,274,17,1.9)}${tx(303,279,'staart in olie',{a:'start',n:13,b:true})}`
      :tx(266,279,b.neutraal?'Twee vloeistoflagen':'Olie en water mengen niet',{b:true,n:15})}`,G+lens+molDefs);
}

const molAng=104.5*Math.PI/360;
const molHX=21*Math.sin(molAng), molHY=21*Math.cos(molAng);
function watermol(x,y,s=1,a=0){
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})" data-oh-hoek="104.5">
    ${p(`M${-molHX} ${molHY}L0 0L${molHX} ${molHY}`,'none','#8da6b6',6)}
    ${e(0,0,10.6,10.6,'url(#mol-o)','#793934',1.1)}
    ${e(-molHX,molHY,6.7,6.7,'url(#mol-h)','#617e9a',1)}
    ${e(molHX,molHY,6.7,6.7,'url(#mol-h)','#617e9a',1)}</g>`;
}
const molBinding=(x,y,x2,y2)=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="#67558b" stroke-width="1.8" stroke-dasharray="3 4" fill="none" data-waterstofbrug=""/>`;
function molVet(x,y,s){
  return `<g data-mol="triglyceride" transform="translate(${x} ${y}) scale(${s})">
  ${p('M113 -26L119 0L113 26','none','#886945',3)}
  ${[-26,0,26].map((dy,i)=>`<g transform="translate(0 ${dy})">${staart(94,0,87,5,'#81581e',3.3)}
  ${p('M93 0H113M93 -1L91 -10M97 -1L96 -10','none','#705331',1.6)}
  ${e(104,0,4.2,4.2,'url(#mol-o)','#896149',.6)}${e(93,-12,4.2,4.2,'url(#mol-o)','#896149',.6)}
  ${e(i===1?119:113,0,3.8,3.8,'#6d5647')}</g>`).join('')}</g>`;
}
function molMicel(x,y,r){
  const n=15;
  return `<g data-zeep-laag="micel">
    ${e(x,y,r,r,'#e8d8ae','#8b704b',.8)}
    ${Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;
      return zeep(x+Math.cos(a)*r,y+Math.sin(a)*r,a,r*.76,3.8);}).join('')}
    </g>`;
}
export function tekenPolair(b,t=0){
  const w=Math.sin(t*.9)*1.8;
  if(b.fase==='zeep')return tekenZeep({...b,molecuul:true},t);
  if(b.fase==='water'){
    const a=267+w, y=113, xH=a+molHX*1.3, yH=y+molHY*1.3;
    return fig('polair',`
    ${tx(202,38,'Water is polair',{b:true,n:24})}${watermol(116,131,3.15)}
    ${leider('M94 111L67 87H50',50,78,'O-kant: iets −',{a:'start',b:true,n:15})}
    ${leider('M167 175L168 227H107',116,250,'H-kanten: iets +',{b:true,n:15})}
    ${tx(116,181,'104,5°',{b:true,n:15})}
    ${molBinding(xH,yH,326+w,165)}
    ${molBinding(a-molHX*1.3,yH,219+w,165)}
    ${watermol(a,y,1.3)}${watermol(326+w,165,1.18,-29)}${watermol(219+w,165,1.03,29)}
    ${tx(288,222,'Stippellijn: waterstofbrug',{n:14})}
    ${tx(288,243,'tussen H en O van twee moleculen',{n:12})}
    ${tx(202,282,'Model · niet op schaal',{n:13,c:'#4e6575'})}`,molDefs);
  }
  if(b.fase==='vet')return fig('apolair',`
    ${tx(202,40,'Vet en water mengen niet',{b:true,n:23})}
    <rect x="26" y="71" width="352" height="164" rx="15" fill="url(#z-water)" stroke="#bdd5e0"/>
    ${p('M27 88Q27 72 43 72H194Q210 119 188 150T200 234H43Q27 234 27 218Z','url(#z-olie)')}
    ${molVet(39+w,123,1.13)}${molVet(51-w,194,.86)}
    ${[[234,105,24],[304,119,-45],[343,172,40],[256,164,92],[283,206,140]].map(([x,y,a])=>watermol(x,y,1,a)).join('')}
    ${tx(103,259,'vet: vooral apolair',{b:true,n:15})}
    ${tx(294,259,'polair water',{b:true,n:15})}
    ${tx(202,282,'Model · niet op schaal',{n:13,c:'#4e6575'})}`,G+molDefs);
  return fig('druppel',`
    ${tx(202,32,'Oliedruppel of micel?',{b:true,n:22})}
    <rect x="17" y="54" width="181" height="190" rx="14" fill="url(#z-water)"/>
    <rect x="206" y="54" width="181" height="190" rx="14" fill="url(#z-water)"/>
    ${tx(107,80,'Oliedruppel met zeep',{b:true,n:15})}${tx(296,80,'Micel van zeep',{b:true,n:15})}
    ${oliedruppel(107+w,151,46,16,24)}${molMicel(297-w,151,40)}
    ${tx(107+w,156,'olie',{b:true,n:19,c:'#58390f'})}
    ${tx(107,224,'Een druppel olie binnenin',{n:12})}
    ${tx(296,224,'Staarten vormen de kern',{n:12})}
    ${tx(202,265,'De koppen wijzen naar het water',{b:true,n:15})}
    ${tx(202,284,'Doorsneden · niet op schaal',{n:12,c:'#4e6575'})}`,G+molDefs);
}

export function tekenAfwas(b){
  const types=b.vuil==='alle'?['zout','zand','vet']:[b.vuil||'vet'];
  const weg=k=>b.gespoeld&&(k==='zand'||((k==='zout'||k==='suiker')&&b.warm!==false)||(k==='vet'&&b.zeep));
  const half=k=>b.gespoeld&&(k==='zout'||k==='suiker')&&b.warm===false;
  const plek=(k,i)=>{
    const x=202+(i-(types.length-1)/2)*87,y=205;
    if(weg(k))return '';
    if(k==='vet')return `<g data-vlek="vet" transform="translate(${x} ${y})">
      ${p('M-28 3C-35-5-19-9-13-8C-1-8 9-13 22-8C33-4 36 4 25 8C16 13 3 8-7 11C-20 12-28 9-28 3Z','url(#z-olie)','#a77425',1.25)}
      ${p('M-19 1Q-9-4 4-2Q12-4 20-2','none','#fce8a9',2.2)}</g>`;
    return `<g data-vlek="${k}">${punten.slice(i*15,i*15+(half(k)?7:15)).map(([a,c],j)=>{
      const dx=x+(a-.5)*53,dy=y+(c-.5)*23;
      return `<path d="M${dx} ${dy}l-2 -2l2 -2l${j%3+2} 1l1 2Z" fill="${k==='zand'?'#bf9c65':'#f8f6e8'}" stroke="${k==='zand'?'#785836':'#7a8b94'}" stroke-width=".75"/>`;
    }).join('')}</g>`;
  };
  return fig('afwas',`
    ${tx(202,32,'Afspoelen onder de kraan',{b:true,n:21})}
    ${bak(202,249,167)}
    ${e(202,214,164,42,'url(#z-bord)',S,1.8)}${e(202,204,115,24,'#edf5f8','#a6c4d2',1.1)}
    ${p('M46 214Q70 242 202 242Q333 242 358 214','none','#fcffff',2.7)}
    ${p('M84 178V100Q84 61 123 61H180Q213 61 213 87V101','none',S,20)}
    ${p('M84 178V100Q84 61 123 61H180Q213 61 213 87V101','none','url(#z-metaal)',16)}
    ${p('M80 166V101Q80 66 117 66H170','none','#f2f7fa',2.2)}
    ${p('M76 175H92V184H76Z','#a6b8c2',S,1.4)}
    ${p('M204 99H222V108H204Z','#d4e0e6',S,1.4)}
    <defs><clipPath id="praktijk-afwas"><rect x="15" y="42" width="374" height="216" rx="13"/></clipPath></defs>
    <image href="./beeld/praktijk-afwas.webp" x="15" y="42" width="374" height="216" preserveAspectRatio="none" clip-path="url(#praktijk-afwas)"/>
    ${types.map(plek).join('')}
    ${types.length>1?types.map((k,i)=>pill(168+(i-1)*87,248,68,k)).join(''):''}
    ${b.gespoeld?`<g data-waterstraal="">${p('M208 97Q211 147 203 194Q215 190 217 97Z','url(#z-water)','#83b6ca',1)}
    ${p('M212 98Q213 154 207 190','none','#f9ffff',1.5)}
    ${p('M202 197Q191 187 179 192M213 197Q224 185 231 193','none','#78a9c1',1.3)}</g>`:''}
    ${b.zeep&&b.gespoeld?punten.slice(0,14).map(([a,c],i)=>e(92+a*222,186+c*38,3+i%3,2+i%3,'#f8ffff','#7da6bd',.95)).join(''):''}
    ${pill(32,282,172,`Water: ${b.warm===false?'koud':'warm'}`)}${pill(222,282,150,`Zeep: ${b.zeep?'ja':'nee'}`)}`,G);
}

export function tekenHardheid(b, r, categorie, schuimWoord){
  const h=b.geschud?Math.round(r.schuim*94):0, n=b.geschud?Math.round(r.kalkzeep*25):0;
  const titel=b.verberg?(b.geschud?'Kraanwater met zeep':'Kraanwater'):`Hardheid: ${b.dh??10} °DH (${categorie})`;
  const factor=String(r.zeepNodig).replace('.',',');
  return fig('schudtest',`
    ${tx(202,34,titel,{b:true,n:20})}
    ${bak(192,271,85)}
    ${p('M130 61V217A57 52 0 0 0 244 217V61Z','url(#z-glas)',S,1.8)}
    <defs><clipPath id="praktijk-buis"><path d="M129 62Q129 50 187 50Q245 50 245 62V219A58 51 0 0 1 129 219Z"/></clipPath></defs>
    <image href="./beeld/praktijk-buis.webp" x="127" y="52" width="120" height="217" preserveAspectRatio="none" clip-path="url(#praktijk-buis)"/>
    ${p('M135 157Q187 165 239 157V217A52 47 0 0 1 135 217Z',b.geschud&&r.kalkzeep>.4?'url(#z-emulsie)':'url(#z-water)')}
    ${p('M135 157Q187 165 239 157','none','#74a6ba',1.4)}
    <defs><radialGradient id="praktijk-bel" cx="30%" cy="25%" r="74%"><stop stop-color="#fff"/><stop offset=".48" stop-color="#edf9fb"/><stop offset="1" stop-color="#a1c6d4"/></radialGradient></defs>
    ${h?`<g data-zeep-laag="schuim">${p(`M136 ${161-h}Q151 ${154-h} 166 ${160-h}T205 ${160-h}T238 ${159-h}V157Q186 170 136 157Z`,'#f7ffff','#94b5c7',.85)}
      ${punten.slice(0,Math.max(7,Math.round(h/2.5))).map(([a,c],i)=>e(141+a*92,155-c*(h-5),2.1+i%4,2+i%3,'url(#praktijk-bel)','#83acc0',.7)).join('')}</g>`:''}
    ${n?`<g data-zeep-laag="kalkzeep">${punten.slice(30,30+n).map(([a,c],i)=>p(`M${146+a*82} ${167+c*69}l4 -2l4 4l-3 5l-6-2Z`,i%3?'#f7f0db':'#fffdf2','#786d5a',.85)).join('')}</g>`:''}
    ${p('M137 73V214Q137 235 151 246M238 79V219','none','#fbffff',3)}
    ${e(187,61,57,9,'#eaf6fa',S,1.7)}
    ${p('M137 66Q187 80 236 66','none','#f9ffff',2.5)}
    ${b.geschud?(b.neutraal?'':`${leider(`M${140} ${154-h*.65}H106L94 111`,93,105,'Schuim',{b:true,n:15,a:'end'})}${tx(93,126,schuimWoord(r.schuim),{a:'end',n:14})}
      ${leider('M144 200H108L95 210',93,210,'Kalkzeep',{b:true,n:15,a:'end'})}
      ${tx(94,231,n>14?'veel vlokjes':n>5?'enkele vlokjes':'bijna geen',{a:'end',n:13})}
      <rect x="270" y="106" width="109" height="123" rx="12" fill="#ffffff" stroke="#bfd3df"/>
      ${tx(324,138,'Zeep nodig',{b:true,n:16})}${tx(324,177,'× '+factor,{b:true,n:26,c:paars})}${tx(324,204,'t.o.v. zacht water',{n:12})}`)
      :`${tx(326,92,'Zeep',{b:true,n:16})}${p('M302 146V129L309 121V110H339V121L346 129V174Q346 178 341 178H307Q302 178 302 174Z','url(#z-olie)',S,1.7)}
      ${p('M309 111V103H339V111Z','#657b89',S,1.5)}${p('M307 139Q319 134 342 140V163H307Z','#fff0bc')}`}`,G);
}

export function tekenFuncties(b){
  const beker=`${p('M-29-30L-25 23Q-25 29-19 29H20Q25 29 25 23L29-30','url(#z-glas)',S,1.9)}
    ${p('M-24-1Q0 5 24-1L21 23Q21 25 17 25H-17Q-21 25-21 21Z','url(#z-water)')}
    ${e(0,-29,29,6,'#ebf6f9',S,1.4)}${p('M-21-19L-17 19','none','#fff',2.4)}`;
  const prep=`${p('M-44 1H-30M30 1H44','none',S,5)}
    ${p('M-32-3V23Q-32 31-23 31H23Q32 31 32 23V-3','url(#z-metaal)',S,1.8)}${e(0,-3,32,8,'#b7d5df',S,1.4)}
    ${e(0,-4,25,5,blauw)}${[[-13,-4],[9,-7],[17,-2]].map(([x,y])=>e(x,y,4,1.6,'#fff5dc','#8f795c',.75)).join('')}
    ${p('M-14-18Q-20-26-12-34M0-16Q-6-25 1-36M14-18Q8-27 16-33','none','#6d93aa',1.8)}`;
  const spoel=`${p('M-28 15V-16Q-28-30-13-30H2Q16-30 16-14V-8','none',S,10)}
    ${p('M-28 15V-16Q-28-30-13-30H2Q16-30 16-14V-8','none','url(#z-metaal)',7)}
    ${p('M14-6Q16 6 12 16Q17 17 19 14Q20 4 18-6Z',blauw)}
    ${e(0,23,39,9,'url(#z-bord)',S,1.5)}${e(0,22,28,5,'#e1eff4')}
    ${[[-12,19],[-6,22],[9,24],[14,20],[23,23]].map(([x,y])=>e(x,y,2,1.2,goud,'#826845',.85)).join('')}`;
  return fig('waterfuncties',[
    ['drinkwater',beker],['oplosmiddel',beker+
      p('M-10 12l8-5l11 4v9l-10 5l-9-5Z','#fff8e6','#9b947f',1.2)+
      [[10,2],[-7,-1],[15,11],[3,5]].map(([x,y])=>e(x,y,1.8,1.8,'#fff','#7e93a1',.8)).join('')],
    ['spoelmiddel',spoel],['bereiding van voedsel',prep],
  ].map(([label,beeld],i)=>{
    const x=13+(i%2)*191,y=13+Math.floor(i/2)*139,on=b.fx===label;
    return `<g transform="translate(${x} ${y})"><rect width="186" height="132" rx="14" fill="${on?'#efe7f7':'#ffffff'}" stroke="${on?paars:'#bfd3df'}" stroke-width="${on?2.3:1.1}"/>
    <g transform="translate(93 53)">${e(0,34,41,5,'#dae7ed')}${beeld}</g><defs><clipPath id="praktijk-kaart-${i}"><rect x="40" y="8" width="106" height="84" rx="8"/></clipPath></defs><image href="./beeld/praktijk-water-${i}.webp" x="40" y="8" width="106" height="84" preserveAspectRatio="xMidYMid slice" clip-path="url(#praktijk-kaart-${i})"/>${tx(93,115,label,{n:16,b:on})}</g>`;
  }).join(''),G);
}

export function tekenIndampen(b,soorten){
  const regels=[['drinkwater'],['zeewater'],['oppervlakte-','water'],['grondwater'],['gedestilleerd','water']];
  return fig('indampen',`${tx(202,40,b.ingedampt?'Wat blijft er achter?':'Vijf soorten water',{b:true,n:22})}
    ${p('M14 203H389L400 223H4Z','#d4e4eb')}
    ${soorten.map((s,i)=>{
      const x=42+i*80,droog=b.ingedampt&&(b.sel===s.id||b.alle),aan=!b.sel||b.sel===s.id;
      const kleur=s.vuil?'#956d46':'#e9dfc2';
      return `<g transform="translate(${x} 0)" opacity="${aan?1:.54}">
        ${e(0,207,33,5,'#b8ced9')}
        ${p('M-25 141H25M-19 142L-29 204M19 142L29 204','none','#536c7d',3)}
        ${e(0,146,26,6,'none','#687e89',2)}
        ${p('M-33 113Q-26 148 0 151Q26 148 33 113Z','url(#z-glas)',S,1.65)}
        ${e(0,112,33,11,'#edf5f8',S,1.65)}
        <image href="./beeld/praktijk-schaal.webp" x="-35" y="101" width="70" height="106" preserveAspectRatio="none"/>
        ${droog?(s.rest?`<g data-zeep-laag="indampresidu">
          ${e(0,114,11+14*s.rest,2.4+3*s.rest,kleur,'#a9a092',.85)}
          ${punten.slice(0,3+Math.round(s.rest*14)).map(([a,c],j)=>e((a-.5)*(14+28*s.rest),114+(c-.5)*8,1.05+j%3*.45,1.05,s.vuil?'#704e33':'#fff9e7')).join('')}</g>`
          :tx(0,185,'leeg',{n:13,b:true})):`${e(0,113,28,7,s.kleur,'#8fb0bd',1)}
          ${p('M-22 112Q-8 108 7 110','none','#f8ffff',1.6)}`}
        ${(b.sel===s.id||!b.verberg)?regels[i].map((r,j)=>tx(0,248+j*17,r,{n:12.5,b:b.sel===s.id})).join(''):''}</g>`;
    }).join('')}`,G);
}

const vormHand='M134 272L132 229C129 218 123 206 115 197C99 175 86 158 76 139C70 129 75 119 83 117C92 112 102 121 112 133L124 147L116 78C115 67 122 58 132 58C142 57 149 64 151 75L158 119L156 61C155 48 161 39 173 39C184 39 191 48 192 60L195 112L199 69C200 58 208 51 217 53C228 54 233 62 232 74L227 122L235 94C239 84 247 80 255 83C264 86 268 95 264 106L254 149C251 173 251 197 239 218L226 240L224 272Z';
const micro=(x,y,k,dood=false)=>k==='virus'
 ?`<g transform="translate(${x} ${y})">${Array.from({length:7},(_,i)=>p('M0-4V-8','none',dood?'#7b8490':'#a83938',1.25).replace('<path ','<path transform="rotate('+i*360/7+')" ')).join('')}${e(0,0,5.25,5.25,dood?'#b8c2c8':'#e3766a',dood?'#747f89':'#993e39',1)}</g>`
 :`<g transform="translate(${x} ${y}) rotate(-21)"><rect x="-7" y="-3.3" width="14" height="6.6" rx="3.3" fill="${dood?'#b8c2c8':k==='huid'?'#6c9e74':'#9b7ac3'}" stroke="${dood?'#747f89':k==='huid'?'#365d46':'#594179'}"/>${p('M-4-1H1','none','#fff',.9)}</g>`;
export function tekenOntsmetten(b){
  const m=b.methode,alcohol=m==='alcohol';
  if(m==='steriliseren')return fig('instrument',`
    ${tx(202,31,'Instrument na sterilisatie',{b:true,n:21})}
    <defs><clipPath id="z-steriel"><rect x="36" y="46" width="332" height="219" rx="14"/></clipPath></defs>
    <image href="./beeld/steriel.webp" x="36" y="46" width="332" height="219" preserveAspectRatio="xMidYMid slice" clip-path="url(#z-steriel)"/>
    ${tx(202,283,'Illustratie van een gesloten verpakking',{n:13})}`);
  const sym=(x,y,k,inactief)=>`<g data-micro-status="${inactief?'onschadelijk':'aanwezig'}">${micro(x,y,k,inactief)}
    ${inactief?p(`M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}`,'none','#4a5260',1.45):''}</g>`;
  const huid=[[149,161],[172,136],[213,142],[229,159],[147,194],[183,216],[218,214],[185,247]];
  const bact=[[168,173],[196,180],[226,191],[177,203],[198,233],[156,224],[213,160]];
  const vir=[[160,151],[194,151],[224,177],[157,182],[205,205],[168,234]];
  const label={water:'Alleen water',zeep:'Water en zeep',alcohol:'Handalcohol (voorbeeld)'}[m]||'Vóór het wassen';
  return fig('handen',`
    ${tx(20,33,label,{a:'start',b:true,n:21})}
    ${p(vormHand,'url(#z-huid)','#956e59',1.9)}
    ${p('M136 149Q158 160 160 184Q161 207 182 218M171 133Q194 122 231 138M173 163Q197 157 226 168M146 246Q170 253 219 246','none','#c18970',1.55)}
    ${p('M123 80Q129 69 143 73M163 62Q172 52 185 58M205 73Q216 63 226 67M241 105Q250 96 259 99','none','#fbdfc4',2.8)}
    <image href="./beeld/praktijk-hand.webp" x="64" y="36" width="207" height="237" preserveAspectRatio="none"/>
    <g transform="translate(-8 -8)">
    ${huid.map(([x,y],i)=>m==='zeep'&&i%3===0?'':sym(x,y,'huid',alcohol&&i%4!==0)).join('')}
    ${bact.map(([x,y],i)=>((m==='zeep'&&i!==1)||(m==='water'&&i%2===0))?'':sym(x,y,'bacterie',alcohol&&i%3!==0)).join('')}
    ${vir.map(([x,y],i)=>((m==='zeep'&&i!==1)||(m==='water'&&i%2===0))?'':sym(x,y,'virus',alcohol&&i%3!==0)).join('')}
    </g>
    <rect x="273" y="106" width="112" height="${alcohol?116:90}" rx="9" fill="#ffffff" stroke="#bfd3df"/>
    ${[[126,'huid','huidbacterie'],[150,'bacterie','ziekteverwekker'],[174,'virus','virus'],...(alcohol?[[200,'virus','onschadelijk']]:[])].map(([y,k,t])=>sym(287,y,k,t==='onschadelijk')+tx(299,y+4,t,{a:'start',n:11.5})).join('')}
    ${m?tx(20,283,'Schematisch · geen gemeten aantallen',{a:'start',n:13}):''}`,G+grad('z-huid','#ffe5cf','#eec3a4','#d29a7a'));
}

function verpakking(o,x,y,s=1){
  const pot=o.id==='creme'||o.id==='reiniging',tube=o.id==='tandpasta';
  let foto='';
  if(['creme','tandpasta','zonnebrand','shampoo','reiniging'].includes(o.id)){
    const maat=114*s, lx=x-maat/2,ly=y-maat*.52;
    const id='z-fotoframe-'+o.id;
    foto=`<defs><clipPath id="${id}"><rect x="${lx}" y="${ly}" width="${maat}" height="${maat}" rx="14"/></clipPath></defs>
      <image href="./beeld/${o.id}.webp" x="${lx}" y="${ly}" width="${maat}" height="${maat}" clip-path="url(#${id})"/>`;
  }
  const hoofdkleur={creme:'#d1a982',reiniging:'#87b8ac',zonnebrand:'#d79e49',shampoo:'#89a9cf',tandpasta:'#80b9be'}[o.id];
  const beeld=pot?
    `${p('M-42-9Q-41-16-29-19H29Q41-16 42-9V34Q40 44 26 45H-26Q-40 44-42 34Z',hoofdkleur,S,1.8)}
     ${p('M-39-29H39V-10Q39-4 0-3Q-39-4-39-10Z','url(#z-metaal)',S,1.55)}
     ${e(0,-29,39,7,'#ebf3f5',S,1.4)}
     ${[-30,-20,-10,0,10,20,30].map(x=>p(`M${x} -23v11`,'none','#8198a5',1)).join('')}
     ${p('M-33 12Q0 17 33 12V32Q0 40-33 32Z','#fdf8e9')}`:tube?
    `${p('M-50-23L31-18Q44-17 49-9V9Q44 17 31 18L-50 23Z','url(#z-bord)',S,1.85)}
     ${p('M-42-21L-42 20M-46-21V20','none','#8198a5',1)}
     ${p('M-11-18Q12-7 32-13L39 0L32 13Q12 7-11 18Z',hoofdkleur)}
     ${p('M48-10H64Q66-10 66-7V7Q66 10 64 10H48Z','url(#z-metaal)',S,1.3)}`:
    `${p('M-13-44H13L16-36C18-27 31-23 32-12L32 39Q32 47 24 48H-24Q-32 47-32 39L-32-12C-31-23-18-27-16-36Z',hoofdkleur,S,1.75)}
     ${p('M-26-6Q0-9 26-6V27Q0 31-26 27Z','#f1f8fb')}
     ${p('M-10-49H10V-60H-10Z','url(#z-metaal)',S,1.4)}${p('M-9-56V-60H22V-54H13','none',S,3.8)}
     ${p('M-25 34Q-24 42-17 43M20-17Q25-13 25-2','none','#f8ffff',1.8)}`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${beeld}</g>${foto}`;
}
export function tekenCosmetica(b,producten){
  if(!b.p){
    return fig('verzorging',`${tx(202,40,'Verzorgingsproducten',{b:true,n:22})}${bak(202,213,168)}
    ${['creme','shampoo','tandpasta'].map((id,i)=>{const a=producten.find(r=>r.id===id),x=70+i*126;
      return verpakking(a,x,153,id==='tandpasta'?.85:1)+tx(x,241,a.naam,{n:14,b:true});
    }).join('')}`,G);
  }
  const o=producten.find(r=>r.id===b.p)||producten[0],emul=o.soort==='emulsie',zoom=emul&&b.etiket;
  const hoofd=o.hoofd.split(/, | en /),rijen=[...hoofd,...o.extra];
  return fig('verzorging',`
    ${tx(202,37,o.naam[0].toUpperCase()+o.naam.slice(1),{b:true,n:22})}
    ${bak(98,zoom?160:214,66)}${verpakking(o,92,zoom?121:153,zoom?.98:1.25)}
    ${b.etiket?`<rect x="176" y="58" width="207" height="${63+rijen.length*18}" rx="12" fill="#ffffff" stroke="#bfd3df"/>
      ${tx(195,83,'Ingrediënten',{a:'start',b:true,n:17})}
      ${p('M195 93H364','none','#c2d5df',1)}
      ${rijen.map((v,i)=>e(195,110+i*18,2,2,i<hoofd.length?paars:'#67869b')+tx(205,114+i*18,v,{a:'start',b:i<hoofd.length,n:14})).join('')}`
      :`<rect x="176" y="66" width="207" height="120" rx="12" fill="white" stroke="#acc3d0" stroke-dasharray="4 4"/>
      ${tx(279,130,'Het etiket is afgedekt',{n:15})}`}
    ${zoom?`${p('M125 150L124 185M76 151L54 190','none','#7597a9',1.2)}
      ${e(97,222,49,49,'#ccdae0')}
      ${e(96,218,46,46,'url(#z-water)',S,1.65)}
      <g clip-path="url(#z-cos-lens)" data-cosmetica-emulsie="">
      ${oliedruppel(78,203,12,8)}${oliedruppel(117,223,13,9)}${oliedruppel(84,242,7,6)}
      ${p('M61 206Q64 188 85 180','none','#f8ffff',2.5)}</g>
      ${tx(98,282,'Druppeltjes vet',{b:true,n:15})}`:''}`,G+'<clipPath id="z-cos-lens"><circle cx="96" cy="218" r="46"/></clipPath>');
}
