import {warmtekleur, warmteschaal, bearing, bolt, flow, label, motor, pipe, repeat, shaft, text, blue, cyan, orange, green} from '../machines/beeld.js';
import {atmospheric, compressor, ports, valve} from './model.js';

export function compressorView(p,r,t,v) {
  const warm=v.overlay==='Temperatuur', legenda=(lx,ly)=>warm?warmteschaal(lx,ly,110,0,300):'';
  const x = 176+(r.volume-0.008)*475;
  const left = 'M51 112 H98 V166 H188';
  const right = 'M168 202 H98 V246 H55';
  const pin = [465-38*Math.cos(2*Math.PI*t),184+38*Math.sin(2*Math.PI*t)];
  if (p.type === 'Schroefcompressor') return screwView(p,r,t,v,warm,legenda);
  const inlaat=r.state==='Aanzuigen'&&p.n>0, uitlaat=r.state==='Afvoeren', persdruk=warm?warmtekleur(r.temperature,0,300):'#dcf0f9';
  return `${pipe('M51 112 H98 V166 H130',17)}${pipe('M130 202 H98 V246 H55',17)}
    <path d="M264 94 H422 Q461 86 509 123 Q570 177 520 243 Q484 278 432 271 H254Z" fill="url(#gietwerk)" stroke="#344b60" stroke-width="3"/>
    <circle cx="465" cy="184" r="60" fill="url(#staal)" stroke="#344b60" stroke-width="3"/>
    ${repeat(10,i=>`<path d="M${182+i*17} 116 V132 M${182+i*17} 234 V250" stroke="#5d7386" stroke-width="6"/>`)}
    <rect x="151" y="131" width="221" height="104" rx="12" fill="url(#snede)" stroke="#344b60" stroke-width="3"/>
    <rect x="162" y="149" width="217" height="69" fill="#eaf1f6" stroke="#344b60"/>
    <rect x="162" y="150" width="${x-162}" height="67" fill="${warm?warmtekleur(r.temperature,0,300):'url(#water)'}"/>
    <path d="M${x} 184 L${pin[0]} ${pin[1]}" stroke="#253b52" stroke-width="15"/>
    <path d="M${x} 184 L${pin[0]} ${pin[1]}" stroke="url(#staal)" stroke-width="11"/>
    <rect x="${x}" y="148" width="23" height="72" rx="3" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <path d="M${x+4} 149 V218 M${x+9} 149 V218" stroke="#243a4b" stroke-width="2"/>
    ${bearing(465,184,22)}${bolt(...pin,8)}
    <path d="M112 140 H166 V228 H112Z" fill="url(#snede)" stroke="#30495d" stroke-width="2.5"/>
    <path d="M110 157 H168 V175 H110Z M110 193 H126 V188 H150 V194 H168 V210 H150 V216 H126 V211 H110Z" fill="#dcf0f9"/>
    <path d="M112 157 H166 M112 175 H166 M112 193 H126 V188 H150 V194 H166 M112 211 H126 V216 H150 V210 H166" fill="none" stroke="#30495d" stroke-width="1.8"/>
    <g data-klep="${inlaat?'open':'dicht'}"><path d="M${inlaat?172:166} 153V179" stroke="#be5a28" stroke-width="5"/><path d="M${inlaat?172:166} 166H150M146 160V172" stroke="#30495d" stroke-width="2.5"/></g>
    <g data-klep="${uitlaat?'open':'dicht'}"><path d="M${uitlaat?139:148} 190V214" stroke="#be5a28" stroke-width="5"/><path d="M127 202 ${repeat(5,i=>`L${127+((uitlaat?139:148)-127)*(i+1)/5} ${i%2?206:198} `)}" fill="none" stroke="#30495d" stroke-width="1.8"/></g>
    ${v.flow && r.state==='Aanzuigen'?flow(left,t):''}${v.flow && r.state==='Afvoeren'?flow(right,t,orange):''}
    ${label('Inlaatklep',50,66,166,157)}${label('Cilinderkop',241,74,164,179)}
    ${label('Zuiger',347,61,x,168)}${label('Krukas',537,77,465,184,'end')}${label('Persklep',60,290,144,210)}
    ${legenda(455,318)}${text(r.state,328,330)}`;
}

