// Detailillustraties: deze module schrijft nooit naar de schaalweergave.
import { getal, wetenschappelijk } from './metingen.js';

const symbolen = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');
const atoomnummer = new Map(symbolen.map((symbool,i)=>[symbool.toLowerCase(),i+1]));
const clean = a => String(a).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const text = (x,y,label,size=24,color='#244963',anchor='start',weight=500) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="system-ui,sans-serif" font-weight="${weight}" font-size="${size}" fill="${color}">${clean(label)}</text>`;
const dot = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const lijn = (d,stroke='#346782',w=3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;
const metlijn = (x1,y1,x2,y2,stroke='#346782') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2.4" marker-start="url(#pijl)" marker-end="url(#pijl)"/>`;
const gradients = `<defs>
 <linearGradient id="achter" x2="1" y2="1"><stop stop-color="#f8fcff"/><stop offset="1" stop-color="#dfeef2"/></linearGradient>
 <radialGradient id="wolk"><stop stop-color="#557eb2" stop-opacity=".85"/><stop offset=".52" stop-color="#6e9cc9" stop-opacity=".48"/><stop offset="1" stop-color="#80b3d2" stop-opacity="0"/></radialGradient>
 <radialGradient id="aarde" cx=".35" cy=".2"><stop stop-color="#67bfdd"/><stop offset="1" stop-color="#265282"/></radialGradient>
 <radialGradient id="maan" cx=".3" cy=".24"><stop stop-color="#dae9ee"/><stop offset="1" stop-color="#7795a9"/></radialGradient>
 <linearGradient id="huid"><stop stop-color="#a36147"/><stop offset=".45" stop-color="#e3ac83"/><stop offset="1" stop-color="#b5795c"/></linearGradient>
 <linearGradient id="kleding"><stop stop-color="#264967"/><stop offset=".5" stop-color="#5a8b9b"/><stop offset="1" stop-color="#274c68"/></linearGradient>
 <linearGradient id="licht"><stop stop-color="#fae593" stop-opacity=".1"/><stop offset=".5" stop-color="#ffe4a3"/><stop offset="1" stop-color="#f5c655" stop-opacity=".1"/></linearGradient>
 <marker id="pijl" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0 L6 3 L0 6 Z" fill="#346782"/></marker>
</defs>`;
const achtergrond = '<rect width="640" height="360" rx="18" fill="url(#achter)"/>';
const ruimte = '<rect x="18" y="52" width="604" height="252" rx="18" fill="#152c4b"/>'
  + [[45,78,2],[97,116,1],[142,246,2],[185,134,1],[219,93,2],[278,216,1],[321,105,1],[350,255,1.5],[392,107,2],[453,218,1],[469,84,1],[520,265,1.5],[576,99,2],[603,234,1]].map(([x,y,r])=>dot(x,y,r,'#89b9d1')).join('');
