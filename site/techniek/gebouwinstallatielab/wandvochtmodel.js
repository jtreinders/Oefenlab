import {moistAir,vaporPressure} from './klimaatmodel.js';
import {layerResistance,materials} from './model.js';

export const wallMaterials = {
  'Pleister':{d:.012,k:.35,mu:10,color:'#eae2d4'},
  'Baksteen':{d:.19,k:.77,mu:10,color:'#dca995'},
  'Steenwol':{d:.08,k:materials.steenwol.k,mu:1,color:'#f2deb0'},
  'EPS':{d:.08,k:materials.eps.k,mu:60,color:'#f5f8fa'},
  'Luchtspouw':{d:.04,k:.04/.18,mu:1,color:'#dff4fa'},
  'Damprem':{d:.001,k:.2,mu:5000,color:'#85a2ac'}
};
const latentHeat = 2.45e6; // J/kg
const vaporPermeability = 2e-10; // kg/(m s Pa), stilstaande lucht
const vaporResistanceAir = (h,t) => (1.2*1006)*(461.5*(t+273.15))/h;

function heatProfile(tIn,tOut,r,condensate) {
  const sources = condensate.map(m=>latentHeat*m);
  let rSum = 0, weightedRelease = 0;
  for (let i=r.length-1;i>=0;i--) {
    weightedRelease += (sources[i+1] ?? 0)*rSum;
    rSum += r[i];
  }
  let q = (tIn-tOut-weightedRelease)/rSum;
  const t = [tIn], flux=[];
  for (let i=0;i<r.length;i++) {
    flux.push(q);
    t.push(t[i]-r[i]*q);
    q += sources[i+1] ?? 0;
  }
  return {t,flux};
}

// Dampdruk volgt de weerstandslijn tussen vaste grenspunten. Het laagste
// verzadigingspunt onder die lijn wordt een condensgrens. Herhaal per deeltraject.
function moistureProfile(eIn,eOut,r,temperature) {
  const saturation = temperature.map(t=>vaporPressure(t)*1000);
  const position = r.reduce((x,resistance)=>[...x,x.at(-1)+resistance],[0]);
  const last = r.length;
  const pressure = Array(last+1);
  pressure[0]=eIn;
  pressure[last]=eOut;
  function fill(a,b) {
    const slope = (pressure[b]-pressure[a])/(position[b]-position[a]);
    let first = a, minSlope = slope;
    for (let i=a+1;i<b;i++) {
      const candidate = (saturation[i]-pressure[a])/(position[i]-position[a]);
      if (candidate < minSlope) {first=i; minSlope=candidate;}
    }
    if (first === a) {
      for (let i=a+1;i<b;i++) pressure[i]=pressure[a]+slope*(position[i]-position[a]);
      return;
    }
    pressure[first]=saturation[first];
    fill(a,first);
    fill(first,b);
  }
  fill(0,last);
  const flux = r.map((resistance,i)=>(pressure[i]-pressure[i+1])/resistance);
  const condensate = pressure.map((_,i)=>i>0 && i<last ? Math.max(0,flux[i-1]-flux[i]) : 0);
  return {pressure,saturation,flux,condensate};
}

export function wallClimate(p,seconds) {
  const layers = [p.laag1,p.laag2,p.laag3,p.laag4,p.laag5]
    .filter(name=>name in wallMaterials).map(name=>({name,...wallMaterials[name]}));
  if (!layers.length) return {heat:{t:[p.binnen,p.binnen,p.buiten,p.buiten],flux:[0,0]},
    moisture:{},ends:[0,0],hidden:0,retained:[0,0],drained:[0,0],layers,seconds,storedInside:0};
  const thermalR = [1/p.hbinnen,...layers.map(layerResistance),1/p.hbuiten];
  const vaporR = [vaporResistanceAir(p.hbinnen,p.binnen),
    ...layers.map(layer=>layer.d*layer.mu/vaporPermeability), vaporResistanceAir(p.hbuiten,p.buiten)];
  const eIn = moistAir(p.binnen,p.rvbinnen).e*1000;
  const eOut = moistAir(p.buiten,p.rvbuiten).e*1000;
  let m = Array(thermalR.length+1).fill(0);
  for (let iteration=0;iteration<120;iteration++) {
    const {t} = heatProfile(p.binnen,p.buiten,thermalR,m);
    const {condensate} = moistureProfile(eIn,eOut,vaporR,t);
    const error = Math.max(...m.map((value,i)=>Math.abs(value-condensate[i])));
    m = m.map((value,i)=>value+.22*(condensate[i]-value));
    if (error<1e-13) break;
  }
  const heat = heatProfile(p.binnen,p.buiten,thermalR,m);
  const moisture = moistureProfile(eIn,eOut,vaporR,heat.t);
  const ends = [moisture.condensate[1],moisture.condensate.at(-2)];
  const hidden = moisture.condensate.slice(2,-2).reduce((a,b)=>a+b,0);
  const amount = ends.map(rate=>rate*seconds);
  const tau = 75;
  const retained = ends.map(rate=>p.afvoer==='Open' ? rate*tau*-Math.expm1(-seconds/tau) : rate*seconds);
  const drained = amount.map((water,i)=>Math.max(0,water-retained[i]));
  return {heat,moisture,ends,hidden,retained,drained,layers,seconds,storedInside:hidden*seconds};
}