// Bovenaanzicht van twee rotoren die in het midden in elkaar grijpen. De groeven vormen samen V-vormige kamers.
// Een kamer schuift naar de perszijde en wordt daar steeds korter, doordat de tanden hem achteraan afsluiten.
export const SCHROEF = {links:160, lengte:320, midden:180, straal:35, steek:80, tand:27};
const groef = (hoek,kant) => SCHROEF.midden+kant*SCHROEF.straal*(1-Math.cos(hoek));
function band(top,breedte,kant) {
  const rand=Array.from({length:13},(_,i)=>{const h=Math.PI*i/12;return [top+SCHROEF.lengte*i/12,groef(h,kant)];});
  return `M${rand.map(([x,y])=>`${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}L${rand.reverse().map(([x,y])=>`${(x+breedte).toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
}
export function screwView(p,r,t,v,warm=false,legenda=()=>'') {
  const {links,lengte,midden,steek,tand}=SCHROEF, rechts=links+lengte, aantal=2*lengte/steek;
  const persing=(p.pressure+atmospheric)/atmospheric;
  const donker=druk=>{const f=Math.min(1,(druk/atmospheric-1)/10);return `rgb(${Math.round(222-150*f)} ${Math.round(242-100*f)} ${Math.round(250-60*f)})`;};
  const kamers=Array.from({length:aantal},(_,i)=>{const f=(i/aantal+t)%1;return {f,top:links-lengte+2*lengte*f,...compressor(p,f),volgt:i===0};});
  const kamer=k=>[-1,1].map(kant=>`<path d="${band(k.top+tand,steek-tand,kant)}" fill="${warm?warmtekleur(k.temperature,0,300):donker(k.pressure)}"/>`).join('');
  const rotor=k=>[-1,1].map(kant=>`<path d="${band(k.top,tand,kant)}" fill="url(#${kant<0?'staal':'koper'})" stroke="#273d51" stroke-width="1.3"/>`).join('');
  // Evenveel punten per volle kamer: in een kortere kamer zitten ze dichter op elkaar.
  const lucht=k=>{
    const midx=k.top+tand+(steek-tand)/2, van=Math.max(0,(links-midx)/lengte), tot=Math.min(1,(rechts-midx)/lengte);
    if(tot-van<.03)return '';
    const n=k.f<.5?Math.round(6*(tot-van)):k.state==='Afvoeren'?Math.max(1,Math.round(6*(1-k.f)/.5*persing**(1/1.3))):6;
    return [-1,1].map(kant=>repeat(n,i=>{const u=van+(tot-van)*(i+.5)/n;return `<circle cx="${(midx+lengte*u).toFixed(1)}" cy="${groef(Math.PI*u,kant).toFixed(1)}" r="3" fill="#0f4f70"/>`;})).join('');
  };
  const gevolgd=kamers[0];
  return `${pipe('M48 77 H136 V120',27)}${pipe('M500 180 H606',28,warm?warmtekleur(compressor(p,p.n?.999:0).temperature,0,300):donker(p.n?p.pressure+atmospheric:atmospheric))}
    <path d="M112 104 H498 Q530 104 530 128 V232 Q530 256 498 256 H128 Q104 256 104 232 V120 Q104 104 120 104Z M${links} 107 H${rechts} V253 H${links}Z" fill-rule="evenodd" fill="url(#snede)" stroke="#223b51" stroke-width="3"/>
    <path d="M122.5 100 H149.5 V110 H${links} V250 H122.5Z" fill="${warm?warmtekleur(p.temp,0,300):donker(atmospheric)}"/>
    <path d="M122.5 104 V250 H${links}" fill="none" stroke="#223b51" stroke-width="2"/>
    ${shaft(74,145,88,15)}${shaft(74,215,88,15)}${shaft(rechts,145,72,15)}${shaft(rechts,215,72,15)}
    <clipPath id="rotorhuis"><rect x="${links}" y="110" width="${lengte}" height="140"/></clipPath>
    <g clip-path="url(#rotorhuis)">${kamers.map(kamer).join('')}${kamers.map(rotor).join('')}
      ${v.flow&&p.n?kamers.map(lucht).join(''):''}
      ${[-1,1].map(kant=>`<path d="${band(gevolgd.top+tand,steek-tand,kant)}" fill="none" stroke="#c2410c" stroke-width="3"/>`).join('')}
    </g>
    <path d="M${links} 107 H${rechts} M${links} 253 H${rechts} M${rechts} 107 V166 M${rechts} 194 V253" stroke="#223b51" stroke-width="3" fill="none"/>
    <path d="M${rechts} 166 H531 V194 H${rechts}Z" fill="${warm?warmtekleur(compressor(p,p.n?.999:0).temperature,0,300):donker(p.n?p.pressure+atmospheric:atmospheric)}"/><path d="M${rechts} 166 H531 M${rechts} 194 H531" stroke="#223b51" stroke-width="2"/>
    ${[[95,145],[95,215],[508,145],[508,215]].map(([x,y])=>bearing(x,y,15)).join('')}
    ${v.flow&&p.n>0?flow('M52 77 H136 V150',t,blue)+flow(`M${rechts+6} ${midden} H600`,t,orange):''}
    ${label('Inlaat',53,41,120,77)}${label('Twee schroefrotoren',235,65,300,140)}${label('Kamer wordt hier korter',592,83,440,150,'end')}${label('Persopening',606,292,515,186,'end')}
    ${legenda(110,322)}${text('Oranje rand: de kamer uit de metingen',warm?440:320,warm?332:304)}${text(r.state==='Stilstand'?'Stilstand':`${r.state} · ${r.state==='Aanzuigen'?'de kamer vult zich links':r.state==='Comprimeren'?'de kamer wordt korter, de druk stijgt':'lucht gaat de persopening in'}`,320,352)}`;
}

// Elk apparaat staat open in doorsnede. De bolletjes volgen één doorlopende weg: bruin is vuil, blauw is water, wit is lucht.
const plekOp=(weg,f)=>{let rest=f*weg.lengte;for(let i=1;i<weg.p.length;i++){const l=weg.l[i-1];if(rest<=l||i===weg.p.length-1){const u=l?Math.min(1,rest/l):0;return [weg.p[i-1][0]+(weg.p[i][0]-weg.p[i-1][0])*u,weg.p[i-1][1]+(weg.p[i][1]-weg.p[i-1][1])*u];}rest-=l;}};
const maakWeg=p=>{const l=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));return {p,l,lengte:l.reduce((a,b)=>a+b,0)};};
export function treatmentView(p,r,t,v) {
  const nevel=p.application==='Nevelgesmeerde luchtmotor', stap=nevel?98:112, X=i=>62+i*stap, Y=112;
  const kom=(x,vul='#eef7fb')=>`<path d="M${x-36} ${Y+16}H${x+36}V${Y+104}Q${x+36} ${Y+128} ${x} ${Y+128}Q${x-36} ${Y+128} ${x-36} ${Y+104}Z" fill="${vul}" stroke="#304a60" stroke-width="2.5"/>`;
  const kop=x=>`<rect x="${x-40}" y="${Y-18}" width="80" height="36" rx="5" fill="url(#staal)" stroke="#304a60" stroke-width="2"/><path d="M${x-41} ${Y-8}H${x-22}V${Y+19}H${x-38} M${x+41} ${Y-8}H${x-7}V${Y+19}H${x+7}V${Y+8}H${x+41}" fill="#eef7fb"/>`;
  const [xf,xs,xd,xb,xr,xo]=[0,1,2,3,4,5].map(X);
  const naarBinnen=x=>[[x-40,Y],[x-28,Y],[x-28,Y+40]], naarBuiten=x=>[[x,Y+20],[x,Y],[x+40,Y]];
  const weg=maakWeg([[4,Y],...naarBinnen(xf),[xf-28,Y+62],[xf,Y+62],...naarBuiten(xf),
    ...naarBinnen(xs),[xs+24,Y+52],[xs-22,Y+66],[xs+18,Y+80],[xs,Y+86],...naarBuiten(xs),
    ...naarBinnen(xd),[xd-28,Y+112],[xd,Y+112],...naarBuiten(xd),
    [xb-36,Y],[xb-20,Y+40],[xb+16,Y+60],[xb+30,Y],[xr-40,Y],[xr-14,Y],[xr-10,Y+26],[xr+4,Y+16],[xr+12,Y],...(nevel?[[xo-40,Y],[xo-12,Y+4],[xo+12,Y+4],[xo+40,Y]]:[]),[636,Y]]);
  const deel=(x,y)=>{let best=0,min=1e9;for(let k=0;k<=400;k++){const q=plekOp(weg,k/400),a=Math.hypot(q[0]-x,q[1]-y);if(a<min){min=a;best=k/400;}}return best;};
  const naFilter=deel(xf-14,Y+62), naCycloon=deel(xs+18,Y+80), naDroger=deel(xd,Y+60), naOlie=nevel?deel(xo+4,Y+4):2;
  const N=66, beweegt=v.flow&&r.q>0;
  // Per zes bolletjes: één vuil en twee vocht. t loopt rond, daarom schuift alles per ronde precies zes plaatsen op.
  const lucht=Array.from({length:N},(_,i)=>{const f=((i+(beweegt?t*6:0))/N)%1,[x,y]=plekOp(weg,f),soort=i%6;
    const vuil=soort===0&&f<naFilter, olie=soort%3===0&&f>naOlie;
    const nat=soort===2&&f<naCycloon&&p.wet>15||soort===4&&p.wet>40&&f<(p.dryer==='Aan'?naDroger:2);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${vuil||nat||olie?3.2:2.6}" fill="${vuil?'#8b5a3c':nat?'#1f7fb8':olie?'#d29a1f':'#fff'}" stroke="${vuil?'#5d3a25':nat?'#155a85':olie?'#8a6410':'#6f8fa3'}"/>`;}).join('');
  const klep=r.pressure>=p.supply-.01?1:Math.min(1,.12+r.q/800), koek=Math.round(p.dirt/8), val=(beweegt?t*2:0)%1;
  const vocht=p.dryer==='Aan'?Math.min(1,.25+p.wet/140):0;
  const stages=[['Filter',xf],['Waterafscheider',xs],['Droger',xd],['Reservoir',xb],['Regelaar',xr],...(nevel?[['Olienevelaar',xo]]:[])];
  return `${pipe(`M0 ${Y} H640`,17)}
    ${kom(xf)}${kop(xf)}<path d="M${xf-18} ${Y+20}h7v76h-7z M${xf+11} ${Y+20}h7v76h-7z" fill="#e8d9bd" stroke="#7d6a4c" stroke-width="1.2"/><path d="M${xf-18} ${Y+96}H${xf+18}" stroke="#304a60" stroke-width="4"/>
      ${repeat(koek,j=>`<circle cx="${xf+(j%2?21:-21)}" cy="${Y+28+(j*23)%66}" r="3" fill="#8b5a3c"/>`)}
    ${kom(xs)}${kop(xs)}<path d="M${xs-34} ${Y+112}Q${xs} ${Y+106} ${xs+34} ${Y+112}Q${xs+28} ${Y+126} ${xs} ${Y+126}Q${xs-28} ${Y+126} ${xs-34} ${Y+112}Z" fill="#399ec2"/><path d="M${xs-22} ${Y+100}L${xs} ${Y+94}L${xs+22} ${Y+100}" fill="none" stroke="#304a60" stroke-width="3"/>
      <path d="M${xs-28} ${Y+34}Q${xs+34} ${Y+42} ${xs+26} ${Y+52}Q${xs-34} ${Y+58} ${xs-24} ${Y+66}Q${xs+30} ${Y+72} ${xs+18} ${Y+82}" fill="none" stroke="#9cc3d3" stroke-width="2"/>
      ${p.wet>15?[0,.4,.75].map((d,i)=>{const f=(val+d)%1;return `<path d="M${xs+(i%2?-32:32)} ${Y+58+48*f}q-3 5 0 6q3 -1 0 -6z" fill="#1f7fb8" stroke="#155a85"/>`;}).join(''):''}
    ${kom(xd)}${kop(xd)}<path d="M${xd-18} ${Y+22}H${xd+18}V${Y+98}H${xd-18}Z" fill="#f7f3e8" stroke="#7d6a4c"/>${repeat(28,j=>`<circle cx="${xd-13.5+(j%4)*9}" cy="${Y+30+Math.floor(j/4)*10}" r="4.3" fill="${p.dryer!=='Aan'?'#e9e3d3':j/28>1-vocht?'#6fb1d6':'#f6d58d'}" stroke="#7d6a4c" stroke-width=".8"/>`)}
      ${p.dryer!=='Aan'?text('uit',xd,Y+118):''}
    <rect x="${xb-42}" y="${Y-34}" width="84" height="166" rx="38" fill="url(#gietwerk)" stroke="#30495d" stroke-width="3"/><rect x="${xb-34}" y="${Y-26}" width="68" height="150" rx="31" fill="#dcf0f9" stroke="#30495d" stroke-width="1.2"/>
      ${repeat(Math.round(p.supply*5),j=>{const a=j*2.4+(beweegt?Math.sin(2*Math.PI*t+j)*.12:0),q=Math.sqrt((j+.5)/62);return `<circle cx="${(xb+29*q*Math.cos(a)).toFixed(1)}" cy="${(Y+49+64*q*Math.sin(a)).toFixed(1)}" r="2.6" fill="#fff" stroke="#6f8fa3"/>`;})}
    <path d="M${xr-40} ${Y-18}H${xr+40}V${Y+44}H${xr-40}Z" fill="url(#snede)" stroke="#304a60" stroke-width="2.5"/><path d="M${xr-41} ${Y-9}H${xr-4}V${Y+9}H${xr-4}V${Y+36}H${xr-22}V${Y+9}H${xr-41}Z" fill="#cfe9f3"/><path d="M${xr-22} ${Y+18}H${xr-22}V${Y+36}H${xr+14}V${Y+16}H${xr-22}Z" fill="#cfe9f3"/><path d="M${xr+41} ${Y-9}H${xr-2}V${Y+16}H${xr+10}V${Y+9}H${xr+41}Z" fill="#eef7fb"/>
      <path d="M${xr-26} ${Y+16}H${xr-3}M${xr+11} ${Y+16}H${xr+20}" stroke="#304a60" stroke-width="3.5"/><path d="M${xr+4} ${Y-28}V${Y+18+7*klep}" stroke="#304a60" stroke-width="3"/><path data-opening="${klep.toFixed(2)}" d="M${xr-5} ${Y+19+7*klep}H${xr+13}L${xr+4} ${Y+27+7*klep}Z" fill="#be5a28" stroke="#304a60" stroke-width="1.2"/>
      <path d="M${xr-24} ${Y-18}V${Y-58}H${xr+32}V${Y-18}Z" fill="#f3f7fa" stroke="#304a60" stroke-width="2"/><path d="M${xr-22} ${Y-24}Q${xr+4} ${Y-28+7*klep} ${xr+30} ${Y-24}" fill="none" stroke="#7a3d2a" stroke-width="3"/>
      <path d="M${xr+4} ${Y-26} ${repeat(7,j=>`L${xr+4+(j%2?-9:9)} ${Y-28-(24-p.set)*(j+1)/7} `)}" fill="none" stroke="#526a7e" stroke-width="2"/><path d="M${xr+4} ${Y-76+p.set*1.2}V${Y-52+p.set}M${xr-8} ${Y-76+p.set*1.2}h24" stroke="#304a60" stroke-width="5"/>
      <path d="M${xr+34} ${Y-9}V${Y-30}" stroke="#30495d" stroke-width="4"/><circle cx="${xr+42}" cy="${Y-42}" r="15" fill="#fff" stroke="#30495d" stroke-width="2"/><path d="M${xr+42} ${Y-42} l${10*Math.cos(r.pressure/10*Math.PI-Math.PI)} ${10*Math.sin(r.pressure/10*Math.PI-Math.PI)}" stroke="#a64728" stroke-width="2"/>
    ${nevel?`${kom(xo)}<rect x="${xo-40}" y="${Y-18}" width="80" height="36" rx="5" fill="url(#staal)" stroke="#304a60" stroke-width="2"/><path d="M${xo-41} ${Y-8}H${xo-24}L${xo-6} ${Y-2}H${xo+6}L${xo+24} ${Y-8}H${xo+41}V${Y+8}H${xo+24}L${xo+6} ${Y+8}H${xo-6}L${xo-24} ${Y+8}H${xo-41}Z" fill="#eef7fb"/>
      <path d="M${xo-34} ${Y+66}H${xo+34}V${Y+104}Q${xo+34} ${Y+126} ${xo} ${Y+126}Q${xo-34} ${Y+126} ${xo-34} ${Y+104}Z" fill="#e2b04a"/><path d="M${xo} ${Y+8}V${Y+112}" stroke="#304a60" stroke-width="7"/><path d="M${xo} ${Y+6}V${Y+112}" stroke="#e2b04a" stroke-width="4"/>`:''}
    <g data-lucht>${lucht}</g>
    ${stages.map(([name,x],i)=>text(name,x,Y+(i%2&&nevel?168:150))).join('')}
    ${p.leak>0?`<path d="M${nevel?632:624} ${Y+10}V${Y+34+p.leak/6}" stroke="#874c32" stroke-width="2.5" stroke-dasharray="4 4" marker-end="url(#pijl)"/>${text('Lek',nevel?622:622,Y+84)}`:''}
    <g font-size="13"><circle cx="40" cy="302" r="4" fill="#8b5a3c"/><text x="50" y="307">vuil</text><circle cx="100" cy="302" r="4" fill="#1f7fb8"/><text x="110" y="307">water</text><circle cx="172" cy="302" r="4" fill="#fff" stroke="#6f8fa3" stroke-width="1.5"/><text x="182" y="307">lucht</text>${nevel?'<circle cx="238" cy="302" r="4" fill="#d29a1f"/><text x="248" y="307">olie</text>':''}</g>
    ${text('Van de compressor',36,336,'start')}${text(v.overlay==='Druk'?`${r.pressure.toFixed(1)} bar overdruk naar verbruiker`:'Naar de verbruiker',604,336,'end')}`;
}

