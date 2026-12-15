// Sagittaal onderwijsmodel, geen anatomische schaal. V5-beeldlagen blijven onafhankelijk.
import H from './hoofd-v5.js';
export const standen = {
  achter: [172,119,130,148,0,26,10], open: [191,135,118,151,1,28,17],
  'achter-rond': [168,107,135,140,2,12,9], 'achter-midden': [177,120,128,145,2,16,10],
  'voor-rond': [205,134,112,118,2,11,6], 'voor-rond-laag': [202,137,111,128,2,13,9],
  voor: [207,133,109,114,0,33,4], 'voor-midden': [205,136,112,126,0,31,7], 'voor-laag': [201,138,113,138,0,29,11],
  tand: [192,139,79,115,0,28,5], rand: [198,136,101,103,0,28,6],
  lip: [191,138,111,147,3,27,0], 'lip-stem': [191,138,111,147,3,27,0],
  'lip-tand': [191,138,115,145,4,28,0], neus: [177,132,120,151,1,26,12]
};

const NS = 'http://www.w3.org/2000/svg';
const views = new WeakMap();
const clamp = x => Math.max(0, Math.min(1, Number(x) || 0));
const mix = (a,b,t) => a+(b-a)*t;
const nums = d => [...d.matchAll(/[-+]?(?:\d*\.\d+|\d+)/g)].map(m=>Number(m[0]));
const fmt = n => Number(n.toFixed(2));
const pad = (s,v) => s.map((x,i)=>x+(i<v.length?fmt(v[i]):'')).join('');
const tune = {
  achter:[.18,.53,0], open:[.42,0,0], 'achter-rond':[0,1,1],
  'achter-midden':[.18,.5,.75], 'voor-rond':[1,1,1], 'voor-rond-laag':[.9,.55,.72],
  voor:[1,1,0], 'voor-midden':[.92,.68,0], 'voor-laag':[.8,.33,0],
  tand:[.92,.57,0], rand:[1,.64,0], lip:[.47,.65,0], 'lip-stem':[.47,.65,0],
  'lip-tand':[.47,.6,0], neus:[.44,.37,.03]
};
const preset = k => {
  const [voor,hoog,rond]=tune[k] || tune.voor;
  return {voor,hoog,rond,neus:Number(k==='neus'),sluit:Number(k==='lip'||k==='lip-stem'),tand:Number(k==='tand'),rand:Number(k==='rand'),klem:Number(k==='lip-tand'),stem:Number(k==='lip-stem')};
};
const labels = [
  ['hersenen',375,58,277,49],['schedel',375,90,338,70],['neusholte',375,122,257,141],
  ['hard gehemelte',375,155,212,147],['zacht gehemelte',375,190,268,168],
  ['tong',375,231,237,215],['stemplooien',375,287,282,284],['tanden',19,165,154,176],['lippen',19,190,143,175]
];
const sp = (x,y,w,h,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff7f1" stroke="#e1cfc7"/>`;
const tekenen = (id, fill, stroke='none', width=1) => `<path id="${id}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const captions = labels.map(([t,x,y,px,py],i)=>`<path id="v-leid-${i}" d="M${px} ${py} L${i<7?x-8:x+62} ${y-5}" fill="none" stroke="#6d7f89" stroke-width="1.25"/><circle id="v-punt-${i}" cx="${px}" cy="${py}" r="2" fill="#6d7f89"/><text x="${x}" y="${y}" font-size="16" font-weight="600" fill="#254052">${t}</text>`).join('');
const source = [H.defs,H.hoofd,captions,sp(15,35,102,97),'<g transform="translate(66 77)">',
  `<rect x="-41" y="-29" width="82" height="58" rx="13" fill="url(#skin)" opacity=".34"/>`,
  tekenen('v-liprand','url(#lip)','#995b64',.55),tekenen('v-lipgat','url(#oral)','#824a57',.55),
  tekenen('v-boventanden','url(#teeth)','#b5a58c',.48),tekenen('v-tongetje','url(#tong)','#823d58',.7),
  tekenen('v-lipglans','none','#f5c2b9',.85),'</g><text x="66" y="121" text-anchor="middle" font-size="14" font-weight="600" fill="#254052">van voren</text>',
  '<g id="v-stem">',sp(15,209,111,118),'<g transform="translate(71 259)"><ellipse rx="34" ry="41" fill="#754258" stroke="#d18a94" stroke-width="3"/><ellipse rx="28" ry="33" fill="#321d30"/>',
  tekenen('v-plooi-a','url(#teeth)','#b6a094'),tekenen('v-plooi-b','url(#teeth)','#b6a094'),
  '</g><text id="v-stemtekst" x="70" y="312" text-anchor="middle" font-size="14" font-weight="600" fill="#254052"></text></g>'
].join('');
let diagramNr=0;
function maakVeld(svg) {
  const nr='mond-v5-'+(++diagramNr)+'-';
  const ids=new Map([...source.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],nr+m[1]]));
  const lokaal=s=>s.replace(/\bid="([^"]+)"/g,(_,k)=>`id="${ids.get(k)}"`).replace(/url\(#([^)]+)\)/g,(_,k)=>`url(#${ids.get(k)})`);
  svg.innerHTML=lokaal(source); svg.setAttribute('viewBox','0 0 530 350');
  const el=k=>svg.querySelector('#'+ids.get(k));
  const m=H.meta;
  const defs=svg.querySelector('defs');
  const zet=(naam,attrs,p)=>{const node=document.createElementNS(NS,naam);Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v));p.append(node);return node;};
  // Positieve ruimte is uitsluitend de gemodelleerde farynx/mond/neus; trek het weefsel weer af.
  const masker=zet('mask',{id:nr+'luchtmasker',x:115,y:107,width:198,height:215,maskUnits:'userSpaceOnUse',style:'mask-type:luminance'},defs);
  const witte=[m.oral,m.nasal].map(k=>[el(k),zet('path',{fill:'#fff'},masker)]);
  const mondgat=zet('path',{fill:'#fff'},masker);
  zet('path',{fill:'#fff',d:'M131 147 Q136 144 153 146 L153 154 Q143 155 132 153Z'},masker);
  const zwarte=[m.velum,m.tong,...m.masker].map(k=>[el(k),zet('path',{fill:'#000',stroke:'#000','stroke-width':.55},masker)]);
  const lucht=zet('g',{mask:`url(#${nr}luchtmasker)`,'aria-hidden':'true','pointer-events':'none'},svg);
  const lijn=naam=>[zet('path',{fill:'none',stroke:'#fff8e4','stroke-width':3.3,'stroke-linecap':'round'},lucht),zet('path',{fill:'none',stroke:'#087f91','stroke-width':2,'stroke-dasharray':'4 5','stroke-linecap':'round','data-luchtroute':naam},lucht)];
  const mondlucht=lijn('mond'), neuslucht=lijn('neus');
  const state={el,m,witte,zwarte,mondgat,mondlucht,neuslucht,morph:m.morph.map(([k,...v])=>[el(k),...v])};
  views.set(svg,state);return state;
}
const segmenten=H.tong.ie.split(/[-+]?(?:\d*\.\d+|\d+)/g);
const [TI,TU,TA]=['ie','oe','aa'].map(k=>nums(H.tong[k]));
function tekenFront(el, s, gap) {
  const b=mix(31,17,s.rond), i=b-2.5, op=gap, a=op+4, o=op+4.5;
  el('v-liprand').setAttribute('d',`M${-b} 0 Q${-b*.66} ${-a} -7 ${-a} Q0 ${-a+2.3} 7 ${-a} Q${b*.66} ${-a} ${b} 0 Q${b*.64} ${o} 0 ${o} Q${-b*.64} ${o} ${-b} 0Z`);
  el('v-lipgat').setAttribute('d',op<.5?`M${-i} 0 Q0 2 ${i} 0`:`M${-i} 0 Q${-i*.55} ${-op*1.12} 0 ${-op} Q${i*.55} ${-op*1.12} ${i} 0 Q${i*.65} ${op} 0 ${op} Q${-i*.65} ${op} ${-i} 0Z`);
  const t=mix(0,1-s.rond,clamp((op-.5)/3));
  el('v-boventanden').setAttribute('opacity',Math.max(t,s.klem));
  const on=-op*.7, under=Math.min(.7,-op+5)+s.klem*2;
  el('v-boventanden').setAttribute('d',`M${-b*.68} ${on} Q0 ${-op-.8} ${b*.68} ${on} L${b*.52} ${under} Q0 ${under+.35} ${-b*.52} ${under}Z`);
  el('v-tongetje').setAttribute('opacity',s.tand);
  el('v-tongetje').setAttribute('d','M-10 1 Q0 -3 10 1 Q0 5 -10 1Z');
  el('v-lipglans').setAttribute('d',`M${-b*.46} ${op+1.6} Q0 ${op+2.7} ${b*.46} ${op+1.6}`);
}
function mondstand(svg, s, fase) {
  if (!svg || svg.namespaceURI!==NS) return;
  const c=views.get(svg)||maakVeld(svg), {el,m}=c;
  const basis=(1-s.hoog)*12, vergrendel=Math.max(s.sluit,s.rand), kaak=mix(mix(basis,-5,s.klem),-6,s.sluit);
  for (const [node,seg,data,jaw,rond] of c.morph) {
    // De onderlip sluit onafhankelijk van de onderkaak bij p/b, zonder tanden door elkaar te tekenen.
    const lipSluiting=node===el('h111') ? -6*s.sluit-3*s.klem : 0;
    node.setAttribute('d',pad(seg,data.map((n,i)=>n+jaw[i]*(kaak+lipSluiting)/12+rond[i]*s.rond)));
  }
  const laag=(1-s.hoog), achter=1-s.voor;
  const punt=TI.map((n,i)=>mix(mix(TU[i],n,s.voor),TA[i],laag));
  // Tongpunt gaat bij /th/ tussen de tanden; /t/ maakt afsluiting bij de tandrand.
  const contact=Math.max(s.tand,s.rand);
  for (let i=0;i<8;i+=2) {
    punt[i]=mix(punt[i],(s.tand>s.rand?141:153)+i*2.7,contact);
    punt[i+1]=mix(punt[i+1],(s.tand>s.rand?184:174)+i*.5,contact);
  }
  const tong=pad(segmenten,punt);
  el(m.tong).setAttribute('d',tong);el(m.tongclip).setAttribute('d',tong);
  el(m.tonglijn).setAttribute('d',`M161 ${204+kaak} C191 ${211+kaak} 222 ${223+kaak/2} 244 246 Q260 259 277 266`);
  m.vezels.forEach((id,k)=>el(id).setAttribute('d',`M163 ${202+kaak+k*3} Q208 ${211+kaak+k*4} 240 ${235+k*3} Q257 ${250+k*3} 280 ${266+k*2}`));
  const v=s.neus;
  // Het rechte segment in de orale V5-stand is als dezelfde rechte Bézier uitgeschreven.
  el(m.velum).setAttribute('d',`M252 151 Q${mix(264,261,v)} ${mix(155,159,v)} ${mix(275,263,v)} ${mix(166,174,v)} Q${mix(277.5,263,v)} ${mix(172.5,184,v)} ${mix(280,257,v)} ${mix(179,184,v)} Q${mix(272,257,v)} ${mix(184,184,v)} ${mix(267,257,v)} ${mix(178,184,v)} Q${mix(262,252,v)} ${mix(167,172,v)} ${mix(247,246,v)} 159Z`);
  const lipY=183+kaak*.5;
  const front=1-achter, hoog=1-laag, lipRandX=130-3*s.rond, lipUiteinde=185+kaak*.30-4*s.tand-3*s.klem;
  const mondpad=`M289 291 C290 265 291 232 277 ${201+laag*10} C268 ${192+laag*8} 262 ${183+laag*6+v*5} 255 ${176+laag*14+front*hoog*8+v*4} Q247 ${171+laag*10+front*hoog*6} 239 ${168+laag*10+front*hoog*4} Q218 ${167+laag*14} 194 ${165+laag*17} Q175 ${164+laag*23} 166 ${181+kaak*.30} Q160 ${185+kaak*.28} 154 ${185+kaak*.23} Q151 ${185+kaak*.25-1.6*s.tand} 148 ${185+kaak*.28-2.5*s.tand-3.1*s.klem} Q140 ${185+kaak*.29-3*s.tand-4.1*s.klem} ${lipRandX} ${lipUiteinde}`;
  const neuspad='M287 225 C285 198 278 185 269 163 Q267 152 255 148 Q229 147 207 147 Q175 149 134 151';
  const doorsnee=(d,paths,a)=>paths.forEach((node,i)=>{
    node.setAttribute('d',d);node.setAttribute('opacity',a);
    if (i===1) {node.setAttribute('stroke-dashoffset',-fase*20);node.setAttribute('marker-end',`url(#${el('arrow').id})`);}
  });
  // Tijdens de afgebeelde fase gaat geen lucht door een gesloten /p/, /b/ of /t/.
  doorsnee(mondpad,c.mondlucht,clamp(1-vergrendel*1.3));
  doorsnee(neuspad,c.neuslucht,v);
  [...c.witte,...c.zwarte].forEach(([a,b])=>b.setAttribute('d',a.getAttribute('d')));
  c.mondgat.setAttribute('d',`M${128-5*s.rond} ${178+kaak*.12} L160 ${175+kaak*.4} L160 ${194+kaak*.7} L${128-5*s.rond} ${188+kaak*.7}Z`);
  const contactLabels=[[4,268,mix(168,180,v)],[5,mix(248,196,s.voor),mix(195,218,laag)],[8,143-5*s.rond,lipY+2]];
  for(const [i,x,y] of contactLabels) {const [,lx,ly]=labels[i];el(`v-leid-${i}`).setAttribute('d',`M${x} ${y} L${i<7?lx-8:lx+62} ${ly-5}`);el(`v-punt-${i}`).setAttribute('cx',x);el(`v-punt-${i}`).setAttribute('cy',y);}
  tekenFront(el,s,mix(mix(mix(2.8+8.2*laag,8,s.rond),2.3,s.klem),0,s.sluit));
  el('v-stem').setAttribute('display',s.sluit>.2?'inline':'none');
  const w=mix(19,3,s.stem), trilling=s.stem*1.1*Math.sin(fase*42);
  [-1,1].forEach((side,i)=>{
    const dir=x=>side*x;
    el(i?'v-plooi-b':'v-plooi-a').setAttribute('d',`M${dir(2)} -28 Q${dir(w+trilling)} 0 ${dir(w)} 22 Q${dir(26)} 10 ${dir(20)} -13 Q${dir(15)} -22 ${dir(2)} -28Z`);
  });
  el('v-stemtekst').textContent=s.stem>.5?'stemhebbend':'stemloos';
  svg.dataset.stand=s.sluit>.95?(s.stem>.5?'lip-stem':'lip'):s.neus>.95?'neus':'mond';
}
export function teken(svg, s) {
  mondstand(svg,{voor:clamp(s.voor),hoog:clamp(s.hoog),rond:clamp(s.rond),neus:clamp(s.neus),sluit:0,tand:0,rand:0,klem:0,stem:0},0);
}
export function mond(svg, van, naar, klok) {
  const doel=preset(naar), begin=preset(van||naar);
  if(!klok || van===naar || !van || matchMedia('(prefers-reduced-motion: reduce)').matches) {mondstand(svg,doel,0);return;}
  const start=klok.now();
  function frame() {
    if(!svg.isConnected) return;
    const t=clamp((klok.now()-start)/420), f=t*t*(3-2*t);
    const stand=Object.fromEntries(Object.keys(doel).map(k=>[k,mix(begin[k],doel[k],f)]));
    mondstand(svg,stand,t<1?t:0);
    if(t<1) klok.frame(frame);
  }
  frame();
}

