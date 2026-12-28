export function homing({start=72, fault='geen'}={}) {
  let phase='Zoek nok', angle=start, zero=null;
  return Array.from({length:151}, (_,i)=>{
    const cam=angle<=42;
    const index=angle===48 && fault!=='index';
    if(phase==='Zoek nok' && cam) phase='Zoek index';
    if(phase==='Zoek index' && index) { phase='Gereed'; zero=angle; }
    if(phase==='Zoek index' && angle>=60) phase='Index ontbreekt';
    const raw=angle+12-(fault==='flank' && angle>=51 ? 3 : 0);
    const row={x:i*.1,angle,cam,index,phase,raw,position:zero===null?null:raw-zero-12};
    if(phase==='Zoek nok') angle-=2;
    else if(phase==='Zoek index') angle+=1;
    else if(phase==='Gereed' && angle<72) angle+=1;
    return row;
  });
}
