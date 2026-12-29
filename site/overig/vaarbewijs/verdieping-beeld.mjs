/* Zelf getekende statische en instelbare educatieve modellen, geen navigatiehulpmiddel. */
const c={zwart:'#111827',blauw:'#2775dd',groen:'#46d889',rood:'#df4545',wit:'#ffffff'};
const text=(x,y,s,anchor='middle',fill='#24364a')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="sans-serif" font-weight="600" font-size="16" fill="${fill}">${s}</text>`;
const boot=(x,y,hoek=0,v='motor')=>`<g transform="translate(${x} ${y}) rotate(${hoek})"><path d="M0 -43Q19 -25 18 34H-18Q-19 -25 0 -43Z" fill="#8099ab" stroke="#304758" stroke-width="2"/>${v==='zeil'?'<path d="M0 -31V24H-27Z" fill="#fff" stroke="#304758"/>':v==='roeien'?'<path d="M-35 2H35" stroke="#6b4f37" stroke-width="5"/>':v==='groot'?'<rect x="-15" y="-25" width="30" height="50" fill="#dbe4e9" stroke="#304758"/>':'<rect x="-10" y="-8" width="20" height="22" fill="#f3f5f7"/>'}</g>`;
const pijl=(a,b,d,e)=>`<path d="M${a} ${b} L${d} ${e}" stroke="#284b62" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#arr)" fill="none"/>`;
const licht=(x,y,kleur,rand='#25364b')=>`<circle cx="${x}" cy="${y}" r="12" fill="${c[kleur]}" stroke="${rand}" stroke-width="2"/>`;
const teken=(x,y,v,k)=>v==='bol'?licht(x,y,k):v==='kegel'?`<path d="M${x-14} ${y-10}H${x+14}L${x} ${y+15}Z" fill="${c[k]}" stroke="#25364b"/>`:v==='wimpel'?`<path d="M${x-14} ${y-12}L${x+25} ${y}L${x-14} ${y+12}Z" fill="${c[k]}" stroke="#25364b"/>`:licht(x,y,k,'#d7e2e8');
export function extraBeeld(v){
 let inner='',desc='';
 if(v.groep==='daglicht'){
  const nacht=!!v.nacht;
  inner=`<rect width="480" height="300" fill="${nacht?'#162b40':'#dcebf0'}"/><rect y="225" width="480" height="75" fill="${nacht?'#25445e':'#8fc5d8'}"/><path d="M88 206H391L350 244H121Z" fill="#546b7b" stroke="#263b4b" stroke-width="2"/><rect x="200" y="176" width="90" height="30" fill="#dce4e6" stroke="#263b4b"/>`;
  if(v.vorm==='werk'){
   inner+='<path d="M160 184V65M320 184V65" stroke="#445a6a" stroke-width="5"/><path d="M160 65l15 16 -15 16 -15 -16Z M160 113l15 16 -15 16 -15 -16Z" fill="#168b57" stroke="#25364b"/>'+licht(320,81,'rood');
   desc='Aan de linkerzijde twee groene ruiten boven elkaar, rechts één rode bol.';
  }else if(v.vorm==='veer'){
   inner+='<path d="M245 176V75" stroke="#97acb9" stroke-width="5"/>'+licht(245,80,'groen','#fff')+licht(245,124,'wit','#fff');
   desc='Nachtbeeld van een veerpont met een groen boven een wit rondom schijnend licht; overige lichten niet afgebeeld.';
  }else{
   const x=v.vorm==='wimpel'?130:245;
   inner+=`<path d="M${x} 176V43" stroke="${nacht?'#97acb9':'#445a6a'}" stroke-width="4"/>`;
   if(v.vorm==='kegel'&&v.kleur==='zwart')inner+='<path d="M245 78V176H325Z" fill="#faf8f3" stroke="#445a6a"/>';for(let i=0;i<v.aantal;i++)inner+=teken(x,56+i*48,v.vorm,v.kleur);
   desc=`${nacht?'Nacht':'Dag'}: ${v.aantal} ${v.kleur==='wit'&&!(v.aantal===1&&v.vorm==='licht')?'witt':v.kleur==='zwart'?'zwart':v.kleur}${v.aantal===1 && v.vorm==='licht'?'':'e'} ${v.aantal===1?v.vorm:v.vorm==='licht'?'lichten':v.vorm==='bol'?'bollen':v.vorm+'s'} op een schematisch schip. Alleen het relevante teken is uitgelicht.`;
  }
 }else if(v.groep==='doorgang'){
  inner='<rect width="480" height="300" fill="#b9dded"/><rect width="105" height="300" fill="#acbd92"/><rect x="375" width="105" height="300" fill="#acbd92"/>';
  if(v.soort==='brug')inner+='<rect x="45" y="88" width="60" height="26" fill="#747f87"/><rect x="375" y="88" width="60" height="26" fill="#747f87"/><rect x="87" y="114" width="18" height="110" fill="#89969c"/><rect x="375" y="114" width="18" height="110" fill="#89969c"/>'+(v.lichten[0]==='groen'?'<path d="M105 88L170 20L188 38L105 114Z M375 88L310 20L292 38L375 114Z" fill="#747f87" stroke="#495a66"/>':'<rect x="105" y="88" width="270" height="26" fill="#747f87" stroke="#495a66"/>');
  else inner+='<path d="M90 105V300H120V105M390 105V300H360V105" fill="#89969c" stroke="#526571"/>'+(v.lichten[0]==='groen'?'<path d="M120 105V185M360 105V185" stroke="#526571" stroke-width="12"/>':'<path d="M120 105L240 155L360 105" stroke="#526571" fill="none" stroke-width="12"/>');
  inner+=`<rect x="407" y="35" rx="8" width="44" height="${v.lichten.length*40+12}" fill="#24364a"/>`;
  v.lichten.forEach((kleur,i)=>inner+=licht(429,61+i*40,kleur,'#dbe5e9'));
  inner+=text(240,277,v.soort==='brug'?'Beweegbare brug':'Sluis · invaarzijde');
  desc=`${v.soort}: vaste lichten van boven naar beneden: ${v.lichten.join(', ')}. Schematische doorgang, stand niet afleiden uit de bouwvorm.`;
 }else if(v.groep==='seinen'){
  if(v.nood){inner='<rect y="198" width="480" height="102" fill="#b9dded"/><path d="M115 183H360L330 220H143Z" fill="#546b7b"/><circle cx="238" cy="111" r="13" fill="#9d795e"/><path d="M238 124V175M238 136L193 85M238 146L268 164" stroke="#465b6b" stroke-width="12" stroke-linecap="round"/><path d="M193 85L145 65L160 104Z" fill="#d95d49"/><path d="M161 57Q215 35 270 65" fill="none" stroke="#526571" stroke-dasharray="5 5"/>';desc='Een opvarende zwaait overdag met een vlag.';}
  else {
   const gap=v.stoten.every(x=>x===.25)?.25:1, duur=v.stoten.reduce((a,x)=>a+x,0)+gap*(v.stoten.length-1), schaal=380/Math.max(duur,4);let x=50;
   inner='<rect x="35" y="80" width="410" height="135" rx="8" fill="#fff" stroke="#a9b9c9"/>'+text(240,57,'Sterk vereenvoudigde tijdlijn');
   v.stoten.forEach(t=>{inner+=`<rect x="${x}" y="123" width="${t*schaal}" height="55" rx="3" fill="#456d91"/>`;x+=(t+gap)*schaal;});
   inner+=pijl(50,230,430,230)+text(240,257,'Tijd →');
   desc='Tijdlijn, van links naar rechts: '+v.stoten.map(t=>t===4?'lang':t===1?'kort':'zeer kort').join(', ')+'. Geen echt geluidssein.';
  }
 }else{
   inner='<rect width="480" height="300" fill="#b9dded"/>';
   const typen={motor:'Motorboot',zeil:'Zeilschip',roeien:'Roeiboot',groot:'Groot motorschip'};
   if(v.scene==='cross'){
    inner+=boot(235,220,0,v.a)+boot(365,104,270,v.b)+pijl(235,175,235,104)+pijl(320,104,235,104)+text(235,283,'A · '+typen[v.a])+text(365,50,'B · '+typen[v.b]);
    desc='A vaart naar boven, B nadert van rechts. A: '+typen[v.a]+'; B: '+typen[v.b]+'. Alleen de kruisende koersen zijn afgebeeld.';
   }else if(v.scene==='bank'){
    inner+='<rect width="80" height="300" fill="#acbd92"/><rect x="400" width="80" height="300" fill="#acbd92"/>'+boot(350,220)+boot(170,108,90)+pijl(350,175,350,108)+pijl(215,108,350,108)+text(350,283,'A')+text(170,50,'B');
    desc='A vaart langs de rechteroever in eigen vaarrichting; B nadert dwars op zijn koers.';
   }else if(v.scene==='overtake'||v.scene==='wind'){
    const zeil=v.scene==='wind';
    inner+=boot(240,220,0,zeil?'zeil':'motor')+boot(240,80,0,zeil?'zeil':'motor')+pijl(240,175,240,132)+text(300,220,'Oploper','start')+text(300,80,'Opgelopene','start');
    if(zeil)inner+=pijl(50,105,155,105)+text(100,80,'Wind');
    desc='Oploper komt van achteren, beide varen dezelfde richting uit.'+(zeil?' Wind van links naar rechts.':'');
   }else if(v.scene==='haven'){
    inner+='<path d="M0 180H180V300H0ZM300 180H480V300H300Z" fill="#acbd92"/>'+boot(240,245)+boot(350,112,270,'groot')+pijl(240,200,240,110)+pijl(305,112,240,112);
    desc='Kleine boot vaart een haven uit naar hoofdvaarwater, groot schip nadert van rechts.';
   }else{
    inner+='<rect width="70" height="300" fill="#acbd92"/><rect x="410" width="70" height="300" fill="#acbd92"/>'+boot(240,220,0,v.klein&&!v.afvarendKlein?'motor':'groot')+boot(240,80,180,v.afvarendKlein?'motor':'groot')+pijl(240,175,240,130)+text(85,240,'Opvaart','start')+text(85,65,'Afvaart','start')+pijl(380,55,380,245)+text(380,25,'Stroom');
    if(v.scene==='blauw')inner+='<rect x="251" y="190" width="25" height="25" fill="#62b7ec" stroke="white" stroke-width="4"/><circle cx="279" cy="184" r="8" fill="#fff" stroke="#334155"/>';
    desc='Opvaart tegen de stroom in, afvaart met de stroom mee.'+(v.scene==='blauw'?' Lichtblauw bord met wit flikkerlicht aan stuurboord; flikkeren is niet geanimeerd.':'');
   }
 }
 return {inner,desc};
}
