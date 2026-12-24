import {svg,fmt} from '../mechatronica/lab.js';
const defs=`<defs>
<linearGradient id="diag-steel"><stop stop-color="#455b6e"/><stop offset=".2" stop-color="#9bb0c0"/><stop offset=".46" stop-color="#e4ebf1"/><stop offset=".75" stop-color="#93aaba"/><stop offset="1" stop-color="#4c6475"/></linearGradient>
<linearGradient id="diag-blue" x2="0" y2="100%"><stop stop-color="#68a3c0"/><stop offset="1" stop-color="#31566c"/></linearGradient>
<linearGradient id="diag-floor" x2="0" y2="100%"><stop stop-color="#ecf4fa"/><stop offset="1" stop-color="#cfdee9"/></linearGradient>
<linearGradient id="diag-thermal"><stop stop-color="#29235b"/><stop offset=".25" stop-color="#735290"/><stop offset=".55" stop-color="#c05170"/><stop offset=".77" stop-color="#ef8c45"/><stop offset="1" stop-color="#ffeaa8"/></linearGradient>
<radialGradient id="diag-heat"><stop stop-color="#fff5c3"/><stop offset=".22" stop-color="#ffc75b"/><stop offset=".52" stop-color="#ec694d"/><stop offset=".79" stop-color="#a44d83" stop-opacity=".85"/><stop offset="1" stop-color="#53285f" stop-opacity="0"/></radialGradient>
<pattern id="diag-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#cfdee9"/></pattern>
</defs>`;
const pipe=(d,hue,phase)=>`<path d="${d}" fill="none" stroke="#344c60" stroke-width="14" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#a9becb" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${hue}" stroke-width="4" stroke-dasharray="7 7" stroke-dashoffset="${phase}"/>`;
const screw=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#728c9f" stroke="#3b5567"/><path d="M${x-1.6} ${y+1.6}l3.2-3.2" stroke="#2f4758"/>`;
const steel=(x,y,w,h,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#diag-steel)" stroke="#425c6e" stroke-width="2"/>`;
const group=(x,y,inside)=>`<g transform="translate(${x} ${y})">${inside}</g>`;
const shadow=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="12" fill="#193445" opacity=".17"/>`;
function motor(x,y,angle=0) {
  return group(x,y,shadow(72,92,77)+
    `<path d="M-1 75H153L161 91H-9Z" fill="#466174" stroke="#263b4e" stroke-width="2"/>
    ${steel(12,56,157,15)}<path d="M21 27H118Q143 27 146 55Q143 79 120 83H21Z" fill="url(#diag-blue)" stroke="#354d5e" stroke-width="3"/>
    ${Array.from({length:6},(_,i)=>`<path d="M23 ${30+i*9}H129" stroke="#294d63" stroke-width="4"/><path d="M24 ${28+i*9}H130" stroke="#a7bac7" stroke-width="1"/>`).join('')}
    <ellipse cx="22" cy="55" rx="26" ry="28" fill="url(#diag-steel)" stroke="#344b5e" stroke-width="3"/>
    <ellipse cx="22" cy="55" rx="18" ry="20" fill="#2a4357"/>
    <g transform="translate(22 55) rotate(${angle})" fill="#95b3c5"><path d="M0 0q-10-12 0-17 13 3 0 17q12-10 17 0-3 13-17 0q10 12 0 17-13-3 0-17q-12 10-17 0 3-13 17 0Z"/><circle r="4" fill="#c0d0d8"/></g>
    ${steel(51,11,45,19)}${screw(58,18)}${screw(88,18)}`);
}
// De wijzer verschijnt pas als deze druk gemeten is; anders verraadt hij het antwoord.
function gauge(x,y,name,waarde,max){
  const hoek=typeof waarde==='number'?-133+264*Math.min(1,Math.max(0,waarde/max)):null;
  return group(x,y,`<circle r="29" fill="url(#diag-steel)" stroke="#334d5e" stroke-width="2"/>
  <circle r="23" fill="#fcfdff" stroke="#5b7689"/>${Array.from({length:9},(_,i)=>`<path transform="rotate(${-133+i*33})" d="M0-19v4" stroke="#40586b"/>`).join('')}
  ${hoek===null?'<text y="-4" text-anchor="middle" font-size="13" font-weight="700">?</text>':`<path d="M0 3V-15" transform="rotate(${hoek})" stroke="#9e542d" stroke-width="2.5"/><circle r="3" fill="#425d71"/>`}
  <text x="0" y="12" text-anchor="middle" font-size="9">${name}</text><text y="-34" text-anchor="middle" font-size="11">0 – ${max}</text>`);
}
// aan: per lampje true (aan), false (uit) of undefined (nog niet gemeten, dus een vraagteken).
function panel(x,y,name,labels,aan=[]){
  return group(x,y,shadow(59,106,65)+`<path d="M0 9L111 0l12 12v82l-12 12H0Z" fill="#8298a7" stroke="#364f61" stroke-width="2"/>
  <rect x="2" y="9" width="110" height="94" rx="6" fill="url(#diag-steel)" stroke="#425c6e"/>
  <rect x="12" y="20" width="90" height="20" rx="4" fill="#253c4f"/><text x="21" y="35" fill="#fff" font-size="${name.length>12?10.5:12}">${name}</text>
  ${labels.map((n,i)=>`<circle data-lamp="${n}:${aan[i]===undefined?'?':aan[i]?'aan':'uit'}" cx="${22+i*21}" cy="58" r="6.5" fill="${aan[i]===undefined?'#fff':aan[i]?'#37c06a':'#5f7380'}" stroke="${aan[i]?'#175c33':'#3b5364'}" stroke-width="1.5"/>${aan[i]===undefined?`<text x="${22+i*21}" y="62" text-anchor="middle" font-size="10">?</text>`:''}<text x="${22+i*21}" y="80" text-anchor="middle" font-size="10">${n}</text>`).join('')}
  ${[20,37,54,71,88].map(x=>screw(x,94)).join('')}`);
}
const cylinder=(x,y,f,hydraulic=false,onder=false)=>group(x,y,
  shadow(95,87,100)+steel(0,29,157,40)+
  `<rect x="10" y="35" width="136" height="28" rx="4" fill="#dee8ed" stroke="#405b6e"/>
  <rect x="12" y="37" width="${17+104*f}" height="24" fill="${hydraulic?'#efb06b':'#9ed0e1'}"/>
  ${steel(27+104*f,36,13,26,2)}
  ${steel(40+104*f,44,115-13*f,10,3)}
  ${steel(0,24,16,50)}${steel(143,24,16,50)}${screw(7,31)}${screw(150,31)}
  <path d="M12 25V12h9v12${onder?'m109 49v13h9v-13':'m109 0V12h9v12'}" fill="#6d8799" stroke="#42596c" stroke-width="2"/>`);
// Bolletjes op vaste afstand langs een gebroken lijn, `weg` beeldpunten opgeschoven.
function stippen(punten,weg,stap,kleur='#e08a1e',straal=3.2){
  const l=punten.slice(1).map((q,i)=>Math.hypot(q[0]-punten[i][0],q[1]-punten[i][1])), totaal=l.reduce((a,b)=>a+b,0);
  let uit='';
  for(let v=((weg%stap)+stap)%stap;v<totaal;v+=stap){let rest=v,i=0;while(i<l.length-1&&rest>l[i])rest-=l[i++];const f=rest/l[i];
    uit+=`<circle cx="${(punten[i][0]+(punten[i+1][0]-punten[i][0])*f).toFixed(1)}" cy="${(punten[i][1]+(punten[i+1][1]-punten[i][1])*f).toFixed(1)}" r="${straal}" fill="${kleur}" stroke="#7a4708" stroke-width=".8"/>`;}
  return uit;
}
// zicht(id): mag het beeld deze toestand laten zien? Ja als je de storing zelf inbouwde, na herstel of na de meting.
function electric(values,t,zicht){
  const light=values.current>.05&&values.load>7 ? Math.min(1,values.load/24) : 0;
  const open=id=>zicht(id)&&values[id]>2, los=open('switch'), draad=open('wire'), relais=open('relay'), retour=open('return');
  const kapot=()=>values.current<.05;
  const bekend=zicht('current'), stroom=bekend&&values.current>.05;
  const kring=[[121,100],[121,71],[224,71],[262,71],[400,71],[496,71],[496,117]], terug=[[496,155],[496,183],[121,183],[121,157]];
  const weg=t*Math.min(90,14+38*values.current);
  return `<path d="M121 100V71H224M262 71H336M384 71H496V117M496 151V183H121V157" fill="none" stroke="#496679" stroke-width="4"/>
  ${panel(39,85,'24 V DC',['+','−','PE'],[zicht('source')?values.source>1:undefined,zicht('source')?values.source>1:undefined,false])}
  ${draad&&kapot()?'<rect x="158" y="62" width="22" height="18" fill="#e4eef5"/><path d="M158 71l-6-6m6 6l-7 4M180 71l6-5m-6 5l7 5" stroke="#b3541e" stroke-width="2.5"/><text x="140" y="54">Draad onderbroken</text>':''}
  <g data-schakelaar="${los?'open':'dicht'}"><path d="M224 71L${los?'256 49':'262 71'}" stroke="#334f61" stroke-width="5" stroke-linecap="round"/><path d="M236 ${los?58:66}V38M228 38h16" stroke="#334f61" stroke-width="3"/>
  <circle cx="224" cy="71" r="5" fill="#fff" stroke="#3c596a" stroke-width="3"/><circle cx="262" cy="71" r="5" fill="#fff" stroke="#3c596a" stroke-width="3"/></g>
  <rect x="322" y="50" width="76" height="70" rx="6" fill="#eef3f7" stroke="#405b70" stroke-width="2"/>
  <g data-relais="${relais&&kapot()?'open':'dicht'}"><path d="M338 71L${relais&&kapot()?'376 58':'382 71'}" stroke="#334f61" stroke-width="5" stroke-linecap="round"/><path d="M360 ${relais&&kapot()?66:73}V92" stroke="#7e94a3" stroke-width="3" stroke-dasharray="4 3"/>
  <circle cx="337" cy="71" r="4.5" fill="#fff" stroke="#3c596a" stroke-width="2.5"/><circle cx="383" cy="71" r="4.5" fill="#fff" stroke="#3c596a" stroke-width="2.5"/>${relais&&!kapot()?'<circle cx="383" cy="71" r="8" fill="none" stroke="#b3541e" stroke-width="3"/>':''}
  <rect x="340" y="92" width="40" height="20" rx="2" fill="#c98a5a" stroke="#7a4b28"/>${Array.from({length:6},(_,i)=>`<path d="M${344+i*6} 92l4 20" stroke="#7a4b28" stroke-width="1.5"/>`).join('')}</g>
  <circle cx="496" cy="135" r="20" fill="#dfe8ef" stroke="#506c7d" stroke-width="3"/><circle cx="496" cy="135" r="17" fill="#ffcc55" opacity="${light}"/>
  <path d="M484 123l24 24m0-24l-24 24" stroke="#506c7d" stroke-width="2"/>
  ${retour?'<circle cx="310" cy="183" r="9" fill="none" stroke="#b3541e" stroke-width="3"/><text x="262" y="170">Slecht contact</text>':''}
  ${stroom?`<g data-stroom>${stippen(kring,weg,26)}${stippen(terug,weg,26)}</g>`:''}
  <text x="208" y="100">Schakelaar</text><text x="340" y="138">Relais</text><text x="528" y="140">Lamp</text>${stroom?'<text x="206" y="150">Bolletjes: stroom</text>':bekend?'<text x="206" y="150">Geen stroom</text>':''}`;
}
// Draaien staat 40 keer vertraagd; anders zie je de richting niet.
const TRAAG=40;
const wiel=(x,y,straal,tanden,graden)=>`<g transform="translate(${x} ${y}) rotate(${graden.toFixed(1)})"><path d="M${Array.from({length:tanden*4},(_,i)=>{const a=i*Math.PI/(tanden*2),q=i%4===1||i%4===2?straal+2:straal-2.5;return `${(q*Math.cos(a)).toFixed(1)} ${(q*Math.sin(a)).toFixed(1)}`;}).join('L')}Z" fill="url(#diag-steel)" stroke="#354f64" stroke-width="1.5"/><path d="M0 0V${-straal+4}" stroke="#b3541e" stroke-width="3"/><circle r="4" fill="#354f64"/></g>`;
function drivetrain(values,t,zicht,oorzaak=''){
  const motorToeren=typeof values.rpm==='number'?values.rpm:1500;
  const uitToeren=zicht('speed')&&typeof values.speed==='number'?values.speed:motorToeren/2;
  const hoek=toeren=>toeren*6*t/TRAAG, m=hoek(motorToeren), u=hoek(uitToeren);
  const los=zicht('speed')&&values.speed===0&&motorToeren>0, slijtage=zicht('ampBearing')&&/Lagerslijtage/.test(oorzaak);
  // Bij de trillingsproef schudt het lagerhuis mee met de gemeten trilling (vergroot).
  const tril=zicht('radial')&&values.radial&&t>0?Math.sin(t*47)*Math.min(4,values.radial*.6):0;
  const lager=`${steel(0,0,48,66)}<circle cx="24" cy="32" r="21" fill="#5a7386" stroke="#354f64" stroke-width="1.5"/><circle cx="24" cy="32" r="16" fill="#eef3f7"/>
    ${Array.from({length:7},(_,i)=>{const a=(u*.4+i*360/7)*Math.PI/180;return `<circle cx="${(24+12.5*Math.cos(a)).toFixed(1)}" cy="${(32+12.5*Math.sin(a)).toFixed(1)}" r="3.6" fill="#93a9b8" stroke="#354f64"/>`;}).join('')}
    <circle cx="24" cy="32" r="8.5" fill="url(#diag-steel)" stroke="#354f64" stroke-width="1.5"/><path d="M24 32l${(7*Math.sin(u*Math.PI/180)).toFixed(1)} ${(-7*Math.cos(u*Math.PI/180)).toFixed(1)}" stroke="#b3541e" stroke-width="2.5"/>
    ${slijtage?'<path d="M9 40l4 3 1 5M12 38l5 4" stroke="#b3261e" stroke-width="2.5" fill="none"/>':''}`;
  const a=u*Math.PI/180, spaak=k=>{const h=a+k*2*Math.PI/3;return `<path d="M45 43L${(45+20*Math.sin(h)).toFixed(1)} ${(43-36*Math.cos(h)).toFixed(1)}" stroke="${k?'#425c6e':'#b3541e'}" stroke-width="4"/>`;};
  return pipe(los?'M194 125H262':'M194 125H541','#7299b0',0)+(los?pipe('M306 125H541','#7299b0',0):'')+motor(83,70,m%360)+group(245,99,
    `<rect x="0" y="-4" width="101" height="70" rx="5" fill="#e8eff4" stroke="#425c6e" stroke-width="3"/>`+
    wiel(los?22:26,30,12.5,9,m)+wiel(los?72:65,30,25,18,-m/2*(uitToeren===0?0:1)+10)+(los?'<path d="M39 8v46" stroke="#b3261e" stroke-width="2" stroke-dasharray="4 3"/>':'')+
    screw(7,60)+screw(94,60))+
    group(371,93+tril,lager)+
    group(476,80,shadow(31,83,52)+`<ellipse cx="33" cy="43" rx="31" ry="45" fill="url(#diag-steel)" stroke="#425c6e" stroke-width="3"/><ellipse cx="45" cy="43" rx="22" ry="39" fill="#c3d1db" stroke="#425c6e" stroke-width="2"/>${[0,1,2].map(spaak).join('')}<ellipse cx="45" cy="43" rx="8" ry="13" fill="#4b6376"/>`)+
    `<text x="94" y="185">Aandrijving</text><text x="245" y="185">Overbrenging</text><text x="364" y="185">Lager / encoder</text><text x="488" y="185">Belasting</text>
    <text x="14" y="24">${t>0?`Draaien ${TRAAG}× vertraagd`:'Druk op Testcyclus om de as te laten draaien'}</text>${los?'<text x="245" y="88" fill="#8c2f13">Tandwielen los</text>':''}${slijtage?'<text x="352" y="84" fill="#8c2f13">Loopbaan beschadigd</text>':''}`;
}
// Slang met streepjes die `weg` beeldpunten zijn opgeschoven. Zonder stroming blijven ze staan.
const slang=(d,kleur,weg,naam)=>`<g data-slang="${naam}" data-weg="${weg.toFixed(1)}">${pipe(d,kleur,-weg)}</g>`;
export function fluidStand(values,t,h,anim) {
  const normalized=values.position==='In'?0:values.position==='Halfweg'?.5:values.position==='Uit'?1:
    typeof values.speed==='number'?Math.max(0,Math.min(1,values.speed/160)):.5;
  const plek=tijd=>Math.max(0,Math.min(1,anim.motion?anim.motion(tijd):values.speed<0?Math.max(.09,.8+tijd*values.speed/100):Math.min(tijd*.9,normalized)));
  const f=plek(t), beweegt=Math.abs(plek(t+.04)-plek(Math.max(0,t-.04)))>1e-4&&t>0;
  // De streepjes schuiven mee met de zuiger en staan dus stil aan het eind van de slag.
  // Alleen bij een lek gaat er nog lucht of olie de slang in terwijl de zuiger stilstaat of zakt.
  const lekt=t>0&&(h?values.speed<0:!beweegt&&values.flow>100), slag=f*70;
  return {f,beweegt,heen:h&&values.speed<0||!h&&values.flow>100?t*30:slag,terug:h&&values.speed<0?t*36:slag,lekt};
}
function fluid(values,t,h,anim,gemeten) {
  const {f,beweegt,heen,terug}=fluidStand(values,t,h,anim);
  const pers=h?'#bd7837':'#2786a3', afvoer=h?'#7d6136':'#8a5a3c';
  // De werkelijke stand van de schuif is een meetpunt; het beeld toont hem pas na die meting.
  const intrekken=gemeten.get('selector')==='Intrekken', kleurA=intrekken?afvoer:pers, kleurB=intrekken?pers:afvoer;
  const schuif=intrekken?-7:7;
  return slang('M150 132H242',pers,heen,'pers')+slang('M268 112V46H393V99',kleurA,heen,'A')+slang('M514 172V184H346V132H326',kleurB,terug,'B')+
    slang(h?'M285 152V190H130V172':'M285 152V176',afvoer,terug,'afvoer')+
    (h?group(54,116,steel(0,0,104,57)+`<rect x="9" y="24" width="86" height="26" rx="3" fill="#ccb083"/><circle cx="49" cy="8" r="20" fill="url(#diag-steel)" stroke="#40586c" stroke-width="2"/><path d="M42 3l15 5-15 6z" fill="#466578"/>`):
      group(47,96,steel(0,21,111,58,18)+steel(42,0,42,35)+screw(20,54)+screw(89,54))+steel(274,174,22,15,3)+(beweegt?'<path d="M285 191v11m-9-9l-7 8m25-8l7 8" stroke="#8a5a3c" stroke-width="2"/>':''))+
    gauge(195,87,'bar',gemeten.get(h?'pump':'supply'),h?160:10)+'<path d="M195 116V126" stroke="#344c60" stroke-width="5"/>'+
    group(242,110,steel(0,0,88,44)+`<rect x="7" y="7" width="74" height="30" rx="4" fill="#f4f8fb" stroke="#425d71"/>
      <g data-schuif="${intrekken?'in':'uit'}" fill="none" stroke-width="5" stroke-linecap="round"><path d="${intrekken?'M10 22H78':'M10 22Q26 22 26 10'}" stroke="${pers}"/><path d="${intrekken?'M26 10Q28 34 43 36':'M78 22Q43 22 43 36'}" stroke="${afvoer}"/></g>
      <rect x="${-20+schuif}" y="14" width="20" height="16" rx="3" fill="#6e899e" stroke="#425d71"/>`)+
    cylinder(377,87,f,h,true)+gauge(330,46,'bar',gemeten.get(h?'valve':'cylinder'),h?160:10)+
    '<text x="45" y="203">'+(h?'Pomp, reservoir':'Luchtverzorging')+'</text><text x="'+(h?172:180)+'" y="'+(h?181:172)+'">Stuurventiel</text><text x="425" y="203">Cilinder</text>'+(h?'':'<text x="304" y="201">Lucht uit</text>');
}
// Wat de sensor ziet: het voorwerp komt en gaat. Zonder testcyclus staat het voor de sensor.
const aanwezig=t=>t===0||Math.cos(t*2.1)>-.1;
function sensor(kind,t,fout){
  const dicht=aanwezig(t), weg=dicht?0:34;
  const shell=steel(8,30,82,35)+screw(15,35)+screw(83,35);
  const led=(x,y,aan)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${aan?'#37c06a':'#5f7380'}" stroke="#23424f"/>`;
  if(kind.startsWith('Inductief')||kind.startsWith('Capacitief')){
    const cap=kind.startsWith('Capacitief'), afstand=fout?16:0;
    const veld=[9,15,21].map((q,i)=>`<path d="M${95+i*4} ${38-q}q${8+i*3} ${q} 0 ${2*q}" fill="none" stroke="#2786a3" stroke-width="1.8" opacity="${.35+.65*((t*1.5+1-i/3)%1)}"/>`).join('');
    return group(33,85,`<path d="M5 38h20" stroke="#344b5c" stroke-width="7"/>${steel(25,27,64,23,9)}`+
      Array.from({length:10},(_,i)=>`<path d="M${30+i*5} 28v21" stroke="#5b7689" stroke-width="1"/>`).join('')+led(40,38,(dicht&&!fout)||cap&&fout)+veld+
      (cap?`<rect x="114" y="4" width="26" height="70" rx="3" fill="#eef6fa" stroke="#526d80" stroke-width="2"/><rect x="116" y="${(fout||!dicht)&&!(!fout&&dicht)?62:22}" width="22" height="${(fout||!dicht)?10:50}" fill="#7fb9d6"/>${fout?'<path d="M117 18v44" stroke="#8b6a3c" stroke-width="5"/>':''}`
        :`<rect x="${112+afstand}" y="${12+weg}" width="22" height="53" rx="3" fill="#8c9fad" stroke="#526d80"/>`));
  }
  if(kind.startsWith('Optisch')){const raak=!fout&&!dicht;
    return group(38,85,shell+led(24,47,raak)+`<circle cx="83" cy="46" r="11" fill="#9ad0e2" stroke="#416274" stroke-width="2"/>
      <path d="M94 44L${dicht&&!fout?112:140} ${fout?20:44}" stroke="#c0392b" stroke-width="2" stroke-dasharray="5 3" stroke-dashoffset="${-t*30}"/>${raak?`<path d="M140 50H94" stroke="#c0392b" stroke-width="2" stroke-dasharray="5 3" stroke-dashoffset="${-t*30}"/>`:''}
      ${steel(138,29,10,34,2)}<rect x="110" y="${dicht?34:78}" width="16" height="24" rx="2" fill="#d6a866" stroke="#7a5a2c"/>`);}
  if(kind.startsWith('Temperatuur')){const T=.5+.3*Math.sin(t*.8);
    return group(48,85,`<rect x="4" y="43" width="114" height="32" rx="4" fill="rgb(${Math.round(150+80*T)} ${Math.round(205-40*T)} ${Math.round(215-90*T)})" stroke="#4b677a"/>${steel(32,17,56,17)}${steel(57,34,7,33,2)}<path d="M95 30V66" stroke="#fff" stroke-width="7"/><path d="M95 66V${62-26*T}" stroke="#c0392b" stroke-width="4"/><path d="M91.500 30V66M98.500 30V66" stroke="#4b677a"/>`);}
  if(kind.startsWith('Druk')){const P=.45+.3*Math.sin(t*1.2);
    return group(49,83,pipe('M4 71H118','#4a89a0',-t*20)+steel(46,45,21,24)+`<path d="M47 55q10 ${-10*P} 20 0" fill="none" stroke="#b3541e" stroke-width="2.5"/><circle cx="56" cy="24" r="23" fill="url(#diag-steel)" stroke="#3d5669" stroke-width="2"/><circle cx="56" cy="24" r="17" fill="#f4f9fb"/><path d="M56 24V10" transform="rotate(${-120+240*P} 56 24)" stroke="#b3541e" stroke-width="2.5"/>`);}
  if(kind.startsWith('Encoder')){const gr=t*70;
    return group(50,83,`<g transform="translate(60 50)"><circle r="30" fill="#eef3f7" stroke="#405c70" stroke-width="2"/><g transform="rotate(${gr.toFixed(1)})">${Array.from({length:12},(_,i)=>`<path d="M-3.5 -27h7l-1.500 11h-4z" fill="#294a60" transform="rotate(${i*30})"/>`).join('')}</g><circle r="8" fill="url(#diag-steel)" stroke="#405c70"/></g>
      <rect x="44" y="4" width="32" height="13" rx="3" fill="#334e63"/><path d="M60 17v8" stroke="#c0392b" stroke-width="3"/>${led(70,10.5,(gr%30)<8||(gr%30)>22)}`);}
  if(kind.startsWith('Eindstand')){const hoek=dicht?0:-24;
    return group(42,85,shell+led(24,47,dicht&&!fout)+`<g transform="rotate(${hoek} 45 32)"><path d="M45 32l29-14" stroke="#4d6c7d" stroke-width="5"/><circle cx="74" cy="17" r="8" fill="url(#diag-steel)" stroke="#38566b" stroke-width="2"/></g>
      <path d="M${dicht?66:96} 9V-2H150V9Z" fill="#859cab" stroke="#405c70" stroke-width="1.5"/>`);}
  return group(49,86,shell+led(24,47,dicht)+`<rect x="${100}" y="${28+weg}" width="24" height="38" rx="3" fill="#8c9fad" stroke="#526d80"/>`);
}
// Signaal op de monitor. Zonder meting blijft het scherm een vraag.
function monitor(uit,t,zien){
  if(!zien)return '<text x="50" y="42" text-anchor="middle">?</text>';
  const x=i=>14+i*1.2, hoog=28, laag=46;
  if(uit==='Geen uitgang')return '<text x="50" y="42" text-anchor="middle" font-size="11">geen signaal</text>';
  const vorm=k=>{const tijd=t-(60-k)*.05, aan=aanwezig(tijd<=0?tijd-1.5:tijd);
    if(uit==='Blijft laag')return laag; if(uit==='Blijft hoog')return hoog;
    if(uit==='Constant te hoog')return 31+2*Math.sin(tijd*.8); if(uit==='Stabiel laag')return 44;
    if(uit==='Pulsen met extra flanken')return (Math.floor(tijd*5)%2?hoog:laag)+((k*7)%11<2?-(Math.floor(tijd*5)%2?-18:18):0);
    return aan?hoog:laag;};
  return `<path d="M${Array.from({length:61},(_,k)=>`${x(k).toFixed(1)} ${vorm(k).toFixed(1)}`).join('L')}" fill="none" stroke="#2a6263" stroke-width="2"/>`;
}
function electronics(id,values,t,sensorKind,zicht){
  const f=values.actuator==='Uit'||values.position==='In'?0:values.position==='Halfweg'?.5:1;
  const plcLab=id==='plc', telt=plcLab||values.timer!==undefined;
  const stroke=telt?Math.max(0,t-values.timer):t;
  const aan=(key,mits=true)=>zicht(key)&&values[key]!==undefined?values[key]==='Aan'&&mits:undefined;
  // De uitgang gaat pas aan als de tijd om is. Bij een vaste overbrugging klopt dat niet: dan is de uitgang aan terwijl T0 uit blijft.
  const klaar=t>0&&(!telt||values.timerQ!=='Aan'||t>=values.timer);
  const signaal=(d,ja)=>pipe(d,ja?'#37a05f':'#8ea2b0',ja?-t*34:0);
  const ingang=['start','guard','part','pressure'].map(k=>aan(k)), uitgang=aan('out',klaar), relais=aan('relay',klaar);
  const sensorLab=id==='sensoren', gevoed=zicht('power')?values.power>5:undefined, draad=zicht('wire')?values.wire!=='Onderbroken':undefined;
  return signaal(sensorLab?'M166 118H176':'M147 118H176',plcLab?ingang[2]:sensorLab?gevoed:false)+signaal('M298 118H323',plcLab?uitgang:sensorLab?gevoed&&draad!==false:false)+signaal('M445 118H478',plcLab?relais:sensorLab?gevoed&&draad!==false:false)+
    (sensorLab?`<g transform="translate(2 17) scale(.86)">${sensor(sensorKind,t,zicht('alignment')&&values.alignment!=='Goed')}</g>`:
      group(50,87,steel(0,28,62,45)+steel(14,9,30,26)+`<path d="M44 22h22" stroke="#c0392b" stroke-width="3" stroke-dasharray="4 3" stroke-dashoffset="${-t*24}"/><rect x="68" y="${plcLab&&zicht('part')&&values.part==='Uit'?52:10}" width="24" height="26" rx="2" fill="#d6a866" stroke="#7a5a2c"/>`))+
    (plcLab?panel(175,63,'PLC',['I0','I1','I2','I3'],ingang)+group(175,63,`<g font-size="10"><rect x="12" y="84" width="90" height="17" rx="3" fill="#e9f0f4" stroke="#4b6578"/><circle cx="22" cy="92.500" r="4.500" fill="${uitgang===undefined?'#fff':uitgang?'#37c06a':'#5f7380'}" stroke="#3b5364"/><text x="30" y="96">Q0</text><rect x="50" y="89" width="46" height="7" rx="2" fill="#fff" stroke="#4b6578"/><rect x="50" y="89" width="${zicht('timer')&&values.timer?46*Math.min(1,t/Math.max(values.timer,.05))*(ingang.every(q=>q!==false)?1:0):0}" height="7" rx="2" fill="#e08a1e"/></g>`)
      :panel(175,63,sensorLab?'Meetconverter':'PLC',sensorLab?['24V','IN','OUT']:['I0','I1','T0','Q0'],sensorLab?[gevoed,gevoed&&draad!==false,gevoed&&draad!==false]:[null,null,null,null]))+
    panel(322,63,sensorLab?'Signaalmonitor':'Veldrelais',['24V','IN','OUT'],plcLab?[true,relais===undefined?undefined:relais,relais]:sensorLab?[true,gevoed&&draad!==false,zicht('output')?values.output!=='Geen uitgang'&&values.output!=='Blijft laag':undefined]:[null,null,null])+
    (plcLab||id==='systematisch'?cylinder(456,91,Math.min(f,(plcLab&&values.relay==='Uit'?0:stroke)*.8)):group(475,88,steel(0,12,101,68)+`<rect x="7" y="20" width="87" height="36" rx="3" fill="#dcebe8"/>${monitor(values.output,t,zicht('output'))}`))+
    '<text x="42" y="196">Sensor / ingang</text><text x="189" y="196">Besturing</text><text x="336" y="196">Uitgang</text><text x="491" y="196">'+(sensorLab?'Signaal':'Proces')+'</text>'+(plcLab?'<text x="14" y="24">Groen: aan · grijs: uit · ?: nog niet gemeten</text>':'');
}
function heat(t,values,gemeten){
  const coil=(x,y)=>group(x,y,steel(0,0,88,83)+
    Array.from({length:7},(_,i)=>`<path d="M${12+i*11} 7v68" stroke="#5a788b" stroke-width="3"/>`).join(''));
  // Gas als stippen, vloeistof als strepen. Hoge druk is warm gekleurd, lage druk blauw.
  const leiding=(d,kleur,gas,naam)=>`<g data-leiding="${naam}">${pipe(d,'none',0)}<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${gas?4.5:6}" stroke-linecap="${gas?'round':'butt'}" stroke-dasharray="${gas?'0.1 9':'13 5'}" stroke-dashoffset="${-t*(gas?26:14)}"/></g>`;
  const laag='#1f7da6', hoog='#c2521b';
  return leiding('M157 112H214',laag,true,'zuig')+leiding('M368 112H401',hoog,true,'pers')+
    leiding('M443 166V183H302',hoog,false,'vloeistof')+leiding('M302 183H110V166',laag,false,'inspuit')+
    pipe('M604 154H489','#317e9d',-t*16)+pipe('M489 124H604','#c2521b',-t*16)+
    coil(69,84)+motor(223,70,120*t)+coil(401,84)+gauge(519,72,'bar',gemeten.get('high'),50)+'<path d="M489 92H498" stroke="#344c60" stroke-width="5"/>'+
    `<circle cx="302" cy="183" r="13" fill="#ad9d7f" stroke="#40596c" stroke-width="2"/><path d="M293 177l18 12v-12l-18 12z" fill="#fff"/>
    <path d="M55 108H21m12-6l-12 6 12 6m22 21H21m12-6l-12 6 12 6" fill="none" stroke="#417b98" stroke-width="3" opacity="${Math.min(1,values.flow/2100)}"/>
    <text x="55" y="204">Verdamper</text><text x="252" y="62">Compressor</text><text x="322" y="204">Expansieventiel</text><text x="440" y="204">Condensor</text><text x="558" y="112">Water uit</text><text x="558" y="178">Water in</text>
    <text x="14" y="24">Stippen: gas · strepen: vloeistof</text><text x="14" y="42">Oranje: hoge druk · blauw: lage druk</text>`;
}
export function machine(parent,onPoint){
  const picture=svg(parent,'Installatie met genummerde meetlocaties','0 0 640 248');
  picture.addEventListener('click',event=>{
    const location=event.target.closest('[data-location]')?.getAttribute('data-location');
    if(location!==null&&location!==undefined)onPoint(+location);
  });
  const centers=[93,245,391,533];
  return (system,values,elapsed,state,scene,open=false)=>{
    const thermal=system.id==='thermografie'&&scene;
    const id=system.id;
    const gemeten=new Map(state.history.filter(meting=>!state.repaired||meting.after).map(meting=>[meting.id,meting.value]));
    const zicht=meting=>open||state.repaired||gemeten.has(meting);
    const draw=id==='elektrisch'?electric(values,elapsed,zicht):['motor','trillingen','thermografie'].includes(id)?drivetrain(values,elapsed,zicht,state.repaired?'':state.current.cause):
      ['pneumatisch','hydraulisch'].includes(id)?fluid(values,elapsed,id==='hydraulisch',state.repaired?{}:state.current.animation,gemeten):
      id==='warmtepomp'?heat(elapsed,values,gemeten):electronics(id,values,elapsed,state.current.values.sensor??'',zicht);
    const actualTemps=[values.connector,values.motor,values.bearing,values.shadow];
    const hot=thermal?actualTemps.map((temp,i)=>{
      const factor=Math.max(0,(temp-29)/60);
      return `<ellipse cx="${[173,209,395,516][i]}" cy="${[92,129,130,141][i]}" rx="${23+factor*37}" ry="${15+factor*32}" fill="url(#diag-heat)" opacity="${Math.min(1,.18+factor)}"/>`;
    }).join(''):'';
    picture.innerHTML=defs+`<rect width="640" height="248" fill="url(#diag-floor)"/><rect width="640" height="248" fill="url(#diag-grid)"/>
      <g fill="#20354b" font-size="13" font-family="sans-serif">${draw}
      ${thermal?`<rect width="640" height="210" fill="#39295c" opacity=".79"/>${hot}<rect x="448" y="15" width="162" height="9" fill="url(#diag-thermal)" stroke="#fff"/><text x="448" y="40" fill="#fff">25 °C</text><text x="572" y="40" fill="#fff">90 °C</text>`:''}
      ${centers.map((x,i)=>`<g data-location="${i}" style="cursor:pointer"><rect x="${x-28}" y="207" width="56" height="39" rx="12" fill="#e5f0f8" stroke="#426981" stroke-width="2"/>
        <circle cx="${x-13}" cy="226" r="4" fill="#446b81"/><text x="${x+5}" y="232" text-anchor="middle" font-size="17">${i+1}</text></g>`).join('')}</g>`;
  };
}