// De twee doorlopende kanalen eindigen aan weerszijden van het zuigerpakket.
// Route en getoonde stand worden afgeleid van hetzelfde model als de meters.
export function cylinderRoutes(p,r) {
  const x = 166 + Math.max(0,Math.min(1,r.position/p.stroke))*170;
  const single = p.type === 'Enkelwerkend';
  const left = 'M63 256 H150 V202';
  const right = 'M499 251 H380 V202';
  const leftOut = 'M150 202 V256 H63';
  const rightOut = 'M380 202 V251 H499';
  // De veerkamer heeft een ontluchtingsgat, geen persluchtaansluiting.
  const routes = r.speed<=0 ? [] : r.extend
    ? [{d:left,kind:'toevoer'},{d:rightOut,kind:single?'ontluchting':'afvoer'}]
    : [{d:leftOut,kind:'afvoer'},{d:right,kind:single?'ontluchting':'toevoer'}];
  return {x,single,left,right,routes};
}

export function cylinderView(p,r,t,v) {
  const {x,single,left,right,routes}=cylinderRoutes(p,r);
  const supplyLeft=r.extend&&p.pressure>0;
  const supplyRight=!r.extend&&!single&&p.pressure>0;
  const leftColor=supplyLeft?'#a9dce9':'#f9e3ce';
  const rightColor=single?'#eef4f7':supplyRight?'#a9dce9':'#f9e3ce';
  const openingLeft=r.extend?'Perslucht in':'Lucht uit';
  const openingRight=single?(r.extend?'Veerkamer: lucht uit':'Veerkamer: lucht in'):(r.extend?'Lucht uit':'Perslucht in');
  return `${pipe('M63 256 H150 V234',19,leftColor)}
    ${pipe('M499 251 H380 V234',19,rightColor)}
    <path d="M119 125 H407 V234 H119Z" fill="url(#snede)" stroke="#263b51" stroke-width="3" filter="url(#diepte)"/>
    <path d="M143 142 H387 V215 H143Z" fill="#e8f3fa" stroke="#314d65" stroke-width="2"/>
    <path d="M144 143 H${x} V214 H144Z" fill="${leftColor}"/>
    <path d="M${x} 143 H386 V214 H${x}Z" fill="${rightColor}"/>
    <path d="M104 120 H128 V240 H104Z M399 120 H424 V240 H399Z" fill="url(#gietwerk)" stroke="#314d65" stroke-width="2"/>
    ${[112,413].map(a=>bolt(a,130)+bolt(a,228)).join('')}
    <!-- Aansluitboringen lopen zichtbaar door de wand tot in de kamers. -->
    <path d="M143 234 V215 H157 V234Z" fill="${leftColor}" stroke="#314d65" stroke-width="1.5"/>
    <path d="M373 234 V215 H387 V234Z" fill="${rightColor}" stroke="#314d65" stroke-width="1.5"/>
    ${p.type==='Met einddemping'?`<path d="M354 143H369V159H354Z M354 195H369V201H354Z M354 207H369V214H354Z" fill="url(#gietwerk)" stroke="#314d65" stroke-width="1.5"/><path d="M361 232V208" stroke="#b66d3d" stroke-width="5"/><path d="M361 209l-3 -5h6z" fill="#b66d3d"/>
      <rect x="${x+9}" y="161" width="40" height="32" rx="3" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
      ${v.flow&&r.extend&&r.speed>0&&x>304?`<path d="M340 206Q352 204 376 205" fill="none" stroke="${orange}" stroke-width="2.5" stroke-dasharray="4 4" stroke-dashoffset="${-(t*60)%8}"/>`:''}`:''}
    <rect x="388" y="165" width="36" height="24" rx="3" fill="#566d80" stroke="#243b50"/>
    ${shaft(x,177,260,20)}
    ${single?`<path d="M${x+11} 195 ${repeat(16,i=>`L${x+12+(388-x-12)*(i+1)/16} ${i%2?202:186} `)}" fill="none" stroke="#92623e" stroke-width="3"/>`:''}
    <rect x="${x-7}" y="141" width="16" height="75" rx="3" fill="url(#staal)" stroke="#30495d" stroke-width="2"/>
    <path d="M${x+5} 142 V215" stroke="#263e50" stroke-width="3"/>
    <path d="M${x+253} 158 h15 v37 h-15z" fill="url(#gietwerk)" stroke="#30495d" stroke-width="2"/>
    ${v.flow?routes.map(({d,kind})=>flow(d,t,kind==='toevoer'?blue:kind==='afvoer'?orange:green)).join(''):''}
    ${label('Bodemzijde',110,81,151,154)}${label('Zuiger',268,74,x,158)}
    ${label(single?'Retourveer':'Stangzijde',415,79,383,195)}
    ${p.type==='Met einddemping'?label('Naald',330,262,361,228,'end'):''}
    ${label('Zuigerstang',609,139,x+235,177,'end')}
    <g font-size="13">
      <text x="63" y="285" fill="${r.extend?blue:orange}">${openingLeft}</text>
      <text x="499" y="285" text-anchor="end" fill="${single?green:r.extend?orange:blue}">${openingRight}</text>
      <text x="320" y="307" text-anchor="middle">${p.type==='Met einddemping'?x>304&&r.extend?'De bus sluit de grote opening. Lucht kan alleen nog langs de naald.':'Vlak voor het einde sluit een bus de grote opening af.':single?'De veer brengt de zuiger terug; de veerkamer ademt.':'Aanvoer en afvoer verwisselen bij omkeren.'}</text>
    </g>
    ${text(r.speed>0?'Cilinder beweegt':r.net<=0?'Belasting houdt de cilinder tegen':'Cilinder staat stil · geen doorstroming',320,328)}
    ${v.overlay==='Druk'&&(!single||r.extend)?text(`${p.pressure.toFixed(1)} bar op de ${r.extend?'bodemzijde':'stangzijde'} tijdens dit commando`,320,351):''}`;
}

