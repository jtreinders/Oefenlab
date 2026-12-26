/*
 * Functioneel onderwijsmodel van een drukverschilbediende 4-wegklep.
 * Danfoss: de smalle, afzonderlijke aansluiting is altijd perszijde D;
 * de middelste van de drie brede aansluitingen altijd zuigzijde S.
 * A en B wisselen tussen de condensor en de verdamper.
 * https://www.danfoss.com/en/service-and-support/case-stories/dcs/components-for-heat-pumps-part-5-four-way-reversing-valves/
 * De stuurklep, stuurleidingen en de korte omschakeltoestand zijn niet gemodelleerd.
 */
const INK='#263b4d', HOT='#b93827', SUCTION='#155a91', LIQUID='#aa5b14', MIX='#5275b0';
const HOT_FILL='#f9ded4', LOW_FILL='#d7e9f8';
export const cuts={D:[230,36],A:[115,268],S:[230,268],B:[345,268]};
export const MODES=Object.freeze({
  koelen:{naam:'Koelen',condenser:'A',evaporator:'B',schuif:[203,372],uithoog:'buitenunit',uitlaag:'binnenunit'},
  verwarmen:{naam:'Verwarmen',condenser:'B',evaporator:'A',schuif:[88,257],uithoog:'binnenunit',uitlaag:'buitenunit'}
});
const modeFor=stand=>MODES[stand]??MODES.koelen;
const pt=(x,y)=>[x,y];
const d=points=>points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
const rev=p=>[...p].reverse();
export const valveRoutes=stand=>{
  const m=modeFor(stand), hx=cuts[m.condenser][0], lx=cuts[m.evaporator][0];
  return {high:[cuts.D,pt(230,122),pt(hx,122),cuts[m.condenser]],
    low:[cuts[m.evaporator],pt(lx,183),pt(230,183),cuts.S]};
};
export const circuitSequence=stand=>{
  const m=modeFor(stand);
  return ['S','compressor','D',m.condenser,m.uithoog,'expansieventiel',m.uitlaag,m.evaporator,'S'];
};
const defs=id=>`<defs>
    <linearGradient id="${id}-metal" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".35" stop-color="#c5d0da"/><stop offset=".7" stop-color="#8396a7"/><stop offset="1" stop-color="#e4ebf0"/></linearGradient>
    <pattern id="${id}-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><rect width="7" height="7" fill="#d8e1e8"/><path d="M0 0V7" stroke="#899bad" stroke-width="1"/></pattern>
    ${[[HOT,'hot'],[SUCTION,'low'],[LIQUID,'liquid'],[MIX,'mix']].map(([color,k])=>`<marker id="${id}-${k}" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0L6 3L0 6Z" fill="${color}"/></marker>`).join('')}
  </defs>`;
const text=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a??'middle'}" fill="${o.c??INK}" font-size="${o.s??15}" font-weight="${o.b?700:400}" font-family="Atkinson Hyperlegible,Arial,sans-serif">${s}</text>`;
const tube=(p,w=20,fill='#f2e8de')=>`<path d="${d(p)}" fill="none" stroke="${INK}" stroke-width="${w+5}" stroke-linejoin="round"/><path d="${d(p)}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>`;
const flow=(p,color,key,id,w=3,arrow=true)=>`<path d="${d(p)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" opacity=".55"/><path class="vk-flow" d="${d(p)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 7"${arrow?` marker-end="url(#${id}-${key})"`:''}/>`;
const bolt=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="#64788b" stroke="${INK}"/><path d="M${x-2} ${y}h4" stroke="#dde5eb" stroke-width="1.5"/>`;
/* Doorsnede: de open, onderwaarts gerichte schuif nestelt zich op de bodemplaat. */
export function valveImage(stand,id='vk-klep'){
  const m=modeFor(stand), [left,right]=m.schuif, {high,low}=valveRoutes(stand);
  const aColor=m.condenser==='A'?HOT_FILL:LOW_FILL, bColor=m.condenser==='B'?HOT_FILL:LOW_FILL;
  return defs(id)+`<rect width="460" height="310" rx="8" fill="#f3f6fa"/>
    ${text(230,19,'D · perszijde',{s:15,b:true})}
    ${tube([[230,36],[230,106]],17,HOT_FILL)}
    ${tube([[115,203],[115,273]],25,aColor)}
    ${tube([[230,203],[230,273]],25,LOW_FILL)}
    ${tube([[345,203],[345,273]],25,bColor)}
    <rect x="34" y="83" width="392" height="140" rx="24" fill="url(#${id}-hatch)" stroke="${INK}" stroke-width="3"/>
    <rect x="52" y="102" width="356" height="106" rx="14" fill="${HOT_FILL}" stroke="${INK}" stroke-width="2"/>
    <rect x="40" y="94" width="22" height="116" rx="9" fill="url(#${id}-metal)" stroke="${INK}" stroke-width="2"/>
    <rect x="398" y="94" width="22" height="116" rx="9" fill="url(#${id}-metal)" stroke="${INK}" stroke-width="2"/>
    ${bolt(51,109)}${bolt(51,195)}${bolt(409,109)}${bolt(409,195)}
    ${tube([[230,80],[230,108]],17,HOT_FILL)}
    ${tube([[115,204],[115,225]],25,aColor)}
    ${tube([[230,204],[230,225]],25,LOW_FILL)}
    ${tube([[345,204],[345,225]],25,bColor)}
    <path d="M${left+9} 208 V160 Q${left+9} 151 ${left+19} 151 H${right-19} Q${right-9} 151 ${right-9} 160 V208Z" fill="${LOW_FILL}"/>
    <path d="M${left} 208 V159 Q${left} 140 ${left+19} 140 H${right-19} Q${right} 140 ${right} 159 V208 H${right-9} V160 Q${right-9} 151 ${right-19} 151 H${left+19} Q${left+9} 151 ${left+9} 160 V208Z" fill="url(#${id}-metal)" stroke="${INK}" stroke-width="2"/>
    <path d="M${left-3} 207h15 M${right-12} 207h15" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    ${flow(high,HOT,'hot',id,3)}${flow(low,SUCTION,'low',id,3)}
    ${text(296,69,'Schuif',{b:true,s:14})}<path d="M289 74 L${(left+right)/2} 138" stroke="#607488" stroke-width="1.5"/>
    ${text(115,291,'A · buitenunit',{s:15,b:true})}${text(230,291,'S · zuigzijde',{s:15,b:true})}${text(345,291,'B · binnenunit',{s:15,b:true})}`;
}
/* A/B-leidingaansluitingen in het overzicht, met expansieventiel aan de andere zijde. */
const P={
  pers:[[83,126],[83,104],[164,104],[164,126],[183,126]],
  zuig:[[183,190],[155,190],[155,234],[83,234],[83,208]],
  linksA:[[273,126],[306,126],[306,91],[326,91]],
  linksB:[[273,190],[306,190],[306,247],[326,247]],
  buiten:[[326,91],[338,91],[349,81],[358,102],[367,81],[376,102],[386,91],[400,91]],
  binnen:[[326,247],[338,247],[349,237],[358,258],[367,237],[376,258],[386,247],[400,247]],
  expansieA:[[400,91],[425,91],[425,161]],
  expansieB:[[400,247],[425,247],[425,177]],
  expansie:[[425,161],[425,177]]
};
export const circuitRoutes=stand=>{
  const cool=stand!=='verwarmen';
  return [
    {id:'pers',points:P.pers,color:'hot'},
    {id:'hoog',points:cool?[[183,126],[273,126]]:[[183,126],[218,126],[245,190],[273,190]],color:'hot'},
    {id:'naar-condensor',points:cool?P.linksA:P.linksB,color:'hot'},
    {id:'condensor',points:cool?P.buiten:P.binnen,color:'liquid'},
    {id:'vloeistof',points:cool?P.expansieA:P.expansieB,color:'liquid'},
    {id:'expansie',points:cool?P.expansie:rev(P.expansie),color:'mix'},
    {id:'mengsel',points:cool?rev(P.expansieB):rev(P.expansieA),color:'mix'},
    {id:'verdamper',points:cool?rev(P.binnen):rev(P.buiten),color:'low'},
    {id:'naar-klep',points:cool?rev(P.linksB):rev(P.linksA),color:'low'},
    {id:'laag',points:cool?[[273,190],[183,190]]:[[273,126],[246,126],[219,190],[183,190]],color:'low'},
    {id:'zuig',points:P.zuig,color:'low'}
  ];
};
const PALETTE={hot:HOT,low:SUCTION,liquid:LIQUID,mix:MIX};
const FILL={hot:HOT_FILL,low:LOW_FILL,liquid:'#fae6c6',mix:'#e0e6f4'};
export function circuitImage(stand,id='vk-kring'){
  const m=modeFor(stand), cool=stand!=='verwarmen', routes=circuitRoutes(stand);
  const external=routes.filter(r=>!['hoog','laag','condensor','verdamper','expansie'].includes(r.id));
  const inside=routes.filter(r=>['hoog','laag'].includes(r.id));
  const channels=inside.map(r=>(!cool&&r.id==='laag'?'<path d="M244 133L222 184" stroke="#fff" stroke-width="18" stroke-linecap="round"/>':'')+tube(r.points,9,FILL[r.color])+flow(r.points,PALETTE[r.color],r.color,id,2.4)).join('');
  const coil=(x,y,role,points)=>`<rect x="${x}" y="${y-22}" width="88" height="44" rx="5" fill="#dce4eb" stroke="${INK}" stroke-width="2"/>
    ${Array.from({length:11},(_,i)=>`<path d="M${x+4+i*8} ${y-18}v36" stroke="#8f9dab" stroke-width="1"/>`).join('')}
    ${tube(points,9,role==='condensor'?'#fae6c6':LOW_FILL)}`;
  return defs(id)+`<rect width="460" height="318" rx="8" fill="#f3f6fa"/>
    ${external.map(r=>tube(r.points,8,FILL[r.color])).join('')}
    <rect x="36" y="126" width="94" height="82" rx="19" fill="url(#${id}-metal)" stroke="${INK}" stroke-width="2.5"/><path d="M46 196H120" stroke="#819bad" stroke-width="2"/>
    <circle cx="83" cy="167" r="25" fill="#f7fafb" stroke="${INK}" stroke-width="2"/>
    <path d="M83 183V150 M75 159L83 150 91 159" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${text(83,256,'Compressor',{b:true,s:14})}${text(83,274,'zelfde richting',{s:13})}
    ${text(99,95,'pers D',{a:'start',s:13,c:HOT,b:true})}${text(100,224,'zuig S',{a:'start',s:13,c:SUCTION,b:true})}
    <rect x="170" y="98" width="114" height="119" rx="9" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
    ${text(227,88,'Vierwegklep',{b:true})}
    ${channels}
    ${text(179,116,'D',{s:12,b:true})}${text(179,207,'S',{s:12,b:true})}${text(273,115,'A',{s:12,b:true})}${text(273,207,'B',{s:12,b:true})}
    ${coil(320,91,cool?'condensor':'verdamper',P.buiten)}
    ${coil(320,247,cool?'verdamper':'condensor',P.binnen)}
    ${text(365,31,'Buitenunit',{s:15,b:true})}${text(365,49,cool?'condensor':'verdamper',{s:14,c:cool?HOT:SUCTION})}
    ${text(365,287,'Binnenunit',{s:15,b:true})}${text(365,305,cool?'verdamper':'condensor',{s:14,c:cool?SUCTION:HOT})}
    <rect x="416" y="154" width="18" height="30" rx="3" fill="#c6d0db" stroke="${INK}" stroke-width="2"/><path d="M419 158L431 180M431 158L419 180" stroke="${INK}" stroke-width="1.5"/>
    ${text(407,158,'Expansie-',{a:'end',b:true,s:12})}${text(407,172,'ventiel',{a:'end',b:true,s:12})}
    ${external.map(r=>flow(r.points,PALETTE[r.color],r.color,id,2.1)).join('')}
    ${routes.filter(r=>['condensor','verdamper','expansie'].includes(r.id)).map(r=>flow(r.points,PALETTE[r.color],r.color,id,2.1)).join('')}
  `;
}
export function modeExplanation(stand){
  const m=modeFor(stand);
  return `De hete damp gaat van D naar ${m.condenser} (${m.uithoog}, condensor). De koude damp gaat van ${m.evaporator} (${m.uitlaag}, verdamper) naar S. De compressor zuigt steeds via S aan en perst via D uit.`;
}
