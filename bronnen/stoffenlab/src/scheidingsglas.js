/* Macro-opstellingen voor Scheidingsmethoden en de onderbouwroute Oplossen. De signalen voor het
   deeltjesbeeld, de ruimteweergave en de genummerde vragen blijven gelijk. */
const SCHEIDING_MACRO={};
{
  const glas = '#d9edf5', rand = '#426176', licht = '#faffff', metaal = '#768898';
  const peil = t => Math.max(0, Math.min(1, t || 0));
  const pad = (d, vulling='none', lijn=rand, dikte=2) =>
    `<path d="${d}" fill="${vulling}" stroke="${lijn}" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const werkbank = () => `<path d="M12 275H324L338 285H0Z" fill="#e2e8ec"/><path d="M0 285H338V291H0Z" fill="#c6d3db"/>`;
  const statiefScheid = (x, y=28) =>
    `<ellipse cx="${x+6}" cy="280" rx="33" ry="5" fill="#b3c2ca" opacity=".55"/>
    <rect x="${x-23}" y="267" width="56" height="13" rx="4" fill="${metaal}" stroke="#475969"/>
    <rect x="${x-3}" y="${y}" width="7" height="${269-y}" rx="3.5" fill="#c4d2da" stroke="#516878" />
    ${pad(`M${x-1} ${y+4}V265`, 'none', '#eff6f8', 1)}`;
  const klem = (x1,y1,x2,y2) =>
    `${pad(`M${x1} ${y1}L${x2} ${y2}`, 'none', '#526b7a', 8)}
    ${pad(`M${x1} ${y1-1}L${x2} ${y2-1}`, 'none', '#adbfca', 3)}
    <circle cx="${x1}" cy="${y1}" r="5" fill="#536976" stroke="#eef5f8"/>`;
  const leider = (d,x,y,tekst,anker) => pad(d,'none','#526879',1.25)+lbl(x,y,tekst,anker);
  const druppel = (x,y,kleur,maat=3.5) =>
    `<path d="M${x} ${y-maat*1.65}q${maat*1.85} ${maat*2.35} 0 ${maat*2.55}q${-maat*1.85} -.2 0 ${-maat*2.55}Z" fill="${kleur}" stroke="#578ca9" stroke-width=".8"/>`;

  const ell=(x,y,rx,ry,f,stroke='none',sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dots=(()=>{let k=17;const R=()=>((k=k*16807%2147483647)/2147483647);return Array.from({length:48},()=>[R(),R()]);})();
  const beeld=(type,o,inner)=>`<svg viewBox="0 14 338 280" role="img" ${ruimteSpec(type,o)} data-proefbeeld="${type}" aria-label="${type}">${werkbank()}${inner}</svg>`;
  const meetglas=(x,inhoud,levels=true)=>`<g transform="translate(${x} 0)">
    ${ell(65,266,72,7,'#c7d9e2')}
    ${pad('M0 64L12 78V245Q12 262 29 262H110Q127 262 127 245V64','#f0f9fc',rand,2)}
    ${inhoud}
    ${pad('M21 83V240Q21 253 29 253M119 83V237','none','#fcffff',3)}
    ${ell(69,64,58,8,'none',rand,1.65)}
    ${levels?[103,122,141,160,179,198,217,236].map((y,i)=>pad(`M${i%2?108:102} ${y}H119`,'none','#66859a',1.25)).join(''):''}</g>`;
  const waterVlak=(y,kleur)=>pad(`M16 ${y}Q68 ${y+7} 123 ${y}V243Q123 258 110 258H30Q16 258 16 243Z`,kleur)+pad(`M16 ${y}Q68 ${y+7} 123 ${y}`,'none','#668da6',1.1);

  // Eén hartlijn voor schenktuit, kolfhals en vallende druppel. Het uiteinde
  // zit net in de open hals; het sluit de opvangkolf nadrukkelijk niet af.
  function erlenmeyer(cx,mond,tip,t,kleur,soort){
    const hals=13, schouder=mond+27, voet=275, breed=46;
    const vorm=`M${cx-hals} ${mond}V${schouder}L${cx-breed} 258Q${cx-breed-5} ${voet} ${cx-breed+9} ${voet}H${cx+breed-9}Q${cx+breed+5} ${voet} ${cx+breed} 258L${cx+hals} ${schouder}V${mond}`;
    const niveau=271-42*t;
    const randX= cx-(hals+(breed-hals)*Math.max(0,Math.min(1,(niveau-schouder)/(258-schouder))))+2;
    const rechts=cx*2-randX;
    const vulling=t>0?`<g data-fase="${soort}">${pad(`M${randX} ${niveau}Q${cx} ${niveau-4} ${rechts} ${niveau}L${cx+breed-3} 258Q${cx+breed+1} 271 ${cx+breed-9} 271H${cx-breed+9}Q${cx-breed-1} 271 ${cx-breed+3} 258Z`,kleur)}
      ${pad(`M${randX} ${niveau}Q${cx} ${niveau+3} ${rechts} ${niveau}`,'none','#608ba3',1)}</g>`:'';
    const binnen=`M${cx-(soort==='filtraat'?4.5:3.9)} ${mond-1}V${tip-1}Q${cx} ${tip+2} ${cx+(soort==='filtraat'?4.5:3.9)} ${tip-1}V${mond-1}`;
    return `<g data-erlenmeyer="${soort}" data-hartlijn="${cx}" data-mond="${mond}" data-tuituiteinde="${tip}">
       ${pad(vorm,'#f1f8fb')}
       <ellipse cx="${cx}" cy="${mond}" rx="14.6" ry="3.9" fill="#e1eff5" stroke="${rand}" stroke-width="1.5"/>
       ${pad(binnen,'#daeaf2',rand,1.35)}
       ${pad(`M${cx-2} ${mond+2}V${tip-2}`,'none',licht,1.35)}
       ${pad(`M${cx-14.5} ${mond}Q${cx} ${mond+7} ${cx+14.5} ${mond}`,'none',rand,1.2)}
       ${vulling}
       ${pad(`M${cx-9} ${mond+7}V${schouder}L${cx-breed+6} 250M${cx+breed-7} 262Q${cx+breed-6} 268 ${cx+breed-14} 269`,'none',licht,2.7)}
       ${[231,242,253].map((y,i)=>pad(`M${cx-17-i*5} ${y}h${i%2?7:4}`,'none','#7494a7',1.25)).join('')}
       ${t>0&&t<1?druppel(cx,tip+6+(t*7%1)*Math.max(4,niveau-tip-11),kleur,soort==='filtraat'?3.15:2.55):''}
      </g>`;
  }

  Object.assign(SCHEIDING_MACRO,{
    bezinken(o={}) {
      const t=peil(o.t), kleur=o.liq||'#d4b989', bez=o.soort!=='geen'&&o.soort!=='olie', olie=o.soort==='olie';
      const buis=(x,fr)=>`<g transform="translate(${x} 0)">
        ${ell(49,267,43,6,'#cadbe2')}
        ${pad('M12 72V233Q12 258 49 258Q86 258 86 233V72','#eff8fb',rand,2.1)}
        ${pad('M16 111Q49 119 82 111V231Q82 254 49 254Q16 254 16 231Z',bez?'#d8e6e9':(o.liq||'#bcddeb'))}
        ${bez&&fr<1?`<g data-fase="zwevend">${dots.slice(0,34).map(([a,b],i)=>ell(20+a*57,115+b*107+fr*(112-b*107),1.2+i%3*.55,1.2+i%3*.55,kleur,'#8e7754',.4)).join('')}</g>`:''}
        ${bez&&fr>0?`<g data-fase="bezinksel">${pad(`M22 ${244-12*fr}Q49 ${237-11*fr} 76 ${244-12*fr}Q70 253 49 253Q29 253 22 ${244-12*fr}Z`,o.sed||'#b1986c','#997b51',1)}</g>`:''}
        ${olie? (fr<.92?dots.slice(0,12).map(([a,b])=>ell(22+a*52,115+b*104*(1-fr),3.7,2.5,'#e3b24e','#987232',.6)).join(''):'')+
          (fr>0?pad(`M17 112Q49 116 81 112V${112+22*fr}Q49 ${116+22*fr} 17 ${112+22*fr}Z`,'#e6be58','#a78343',.8):''):''}
        ${pad('M21 81V226M77 81V222','none',licht,2.6)}${ell(49,72,37,8,'none',rand,1.7)}</g>`;
      return beeld('bezinken',o, `${buis(25,0)}${buis(181,t)}${pad('M126 151H172l-7-6m7 6l-7 6','none','#436176',2)}
         ${lbl(149,136,'wachten','middle')}
         ${o.pour?pad('M254 64Q280 51 295 69L312 120H289L265 85Z','#d4e5ee',rand,1.5):''}
         ${o.labels&&!o.nums?lbl(74,54,'begin','middle')+lbl(230,54,'na een tijdje','middle')+
           (t>.58&&bez?leider('M248 224L268 215H279',281,218,'bezinksel'):t>.58&&olie?leider('M250 115L274 101H286',289,105,'olie'):''):''}
         ${o.nums?numTag(273,153,o.nums[0])+numTag(273,236,o.nums[1]):''}`);
    },
    centrifugeren(o={}) {
      const t=peil(o.t), bez=o.soort!=='geen'&&o.soort!=='olie', olie=o.soort==='olie', draaien=t>0&&t<.84;
      const hoek=720*Math.sin(Math.min(1,t/.84)*Math.PI/2), f=Math.max(0,Math.min(1,(t-.25)/.66));
      const buis=(a)=>`<g transform="rotate(${a} 169 152)">
        <rect x="157" y="58" width="24" height="75" rx="8" fill="#eaf7fc" stroke="#1b465b" stroke-width="1.8"/>
        <rect x="161" y="61" width="16" height="54" rx="5" fill="${o.liq||(bez?'#d6cec1':'#a9d8e9')}"/>
        ${bez&&f>0?`<path data-fase="radiaal-residu" d="M161 ${66+f*10}V66q0-5 8-5t8 5V${66+f*10}Z" fill="#a88c65"/>`:''}
        ${olie&&f>0?pad(`M161 ${115-11*f}H177V115H161Z`,'#efca61') :''}
        ${pad('M161 72V111','none',licht,1.7)}
        <rect x="155" y="122" width="28" height="11" rx="3" fill="#a9beca" stroke="#345567"/></g>`;
      return beeld('centrifugeren',o,`
        <rect x="48" y="36" width="242" height="232" rx="36" fill="#c6dae4" stroke="${rand}" stroke-width="2.1"/>
        <rect x="56" y="44" width="226" height="202" rx="34" fill="#dcecf2" stroke="#a2bccb" stroke-width="1.5"/>
        <circle cx="169" cy="152" r="103" fill="#356174" stroke="#2d5264" stroke-width="3"/>
        <circle cx="169" cy="152" r="93" fill="#7194a6" stroke="#94b7c8" stroke-width="2"/>
        ${draaien?pad('M78 145a92 92 0 0 1 43-73m113 150a92 92 0 0 0 24-105','none','#b8d8e2',3):''}
        <g transform="rotate(${hoek} 169 152)">${[0,90,180,270].map(buis).join('')}</g>
        <circle cx="169" cy="152" r="17" fill="#adc7d3" stroke="#34586a" stroke-width="2"/>
        <circle cx="169" cy="152" r="7" fill="#436779"/>
        ${pad('M72 257h55m83 0h55','none','#778f9b',2)}
        ${ell(280,263,4,4,draaien?'#f3bf54':'#6e899a')}
        ${o.labels?lbl(169,33,draaien?'rotor draait':t>.86&&bez?'bezinksel aan de buitenkant':'vier buisjes in balans','middle'):''}`);
    },
    extraheren(o={}) {
      const t=peil(o.t), extractie=o.soort!=='geen';
      const blad=(x,y,a,l)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${l})">${pad('M-14 3C-6-10 6-7 16-3Q9 11-14 3Z','#59884d','#305740',1.3)}${pad('M-12 3L13-2m-11 1L0 -5m7 3L3 5','none','#b8bc78',.9)}</g>`;
      return beeld('extraheren',o,`<g transform="translate(0 1)">${meetglas(86,waterVlak(119,o.liq||'#bcddeb')+
        (extractie?`<g data-fase="extract">${pad('M16 120Q70 127 123 120V243Q123 258 110 258H30Q16 258 16 243Z',`rgba(168,89,29,${t*.70})`)}
         ${[[41,222,-5,1.1],[76,240,34,1.2],[104,226,-20,1],[56,248,-30,.85],[88,220,4,.85]].map(v=>blad(...v)).join('')}</g>`:''))}</g>
         ${o.labels?leider('M205 139H232L242 119H248',252,122,extractie&&t>.5?'thee-extract':'oplosmiddel')+
           (extractie?leider('M182 233H219L234 244H245',250,248,'theeblad'):''):''}`);
    },
    adsorberen(o={}) {
      const t=peil(o.t), doel=o.soort!=='geen';
      const kleur=doel?`rgba(129,75,170,${.68*(1-t)+.03})`:(o.liq||'#bcddeb');
      return beeld('adsorberen',o,`${meetglas(72,waterVlak(117,'#d7eaf0')+pad('M16 117Q68 124 123 117V243Q123 258 110 258H30Q16 258 16 243Z',kleur)+
        [[36,214],[56,228],[83,243],[71,206],[107,230],[44,246],[101,198]].map(([x,y],i)=>{
          const a=t*y+(1-t)*(126+i%3*17);
          return `<g transform="translate(${x} ${a})">${pad('M-9-2L-5-7L5-6L9-1L6 6L-5 5Z','#354651','#152731',1.15)}
          ${pad('M-5-3l6-1l4 4','none','#8f9ca8',1)}
          ${doel&&t>.58?ell(6,-2,2.5,2.1,'#9680bf','#624180',.8):''}</g>`;
        }).join(''))}
        ${o.labels?leider('M189 151H222L232 138H241',245,141,doel&&t>.75?'minder kleur':'vloeistof')+
         leider('M165 231H221L236 217H241',245,220,'actieve kool'):''}`);
    },
    indampen(o={}) {
      const t=peil(o.t), blijft=o.soort!=='geen';
      const lucht=dots.slice(0,11).map(([a,b],i)=>{
        const q=Math.max(0,(t-i*.045)/.48), h=q%1;
        return q>0&&t<.99?ell(126+a*74+(a-.5)*h*49,154-h*(72+b*50),2+b*1.6,2+b*1.7,`rgba(75,145,176,${(1-h)*.68})`):'';
      }).join('');
      return beeld('indampen',o,`
        ${ell(165,268,114,8,'#c3d6e0')}
        <rect x="58" y="223" width="213" height="44" rx="8" fill="#698392" stroke="#314e60" stroke-width="2"/>
        ${ell(165,224,105,14,'#36596c','#244552',1.8)}
        ${ell(165,222,83,9,'#496779','#6c889a',1)}
        ${ell(243,245,8,8,t>0&&t<1?'#e4b85e':'#8fa6af','#314e60',1)}
        ${pad('M115 183H215V218H115Z','#819aa7',rand,1.4)}
        ${pad('M84 152Q107 206 165 205Q221 204 243 154Z','#c7dbe4',rand,2)}
        ${ell(164,152,80,17,'#eef5f8',rand,1.8)}
        ${t<.99?ell(164,153,69*(1-t*.58),12*(1-t*.49),o.liq||'#a7d6ea','#769fb6',1):''}
        ${lucht}
        ${blijft&&t>.62?`<g data-fase="indampresidu">${dots.slice(0,Math.round((t-.62)*38)).map(([a,b])=>pad(`M${116+a*91} ${150+b*11}l3-3l3 3l-2 2Z`,o.residu||'#fdf5db','#938c72',.85)).join('')}</g>`:''}
        ${pad('M105 172Q131 196 160 198','none',licht,2.6)}
        ${o.labels?leider('M225 168H259L268 151H275',279,154,'schaal')+
         (t>.91&&blijft?lbl(164,106,'residu blijft achter','middle'):t>.12&&t<.94?lbl(164,52,'vloeistof verdampt','middle'):''):''}`);
    },
    filtreren(o={}) {
      const t=peil(o.t), N=o.nums, mengsel=o.liq||'#d8c6a7', filtraat=o.filt||'#bcddeb', residu=o.res||'#ad8e61';
      const trechter='M77 67L141 137V185Q147 188 153 185V137L217 67';
      return `<svg viewBox="0 14 338 280" role="img" ${ruimteSpec('filtreren',o)} data-proefbeeld="filtreren" aria-label="Filtreeropstelling met filterpapier, trechter en opvangkolf">
        ${werkbank()}${statiefScheid(47,32)}${klem(47,117,129,117)}
        <ellipse cx="145" cy="117" rx="27" ry="7" fill="none" stroke="#607481" stroke-width="4"/>
        ${pad(trechter,glas)}<ellipse cx="147" cy="67" rx="70" ry="12" fill="#e5f4f9" stroke="${rand}" stroke-width="2"/>
        ${pad('M85 67Q147 54 209 67L150 133H144Z','#f4e9d2','#ad9b7d',1.55)}
        <ellipse cx="147" cy="67" rx="60" ry="8" fill="#fffaf0" stroke="#ad9b7d" stroke-width="1.2"/>
        ${pad('M90 73L145 131M204 73L149 131','none','#dacbae',1.2)}
        ${t<1?pad(`M${99+41*t} ${76+42*t}Q147 ${70+47*t} ${195-41*t} ${76+42*t}L149 129H145Z`,mengsel,'none'):''}
        ${t>0&&residu!=='rgba(0,0,0,0)'?`<g data-fase="residu">${pad('M128 111Q144 104 166 111L150 130H144Z',residu,'none')}
          ${[[142,115],[148,112],[153,119],[146,124],[138,112],[158,112]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#60492f" opacity=".5"/>`).join('')}</g>`:''}
        ${pad('M80 71L143 137V182M213 72L151 138','none',licht,2)}
        ${pad('M136 123Q147 129 158 123','none','#607481',3)}
        ${erlenmeyer(147,184,199,t,filtraat,'filtraat')}
        ${o.labels&&!N?leider('M218 53H204L187 63',222,57,'filterpapier')+(t>0&&residu!=='rgba(0,0,0,0)'?leider('M224 105H187L158 114',228,109,'residu'):'')+leider('M224 149H177L153 155',228,153,'trechter')+leider('M219 242H186L171 249',223,246,'filtraat'):''}
        ${N?numTag(211,55,N[0])+numTag(172,109,N[1])+numTag(162,248,N[2])+numTag(182,149,N[3]):''}
      </svg>`;
    },
    destilleren(o={}) {
      const t=peil(o.t), N=o.nums, temp=o.temp, koel='#bee2f0', uit='#b7dbea';
      const kolf='M68 106V130C68 139 42 150 41 181C40 206 57 225 80 225C103 225 120 204 119 181C118 150 92 139 92 130V106';
      const padVanDamp='M88 96L273 163Q279 165 279 176V191';
      const opvangFractie=peil((t-.21)/.79);
      const cel=199+10*t;
      return `<svg viewBox="0 15 338 279" role="img" ${ruimteSpec('destilleren',o)} data-proefbeeld="destilleren" aria-label="Destilleeropstelling met verwarmde kolf, thermometer, waterkoeler en opvangkolf">
        ${werkbank()}${statiefScheid(27,59)}${statiefScheid(227,151)}
        ${klem(27,119,70,119)}${klem(227,159,232,140)}
        <rect x="44" y="249" width="72" height="28" rx="5" fill="#586a7a" stroke="#314854" stroke-width="2"/>
        <ellipse cx="80" cy="219" rx="42" ry="12" fill="#9baebb" stroke="#415867" stroke-width="2"/>
        ${pad(kolf,'#e5f2f8')}
        ${pad(`M${43+t*4} ${cel}Q80 ${cel-6} ${117-t*4} ${cel}C108 228 54 228 ${43+t*4} ${cel}Z`,o.liq||'#d6a47e','none')}
        ${pad(`M${43+t*4} ${cel}Q80 ${cel+6} ${117-t*4} ${cel}`,'none','#916849',1.1)}
        ${pad('M63 150Q50 162 48 183M104 198Q99 209 92 212','none',licht,3)}
        ${pad('M39 219Q80 239 121 219L113 245Q110 253 98 254H62Q50 253 47 245Z','#c9d4db','#475b6b')}
        ${pad('M47 229Q80 245 113 229','none','#e5ecef',2)}
        <circle cx="100" cy="265" r="5" fill="#c3d0d5" stroke="#354d5b"/>
        <rect x="55" y="263" width="10" height="4" rx="2" fill="${t>0?'#ffcd79':'#9dabb5'}"/>
        ${pad('M68 111V87Q68 83 73 83H92V111Z',glas)}
        <rect x="68" y="77" width="24" height="10" rx="2" fill="#a88a64" stroke="#665641" stroke-width="1.2"/>
        ${pad('M80 43V95','none','#617689',6)}${pad('M80 43V95','none','#f8fafc',3)}
        ${pad(`M80 ${93-(temp!=null?Math.min(47,temp*.42):16)}V94`,'none','#b92836',2)}
        <circle cx="80" cy="94" r="3.6" fill="#b92836"/>
        ${temp!=null?`<text x="96" y="61" font-size="13" font-weight="700" fill="#9d2937">${nl(temp,0)} °C</text>`:''}
        ${pad(padVanDamp,'none',rand,12)}${pad(padVanDamp,'none',licht,8.5)}
        ${pad('M139 103V77Q139 71 133 71H122M237 156V190Q237 196 231 196H219','none','#4e86a1',9)}
        ${pad('M139 103V77Q139 71 133 71H122M237 156V190Q237 196 231 196H219','none',koel,5.5)}
        <g transform="translate(134 112) rotate(20)">
          <rect x="0" y="-13" width="123" height="26" rx="5" fill="${koel}" stroke="${rand}" stroke-width="2"/>
          ${pad('M5 -9H117M5 9H117','none',licht,1.3)}
          ${pad('M0 0H123','none',rand,9)}${pad('M0 0H123','none',licht,6)}
          ${pad('M100 8H23l4 -2m-4 2l4 2','none','#3d7c9c',1.5)}
        </g>
        ${t>0?`<g data-fase="damp-condensatie">${[0,1,2,3].map(i=>{
          const fase=t*260-i*24;
          if(fase<0)return '';
          const x=99+fase%166;
          return x<152?`<circle cx="${x}" cy="${96+(x-88)*.363}" r="2" fill="#728696"/>`:druppel(x,96+(x-88)*.363,'#67acd1',2.45);
        }).join('')}</g>`:''}
        ${erlenmeyer(279,189,205,opvangFractie,uit,'destillaat')}
        ${o.labels&&!N?leider('M85 30H77V41',89,34,'thermometer')+leider('M200 84H184L179 116',204,88,'koelwater')
          +leider('M67 207L40 224L28 234',12,248,'residu')+leider('M265 251H238L236 242',232,240,'destillaat','end'):''}
        ${N?numTag(65,49,N[0])+numTag(189,103,N[1])+numTag(280,253,N[2])+numTag(61,205,N[3])+numTag(79,262,N[4]):''}
      </svg>`;
    },
  });
  if(window.APP_ID!=='stoffenlab')Object.assign(APP,SCHEIDING_MACRO);
  // Vergroten schuift alleen het beeld; de lopende proef wordt niet herstart.
  if(window.APP_ID!=='stoffenlab'&&typeof document!=='undefined'){
    const view=document.querySelector('#view'), kaart=view.closest('.viewer-card');
    const knop=document.createElement('button');
    knop.id='scheidings-zoom';
    knop.type='button';
    knop.className='chipbtn';
    knop.textContent='Grote opstelling';
    knop.setAttribute('aria-controls',view.id);
    const vergroot=groot=>{
      kaart.toggleAttribute('data-opstelling-groot',groot);
      knop.setAttribute('aria-pressed',String(groot));
    };
    vergroot(false);
    knop.onclick=()=>vergroot(!kaart.hasAttribute('data-opstelling-groot'));
    kaart.querySelector('.ol-uitleg-frame').before(knop);
    const toon=showView;
    showView=v=>{
      vergroot(false);
      toon(v);
      const toelichting=kaart.querySelector('#caption .small');
      if(toelichting?.textContent==='Links de opstelling, rechts ingezoomd op de deeltjes.') {
        toelichting.textContent='In het dubbelbeeld zie je links de opstelling en rechts de deeltjes.';
      }
    };
  }

}