// Terugslagklep in een kanaal van 32 hoog. De kogel sluit aan de kant van de zitting; `naar` is de open stroomrichting (1 = rechts).
const klep = (x,y,open,naar) => `<g transform="translate(${x} ${y}) scale(${naar} 1)">
  <path d="M-16 -17 H-4 V-8 L-12 -8Z M-16 17 H-4 V8 L-12 8Z" fill="url(#staal)" stroke="#30495d" stroke-width="1.5"/>
  <path d="M${open?19:9} 0 ${repeat(7,i=>`L${(open?19:9)+(36-(open?19:9))*(i+1)/7} ${i%2?5:-5} `)}" fill="none" stroke="#526a7e" stroke-width="2"/><path d="M36 -16 V-7 M36 16 V7" stroke="#30495d" stroke-width="4"/>
  <circle data-kogel="${open?'open':'dicht'}" cx="${open?9:0}" r="11" fill="#be7850" stroke="#30495d" stroke-width="2"/></g>`;
// Smoornaald: bij 0% raakt de punt de bodem, bij 100% is het hele kanaal vrij.
const naald = (x,y,open) => {const punt=y+16-32*open/100;return `<path data-punt="${punt}" d="M${x-9} ${y-46} H${x+9} V${punt-7} L${x+4} ${punt} H${x-4} L${x-9} ${punt-7}Z" fill="url(#koper)" stroke="#263e54" stroke-width="2"/>
  <rect x="${x-17}" y="${y-60-8*open/100}" width="34" height="14" rx="3" fill="url(#staal)" stroke="#263e54" stroke-width="2"/><path d="M${x} ${y-47-8*open/100} V${y-44}" stroke="#263e54" stroke-width="7"/>`;};