const wolk = (x,y,r) => dot(x,y,r,'url(#wolk)');
const metBron = o => o.bronStraal ?? o.meter;
const midden = (x,y,s,size=24,c='#244963',w=500) => text(x,y,s,size,c,'middle',w);
const bruikbaarGetal = (waarde,multiplier) => getal(waarde*multiplier,5);
const portretMaat = {
 mens: {
   ondertitel:'Voorbeeldlengte van een volwassene', label:'1,75 m', top:51, bottom:282,
   afbeelding:'<ellipse cx="273" cy="285" rx="81" ry="13" fill="#b5ccd2" opacity=".5"/><path d="M251 101 Q239 104 231 115 Q219 144 218 175 L212 199 Q215 208 225 204 L237 180 L242 150 L239 198 L240 245 L230 271 Q224 278 232 282 L251 282 L264 250 L269 206 L278 249 L287 281 L307 281 Q317 276 310 269 L300 245 L299 190 L295 152 L301 184 L308 203 Q315 209 321 200 L318 174 Q317 140 304 115 Q294 104 281 101Z" fill="url(#kleding)"/><path d="M253 101 L255 90 L278 90 L280 101 Q267 115 253 101ZM220 175 L217 190 L214 198 Q215 205 222 202 L231 186 L234 174ZM304 178 L311 202 Q320 207 321 199 L317 174Z" fill="url(#huid)"/><ellipse cx="266.5" cy="80" rx="19" ry="27" fill="url(#huid)"/><path d="M248 80 Q241 52 264 51 Q288 51 287 79 Q281 74 280 64 Q267 65 254 62 L251 82Z" fill="#283846"/><path d="M242 193 L269 198 L298 193" fill="none" stroke="#183451" stroke-width="2" opacity=".65"/>',
 },
 'papier-a4': {
   ondertitel:'A4 · 210 × 297 mm',label:'297 mm',top:77,bottom:283,
   afbeelding:'<rect x="205" y="83" width="151" height="208" rx="1" fill="#85a6b0" opacity=".32"/><rect x="196" y="77" width="146" height="206" fill="#fff" stroke="#a8bdc7"/><path d="M196 98V77H220" fill="none" stroke="#d7e5ea" stroke-width="2"/><path d="M208 109H330 M208 121H330 M208 217H330" stroke="#f4f8fa" stroke-width="2"/>',
 },
 'burj-khalifa': {
   ondertitel:'Architectonische hoogte · grafiek, geen gevelbeeld',label:'828 m',top:78,bottom:282,
   afbeelding:'<path d="M184 282H351M184 233H351M184 184H351M184 135H351M184 86H351" stroke="#bdd3df" stroke-width="2"/><path d="M228 282V78H291V282Z" fill="url(#kleding)"/>'+text(174,240,'200',17,'#244963','end')+text(174,191,'400',17,'#244963','end')+text(174,142,'600',17,'#244963','end')+text(174,93,'800 m',17,'#244963','end'),
 },
};
const portret = o => {
 const p=portretMaat[o.id];
 return text(27,40,p.ondertitel,24,'#244963','start',650)+p.afbeelding+lijn(`M340 ${p.top} H429 M340 ${p.bottom} H429`,'#7195a5',1.5)+metlijn(415,p.top+5,415,p.bottom-5)+text(439,188,p.label,30,'#244963','start',700);
};
const centimeter = text(27,41,'Eén kubieke centimeter',26,'#244963','start',650)+
 '<path d="M187 133 L314 106 L394 165 L267 198 Z" fill="#cbeaf3" stroke="#5288a2" stroke-width="4"/><path d="M187 133 L267 198 L267 294 L187 236 Z" fill="#76b5cf" stroke="#5288a2" stroke-width="4"/><path d="M267 198 L394 165 L394 262 L267 294 Z" fill="#96ccdc" stroke="#5288a2" stroke-width="4"/>'
 +metlijn(435,169,435,260)+text(459,221,'1 cm',26)+midden(317,333,'1 cm × 1 cm × 1 cm = 1 cm³',23);
