import {detectie} from '../productielab/camera.js';

export const width = 32, height = 20;
export function werkstuk({position=15, threshold=115, light=70, occlusion=false, calibration=25}={}) {
  const values = Array.from({length:width*height},(_,i)=>{
    const x=i%width,y=Math.floor(i/width);
    const piece=(x-position)**2/16+(y-10)**2/9<=1;
    const hidden=occlusion&&x>=16&&x<=21;
    const level=hidden?52:piece?60+light*1.6:32+light*.3;
    return Math.max(0,Math.min(255,Math.round(level+8*Math.sin(i*12.23))));
  });
  const mask=values.map(value=>value>=threshold);
  const component=detectie(mask,width);
  const valid=component && component.pixels>=22 && component.pixels<=60
    && component.links>0&&component.rechts<width-1&&component.boven>0&&component.onder<height-1;
  const center=valid?[(component.links+component.rechts)/2,(component.boven+component.onder)/2]:null;
  // Ortho-gerectificeerd bovenaanzicht op een werkvlak. X wijst naar rechts, Y naar boven.
  const point=center?[.40+(center[0]+.5)*calibration/1000,(height/2-center[1]-.5)*calibration/1000,.56]:null;
  return {values,mask,component,center,point};
}