function passiveView(p,pairs,t,v) {
  const terug=p.position==='B', stroomt=v.flow&&pairs.length>0, beide=p.type==='Smoor-terugslag';
  const opening=y=>y+16-32*p.open/200, dik=1.5+2*p.open/100;
  const om=(d)=>flow(d,t,blue);
  if(!beide){
    const y=183, smoor=p.type==='Smoor', x=320;
    const open=!terug;
    const gy=smoor?opening(y):y-12;
    const heen=`M85 ${y} H${x-46} L${x-13} ${smoor?gy:y} ${smoor?'':`L${x-5} ${gy}`} H${x+13} L${x+46} ${y} H556`, weer=`M555 ${y} H${x+46} L${x+13} ${gy} H${x-13} L${x-46} ${y} H86`;
    return `${pipe(`M85 ${y} H558`,32)}<path d="M225 126 H410 V240 H225Z M225 167 V199 H410 V167Z" fill-rule="evenodd" fill="url(#snede)" stroke="#243e54" stroke-width="3"/><path d="M223 168.5 H412 V197.5 H223Z" fill="#dcf0f9"/>
      ${smoor?naald(x,y,p.open):klep(x,y,open,1)}${stroomt?(smoor?flow(terug?weer:heen,t,blue,dik):om(heen)):''}
      ${text('1',96,150)}${text('2',547,150)}${text(smoor?(p.open===0?'Naald helemaal dicht: geen doorstroming':p.open<100?`Doorgang ${p.open}%: de naald knijpt de stroom af`:'Naald uit het kanaal: vrije doorgang'):open?'De lucht duwt de kogel van de zitting':'De lucht drukt de kogel op de zitting: dicht',320,268)}`;
  }
  // Twee wegen naast elkaar, net als in het symbool: boven de smoring, onder de terugslagklep.
  const boven=128, onder=200, y=164, x=320, gy=opening(boven);
  const door=`M85 ${y} H238 V${boven} H${x-46} L${x-13} ${gy} H${x+13} L${x+46} ${boven} H402 V${y} H556`;
  const vrij=`M555 ${y} H402 V${onder} H${x+26} L${x+5} ${onder-12} H${x-13} L${x-24} ${onder} H238 V${y} H86`;
  return `${pipe(`M85 ${y} H226`,32)}${pipe(`M414 ${y} H558`,32)}<rect x="205" y="92" width="230" height="146" rx="14" fill="url(#snede)" stroke="#243e54" stroke-width="3"/>
    <path d="M203 ${y} H238 M402 ${y} H437 M238 ${boven} H402 V${onder} H238Z" fill="none" stroke="#30495d" stroke-width="35" stroke-linejoin="round"/>
    <path d="M201 ${y} H238 M402 ${y} H439 M238 ${boven} H402 V${onder} H238Z" fill="none" stroke="#dcf0f9" stroke-width="32" stroke-linejoin="round"/>
    ${naald(x,boven,p.open)}${klep(x,onder,terug,-1)}${stroomt?`<g data-weg="${terug?'terugslag':'smoring'}">${terug?om(vrij):flow(door,t,blue,dik)}</g>`:''}
    ${text('1',96,131)}${text('2',547,131)}${label('Smoring',470,72,x+9,boven-30)}${label('Terugslagklep',470,268,x,onder+8)}
    ${text(terug?'2 → 1: vrij door de terugslagklep':p.open?'1 → 2: alleen door de smoring':'1 → 2: smoring en klep zijn dicht',205,268,'middle')}`;
}

