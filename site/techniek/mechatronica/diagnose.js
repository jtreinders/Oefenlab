export function scenario(system, id, spec, index) {
  const [complaint, cause, values, evidence, feedback, repair, animation={}] = spec;
  return {
    id, system:system.id, normal:system.normal, complaint, cause, values:{...system.normal,...values},
    points:system.points, evidence, feedback, repair, animation,
    difficulty:Math.min(2,Math.floor(index/3))
  };
}
export function investigation(system, current){
  return {system,current,repaired:false,verified:false,diagnosed:false,wrong:0,unnecessary:0,
    measurements:0, observations:new Map(), hypothesis:new Set(), excluded:new Set(), history:[]};
}
export function measure(state,id,mode) {
  const point=state.current.points.find(p=>p.id===id);
  if (!point) throw Error('Onbekend meetpunt.');
  state.measurements++;
  if (mode!==point.mode){
    state.unnecessary++;
    return {valid:false, message:'Dit meetpunt vraagt een andere meetstand.'};
  }
  const value=state.repaired?state.current.normal[id]:state.current.values[id];
  if (!state.repaired) {
    if(state.observations.has(id))state.unnecessary++;
    state.observations.set(id,value);
  } else if (state.observations.has(id) && !Object.is(state.observations.get(id),value)) {
    if (state.verified) state.unnecessary++;
    state.verified=true;
  } else {
    state.unnecessary++;
  }
  state.history.push({id,value,after:state.repaired});
  return {valid:true, value, reference:state.current.normal[id]};
}
export function compatible(state, candidate){
  return [...state.observations].every(([id,value])=>Object.is(value,candidate.values[id]));
}
export function diagnose(state,id) {
  if (state.diagnosed) return {ok:false,message:'De oorzaak is al vastgesteld. Controleer het herstel.'};
  if (id!==state.current.id) {
    state.wrong++;
    const candidate=state.system.cases.find(item=>item.id===id);
    const conflict=candidate&&[...state.observations].find(([point,value])=>!Object.is(candidate.values[point],value));
    const label=state.current.points.find(p=>p.id===conflict?.[0])?.label;
    return {ok:false,message:label?'Deze oorzaak past niet bij je meting bij '+label+'.':'Deze oorzaak past niet. Kies een meting waarmee je de overgebleven hypotheses kunt onderscheiden.'};
  }
  const consistent=state.system.cases.filter(c=>compatible(state,c));
  if (consistent.length!==1 || !state.current.evidence.some(key=>state.observations.has(key)))
    return {ok:false,message:'Verzamel onderscheidend meetbewijs voordat je deze conclusie trekt.'};
  state.diagnosed=true;
  return {ok:true,message:state.current.feedback};
}
export function repair(state){
  if(!state.diagnosed)return false;
  state.repaired=true;return true;
}
export function quality(state) {
  return [
    ['Onderscheidend bewijs',state.diagnosed],
    ['Hypothese genoteerd',state.hypothesis.has(state.current.id)],
    ['Alternatief onderbouwd uitgesloten',[...state.excluded].some(id=>{
      const c=state.system.cases.find(item=>item.id===id);
      return c&&!compatible(state,c);
    })],
    ['Binnen meetbudget',state.diagnosed && state.measurements-state.history.filter(x=>x.after).length<=state.current.points.length && state.unnecessary===0],
    ['Herstel nagemeten',state.verified]
  ];
}