export function ladderDrawing(parent){
  const drawing=svg(parent,'Contactplan voor de PLC', '0 0 640 164');
  const contact=(x,y,label,on)=>{
    const fill=on===undefined?'#526b7e':on?'#247858':'#8c5c37';
    return `<path d="M${x-12} ${y-11}v22m24-22v22" stroke="${fill}" stroke-width="3"/>
      <text x="${x}" y="${y-19}" text-anchor="middle">${label}</text>
      <text x="${x}" y="${y+28}" text-anchor="middle" fill="${fill}">${on===undefined?'?':on?'Aan':'Uit'}</text>`;
  };
  return evidence=>{
    const yes=id=>evidence.has(id)?evidence.get(id)==='Aan':undefined;
    drawing.innerHTML=`<rect width="640" height="164" fill="#edf4f8"/>
      <g fill="#20354b" font-size="13" font-family="sans-serif" stroke-linecap="round">
      <path d="M27 21v123M610 21v123M27 62H88m24 0h82m24 0h82m24 0h82m24 0h56m99 0h25M27 127H166m24 0h330m62 0h28" fill="none" stroke="#607a8d" stroke-width="3"/>
      ${['start','guard','part','pressure'].map((id,i)=>contact(100+106*i,62,'I0.'+i,yes(id))).join('')}
      <rect x="486" y="34" width="99" height="55" rx="4" fill="#dbe9f0" stroke="#607a8d"/>
      <text x="494" y="55">T0 · TON</text><text x="494" y="75">${evidence.has('timer')?fmt(evidence.get('timer'))+' s':'Normaal 0,8 s'}</text>
      ${contact(178,127,'T0 klaar',yes('timerQ'))}
      <path d="M531 115q-18 12 0 24m39-24q18 12 0 24" fill="none" stroke="#607a8d" stroke-width="3"/>
      <text x="551" y="130" text-anchor="middle">Q0.0</text>
      <text x="551" y="152" text-anchor="middle">${evidence.has('out')?evidence.get('out'):'?'}</text></g>`;
  };
}