export function valveView(p,pairs,t,v) {
  const all = ports[p.type] ?? ['1','2'];
  const five = p.type.startsWith('5/');
  const two = p.type.startsWith('2/');
  const coords = five
    ? {'1':[320,274],'2':[259,102],'3':[198,274],'4':[381,102],'5':[442,274]}
    : {'1':[343,274],'2':[277,102],'3':[211,274]};
  const standB=p.position==='B';
  // De twee werkpoorten liggen boven de regelschuif. Schuif links en rechts
  // openbaart bij een 5/2 respectievelijk P–A, B–S en A–R, P–B.
  const shift = standB?30:p.position==='Midden'?0:-30;
  const lands = five ? [148,259+shift,381+shift,492] : [148,two?(standB?387:310):(standB?244:310),492];
  // Functionele lengtedoorsnede: de kamers liggen rondom de schuif.
  // Het midden van de borgstang achter de doorsnede wordt niet als massief obstakel getekend.
  const body = `${all.map(a=>{const [x,y]=coords[a];const active=pairs.some(pair=>pair.includes(a));return pipe(`M${x} ${y} V${y<150?141:240}`,18,active?(pairs.some(pair=>pair[0]==='1'&&pair.includes(a))?'#a9dce9':'#f9e3ce'):'#e9eef2');}).join('')}
    <rect x="122" y="141" width="395" height="99" rx="15" fill="url(#snede)" stroke="#30495d" stroke-width="3" filter="url(#diepte)"/>
    ${all.map(a=>{
      const [x,y]=coords[a], top=y<150;
      const active=pairs.some(pair=>pair.includes(a));
      const color=active?(pairs.some(pair=>pair[0]==='1'&&pair.includes(a))?'#a9dce9':'#f9e3ce'):'#e9eef2';
      return `<path d="M${x-9} ${top?141:240} V${top?174:204} h18 V${top?141:240}" fill="${color}" stroke="#3b556d" stroke-width="1.5"/>`;
    }).join('')}
    <rect x="134" y="166" width="372" height="46" rx="15" fill="#e9eef2" stroke="#3b556d" stroke-width="2"/>
    ${pairs.map(([a,b])=>{
      const [x,y]=coords[a], [u,w]=coords[b];
      const channel=y<150?177:201;
      const color=a==='1'?'#a9dce9':'#f9e3ce';
      return `<path d="M${x} ${y<150?141:240} V${channel} H${u} V${w<150?141:240}" fill="none" stroke="${color}" stroke-width="16" stroke-linejoin="round"/>`;
    }).join('')}
    <path d="M97 188 H543" stroke="#9eafba" stroke-width="6" stroke-dasharray="4 4"/>
    ${lands.map(x=>`<rect data-land="${x}" x="${x-13}" y="167" width="26" height="44" rx="4" fill="url(#staal)" stroke="#314a60" stroke-width="2"/><path d="M${x-9} 170 V208 M${x+9} 170 V208" stroke="#425c70" stroke-width="2"/>`).join('')}
    ${shaft(97,188,37,12)}${shaft(506,188,37,12)}
    ${[143,494].map(x=>bolt(x,154)+bolt(x,226)).join('')}
    ${pairs.map(([a,b])=>{
      const [x,y]=coords[a], [u,w]=coords[b];
      const channel=y<150?177:201;
      const d=`M${x} ${y} V${channel} H${u} V${w}`;
      return v.flow?`<g data-route="${a}-${b}">${flow(d,t,a==='1'?blue:orange)}</g>`:'';
    }).join('')}
    ${all.map(a=>{const [x,y]=coords[a];const n={'1':'1 · P','2':'2 · A','3':'3 · R','4':'4 · B','5':'5 · S'}[a];return text(n,x,y<150?y-10:y+20);}).join('')}
    <g font-size="12">
      <text x="320" y="49" text-anchor="middle" fill="#263e50">Functionele doorsnede · lucht om de schuif heen</text>
      <text x="320" y="65" text-anchor="middle" fill="#263e50">Blauw: voeding · oranje: uitlaat · grijs: afgesloten</text>
    </g>`;
  const checkSymbol=(x,y)=>`<path d="M${x-45} ${y} H${x-15} l10 -7 m-10 7 l10 7 M${x+5} ${y} H${x+45}" fill="none" stroke="#30495d" stroke-width="2"/><circle cx="${x+1}" cy="${y}" r="5" fill="#fff" stroke="#30495d" stroke-width="2"/>`;
  const throttleSymbol=(x,y)=>`<path d="M${x-45} ${y} H${x-7} M${x+7} ${y} H${x+45} M${x-15} ${y-11} q14 11 0 22 M${x+15} ${y-11} q-14 11 0 22" fill="none" stroke="#30495d" stroke-width="2"/><path d="M${x-15} ${y+13} l30 -26" stroke="#30495d" marker-end="url(#pijl)"/>`;
  const passiveSymbol=p.type==='Smoor'?throttleSymbol(320,304):p.type==='Terugslag'?checkSymbol(320,304):
    `<path d="M249 306 H275 V288 M275 306 V325 M365 288 V325 M365 306 H391" fill="none" stroke="#30495d" stroke-width="2"/>${throttleSymbol(320,288)}<g transform="translate(640 0) scale(-1 1)">${checkSymbol(320,325)}</g>`;
  if (!ports[p.type]) return passiveView(p,pairs,t,v)+passiveSymbol;
  const stands = p.type.startsWith('5/3')?['A','Midden','B']:['A','B'];
  return body + stands.map((position,i)=>{
    const x=296+i*56-(stands.length-1)*28;
    const links=valve({...p,position});
    const px={'1':x+24,'2':x+10,'3':x+8,'4':x+38,'5':x+43};
    const py=a=>a==='2'||a==='4'?309:344;
    return `<rect x="${x}" y="309" width="50" height="35" fill="${position===p.position?'#dcecf4':'white'}" stroke="#30495d" stroke-width="1.5"/>
      ${all.map(a=>links.flat().includes(a)?'':`<path d="M${px[a]} ${py(a)} v${py(a)===309?6:-6} h-3 h6" fill="none" stroke="#233d52"/>`).join('')}
      ${links.map(([a,b])=>`<path d="M${px[a]} ${py(a)} Q${px[a]} 326 ${px[b]} ${py(b)+(py(b)===309?3:-3)}" fill="none" stroke="#253b51" marker-end="url(#pijl)"/>`).join('')}`;
  }).join('');
}