const routegegevens = {
 'aarde-maan':['Aarde','Maan','384.400 km','Gemiddelde afstand tussen de middelpunten','planeet','maan'],
 'maanbaan-io':['Jupiter','Io','421.700 km','Halve lange as van Io’s baan','jupiter','maan'],
 proxima:['Zon','Proxima Centauri','ca. 4,24 lichtjaar','Afstand van de zon tot de dichtstbijzijnde andere ster','ster','rood'],
 'andromeda-afstand':['Melkweg','Andromeda','ca. 2,54 miljoen lichtjaar','Afstand tussen de centra van de sterrenstelsels','stelsel','stelsel'],
 'm33-afstand':['Melkweg','Driehoekstelsel','ca. 2,73 miljoen lichtjaar','Afstand tussen de centra van de sterrenstelsels','stelsel','stelsel'],
 lichtjaar:['Startlicht','Na één jaar','9,461 × 10¹² km','De afstand die licht in vacuüm in één juliaans jaar aflegt','ster','licht'],
};
function icoon(soort,x,y) {
 if(soort==='stelsel') return `<g transform="translate(${x} ${y}) rotate(-22)"><ellipse rx="53" ry="21" fill="#507abd" opacity=".56"/><ellipse rx="43" ry="11" fill="#99b8e3" opacity=".72"/><ellipse rx="17" ry="7" fill="#e1eff8"/><path d="M-43 8Q0-8 43-9 M-42 14Q3 4 41-15" fill="none" stroke="#d2e6ef" opacity=".65"/></g>`;
 if(soort==='planeet') return dot(x,y,38,'url(#aarde)')+`<path d="M${x-32} ${y-12} q 22 -21 38 -10 t -4 17 q-12 3 -8 19 t-9 10 l-14-19 z" fill="#6ba578"/>`;
 if(soort==='jupiter') return dot(x,y,42,'url(#maan)')+`<path d="M${x-32} ${y-21}q30 10 64 1 m-72 23q39 5 78 1 m-66 16q28 4 56 -2" stroke="#c99573" fill="none" stroke-width="7"/>`;
 if(soort==='maan') return dot(x,y,22,'url(#maan)')+dot(x-6,y-5,6,'#8ba3af')+dot(x+7,y+6,3,'#9fb5bf');
 if(soort==='licht') return lijn(`M${x-22} ${y} h44 M${x} ${y-20} v40 M${x-11} ${y-11} l22 22 M${x+11} ${y-11} l-22 22`,'#fff0ab',3)+dot(x,y,8,'#fff5cf');
 return dot(x,y,31,'url(#licht)')+dot(x,y,16,soort==='rood'?'#f18763':'#ffe19a');
}
function route(o) {
 const [a,b,afstand,sub,icoonA,icoonB]=routegegevens[o.id];
 const links=122,rechts=518, middenY=154;
 return text(27,40,'Afstand als route',25,'#244963','start',650)+ruimte+
   icoon(icoonA,links,middenY)+icoon(icoonB,rechts,middenY)+
   midden(links,93,a,20,'#e3eff7',650)+midden(rechts,93,b,20,'#e3eff7',650)+
   lijn(`M${links} ${middenY} V232 M${rechts} ${middenY} V232`,'#a9ccd9',1.6)+
   dot(links,middenY,3,'#f3fcff')+dot(rechts,middenY,3,'#f3fcff')+
   metlijn(links+4,233,rechts-4,233,'#a9ccd9')+midden(320,218,afstand,26,'#f3f8fc',700)+
   midden(320,279,'De ruimteobjecten zijn uitvergroot.',18,'#c9e6f4')+midden(320,335,sub,20);
}
const deeltjestitel = {
 plancklengte:['Plancklengte','Theoretische lengteschaal, geen deeltje.','lijn'],
 femtometer:['Eén femtometer','Gedefinieerde lengtemaat, geen deeltje.','lijn'],
 elektronklassiek:['Klassieke elektronenstraal','Een klassieke rekenmaat, geen afgemeten rand.','straal'],
 elektroncompton:['Comptongolflengte van het elektron','Een afgeleide golflengte, geen doorsnede.','golf'],
 muon:['Comptongolflengte van het muon','Een afgeleide golflengte, geen doorsnede.','golf'],
 'z-boson':['Comptongolflengte van het Z-boson','Een afgeleide golflengte, geen doorsnede.','golf'],
};
function deeltje(o) {
 const [kop,onder,soort]=deeltjestitel[o.id];
 let scene = lijn('M112 176 H528','#96b5c5',2);
 if (soort==='golf') {
   const punten=Array.from({length:121},(_,i)=>[112+i*3.47,176-54*Math.sin(i*Math.PI/30)]);
   scene+=lijn('M'+punten.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join(' L'),'#317499',4);
 } else if(soort==='straal') scene=wolk(210,179,93)+dot(210,179,4,'#254a69');
 if(soort==='golf') scene+=metlijn(112,250,320,250)+lijn('M112 176V244 M320 176V244','#7195a5',1.5);
 else if(soort==='straal') scene+=metlijn(217,179,295,179);
 else scene+=metlijn(176,176,464,176)+lijn('M171 145V204 M468 145V204','#7195a5',2);
 return text(25,41,kop,25,'#244963','start',650)+scene+midden(320,289,wetenschappelijk(metBron(o))+' m',32,'#244963',700)+midden(320,328,onder,20);
}
function atoom(o,symbool,z) {
 const straal=bruikbaarGetal(metBron(o),1e12);
 return text(26,41,'Covalente straal · conceptmodel',25,'#244963','start',650)+
   wolk(190,182,108)+dot(190,182,5,'#2d4d70')+metlijn(197,182,272,182)+
   text(193,217,straal+' pm',23,'#244963','start',650)+
   text(356,153,symbool,83,'#2a5875','start',700)+text(358,200,z+' proton'+(z===1?'':'en'),23)+
   text(358,230,z+' elektron'+(z===1?'':'en')+' (neutraal)',21)+
   midden(320,315,'Geen vaste atoomrand of banen.',23)+midden(320,343,'De wolk toont geen berekende elektronenverdeling.',18);
}
function kern(o,symbool,z,a) {
 const n=a-z;
 const r=Math.min(22,Math.max(4.4,94/Math.sqrt(a+4)*.69));
 let stippen='';
 // Exact Z en N; de afwisselende volgorde/plaats is een uitleghulpmiddel, geen ruimtelijke reconstructie.
 for(let i=0;i<a;i++){
   const hoek=i*Math.PI*(3-Math.sqrt(5));
   const afstand=a===1?0:99*Math.sqrt((i+.5)/a);
   const p=Math.floor((i+1)*z/a)>Math.floor(i*z/a);
   const x=(153+afstand*Math.cos(hoek)).toFixed(2),y=(177+afstand*Math.sin(hoek)).toFixed(2);
   stippen+=`<circle data-nucleon="${p?'proton':'neutron'}" cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="${p?'#cf7548':'#648eae'}" stroke="#eaf3f7" stroke-width="1"/>`;
   if(p) stippen+=lijn(`M${Number(x)-r*.46} ${y} h${r*.92} M${x} ${Number(y)-r*.46} v${r*.92}`,'#70290d',r>=8?1.7:1.05);
 }
 const label=symbool==='H' && a===1?'Proton (H-1)':symbool+'-'+a;
 return text(26,41,'Samenstelling van de atoomkern',25,'#244963','start',650)+stippen+
   text(312,126,label,40,'#244963','start',700)+dot(325,174,11,'#cf7548')+lijn('M320 174h10 M325 169v10','#70290d',2)+text(350,181,z+' proton'+(z===1?'':'en'),25)+
   dot(325,214,11,'#648eae')+text(350,222,n+' neutron'+(n===1?'':'en'),25)+
   text(315,258,'RMS-ladingsstraal: '+bruikbaarGetal(metBron(o),1e15)+' fm',20)+
   midden(320,328,'De stippen tonen aantallen, niet de echte positie.',21);
}
function hemelmaat(o) {
 const diameter=o.meter/1000, x0=80,x1=560;
 return text(25,40,'Afgeleid uit waarnemingen',25,'#244963','start',650)+ruimte+
   midden(320,107,o.naam,32,'#e2edf4',700)+
   lijn(`M${x0} 158V219 M${x1} 158V219`,'#b4d7e1',2)+metlijn(x0+5,193,x1-5,193,'#b4d7e1')+
   midden(320,177,'ca. '+getal(diameter,5)+' km',32,'#e2edf4',700)+
   midden(320,260,o.maat,23,'#b8d7e5')+midden(320,337,'Maataanduiding; geen bevestigd vormbeeld.',20);
}
function svgBeeld(o,body,alt,aandachtspunt,modeltype,extra={}) {
 return {type:'model/diagram', breedte:640, hoogte:360, modeltype, alt,aandachtspunt,
   ingebouwd:true, bron:o.bron[1], bronNaam:o.bron[0], maker:'Oefenlab', ...extra,
   bestand:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">${gradients}${achtergrond}${body}</svg>`)};
}
export function schaalIllustratieVoor(o, asset) {
 if(!asset||asset.foto)return null;
 return { bestand:asset.src, alt:asset.alt, type:'illustratie', breedte:512, hoogte:512, bron:asset.bron,
   titel_bron:asset.alt, maker:asset.credit.split(' · ')[0], licentie:asset.goedgekeurd?'Origineel Oefenlab-beeld':'CC BY 4.0',
   licentie_url:asset.goedgekeurd?null:'https://creativecommons.org/licenses/by/4.0/',
   bewerking:'Hetzelfde beeld als gebruikt in het schaalcanvas.', fallback:asset.fallback };
}
export function aanvullendModelVoor(o) {
 const kernMatch=/^kern-([a-z]+)-(\d+)$/.exec(o.id);
 if(kernMatch || o.id==='proton') {
   const letters=kernMatch?.[1]??'h',z=atoomnummer.get(letters),a=Number(kernMatch?.[2]??1),symbool=symbolen[z-1];
   if(!Number.isSafeInteger(a)||!z||a<z) return null;
   return svgBeeld(o,kern(o,symbool,z,a),`${o.naam}: ${z} protonen en ${a-z} neutronen.`,'Eén stip per proton of neutron; de plaats en afmetingen van de stippen zijn schematisch.','kern',{z,n:a-z});
 }
 const atomMatch=/^atoom-([a-z]+)$/.exec(o.id);
 if(atomMatch) {
   const z=atoomnummer.get(atomMatch[1]); if(!z) return null;
   return svgBeeld(o,atoom(o,symbolen[z-1],z),`${o.naam}: schematische covalente straal van ${bruikbaarGetal(metBron(o),1e12)} pm.`,'De maat hangt af van de chemische definitie. De schaduw is symbolisch, geen berekende elektronenverdeling.','atoom',{z});
 }
 if(Object.hasOwn(portretMaat,o.id))return svgBeeld(o,portret(o),portretMaat[o.id].ondertitel+' · '+portretMaat[o.id].label,'De pijl markeert de gemeten richting.','referentiemaat');
 if(o.id==='kubus-cm')return svgBeeld(o,centimeter,'Kubus met drie loodrechte ribben van 1 cm.','Een kubus met een ribbe van 1 cm heeft een inhoud van 1 cm³.','referentiemaat');
 if(Object.hasOwn(routegegevens,o.id))return svgBeeld(o,route(o),routegegevens[o.id][3]+': '+routegegevens[o.id][2]+'.','Niet op schaal; de getekende route helpt bepalen wát de afstand meet.','route');
 if(Object.hasOwn(deeltjestitel,o.id))return svgBeeld(o,deeltje(o),deeltjestitel[o.id][0]+' schematisch. '+deeltjestitel[o.id][1],deeltjestitel[o.id][1],'deeltjesschaal');
 if(/^maan-|^sb-/.test(o.id))return svgBeeld(o,hemelmaat(o),o.naam+': diagram van de '+o.maat+'.','Dit diagram maakt alleen de maat zichtbaar en verzint geen kenmerken van het oppervlak.','hemelmaat');
 return null;
}

