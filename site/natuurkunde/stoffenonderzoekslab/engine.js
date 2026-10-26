// Eén toestand en één natuurkundig model voor beide renderers. Eenheden: g, cm³, °C.
export const materials = {
  aluminium:{rho:2.70,color:'#b5bec9'}, ijzer:{rho:7.87,color:'#7b8997'}, koper:{rho:8.96,color:'#bd794c'},
  glas:{rho:2.60,color:'#90bbca'}, perspex:{rho:1.18,color:'#b3b0db'}, eikenhout:{rho:.78,color:'#b79360'},
  kurk:{rho:.24,color:'#c6a579'}, ijs:{rho:.92,color:'#d7ecf2'}, plastic:{rho:1,color:'#b4a2df'}
};
export const substances = [
  {name:'water',color:'kleurloos',odor:'geen geur',look:'heldere vloeistof',phase:'vloeibaar',sol:'mengt met water',burn:false,tint:'#b6dcec'},
  {name:'keukenzout',color:'wit',odor:'geen geur',look:'kleine kristallen',phase:'vast',sol:'lost op in water',burn:false,tint:'#f2f1e9'},
  {name:'suiker',color:'wit',odor:'geen geur',look:'kleine kristallen',phase:'vast',sol:'lost op in water',burn:true,tint:'#f2f1e9'},
  {name:'alcohol',color:'kleurloos',odor:'kenmerkende alcoholgeur',look:'heldere vloeistof',phase:'vloeibaar',sol:'mengt met water',burn:true,tint:'#b6dcec'},
  {name:'azijn',color:'kleurloos',odor:'zure geur',look:'heldere vloeistof',phase:'vloeibaar',sol:'mengt met water',burn:false,tint:'#b6dcec'},
  {name:'koper',color:'roodbruin',odor:'geen geur',look:'glanzend metaal',phase:'vast',sol:'lost niet op in water',burn:false,tint:'#bd794c'},
  {name:'ijzer',color:'grijs',odor:'geen geur',look:'glanzend metaal',phase:'vast',sol:'lost niet op in water',burn:false,tint:'#7b8997'},
  {name:'wasbenzine',color:'kleurloos',odor:'benzinegeur',look:'heldere vloeistof',phase:'vloeibaar',sol:'mengt niet met water',burn:true,tint:'#b6dcec'},
  {name:'maïzena',color:'wit',odor:'geen geur',look:'fijn poeder',phase:'vast',sol:'lost niet op in koud water',burn:true,tint:'#f2f1e9'}
];
// Uit MENG en SRES in de bestaande Stoffenlab-bron; geen gekoppelde UI of globale toestand overgenomen.
export const mixtures = {
  suiker:{type:'oplossing',soluble:true,color:'#b6dcec'}, zout:{type:'oplossing',soluble:true,color:'#b6dcec'},
  zand:{type:'suspensie',soluble:false,color:'#d0b78b'}, krijt:{type:'suspensie',soluble:false,color:'#ddd9d0'},
  thee:{type:'extract',soluble:true,color:'#b67e46'}
};
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const boxVolume=(l,b,h)=>l*b*h;
export const density=(m,v)=>m/v;
export const displacement=(begin,volume,fraction=1)=>begin+volume*clamp(fraction,0,1);
export const buoyancy=(rho,liquid)=>Math.abs(rho-liquid)<1e-9?'Zweeft':rho<liquid?'Drijft':'Zinkt';
export const immersedFraction=(rho,liquid)=>Math.min(1,rho/liquid);
export const thermal=(temperature,volume=20,rho=2.70)=>{const v=volume*(1+69e-6*(temperature-20));return {volume:v,mass:volume*rho,rho:volume*rho/v,visualScale:1+(Math.cbrt(v/volume)-1)*25};};
const units={kg:1000,g:1,L:1000,mL:1,'cm³':1,'dm³':1000};
export function convert(value,from,to){if(!units[from]||!units[to])throw Error('Onbekende eenheid');if((['kg','g'].includes(from))!==(['kg','g'].includes(to)))throw Error('Massa en volume zijn verschillende grootheden');return value*units[from]/units[to];}
export function filtration(mix,extracted=false){if(mix==='thee')return {residue:'theeblaadjes',filtrate:extracted?'water met opgeloste kleur-, geur- en smaakstoffen':'water; er zijn nog geen stoffen geëxtraheerd'};return mixtures[mix].soluble?{residue:'geen '+mix,filtrate:'water met opgeloste '+mix}:{residue:mix,filtrate:'water'};}
export function initial(){return {mode:'properties',sample:0,observed:[],dissolved:false,mix:'suiker',particle:false,stage:0,extracted:false,filter:false,poured:false,
  load:'leeg bekerglas',liquid:40,tare:0,max:100,level:40,eye:0,l:4,b:3,h:2,cubes:false,object:'steen',begin:40,
  material:'aluminium',compare:'koper',volume:20,fluid:1,temp:20,prediction:'',experiment:false,t:0,playing:false,speed:1};}
export function objectVolume(s){return {knikker:10,steen:20,'metalen voorwerp':30}[s.object];}
export function immersion(s){
  const volume=objectVolume(s),r=s.object==='knikker'?Math.cbrt(3*volume/(4*Math.PI)):1.5;
  const ry=s.object==='metalen voorwerp'?volume/(Math.PI*1.3**2)/2:s.object==='steen'?volume/(4/3*Math.PI*r*r):r;
  const center=12+ry-(11.7)*(s.experiment?s.t:0);
  const fraction=level=>{const f=clamp((level/10-center+ry)/(2*ry),0,1);return s.object==='metalen voorwerp'?f:3*f*f-2*f*f*f;};
  let lo=s.begin,hi=s.begin+volume;for(let i=0;i<48;i++){const mid=(lo+hi)/2;if(mid<s.begin+volume*fraction(mid))lo=mid;else hi=mid;}
  return {volume,level:(lo+hi)/2,center,rx:s.object==='metalen voorwerp'?1.3:r,ry,rz:s.object==='metalen voorwerp'?1.3:r};
}
export function measurements(s){
  const rho=materials[s.material].rho, v=s.mode==='box'?boxVolume(s.l,s.b,s.h):s.volume;
  const sampleMass=s.load==='vast voorwerp'?rho*s.volume:s.load==='leeg bekerglas'?65:65+s.liquid;
  return {rho,volume:v,mass:rho*v,scale:sampleMass-s.tare,total:sampleMass,end:immersion(s).level,
    behaviour:buoyancy(rho,s.fluid),fraction:immersedFraction(rho,s.fluid),thermal:thermal(s.temp)};
}
export function advance(s,dt){s.t=clamp(s.t+dt*s.speed/4,0,1);if(s.t===1)s.playing=false;return s;}
export const fmt=(v,d=2)=>Number(v).toLocaleString('nl-NL',{maximumFractionDigits:d});