export function vacuumView(p,r,t,v) {
  const grijpt=p.action==='Grijp', aan=grijpt&&p.supply>0, hangt=grijpt&&r.held;
  // Hangt het voorwerp, dan is het van de tafel getild. Anders ligt het en zakt de nap er alleen bij grijpen op.
  const zak=grijpt&&!hangt?30:0, bovenkant=hangt?250:280, rand=250+zak;
  const lek=aan&&(p.leak>0||r.porous);
  const vol=r.absolute/(atmospheric*100);
  const nap=`rgb(${Math.round(190+45*(1-vol))} ${Math.round(226+18*(1-vol))} ${Math.round(240+10*(1-vol))})`;
  const kracht=(x,y,lengte,omhoog,kleur)=>`<path d="M${x} ${y} v${omhoog?-lengte:lengte}" stroke="${kleur}" stroke-width="4" marker-end="url(#krachtpunt)"/>`;
  return `<marker id="krachtpunt" markerWidth="4" markerHeight="4" refX="1.5" refY="1.5" orient="auto"><path d="M0 0L3 1.5L0 3Z" fill="context-stroke"/></marker>
    ${pipe('M52 116 H563',26)}${pipe(`M327 132 V${206+zak}`,24,nap)}
    <path d="M196 88 H446 L465 116 L446 142 H196 L176 116Z" fill="url(#snede)" stroke="#30495d" stroke-width="3"/>
    <path d="M180 104 H253 L284 111 H338 L397 102 H452 V129 H397 L338 121 H284 L253 129 H180Z" fill="url(#water)" stroke="#38566d" stroke-width="1.5"/>
    <path d="M315 120 H339 V144 H315Z" fill="${nap}"/>
    <g transform="translate(128 116)"><rect x="-22" y="-24" width="44" height="48" rx="6" fill="url(#snede)" stroke="#30495d" stroke-width="2"/><circle r="17" fill="url(#staal)" stroke="#30495d" stroke-width="2"/><path data-klep="${aan?'open':'dicht'}" d="M-17 0 H17" transform="rotate(${aan?0:90})" stroke="#dcf0f9" stroke-width="11"/></g>
    <path d="M232 316 H430" stroke="#30495d" stroke-width="5"/><path d="M244 318 V330 M418 318 V330" stroke="#30495d" stroke-width="5"/>
    <g transform="translate(0 ${zak})"><path d="M309 200 H345 L349 220 Q358 236 392 250 H262 Q296 236 305 220Z" fill="#5f8ba1" stroke="#30495d" stroke-width="2.5"/>
      <path d="M315 198 H339 V222 Q344 238 368 249 H286 Q310 238 315 222Z" fill="${nap}"/></g>
    <rect x="237" y="${bovenkant}" width="188" height="30" rx="2" fill="url(#${p.object==='Karton'?'koper':'staal'})" stroke="#30495d" stroke-width="2"/>
    ${v.flow&&aan?flow('M56 116 H554',t)+flow(`M327 ${rand-14} V122 H384`,t,green):''}
    ${v.flow&&lek?flow(`M418 ${rand-8} L384 ${rand-1} L352 ${rand-5}`,t,orange,2)+flow(`M236 ${rand-8} L270 ${rand-1} L302 ${rand-5}`,t,orange,2):''}
    ${v.overlay==='Druk'&&aan?(hangt?[280,327,374].map(x=>kracht(x,bovenkant+64,26,true,'#105b83')).join(''):'')+kracht(327,rand-34,Math.max(4,22*vol),false,'#af471e'):''}
    ${label('Perslucht',52,70,75,116)}${label('Venturi-ejector',281,55,297,113)}${label('Uitblaas',563,76,523,116,'end')}
    ${label('Vacuümleiding',447,180,327,180)}${label('Zuignap',150,214,280,244+zak)}${label('Voedingsklep '+(aan?'open':'dicht'),52,176,128,132)}
    ${v.overlay==='Druk'?`${text(`Buiten ${Math.round(atmospheric*100)} kPa`,440,292,'start')}${text(`In de nap ${Math.round(r.absolute)} kPa`,440,234,'start')}`:lek?label('Lek: lucht naar binnen',440,222,400,rand-4):''}
    ${text(`${p.object} · ${!grijpt?'losgelaten: overal buitendruk':hangt?'de buitenlucht duwt het tegen de nap':'te zwaar of te veel lek: blijft liggen'}`,328,352)}`;
}
